# Texas Roadhouse Meal Calorie Calculator

A free, open-source widget that totals the calories of a Texas Roadhouse meal combination — pick your items, see the number before you order.

## How it works

- `calculator.js` — small library: `calculateMeal({ "Sirloin Steak (6 oz)": 1, "Green Beans": 1 })` returns per-item lines and the total.
- `data/nutrition.json` — the calorie dataset.
- `index.html` — a standalone demo page (also live on GitHub Pages).

## The numbers

| Item | Calories |
|---|---|
| Cactus Blossom | 2,250 |
| Cheese Fries | 1,240 |
| Porterhouse Steak | 1,040 |
| Prime Rib | 950 |
| Sirloin Steak (6 oz) | 250 |
| Texas Red Chili (bowl / cup) | 500 / 250 |
| Fried Catfish | 990–1,170 |
| Steamed Vegetables | 190 |
| Green Beans | 100 |

Figures come from the official Texas Roadhouse nutrition guide (via Nutritionix). The famous fresh-baked rolls are **not listed in the official nutrition guide**, so this tool deliberately gives no number for them — anyone quoting one is guessing.

## Full guide

This widget covers 10 popular items. The complete guide — 100+ menu items with 2026 prices, full 157-item nutrition tables, Early Dine specials and a bigger calorie calculator — lives at [Roadhouse Menu Guide](https://roadhousemenuguide.com/), an independent menu guide run by Nadeem Hassan. Not affiliated with Texas Roadhouse.

## License

MIT — see LICENSE.
