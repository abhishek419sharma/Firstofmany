# Daily Plate

One fixed day of Indian home food, the same every day: one breakfast, one lunch and one dinner, all different, built for a clean gut and easy bowel movements, fat loss and muscle. Every meal is shown on its plate, and you tick things off as you eat them.

Live app: https://abhishek419sharma.github.io/Firstofmany/

## The day
| Time | Moment | What is in it |
| --- | --- | --- |
| 6:30 am | Morning | Jeera, saunf, methi and ajwain water; haldi, lemon and black pepper tea; soaked almonds, walnuts and anjeer |
| 8:30 am | Breakfast | Egg-white veggie omelette (4 whites + 1 yolk, palak, onion, tomato); collagen protein shake with oats and flax; papaya with chia |
| 1:30 pm | Lunch thali | Moong dal, baingan bharta, palak-methi saag, 2 jowar rotis, simple salad with pumpkin, sunflower and til seeds, low-fat dahi, amla chutney with no salt, grilled chicken tikka or grilled fish, chaas with flax, an omega-3 capsule |
| 4:30 pm | Fruit | Guava (or an apple, pear or orange) |
| 7:00 pm | Isabgol | 2 tsp in a large glass of water (start with 1 tsp) |
| 7:30 pm | Light dinner | Clear vegetable soup, paneer and mushroom tikka, roasted sweet potato, avocado salad with pumpkin and sunflower seeds, amla chutney. No dal or legumes |
| 10:00 pm | Bedtime | Chamomile tea and magnesium |

About 2,290 kcal, 156 g protein, 190 g carbohydrate, 81 g fat (80% of it unsaturated) and 86 g fibre a day, with 3½ tsp of oil and saturated fat under 7% of calories. Fish days have a little more protein. Every vitamin and mineral the app tracks meets what an adult man needs (ICMR-NIN 2020), with three exceptions. Vitamin D comes mainly from sunlight. Zinc and vitamin E reach about 90%. Vitamin B12 reaches 92% on chicken days, but averages 3.5 µg a day over the week. All of it is worked out from every ingredient.

## House rules
- Gluten-free: jowar rotis and certified gluten-free oats. No maida.
- Nothing fried, no added sugar, no red chilli, no soya.
- Little oil, measured per dish.
- Chicken and fish only grilled, only as a side: fish on Monday, Wednesday and Friday, chicken on the other days. You can swap it for any day in the lunch card.
- A light, early dinner with no dal or legumes, and no dahi at night.
- Salad, dahi and amla chutney repeat on purpose; the three main meals are all different.

## Use it
- **Plates**: the three main plates sit at the top; tap one to jump to its meal.
- **Today**: tick each item as you have it. The rings show how much of each of the last 7 days you ticked; tap a day to see it.
- **Water**: tap a glass for each 250 ml glass; the goal is 12 (3 litres).
- **How to make**: each meal has the recipe for every dish, with its calories, protein, carbs, fat, fibre and oil.
- **The day in numbers**: your goals (protein, fibre, calories, saturated fat, oil, good fats), where the calories come from, a meal-by-meal table, and every nutrient (macros, fats, cholesterol, calcium, iron, magnesium, potassium, zinc and vitamins A, C, D, E, folate and B12) against an adult man's daily needs, with the foods each one comes from.
- **Groceries**: everything the plan needs for 7, 14 or 30 days and 1 to 6 people, with chicken and fish for the right days. **Copy list** puts it on the clipboard to paste anywhere.

Ticks, water and settings are saved in the browser on that phone.

Supplement doses are typical, not prescriptions. Check them, and isabgol, with your doctor, especially if you take medicines.

## Install it as an app
1. Open the live app on your phone.
2. **Android (Chrome):** tap **Install app** at the top, or open the browser menu and tap **Install app**.
3. **iPhone (Safari):** tap **Share**, then **Add to Home Screen**.

It opens full screen and works offline after the first visit.

## Files
- `index.html`: the page and its styles.
- `plan.js`: the day: every dish with its ingredients and steps, the grilled sides, your goals and the daily needs. Change the menu here; the numbers and the grocery list follow.
- `foods.js`: what is in 100 g of each food, written by `tools/build_foods.py` from the Indian Food Composition Tables 2017 (IFCT, ICMR-NIN) and USDA FoodData Central. To rebuild it, get the IFCT table with `npm pack ifct2017@2.1.2`, unpack it, and run `python3 tools/build_foods.py package/compositions/index.csv`.
- `app.js`: ticks, water, the numbers and the grocery list.
- `img/`: the meal pictures, and `spots.js`, where each dish sits in them (for the round close-ups).
- `tools/render_plates.py`: draws the pictures in `img/` with Python, numpy and Pillow (`python3 tools/render_plates.py`). They are drawn by code, not photographs.
- `tools/make_icons.py`: makes the app icons from the lunch picture.
- `sw.js` and `manifest.webmanifest`: make it an installable, offline app. Bump `VERSION` in `sw.js` whenever you publish a change, so installed copies pick it up.
