"use strict";

/* ===================================================
   SCORING — MAXIMUM 45 POINTS
   =================================================== */

function scoreAnswer(answer, food) {
  if (!sharedDishes.includes(food) || !(challenge === "world" ? food.questions.country : food.questions.region && food.origin === challengeCountry)) throw new Error("Unverified dish");
  const countryPoints =
    (challenge !== "world" ? normalizeRegion(answer.origin) === food.region : canonicalCountry(answer.origin) === canonicalCountry(food.origin))
      ? 7 : 0;

  const difference = !food.questions.century || !Number.isInteger(answer.century) ? Infinity : Math.min(...food.centuries.map(n=>Math.abs(answer.century-n)));

  const centuryPoints =
    difference === 0 ? 10 :
    difference === 1 ? 7 : 0;

  const values = {};
  let total = countryPoints + centuryPoints;

  for (const [key] of roundSpecs(food)) {
    const delta = Math.abs(answer[key] - food[key]);
    const tolerance = key === "cal" ? 50 : 5;

    const points =
      delta <= tolerance ? 7 :
      delta <= tolerance * 2 ? 3 : 0;

    values[key] = points;
    total += points;
  }

  return {
    maximum: roundMaximum(food),
    pts: total,
    countryPoints,
    centuryPoints,
    values
  };
}
