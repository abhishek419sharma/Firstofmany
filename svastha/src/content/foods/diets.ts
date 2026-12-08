/**
 * Diet rules, in one place, for every food and dish (docs/03-data-schemas.md § 7). Vegan excludes dairy, egg, meat,
 * fish and honey. Vegetarian excludes egg, meat and fish. Eggetarian excludes meat and fish. Jain excludes egg, meat,
 * fish, honey, root vegetables, onion and garlic (Jain practice varies). Non-veg excludes nothing.
 */
import type { DietPref } from '../schema';
import type { Contains } from './types';

export const DIET_EXCLUDES: Record<DietPref, Contains[]> = {
  vegan: ['dairy', 'egg', 'meat', 'fish', 'honey'],
  vegetarian: ['egg', 'meat', 'fish'],
  eggetarian: ['meat', 'fish'],
  jain: ['egg', 'meat', 'fish', 'honey', 'root-vegetable', 'onion-garlic'],
  'non-veg': [],
};

const ORDER: DietPref[] = ['vegan', 'vegetarian', 'jain', 'eggetarian', 'non-veg'];

export function dietsFor(contains: readonly Contains[]): DietPref[] {
  return ORDER.filter((d) => !DIET_EXCLUDES[d].some((c) => contains.includes(c)));
}

export function suits(item: { diets: readonly DietPref[] }, diet: DietPref | null): boolean {
  return diet === null || item.diets.includes(diet);
}
