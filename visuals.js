// Food illustrations for the meal planner, drawn in code from each dish's own
// ingredients. No photos are needed, so the app stays fully offline and every
// dish, old or new, gets a picture automatically.
//
// window.MealArt.defs()            -> hidden <svg> with shared gradients (add once)
// window.MealArt.dish(recipe, pool) -> square SVG of one dish
// window.MealArt.scene(group, rows) -> wide SVG of a whole meal (thali, tray...)
(function () {
  "use strict";

  // ---------- colours ----------

  const COLOR = {
    // pulses
    "Moong dal": "#f2c94c", "Green moong (whole)": "#a39a4e", "Toor dal": "#e8b23a", "Masoor dal": "#e8913a",
    "Chana dal": "#e9b949", "Rajma": "#8e3b2e", "Kabuli chana": "#d7a86e", "Kala chana": "#6b4a35",
    "Lobia (black-eyed peas)": "#cfae86", "Horse gram (kulthi)": "#8a6a4a", "Roasted chana": "#d9b26f",
    "Sattu (chana)": "#e3c590", "Besan": "#e9c46a", "Moong sprouts": "#e8e0b8",
    // dairy
    "Paneer": "#fbf4e4", "Dahi (low-fat)": "#f8f7f1", "Hung curd (chakka)": "#f6f2e8", "Milk (double-toned)": "#fbf8f1",
    // eggs, chicken, fish
    "Eggs": "#f6d365", "Egg whites": "#fbfaf4", "Egg yolk": "#f5b700",
    "Chicken breast (boneless)": "#c57b3e", "Chicken (curry cut, skinless)": "#b8682f", "Chicken mince (keema)": "#c47a4a",
    "Fish (rohu / basa)": "#e3ad6f",
    // grains
    "Jowar atta": "#eee3cc", "Bajra atta": "#b9b39a", "Ragi atta": "#8c5a45", "Makki atta (maize flour)": "#f0c75e",
    "Rajgira atta (amaranth)": "#e6d3a8", "Foxtail millet (kangni)": "#e8d9a8", "Brown rice": "#dcc69e", "Poha": "#f3e3b5",
    "Rice flour": "#f8f4ea", "Buckwheat flour (kuttu)": "#b89b78", "Barnyard millet (samak)": "#eadfc5",
    "Kodo millet": "#d8c39a", "Little millet (kutki)": "#e9ddb6", "Oats (certified gluten-free)": "#dcc9a5",
    // vegetables and greens
    "Onion": "#b5658a", "Tomato": "#e5533d", "Cucumber": "#a6cf74", "Carrot": "#f08a24", "Spinach (palak)": "#2f7d32",
    "Methi leaves": "#4f8f2f", "Mustard greens (sarson)": "#3e7b27", "Amaranth leaves (chaulai)": "#5a8f2e",
    "Moringa leaves (sahjan patta)": "#4a8f3a", "Capsicum": "#4e9a3a", "Cabbage": "#c7dfa5",
    "Bottle gourd (lauki)": "#cfe3a8", "Cauliflower": "#f3ebd3", "Bhindi (okra)": "#5e9e3a", "Brinjal": "#5b2c6f",
    "Mushrooms": "#c8b49a", "Radish (mooli)": "#f4f1ea", "Drumstick pods (sahjan phali)": "#7ba05b",
    "Karela (bitter gourd)": "#4e8c2e", "Sweet potato (shakarkandi)": "#e58b3a", "Pumpkin (kaddu)": "#f1a33b",
    "Green peas": "#7dbe45", "Beetroot": "#9e1f4e", "French beans": "#5fa34a", "Coconut (fresh)": "#faf7ee",
    "Coriander": "#3d8b37", "Mint (pudina)": "#4caf50", "Curry leaves": "#2e6b2a", "Tulsi leaves": "#3f7f3a",
    "Potato": "#e8d29a", "Turnip": "#f1e9f0", "Kohlrabi (gaanth gobi)": "#cfe3b2", "Colocasia (arbi)": "#d8c7b0",
    "Ridge gourd (turai)": "#8db86b", "Ash gourd (petha)": "#e6efd8", "Parwal (pointed gourd)": "#7faf57",
    "Tinda (apple gourd)": "#a9cf7e", "Kundru (ivy gourd)": "#6fa84a", "Malabar spinach (pui shak)": "#2e7a3a",
    "Beet greens (beetroot leaves)": "#4c7f3a", "Dill leaves (suva)": "#6ba34a", "Raw mango": "#b5d56a",
    "Lettuce": "#8bc34a",
    // fruit
    "Amla (Indian gooseberry)": "#c5dc7a", "Guava": "#9cc85a", "Pomegranate": "#c62839", "Papaya": "#f79a3e",
    "Apple": "#d93a3a", "Orange / mosambi": "#f39c2c", "Pear": "#c9d65a", "Kiwi": "#7aae3a", "Banana": "#f3d257",
    "Watermelon": "#e84855", "Muskmelon": "#f4a259", "Pineapple": "#f6c843", "Plum (aloo bukhara)": "#7b2c5e",
    "Peach": "#f5a36c", "Jamun": "#4b1f4e", "Avocado": "#a8c96a",
    // nuts and seeds
    "Almonds": "#b87a4b", "Walnuts": "#a0744a", "Peanuts": "#d2a06a", "Flax seeds (alsi)": "#8b5a2b",
    "Pumpkin seeds": "#6e8b3d", "Sesame seeds (til)": "#f2e6c9", "Sunflower seeds": "#9a9a8a", "Chia seeds": "#4a4a4a",
    "Cashews": "#ead7b0", "Makhana (fox nuts)": "#faf6ec", "Anjeer (dried fig)": "#7a4a5a",
    "Poppy seeds (khus khus)": "#f4f1e8",
    // supplements
    "Collagen protein powder": "#f3e9d2", "Isabgol (psyllium husk)": "#e7d9bc",
  };
  const CATEGORY_COLOR = {
    "Vegetables": "#8bbf5a", "Fruits": "#e98b3a", "Dairy": "#f8f6ef", "Meat, Fish & Eggs": "#c47a3e",
    "Pulses & Dals": "#e2b45a", "Grains & Flour": "#e3d3b0", "Nuts, Seeds & Dry Fruits": "#b8835a",
  };
  // Small amounts that do not colour a dish.
  const SKIP = new Set(["Lemon", "Ginger", "Garlic", "Green chilli"]);

  function rgb(h) {
    const x = h.replace("#", "");
    return [parseInt(x.slice(0, 2), 16), parseInt(x.slice(2, 4), 16), parseInt(x.slice(4, 6), 16)];
  }
  function hex(c) {
    return "#" + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, "0")).join("");
  }
  function mix(a, b, t) {
    const x = rgb(a), y = rgb(b);
    return hex(x.map((v, i) => v + (y[i] - v) * t));
  }
  const darker = (c, t = 0.25) => mix(c, "#2b1a10", t);
  const lighter = (c, t = 0.3) => mix(c, "#ffffff", t);

  // Seeded random numbers, so a dish always looks the same.
  function rng(seed) {
    let h = 2166136261;
    for (let i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    let a = h >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const n1 = (v) => Math.round(v * 10) / 10;

  // ---------- svg helpers ----------

  function attrs(a) {
    return Object.entries(a || {}).filter(([, v]) => v !== undefined && v !== null)
      .map(([k, v]) => `${k}="${typeof v === "number" ? n1(v) : v}"`).join(" ");
  }
  const circle = (cx, cy, r, a) => `<circle ${attrs(Object.assign({ cx, cy, r }, a))}/>`;
  const ellipse = (cx, cy, rx, ry, a) => `<ellipse ${attrs(Object.assign({ cx, cy, rx, ry }, a))}/>`;
  const rect = (x, y, w, h, r, a) => `<rect ${attrs(Object.assign({ x, y, width: w, height: h, rx: r }, a))}/>`;
  const path = (d, a) => `<path ${attrs(Object.assign({ d }, a))}/>`;
  const rot = (deg, x, y) => `rotate(${n1(deg)} ${n1(x)} ${n1(y)})`;

  function spot(rand, cx, cy, maxR) {
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand()) * maxR;
    return [cx + Math.cos(a) * d, cy + Math.sin(a) * d];
  }

  // ---------- reading a dish ----------

  function grams(ing) {
    const row = (typeof NUTRITION !== "undefined" && NUTRITION[ing.name]) || [];
    if (ing.unit === "g" || ing.unit === "ml") return ing.qty;
    if (ing.unit === "bunch") return ing.qty * 30;
    if (ing.unit === "pcs") return ing.qty * (row[6] || 30);
    if (ing.unit === "scoop") return ing.qty * 25;
    return 0;
  }

  // Visible ingredients with their colours, heaviest first.
  function partsOf(r) {
    const out = [];
    r.ingredients.forEach((ing) => {
      const row = (typeof NUTRITION !== "undefined" && NUTRITION[ing.name]) || [];
      const cat = row[0];
      if (cat === "Spices & Masala" || SKIP.has(ing.name)) return;
      const color = COLOR[ing.name] || CATEGORY_COLOR[cat];
      if (!color) return;
      const g = grams(ing);
      if (g <= 0) return;
      out.push({ name: ing.name, g, color });
    });
    return out.sort((a, b) => b.g - a.g);
  }

  const has = (r, re) => r.ingredients.some((ing) => re.test(ing.name));
  const SEED_NAMES = /Pumpkin seeds|Sunflower seeds|Flax|Chia|Sesame/;

  function kindOf(r, pool) {
    const n = r.name;
    if (pool === "omega") return "capsule";
    if (pool === "magnesium") return "tablet";
    if (pool === "isabgol" || pool === "wake" || pool === "chaas" || pool === "shake") return "glass";
    if (pool === "tea" || pool === "nightTea") return "cup";
    if (pool === "nuts") return "nuts";
    if (pool === "fruit") return "fruit";
    if (pool === "salad" || pool === "saladDinner") return "salad";
    if (pool === "staple" || pool === "stapleLight") {
      if (/Sweet Potato/.test(n)) return "sweetpotato";
      if (/Idiyappam/.test(n)) return "idiyappam";
      if (/Rice|Pulao|Samai/.test(n)) return "rice";
      return "roti";
    }
    if (pool === "side") {
      if (/Patra/.test(n)) return "patra";
      if (/Fish/.test(n)) return "fish";
      if (/Seekh/.test(n)) return "seekh";
      return "tikka";
    }
    if (pool === "eggs") {
      if (/Boiled/.test(n)) return "boiled";
      if (/Omelette/.test(n)) return "omelette";
      return "scramble";
    }
    if (pool === "dal") return "liquid";
    if (pool === "saag") return "greens";
    if (pool === "dahi") return "yogurt";
    if (pool === "chutney") return "chutney";
    if (pool === "sabzi") {
      if (/Thoran|Poriyal/.test(n)) return "dry";
      if (/Bharta/.test(n)) return "mash";
      if (/Stew|Shukto|Posto|Ghonto/.test(n)) return "stew";
      return "chunky";
    }
    if (pool === "snack") {
      if (/Lassi|Chaas|Sharbat|Drink/.test(n)) return "glass";
      if (/Tikka|Skewers/.test(n)) return "tikka";
      if (/Makhana/.test(n) && !/Chaat/.test(n)) return "makhana";
      if (/Dhokla/.test(n)) return "dhokla";
      if (/Muthia/.test(n)) return "muthia";
      if (/Idiyappam/.test(n)) return "idiyappam";
      if (/Dosa|Pesarattu/.test(n)) return "dosa";
      if (/Chilla|Cheela|Thepla|Thalipeeth|Paratha|Rotti|Roti|Puttu/.test(n)) return "flat";
      if (/Upma|Pongal|Poha|Millet/.test(n)) return "mound";
      return "chaat";
    }
    return "chaat";
  }

  function artOf(r, pool) {
    const parts = partsOf(r);
    return {
      r, pool, kind: kindOf(r, pool), parts, seed: r.id,
      top: parts[0] ? parts[0].color : "#d9c7a3",
      seeds: has(r, SEED_NAMES),
    };
  }

  // Colours for scattered pieces, in proportion to each ingredient's weight.
  function pieceColors(parts, count, rand, skipFirst) {
    const list = (skipFirst ? parts.slice(1) : parts).filter((p) => p.g > 0);
    const total = list.reduce((s, p) => s + p.g, 0) || 1;
    const out = [];
    for (let i = 0; i < count; i++) {
      let x = rand() * total;
      const pick = list.find((p) => (x -= p.g) <= 0) || list[0];
      out.push(pick ? pick : { name: "", color: "#c9b48a" });
    }
    return out;
  }

  // ---------- containers ----------

  function shadow(cx, cy, rx, ry) {
    return ellipse(cx, cy, rx, ry, { fill: "#000", opacity: 0.13 });
  }

  // A steel katori seen from above. `inner` is the food, drawn within r * 0.8.
  function katori(cx, cy, R, inner) {
    return shadow(cx + R * 0.06, cy + R * 0.12, R, R * 0.96) +
      circle(cx, cy, R, { fill: "url(#ma-steel)", stroke: "#a3acb4", "stroke-width": R * 0.04 }) +
      inner +
      circle(cx, cy, R * 0.8, { fill: "none", stroke: "rgba(40,40,40,.2)", "stroke-width": R * 0.05 }) +
      path(`M ${n1(cx - R * 0.66)} ${n1(cy - R * 0.5)} A ${n1(R * 0.9)} ${n1(R * 0.9)} 0 0 1 ${n1(cx + R * 0.1)} ${n1(cy - R * 0.88)}`,
        { fill: "none", stroke: "#fff", "stroke-opacity": 0.75, "stroke-width": R * 0.05, "stroke-linecap": "round" });
  }

  // A ceramic plate or a steel thali seen from above.
  function plate(cx, cy, R, steel) {
    return shadow(cx + R * 0.04, cy + R * 0.08, R, R * 0.97) +
      circle(cx, cy, R, { fill: steel ? "url(#ma-steel)" : "url(#ma-plate)", stroke: steel ? "#a3acb4" : "#d5dadf", "stroke-width": R * 0.02 }) +
      circle(cx, cy, R * 0.88, { fill: "none", stroke: steel ? "rgba(60,60,60,.16)" : "rgba(60,60,60,.08)", "stroke-width": R * 0.015 });
  }

  // ---------- foods in a katori ----------

  function leaf(x, y, s, deg, color) {
    return ellipse(x, y, s, s * 0.48, { fill: color, transform: rot(deg, x, y) });
  }

  function liquidFood(a, cx, cy, rf, rand) {
    let base = mix(a.top, "#d98c2b", 0.12);
    if (/Kadhi/.test(a.r.name)) base = "#f1dc93";
    if (/Palak/.test(a.r.name)) base = mix(base, "#2f7d32", 0.45);
    let s = circle(cx, cy, rf, { fill: base });
    s += ellipse(cx - rf * 0.22, cy - rf * 0.28, rf * 0.5, rf * 0.24, { fill: lighter(base, 0.35), opacity: 0.5 });
    for (let i = 0; i < 7; i++) {
      const [x, y] = spot(rand, cx, cy, rf * 0.7);
      s += circle(x, y, rf * (0.03 + rand() * 0.04), { fill: lighter(base, 0.45), opacity: 0.8 });
    }
    for (let i = 0; i < 6; i++) {
      const [x, y] = spot(rand, cx, cy, rf * 0.6);
      s += leaf(x, y, rf * 0.12, rand() * 180, i % 2 ? "#3d8b37" : "#4f9d3f");
    }
    for (let i = 0; i < 7; i++) {
      const [x, y] = spot(rand, cx, cy, rf * 0.65);
      s += ellipse(x, y, rf * 0.05, rf * 0.022, { fill: "#6b4a2b", transform: rot(rand() * 180, x, y) });
    }
    return s;
  }

  // One piece of vegetable, shaped after what it is.
  function piece(p, x, y, s, rand) {
    const c = p.color;
    const name = p.name;
    const deg = rand() * 180;
    if (/peas|Pomegranate|Chia|Peanuts/.test(name)) return circle(x, y, s * 0.42, { fill: c, stroke: darker(c, 0.2), "stroke-width": s * 0.06 });
    if (/Cauliflower/.test(name)) {
      return circle(x - s * 0.25, y, s * 0.36, { fill: c }) + circle(x + s * 0.22, y - s * 0.1, s * 0.34, { fill: lighter(c, 0.2) }) +
        circle(x, y + s * 0.25, s * 0.32, { fill: darker(c, 0.06) });
    }
    if (/beans|Drumstick|Bhindi|Kundru|Parwal|Karela/.test(name)) {
      return rect(x - s * 0.7, y - s * 0.2, s * 1.4, s * 0.4, s * 0.2, { fill: c, stroke: darker(c, 0.2), "stroke-width": s * 0.05, transform: rot(deg, x, y) });
    }
    if (/Paneer/.test(name)) return rect(x - s * 0.45, y - s * 0.45, s * 0.9, s * 0.9, s * 0.15, { fill: "#fffaf0", stroke: "#e3d6bd", "stroke-width": s * 0.06, transform: rot(deg, x, y) });
    if (/Mushrooms/.test(name)) return ellipse(x, y, s * 0.55, s * 0.42, { fill: c, stroke: darker(c, 0.25), "stroke-width": s * 0.06 });
    if (/Onion/.test(name)) return ellipse(x, y, s * 0.55, s * 0.28, { fill: "none", stroke: c, "stroke-width": s * 0.14, transform: rot(deg, x, y) });
    if (/Spinach|Methi|leaves|Coriander|Mint|greens|spinach|Dill|Lettuce/.test(name)) return leaf(x, y, s * 0.6, deg, c);
    return rect(x - s * 0.42, y - s * 0.42, s * 0.84, s * 0.84, s * 0.2, { fill: c, stroke: darker(c, 0.18), "stroke-width": s * 0.05, transform: rot(deg, x, y) });
  }

  function chunkyFood(a, cx, cy, rf, rand) {
    const base = mix(a.top, "#d39a4c", 0.4);
    let s = circle(cx, cy, rf, { fill: base });
    s += ellipse(cx - rf * 0.2, cy - rf * 0.3, rf * 0.45, rf * 0.2, { fill: lighter(base, 0.3), opacity: 0.45 });
    pieceColors(a.parts, 13, rand).forEach((p) => {
      const [x, y] = spot(rand, cx, cy, rf * 0.72);
      s += piece(p, x, y, rf * (0.2 + rand() * 0.08), rand);
    });
    for (let i = 0; i < 4; i++) {
      const [x, y] = spot(rand, cx, cy, rf * 0.6);
      s += leaf(x, y, rf * 0.1, rand() * 180, "#3d8b37");
    }
    return s;
  }

  function stewFood(a, cx, cy, rf, rand) {
    const base = /Posto|Shukto/.test(a.r.name) ? "#efe6cc" : mix(a.top, "#f3ead6", 0.55);
    let s = circle(cx, cy, rf, { fill: base });
    pieceColors(a.parts, 10, rand).forEach((p) => {
      const [x, y] = spot(rand, cx, cy, rf * 0.68);
      s += piece(p, x, y, rf * 0.2, rand);
    });
    for (let i = 0; i < 5; i++) {
      const [x, y] = spot(rand, cx, cy, rf * 0.6);
      s += leaf(x, y, rf * 0.09, rand() * 180, "#2e6b2a");
    }
    return s;
  }

  function mashFood(a, cx, cy, rf, rand) {
    const base = mix(a.top, "#8a5a3a", 0.45);
    let s = circle(cx, cy, rf, { fill: base });
    for (let i = 0; i < 10; i++) {
      const [x, y] = spot(rand, cx, cy, rf * 0.7);
      s += path(`M ${n1(x)} ${n1(y)} q ${n1(rf * 0.15)} ${n1(-rf * 0.12)} ${n1(rf * 0.3)} 0`, { fill: "none", stroke: lighter(base, 0.25), "stroke-width": rf * 0.04, "stroke-linecap": "round" });
    }
    pieceColors(a.parts, 8, rand, true).forEach((p) => {
      const [x, y] = spot(rand, cx, cy, rf * 0.65);
      s += circle(x, y, rf * 0.07, { fill: p.color });
    });
    return s;
  }

  function greensFood(a, cx, cy, rf, rand) {
    const green = a.parts.find((p) => /Spinach|Methi|Mustard|Amaranth|Moringa|spinach|greens|Dill/.test(p.name));
    const base = darker(green ? green.color : "#2f7d32", 0.12);
    let s = circle(cx, cy, rf, { fill: base });
    for (let i = 0; i < 9; i++) {
      const [x, y] = spot(rand, cx, cy, rf * 0.62);
      s += path(`M ${n1(x - rf * 0.18)} ${n1(y)} q ${n1(rf * 0.18)} ${n1(-rf * 0.16)} ${n1(rf * 0.36)} 0`,
        { fill: "none", stroke: i % 2 ? lighter(base, 0.25) : darker(base, 0.25), "stroke-width": rf * 0.05, "stroke-linecap": "round" });
    }
    a.parts.filter((p) => /Paneer|Pumpkin|peas|Coconut/.test(p.name)).forEach((p) => {
      for (let i = 0; i < 5; i++) {
        const [x, y] = spot(rand, cx, cy, rf * 0.6);
        s += piece(p, x, y, rf * 0.22, rand);
      }
    });
    for (let i = 0; i < 6; i++) {
      const [x, y] = spot(rand, cx, cy, rf * 0.6);
      s += ellipse(x, y, rf * 0.045, rf * 0.025, { fill: "#f1e6c8", transform: rot(rand() * 180, x, y) });
    }
    return s;
  }

  // Raita, pachadi and plain dahi: white, tinted by what is mixed in.
  const RAITA_TINT = { "Beetroot": 0.55, "Spinach (palak)": 0.25, "Carrot": 0.22, "Tomato": 0.12, "Pineapple": 0.22,
    "Avocado": 0.3, "Bottle gourd (lauki)": 0.06, "Cucumber": 0.08, "Mint (pudina)": 0.12 };
  function yogurtFood(a, cx, cy, rf, rand) {
    const addin = a.parts.find((p) => !/Dahi|Hung curd|Milk/.test(p.name));
    const base = addin ? mix("#f8f7f1", addin.color, RAITA_TINT[addin.name] || 0.05) : "#f8f7f1";
    let s = circle(cx, cy, rf, { fill: base });
    s += ellipse(cx - rf * 0.2, cy - rf * 0.3, rf * 0.45, rf * 0.2, { fill: "#fff", opacity: 0.7 });
    if (addin) {
      for (let i = 0; i < 12; i++) {
        const [x, y] = spot(rand, cx, cy, rf * 0.7);
        s += circle(x, y, rf * (0.03 + rand() * 0.04), { fill: addin.color, opacity: 0.85 });
      }
    }
    for (let i = 0; i < 6; i++) {
      const [x, y] = spot(rand, cx, cy, rf * 0.55);
      s += ellipse(x, y, rf * 0.045, rf * 0.02, { fill: "#7a5230", transform: rot(rand() * 180, x, y) });
    }
    return s;
  }

  function dryFood(a, cx, cy, rf, rand) {
    const base = mix(a.top, "#faf7ee", 0.3);
    let s = circle(cx, cy, rf, { fill: base });
    pieceColors(a.parts, 26, rand).forEach((p) => {
      const [x, y] = spot(rand, cx, cy, rf * 0.78);
      const w = rf * (0.08 + rand() * 0.08);
      s += rect(x - w / 2, y - w / 3, w, w / 1.5, w * 0.2, { fill: p.color, transform: rot(rand() * 180, x, y) });
    });
    for (let i = 0; i < 10; i++) {
      const [x, y] = spot(rand, cx, cy, rf * 0.75);
      s += rect(x, y, rf * 0.1, rf * 0.04, rf * 0.02, { fill: "#fffdf6", transform: rot(rand() * 180, x, y) });
    }
    for (let i = 0; i < 3; i++) {
      const [x, y] = spot(rand, cx, cy, rf * 0.5);
      s += leaf(x, y, rf * 0.13, rand() * 180, "#2e6b2a");
    }
    for (let i = 0; i < 8; i++) {
      const [x, y] = spot(rand, cx, cy, rf * 0.7);
      s += circle(x, y, rf * 0.022, { fill: "#2b2118" });
    }
    return s;
  }

  function chutneyFood(a, cx, cy, rf, rand) {
    const main = a.parts[0];
    const base = main ? (/Coconut/.test(main.name) ? mix(main.color, "#4caf50", 0.12) : main.color) : "#4caf50";
    let s = circle(cx, cy, rf, { fill: base });
    s += path(`M ${n1(cx - rf * 0.5)} ${n1(cy)} q ${n1(rf * 0.5)} ${n1(-rf * 0.6)} ${n1(rf * 1)} 0`, { fill: "none", stroke: lighter(base, 0.35), "stroke-width": rf * 0.1, "stroke-linecap": "round", opacity: 0.8 });
    a.parts.slice(1).forEach((p) => {
      for (let i = 0; i < 4; i++) {
        const [x, y] = spot(rand, cx, cy, rf * 0.65);
        s += circle(x, y, rf * 0.06, { fill: p.color, opacity: 0.9 });
      }
    });
    return s;
  }

  // ---------- foods on a plate ----------

  function roti(cx, cy, R, color, rand, count) {
    let s = "";
    for (let k = (count || 2) - 1; k >= 0; k--) {
      const ox = k * R * 0.2, oy = -k * R * 0.14;
      s += circle(cx + ox, cy + oy, R, { fill: k ? darker(color, 0.08) : color, stroke: darker(color, 0.22), "stroke-width": R * 0.03 });
    }
    for (let i = 0; i < 11; i++) {
      const [x, y] = spot(rand, cx, cy, R * 0.78);
      s += ellipse(x, y, R * (0.05 + rand() * 0.07), R * (0.03 + rand() * 0.04), { fill: darker(color, 0.5), opacity: 0.45, transform: rot(rand() * 180, x, y) });
    }
    return s;
  }

  function rice(a, cx, cy, R, rand) {
    let base = a.top;
    if (/Lemon/.test(a.r.name)) base = "#f2d777";
    if (/Curd Rice/.test(a.r.name)) base = "#fbf7ec";
    let s = ellipse(cx, cy, R, R * 0.86, { fill: base, stroke: darker(base, 0.12), "stroke-width": R * 0.03 });
    for (let i = 0; i < 46; i++) {
      const [x, y] = spot(rand, cx, cy, R * 0.82);
      s += ellipse(x, y, R * 0.07, R * 0.03, { fill: lighter(base, 0.45), transform: rot(rand() * 180, x, y) });
    }
    a.parts.slice(1).forEach((p) => {
      for (let i = 0; i < 4; i++) {
        const [x, y] = spot(rand, cx, cy, R * 0.7);
        s += circle(x, y, R * 0.06, { fill: p.color });
      }
    });
    return s;
  }

  function sweetPotato(cx, cy, R, rand) {
    let s = "";
    for (let i = 0; i < 5; i++) {
      const [x, y] = spot(rand, cx, cy, R * 0.55);
      const deg = rand() * 180;
      s += path(`M ${n1(x - R * 0.35)} ${n1(y)} Q ${n1(x)} ${n1(y - R * 0.38)} ${n1(x + R * 0.35)} ${n1(y)} Z`,
        { fill: "#f0953f", stroke: "#8e4a3a", "stroke-width": R * 0.05, transform: rot(deg, x, y) });
      s += circle(x, y - R * 0.08, R * 0.04, { fill: "#6b4a2b", transform: rot(deg, x, y) });
    }
    return s;
  }

  function idiyappam(cx, cy, R, rand) {
    let s = circle(cx, cy, R * 0.9, { fill: "#f8f4ea" });
    for (let i = 0; i < 22; i++) {
      const [x, y] = spot(rand, cx, cy, R * 0.6);
      s += path(`M ${n1(x - R * 0.3)} ${n1(y)} c ${n1(R * 0.1)} ${n1(-R * 0.25)} ${n1(R * 0.4)} ${n1(R * 0.25)} ${n1(R * 0.6)} 0`,
        { fill: "none", stroke: i % 3 ? "#ffffff" : "#e8e1cf", "stroke-width": R * 0.04, "stroke-linecap": "round" });
    }
    for (let i = 0; i < 10; i++) {
      const [x, y] = spot(rand, cx, cy, R * 0.5);
      s += rect(x, y, R * 0.08, R * 0.04, R * 0.02, { fill: "#fffdf6", stroke: "#efe7d2", "stroke-width": R * 0.01 });
    }
    return s;
  }

  function saladPlate(a, cx, cy, R, rand, noPlate) {
    let s = noPlate ? "" : plate(cx, cy, R, false);
    const r0 = R * 0.78;
    const want = (re) => a.parts.find((p) => re.test(p.name));
    // lettuce bed
    if (want(/Lettuce/)) {
      for (let i = 0; i < 4; i++) {
        const [x, y] = spot(rand, cx, cy, r0 * 0.5);
        s += path(`M ${n1(x - R * 0.3)} ${n1(y)} q ${n1(R * 0.1)} ${n1(-R * 0.3)} ${n1(R * 0.3)} ${n1(-R * 0.2)} q ${n1(R * 0.2)} ${n1(R * 0.05)} ${n1(R * 0.3)} ${n1(R * 0.25)} q ${n1(-R * 0.25)} ${n1(R * 0.2)} ${n1(-R * 0.6)} ${n1(-R * 0.05)} Z`,
          { fill: i % 2 ? "#8bc34a" : "#7cb342", stroke: "#5f8f2f", "stroke-width": R * 0.015 });
      }
    }
    const pieces = [
      [/Cucumber/, 4, (x, y, s2) => circle(x, y, s2 * 0.5, { fill: "#e3f0c8", stroke: "#4f8a2b", "stroke-width": s2 * 0.12 })],
      [/Tomato/, 3, (x, y, s2, d) => path(`M ${n1(x - s2 * 0.5)} ${n1(y)} A ${n1(s2 * 0.5)} ${n1(s2 * 0.5)} 0 0 1 ${n1(x + s2 * 0.5)} ${n1(y)} Z`, { fill: "#e5533d", stroke: "#b93a28", "stroke-width": s2 * 0.08, transform: rot(d, x, y) })],
      [/Carrot/, 4, (x, y, s2, d) => rect(x - s2 * 0.55, y - s2 * 0.12, s2 * 1.1, s2 * 0.24, s2 * 0.1, { fill: "#f08a24", transform: rot(d, x, y) })],
      [/Onion/, 2, (x, y, s2) => circle(x, y, s2 * 0.42, { fill: "none", stroke: "#b5658a", "stroke-width": s2 * 0.1 })],
      [/Beetroot/, 4, (x, y, s2, d) => rect(x - s2 * 0.22, y - s2 * 0.22, s2 * 0.44, s2 * 0.44, s2 * 0.08, { fill: "#9e1f4e", transform: rot(d, x, y) })],
      [/Avocado/, 3, (x, y, s2, d) => path(`M ${n1(x - s2 * 0.6)} ${n1(y)} Q ${n1(x)} ${n1(y - s2 * 0.55)} ${n1(x + s2 * 0.6)} ${n1(y)} Q ${n1(x)} ${n1(y - s2 * 0.25)} ${n1(x - s2 * 0.6)} ${n1(y)} Z`, { fill: "#cfe08a", stroke: "#3e5b2a", "stroke-width": s2 * 0.1, transform: rot(d, x, y) })],
      [/Sweet potato/, 3, (x, y, s2, d) => rect(x - s2 * 0.25, y - s2 * 0.25, s2 * 0.5, s2 * 0.5, s2 * 0.1, { fill: "#f0953f", stroke: "#8e4a3a", "stroke-width": s2 * 0.06, transform: rot(d, x, y) })],
      [/Radish/, 3, (x, y, s2) => circle(x, y, s2 * 0.32, { fill: "#fbf8f2", stroke: "#e0d6dc", "stroke-width": s2 * 0.06 })],
      [/Pomegranate/, 5, (x, y, s2) => circle(x, y, s2 * 0.13, { fill: "#c62839" })],
    ];
    pieces.forEach(([re, count, draw]) => {
      if (!want(re)) return;
      for (let i = 0; i < count; i++) {
        const [x, y] = spot(rand, cx, cy, r0 * 0.72);
        s += draw(x, y, R * 0.26, rand() * 180);
      }
    });
    if (has(a.r, /Lemon/)) {
      const x = cx + r0 * 0.55, y = cy + r0 * 0.45;
      s += path(`M ${n1(x)} ${n1(y)} l ${n1(R * 0.2)} ${n1(-R * 0.05)} a ${n1(R * 0.2)} ${n1(R * 0.2)} 0 0 1 ${n1(-R * 0.12)} ${n1(R * 0.18)} Z`, { fill: "#f7d945", stroke: "#d4b520", "stroke-width": R * 0.02 });
    }
    if (a.seeds) s += seedSprinkle(cx, cy, r0 * 0.7, R * 0.03, rand);
    return s;
  }

  function seedSprinkle(cx, cy, r, size, rand) {
    const colors = ["#6e8b3d", "#9a9a8a", "#8b5a2b", "#2f2f2f", "#f2e6c9"];
    let s = "";
    for (let i = 0; i < 26; i++) {
      const [x, y] = spot(rand, cx, cy, r);
      s += ellipse(x, y, size, size * 0.6, { fill: colors[i % colors.length], transform: rot(rand() * 180, x, y) });
    }
    return s;
  }

  // Grilled chicken tikka / tandoori pieces, with onion rings and lemon.
  function tikka(a, cx, cy, R, rand) {
    const n = a.r.name;
    let c = "#c2652e";
    if (/Hariyali/.test(n)) c = "#8f9a3c";
    if (/Malai/.test(n)) c = "#e3c18c";
    if (/Achari/.test(n)) c = "#c98a3a";
    if (/Pepper|Curry Leaf/.test(n)) c = "#a8692f";
    if (/Paneer/.test(n)) c = "#f4dcb0";
    let s = "";
    for (let i = 0; i < 5; i++) {
      const ang = (i / 5) * Math.PI * 2 + rand() * 0.4;
      const x = cx + Math.cos(ang) * R * 0.38, y = cy + Math.sin(ang) * R * 0.32;
      const d = rand() * 90;
      s += rect(x - R * 0.2, y - R * 0.16, R * 0.4, R * 0.32, R * 0.1, { fill: c, stroke: darker(c, 0.3), "stroke-width": R * 0.025, transform: rot(d, x, y) });
      s += path(`M ${n1(x - R * 0.12)} ${n1(y - R * 0.06)} l ${n1(R * 0.24)} 0 M ${n1(x - R * 0.12)} ${n1(y + R * 0.06)} l ${n1(R * 0.24)} 0`,
        { stroke: "#4a2a14", "stroke-width": R * 0.035, "stroke-linecap": "round", opacity: 0.7, transform: rot(d + 30, x, y) });
    }
    s += circle(cx, cy, R * 0.15, { fill: "none", stroke: "#b5658a", "stroke-width": R * 0.04 });
    s += leaf(cx + R * 0.05, cy - R * 0.05, R * 0.1, 30, "#4caf50");
    s += path(`M ${n1(cx + R * 0.55)} ${n1(cy + R * 0.45)} l ${n1(R * 0.22)} ${n1(-R * 0.05)} a ${n1(R * 0.22)} ${n1(R * 0.22)} 0 0 1 ${n1(-R * 0.14)} ${n1(R * 0.2)} Z`, { fill: "#f7d945", stroke: "#d4b520", "stroke-width": R * 0.02 });
    return s;
  }

  function fish(a, cx, cy, R, rand) {
    const c = /Hariyali/.test(a.r.name) ? "#a7a34a" : /Curry Leaf/.test(a.r.name) ? "#c98d48" : "#e2a35c";
    let s = "";
    [[-0.18, -0.12, 20], [0.2, 0.18, -15]].forEach(([ox, oy, d]) => {
      const x = cx + R * ox, y = cy + R * oy;
      s += path(`M ${n1(x - R * 0.5)} ${n1(y)} Q ${n1(x)} ${n1(y - R * 0.32)} ${n1(x + R * 0.5)} ${n1(y)} Q ${n1(x)} ${n1(y + R * 0.32)} ${n1(x - R * 0.5)} ${n1(y)} Z`,
        { fill: c, stroke: darker(c, 0.3), "stroke-width": R * 0.025, transform: rot(d, x, y) });
      for (let k = -1; k <= 1; k++) {
        s += path(`M ${n1(x + k * R * 0.18 - R * 0.06)} ${n1(y - R * 0.14)} l ${n1(R * 0.12)} ${n1(R * 0.28)}`,
          { stroke: "#5a3214", "stroke-width": R * 0.03, opacity: 0.6, "stroke-linecap": "round", transform: rot(d, x, y) });
      }
    });
    s += path(`M ${n1(cx + R * 0.45)} ${n1(cy - R * 0.5)} l ${n1(R * 0.22)} ${n1(-R * 0.05)} a ${n1(R * 0.22)} ${n1(R * 0.22)} 0 0 1 ${n1(-R * 0.14)} ${n1(R * 0.2)} Z`, { fill: "#f7d945", stroke: "#d4b520", "stroke-width": R * 0.02 });
    s += leaf(cx - R * 0.5, cy + R * 0.42, R * 0.1, -20, "#3d8b37") + leaf(cx - R * 0.38, cy + R * 0.5, R * 0.09, 40, "#4caf50");
    return s;
  }

  function patra(cx, cy, R) {
    let s = rect(cx - R * 0.6, cy - R * 0.42, R * 1.2, R * 0.84, R * 0.14, { fill: "#4f9a3a", stroke: "#2f6b22", "stroke-width": R * 0.03 });
    s += path(`M ${n1(cx - R * 0.6)} ${n1(cy)} L ${n1(cx + R * 0.6)} ${n1(cy)}`, { stroke: "#a8d08a", "stroke-width": R * 0.03 });
    for (let k = -2; k <= 2; k++) {
      s += path(`M ${n1(cx + k * R * 0.22)} ${n1(cy)} l ${n1(R * 0.1)} ${n1(-R * 0.3)} M ${n1(cx + k * R * 0.22)} ${n1(cy)} l ${n1(R * 0.1)} ${n1(R * 0.3)}`, { stroke: "#8cc06e", "stroke-width": R * 0.02 });
    }
    s += ellipse(cx + R * 0.05, cy - R * 0.05, R * 0.32, R * 0.18, { fill: "#e2a35c", stroke: "#9a6a30", "stroke-width": R * 0.02 });
    s += ellipse(cx + R * 0.05, cy - R * 0.08, R * 0.24, R * 0.1, { fill: "#5cae4a" });
    return s;
  }

  function seekh(cx, cy, R) {
    let s = path(`M ${n1(cx - R * 0.75)} ${n1(cy + R * 0.3)} L ${n1(cx + R * 0.75)} ${n1(cy - R * 0.3)}`, { stroke: "#9aa3aa", "stroke-width": R * 0.03 });
    [-0.28, 0, 0.28].forEach((off) => {
      const x = cx + R * off * 0.2, y = cy + R * off;
      s += rect(x - R * 0.55, y - R * 0.1, R * 1.1, R * 0.2, R * 0.1, { fill: "#b86a36", stroke: "#6b3a1a", "stroke-width": R * 0.025, transform: rot(-20, x, y) });
      for (let k = -2; k <= 2; k++) s += circle(x + k * R * 0.18, y - k * R * 0.065, R * 0.025, { fill: "#4a2a14", opacity: 0.6 });
    });
    s += leaf(cx + R * 0.5, cy + R * 0.4, R * 0.1, 10, "#4caf50");
    return s;
  }

  function wobblyDisc(cx, cy, R, rand, fill, stroke) {
    let d = "";
    const steps = 14;
    for (let i = 0; i <= steps; i++) {
      const t = (i / steps) * Math.PI * 2;
      const rr = R * (0.92 + rand() * 0.1);
      d += (i ? " L " : "M ") + n1(cx + Math.cos(t) * rr) + " " + n1(cy + Math.sin(t) * rr);
    }
    return path(d + " Z", { fill, stroke, "stroke-width": R * 0.03, "stroke-linejoin": "round" });
  }

  function omelette(a, cx, cy, R, rand) {
    let s = wobblyDisc(cx, cy, R * 0.72, rand, "#f7d55a", "#d9a92c");
    s += ellipse(cx - R * 0.15, cy - R * 0.2, R * 0.3, R * 0.14, { fill: "#fbe58f", opacity: 0.7 });
    pieceColors(a.parts.filter((p) => !/Egg/.test(p.name)), 14, rand).forEach((p) => {
      if (!p.name) return;
      const [x, y] = spot(rand, cx, cy, R * 0.55);
      s += /Onion/.test(p.name) ? ellipse(x, y, R * 0.05, R * 0.025, { fill: "#b5658a", transform: rot(rand() * 180, x, y) })
        : leaf(x, y, R * 0.06, rand() * 180, p.color);
    });
    return s;
  }

  function scramble(a, cx, cy, R, rand) {
    let s = "";
    for (let i = 0; i < 22; i++) {
      const [x, y] = spot(rand, cx, cy, R * 0.55);
      s += ellipse(x, y, R * (0.1 + rand() * 0.06), R * (0.07 + rand() * 0.04), { fill: i % 5 ? "#fbf4d6" : "#f6d365", stroke: "#e2cf98", "stroke-width": R * 0.01, transform: rot(rand() * 180, x, y) });
    }
    pieceColors(a.parts.filter((p) => !/Egg/.test(p.name)), 12, rand).forEach((p) => {
      if (!p.name) return;
      const [x, y] = spot(rand, cx, cy, R * 0.5);
      s += piece(p, x, y, R * 0.14, rand);
    });
    return s;
  }

  // Four boiled egg-white halves; only one has its yolk.
  function boiled(a, cx, cy, R, rand) {
    let s = "";
    [[-0.3, -0.2], [0.3, -0.2], [-0.3, 0.25], [0.3, 0.25]].forEach(([ox, oy], i) => {
      const x = cx + R * ox, y = cy + R * oy;
      s += ellipse(x, y, R * 0.24, R * 0.17, { fill: "#fffdf7", stroke: "#e6dfcc", "stroke-width": R * 0.02 });
      s += ellipse(x, y, R * 0.11, R * 0.08, { fill: i === 0 ? "#f5b700" : "#f4efe3" });
    });
    for (let i = 0; i < 8; i++) {
      const [x, y] = spot(rand, cx, cy, R * 0.6);
      s += ellipse(x, y, R * 0.04, R * 0.02, { fill: i % 2 ? "#b5658a" : "#3d8b37", transform: rot(rand() * 180, x, y) });
    }
    return s;
  }

  function flat(a, cx, cy, R, rand) {
    const base = mix(a.top, "#e0b060", 0.35);
    let s = wobblyDisc(cx, cy, R * 0.74, rand, base, darker(base, 0.25));
    for (let i = 0; i < 14; i++) {
      const [x, y] = spot(rand, cx, cy, R * 0.6);
      s += circle(x, y, R * (0.02 + rand() * 0.04), { fill: darker(base, 0.35), opacity: 0.5 });
    }
    pieceColors(a.parts, 10, rand, true).forEach((p) => {
      if (!p.name) return;
      const [x, y] = spot(rand, cx, cy, R * 0.55);
      s += circle(x, y, R * 0.04, { fill: p.color });
    });
    return s;
  }

  function dosa(a, cx, cy, R) {
    const c = /Pesarattu/.test(a.r.name) ? "#b9b25a" : "#d9a24f";
    let s = path(`M ${n1(cx - R * 0.8)} ${n1(cy + R * 0.1)} A ${n1(R * 0.8)} ${n1(R * 0.6)} 0 0 1 ${n1(cx + R * 0.8)} ${n1(cy + R * 0.1)} Z`,
      { fill: c, stroke: darker(c, 0.3), "stroke-width": R * 0.03 });
    s += path(`M ${n1(cx - R * 0.8)} ${n1(cy + R * 0.1)} L ${n1(cx + R * 0.8)} ${n1(cy + R * 0.1)}`, { stroke: darker(c, 0.35), "stroke-width": R * 0.05 });
    for (let i = 0; i < 7; i++) s += circle(cx - R * 0.5 + i * R * 0.17, cy - R * 0.15 - (i % 2) * R * 0.1, R * 0.03, { fill: darker(c, 0.4), opacity: 0.5 });
    s += katoriSmall(cx + R * 0.55, cy + R * 0.48, R * 0.22, "#e9b23a");
    return s;
  }

  function katoriSmall(cx, cy, R, fill) {
    return circle(cx, cy, R, { fill: "url(#ma-steel)", stroke: "#a3acb4", "stroke-width": R * 0.06 }) + circle(cx, cy, R * 0.75, { fill });
  }

  function mound(a, cx, cy, R, rand) {
    let base = mix(a.top, "#f3e3b5", 0.2);
    if (/Poha/.test(a.r.name)) base = "#f4dc84";
    let s = ellipse(cx, cy, R * 0.7, R * 0.58, { fill: base, stroke: darker(base, 0.15), "stroke-width": R * 0.02 });
    for (let i = 0; i < 26; i++) {
      const [x, y] = spot(rand, cx, cy, R * 0.55);
      s += ellipse(x, y, R * 0.05, R * 0.025, { fill: lighter(base, 0.4), transform: rot(rand() * 180, x, y) });
    }
    pieceColors(a.parts, 12, rand, true).forEach((p) => {
      if (!p.name) return;
      const [x, y] = spot(rand, cx, cy, R * 0.5);
      s += circle(x, y, R * 0.05, { fill: p.color });
    });
    for (let i = 0; i < 3; i++) {
      const [x, y] = spot(rand, cx, cy, R * 0.4);
      s += leaf(x, y, R * 0.08, rand() * 180, "#2e6b2a");
    }
    return s;
  }

  function dhokla(cx, cy, R, rand) {
    let s = "";
    [[-0.27, -0.25], [0.27, -0.25], [-0.27, 0.27], [0.27, 0.27]].forEach(([ox, oy]) => {
      const x = cx + R * ox, y = cy + R * oy;
      s += rect(x - R * 0.24, y - R * 0.24, R * 0.48, R * 0.48, R * 0.06, { fill: "#f3d36b", stroke: "#cfa83c", "stroke-width": R * 0.02 });
      for (let i = 0; i < 4; i++) s += circle(x - R * 0.12 + rand() * R * 0.24, y - R * 0.12 + rand() * R * 0.24, R * 0.02, { fill: "#2b2118" });
      s += leaf(x + R * 0.08, y + R * 0.08, R * 0.06, rand() * 180, "#3d8b37");
    });
    return s;
  }

  function muthia(cx, cy, R, rand) {
    let s = "";
    for (let i = 0; i < 5; i++) {
      const x = cx - R * 0.45 + i * R * 0.22, y = cy + (i % 2 ? R * 0.12 : -R * 0.12);
      s += rect(x - R * 0.09, y - R * 0.3, R * 0.18, R * 0.6, R * 0.08, { fill: "#d9cf9a", stroke: "#9f9459", "stroke-width": R * 0.02, transform: rot(15, x, y) });
      for (let k = 0; k < 3; k++) s += circle(x, y - R * 0.15 + k * R * 0.15, R * 0.02, { fill: "#2b2118" });
    }
    return s;
  }

  function makhana(cx, cy, R, rand) {
    let s = "";
    for (let i = 0; i < 26; i++) {
      const [x, y] = spot(rand, cx, cy, R * 0.55);
      s += circle(x, y, R * 0.09, { fill: "#fbf7ee", stroke: "#e0d6c2", "stroke-width": R * 0.015 });
      s += circle(x + R * 0.03, y - R * 0.02, R * 0.025, { fill: "#a07a50", opacity: 0.7 });
    }
    return s;
  }

  function chaat(a, cx, cy, R, rand) {
    let s = "";
    pieceColors(a.parts, 30, rand).forEach((p) => {
      if (!p.name) return;
      const [x, y] = spot(rand, cx, cy, R * 0.55);
      s += piece(p, x, y, R * 0.15, rand);
    });
    for (let i = 0; i < 10; i++) {
      const [x, y] = spot(rand, cx, cy, R * 0.55);
      s += circle(x, y, R * 0.02, { fill: "#7a5230" });
    }
    return s;
  }

  function nuts(cx, cy, R, rand) {
    let s = circle(cx, cy, R * 0.85, { fill: "url(#ma-plate)", stroke: "#d5dadf", "stroke-width": R * 0.03 });
    for (let i = 0; i < 6; i++) {
      const [x, y] = spot(rand, cx - R * 0.2, cy - R * 0.1, R * 0.32);
      s += path(`M ${n1(x)} ${n1(y - R * 0.13)} Q ${n1(x + R * 0.1)} ${n1(y)} ${n1(x)} ${n1(y + R * 0.13)} Q ${n1(x - R * 0.1)} ${n1(y)} ${n1(x)} ${n1(y - R * 0.13)} Z`,
        { fill: "#b87a4b", stroke: "#7c4e2a", "stroke-width": R * 0.015, transform: rot(rand() * 180, x, y) });
    }
    for (let i = 0; i < 3; i++) {
      const x = cx + R * 0.28 + (i - 1) * R * 0.12, y = cy - R * 0.3 + i * R * 0.18;
      s += circle(x, y, R * 0.12, { fill: "#a0744a", stroke: "#6e4c2a", "stroke-width": R * 0.015 });
      s += path(`M ${n1(x)} ${n1(y - R * 0.1)} q ${n1(R * 0.05)} ${n1(R * 0.1)} 0 ${n1(R * 0.2)} M ${n1(x - R * 0.06)} ${n1(y - R * 0.05)} q ${n1(R * 0.05)} ${n1(R * 0.04)} 0 ${n1(R * 0.1)}`, { fill: "none", stroke: "#6e4c2a", "stroke-width": R * 0.015 });
    }
    for (let i = 0; i < 2; i++) {
      const x = cx - R * 0.05 + i * R * 0.3, y = cy + R * 0.38;
      s += circle(x, y, R * 0.15, { fill: "#7a4a5a", stroke: "#4f2c38", "stroke-width": R * 0.015 });
      s += circle(x, y, R * 0.07, { fill: "#b5838f" });
    }
    return s;
  }

  // ---------- fruit ----------

  function fruit(a, cx, cy, R, rand) {
    const n = a.r.name;
    let s = "";
    if (/Chaat/.test(n)) {
      s += circle(cx, cy, R * 0.85, { fill: "url(#ma-plate)", stroke: "#d5dadf", "stroke-width": R * 0.03 });
      pieceColors(a.parts, 18, rand).forEach((p) => {
        const [x, y] = spot(rand, cx, cy, R * 0.55);
        s += rect(x - R * 0.08, y - R * 0.08, R * 0.16, R * 0.16, R * 0.03, { fill: p.color, transform: rot(rand() * 90, x, y) });
      });
      return s;
    }
    if (/Amla/.test(n)) {
      [[-0.25, 0.1], [0.22, 0.15], [0, -0.22]].forEach(([ox, oy]) => {
        const x = cx + R * ox, y = cy + R * oy;
        s += circle(x, y, R * 0.28, { fill: "#cfe28a", stroke: "#9cb256", "stroke-width": R * 0.02 });
        s += path(`M ${n1(x)} ${n1(y - R * 0.28)} Q ${n1(x + R * 0.12)} ${n1(y)} ${n1(x)} ${n1(y + R * 0.28)} M ${n1(x - R * 0.14)} ${n1(y - R * 0.24)} Q ${n1(x - R * 0.04)} ${n1(y)} ${n1(x - R * 0.14)} ${n1(y + R * 0.24)}`, { fill: "none", stroke: "#a8bf62", "stroke-width": R * 0.015 });
        s += ellipse(x - R * 0.1, y - R * 0.1, R * 0.07, R * 0.04, { fill: "#fff", opacity: 0.6 });
      });
      return s;
    }
    if (/Guava/.test(n)) {
      s += circle(cx - R * 0.2, cy, R * 0.45, { fill: "#a9cf63", stroke: "#6f9a35", "stroke-width": R * 0.025 });
      s += circle(cx + R * 0.3, cy + R * 0.1, R * 0.38, { fill: "#a9cf63", stroke: "#6f9a35", "stroke-width": R * 0.025 });
      s += circle(cx + R * 0.3, cy + R * 0.1, R * 0.3, { fill: "#f7a1b5" });
      for (let i = 0; i < 9; i++) { const [x, y] = spot(rand, cx + R * 0.3, cy + R * 0.1, R * 0.15); s += circle(x, y, R * 0.02, { fill: "#f6e3a8" }); }
      return s;
    }
    if (/Papaya|Muskmelon/.test(n)) {
      const c = /Papaya/.test(n) ? "#f7913a" : "#f6b16a";
      for (let i = 0; i < 3; i++) {
        const x = cx - R * 0.4 + i * R * 0.4, y = cy;
        s += path(`M ${n1(x - R * 0.18)} ${n1(y - R * 0.5)} Q ${n1(x + R * 0.3)} ${n1(y)} ${n1(x - R * 0.18)} ${n1(y + R * 0.5)} Q ${n1(x + R * 0.02)} ${n1(y)} ${n1(x - R * 0.18)} ${n1(y - R * 0.5)} Z`,
          { fill: c, stroke: /Papaya/.test(n) ? "#9cb256" : "#c9d27a", "stroke-width": R * 0.05 });
        if (/Papaya/.test(n)) for (let k = 0; k < 4; k++) s += circle(x - R * 0.06, y - R * 0.2 + k * R * 0.13, R * 0.025, { fill: "#2b2118" });
      }
      return s;
    }
    if (/Pomegranate/.test(n)) {
      s += circle(cx - R * 0.15, cy - R * 0.05, R * 0.42, { fill: "#c62839", stroke: "#8d1c27", "stroke-width": R * 0.03 });
      s += path(`M ${n1(cx - R * 0.25)} ${n1(cy - R * 0.47)} l ${n1(R * 0.05)} ${n1(-R * 0.12)} l ${n1(R * 0.05)} ${n1(R * 0.08)} l ${n1(R * 0.05)} ${n1(-R * 0.08)} l ${n1(R * 0.05)} ${n1(R * 0.12)} Z`, { fill: "#8d1c27" });
      for (let i = 0; i < 14; i++) { const [x, y] = spot(rand, cx + R * 0.35, cy + R * 0.35, R * 0.22); s += circle(x, y, R * 0.045, { fill: "#e03a52", stroke: "#a31f33", "stroke-width": R * 0.008 }); }
      return s;
    }
    if (/Apple|Plum|Peach/.test(n)) {
      const c = /Apple/.test(n) ? "#d93a3a" : /Plum/.test(n) ? "#7b2c5e" : "#f5a36c";
      [[-0.22, 0.05, 0.4], [0.3, 0.18, 0.32]].forEach(([ox, oy, rr]) => {
        const x = cx + R * ox, y = cy + R * oy;
        s += circle(x, y, R * rr, { fill: c, stroke: darker(c, 0.25), "stroke-width": R * 0.02 });
        s += ellipse(x - R * rr * 0.35, y - R * rr * 0.35, R * rr * 0.22, R * rr * 0.12, { fill: "#fff", opacity: 0.45 });
        s += path(`M ${n1(x)} ${n1(y - R * rr)} l ${n1(R * 0.03)} ${n1(-R * 0.12)}`, { stroke: "#6b4a2b", "stroke-width": R * 0.03, "stroke-linecap": "round" });
        if (/Apple/.test(n)) s += leaf(x + R * 0.1, y - R * rr - R * 0.06, R * 0.08, -30, "#4caf50");
      });
      return s;
    }
    if (/Orange/.test(n)) {
      s += circle(cx - R * 0.2, cy, R * 0.42, { fill: "#f39c2c", stroke: "#c4741c", "stroke-width": R * 0.025 });
      const x = cx + R * 0.32, y = cy + R * 0.15;
      s += circle(x, y, R * 0.32, { fill: "#fbd08a", stroke: "#f39c2c", "stroke-width": R * 0.05 });
      for (let k = 0; k < 8; k++) { const t = (k / 8) * Math.PI * 2; s += path(`M ${n1(x)} ${n1(y)} L ${n1(x + Math.cos(t) * R * 0.27)} ${n1(y + Math.sin(t) * R * 0.27)}`, { stroke: "#f7b24f", "stroke-width": R * 0.02 }); }
      return s;
    }
    if (/Pear/.test(n)) {
      s += path(`M ${n1(cx)} ${n1(cy - R * 0.5)} C ${n1(cx + R * 0.2)} ${n1(cy - R * 0.5)} ${n1(cx + R * 0.15)} ${n1(cy - R * 0.1)} ${n1(cx + R * 0.35)} ${n1(cy + R * 0.2)} C ${n1(cx + R * 0.5)} ${n1(cy + R * 0.55)} ${n1(cx - R * 0.5)} ${n1(cy + R * 0.55)} ${n1(cx - R * 0.35)} ${n1(cy + R * 0.2)} C ${n1(cx - R * 0.15)} ${n1(cy - R * 0.1)} ${n1(cx - R * 0.2)} ${n1(cy - R * 0.5)} ${n1(cx)} ${n1(cy - R * 0.5)} Z`,
        { fill: "#cbd65a", stroke: "#93a03a", "stroke-width": R * 0.025 });
      s += path(`M ${n1(cx)} ${n1(cy - R * 0.5)} l ${n1(R * 0.04)} ${n1(-R * 0.14)}`, { stroke: "#6b4a2b", "stroke-width": R * 0.03 });
      return s;
    }
    if (/Kiwi/.test(n)) {
      [[-0.22, 0, 0.36], [0.3, 0.15, 0.3]].forEach(([ox, oy, rr]) => {
        const x = cx + R * ox, y = cy + R * oy;
        s += circle(x, y, R * rr, { fill: "#8bbf4a", stroke: "#7a5a3a", "stroke-width": R * 0.04 });
        s += circle(x, y, R * rr * 0.3, { fill: "#eef5d8" });
        for (let k = 0; k < 10; k++) { const t = (k / 10) * Math.PI * 2; s += circle(x + Math.cos(t) * R * rr * 0.5, y + Math.sin(t) * R * rr * 0.5, R * 0.02, { fill: "#2b2118" }); }
      });
      return s;
    }
    if (/Banana/.test(n)) {
      s += path(`M ${n1(cx - R * 0.55)} ${n1(cy - R * 0.2)} Q ${n1(cx)} ${n1(cy + R * 0.6)} ${n1(cx + R * 0.6)} ${n1(cy - R * 0.25)} Q ${n1(cx)} ${n1(cy + R * 0.25)} ${n1(cx - R * 0.55)} ${n1(cy - R * 0.2)} Z`,
        { fill: "#f3d257", stroke: "#c9a72e", "stroke-width": R * 0.03 });
      return s;
    }
    if (/Watermelon/.test(n)) {
      s += path(`M ${n1(cx - R * 0.55)} ${n1(cy - R * 0.3)} L ${n1(cx + R * 0.55)} ${n1(cy - R * 0.3)} L ${n1(cx)} ${n1(cy + R * 0.5)} Z`, { fill: "#e84855", stroke: "#3c8a3a", "stroke-width": R * 0.07, "stroke-linejoin": "round" });
      for (let k = 0; k < 6; k++) s += ellipse(cx - R * 0.25 + (k % 3) * R * 0.25, cy - R * 0.12 + Math.floor(k / 3) * R * 0.18, R * 0.025, R * 0.04, { fill: "#2b2118" });
      return s;
    }
    if (/Pineapple/.test(n)) {
      for (let i = 0; i < 6; i++) {
        const [x, y] = spot(rand, cx, cy, R * 0.4);
        s += path(`M ${n1(x - R * 0.15)} ${n1(y + R * 0.12)} L ${n1(x + R * 0.15)} ${n1(y + R * 0.12)} L ${n1(x)} ${n1(y - R * 0.15)} Z`, { fill: "#f6c843", stroke: "#cf9e22", "stroke-width": R * 0.02, transform: rot(rand() * 180, x, y) });
      }
      return s;
    }
    if (/Jamun/.test(n)) {
      for (let i = 0; i < 7; i++) {
        const [x, y] = spot(rand, cx, cy, R * 0.4);
        s += ellipse(x, y, R * 0.14, R * 0.1, { fill: "#4b1f4e", stroke: "#2a0f2c", "stroke-width": R * 0.015, transform: rot(rand() * 180, x, y) });
        s += ellipse(x - R * 0.04, y - R * 0.03, R * 0.04, R * 0.02, { fill: "#fff", opacity: 0.35 });
      }
      return s;
    }
    const c = a.top;
    return circle(cx, cy, R * 0.45, { fill: c, stroke: darker(c, 0.25), "stroke-width": R * 0.03 });
  }

  // ---------- drinks and supplements ----------

  function drinkColor(a) {
    const n = a.r.name;
    if (/Haldi|Turmeric/.test(n)) return "#f2c14e";
    if (/Amla/.test(n)) return "#dfe9a8";
    if (/Isabgol/.test(n)) return "#efe3c6";
    if (/Shake/.test(n)) return /water/.test(n) ? "#e6d8b8" : "#efe2c6";
    if (/Chaas|Lassi/.test(n)) return "#f3f4ea";
    if (/Sattu/.test(n)) return "#eadcb8";
    if (/Methi/.test(n)) return "#efe5b4";
    if (/Jeera|Ajwain|Cumin|Dalchini|Curry/.test(n)) return "#ead9a6";
    if (/Chia|Lemon/.test(n)) return "#f2f2d4";
    return "#e9f1f4";
  }

  // A glass seen from the side. (cx, cy) is the centre; H is its height.
  function glass(a, cx, cy, H, rand) {
    const top = cy - H / 2, bot = cy + H / 2;
    const wt = H * 0.3, wb = H * 0.23;
    const liquid = drinkColor(a);
    const lvl = top + H * 0.2;
    const lw = wb + (wt - wb) * ((bot - lvl) / H);
    let s = ellipse(cx, bot + H * 0.02, wb * 1.15, H * 0.05, { fill: "#000", opacity: 0.12 });
    s += path(`M ${n1(cx - lw)} ${n1(lvl)} L ${n1(cx + lw)} ${n1(lvl)} L ${n1(cx + wb)} ${n1(bot)} L ${n1(cx - wb)} ${n1(bot)} Z`, { fill: liquid });
    if (/Shake|Lassi|Chaas/.test(a.r.name)) s += path(`M ${n1(cx - lw)} ${n1(lvl)} L ${n1(cx + lw)} ${n1(lvl)} L ${n1(cx + lw * 0.97)} ${n1(lvl + H * 0.07)} L ${n1(cx - lw * 0.97)} ${n1(lvl + H * 0.07)} Z`, { fill: lighter(liquid, 0.55) });
    if (a.seeds || /Isabgol|Chia|Flax/.test(a.r.name)) {
      for (let i = 0; i < 16; i++) {
        const y = lvl + H * 0.1 + rand() * (bot - lvl - H * 0.14);
        const half = wb + (wt - wb) * ((bot - y) / H) - H * 0.03;
        s += circle(cx - half + rand() * half * 2, y, H * 0.012, { fill: /Isabgol/.test(a.r.name) ? "#b9a67e" : "#5a3d22", opacity: 0.8 });
      }
    }
    s += path(`M ${n1(cx - wt)} ${n1(top)} L ${n1(cx + wt)} ${n1(top)} L ${n1(cx + wb)} ${n1(bot)} L ${n1(cx - wb)} ${n1(bot)} Z`,
      { fill: "url(#ma-glass)", stroke: "#9fb3bf", "stroke-width": H * 0.018, "stroke-linejoin": "round" });
    s += path(`M ${n1(cx - wt * 0.72)} ${n1(top + H * 0.08)} L ${n1(cx - wb * 0.7)} ${n1(bot - H * 0.08)}`, { stroke: "#fff", "stroke-width": H * 0.025, opacity: 0.7, "stroke-linecap": "round" });
    if (has(a.r, /Lemon/)) s += circle(cx + wt * 0.85, top + H * 0.02, H * 0.1, { fill: "#f7d945", stroke: "#d4b520", "stroke-width": H * 0.015 }) +
      path(`M ${n1(cx + wt * 0.85)} ${n1(top - H * 0.08)} L ${n1(cx + wt * 0.85)} ${n1(top + H * 0.12)} M ${n1(cx + wt * 0.85 - H * 0.1)} ${n1(top + H * 0.02)} L ${n1(cx + wt * 0.85 + H * 0.1)} ${n1(top + H * 0.02)}`, { stroke: "#fbe98a", "stroke-width": H * 0.01 });
    if (/Mint|Pudina|Chaas/.test(a.r.name)) s += leaf(cx - wt * 0.4, top + H * 0.08, H * 0.07, -30, "#4caf50") + leaf(cx - wt * 0.15, top + H * 0.05, H * 0.06, 20, "#3d8b37");
    if (/Shake/.test(a.r.name)) s += path(`M ${n1(cx + wt * 0.25)} ${n1(top - H * 0.16)} L ${n1(cx + wt * 0.05)} ${n1(lvl + H * 0.25)}`, { stroke: "#4caf50", "stroke-width": H * 0.035, "stroke-linecap": "round" });
    return s;
  }

  function cup(a, cx, cy, S, rand) {
    const n = a.r.name;
    let tea = "#d9a13a";
    if (/Chamomile/.test(n)) tea = "#f1d97a";
    if (/Haldi Doodh/.test(n)) tea = "#f5dc8a";
    if (/Saunf|Elaichi|Mint/.test(n)) tea = "#d6d98a";
    if (/Tulsi/.test(n)) tea = "#c9c467";
    let s = ellipse(cx, cy + S * 0.42, S * 0.48, S * 0.07, { fill: "#000", opacity: 0.12 });
    s += path(`M ${n1(cx + S * 0.3)} ${n1(cy - S * 0.12)} q ${n1(S * 0.28)} 0 ${n1(S * 0.22)} ${n1(S * 0.22)} q ${n1(-S * 0.05)} ${n1(S * 0.14)} ${n1(-S * 0.24)} ${n1(S * 0.12)}`,
      { fill: "none", stroke: "#cfd6db", "stroke-width": S * 0.07, "stroke-linecap": "round" });
    s += path(`M ${n1(cx - S * 0.36)} ${n1(cy - S * 0.22)} L ${n1(cx + S * 0.36)} ${n1(cy - S * 0.22)} L ${n1(cx + S * 0.3)} ${n1(cy + S * 0.36)} Q ${n1(cx)} ${n1(cy + S * 0.44)} ${n1(cx - S * 0.3)} ${n1(cy + S * 0.36)} Z`,
      { fill: "url(#ma-plate)", stroke: "#cfd6db", "stroke-width": S * 0.025 });
    s += ellipse(cx, cy - S * 0.22, S * 0.36, S * 0.07, { fill: tea, stroke: "#cfd6db", "stroke-width": S * 0.025 });
    if (/Chamomile/.test(n)) for (let i = 0; i < 2; i++) {
      const x = cx - S * 0.1 + i * S * 0.18, y = cy - S * 0.22;
      for (let k = 0; k < 6; k++) { const t = (k / 6) * Math.PI * 2; s += ellipse(x + Math.cos(t) * S * 0.035, y + Math.sin(t) * S * 0.012, S * 0.025, S * 0.01, { fill: "#fff" }); }
      s += circle(x, y, S * 0.018, { fill: "#f2b705" });
    }
    if (/Tulsi|Mint/.test(n)) s += leaf(cx + S * 0.05, cy - S * 0.23, S * 0.06, 20, "#3f7f3a");
    if (/Lemon|Nimbu/.test(n)) s += circle(cx - S * 0.12, cy - S * 0.22, S * 0.05, { fill: "#f7d945" });
    for (let i = 0; i < 3; i++) {
      const x = cx - S * 0.15 + i * S * 0.15;
      s += path(`M ${n1(x)} ${n1(cy - S * 0.32)} q ${n1(S * 0.06)} ${n1(-S * 0.08)} 0 ${n1(-S * 0.16)} q ${n1(-S * 0.06)} ${n1(-S * 0.08)} 0 ${n1(-S * 0.16)}`,
        { fill: "none", stroke: "#b8c2c8", "stroke-width": S * 0.02, "stroke-linecap": "round", opacity: 0.7 });
    }
    return s;
  }

  function capsule(cx, cy, S) {
    return ellipse(cx + S * 0.05, cy + S * 0.18, S * 0.5, S * 0.12, { fill: "#000", opacity: 0.12 }) +
      ellipse(cx, cy, S * 0.5, S * 0.26, { fill: "#f2c14e", stroke: "#c9921c", "stroke-width": S * 0.04, transform: rot(-20, cx, cy) }) +
      ellipse(cx - S * 0.15, cy - S * 0.08, S * 0.2, S * 0.06, { fill: "#fff3c4", opacity: 0.8, transform: rot(-20, cx, cy) });
  }

  function tablet(cx, cy, S) {
    return ellipse(cx + S * 0.05, cy + S * 0.15, S * 0.42, S * 0.12, { fill: "#000", opacity: 0.12 }) +
      circle(cx, cy, S * 0.4, { fill: "#ffffff", stroke: "#c8ced3", "stroke-width": S * 0.04 }) +
      path(`M ${n1(cx - S * 0.28)} ${n1(cy)} L ${n1(cx + S * 0.28)} ${n1(cy)}`, { stroke: "#c8ced3", "stroke-width": S * 0.04 });
  }

  // ---------- one dish, at any position ----------

  function food(a, cx, cy, R) {
    const rand = rng(a.seed);
    switch (a.kind) {
      case "liquid": return katori(cx, cy, R, liquidFood(a, cx, cy, R * 0.8, rand));
      case "chunky": return katori(cx, cy, R, chunkyFood(a, cx, cy, R * 0.8, rand));
      case "stew": return katori(cx, cy, R, stewFood(a, cx, cy, R * 0.8, rand));
      case "mash": return katori(cx, cy, R, mashFood(a, cx, cy, R * 0.8, rand));
      case "greens": return katori(cx, cy, R, greensFood(a, cx, cy, R * 0.8, rand));
      case "yogurt": return katori(cx, cy, R, yogurtFood(a, cx, cy, R * 0.8, rand));
      case "dry": return katori(cx, cy, R, dryFood(a, cx, cy, R * 0.8, rand));
      case "chutney": return katori(cx, cy, R, chutneyFood(a, cx, cy, R * 0.8, rand));
      case "roti": return roti(cx, cy, R * 0.8, a.top, rand, 2);
      case "rice": return rice(a, cx, cy, R * 0.75, rand);
      case "sweetpotato": return sweetPotato(cx, cy, R, rand);
      case "idiyappam": return idiyappam(cx, cy, R * 0.85, rand);
      case "salad": return saladPlate(a, cx, cy, R, rand);
      case "tikka": return tikka(a, cx, cy, R, rand);
      case "fish": return fish(a, cx, cy, R, rand);
      case "patra": return patra(cx, cy, R);
      case "seekh": return seekh(cx, cy, R);
      case "omelette": return omelette(a, cx, cy, R, rand);
      case "scramble": return scramble(a, cx, cy, R, rand);
      case "boiled": return boiled(a, cx, cy, R, rand);
      case "flat": return flat(a, cx, cy, R, rand);
      case "dosa": return dosa(a, cx, cy, R);
      case "mound": return mound(a, cx, cy, R, rand);
      case "dhokla": return dhokla(cx, cy, R, rand);
      case "muthia": return muthia(cx, cy, R, rand);
      case "makhana": return makhana(cx, cy, R, rand);
      case "chaat": return circle(cx, cy, R * 0.85, { fill: "url(#ma-plate)", stroke: "#d5dadf", "stroke-width": R * 0.03 }) + chaat(a, cx, cy, R, rand);
      case "nuts": return nuts(cx, cy, R, rand);
      case "fruit": return fruit(a, cx, cy, R, rand);
      case "glass": return glass(a, cx, cy, R * 1.7, rand);
      case "cup": return cup(a, cx, cy, R * 1.6, rand);
      case "capsule": return capsule(cx, cy, R * 1.2);
      case "tablet": return tablet(cx, cy, R * 1.1);
      default: return circle(cx, cy, R * 0.6, { fill: a.top });
    }
  }

  // Foods that are served on a plate rather than in a bowl get a plate under
  // them when shown alone.
  const ON_PLATE = new Set(["roti", "rice", "sweetpotato", "idiyappam", "tikka", "fish", "patra", "seekh",
    "omelette", "scramble", "boiled", "flat", "dosa", "mound", "dhokla", "muthia", "makhana"]);

  const cache = new Map();
  function dish(r, pool) {
    const key = r.id + "|" + pool;
    if (cache.has(key)) return cache.get(key);
    const a = artOf(r, pool);
    const under = ON_PLATE.has(a.kind) ? plate(50, 50, 46, false) : "";
    const svg = `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${under}${food(a, 50, 50, 42)}</svg>`;
    cache.set(key, svg);
    return svg;
  }

  // ---------- whole meals ----------

  function sun(cx, cy, r) {
    let s = circle(cx, cy, r, { fill: "#ffd166", opacity: 0.9 });
    for (let k = 0; k < 8; k++) {
      const t = (k / 8) * Math.PI * 2;
      s += path(`M ${n1(cx + Math.cos(t) * r * 1.3)} ${n1(cy + Math.sin(t) * r * 1.3)} L ${n1(cx + Math.cos(t) * r * 1.65)} ${n1(cy + Math.sin(t) * r * 1.65)}`, { stroke: "#ffd166", "stroke-width": r * 0.18, "stroke-linecap": "round", opacity: 0.9 });
    }
    return s;
  }

  function moon(cx, cy, r) {
    let s = path(`M ${n1(cx)} ${n1(cy - r)} A ${n1(r)} ${n1(r)} 0 1 0 ${n1(cx + r * 0.9)} ${n1(cy + r * 0.45)} A ${n1(r * 0.8)} ${n1(r * 0.8)} 0 1 1 ${n1(cx)} ${n1(cy - r)} Z`, { fill: "#f4e7b4" });
    [[-60, -10, 3], [-35, 40, 2.4], [45, 55, 2], [-75, 50, 1.8]].forEach(([dx, dy, rr]) => { s += circle(cx + dx, cy + dy, rr, { fill: "#f4e7b4", opacity: 0.8 }); });
    return s;
  }

  // Angles in degrees round the thali centre (0 = right, clockwise).
  function around(cx, cy, dist, deg) {
    const t = (deg * Math.PI) / 180;
    return [cx + Math.cos(t) * dist, cy + Math.sin(t) * dist];
  }

  function scene(group, rows, poolOf) {
    const byPart = {};
    rows.forEach(({ slot, r }) => { if (r && r.id !== "none") byPart[slot.part] = artOf(r, slot.pool); });
    let s = "";
    const W = 400, H = 240;
    if (group === "lunch" || group === "dinner") {
      const cx = 168, cy = 120, RP = 112;
      s += plate(cx, cy, RP, true);
      const kat = group === "lunch"
        ? [["dal", 200], ["sabzi", 245], ["saag", 295], ["dahi", 340]]
        : [["sabzi", 245], ["saag", 295], ["dahi", 340]];
      kat.forEach(([part, deg]) => {
        if (!byPart[part]) return;
        const [x, y] = around(cx, cy, 74, deg);
        s += food(byPart[part], x, y, 29);
      });
      if (byPart.chutney) { const [x, y] = around(cx, cy, 72, 160); s += food(byPart.chutney, x, y, 18); }
      if (byPart.salad) {
        const [x, y] = group === "lunch" ? around(cx, cy, 66, 118) : around(cx, cy, 64, 198);
        const R = group === "lunch" ? 30 : 36;
        s += saladPlate(byPart.salad, x, y, R, rng(byPart.salad.seed));
      }
      if (byPart.staple) s += food(byPart.staple, cx + 4, cy + 8, 30);
      if (byPart.side) { const [x, y] = around(cx, cy, 68, 55); s += food(byPart.side, x, y, 30); }
      if (byPart.tea) s += food(byPart.tea, 338, 62, 26);
      if (byPart.chaas) s += food(byPart.chaas, 338, 158, 48);
      if (group === "dinner" && byPart.supp) s += food(byPart.supp, 338, 140, 52);
      if (group === "lunch" && byPart.supp) s += food(byPart.supp, 300, 218, 12);
    } else if (group === "breakfast") {
      s += plate(118, 124, 92, false);
      if (byPart.egg) s += food(byPart.egg, 118, 124, 70);
      if (byPart.shake) s += food(byPart.shake, 262, 126, 68);
      if (byPart.fruit) s += food(byPart.fruit, 348, 176, 40);
    } else if (group === "morning") {
      s += sun(352, 50, 16);
      if (byPart.drink) s += food(byPart.drink, 118, 132, 62);
      if (byPart.nuts) s += food(byPart.nuts, 250, 150, 62);
    } else if (group === "snack") {
      const main = byPart.main;
      if (main) {
        if (main.kind === "glass") s += food(main, 140, 128, 66);
        else {
          if (ON_PLATE.has(main.kind)) s += plate(140, 124, 92, false);
          s += food(main, 140, 124, 72);
        }
      }
      if (byPart.fruit) s += food(byPart.fruit, 300, 150, 56);
    } else if (group === "bedtime") {
      s += moon(338, 64, 26);
      if (byPart.tea) s += food(byPart.tea, 150, 132, 52);
      if (byPart.supp) s += food(byPart.supp, 262, 186, 22);
    }
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid meet">${s}</svg>`;
  }

  function defs() {
    return `<svg width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true" focusable="false"><defs>
      <radialGradient id="ma-steel" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#f7f9fa"/><stop offset=".6" stop-color="#dfe4e8"/><stop offset="1" stop-color="#c2c9cf"/></radialGradient>
      <radialGradient id="ma-plate" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#e8ecef"/></radialGradient>
      <linearGradient id="ma-glass" x1="0" x2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".35"/><stop offset=".5" stop-color="#ffffff" stop-opacity=".08"/><stop offset="1" stop-color="#ffffff" stop-opacity=".3"/></linearGradient>
    </defs></svg>`;
  }

  window.MealArt = { defs, dish, scene, kindOf, artOf };
})();
