/**
 * Text for Module 9's interactives and diagrams: the three dosha plates, the common ground of the dual types, your
 * own plate, the Food Explorer, sample menus, the dual-type resolver with its family pot, My Plate and the My Foods
 * sheet. Plain text throughout (checked in app-text.test.ts). Every verdict comes from the food database
 * (content/foods), which loads only with these interactives; the food ids named here are checked against it.
 */
import type { Dosha, LText } from '../schema';
import type { FoodCategory, Taste, Verdict } from '../foods/types';

export const VERDICT_LABEL: Record<Verdict, LText> = {
  favour: { en: 'Favour' },
  moderate: { en: 'Moderate' },
  reduce: { en: 'Go easy on' },
};

// ── 9.1–9.3 The dosha plates ──────────────────────────────────────────
export type DoshaPlateDiagram = {
  /** The qualities written round the plate. */
  words: LText[];
  tastes: [Taste, Taste, Taste];
  goEasy: LText;
  /** What is on the plate, numbered in the key in this order. */
  items: LText[];
};

export const PLATE_DIAGRAMS: Record<Dosha, DoshaPlateDiagram> = {
  vata: {
    words: [{ en: 'warm' }, { en: 'moist' }, { en: 'grounding' }, { en: 'regular' }],
    tastes: ['sweet', 'sour', 'salty'],
    goEasy: { en: 'raw, cold, dry and light food' },
    items: [{ en: 'Warm rice' }, { en: 'Soupy dal with a spoon of ghee' }, { en: 'Cooked pumpkin and carrot' }, { en: 'Soaked almonds and dates' }],
  },
  pitta: {
    words: [{ en: 'cooling' }, { en: 'calming' }, { en: 'moderate' }],
    tastes: ['sweet', 'bitter', 'astringent'],
    goEasy: { en: 'very spicy, sour, salty, fried and fermented food' },
    items: [{ en: 'White rice' }, { en: 'Mung dal' }, { en: 'Green gourd vegetable' }, { en: 'Cucumber and fresh coriander' }, { en: 'Melon slices' }, { en: 'Coconut water' }],
  },
  kapha: {
    words: [{ en: 'light' }, { en: 'warm' }, { en: 'dry' }, { en: 'spiced' }],
    tastes: ['pungent', 'bitter', 'astringent'],
    goEasy: { en: 'heavy, oily, sweet, cold and dairy-rich food' },
    items: [{ en: 'Cooked greens and vegetables, half the plate' }, { en: 'Millet roti' }, { en: 'Spiced lentils' }, { en: 'Ginger tea with a small spoon of honey' }],
  },
};

export const PLATE_TEXT = {
  favour: { en: 'Favour' } as LText,
  goEasy: { en: 'Go easy on' } as LText,
};

// ── 9.4 Common ground for the dual types ──────────────────────────────
export type VennRegion = {
  id: 'VP' | 'PK' | 'VK' | 'VPK';
  doshas: Dosha[];
  title: LText;
  foods: { id: string; name: LText }[];
};

/** Each pair lists foods that suit both of its doshas but not all three; the centre lists foods that suit all three. */
export const VENN_DIAGRAM = {
  regions: [
    {
      id: 'VP', doshas: ['vata', 'pitta'], title: { en: 'Vata and Pitta: sweet, nourishing' },
      foods: [
        { id: 'wheat', name: { en: 'wheat' } }, { id: 'sweet-potato', name: { en: 'sweet potato' } }, { id: 'milk', name: { en: 'milk' } },
        { id: 'ghee', name: { en: 'ghee' } }, { id: 'dates', name: { en: 'dates' } }, { id: 'coconut', name: { en: 'coconut' } },
      ],
    },
    {
      id: 'PK', doshas: ['pitta', 'kapha'], title: { en: 'Pitta and Kapha: bitter, astringent' },
      foods: [
        { id: 'barley', name: { en: 'barley' } }, { id: 'finger-millet', name: { en: 'ragi' } }, { id: 'sorghum', name: { en: 'jowar' } },
        { id: 'cabbage', name: { en: 'cabbage' } }, { id: 'broccoli', name: { en: 'broccoli' } }, { id: 'apple', name: { en: 'apple' } },
      ],
    },
    {
      id: 'VK', doshas: ['vata', 'kapha'], title: { en: 'Vata and Kapha: warm, spiced' },
      foods: [
        { id: 'fresh-ginger', name: { en: 'ginger' } }, { id: 'garlic', name: { en: 'garlic' } }, { id: 'black-pepper', name: { en: 'black pepper' } },
        { id: 'drumstick', name: { en: 'drumstick' } }, { id: 'mustard-oil', name: { en: 'mustard oil' } }, { id: 'lime', name: { en: 'lime' } },
      ],
    },
    {
      id: 'VPK', doshas: ['vata', 'pitta', 'kapha'], title: { en: 'All three' },
      foods: [
        { id: 'mung-dal', name: { en: 'mung dal' } }, { id: 'white-rice', name: { en: 'rice' } }, { id: 'amla', name: { en: 'amla' } },
        { id: 'cumin', name: { en: 'cumin' } }, { id: 'coriander-seed', name: { en: 'coriander' } }, { id: 'fennel', name: { en: 'fennel' } },
        { id: 'turmeric', name: { en: 'turmeric' } },
      ],
    },
  ] as VennRegion[],
  centre: { en: 'All three' } as LText,
};

// ── 9.5 Your plate ────────────────────────────────────────────────────
export type PlateSection = 'grains' | 'vegetables' | 'protein' | 'extras';
export const PLATE_SECTIONS: PlateSection[] = ['grains', 'vegetables', 'protein', 'extras'];

export const PLATE_SECTION_INFO: Record<PlateSection, { name: LText; categories: FoodCategory[] }> = {
  grains: { name: { en: 'Grains' }, categories: ['grains'] },
  vegetables: { name: { en: 'Vegetables' }, categories: ['vegetables'] },
  protein: { name: { en: 'Protein foods' }, categories: ['pulses', 'dairy', 'eggs', 'fish-seafood', 'meat', 'nuts-seeds'] },
  /** Ghee is filed under dairy in the food guide, but on the plate it is one of the fats. */
  extras: { name: { en: 'Fats, fruit and spices' }, categories: ['oils-fats', 'fruits', 'spices-herbs', 'dairy'] },
};

/**
 * Rough shares of the plate, in percent, for each dosha; a plate for two or three doshas averages them. A Kapha plate
 * gives vegetables half the space, a Vata plate more room to grains and good fats, and a Pitta plate sits between.
 */
export const PLATE_SHARES: Record<Dosha, Record<PlateSection, number>> = {
  vata: { grains: 35, vegetables: 25, protein: 20, extras: 20 },
  pitta: { grains: 30, vegetables: 35, protein: 20, extras: 15 },
  kapha: { grains: 20, vegetables: 50, protein: 20, extras: 10 },
};

/** Foods to name on the plate, in order of preference: the first three that suit the plate and the diet are shown. */
export const PLATE_PICKS: Record<PlateSection, string[]> = {
  grains: ['white-rice', 'wheat', 'barley', 'oats', 'finger-millet', 'sorghum', 'quinoa', 'red-rice', 'flattened-rice', 'pearl-millet', 'maize', 'buckwheat'],
  vegetables: ['bottle-gourd', 'pumpkin', 'carrot', 'okra', 'green-beans', 'spinach', 'cabbage', 'broccoli', 'sweet-potato', 'zucchini', 'asparagus', 'fenugreek-leaves'],
  protein: ['mung-dal', 'red-lentils', 'paneer', 'milk', 'chickpeas', 'urad-dal', 'eggs', 'chicken', 'freshwater-fish', 'tofu', 'horse-gram', 'almonds'],
  extras: ['ghee', 'sesame-oil', 'coconut-oil', 'mustard-oil', 'pomegranate', 'apple', 'dates', 'grapes', 'cumin', 'fresh-ginger', 'coriander-leaves', 'turmeric'],
};

export const MY_PLATE_DIAGRAM = {
  builtFor: { en: 'Built for {{doshas}}' } as LText,
  balanced: { en: 'Balanced for all three doshas' } as LText,
  season: { en: 'Season: {{season}}' } as LText,
  share: { en: '{{n}}%' } as LText,
  noneSuit: { en: 'nothing to favour for this diet; see the moderate list' } as LText,
  plateAlt: { en: 'A plate. {{title}}. {{parts}}' } as LText,
  partAlt: { en: '{{section}}, {{n}}%: {{foods}}.' } as LText,
};

// ── Food Explorer (9.1–9.3 and the practice tool) ─────────────────────
export type ExplorerView = Dosha | 'mine';
export const EXPLORER_TITLE: Record<ExplorerView, LText> = {
  vata: { en: 'Food explorer: Vata' },
  pitta: { en: 'Food explorer: Pitta' },
  kapha: { en: 'Food explorer: Kapha' },
  mine: { en: 'Food explorer' },
};

export const EXPLORER_TEXT = {
  for: { en: 'Foods for' } as LText,
  mine: { en: 'My type' } as LText,
  all: { en: 'All three' } as LText,
  show: { en: 'Show' } as LText,
  verdictCount: { en: '{{verdict}} ({{n}})' } as LText,
  group: { en: 'Food group' } as LText,
  allGroups: { en: 'All groups' } as LText,
  search: { en: 'Search foods' } as LText,
  searchHint: { en: 'An English, Hindi or Sanskrit name' } as LText,
  diet: { en: 'Diet style' } as LText,
  anyDiet: { en: 'Any diet' } as LText,
  count: { en: '{{n}} foods' } as LText,
  none: { en: 'No foods match. Try another group, or clear the search.' } as LText,
  pick: { en: 'Tap a food to see its tastes, qualities and effect on each dosha.' } as LText,
  builtFor: { en: 'Sorted for {{doshas}}. Season now: {{season}}.' } as LText,
  unassessed: { en: 'You have not taken the assessment yet, so My type shows foods that suit all three doshas.' } as LText,
  tastes: { en: 'Tastes' } as LText,
  potency: { en: 'Potency' } as LText,
  afterEffect: { en: 'After digestion' } as LText,
  qualities: { en: 'Qualities' } as LText,
  effects: { en: 'Effect on each dosha' } as LText,
  effectLine: { en: '{{dosha}}: {{effect}}' } as LText,
  effect: {
    '-2': { en: 'calms strongly' }, '-1': { en: 'calms' }, '0': { en: 'neutral' }, '1': { en: 'raises' }, '2': { en: 'raises strongly' },
  } as Record<string, LText>,
  verdictLine: { en: 'For {{doshas}}: {{verdict}}' } as LText,
  classical: { en: 'Among the foods the classical texts describe' } as LText,
  later: { en: 'Not described in the classical texts; energetics from modern tables' } as LText,
  notDiet: { en: 'Does not suit your diet style ({{diet}}).' } as LText,
  close: { en: 'Close' } as LText,
  heating: { en: 'Heating' } as LText,
  cooling: { en: 'Cooling' } as LText,
  stronglyHeating: { en: 'Strongly heating' } as LText,
  stronglyCooling: { en: 'Strongly cooling' } as LText,
  vipaka: { sweet: { en: 'Sweet' }, sour: { en: 'Sour' }, pungent: { en: 'Pungent' } } as Record<'sweet' | 'sour' | 'pungent', LText>,
  source: { en: 'Energetics follow the standard tables of modern Ayurvedic authors and, for the classical foods, Charaka’s chapter on food and drink. They are general guides: amount, cooking and your digestion matter too.' } as LText,
};

// ── Sample day menus (9.1–9.3) ────────────────────────────────────────
export const MENUS_TITLE: Record<Dosha, LText> = {
  vata: { en: 'A Vata-calming day' },
  pitta: { en: 'A Pitta-calming day' },
  kapha: { en: 'A Kapha-calming day' },
};

export const MENUS_TEXT = {
  cuisine: { en: 'Cuisine' } as LText,
  indian: { en: 'Indian' } as LText,
  global: { en: 'Global' } as LText,
  diet: { en: 'Diet style' } as LText,
  meals: { breakfast: { en: 'Breakfast' }, lunch: { en: 'Lunch' }, dinner: { en: 'Dinner' }, snack: { en: 'Snack' } } as Record<'breakfast' | 'lunch' | 'dinner' | 'snack', LText>,
  another: { en: 'Another option' } as LText,
  anotherFor: { en: 'Another option for {{meal}}' } as LText,
  option: { en: 'Option {{n}} of {{total}}' } as LText,
  only: { en: 'The only option for this diet style' } as LText,
  none: { en: 'No sample plate for this diet style here; try the other cuisine.' } as LText,
  tastes: { en: 'Tastes: {{tastes}}' } as LText,
  note: { en: 'Sample plates to start from, not rules: how much you eat, and when, matter as much as the dishes.' } as LText,
};

// ── Dual-type resolver and family pot (9.4) ───────────────────────────
export const RESOLVER_TITLE: LText = { en: 'Dual-type resolver' };

/** Everyday foods the resolver re-sorts. */
export const RESOLVER_FOODS: string[] = [
  'white-rice', 'wheat', 'barley', 'oats', 'mung-dal', 'chickpeas', 'urad-dal', 'milk', 'yogurt', 'ghee', 'buttermilk', 'paneer',
  'banana', 'apple', 'mango', 'pomegranate', 'dates', 'cucumber', 'tomato', 'spinach', 'sweet-potato', 'potato', 'cabbage', 'carrot',
  'fresh-ginger', 'chilli', 'black-pepper', 'coconut-water', 'coffee', 'honey', 'sesame-oil', 'coconut-oil', 'almonds',
];

export const RESOLVER_TEXT = {
  mode: { en: 'Mode' } as LText,
  sort: { en: 'Sort foods' } as LText,
  pot: { en: 'Family pot' } as LText,
  type: { en: 'Two doshas' } as LText,
  season: { en: 'Season' } as LText,
  anySeason: { en: 'Any time of year' } as LText,
  seasonOf: { en: '{{dosha}} season' } as LText,
  leads: { en: 'In {{dosha}} season, {{dosha}} leads: it counts double.' } as LText,
  outside: { en: '{{dosha}} season stirs neither of these two, so foods that strongly raise {{dosha}} drop from favour to moderate.' } as LText,
  even: { en: 'Out of season, both doshas count equally.' } as LText,
  summary: { en: '{{f}} to favour, {{m}} moderate, {{r}} to go easy on.' } as LText,
  yours: { en: 'This is your type.' } as LText,
  people: { en: 'Who is at the table?' } as LText,
  add: { en: 'Add a {{dosha}} person' } as LText,
  remove: { en: 'Remove a {{dosha}} person' } as LText,
  count: { en: '{{dosha}}: {{n}}' } as LText,
  base: { en: 'Base dish' } as LText,
  shared: { en: 'Everyone shares: {{items}}' } as LText,
  toppings: { en: 'For {{dosha}} ({{n}})' } as LText,
  nobody: { en: 'Add the people at your table to see a topping for each.' } as LText,
  leftOut: { en: 'Left out for your diet style: {{items}}' } as LText,
};

// ── My Plate (9.5 and the practice tool) ──────────────────────────────
export const MY_PLATE_TITLE: LText = { en: 'My Plate' };

export const MY_PLATE_TEXT = {
  tryAs: { en: 'Build it for' } as LText,
  me: { en: 'Me' } as LText,
  all: { en: 'All three' } as LText,
  unassessed: { en: 'You have not taken the assessment yet, so this plate is balanced for all three doshas. Choose a dosha to try it out, or take the assessment.' } as LText,
  takeAssessment: { en: 'Take the assessment' } as LText,
  vikriti: { en: 'Your latest check shows {{dosha}} raised above your nature, so this plate calms {{dosha}} for now.' } as LText,
  seasonLeads: { en: 'The season stirs {{dosha}}, which is one of yours, so it counts double.' } as LText,
  diet: { en: 'Diet style' } as LText,
  anyDiet: { en: 'Any diet' } as LText,
  groups: { en: 'Your foods, group by group' } as LText,
  groupCount: { en: '{{f}} to favour, {{r}} to go easy on' } as LText,
  moderateRest: { en: 'Everything else in this group: moderate amounts.' } as LText,
  noneHere: { en: 'None' } as LText,
  lookup: { en: 'Look up a food' } as LText,
  lookupHint: { en: 'For example rice, curd or chilli' } as LText,
  noMatch: { en: 'No food by that name in the guide.' } as LText,
  matches: { en: 'Matching foods' } as LText,
  forYou: { en: 'For you: {{verdict}}' } as LText,
  swaps: { en: 'Gentle swaps from the same group' } as LText,
  noSwaps: { en: 'No close swap in this group: keep it to moderate amounts.' } as LText,
  suits: { en: 'This one already suits you.' } as LText,
  sheet: { en: 'Print or save your My Foods sheet' } as LText,
};

// ── The My Foods sheet (the Module 9 cheat sheet) ─────────────────────
export const SHEET_TEXT = {
  title: { en: 'My Foods' } as LText,
  diet: { en: 'Diet style: {{diet}}' } as LText,
  anyDiet: { en: 'any' } as LText,
  favour: { en: 'Favour' } as LText,
  reduce: { en: 'Go easy on' } as LText,
  rest: { en: 'Everything not listed: moderate amounts.' } as LText,
  day: { en: 'A sample day' } as LText,
  none: { en: 'Take the assessment and this space fills with your own food list, sorted for your type, your diet style and the season.' } as LText,
  take: { en: 'Take the assessment' } as LText,
  foot: { en: 'Svastha · My Foods, from the Module 9 cheat sheet · Educational, not medical advice.' } as LText,
};
