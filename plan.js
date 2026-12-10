// Daily Plate: one fixed day, the same every day.
//
// One breakfast, one lunch and one dinner, all different, plus the morning
// seed water and haldi tea, soaked nuts, an evening fruit, isabgol before
// dinner and a calming tea with magnesium at bedtime. Salad, dahi and amla
// chutney repeat between meals on purpose.
//
// House rules: Indian home food, gluten-free (jowar, certified gluten-free
// oats), no maida, nothing fried, no sugar, no red chilli, no soya, little
// oil (measured per dish), chicken or fish only grilled and only as a side,
// and a light dinner with no dal or legumes.
//
// Nutrition is worked out from the ingredients below, using values per 100 g
// from Indian (IFCT 2017) and USDA food tables. They are estimates for one
// person. Spices and herbs are not counted.

/* eslint-disable no-unused-vars */

// name: [shopping group, protein, fibre, fat, saturated fat, kcal] per 100 g,
// then grams per piece for things counted in pieces.
const FOODS = {
  "Egg whites": ["Dairy & eggs", 10.9, 0, 0.2, 0, 52, 33],
  "Egg yolk": ["Dairy & eggs", 15.9, 0, 26.5, 9.6, 322, 17],
  "Low-fat dahi": ["Dairy & eggs", 3.5, 0, 1.5, 1.0, 50],
  "Hung curd": ["Dairy & eggs", 10, 0, 2.5, 1.6, 85],
  "Low-fat paneer": ["Dairy & eggs", 20, 0, 9, 5.7, 175],
  "Chicken breast (boneless)": ["Chicken & fish", 23, 0, 2.6, 0.6, 120],
  "Fish fillet (rawas, surmai or rohu)": ["Chicken & fish", 19, 0, 3, 0.8, 110],
  "Yellow moong dal": ["Dal & grains", 24.5, 8.2, 1.2, 0.3, 348],
  "Jowar atta": ["Dal & grains", 10.4, 9.7, 1.9, 0.3, 349],
  "Oats (certified gluten-free)": ["Dal & grains", 13.2, 10.1, 6.5, 1.2, 379],
  "Bhindi": ["Vegetables", 1.9, 3.2, 0.2, 0.03, 33],
  "Palak": ["Vegetables", 2.9, 2.2, 0.4, 0.06, 23],
  "Methi leaves": ["Vegetables", 4.4, 4.9, 0.9, 0.2, 49],
  "Onion": ["Vegetables", 1.1, 1.7, 0.1, 0, 40],
  "Tomato": ["Vegetables", 0.9, 1.2, 0.2, 0.03, 18],
  "Kheera (cucumber)": ["Vegetables", 0.7, 0.5, 0.1, 0, 15],
  "Carrot": ["Vegetables", 0.9, 2.8, 0.2, 0.03, 41],
  "Beetroot": ["Vegetables", 1.6, 2.8, 0.2, 0.03, 43],
  "Lettuce": ["Vegetables", 1.4, 1.3, 0.2, 0.03, 15],
  "Lauki": ["Vegetables", 0.6, 0.5, 0.1, 0, 14],
  "French beans": ["Vegetables", 1.8, 2.7, 0.2, 0.04, 31],
  "Capsicum": ["Vegetables", 1, 2.1, 0.3, 0.05, 26],
  "Mushrooms": ["Vegetables", 3.1, 1, 0.3, 0.05, 22],
  "Sweet potato": ["Vegetables", 1.6, 3, 0.1, 0.02, 86],
  "Ginger": ["Vegetables", 0, 0, 0, 0, 0],
  "Garlic": ["Vegetables", 0, 0, 0, 0, 0],
  "Coriander leaves": ["Vegetables", 0, 0, 0, 0, 0],
  "Mint (pudina)": ["Vegetables", 0, 0, 0, 0, 0],
  "Amla": ["Fruit", 0.9, 3.4, 0.6, 0.1, 58],
  "Lemon": ["Fruit", 0, 0, 0, 0, 0, 60],
  "Papaya": ["Fruit", 0.5, 1.7, 0.3, 0.1, 43],
  "Guava": ["Fruit", 2.6, 5.4, 1, 0.3, 68],
  "Avocado": ["Fruit", 2, 6.7, 14.7, 2.1, 160],
  "Almonds": ["Nuts & seeds", 21, 12.5, 50, 3.8, 579],
  "Walnuts": ["Nuts & seeds", 15, 6.7, 65, 6.1, 654],
  "Anjeer (dried figs)": ["Nuts & seeds", 3.3, 9.8, 0.9, 0.1, 249],
  "Flax seeds, ground": ["Nuts & seeds", 18, 27, 42, 3.7, 534],
  "Chia seeds": ["Nuts & seeds", 16.5, 34.4, 30.7, 3.3, 486],
  "Pumpkin seeds": ["Nuts & seeds", 30, 6, 49, 8.7, 559],
  "Sunflower seeds": ["Nuts & seeds", 20.8, 8.6, 51.5, 4.5, 584],
  "Protein powder with collagen": ["Supplements", 85, 0, 2, 1.2, 370, 30],
  "Isabgol (psyllium husk)": ["Supplements", 0, 80, 0, 0, 300],
  "Omega-3 capsule (1 g fish oil)": ["Supplements", 0, 0, 100, 25, 900, 1],
  "Magnesium tablet": ["Supplements", 0, 0, 0, 0, 0, 0],
  "Cooking oil (mustard or groundnut)": ["Oil", 0, 0, 100, 15, 884, 5],
  // Spices and dry herbs: bought as packs, nutrition not counted.
  "Jeera": ["Spices", 0, 0, 0, 0, 0],
  "Saunf": ["Spices", 0, 0, 0, 0, 0],
  "Methi seeds": ["Spices", 0, 0, 0, 0, 0],
  "Ajwain": ["Spices", 0, 0, 0, 0, 0],
  "Haldi": ["Spices", 0, 0, 0, 0, 0],
  "Black pepper": ["Spices", 0, 0, 0, 0, 0],
  "Hing": ["Spices", 0, 0, 0, 0, 0],
  "Dhania powder": ["Spices", 0, 0, 0, 0, 0],
  "Amchur": ["Spices", 0, 0, 0, 0, 0],
  "Kasuri methi": ["Spices", 0, 0, 0, 0, 0],
  "Roasted jeera powder": ["Spices", 0, 0, 0, 0, 0],
  "Chaat masala (no red chilli)": ["Spices", 0, 0, 0, 0, 0],
  "Cinnamon": ["Spices", 0, 0, 0, 0, 0],
  "Chamomile tea": ["Spices", 0, 0, 0, 0, 0],
};

// What to buy when it differs from what goes in the dish: egg whites and the
// yolk come from the same 4 eggs; hung curd is made from dahi (2.5 : 1).
const BUY_AS = {
  "Egg whites": ["Eggs", 1, "pcs"],
  "Egg yolk": ["Eggs", 0, "pcs"],
  "Hung curd": ["Low-fat dahi", 2.5, "g"],
};

const OIL = "Cooking oil (mustard or groundnut)";

// Ingredient rows: [name, amount, unit]. Units: g, ml, pcs, scoop, tsp.
// For oil, tsp is counted (5 g). For spices, tsp is only for the recipe.
const SIDES = {
  chicken: {
    id: "side", spot: "side", name: "Grilled chicken tikka", portion: "150 g raw chicken breast",
    ings: [["Chicken breast (boneless)", 150], ["Hung curd", 20], ["Ginger", 5], ["Garlic", 5], ["Haldi", 0.25, "tsp"],
      ["Kasuri methi", 0.5, "tsp"], ["Black pepper", 0.25, "tsp"], ["Lemon", 0.25, "pcs"], [OIL, 0.5, "tsp"]],
    steps: [
      "Cut 150 g boneless chicken breast into big cubes. Mix with 2 tbsp hung curd, ginger-garlic paste, haldi, kasuri methi, black pepper, salt and lemon juice. Rest 30 minutes (overnight in the fridge is best).",
      "Grill, air-fry or cook on a hot tawa brushed with ½ tsp oil, 12 to 15 minutes, turning once, until the edges char a little.",
    ],
  },
  fish: {
    id: "side", spot: "side", name: "Grilled fish", portion: "200 g raw fish fillet",
    ings: [["Fish fillet (rawas, surmai or rohu)", 200], ["Ginger", 5], ["Garlic", 5], ["Haldi", 0.25, "tsp"],
      ["Ajwain", 0.25, "tsp"], ["Black pepper", 0.25, "tsp"], ["Lemon", 0.25, "pcs"], [OIL, 0.5, "tsp"]],
    steps: [
      "Rub 200 g fish fillet with ginger-garlic paste, haldi, ajwain, black pepper, salt and lemon juice. Rest 15 minutes.",
      "Cook on a hot tawa or grill brushed with ½ tsp oil, 4 to 5 minutes a side. Rawas, surmai and rohu are good choices.",
    ],
  },
};

const FISH_DAYS = [1, 3, 5]; // Monday, Wednesday, Friday

const DAY = [
  {
    id: "morning", time: "6:30 am", title: "Morning", scene: "morning",
    lede: "Seed water on waking. 20 minutes later, haldi tea with the soaked nuts.",
    items: [
      { id: "water", spot: "water", name: "Jeera, saunf, methi & ajwain water", portion: "1 glass, warm, on an empty stomach",
        ings: [["Jeera", 0.5, "tsp"], ["Saunf", 0.5, "tsp"], ["Methi seeds", 0.5, "tsp"], ["Ajwain", 0.25, "tsp"]],
        steps: ["At night, soak ½ tsp each of jeera, saunf and methi seeds and ¼ tsp ajwain in a glass of water.",
          "In the morning, boil it for 3 to 4 minutes, strain and sip it warm."] },
      { id: "tea", spot: "tea", name: "Haldi, lemon & black pepper tea", portion: "1 cup, no sugar or honey",
        ings: [["Haldi", 0.5, "tsp"], ["Ginger", 5], ["Black pepper", 0.1, "tsp"], ["Lemon", 0.5, "pcs"]],
        steps: ["Boil a cup of water with ½ tsp haldi (or an inch of fresh turmeric) and a few slices of ginger for 3 minutes.",
          "Turn off the heat, add a pinch of black pepper (it helps the body take up turmeric) and squeeze in half a lemon."] },
      { id: "nuts", spot: "nuts", name: "Soaked almonds, walnuts & anjeer", portion: "8 almonds, 2 walnuts, 2 anjeer",
        ings: [["Almonds", 10], ["Walnuts", 8], ["Anjeer (dried figs)", 20]],
        steps: ["Soak 8 almonds, 2 walnuts and 2 anjeer in water overnight. Peel the almonds if you like and eat them with the tea."] },
    ],
  },
  {
    id: "breakfast", time: "8:30 am", title: "Breakfast", scene: "breakfast",
    lede: "Eggs and a collagen shake for protein, papaya for the gut.",
    items: [
      { id: "omelette", spot: "omelette", name: "Egg-white veggie omelette", portion: "4 egg whites + 1 yolk, with palak, onion and tomato",
        ings: [["Egg whites", 4, "pcs"], ["Egg yolk", 1, "pcs"], ["Palak", 40], ["Onion", 30], ["Tomato", 30],
          ["Coriander leaves", 5], ["Haldi", 0.1, "tsp"], ["Black pepper", 0.1, "tsp"], [OIL, 0.5, "tsp"]],
        steps: ["Whisk 4 egg whites and 1 yolk with chopped palak, onion, tomato and coriander, a pinch of haldi, black pepper and salt.",
          "Cook in a non-stick pan with ½ tsp oil on medium heat, fold and serve."] },
      { id: "shake", spot: "shake", name: "Collagen protein shake with oats & flax", portion: "1 scoop protein + 30 g oats + 1 tbsp ground flax, in water",
        ings: [["Protein powder with collagen", 1, "scoop"], ["Oats (certified gluten-free)", 30], ["Flax seeds, ground", 10],
          ["Cinnamon", 0.25, "tsp"]],
        steps: ["Blend 1 scoop of protein powder (with collagen), 30 g gluten-free oats, 1 tbsp ground flax and a pinch of cinnamon with 250 ml cold water. No sugar.",
          "After a workout is the best time for it on training days."] },
      { id: "papaya", spot: "papaya", name: "Papaya with chia seeds", portion: "150 g papaya + 1 tsp chia",
        ings: [["Papaya", 150], ["Chia seeds", 5]],
        steps: ["Cube 150 g ripe papaya and sprinkle 1 tsp chia seeds on top."] },
    ],
  },
  {
    id: "lunch", time: "1:30 pm", title: "Lunch thali", scene: "lunch", side: true,
    lede: "The main meal: dal, two vegetables, millet roti, salad, dahi, chaas and the grilled side.",
    items: [
      { id: "dal", spot: "dal", name: "Yellow moong dal tadka", portion: "1 katori, from 40 g dry dal",
        ings: [["Yellow moong dal", 40], ["Tomato", 20], ["Ginger", 3], ["Garlic", 3], ["Jeera", 0.5, "tsp"], ["Hing", 0.05, "tsp"],
          ["Haldi", 0.25, "tsp"], [OIL, 0.5, "tsp"]],
        steps: ["Pressure-cook 40 g washed moong dal with tomato, haldi and salt (3 whistles).",
          "Tadka: ½ tsp oil, jeera, hing, ginger and garlic. Finish with coriander and lemon."] },
      { id: "bhindi", spot: "bhindi", name: "Bhindi sabzi, dry", portion: "1 katori, 125 g bhindi",
        ings: [["Bhindi", 125], ["Onion", 30], ["Tomato", 20], ["Dhania powder", 0.5, "tsp"], ["Amchur", 0.25, "tsp"],
          ["Haldi", 0.25, "tsp"], [OIL, 0.5, "tsp"]],
        steps: ["Wash the bhindi and dry it fully before cutting, so it doesn't turn slimy.",
          "Roast it in a non-stick kadhai with ½ tsp oil and the onion until the edges brown, then add tomato, haldi, dhania powder, amchur and salt."] },
      { id: "saag", spot: "saag", name: "Palak & methi saag", portion: "1 katori, from 100 g palak + 30 g methi",
        ings: [["Palak", 100], ["Methi leaves", 30], ["Onion", 20], ["Garlic", 4], ["Ginger", 3], [OIL, 0.5, "tsp"]],
        steps: ["Boil the palak and methi for 3 minutes and blend coarsely.",
          "Cook with ½ tsp oil, garlic, ginger and onion for 5 minutes. No cream or butter."] },
      { id: "roti", spot: "roti", name: "Jowar roti", portion: "2 small rotis, 25 g atta each, no ghee",
        ings: [["Jowar atta", 50]],
        steps: ["Knead 50 g jowar atta with warm water, pat or roll 2 small rotis and cook them on a tawa without ghee."] },
      { id: "salad", spot: "salad", name: "Simple salad with seeds", portion: "Lettuce, kheera, carrot, tomato, onion, beetroot, lemon + 2 tsp seeds",
        ings: [["Lettuce", 30], ["Kheera (cucumber)", 60], ["Carrot", 40], ["Tomato", 40], ["Onion", 25], ["Beetroot", 30],
          ["Lemon", 0.5, "pcs"], ["Pumpkin seeds", 5], ["Sunflower seeds", 5]],
        steps: ["Slice everything, squeeze lemon over it and add black pepper and 1 tsp each of pumpkin and sunflower seeds."] },
      { id: "dahi", spot: "dahi", name: "Low-fat dahi", portion: "1 katori, 100 g",
        ings: [["Low-fat dahi", 100]],
        steps: ["Plain, set at home from double-toned milk, or a low-fat packet dahi."] },
      { id: "chutney", spot: "chutney", name: "Amla chutney, no salt", portion: "2 tbsp",
        ings: [["Amla", 30], ["Coriander leaves", 10], ["Mint (pudina)", 5], ["Ginger", 3], ["Lemon", 0.1, "pcs"]],
        steps: ["Grind 2 deseeded amla with a handful of coriander and mint, a little ginger and a squeeze of lemon. No salt. It keeps 3 days in the fridge, and dinner uses it too."] },
      { side: true },
      { id: "chaas", spot: "chaas", name: "Chaas with ground flax", portion: "1 glass + 1 tsp ground flax",
        ings: [["Low-fat dahi", 60], ["Flax seeds, ground", 5], ["Roasted jeera powder", 0.25, "tsp"], ["Mint (pudina)", 2]],
        steps: ["Whisk 60 g dahi with 200 ml cold water, roasted jeera powder, mint and a pinch of salt. Stir in 1 tsp ground flax just before drinking."] },
      { id: "omega", spot: "omega", name: "Omega-3 capsule", portion: "1 capsule with lunch",
        ings: [["Omega-3 capsule (1 g fish oil)", 1, "pcs"]],
        steps: ["Take it with the meal; it is better absorbed with food."] },
    ],
  },
  {
    id: "fruit", time: "4:30 pm", title: "Fruit", scene: "fruit", small: true,
    lede: "One fruit to bridge the gap to dinner.",
    items: [
      { id: "guava", spot: "guava", name: "Guava", portion: "1 medium (or an apple, pear or orange)",
        ings: [["Guava", 100]],
        steps: ["Eat it whole with the skin; most of the fibre is there."] },
    ],
  },
  {
    id: "isabgol", time: "7:00 pm", title: "Isabgol", scene: "isabgol", small: true,
    lede: "Half an hour before dinner.",
    items: [
      { id: "isabgol", spot: "isabgol", name: "Isabgol in water", portion: "2 tsp in a large glass of water, then one more glass",
        ings: [["Isabgol (psyllium husk)", 7]],
        steps: ["Stir 2 tsp isabgol into a large glass of water and drink it straight away, before it thickens. Follow with one more glass of water.",
          "Start with 1 tsp for the first week. Keep it 2 hours away from any medicines."] },
    ],
  },
  {
    id: "dinner", time: "7:30 pm", title: "Light dinner", scene: "dinner",
    lede: "Light and early: soup, grilled paneer, sweet potato and a big avocado salad. No dal.",
    items: [
      { id: "soup", spot: "soup", name: "Clear vegetable soup", portion: "1 bowl",
        ings: [["Lauki", 60], ["Carrot", 30], ["French beans", 30], ["Tomato", 40], ["Ginger", 3], ["Black pepper", 0.1, "tsp"],
          [OIL, 0.25, "tsp"]],
        steps: ["Sauté ginger in ¼ tsp oil, add chopped lauki, carrot, beans and tomato with 400 ml water and simmer 10 minutes.",
          "Finish with black pepper, salt and coriander."] },
      { id: "tikka", spot: "tikka", name: "Paneer & mushroom tikka", portion: "60 g low-fat paneer with mushroom, capsicum and onion",
        ings: [["Low-fat paneer", 60], ["Mushrooms", 80], ["Capsicum", 40], ["Onion", 40], ["Hung curd", 25], ["Haldi", 0.25, "tsp"],
          ["Kasuri methi", 0.5, "tsp"], ["Black pepper", 0.25, "tsp"], ["Lemon", 0.25, "pcs"], [OIL, 0.5, "tsp"]],
        steps: ["Marinate the paneer, mushrooms, capsicum and onion in hung curd, haldi, kasuri methi, black pepper, salt and lemon for 20 minutes.",
          "Thread onto skewers and grill, air-fry or tawa-cook with ½ tsp oil until charred at the edges."] },
      { id: "sweetpotato", spot: "sweetpotato", name: "Roasted sweet potato", portion: "80 g, with lemon and chaat masala",
        ings: [["Sweet potato", 80], ["Chaat masala (no red chilli)", 0.25, "tsp"], [OIL, 0.25, "tsp"]],
        steps: ["Cut into wedges, toss with ¼ tsp oil and roast or air-fry for 18 to 20 minutes.",
          "Finish with lemon and a chaat masala that has no red chilli."] },
      { id: "avocado", spot: "avocado", name: "Avocado salad", portion: "40 g avocado with lettuce, kheera, tomato, onion and pumpkin seeds",
        ings: [["Avocado", 40], ["Lettuce", 30], ["Kheera (cucumber)", 50], ["Tomato", 30], ["Onion", 20], ["Pumpkin seeds", 5],
          ["Lemon", 0.25, "pcs"]],
        steps: ["Cube a quarter of an avocado and toss with the salad vegetables, lemon, black pepper and 1 tsp pumpkin seeds."] },
      { id: "chutney2", spot: "chutney", name: "Amla chutney", portion: "1 tbsp, from lunch",
        ings: [["Amla", 15]],
        steps: ["The same chutney as lunch."] },
    ],
  },
  {
    id: "bedtime", time: "10:00 pm", title: "Bedtime", scene: "night", small: true,
    lede: "A calming tea and magnesium, 2 to 3 hours after dinner.",
    items: [
      { id: "chamomile", spot: "tea", name: "Chamomile tea", portion: "1 cup, no sugar",
        ings: [["Chamomile tea", 1, "tsp"]],
        steps: ["Steep 1 tsp dried chamomile (or a tea bag) in hot water for 5 minutes."] },
      { id: "magnesium", spot: "magnesium", name: "Magnesium tablet", portion: "1 tablet, at the dose your doctor advises",
        ings: [["Magnesium tablet", 1, "pcs"]],
        steps: ["Magnesium glycinate suits sleep; magnesium citrate also loosens the stools. Ask your doctor which one and how much."] },
    ],
  },
];

const TARGETS = {
  protein: 150,      // g a day
  fibre: 30,         // g a day, at least
  kcal: 2400,        // upper end of a fat-loss day for most men
  satPct: 7,         // saturated fat, % of calories
  oilTsp: 4,         // cooking oil, teaspoons a day
  waterGlasses: 12,  // 250 ml glasses, 3 litres
};

const WHY = [
  { title: "Gut and bowel movement", points: [
    "About 60 g fibre a day from vegetables, salad, jowar, oats, fruit, flax, chia and isabgol, with 3 litres of water to carry it.",
    "Dahi and chaas feed the good gut bacteria; papaya, guava and soaked anjeer keep stools soft.",
    "Warm seed water in the morning settles gas and bloating; an early, light dinner and magnesium at night help the morning motion.",
  ] },
  { title: "Fat loss", points: [
    "About 2,200 kcal: a steady deficit for most men, without hunger.",
    "No sugar, maida or fried food, and under 4 tsp of oil in the whole day.",
    "Protein and fibre at every meal keep you full for longer.",
  ] },
  { title: "Muscle", points: [
    "150 g protein or more, spread through the day: eggs and the shake, chicken or fish with dal and dahi, paneer at night.",
    "Pair it with strength training 3 times a week; protein alone does not build muscle.",
  ] },
  { title: "Heart and uric acid", points: [
    "Soluble fibre from oats, isabgol and bhindi helps lower LDL cholesterol.",
    "Omega-3 from fish, flax, chia, walnuts and the capsule helps lower triglycerides.",
    "Saturated fat stays under 7% of calories: low-fat dahi and paneer, one yolk, no ghee or butter.",
    "No red meat, organ meat, shellfish or sweet drinks; low-fat dairy and 3 litres of water help keep uric acid down.",
  ] },
];
