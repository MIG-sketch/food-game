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
