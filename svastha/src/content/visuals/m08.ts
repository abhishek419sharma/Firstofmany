/**
 * Text for Module 8's interactives and diagrams: the six tastes (elements, qualities, examples, actions), what each
 * taste does to each dosha, heating and cooling foods, a food's journey from taste to after-effect, and the thali.
 * Plain text throughout (checked in app-text.test.ts); Sanskrit only in `sa` fields. The tastes, their elements,
 * actions and excesses follow Charaka (Sutrasthana ch. 26), as the lessons cite; the examples, global foods and
 * thali presets are modern. Food energetics come from the food database (content/foods), which loads only with
 * these interactives, never at start-up.
 */
import type { Dosha, LText, Sanskrit } from '../schema';
import type { Taste, ThaliSlot, Vipaka, Virya } from '../foods/types';
import type { ElementId } from './m02';

// ── 8.1 The six tastes ────────────────────────────────────────────────
export type TasteCard = {
  id: Taste;
  name: LText;
  sa: Sanskrit;
  /** The two elements Charaka gives for the taste (Sutrasthana ch. 26). */
  elements: [ElementId, ElementId];
  qualities: LText;
  indian: LText;
  global: LText;
  does: LText;
  tooMuch: LText;
  /** How to tell it on the tongue: the sensation a second after tasting. */
  feel: LText;
};

/** In the classical order: sweet, sour, salty, pungent, bitter, astringent. */
export const TASTE_CARDS: TasteCard[] = [
  {
    id: 'sweet', name: { en: 'Sweet' }, sa: { deva: 'मधुर', iast: 'madhura' }, elements: ['earth', 'water'],
    qualities: { en: 'Heavy, oily, cool' },
    indian: { en: 'Rice, wheat, milk, ghee, dates, jaggery' },
    global: { en: 'Oats, bread, pumpkin, sweet potato, ripe banana' },
    does: { en: 'Builds and nourishes the tissues, settles hunger and thirst, and soothes the mind: the most nourishing taste.' },
    tooMuch: { en: 'Heaviness, weight gain, sluggish digestion, drowsiness and congestion.' },
    feel: { en: 'Pleasant and satisfying; it coats the mouth and lingers.' },
  },
  {
    id: 'sour', name: { en: 'Sour' }, sa: { deva: 'अम्ल', iast: 'amla' }, elements: ['earth', 'fire'],
    qualities: { en: 'Light, oily, hot' },
    indian: { en: 'Lime, curd, tamarind, amla, kokum' },
    global: { en: 'Lemon, vinegar, tomato, sourdough, cheese' },
    does: { en: 'Wakes up the appetite and digestion, moistens, and makes food enjoyable.' },
    tooMuch: { en: 'Thirst, heartburn, sensitive teeth and irritated skin.' },
    feel: { en: 'Makes your mouth water and your teeth tingle.' },
  },
  {
    id: 'salty', name: { en: 'Salty' }, sa: { deva: 'लवण', iast: 'lavaṇa' }, elements: ['water', 'fire'],
    qualities: { en: 'Oily, hot' },
    indian: { en: 'Rock salt, black salt, pickles, papad' },
    global: { en: 'Sea salt, soy sauce, olives, seaweed, salted snacks' },
    does: { en: 'Softens, moistens, helps digestion and brings out flavour; a little goes a long way.' },
    tooMuch: { en: 'Thirst, puffiness, early wrinkles and greying, and skin trouble.' },
    feel: { en: 'Brings out the other flavours and makes the mouth water; soon you want a drink.' },
  },
  {
    id: 'pungent', name: { en: 'Pungent' }, sa: { deva: 'कटु', iast: 'kaṭu' }, elements: ['air', 'fire'],
    qualities: { en: 'Light, dry, hot' },
    indian: { en: 'Ginger, black pepper, mustard, garlic, radish, chilli' },
    global: { en: 'Horseradish, wasabi, raw onion, cayenne, rocket' },
    does: { en: 'Kindles the digestive fire, clears the nose and sinuses, and cuts through heaviness and grease.' },
    tooMuch: { en: 'Burning, thirst, dizziness, weakness and dryness.' },
    feel: { en: 'Burns and stings, and may make your eyes and nose run.' },
  },
  {
    id: 'bitter', name: { en: 'Bitter' }, sa: { deva: 'तिक्त', iast: 'tikta' }, elements: ['air', 'space'],
    qualities: { en: 'Light, dry, cool' },
    indian: { en: 'Bitter gourd, fenugreek, turmeric, neem, leafy greens' },
    global: { en: 'Kale, dandelion, chicory, dark chocolate, coffee' },
    does: { en: 'Cools, cleanses and dries, and brings back a dulled appetite, though few people love it.' },
    tooMuch: { en: 'Dryness, weight loss, coldness, and Vata troubles such as wind and aches.' },
    feel: { en: 'Lingers at the back of the tongue and clears other tastes away.' },
  },
  {
    id: 'astringent', name: { en: 'Astringent' }, sa: { deva: 'कषाय', iast: 'kaṣāya' }, elements: ['air', 'earth'],
    qualities: { en: 'Dry, cool, firm' },
    indian: { en: 'Lentils, chickpeas, pomegranate, raw banana, jamun' },
    global: { en: 'Beans, cranberries, green tea, apples' },
    does: { en: 'Tightens, dries and binds; it helps wounds heal and firms loose stools.' },
    tooMuch: { en: 'Constipation, wind, a dry mouth and stiffness.' },
    feel: { en: 'Leaves the tongue dry and puckered, like strong tea.' },
  },
];
export const TASTE_BY_ID = Object.fromEntries(TASTE_CARDS.map((t) => [t.id, t])) as Record<Taste, TasteCard>;

export const WHEEL_DIAGRAM = {
  hub: { en: 'Six tastes' } as LText,
  hubSa: { deva: 'षड्रस', iast: 'ṣaḍrasa' } as Sanskrit,
  heaviest: { en: 'Sweet: the heaviest and most nourishing' } as LText,
  warming: { en: 'Warming: the tastes made with fire' } as LText,
  drying: { en: 'Lightening and drying: the tastes made with air or space' } as LText,
};

export const WHEEL_TITLE: LText = { en: 'Taste wheel' };
export const WHEEL_TEXT = {
  prev: { en: 'Turn to the previous taste' } as LText,
  next: { en: 'Turn to the next taste' } as LText,
  pick: { en: 'Tastes' } as LText,
  elements: { en: 'Elements' } as LText,
  qualities: { en: 'Qualities' } as LText,
  indian: { en: 'In an Indian kitchen' } as LText,
  global: { en: 'Around the world' } as LText,
  does: { en: 'What it does' } as LText,
  tooMuch: { en: 'Too much of it' } as LText,
  feel: { en: 'How to tell it' } as LText,
  and: { en: 'and' } as LText,
  explored: { en: 'Tastes explored: {{n}} of {{total}}' } as LText,
  allExplored: { en: 'All six explored. The tastes made with fire warm you; those made with air or space lighten and dry.' } as LText,
  wheelAlt: { en: 'The taste wheel, turned to {{taste}}, made of {{a}} and {{b}}.' } as LText,
};

// ── 8.2 Tastes and the doshas ─────────────────────────────────────────
export const MATRIX_DIAGRAM = {
  calms: { en: 'calms' } as LText,
  raises: { en: 'raises' } as LText,
  legend: { en: 'Each dosha is calmed by three tastes and raised by the other three.' } as LText,
};

export const BALANCER_TITLE: LText = { en: 'Taste balancer' };

/** Why each taste calms or raises each dosha, in a line, from the elements (Lesson 8.2). */
export const TASTE_REASONS: Record<Taste, Record<Dosha, LText>> = {
  sweet: {
    vata: { en: 'Heavy, oily and moist: it steadies light, dry Vata.' },
    pitta: { en: 'Cool and soothing: it settles hot, sharp Pitta.' },
    kapha: { en: 'Heavy and moist like Kapha itself: it adds to it.' },
  },
  sour: {
    vata: { en: 'Warm and oily: it warms and moistens cold, dry Vata.' },
    pitta: { en: 'Made with fire: it heats Pitta further.' },
    kapha: { en: 'Oily and moist: it adds to heavy Kapha.' },
  },
  salty: {
    vata: { en: 'Warm, oily and moistening: it grounds Vata.' },
    pitta: { en: 'Made with fire: it heats Pitta further.' },
    kapha: { en: 'Holds water and moistens: it adds to Kapha.' },
  },
  pungent: {
    vata: { en: 'Light and dry like Vata: it adds to it.' },
    pitta: { en: 'Hot and sharp: it fires Pitta up.' },
    kapha: { en: 'Light, dry and hot: it cuts through heavy, cold Kapha.' },
  },
  bitter: {
    vata: { en: 'Light, dry and cool: it adds to Vata.' },
    pitta: { en: 'Cool and cleansing: it calms Pitta’s heat.' },
    kapha: { en: 'Light and dry: it lightens Kapha.' },
  },
  astringent: {
    vata: { en: 'Dry and cool: it adds to Vata.' },
    pitta: { en: 'Cool and firming: it calms Pitta.' },
    kapha: { en: 'Dry and binding: it soaks up Kapha’s moisture.' },
  },
};

export const BALANCER_TEXT = {
  calm: { en: 'Dosha to calm' } as LText,
  target: { en: 'to calm' } as LText,
  add: { en: 'Add a taste to the bowl' } as LText,
  addOne: { en: 'Add {{taste}}' } as LText,
  remove: { en: 'Take out {{taste}}' } as LText,
  bowl: { en: 'Your bowl' } as LText,
  empty: { en: 'The bowl is empty. Add a taste to see what it does.' } as LText,
  clear: { en: 'Empty the bowl' } as LText,
  full: { en: 'The bowl holds six portions. Take one out to add another.' } as LText,
  meters: { en: 'Effect on each dosha' } as LText,
  calmed: { en: 'calmed' } as LText,
  raised: { en: 'raised' } as LText,
  even: { en: 'unchanged' } as LText,
  verdictCalms: { en: 'Your bowl calms {{dosha}}.' } as LText,
  verdictRaises: { en: 'Your bowl raises {{dosha}}. Try more {{tastes}}.' } as LText,
  verdictEven: { en: 'Your bowl leaves {{dosha}} where it was. Try more {{tastes}}.' } as LText,
  reasons: { en: 'Why, taste by taste' } as LText,
  meterLabel: { en: '{{dosha}}: {{state}} ({{n}})' } as LText,
  note: { en: 'A teaching model: real foods have several tastes, and potency and after-effect can override taste.' } as LText,
};

// ── 8.3 Heating and cooling ───────────────────────────────────────────
export type ThermoFood = { name: LText; /** Set for a food whose potency breaks the taste rule. */ star?: LText };
export type ThermoBand = { level: -2 | -1 | 0 | 1 | 2; name: LText; foods: ThermoFood[] };

/** From the hottest band at the top to the coolest at the bottom. */
export const THERMO_BANDS: ThermoBand[] = [
  {
    level: 2, name: { en: 'Strongly heating' },
    foods: [{ name: { en: 'Black pepper' } }, { name: { en: 'Garlic' } }, { name: { en: 'Mustard oil' } }, { name: { en: 'Chilli' } }, { name: { en: 'Pickles' } }],
  },
  {
    level: 1, name: { en: 'Mildly heating' },
    foods: [
      { name: { en: 'Fresh ginger' } }, { name: { en: 'Yogurt' } }, { name: { en: 'Tomato' } },
      { name: { en: 'Sesame' }, star: { en: 'sweet, yet heating' } }, { name: { en: 'Fish' }, star: { en: 'sweet, yet heating' } },
    ],
  },
  { level: 0, name: { en: 'Gentle either way' }, foods: [{ name: { en: 'Cumin' } }, { name: { en: 'Cardamom' } }] },
  {
    level: -1, name: { en: 'Mildly cooling' },
    foods: [
      { name: { en: 'Rice' } }, { name: { en: 'Mung dal' } }, { name: { en: 'Fennel' } }, { name: { en: 'Sweet grapes' } },
      { name: { en: 'Amalaki' }, star: { en: 'sour, yet cooling' } }, { name: { en: 'Rock salt' }, star: { en: 'salty, yet not heating' } },
    ],
  },
  {
    level: -2, name: { en: 'Strongly cooling' },
    foods: [{ name: { en: 'Coconut water' } }, { name: { en: 'Cucumber' } }, { name: { en: 'Coriander leaves' } }, { name: { en: 'Ghee' } }, { name: { en: 'Milk' } }],
  },
];

export const THERMO_DIAGRAM = {
  hot: { en: 'Heating' } as LText,
  cold: { en: 'Cooling' } as LText,
  star: { en: 'Breaks the taste rule' } as LText,
};

export const SORT_TITLE: LText = { en: 'Thermometer sort' };

/**
 * The twenty foods to sort, in play order: the rule first, the surprises later. The answer comes from the food
 * database; `why` explains it, and `surprise` marks a food whose potency breaks the taste rule or the feel of it
 * (cold yogurt is still heating). Honey is left out because the sources disagree on its potency.
 */
export type SortFood = { id: string; why: LText; surprise?: true };
export const SORT_FOODS: SortFood[] = [
  { id: 'coconut-water', why: { en: 'Sweet and cooling: the classic drink for a hot day.' } },
  { id: 'black-pepper', why: { en: 'Pungent and strongly heating.' } },
  { id: 'cucumber', why: { en: 'Sweet, watery and cooling.' } },
  { id: 'chilli', why: { en: 'Pungent and strongly heating, as your tongue will tell you.' } },
  { id: 'white-rice', why: { en: 'Sweet and cooling.' } },
  { id: 'tomato', why: { en: 'Sour and heating.' } },
  { id: 'milk', why: { en: 'Sweet and cooling, even when it is served hot.' } },
  { id: 'garlic', why: { en: 'Pungent and strongly heating.' } },
  { id: 'mung-dal', why: { en: 'Astringent and sweet, and cooling: gentle on Pitta.' } },
  { id: 'yogurt', why: { en: 'Sour and heating, even straight from the fridge: potency is not temperature.' }, surprise: true },
  { id: 'ghee', why: { en: 'Sweet and cooling: the fat Ayurveda reaches for to calm heat.' } },
  { id: 'pickle', why: { en: 'Sour, salty and pungent: strongly heating.' } },
  { id: 'amla', why: { en: 'Sour, yet cooling: Charaka’s best-known exception.' }, surprise: true },
  { id: 'sesame-seeds', why: { en: 'Sweet, yet heating, which is why sesame sweets belong to winter.' }, surprise: true },
  { id: 'fennel', why: { en: 'Sweet and cooling, though it is a spice: chewed after meals to settle digestion.' } },
  { id: 'freshwater-fish', why: { en: 'Sweet, yet heating: the reason Charaka keeps it apart from milk.' }, surprise: true },
  { id: 'rock-salt', why: { en: 'Salty, yet not heating, says Charaka, unlike other salts.' }, surprise: true },
  { id: 'fresh-ginger', why: { en: 'Pungent and heating.' } },
  { id: 'mint', why: { en: 'Pungent, yet cooling in modern tables: the fresh feeling is the clue.' }, surprise: true },
  { id: 'jaggery', why: { en: 'Sweet, yet heating, unlike white sugar.' }, surprise: true },
];

export const SORT_TEXT = {
  progress: { en: 'Food {{n}} of {{total}}' } as LText,
  question: { en: 'Heating or cooling?' } as LText,
  tastes: { en: 'Tastes: {{tastes}}' } as LText,
  heating: { en: 'Heating' } as LText,
  cooling: { en: 'Cooling' } as LText,
  right: { en: 'Right: {{food}} is {{virya}}.' } as LText,
  wrong: { en: 'Not quite: {{food}} is {{virya}}.' } as LText,
  surprise: { en: 'A surprise' } as LText,
  missed: { en: 'You sorted this one the other way' } as LText,
  next: { en: 'Next food' } as LText,
  finish: { en: 'See how you did' } as LText,
  score: { en: 'You sorted {{n}} of {{total}} correctly.' } as LText,
  surprises: { en: 'The starred foods are the surprises: their potency breaks the taste rule, or they feel one way and act another.' } as LText,
  again: { en: 'Sort again' } as LText,
  heatingCol: { en: 'Heating' } as LText,
  coolingCol: { en: 'Cooling' } as LText,
  rule: { en: 'Rule of thumb: pungent, sour and salty heat; sweet, bitter and astringent cool.' } as LText,
  honey: { en: 'Honey is left out: the sources disagree on whether it is heating or cooling.' } as LText,
};

// ── 8.4 The journey of a food ─────────────────────────────────────────
export type StageId = 'rasa' | 'virya' | 'vipaka';
export type JourneyStage = { id: StageId; name: LText; sa: Sanskrit; when: LText; text: LText };

export const JOURNEY_STAGES: JourneyStage[] = [
  { id: 'rasa', name: { en: 'Taste' }, sa: { deva: 'रस', iast: 'rasa' }, when: { en: 'On the tongue, at once' }, text: { en: 'The first clue to what a food will do.' } },
  { id: 'virya', name: { en: 'Potency' }, sa: { deva: 'वीर्य', iast: 'vīrya' }, when: { en: 'During digestion, over hours' }, text: { en: 'Heating or cooling: the force the food works through.' } },
  { id: 'vipaka', name: { en: 'After-effect' }, sa: { deva: 'विपाक', iast: 'vipāka' }, when: { en: 'After digestion, over days and weeks' }, text: { en: 'Sweet, sour or pungent: it shapes the tissues and elimination.' } },
];

export const DIGESTION_DIAGRAM = {
  /** Charaka's three after-effects and the tastes that usually lead to each (Sutrasthana ch. 26). */
  rules: [
    { from: { en: 'Sweet, salty' } as LText, to: 'sweet' as Vipaka },
    { from: { en: 'Sour' } as LText, to: 'sour' as Vipaka },
    { from: { en: 'Pungent, bitter, astringent' } as LText, to: 'pungent' as Vipaka },
  ],
  vipakaNames: { sweet: { en: 'sweet' }, sour: { en: 'sour' }, pungent: { en: 'pungent' } } as Record<Vipaka, LText>,
  prabhava: { en: 'Prabhava: a special action the rules cannot predict' } as LText,
  prabhavaSa: { deva: 'प्रभाव', iast: 'prabhāva' } as Sanskrit,
};

export const JOURNEY_TITLE: LText = { en: 'Journey of a food' };

/** The foods to follow, from the food database, each with what its journey shows. */
export const JOURNEY_FOODS: { id: string; note: LText }[] = [
  { id: 'white-rice', note: { en: 'Sweet all the way through: sweet on the tongue, cooling, and sweet after digestion. A steady, building food.' } },
  { id: 'mung-dal', note: { en: 'Astringent and sweet, cooling, and pungent after digestion: light, which is why it suits Pitta and Kapha, and is cooked soft with ghee for Vata.' } },
  { id: 'milk', note: { en: 'Sweet, cooling, and sweet after digestion: deeply nourishing, and heavy for Kapha.' } },
  { id: 'yogurt', note: { en: 'Sour, heating, and sour after digestion: it adds heat over time, which is why Pitta types go easy on it.' } },
  { id: 'black-pepper', note: { en: 'Pungent, strongly heating, and pungent after digestion: it lightens and dries all the way through.' } },
  { id: 'dry-ginger', note: { en: 'Pungent and heating, yet modern tables give it a sweet after-effect: part of why it is gentle enough for daily use.' } },
  { id: 'amla', note: { en: 'Sour, yet cooling, with a sweet after-effect: that is how it calms Pitta though it tastes sour.' } },
  { id: 'sesame-seeds', note: { en: 'Sweet, yet heating: its potency breaks the taste rule, and its sweet after-effect makes it building.' } },
  { id: 'banana', note: { en: 'Sweet and cooling, yet modern tables give it a sour after-effect: why Pitta types are told to choose very ripe ones.' } },
];

export const JOURNEY_TEXT = {
  food: { en: 'Choose a food' } as LText,
  stage: { en: 'Stage {{n}} of {{total}}: {{stage}}' } as LText,
  back: { en: 'Back a stage' } as LText,
  next: { en: 'Next stage' } as LText,
  restart: { en: 'Follow it again' } as LText,
  heating: { en: 'Heating' } as LText,
  cooling: { en: 'Cooling' } as LText,
  stronglyHeating: { en: 'Strongly heating' } as LText,
  stronglyCooling: { en: 'Strongly cooling' } as LText,
  vipakaName: {
    sweet: { en: 'Sweet after-effect' }, sour: { en: 'Sour after-effect' }, pungent: { en: 'Pungent after-effect' },
  } as Record<Vipaka, LText>,
  viryaDoes: {
    heating: { en: 'Warms the body and sharpens digestion; it tends to raise Pitta.' },
    cooling: { en: 'Calms heat and thirst; in excess it tends to raise Kapha and Vata.' },
  } as Record<Virya, LText>,
  vipakaDoes: {
    sweet: { en: 'Builds the tissues and helps urine and stool pass easily; heavy, and raises Kapha.' },
    sour: { en: 'Warms and sharpens digestion; raises Pitta, with acidity and heat in excess.' },
    pungent: { en: 'Lightens and dries; raises Vata, and in excess can leave the bowels dry and the tissues underfed.' },
  } as Record<Vipaka, LText>,
  rule: { en: 'By the rule of thumb, a {{taste}} food is {{virya}} and has a {{vipaka}} after-effect.' } as LText,
  ruleHolds: { en: 'This food follows the rule.' } as LText,
  breaksVirya: { en: 'Its potency breaks the rule.' } as LText,
  breaksVipaka: { en: 'Its after-effect breaks the rule.' } as LText,
  trackAlt: { en: '{{food}} on its journey, at stage {{n}}: {{stage}}.' } as LText,
  source: { en: 'Energetics as the food guide gives them. Some after-effects come from modern tables rather than the classical texts.' } as LText,
};

export const PRABHAVA_PAIR = {
  title: { en: 'Prabhava: alike in every way, yet different' } as LText,
  plants: [
    { id: 'chitraka', name: { en: 'Chitraka' } as LText, sa: { deva: 'चित्रक', iast: 'citraka' } as Sanskrit, action: { en: 'Does not purge' } as LText },
    { id: 'danti', name: { en: 'Danti' } as LText, sa: { deva: 'दन्ती', iast: 'dantī' } as Sanskrit, action: { en: 'Purges' } as LText },
  ],
  rows: { taste: { en: 'Taste' } as LText, potency: { en: 'Potency' } as LText, after: { en: 'After-effect' } as LText, action: { en: 'Action' } as LText },
  values: { taste: { en: 'Pungent' } as LText, potency: { en: 'Heating' } as LText, after: { en: 'Pungent' } as LText },
  text: { en: 'Charaka’s example: the two plants match in taste, potency and after-effect, yet only danti purges. He calls the difference prabhava, a special action the rules cannot predict (Charaka Samhita, Sutrasthana ch. 26).' } as LText,
  safety: { en: 'Both are strong medicinal plants, for a qualified practitioner to give, not for home use.' } as LText,
  show: { en: 'Compare two plants' } as LText,
  hide: { en: 'Hide the comparison' } as LText,
};

// ── 8.5 The thali ─────────────────────────────────────────────────────
export type ThaliBowl = { name: LText; tastes: Taste[] };

export const THALI_DIAGRAM = {
  centre: { name: { en: 'Rice and chapati' }, tastes: ['sweet'] } as ThaliBowl,
  bowls: [
    { name: { en: 'Dal' }, tastes: ['sweet', 'astringent'] },
    { name: { en: 'Green vegetable' }, tastes: ['bitter', 'astringent'] },
    { name: { en: 'Kadhi or raita' }, tastes: ['sour'] },
    { name: { en: 'Chutney' }, tastes: ['pungent', 'sour'] },
    { name: { en: 'Pickle and salt' }, tastes: ['salty', 'sour', 'pungent'] },
    { name: { en: 'A small sweet' }, tastes: ['sweet'] },
  ] as ThaliBowl[],
  drink: { name: { en: 'Buttermilk' }, tastes: ['sour', 'astringent'] } as ThaliBowl,
  ring: { en: 'All six tastes' } as LText,
  katori: { en: 'Each small bowl is a katori.' } as LText,
};

export const THALI_TITLE: LText = { en: 'Thali builder' };

export const THALI_SLOT_NAMES: Record<ThaliSlot, LText> = {
  grain: { en: 'Rice or grain' }, bread: { en: 'Bread' }, dal: { en: 'Dal' }, vegetable: { en: 'Vegetable or curry' }, raita: { en: 'Raita' },
  salad: { en: 'Salad' }, chutney: { en: 'Chutney' }, pickle: { en: 'Pickle' }, sweet: { en: 'Sweet' }, drink: { en: 'Drink' },
};

/** Short names for the bowls on the plate picture. */
export const THALI_SLOT_SHORT: Record<ThaliSlot, LText> = {
  grain: { en: 'Rice' }, bread: { en: 'Bread' }, dal: { en: 'Dal' }, vegetable: { en: 'Vegetable' }, raita: { en: 'Raita' },
  salad: { en: 'Salad' }, chutney: { en: 'Chutney' }, pickle: { en: 'Pickle' }, sweet: { en: 'Sweet' }, drink: { en: 'Drink' },
};

/** Small things served on the side of the plate: foods from the database, served as they are. */
export const THALI_EXTRAS: { id: string; name: LText }[] = [
  { id: 'lime', name: { en: 'A wedge of lime' } },
  { id: 'rock-salt', name: { en: 'A pinch of rock salt' } },
  { id: 'ghee', name: { en: 'A spoon of ghee' } },
];

export type ThaliPreset = { id: string; name: LText; text: LText; slots: Partial<Record<ThaliSlot, string>> };

/** Starting points: three thalis with all six tastes and no flagged combinations, and one with a pairing to spot. */
export const THALI_PRESETS: ThaliPreset[] = [
  {
    id: 'north', name: { en: 'North Indian' }, text: { en: 'An everyday lunch thali from northern India.' },
    slots: { grain: 'jeera-rice', bread: 'chapati', dal: 'toor-dal-tadka', vegetable: 'palak-paneer', raita: 'cucumber-raita', salad: 'kachumber', chutney: 'mint-chutney', pickle: 'mango-pickle', sweet: 'date-laddu' },
  },
  {
    id: 'gujarati', name: { en: 'Gujarati' }, text: { en: 'Sweet, sour and gentle, with kadhi, thepla and buttermilk.' },
    slots: { grain: 'steamed-rice', bread: 'methi-thepla', dal: 'kadhi', vegetable: 'bhindi-sabzi', salad: 'kachumber', chutney: 'mint-chutney', pickle: 'mango-pickle', sweet: 'sooji-halwa', drink: 'spiced-buttermilk' },
  },
  {
    id: 'south', name: { en: 'South Indian' }, text: { en: 'Rice with sambar, a coconut vegetable and ginger-lime pickle.' },
    slots: { grain: 'steamed-rice', dal: 'sambar', vegetable: 'beans-poriyal', raita: 'cucumber-raita', chutney: 'mint-chutney', pickle: 'ginger-lime-pickle', sweet: 'coconut-laddu', drink: 'spiced-buttermilk' },
  },
  {
    id: 'clash', name: { en: 'Spot the clash' }, text: { en: 'Fish curry followed by rice kheer, a combination many households love. See which traditional rules it meets.' },
    slots: { grain: 'steamed-rice', dal: 'masoor-dal', vegetable: 'fish-curry', sweet: 'kheer' },
  },
];

export const THALI_TEXT = {
  start: { en: 'Start from' } as LText,
  clear: { en: 'Clear the thali' } as LText,
  how: { en: 'Tap a bowl, then choose a dish for it. With a mouse you can also drag a dish onto the thali.' } as LText,
  choosing: { en: 'Dishes for: {{slot}}' } as LText,
  emptySlot: { en: '{{slot}}: empty' } as LText,
  filledSlot: { en: '{{slot}}: {{dish}}' } as LText,
  take: { en: 'Take it off the thali' } as LText,
  done: { en: 'Done' } as LText,
  extras: { en: 'On the side' } as LText,
  onlyDiet: { en: 'Only dishes that suit my diet ({{diet}})' } as LText,
  notDiet: { en: 'Not suited to your diet: {{dishes}}' } as LText,
  tastes: { en: 'The six tastes' } as LText,
  allSix: { en: 'All six tastes are on the thali.' } as LText,
  missing: { en: 'Missing: {{tastes}}' } as LText,
  emptyThali: { en: 'Your thali is empty. Start from a preset, or tap a bowl.' } as LText,
  heat: { en: 'Heating and cooling' } as LText,
  heatCount: { en: '{{hot}} heating, {{cool}} cooling' } as LText,
  leansHot: { en: 'Leans heating' } as LText,
  leansCool: { en: 'Leans cooling' } as LText,
  balanced: { en: 'Balanced' } as LText,
  doshas: { en: 'Effect on each dosha' } as LText,
  yours: { en: 'yours' } as LText,
  calms: { en: 'calms' } as LText,
  raises: { en: 'raises' } as LText,
  neutral: { en: 'neutral' } as LText,
  meterLabel: { en: '{{dosha}}: {{state}} ({{n}})' } as LText,
  pairings: { en: 'Combinations' } as LText,
  noPairings: { en: 'Nothing on this thali that the tradition keeps apart.' } as LText,
  meal: { en: 'Meal' } as LText,
  lunch: { en: 'Lunch' } as LText,
  dinner: { en: 'Dinner' } as LText,
  avoided: { en: 'Traditionally avoided' } as LText,
  goEasy: { en: 'Go easy' } as LText,
  between: { en: '{{a}} with {{b}}' } as LText,
  instead: { en: 'Instead:' } as LText,
  research: { en: 'Research has not shown harm from any of these combinations: they are traditional advice, not warnings.' } as LText,
  plateAlt: { en: 'A thali with {{items}}.' } as LText,
  plateAltEmpty: { en: 'An empty thali with a place for each dish.' } as LText,
  model: { en: 'Each dish counts once, whatever its size, so read the meters as a guide to the plate’s leanings, not a score.' } as LText,
};
