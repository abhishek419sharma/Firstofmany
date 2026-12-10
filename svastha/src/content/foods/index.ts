/**
 * The food database and the helpers that need it. Import this only from lazily loaded code (the Module 8–9
 * interactives and the food tools), so it stays out of the start-up bundle.
 */
import type { DietPref, Dosha, LText } from '../schema';
import { checkPairings, type PairingContext } from '@/engine/food';
import { currentLang, needHindi, tr } from '@/i18n/hindi';
import { DISHES, DISH_BY_ID } from './dishes';
import { FOODS, FOOD_BY_ID } from './foods';
import { CUISINES, FAMILY_POTS, MEALS, MENUS } from './menus';
import { FOOD_GROUPS, PAIRINGS, PAIRING_BY_ID } from './pairings';
import type { Cuisine, Dish, Food, FoodCategory, ItemId, Meal, Plate } from './types';

// Whatever shows the food database brings its Hindi (the notes and dish names) when Hindi is on.
void needHindi('foods');

export * from './types';
export { DIET_EXCLUDES, dietsFor, suits } from './diets';
export { CUISINES, DISHES, DISH_BY_ID, FAMILY_POTS, FOODS, FOOD_BY_ID, FOOD_GROUPS, MEALS, MENUS, PAIRINGS, PAIRING_BY_ID };

export const CATEGORY_LABEL: Record<FoodCategory, LText> = {
  grains: { en: 'Grains', hi: 'अनाज' },
  pulses: { en: 'Pulses and beans', hi: 'दालें' },
  vegetables: { en: 'Vegetables', hi: 'सब्ज़ियाँ' },
  fruits: { en: 'Fruits', hi: 'फल' },
  dairy: { en: 'Dairy', hi: 'दूध से बनी चीज़ें' },
  'oils-fats': { en: 'Oils and fats', hi: 'तेल और घी' },
  'spices-herbs': { en: 'Spices and herbs', hi: 'मसाले' },
  'nuts-seeds': { en: 'Nuts and seeds', hi: 'मेवे और बीज' },
  sweeteners: { en: 'Sweeteners', hi: 'मीठा' },
  drinks: { en: 'Drinks', hi: 'पेय' },
  meat: { en: 'Meat', hi: 'मांस' },
  'fish-seafood': { en: 'Fish and seafood', hi: 'मछली' },
  eggs: { en: 'Eggs', hi: 'अंडे' },
  condiments: { en: 'Salt, sour and condiments', hi: 'नमक और चटपटी चीज़ें' },
};

export type Item = { kind: 'dish'; id: string; dish: Dish } | { kind: 'food'; id: string; food: Food };

export function resolve(id: ItemId): Item | null {
  const dish = DISH_BY_ID[id];
  if (dish) return { kind: 'dish', id, dish };
  const food = FOOD_BY_ID[id];
  return food ? { kind: 'food', id, food } : null;
}

/** A dish's or food's name in the reader's language: its own Hindi name, else the Hindi dictionary's, else English. */
export function itemName(id: ItemId): string {
  const it = resolve(id);
  if (!it) return id;
  const name = it.kind === 'dish' ? it.dish.name : it.food.name;
  return currentLang() === 'hi' ? (name.hi ?? tr(name.en)) : name.en;
}

/** The energetics of an item, dish or food alike. */
export function energetics(id: ItemId): Pick<Food, 'tastes' | 'virya' | 'strong' | 'effects' | 'diets'> | null {
  const it = resolve(id);
  return it ? (it.kind === 'dish' ? it.dish : it.food) : null;
}

/** The foods an item is made of. */
export function itemFoods(id: ItemId): string[] {
  const it = resolve(id);
  return !it ? [] : it.kind === 'dish' ? it.dish.ingredients : [it.food.id];
}

export function plateSuits(plate: Plate, diet: DietPref | null): boolean {
  return diet === null || plate.every((id) => energetics(id)?.diets.includes(diet) ?? false);
}

export function pairingsFor(items: readonly ItemId[], ctx: PairingContext = {}) {
  return checkPairings(items.flatMap(itemFoods), PAIRINGS, FOOD_GROUPS, ctx);
}

export type MenuChoice = { plate: Plate; alternatives: Plate[] };

/** A sample day: for each meal, the first plate that suits the diet, and the other plates that do. */
export function sampleDay(dosha: Dosha, cuisine: Cuisine, diet: DietPref | null): Record<Meal, MenuChoice> {
  const out = {} as Record<Meal, MenuChoice>;
  for (const meal of MEALS) {
    const ok = MENUS[dosha][cuisine][meal].filter((p) => plateSuits(p, diet));
    out[meal] = { plate: ok[0] ?? [], alternatives: ok.slice(1) };
  }
  return out;
}
