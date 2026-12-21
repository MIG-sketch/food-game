"use strict";

const regionalStarterFoods = [
  ...franceRegionalFoods,
  ...spainRegionalFoods,
  ...japanRegionalFoods,
  ...mexicoRegionalFoods,
  ...indiaRegionalFoods,
];

const foods = [
  ...originalFoods.map(food => ({...food, region: italianOriginalRegions[food.name] || null})),
  ...italianRegionalFoods,
  ...regionalStarterFoods
];
console.assert(originalFoods.length === 100, "Expected 100 original dishes");


// Available centuries are derived from the original dish database.
// Keep intermediate centuries as plausible answers.
const availableCenturies = foods.map(food => century(food.year));
const firstCentury = Math.min(...availableCenturies);
const lastCentury = Math.max(...availableCenturies);
const defaultCentury = Math.min(lastCentury, Math.max(firstCentury, 20));

function centuryOptions(selected = defaultCentury) {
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
