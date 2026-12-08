/**
 * Texas Roadhouse Meal Calorie Calculator
 *
 * Adds up calories for a Texas Roadhouse meal combination.
 * Figures are from the official Texas Roadhouse nutrition guide
 * (via Nutritionix) as published in the Roadhouse Menu Guide.
 * The fresh-baked rolls are not listed in the official nutrition
 * guide, so no calorie number is given for them.
 *
 * Full menu with 2026 prices and 157-item nutrition tables:
 * https://roadhousemenuguide.com/
 * Independent fan-made guide tool, not affiliated with Texas Roadhouse.
 */

const MENU = {
  "Cactus Blossom": 2250,
  "Cheese Fries": 1240,
  "Porterhouse Steak": 1040,
  "Prime Rib": 950,
  "Sirloin Steak (6 oz)": 250,
  "Texas Red Chili (bowl)": 500,
  "Texas Red Chili (cup)": 250,
  "Fried Catfish": 1080,
  "Steamed Vegetables": 190,
  "Green Beans": 100,
};

function calculateMeal(items) {
  let total = 0;
  const lines = [];
  for (const [name, qty] of Object.entries(items)) {
    if (!(name in MENU)) throw new Error("Unknown item: " + name);
    const cal = MENU[name] * qty;
    total += cal;
    lines.push({ item: name, qty, calories: cal });
  }
  return { lines, totalCalories: total };
}

if (typeof module !== "undefined") module.exports = { MENU, calculateMeal };
