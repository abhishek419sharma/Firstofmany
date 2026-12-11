"""Build foods.js: what is in 100 g of every food in the plan.

Most values come from the Indian Food Composition Tables 2017 (IFCT 2017,
ICMR-National Institute of Nutrition), read from the composition table in the
`ifct2017` npm package:

    mkdir ifct && cd ifct && npm pack ifct2017@2.1.2 && tar -xzf ifct2017-2.1.2.tgz
    python3 tools/build_foods.py ifct/package/compositions/index.csv

Foods that IFCT 2017 does not have (oats, chia and pumpkin seeds, dried figs,
low-fat dairy, the shake powder, isabgol and the capsule) and vitamin B12,
which IFCT 2017 does not measure, come from USDA FoodData Central (SR Legacy)
or the typical label, as noted for each food.

Energy is worked out the same way for every food: 4 kcal per g of protein and
of available carbohydrate, 9 per g of fat and 2 per g of fibre.
"""
import csv
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Nutrients kept, in the units used everywhere in the app.
KEYS = ["kcal", "protein", "carbs", "sugar", "fibre", "fat", "sat", "mufa", "pufa", "omega3", "chol",
        "calcium", "iron", "magnesium", "potassium", "zinc", "vitA", "vitC", "vitD", "vitE", "folate", "b12"]

# IFCT column -> (our key, factor). The package stores everything in grams per 100 g.
IFCT = {
    "protcnt": ("protein", 1), "choavldf": ("carbs", 1), "fsugar": ("sugar", 1), "fibtg": ("fibre", 1),
    "fatce": ("fat", 1), "fasat": ("sat", 1), "fams": ("mufa", 1), "fapu": ("pufa", 1), "facn3": ("omega3", 1),
    "cholc": ("chol", 1e3), "ca": ("calcium", 1e3), "fe": ("iron", 1e3), "mg": ("magnesium", 1e3),
    "k": ("potassium", 1e3), "zn": ("zinc", 1e3), "vitc": ("vitC", 1e3), "vitd": ("vitD", 1e6),
    "tocpha": ("vitE", 1e3), "folsum": ("folate", 1e6),
}

ANIMAL = {"Egg whites", "Egg yolk", "Chicken breast (boneless)", "Fish fillet (rawas, surmai or rohu)"}

# name: (shopping group, grams per piece or None, IFCT codes to average, changes, source note)
# A change replaces the IFCT value. Plants get no vitamin D: IFCT 2017 lists small
# amounts of vitamin D2 for many plant foods, which other tables do not.
FOODS = [
    ("Egg whites", "Dairy & eggs", 33, ["M002"], {"vitD": 0, "b12": 0.09}, "IFCT M002; B12 USDA"),
    ("Egg yolk", "Dairy & eggs", 17, ["M003"], {"b12": 1.95}, "IFCT M003; B12 USDA"),
    ("Low-fat dahi", "Dairy & eggs", None, [], {
        "protein": 3.5, "carbs": 4.7, "sugar": 4.5, "fibre": 0, "fat": 1.5, "sat": 1.0, "mufa": 0.4, "pufa": 0.05,
        "omega3": 0.01, "chol": 6, "calcium": 120, "iron": 0.15, "magnesium": 9, "potassium": 120, "zinc": 0.35,
        "vitA": 15, "vitC": 1, "vitD": 0, "vitE": 0.03, "folate": 7, "b12": 0.4},
     "Double-toned milk dahi: minerals IFCT L002 (cow milk); vitamin A and B12 USDA low-fat yogurt"),
    ("Hung curd", "Dairy & eggs", None, [], {
        "protein": 10, "carbs": 3.6, "sugar": 3.2, "fibre": 0, "fat": 2.5, "sat": 1.6, "mufa": 0.6, "pufa": 0.1,
        "omega3": 0.02, "chol": 10, "calcium": 115, "iron": 0.05, "magnesium": 11, "potassium": 141, "zinc": 0.52,
        "vitA": 20, "vitC": 0, "vitD": 0, "vitE": 0.04, "folate": 7, "b12": 0.75},
     "Strained low-fat dahi: USDA Greek yogurt, plain, low-fat"),
    ("Low-fat paneer", "Dairy & eggs", None, ["L003"], {
        "protein": 20, "carbs": 4, "sugar": 3, "fat": 9, "sat": 5.7, "mufa": 2.6, "pufa": 0.3, "omega3": 0.15,
        "chol": 30, "vitA": 120, "vitE": 0.2, "vitD": 0.1, "folate": 13, "b12": 0.5},
     "Minerals IFCT L003 (paneer); protein, fat and fat-linked values for toned-milk paneer; folate USDA part-skim ricotta"),
    ("Chicken breast (boneless)", "Chicken & fish", None, ["N003"], {
        "protein": 23, "fat": 2.6, "sat": 0.6, "mufa": 0.7, "pufa": 0.4, "omega3": 0.03, "chol": 73, "vitD": 0.1,
        "b12": 0.2},
     "Minerals and vitamins IFCT N003; protein, fat, vitamin D and B12 USDA (breast meat, raw)"),
    ("Fish fillet (rawas, surmai or rohu)", "Chicken & fish", None, ["S006", "P087"], {
        "fat": 3.8, "sat": 1.3, "mufa": 1.0, "pufa": 1.0, "omega3": 0.6, "folate": 5, "b12": 2.0},
     "Average of IFCT S006 (rohu) and P087 (vanjaram, seer); fats checked; B12 USDA carp and Spanish mackerel"),
    ("Yellow moong dal", "Dal & grains", None, ["B010"], {}, "IFCT B010"),
    ("Jowar atta", "Dal & grains", None, ["A005"], {}, "IFCT A005"),
    ("Oats (certified gluten-free)", "Dal & grains", None, [], {
        "protein": 13.15, "carbs": 57.6, "sugar": 0.99, "fibre": 10.1, "fat": 6.52, "sat": 1.11, "mufa": 1.98,
        "pufa": 2.3, "omega3": 0.1, "chol": 0, "calcium": 52, "iron": 4.25, "magnesium": 138, "potassium": 362,
        "zinc": 3.64, "vitA": 0, "vitC": 0, "vitD": 0, "vitE": 0.42, "folate": 32, "b12": 0},
     "USDA SR Legacy 08120 (oats, dry)"),
    ("Baingan (brinjal)", "Vegetables", None, ["D031"], {}, "IFCT D031 (brinjal, all varieties)"),
    ("Palak", "Vegetables", None, ["C033"], {}, "IFCT C033"),
    ("Methi leaves", "Vegetables", None, ["C020"], {}, "IFCT C020"),
    ("Onion", "Vegetables", None, ["G017"], {}, "IFCT G017"),
    ("Tomato", "Vegetables", None, ["D075", "D076"], {}, "IFCT D075, D076"),
    ("Kheera (cucumber)", "Vegetables", None, ["D043", "D044"], {}, "IFCT D043, D044"),
    ("Carrot", "Vegetables", None, ["F002"], {}, "IFCT F002"),
    ("Beetroot", "Vegetables", None, ["F001"], {}, "IFCT F001"),
    ("Lettuce", "Vegetables", None, ["C025"], {}, "IFCT C025"),
    ("Lauki", "Vegetables", None, ["D007"], {}, "IFCT D007"),
    ("French beans", "Vegetables", None, ["D049", "D050"], {}, "IFCT D049, D050"),
    ("Capsicum", "Vegetables", None, ["D033"], {}, "IFCT D033"),
    ("Mushrooms", "Vegetables", None, ["J001"], {"vitD": 0.2}, "IFCT J001; vitamin D USDA (white button)"),
    ("Sweet potato", "Vegetables", None, ["F013", "F014"], {}, "IFCT F013, F014"),
    ("Ginger", "Vegetables", None, ["G014"], {}, "IFCT G014"),
    ("Garlic", "Vegetables", None, ["G011"], {}, "IFCT G011"),
    ("Coriander leaves", "Vegetables", None, ["G009"], {}, "IFCT G009"),
    ("Mint (pudina)", "Vegetables", None, ["G016"], {}, "IFCT G016"),
    ("Amla", "Fruit", None, ["E021"], {}, "IFCT E021"),
    ("Lemon", "Fruit", 20, ["E033"], {}, "IFCT E033 (juice); 20 g juice per lemon"),
    ("Papaya", "Fruit", None, ["E049"], {}, "IFCT E049"),
    ("Guava", "Fruit", None, ["E028", "E029"], {}, "IFCT E028, E029"),
    ("Avocado", "Fruit", None, ["E007"], {}, "IFCT E007"),
    ("Almonds", "Nuts & seeds", None, ["H001"], {}, "IFCT H001"),
    ("Walnuts", "Nuts & seeds", None, ["H021"], {}, "IFCT H021"),
    ("Anjeer (dried figs)", "Nuts & seeds", None, [], {
        "protein": 3.3, "carbs": 54.07, "sugar": 47.92, "fibre": 9.8, "fat": 0.93, "sat": 0.14, "mufa": 0.16,
        "pufa": 0.35, "omega3": 0, "chol": 0, "calcium": 162, "iron": 2.03, "magnesium": 68, "potassium": 680,
        "zinc": 0.55, "vitA": 0.5, "vitC": 1.2, "vitD": 0, "vitE": 0.35, "folate": 9, "b12": 0},
     "USDA SR Legacy 09094 (figs, dried)"),
    ("Flax seeds, ground", "Nuts & seeds", None, ["H014"], {}, "IFCT H014"),
    ("Chia seeds", "Nuts & seeds", None, [], {
        "protein": 16.54, "carbs": 7.72, "sugar": 0, "fibre": 34.4, "fat": 30.74, "sat": 3.33, "mufa": 2.31,
        "pufa": 23.67, "omega3": 17.83, "chol": 0, "calcium": 631, "iron": 7.72, "magnesium": 335, "potassium": 407,
        "zinc": 4.58, "vitA": 3, "vitC": 1.6, "vitD": 0, "vitE": 0.5, "folate": 49, "b12": 0},
     "USDA SR Legacy 12006 (chia seeds)"),
    ("Pumpkin seeds", "Nuts & seeds", None, [], {
        "protein": 30.23, "carbs": 4.71, "sugar": 1.4, "fibre": 6.0, "fat": 49.05, "sat": 8.66, "mufa": 16.24,
        "pufa": 20.98, "omega3": 0.12, "chol": 0, "calcium": 46, "iron": 8.82, "magnesium": 592, "potassium": 809,
        "zinc": 7.81, "vitA": 1, "vitC": 1.9, "vitD": 0, "vitE": 2.18, "folate": 58, "b12": 0},
     "USDA SR Legacy 12014 (pumpkin seed kernels)"),
    ("Sunflower seeds", "Nuts & seeds", None, ["H020"], {}, "IFCT H020"),
    ("Til (sesame seeds)", "Nuts & seeds", None, ["H011"], {}, "IFCT H011 (white gingelly seeds)"),
    ("Protein powder with collagen", "Supplements", 30, [], {
        "protein": 85, "carbs": 6, "sugar": 3, "fibre": 0, "fat": 2, "sat": 1.2, "mufa": 0.5, "pufa": 0.1,
        "omega3": 0, "chol": 40},
     "Typical whey and collagen label; vitamins and minerals vary by brand and are not counted"),
    ("Isabgol (psyllium husk)", "Supplements", None, [], {
        "protein": 1.5, "carbs": 5, "sugar": 0, "fibre": 80, "fat": 0.5, "sat": 0.1, "mufa": 0.1, "pufa": 0.3},
     "Typical label"),
    ("Omega-3 capsule (1 g fish oil)", "Supplements", 1, [], {
        "fat": 100, "sat": 28, "mufa": 25, "pufa": 40, "omega3": 30, "chol": 500, "vitE": 1},
     "Typical 1 g capsule: 180 mg EPA + 120 mg DHA"),
    ("Magnesium tablet", "Supplements", 0, [], {}, "Not counted: take the dose your doctor advises"),
    ("Cooking oil (mustard or groundnut)", "Oil", 5, ["T005", "T006"], {"vitE": 15.7},
     "Average of IFCT T006 (mustard) and T005 (groundnut); vitamin E USDA peanut oil"),
]

# Spices and dry herbs: bought as packs, nutrition not counted.
SPICES = ["Jeera", "Saunf", "Methi seeds", "Ajwain", "Haldi", "Black pepper", "Hing", "Dhania powder", "Amchur",
          "Kasuri methi", "Roasted jeera powder", "Chaat masala (no red chilli)", "Cinnamon", "Chamomile tea"]


def rae(row):
    """Vitamin A as retinol activity equivalents, in µg."""
    g = lambda k: float(row.get(k) or 0)
    return (g("retol") + g("cartb") / 12 + (g("carta") + g("crypxb")) / 24) * 1e6


def from_ifct(rows, codes):
    out = {k: 0.0 for k in KEYS}
    for code in codes:
        row = rows[code]
        for col, (key, f) in IFCT.items():
            out[key] += float(row.get(col) or 0) * f / len(codes)
        out["vitA"] += rae(row) / len(codes)
    return out


def main():
    rows = {r["code"]: r for r in csv.DictReader(open(sys.argv[1], encoding="utf-8"))}
    lines = []
    for name, group, piece, codes, change, note in FOODS:
        n = from_ifct(rows, codes) if codes else {k: 0.0 for k in KEYS}
        if codes and name not in ANIMAL:
            n["vitD"] = 0.0
        n.update(change)
        n["b12"] = n.get("b12", 0) if name in ANIMAL or "b12" in change else 0.0
        n["kcal"] = 4 * n["protein"] + 4 * n["carbs"] + 9 * n["fat"] + 2 * n["fibre"]
        vals = {k: round(n.get(k, 0), 2 if n.get(k, 0) < 10 else 1) for k in KEYS}
        entry = {"group": group}
        if piece is not None:
            entry["piece"] = piece
        entry["n"] = vals
        entry["src"] = note
        lines.append(f"  {json.dumps(name)}: {json.dumps(entry, ensure_ascii=False)},")
    for s in SPICES:
        lines.append(f'  {json.dumps(s)}: {{"group": "Spices"}},')
    head = ("// What is in 100 g of each food (piece = grams per piece, for foods counted in pieces).\n"
            "// Written by tools/build_foods.py from IFCT 2017 and USDA FoodData Central - do not edit by hand.\n"
            "// kcal, g: protein carbs (available, without fibre) sugar fibre fat sat mufa pufa omega3;\n"
            "// mg: chol calcium iron magnesium potassium zinc vitC vitE; µg: vitA (RAE) vitD folate b12.\n"
            "/* eslint-disable no-unused-vars */\n")
    with open(os.path.join(ROOT, "foods.js"), "w", encoding="utf-8") as f:
        f.write(head + "const FOODS = {\n" + "\n".join(lines) + "\n};\n")
    print("wrote foods.js with", len(FOODS) + len(SPICES), "foods")


if __name__ == "__main__":
    main()
