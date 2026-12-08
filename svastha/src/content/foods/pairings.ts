/**
 * Combinations the tradition warns about. The classical rules are Charaka's: four combinations from Charaka Samhita,
 * Sutrasthana ch. 26, and curd at night from ch. 7 (see docs/05-source-checks.md). The rest are later teaching from
 * modern Ayurvedic authors, tagged Modern.
 * Research has not shown harm from any of them, so the app offers them as traditional advice, never as warnings
 * about danger.
 */
import { FOODS } from './foods';
import type { Pairing } from './types';

/**
 * Fruits that dishes use as a seasoning or a cooking ingredient rather than eat as fruit: a squeeze of lime, grated
 * coconut, amla chutney, dried fruit in sweets, avocado in savoury food. The modern rule on yogurt with fruit means
 * fresh fruit, so they are left out of the fruit group (a thali with raita and coconut chutney is not flagged).
 */
const NOT_EATEN_AS_FRUIT = ['lime', 'coconut', 'amla', 'dates', 'raisins', 'figs', 'avocado'];

/** Named groups of foods that a pairing can refer to. */
export const FOOD_GROUPS: Record<string, { name: string; foods: string[] }> = {
  milk: { name: 'milk', foods: ['milk', 'goat-milk'] },
  fish: { name: 'fish and seafood', foods: FOODS.filter((f) => f.category === 'fish-seafood').map((f) => f.id) },
  'sour-fruit': { name: 'sour fruit', foods: ['lime', 'berries', 'pineapple', 'orange', 'tamarind'] },
  fruit: { name: 'fresh fruit', foods: FOODS.filter((f) => f.category === 'fruits' && !NOT_EATEN_AS_FRUIT.includes(f.id)).map((f) => f.id) },
  melons: { name: 'melons', foods: ['watermelon', 'muskmelon'] },
};

const C = 'Charaka Samhita, Sutrasthana ch. 26';

export const PAIRINGS: Pairing[] = [
  {
    id: 'milk-fish', items: [{ group: 'milk' }, { group: 'fish' }], kind: 'virya', verdict: 'traditionally-avoided', tags: ['classical'], evidence: 'none',
    why: { en: `Charaka’s best-known incompatible pair. Milk is cooling and fish is heating, and the texts say the clash of potencies spoils the blood and blocks the body’s channels (${C}).` },
    alternative: { en: 'Keep milk drinks and milk sweets for another meal, a few hours away from fish.' },
  },
  {
    id: 'honey-ghee-equal', items: [{ food: 'honey' }, { food: 'ghee' }], condition: { en: 'in equal amounts' }, kind: 'matra', verdict: 'traditionally-avoided', tags: ['classical'], evidence: 'none',
    why: { en: `Charaka lists honey and ghee in equal amounts as incompatible: his example of a clash by quantity (${C}). The objection is to equal amounts only.` },
    alternative: { en: 'Use one or the other, or clearly unequal amounts.' },
  },
  {
    id: 'honey-heated', items: [{ food: 'honey' }], condition: { en: 'when heated or cooked' }, kind: 'samskara', verdict: 'traditionally-avoided', tags: ['classical'], evidence: 'none',
    why: { en: `Charaka counts heated honey as incompatible: his example of a clash by processing (${C}).` },
    alternative: { en: 'Stir honey into tea or warm water only once it has cooled to drinking warmth, and leave it out of baking.' },
  },
  {
    id: 'milk-sour-fruit', items: [{ group: 'milk' }, { group: 'sour-fruit' }], kind: 'samyoga', verdict: 'traditionally-avoided', tags: ['classical'], evidence: 'none',
    why: { en: `Charaka gives sour things with milk as a clash by combination (${C}). Modern authors add that the sour curdles the milk, which makes it heavy to digest.` },
    alternative: { en: 'Eat fruit on its own, and have milk at another time; sweet fruit such as dates or ripe mango sits better with milk.' },
  },
  {
    id: 'milk-banana', items: [{ group: 'milk' }, { food: 'banana' }], kind: 'samyoga', verdict: 'go-easy', tags: ['modern'], evidence: 'none',
    why: { en: 'Several modern authors call banana with milk heavy and clogging, hard going for weak digestion.' },
    alternative: { en: 'Have them at different times, or add cardamom and a pinch of dry ginger if you love the combination.' },
  },
  {
    id: 'yogurt-fruit', items: [{ food: 'yogurt' }, { group: 'fruit' }], kind: 'samyoga', verdict: 'go-easy', tags: ['modern'], evidence: 'none',
    why: { en: 'Modern authors count yogurt with fruit as heavy and clogging, though the pairing is popular worldwide.' },
    alternative: { en: 'Try fruit on its own, and yogurt with roasted cumin and a pinch of salt, or thinned into buttermilk.' },
  },
  {
    id: 'eggs-milk', items: [{ food: 'eggs' }, { group: 'milk' }], kind: 'samyoga', verdict: 'go-easy', tags: ['modern'], evidence: 'none',
    why: { en: 'Some modern authors list eggs with milk as too heavy a pair for one sitting.' },
    alternative: { en: 'Have eggs with vegetables or bread, and milk at another time of day.' },
  },
  {
    id: 'melons-alone', items: [{ group: 'melons' }], condition: { en: 'eaten with other foods' }, kind: 'samyoga', verdict: 'go-easy', tags: ['modern'], evidence: 'none',
    why: { en: 'Many teachers advise eating melons on their own: they digest fast and, it is said, ferment if held up by heavier food.' },
    alternative: { en: 'Enjoy melon as a snack by itself, between meals.' },
  },
  {
    id: 'curd-at-night', items: [{ food: 'yogurt' }], condition: { en: 'at night' }, kind: 'kala', verdict: 'traditionally-avoided', tags: ['classical'], evidence: 'none',
    why: { en: 'Charaka advises against curd at night (Charaka Samhita, Sutrasthana ch. 7). Later teachers explain that digestion is slower then, and curd is heavy and clogging.' },
    alternative: { en: 'Have curd at lunch, or switch to thin spiced buttermilk.' },
  },
];

export const PAIRING_BY_ID: Record<string, Pairing> = Object.fromEntries(PAIRINGS.map((p) => [p.id, p]));
