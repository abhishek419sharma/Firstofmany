/**
 * Kitchari Builder (lesson 18.3): the recipe for a dosha and a way of eating. Vegan swaps ghee for the dosha's oil;
 * Jain leaves out roots (dry ginger in place of fresh, no carrot) and cauliflower. The recipes themselves are content
 * (visuals/m18).
 */
import type { DietPref, Dosha, LText } from '@/content/schema';
import { KITCHARI_RECIPES, type KitchariDiet, type KitchariItem } from '@/content/visuals/m18';

export type KitchariRecipe = { base: LText[]; fat: LText; spices: LText[]; veg: LText[]; finish: LText; drink: LText; tip: LText };

const pick = (items: KitchariItem[], diet: KitchariDiet): LText[] =>
  items.flatMap((it) => (diet !== 'jain' || it.jain === undefined ? [it.text] : it.jain ? [it.jain] : []));

export function kitchari(dosha: Dosha, diet: KitchariDiet): KitchariRecipe {
  const r = KITCHARI_RECIPES[dosha];
  return { base: r.base, fat: diet === 'vegan' ? r.oil : r.ghee, spices: pick(r.spices, diet), veg: pick(r.veg, diet), finish: r.finish, drink: r.drink, tip: r.tip };
}

/** The way of eating a saved diet preference suggests: vegan and Jain carry over; everything else starts with ghee. */
export const kitchariDiet = (pref: DietPref | null | undefined): KitchariDiet => (pref === 'vegan' ? 'vegan' : pref === 'jain' ? 'jain' : 'ghee');
