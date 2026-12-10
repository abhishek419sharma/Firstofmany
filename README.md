# Daily Meal Planner

A web app that plans a full day of Indian meals, from a warm drink on waking to a relaxing tea at bedtime. It draws every meal as a thali, plate or glass, builds the list of items to order, and sends the menu and the order list on WhatsApp.

## House rules built into every dish
- **Heart-friendly**: soluble fibre every day (oats in the breakfast shake, isabgol before dinner), omega-3 from fish, flax, chia, walnuts and a capsule, good fats from avocado, nuts and seeds, and little saturated fat (low-fat dahi and milk, small amounts of paneer and coconut, no ghee, butter or cream).
- **Low oil**: every dish has its cooking oil measured (about ¾ tsp for a dal or sabzi tadka, ½ tsp to grill, none for salads, rotis, chutneys and drinks). The day stays under an oil limit, 5 tsp per person by default.
- **Gluten-free**: no wheat, maida, daliya or sooji. Rotis use jowar, bajra, ragi, makki, besan or rajgira. Oats must be certified gluten-free.
- **No fried food**: dishes are roasted, steamed, grilled, pressure-cooked or given a light tadka.
- **No added sugar, honey or jaggery**: sweetness comes only from whole fruit and a little soaked anjeer.
- **No red chilli**: masalas use black pepper, ajwain, garam masala and dhania-jeera. Fresh green chilli is small and optional.
- **No soya** anywhere in the menu.
- **In season**: raw mango, jamun, melons, plums and peaches appear only in summer, and fresh amla and sarson only in winter. Amla powder covers the rest of the year.

## The day
| Time | Meal | What is in it |
| --- | --- | --- |
| 6:30 am | On waking | A warm digestive drink, and soaked almonds, walnuts and anjeer |
| 8:30 am | Breakfast | An egg dish with 4 egg whites + 1 yolk, a collagen-oats shake with flax, and fruit |
| 1:30 pm | Lunch | Dal, sabzi, saag, a simple salad with mixed seeds, dahi or raita, a salt-free chutney, roti or rice, a grilled chicken or fish side, chaas with flax, haldi-nimbu-ginger-kali mirch tea, and an omega-3 capsule |
| 5:00 pm | Evening snack | A snack (chillas, dhokla, chaats, sweet potato, makhana and more) and fruit |
| 7:30 pm | Dinner (light) | Isabgol in water at 7 pm, then sabzi, saag, a big avocado salad with seeds, dahi, chutney and a smaller roti, rice or roasted sweet potato. No dal or legumes, no heavy dishes |
| 10:00 pm | Bedtime | A caffeine-free relaxing tea (chamomile, saunf, tulsi or haldi doodh) and magnesium |

- **Chicken and fish** are only ever grilled, as a side, never in gravy. By default they are at lunch only, to keep dinner light, with fish on Monday, Wednesday and Friday. You can switch to lunch and dinner, or to none. There are no eggs in the side, because eggs are at breakfast.
- **Supplement doses are typical, not prescriptions.** Check them with your doctor, especially if you take medicines. Isabgol is taken with a full glass of water, 2 hours away from medicines.

## Use it
Open `index.html` in any browser (phone or desktop). No install or server needed.

- **The timeline** at the top shows the six meals of the day with their times, and marks the one coming up next. Tap one to jump to it.
- **Nutrition rings** show each person's day against the targets: at least **150 g protein**, **30 g fibre** and **20 g good fats**, and at most **2,800 kcal**, **650 kcal at dinner**, **5 tsp of oil** and a saturated fat limit of 6% of the calorie limit. You can change these in the settings.
- **Water**: tap a glass for each 250 ml glass you drink.
- **Menu**: each meal card has a drawing of the meal, its dishes with their nutrition and oil, and its ingredients. Each day gets its own plan and avoids yesterday's dishes. Tap **Change** on a meal to pick dishes or **Shuffle** one; **New plan** redoes the whole day.
- **Superfoods**: each day shows which superfoods are in the menu and why, marked as a nutrition fact or a traditional use.
- **Items to order**: ingredients from every dish, combined and grouped by category. Tick the ones you already have, or add extra items. Spice packs and supplements you tick stay ticked on every day.
- **WhatsApp**: every meal card has its own **Send** button, and the top of the page has **Send day's menu** and **Send order list**. Messages give each dish's oil, so the cook knows how much to use.
- **Sending to a group**: at the bottom, in *Targets and WhatsApp settings*, choose where the buttons go.
  - *Any chat or group*: WhatsApp opens its chat list with the message ready, so you can pick a person or a group.
  - *A saved number*: the message goes straight to that chat. Use the country code, for example `919876543210`.
  - *A saved WhatsApp group*: paste the group's invite link (group info, then Invite to group via link). WhatsApp cannot pre-fill a message into a group from a link, so the app copies the message and opens the group; paste it and send.
  - Optionally add ingredient quantities to each meal's message.

Your choices are saved in the browser.

## Install it as an app
The planner is an installable web app (a PWA): it has an icon, opens full screen and works offline.

1. Put it on a website. The simplest way is GitHub Pages: in the repository, go to **Settings, Pages**, set **Source** to *Deploy from a branch*, pick the branch (and the `/ (root)` folder), and save. After a minute the site is at `https://<your-user>.github.io/Firstofmany/`. Pages is free for public repositories.
2. Open that address on your phone.
3. **Android (Chrome):** tap **Install app** on the page, or the browser menu, then **Install app**.
4. **iPhone (Safari):** tap **Share**, then **Add to Home Screen**.

Your settings and ticked items are stored on that phone, in the browser or app you used. When you change the code, bump `VERSION` in `sw.js` so installed copies pick up the new files.

## Add your own dishes
Edit `recipes.js` for dishes and `superfoods.js` for the superfood notes. Each dish lists its ingredients for one person. Nutrition is calculated from the ingredient table at the top of the file, which holds values per 100 g from standard food tables, plus the cooking oil set for each dish. These are estimates. The drawings in `visuals.js` are made from each dish's own ingredients, so new dishes get a picture automatically.
