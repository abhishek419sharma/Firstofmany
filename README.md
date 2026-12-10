# Daily Plate

One fixed day of Indian home food, the same every day: one breakfast, one lunch and one dinner, all different, built for a clean gut and easy bowel movements, fat loss and muscle. Every meal is shown on its plate, and you tick things off as you eat them.

Live app: https://abhishek419sharma.github.io/Firstofmany/

## The day
| Time | Moment | What is in it |
| --- | --- | --- |
| 6:30 am | Morning | Jeera, saunf, methi and ajwain water; haldi, lemon and black pepper tea; soaked almonds, walnuts and anjeer |
| 8:30 am | Breakfast | Egg-white veggie omelette (4 whites + 1 yolk, palak, onion, tomato); collagen protein shake with oats and flax; papaya with chia |
| 1:30 pm | Lunch thali | Moong dal, dry bhindi, palak-methi saag, 2 jowar rotis, simple salad with seeds, low-fat dahi, amla chutney with no salt, grilled chicken tikka or grilled fish, chaas with flax, an omega-3 capsule |
| 4:30 pm | Fruit | Guava (or an apple, pear or orange) |
| 7:00 pm | Isabgol | 2 tsp in a large glass of water (start with 1 tsp) |
| 7:30 pm | Light dinner | Clear vegetable soup, paneer and mushroom tikka, roasted sweet potato, avocado salad, amla chutney. No dal or legumes |
| 10:00 pm | Bedtime | Chamomile tea and magnesium |

About 2,200 kcal, 153 g protein, 62 g fibre and 3½ tsp of oil a day, with saturated fat under 7% of calories (worked out from every ingredient; the fish days are a little higher in protein).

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
- **How to make**: each meal has the recipe for every dish, with the oil measured.
- **The day in numbers**: protein, fibre, calories, saturated fat, oil and good fats against their goals, and a meal-by-meal table.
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
- `plan.js`: the day: foods with their nutrition per 100 g (Indian IFCT 2017 and USDA tables), every dish with its ingredients and steps, the grilled sides and the targets. Change the menu here; the totals and the grocery list follow.
- `app.js`: ticks, water, totals and the grocery list.
- `img/`: the meal pictures, and `spots.js`, where each dish sits in them (for the round close-ups).
- `tools/render_plates.py`: draws the pictures in `img/` with Python, numpy and Pillow (`python3 tools/render_plates.py`). They are drawn by code, not photographs.
- `tools/make_icons.py`: makes the app icons from the lunch picture.
- `sw.js` and `manifest.webmanifest`: make it an installable, offline app. Bump `VERSION` in `sw.js` whenever you publish a change, so installed copies pick it up.
