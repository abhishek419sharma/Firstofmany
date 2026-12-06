/**
 * Text for Module 2's interactives and diagrams: the five elements, the twenty qualities and the master rule.
 * Plain text throughout (checked in app-text.test.ts); Sanskrit only in `sa` fields, which render with a language tag.
 */
import type { Dosha, LText, Sanskrit } from '../schema';

// ── The five elements (2.1, 2.4) ──────────────────────────────────────
export type ElementId = 'space' | 'air' | 'fire' | 'water' | 'earth';
export type ElementInfo = { id: ElementId; name: LText; sa: Sanskrit; does: LText; sense: LText; organ: LText; body: LText };

export const ELEMENTS: ElementInfo[] = [
  {
    id: 'space', name: { en: 'Space' }, sa: { deva: 'आकाश', iast: 'ākāśa' },
    does: { en: 'Makes room' }, sense: { en: 'Sound' }, organ: { en: 'Ears' },
    body: { en: 'The hollows: mouth, stomach, the inside of every vessel' },
  },
  {
    id: 'air', name: { en: 'Air' }, sa: { deva: 'वायु', iast: 'vāyu' },
    does: { en: 'Moves' }, sense: { en: 'Touch' }, organ: { en: 'Skin' },
    body: { en: 'Breath, heartbeat, every movement' },
  },
  {
    id: 'fire', name: { en: 'Fire' }, sa: { deva: 'तेजस्', iast: 'tejas' },
    does: { en: 'Heats and transforms' }, sense: { en: 'Sight' }, organ: { en: 'Eyes' },
    body: { en: 'Digestion, body heat, vision' },
  },
  {
    id: 'water', name: { en: 'Water' }, sa: { deva: 'जल', iast: 'jala' },
    does: { en: 'Flows and binds' }, sense: { en: 'Taste' }, organ: { en: 'Tongue' },
    body: { en: 'Saliva, blood, plasma' },
  },
  {
    id: 'earth', name: { en: 'Earth' }, sa: { deva: 'पृथ्वी', iast: 'pṛthvī' },
    does: { en: 'Gives solidity' }, sense: { en: 'Smell' }, organ: { en: 'Nose' },
    body: { en: 'Bones, teeth, nails, muscle' },
  },
];
export const ELEMENT_BY_ID = Object.fromEntries(ELEMENTS.map((e) => [e.id, e])) as Record<ElementId, ElementInfo>;

// ── 2.1 Elements in a Cup of Chai ─────────────────────────────────────
export type ChaiStep = { id: 'pan' | 'water' | 'flame' | 'leaves' | 'steam'; step: LText; element: ElementId; text: LText };

export const CHAI_TITLE: LText = { en: 'Elements in a cup of chai' };
export const CHAI_STEPS: ChaiStep[] = [
  {
    id: 'pan', step: { en: 'The empty pan and cup' }, element: 'space',
    text: { en: 'Before anything can happen, there must be room. The empty pan and the empty cup are space: they hold what is to come.' },
  },
  {
    id: 'water', step: { en: 'Pouring in water and milk' }, element: 'water',
    text: { en: 'Water and milk flow, bind the ingredients together and carry their flavour to your tongue.' },
  },
  {
    id: 'flame', step: { en: 'Lighting the flame' }, element: 'fire',
    text: { en: 'The flame heats and transforms: raw leaves and cold water become tea. Fire is also the light by which you see the colour change.' },
  },
  {
    id: 'leaves', step: { en: 'Adding tea leaves, ginger and cardamom' }, element: 'earth',
    text: { en: 'The solid ingredients give the chai its body, and their fragrance fills the kitchen. Earth is the element of solidity and of smell.' },
  },
  {
    id: 'steam', step: { en: 'Steam rising, bubbles rolling' }, element: 'air',
    text: { en: 'Steam curls upwards and the boiling bubbles stir the pan. Wherever something moves, that is air at work.' },
  },
];
export const CHAI_TEXT = {
  start: { en: 'Tap a step to see which element is at work in it.' } as LText,
  matchTitle: { en: 'Now match each element to its sense' } as LText,
  allRight: { en: 'All five right. Space and sound, air and touch, fire and sight, water and taste, earth and smell.' } as LText,
  steps: { en: 'Steps in making chai' } as LText,
  explored: { en: '{{n}} of {{total}} steps explored' } as LText,
  choose: { en: 'Choose a sense' } as LText,
  right: { en: 'Right' } as LText,
  notYet: { en: 'Not this one' } as LText,
};

// ── 2.2 The twenty qualities ──────────────────────────────────────────
export type GunaId =
  | 'guru' | 'laghu' | 'manda' | 'tikshna' | 'shita' | 'ushna' | 'snigdha' | 'ruksha' | 'shlakshna' | 'khara'
  | 'sandra' | 'drava' | 'mridu' | 'kathina' | 'sthira' | 'chala' | 'sukshma' | 'sthula' | 'vishada' | 'picchila';
export type Quality = { id: GunaId; name: LText; sa: Sanskrit; example: LText };
export type GunaPair = { left: Quality; right: Quality };

/** The ten pairs, in the order of Ashtanga Hridayam, Sutrasthana ch. 1: the first of each pair is the one the verse names. */
export const GUNA_PAIRS: GunaPair[] = [
  {
    left: { id: 'guru', name: { en: 'Heavy' }, sa: { deva: 'गुरु', iast: 'guru' }, example: { en: 'cheese, a big meal' } },
    right: { id: 'laghu', name: { en: 'Light' }, sa: { deva: 'लघु', iast: 'laghu' }, example: { en: 'puffed rice, popcorn' } },
  },
  {
    left: { id: 'manda', name: { en: 'Slow' }, sa: { deva: 'मन्द', iast: 'manda' }, example: { en: 'a sleepy afternoon' } },
    right: { id: 'tikshna', name: { en: 'Sharp' }, sa: { deva: 'तीक्ष्ण', iast: 'tīkṣṇa' }, example: { en: 'garlic, a sharp knife' } },
  },
  {
    left: { id: 'shita', name: { en: 'Cold' }, sa: { deva: 'शीत', iast: 'śīta' }, example: { en: 'ice, a winter dawn' } },
    right: { id: 'ushna', name: { en: 'Hot' }, sa: { deva: 'उष्ण', iast: 'uṣṇa' }, example: { en: 'ginger, the midday sun' } },
  },
  {
    left: { id: 'snigdha', name: { en: 'Oily' }, sa: { deva: 'स्निग्ध', iast: 'snigdha' }, example: { en: 'ghee, sesame oil' } },
    right: { id: 'ruksha', name: { en: 'Dry' }, sa: { deva: 'रूक्ष', iast: 'rūkṣa' }, example: { en: 'crackers, a desert wind' } },
  },
  {
    left: { id: 'shlakshna', name: { en: 'Smooth' }, sa: { deva: 'श्लक्ष्ण', iast: 'ślakṣṇa' }, example: { en: 'butter, silk' } },
    right: { id: 'khara', name: { en: 'Rough' }, sa: { deva: 'खर', iast: 'khara' }, example: { en: 'raw carrot, sandpaper' } },
  },
  {
    left: { id: 'sandra', name: { en: 'Dense' }, sa: { deva: 'सान्द्र', iast: 'sāndra' }, example: { en: 'fudge, thick yoghurt' } },
    right: { id: 'drava', name: { en: 'Liquid' }, sa: { deva: 'द्रव', iast: 'drava' }, example: { en: 'soup, juice' } },
  },
  {
    left: { id: 'mridu', name: { en: 'Soft' }, sa: { deva: 'मृदु', iast: 'mṛdu' }, example: { en: 'ripe banana, a pillow' } },
    right: { id: 'kathina', name: { en: 'Hard' }, sa: { deva: 'कठिन', iast: 'kaṭhina' }, example: { en: 'almonds, bone' } },
  },
  {
    left: { id: 'sthira', name: { en: 'Stable' }, sa: { deva: 'स्थिर', iast: 'sthira' }, example: { en: 'a mountain, a fixed routine' } },
    right: { id: 'chala', name: { en: 'Mobile' }, sa: { deva: 'चल', iast: 'cala' }, example: { en: 'wind, a long journey' } },
  },
  {
    left: { id: 'sukshma', name: { en: 'Subtle' }, sa: { deva: 'सूक्ष्म', iast: 'sūkṣma' }, example: { en: 'a fragrance, a thought' } },
    right: { id: 'sthula', name: { en: 'Gross' }, sa: { deva: 'स्थूल', iast: 'sthūla' }, example: { en: 'a lump of dough, a stone' } },
  },
  {
    left: { id: 'vishada', name: { en: 'Clear' }, sa: { deva: 'विशद', iast: 'viśada' }, example: { en: 'clean water, a crisp apple' } },
    right: { id: 'picchila', name: { en: 'Sticky' }, sa: { deva: 'पिच्छिल', iast: 'picchila' }, example: { en: 'okra, glue' } },
  },
];
export const QUALITY_BY_ID = Object.fromEntries(GUNA_PAIRS.flatMap((p) => [[p.left.id, p.left], [p.right.id, p.right]])) as Record<GunaId, Quality>;
/** The opposite of each quality. */
export const OPPOSITE = Object.fromEntries(GUNA_PAIRS.flatMap((p) => [[p.left.id, p.right.id], [p.right.id, p.left.id]])) as Record<GunaId, GunaId>;

// ── 2.2 Guna Sliders ──────────────────────────────────────────────────
export type GunaMatch = { id: string; kind: 'food' | 'weather' | 'feeling'; name: LText; qualities: GunaId[] };

export const GUNA_SLIDERS_TITLE: LText = { en: 'Guna sliders' };
export const GUNA_KINDS: Record<GunaMatch['kind'], LText> = { food: { en: 'Food' }, weather: { en: 'Weather' }, feeling: { en: 'Feeling' } };
export const GUNA_MATCHES: GunaMatch[] = [
  { id: 'ice-cream', kind: 'food', name: { en: 'Ice cream' }, qualities: ['guru', 'shita', 'snigdha', 'shlakshna', 'sandra', 'mridu', 'manda'] },
  { id: 'ginger-tea', kind: 'food', name: { en: 'Hot ginger tea' }, qualities: ['ushna', 'tikshna', 'laghu', 'drava', 'sukshma'] },
  { id: 'puffed-rice', kind: 'food', name: { en: 'Puffed rice' }, qualities: ['laghu', 'ruksha', 'khara', 'vishada'] },
  { id: 'ghee', kind: 'food', name: { en: 'Ghee' }, qualities: ['guru', 'snigdha', 'shlakshna', 'mridu'] },
  { id: 'salad', kind: 'food', name: { en: 'A raw salad' }, qualities: ['shita', 'laghu', 'ruksha', 'khara'] },
  { id: 'okra', kind: 'food', name: { en: 'Cooked okra' }, qualities: ['picchila', 'shlakshna', 'mridu'] },
  { id: 'pickle', kind: 'food', name: { en: 'Chilli pickle' }, qualities: ['ushna', 'tikshna', 'snigdha'] },
  { id: 'almonds', kind: 'food', name: { en: 'Roasted almonds' }, qualities: ['kathina', 'guru', 'snigdha', 'sthula'] },
  { id: 'soup', kind: 'food', name: { en: 'A bowl of clear soup' }, qualities: ['drava', 'ushna', 'laghu', 'vishada'] },
  { id: 'windy-day', kind: 'weather', name: { en: 'A cold, windy day' }, qualities: ['shita', 'ruksha', 'laghu', 'khara', 'chala', 'vishada'] },
  { id: 'humid-heat', kind: 'weather', name: { en: 'A hot, sticky afternoon' }, qualities: ['ushna', 'guru', 'picchila', 'drava'] },
  { id: 'misty-morning', kind: 'weather', name: { en: 'A cold, misty morning' }, qualities: ['shita', 'guru', 'manda', 'drava'] },
  { id: 'desert-noon', kind: 'weather', name: { en: 'A dry desert noon' }, qualities: ['ushna', 'ruksha', 'tikshna', 'laghu', 'vishada'] },
  { id: 'still-snow', kind: 'weather', name: { en: 'A still, snowy night' }, qualities: ['shita', 'sthira', 'manda', 'mridu'] },
  { id: 'worry', kind: 'feeling', name: { en: 'Worry and restlessness' }, qualities: ['chala', 'laghu', 'khara', 'ruksha'] },
  { id: 'anger', kind: 'feeling', name: { en: 'Anger' }, qualities: ['ushna', 'tikshna', 'chala'] },
  { id: 'calm', kind: 'feeling', name: { en: 'Calm contentment' }, qualities: ['sthira', 'shlakshna', 'mridu', 'manda'] },
  { id: 'sluggish', kind: 'feeling', name: { en: 'Sluggishness' }, qualities: ['guru', 'manda', 'sandra', 'sthira', 'picchila'] },
  { id: 'focus', kind: 'feeling', name: { en: 'Sharp focus' }, qualities: ['tikshna', 'vishada', 'sukshma', 'laghu'] },
];
export const GUNA_SLIDERS_TEXT = {
  neither: { en: 'Neither' } as LText,
  preset: { en: 'Try heavy, cold, oily and smooth' } as LText,
  reset: { en: 'Reset' } as LText,
  start: { en: 'Move a few sliders towards one side. The closest food, weather and feeling appear here.' } as LText,
  none: { en: 'Nothing matches that combination closely. Try changing one or two sliders.' } as LText,
  shares: { en: 'Shares' } as LText,
  pair: { en: '{{left}} or {{right}}' } as LText,
  closest: { en: 'Closest matches' } as LText,
};
/** The example the outline promises: heavy + cold + oily + smooth finds ice cream. */
export const GUNA_PRESET: GunaId[] = ['guru', 'shita', 'snigdha', 'shlakshna'];

// ── 2.3 Rebalance It ──────────────────────────────────────────────────
export type Remedy = { id: string; label: LText; qualities: GunaId[]; why: LText };
export type Scenario = { id: string; title: LText; qualities: GunaId[]; remedies: Remedy[] };

export const REBALANCE_TITLE: LText = { en: 'Rebalance it' };
export const SCENARIOS: Scenario[] = [
  {
    id: 'windy-evening', title: { en: 'A cold, dry, windy evening' },
    qualities: ['shita', 'ruksha', 'laghu', 'khara', 'chala'],
    remedies: [
      { id: 'soup', label: { en: 'Hot soup with a spoon of ghee' }, qualities: ['ushna', 'snigdha', 'guru'], why: { en: 'Hot, oily and heavy: the exact opposites of cold, dry and light.' } },
      { id: 'iced', label: { en: 'A glass of iced water' }, qualities: ['shita'], why: { en: 'Cold adds to cold.' } },
      { id: 'oil', label: { en: 'A warm oil massage before a bath' }, qualities: ['ushna', 'snigdha', 'shlakshna'], why: { en: 'Warm, oily and smooth answer cold, dry and rough.' } },
      { id: 'crackers', label: { en: 'A packet of crackers' }, qualities: ['ruksha', 'laghu', 'khara'], why: { en: 'Dry, light and rough: more of what the wind is already bringing.' } },
      { id: 'blanket', label: { en: 'An early night under a heavy blanket' }, qualities: ['sthira', 'guru', 'ushna'], why: { en: 'Stable, heavy and warm settle what is mobile, light and cold.' } },
      { id: 'walk', label: { en: 'A long walk in the wind' }, qualities: ['chala', 'shita', 'ruksha'], why: { en: 'More movement, cold and dryness, on an evening already full of them.' } },
    ],
  },
  {
    id: 'spicy-lunch', title: { en: 'A hot afternoon and a spicy, fried lunch' },
    qualities: ['ushna', 'tikshna', 'snigdha'],
    remedies: [
      { id: 'pickle', label: { en: 'Extra chilli pickle' }, qualities: ['ushna', 'tikshna', 'snigdha'], why: { en: 'Hot, sharp and oily: exactly what the afternoon already has.' } },
      { id: 'shade', label: { en: 'A quiet rest in the shade' }, qualities: ['shita', 'manda', 'sthira'], why: { en: 'Cool and slow: the opposites of hot and sharp.' } },
      { id: 'coffee', label: { en: 'A hot coffee in the sun' }, qualities: ['ushna', 'tikshna'], why: { en: 'Hot and sharp, in the heat of the day.' } },
      { id: 'cucumber', label: { en: 'Cucumber slices' }, qualities: ['shita'], why: { en: 'Cool and watery: it soothes the heat.' } },
      { id: 'steamed', label: { en: 'Steamed vegetables for supper' }, qualities: ['ruksha', 'manda'], why: { en: 'Mild and not oily: the opposites of sharp and oily.' } },
      { id: 'noon-run', label: { en: 'A run at noon' }, qualities: ['ushna', 'tikshna', 'chala'], why: { en: 'Heat and effort under the midday sun stoke the fire further.' } },
    ],
  },
  {
    id: 'damp-morning', title: { en: 'A grey, damp morning after a heavy dinner' },
    qualities: ['guru', 'shita', 'manda', 'picchila'],
    remedies: [
      { id: 'ginger', label: { en: 'Hot ginger tea' }, qualities: ['ushna', 'tikshna', 'laghu'], why: { en: 'Hot, sharp and light: the opposites of cold, slow and heavy.' } },
      { id: 'snooze', label: { en: 'Back to bed for another hour' }, qualities: ['guru', 'manda', 'sthira'], why: { en: 'Heavy and slow: more of the same.' } },
      { id: 'walk', label: { en: 'A brisk walk' }, qualities: ['chala', 'laghu', 'ushna'], why: { en: 'Movement makes you light and warm.' } },
      { id: 'pastry', label: { en: 'A sweet, creamy pastry' }, qualities: ['guru', 'snigdha', 'picchila'], why: { en: 'Heavy and sticky, on a heavy, sticky morning.' } },
      { id: 'light-breakfast', label: { en: 'A light breakfast, or none until you are hungry' }, qualities: ['laghu', 'vishada'], why: { en: 'Light and clear: the opposites of heavy and sticky.' } },
      { id: 'milkshake', label: { en: 'A cold milkshake' }, qualities: ['shita', 'guru', 'picchila'], why: { en: 'Cold, heavy and sticky: three more weights on the same side.' } },
    ],
  },
  {
    id: 'exam-week', title: { en: 'Exam week: late nights, skipped meals, racing thoughts' },
    qualities: ['chala', 'laghu', 'ruksha'],
    remedies: [
      { id: 'meals', label: { en: 'Warm meals at fixed times' }, qualities: ['sthira', 'guru', 'ushna'], why: { en: 'Regular, substantial meals bring stability and weight: the opposites of mobile and light.' } },
      { id: 'all-nighter', label: { en: 'Another all-nighter on coffee' }, qualities: ['chala', 'laghu', 'ruksha', 'tikshna'], why: { en: 'Staying up is light and drying, and coffee adds sharpness: the scale tips further.' } },
      { id: 'milk', label: { en: 'Warm milk at bedtime' }, qualities: ['guru', 'snigdha', 'ushna'], why: { en: 'Heavy and oily: the opposites of light and dry.' } },
      { id: 'scroll', label: { en: 'Scrolling the news at midnight' }, qualities: ['chala'], why: { en: 'A restless mind fed with more movement.' } },
      { id: 'breathe', label: { en: 'Five minutes of slow breathing' }, qualities: ['sthira', 'manda'], why: { en: 'Slow and steady: the opposite of a racing mind.' } },
      { id: 'dry-snacks', label: { en: 'Dry snacks at the desk' }, qualities: ['ruksha', 'laghu'], why: { en: 'Dry and light, like the week itself.' } },
    ],
  },
];
export const REBALANCE_TEXT = {
  scenario: { en: 'Scenario' } as LText,
  brings: { en: 'The scenario brings' } as LText,
  added: { en: 'You added' } as LText,
  choose: { en: 'Choose what to do. Pick as many as you like.' } as LText,
  level: { en: 'Level. Opposite qualities have balanced the scale.' } as LText,
  tipped: { en: 'Still tipped by {{n}}.' } as LText,
  balances: { en: 'Balances' } as LText,
  adds: { en: 'Adds weight' } as LText,
  start: { en: 'Choose a remedy to see why it helps or not.' } as LText,
  next: { en: 'Next scenario' } as LText,
  reset: { en: 'Start again' } as LText,
  remedies: { en: 'What would you do?' } as LText,
  balanced: { en: 'balanced' } as LText,
  nothingAdded: { en: 'Nothing yet.' } as LText,
};

// ── 2.4 Element Combiner ──────────────────────────────────────────────
export type Combination = { pair: [ElementId, ElementId]; dosha?: Dosha; taste?: LText; text: LText };

export const COMBINER_TITLE: LText = { en: 'Element combiner' };
export const COMBINATIONS: Combination[] = [
  { pair: ['space', 'air'], dosha: 'vata', taste: { en: 'bitter' }, text: { en: 'Air moving through space: the force of movement. Like wind across an open sky, it is light, dry, cold and never still.' } },
  { pair: ['fire', 'water'], dosha: 'pitta', taste: { en: 'salty' }, text: { en: 'Fire held in water: the force of transformation. Like the juices that digest food, it is hot and sharp, but liquid, so it works without burning out.' } },
  { pair: ['water', 'earth'], dosha: 'kapha', taste: { en: 'sweet' }, text: { en: 'Earth bound by water: the force of structure. Like clay or dough, it is heavy, soft, cool and holds together.' } },
  { pair: ['earth', 'fire'], taste: { en: 'sour' }, text: { en: 'Not one of the dosha pairs.' } },
  { pair: ['air', 'fire'], taste: { en: 'pungent' }, text: { en: 'Not one of the dosha pairs.' } },
  { pair: ['air', 'earth'], taste: { en: 'astringent' }, text: { en: 'Not one of the dosha pairs.' } },
  { pair: ['space', 'fire'], text: { en: 'Not one of the dosha pairs, and not one of the taste pairs either.' } },
  { pair: ['space', 'water'], text: { en: 'Not one of the dosha pairs, and not one of the taste pairs either.' } },
  { pair: ['space', 'earth'], text: { en: 'Not one of the dosha pairs, and not one of the taste pairs either.' } },
  { pair: ['air', 'water'], text: { en: 'Not one of the dosha pairs, and not one of the taste pairs either.' } },
];
export const COMBINER_TEXT = {
  bowl: { en: 'The mixing bowl' } as LText,
  pick: { en: 'Choose two elements to put in the bowl.' } as LText,
  pickOne: { en: 'Now choose a second element.' } as LText,
  empty: { en: 'Empty the bowl' } as LText,
  makes: { en: 'makes' } as LText,
  taste: { en: 'The same pair also makes the {{taste}} taste.' } as LText,
  pittaNote: { en: 'The classical texts call Pitta fiery; modern teachers add water because Pitta is liquid and slightly oily.' } as LText,
  found: { en: 'Doshas found' } as LText,
  allFound: { en: 'All three found. The same pairs of elements also make the six tastes: Module 8 explores them.' } as LText,
  tryAgain: { en: 'Try another pair.' } as LText,
  elements: { en: 'Elements' } as LText,
};

// ── Diagram labels ────────────────────────────────────────────────────
export const YANTRA_DIAGRAM = {
  sense: { en: 'Sense' } as LText,
  organ: { en: 'Organ' } as LText,
};

export const SEESAW = {
  like: { en: 'Like increases like' } as LText,
  likeNote: { en: 'Cold added to cold tips it further' } as LText,
  opposite: { en: 'Opposites balance' } as LText,
  oppositeNote: { en: 'Warmth on the other side brings it level' } as LText,
  cold: { en: 'Cold' } as LText,
  hot: { en: 'Hot' } as LText,
};

export const ELEMENT_DOSHA_MAP = {
  elements: { en: 'Elements' } as LText,
  doshas: { en: 'Doshas' } as LText,
  pittaNote: { en: 'Fire leads; water keeps it liquid' } as LText,
};
