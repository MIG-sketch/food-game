"use strict";
// Preserve the former XIV–XX choice range and include partial verified answers.
let cachedBounds;
function centuryBounds() {
  if (!cachedBounds) {
    let firstCentury=14, lastCentury=20;
    for (const dish of sharedDishes) {
      if (!dish.questions.century) continue;
      for (const n of dish.centuries) {
        firstCentury=Math.min(firstCentury,n);
        lastCentury=Math.max(lastCentury,n);
      }
    }
    cachedBounds=Object.freeze({firstCentury,lastCentury,defaultCentury:20});
  }
  return cachedBounds;
}
function centuryOptions(selected) {
  const {firstCentury,lastCentury,defaultCentury} = centuryBounds();
  selected ??= defaultCentury;
  return Array.from({ length: lastCentury - firstCentury + 1 }, (_, i) => {
    const number = firstCentury + i;
    return `<option value="${number}" ${number === Number(selected) ? "selected" : ""}>${roman(number)} ${escapeHTML(t("centuryUnit"))}</option>`;
  }).join("");
}

const specs = [
  ["cal", "calories", 900],
  ["protein", "protein", 100],
  ["fat", "fat", 100],
  ["carbs", "carbs", 100]
];
