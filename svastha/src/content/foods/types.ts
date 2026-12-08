/**
 * Types for the food database (docs/03-data-schemas.md § 7). Kept free of zod: the database loads with the
 * Module 8–9 interactives and the food tools, never at start-up.
 */
import type { DietPref, Dosha, LText, Sanskrit, SourceTag } from '../schema';
import type { GunaId } from '../visuals/m02';

export const TASTES = ['sweet', 'sour', 'salty', 'pungent', 'bitter', 'astringent'] as const;
export type Taste = (typeof TASTES)[number];
export type Virya = 'heating' | 'cooling';
export type Vipaka = 'sweet' | 'sour' | 'pungent';

export const FOOD_CATEGORIES = [
  'grains', 'pulses', 'vegetables', 'fruits', 'dairy', 'oils-fats', 'spices-herbs', 'nuts-seeds',
  'sweeteners', 'drinks', 'meat', 'fish-seafood', 'eggs', 'condiments',
] as const;
export type FoodCategory = (typeof FOOD_CATEGORIES)[number];

/** What a food contains. Diet tags are derived from this, never typed by hand. */
export const CONTAINS = ['dairy', 'egg', 'meat', 'fish', 'honey', 'root-vegetable', 'onion-garlic', 'gluten'] as const;
export type Contains = (typeof CONTAINS)[number];

/** −2 calms strongly, −1 calms, 0 neutral, +1 raises, +2 raises strongly. */
export type Effect = -2 | -1 | 0 | 1 | 2;
export type Effects = Record<Dosha, Effect>;

export type Food = {
  id: string;
  name: { en: string; hi: string; lat?: string; sa?: Sanskrit };
  /** Extra search terms. */
  aliases?: string[];
  category: FoodCategory;
  /** Main tastes, strongest first. */
  tastes: Taste[];
  virya: Virya;
  /** Strongly heating or cooling. */
  strong?: boolean;
  vipaka: Vipaka;
  qualities: GunaId[];
  effects: Effects;
  /** When the effect depends on the form, the amount or the cooking, or a classical note worth knowing. */
  note?: LText;
  contains: Contains[];
  /** Derived from `contains` (see diets.ts). */
  diets: DietPref[];
  /** 'classical': among the foods the classical texts describe. 'later': not described there (many arrived later). */
  era: 'classical' | 'later';
  /** Where the energetics come from: 'classical' when they follow the texts, 'modern' when from modern authors. */
  tags: SourceTag[];
};

/** Where a dish sits on a thali. 'vegetable' holds sabzis and curries. */
export const THALI_SLOTS = ['grain', 'bread', 'dal', 'vegetable', 'raita', 'salad', 'chutney', 'pickle', 'sweet', 'drink'] as const;
export type ThaliSlot = (typeof THALI_SLOTS)[number];
/** A dish's course: a thali slot, or a dish that stands alone. */
export const COURSES = [...THALI_SLOTS, 'breakfast', 'one-pot', 'soup', 'main', 'snack'] as const;
export type Course = (typeof COURSES)[number];
export type Meal = 'breakfast' | 'lunch' | 'dinner' | 'snack';
export type Cuisine = 'indian' | 'global';

/**
 * A dish for the Thali Builder and the menus. Its energetics are given for the dish as cooked. Cooking fat is left
 * out of the ingredients unless the dish depends on it: ghee, or oil for a vegan.
 */
export type Dish = {
  id: string;
  name: { en: string; hi?: string; lat?: string };
  course: Course;
  meals: Meal[];
  cuisine: Cuisine;
  ingredients: string[];
  tastes: Taste[];
  virya: Virya;
  effects: Effects;
  note?: LText;
  /** Derived from the ingredients. */
  contains: Contains[];
  diets: DietPref[];
};

/** A menu or thali item: a dish id, or a food id served as it is. */
export type ItemId = string;
export type Plate = ItemId[];

export type FoodRef = { food: string } | { group: string } | { dish: string };

/** Charaka's kinds of incompatibility that the pairings below use (Charaka Samhita, Sutrasthana ch. 26). */
export type ViruddhaKind = 'virya' | 'matra' | 'samskara' | 'samyoga' | 'kala';

export type Pairing = {
  id: string;
  /** One item for rules like "honey, when heated". */
  items: [FoodRef] | [FoodRef, FoodRef];
  condition?: LText;
  kind: ViruddhaKind;
  verdict: 'traditionally-avoided' | 'go-easy';
  tags: SourceTag[];
  /** Research evidence of harm. */
  evidence: 'none' | 'limited';
  why: LText;
  alternative: LText;
};

export type Verdict = 'favour' | 'moderate' | 'reduce';
