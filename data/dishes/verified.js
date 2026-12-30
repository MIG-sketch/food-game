"use strict";
function verifiedDish(row, review = {}) {
  const result = {...row, familiarity:review.familiarity, reference:review.reference, region:review.region?.status==="disputed" ? null : row.region};
  function value(key) {
    const fact = review[key];
    if (fact?.status !== "verified" || !fact.reviewer?.trim?.() ||
        !/^https:\/\/[^/\s]+\/\S+/.test(fact.source) ||
        fact.provisional || fact.placeholderYear || fact.placeholderNutrition) return null;
    return fact.value;
  }
  const year = value("year");
  result.year = Number.isInteger(year) && year > 0 && year <= new Date().getFullYear() ? year : null;
  for (const [key,,max] of specs) {
    const n = value(key);
    result[key] = review[key]?.basis === "100g" && Number.isFinite(n) && n >= 0 && n <= max ? n : null;
  }
  const {protein:p,fat:f,carbs:c,cal} = result;
  const complete = specs.every(([key]) => result[key] !== null);
  const consistent = complete && p+f+c <= 101 && Math.abs(4*p+9*f+4*c-cal) <= Math.max(20,cal*.2);
  result.placeholderNutrition = !consistent;
  const choices = value("centuries") ?? (result.year ? [century(result.year)] : []);
  result.centuries = Object.freeze(Array.isArray(choices) && choices.every(n=>Number.isInteger(n) && n>=1 && n<=century(new Date().getFullYear())) ? [...new Set(choices)] : []);
  result.placeholderYear = result.centuries.length === 0;
  const ready = !row.canonicalId && consistent && !result.placeholderYear && value("origin") === row.origin;
  result.worldReady = ready && review.origin.mapChecked === true;
  result.regionReady = ready && !!row.region && value("region") === row.region && review.region.mapChecked === true;
  return Object.freeze(result);
}
if(typeof countryTranslations!=="undefined") Object.assign(countryTranslations,batchLabels);
const sharedDishes = dishRecords.map(row => verifiedDish(row,dishReviews[row.id]));
function eligibleDishes(country = null, catalog = sharedDishes) {
  return catalog.filter(d => country === null ? d.worldReady : d.regionReady && d.origin === country);
}
function indexLegacy(source) {
  return Object.fromEntries(dishRecords.filter(d=>Object.hasOwn(source,d.key)).map(d=>[d.id,source[d.key]]));
}
