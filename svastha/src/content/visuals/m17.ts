/**
 * Text and data for Module 17's interactives and diagrams: herbs, spices and the kitchen pharmacy. The herbs themselves
 * live in content/herbs; this file holds what is shown around them: the five steps from plant to effect, a made-up
 * product label with its red flags, the spice box layout, the card and builder labels, and the cheat-sheet block. Plain
 * text throughout (checked in app-text.test.ts); Sanskrit only in iast and deva fields.
 */
import type { LText } from '../schema';
import type { HerbId } from '../herbs/types';

// ── 17.1 From plant to effect ─────────────────────────────────────────
export type StageId = 'rasa' | 'guna' | 'virya' | 'vipaka' | 'prabhava';
export const PLANT_STAGES: { id: StageId; name: LText; iast: string; deva: string; when: LText; text: LText }[] = [
  { id: 'rasa', name: { en: 'Taste' }, iast: 'rasa', deva: 'रस', when: { en: 'On the tongue' }, text: { en: 'The first clue: each taste is made of two elements and moves the doshas its own way.' } },
  { id: 'guna', name: { en: 'Qualities' }, iast: 'guṇa', deva: 'गुण', when: { en: 'In how it feels' }, text: { en: 'Heavy or light, oily or dry, sharp or dull: the twenty qualities.' } },
  { id: 'virya', name: { en: 'Potency' }, iast: 'vīrya', deva: 'वीर्य', when: { en: 'As warmth or coolness' }, text: { en: 'Heating or cooling: the strength it acts with.' } },
  { id: 'vipaka', name: { en: 'Post-digestive effect' }, iast: 'vipāka', deva: 'विपाक', when: { en: 'After digestion' }, text: { en: 'Sweet, sour or pungent: the lasting effect on the tissues and the bowels.' } },
  { id: 'prabhava', name: { en: 'Special action' }, iast: 'prabhāva', deva: 'प्रभाव', when: { en: 'Beyond the rules' }, text: { en: 'An action the other four do not explain.' } },
];
/** Two worked examples for the diagram, read across the five steps. */
export const PLANT_EXAMPLES: { herb: HerbId; steps: Record<StageId, LText> }[] = [
  {
    herb: 'dry-ginger',
    steps: {
      rasa: { en: 'Pungent' }, guna: { en: 'Light, oily' }, virya: { en: 'Heating' }, vipaka: { en: 'Sweet' },
      prabhava: { en: 'None needed: the four explain it' },
    },
  },
  {
    herb: 'arjuna',
    steps: {
      rasa: { en: 'Astringent' }, guna: { en: 'Light, dry' }, virya: { en: 'Cooling' }, vipaka: { en: 'Pungent' },
      prabhava: { en: 'Good for the heart' },
    },
  },
];
export const PLANT_TEXT = {
  title: { en: 'From plant to effect' } as LText,
  example: { en: 'Read across' } as LText,
  note: { en: 'Taste is the first clue, not the last word: when a herb acts against its taste, the other steps explain it. Amla is sour, yet cooling.' } as LText,
};

// ── 17.1 Read the Label ───────────────────────────────────────────────
export type LabelPart = { id: string; text: LText; flag: boolean; why: LText };
export const LABEL_TITLE: LText = { en: 'Read the Label' };
/** A made-up product. Six of its nine parts are red flags. */
export const LABEL_PRODUCT = {
  name: { en: 'Golden Prana Supreme' } as LText,
  sub: { en: 'Ancient royal formula · 60 capsules' } as LText,
};
export const LABEL_PARTS: LabelPart[] = [
  {
    id: 'claim', flag: true,
    text: { en: 'Reverses diabetes and arthritis in 30 days!' },
    why: { en: 'No supplement can promise to reverse a disease. A claim like this is not allowed on supplements in many countries, and it is a sign to walk away, above all if it tempts anyone to stop a prescribed medicine.' },
  },
  {
    id: 'natural', flag: true,
    text: { en: '100% natural · No side effects' },
    why: { en: 'Natural does not mean safe. Herbs that act on the body can have side effects and can interact with medicines.' },
  },
  {
    id: 'latin', flag: false,
    text: { en: 'Contains: ashwagandha root (Withania somnifera), 300 mg' },
    why: { en: 'The plant’s Latin name, the part used and the amount are what a label should give.' },
  },
  {
    id: 'blend', flag: true,
    text: { en: 'Plus a proprietary blend, 200 mg: shilajit, swarna bhasma, rasa sindoor' },
    why: { en: 'Swarna bhasma is processed gold, and rasa sindoor is made from mercury and sulphur. A “proprietary blend” also hides how much of each is in the capsule.' },
  },
  {
    id: 'dose', flag: true,
    text: { en: 'Directions: take as needed' },
    why: { en: 'There is no dose. A label should say how much to take, how often, and for how long.' },
  },
  {
    id: 'tested', flag: true,
    text: { en: '✓ Lab tested' },
    why: { en: 'Tested for what, and by whom? Look for a named independent laboratory, or a certificate you can check, that includes heavy metals.' },
  },
  {
    id: 'storage', flag: false,
    text: { en: 'Store below 25 °C, away from sunlight. Keep out of reach of children.' },
    why: { en: 'Storage advice and a warning to keep it from children are good signs.' },
  },
  {
    id: 'warning', flag: false,
    text: { en: 'Not for use in pregnancy. Ask your doctor before use if you take any medicine.' },
    why: { en: 'A clear warning about who should not take it is what a careful maker includes.' },
  },
  {
    id: 'maker', flag: true,
    text: { en: 'Made with love in the Himalayas' },
    why: { en: 'There is no company name, address, batch number or expiry date: no one to contact if something goes wrong, and no way to trace a recall.' },
  },
];
export const LABEL_TEXT = {
  madeUp: { en: 'A made-up product, for practice only.' } as LText,
  found: { en: 'Red flags found: {{n}} of {{total}}' } as LText,
  allFound: { en: 'You found all six red flags.' } as LText,
  flag: { en: 'Red flag' } as LText,
  fine: { en: 'Fine' } as LText,
  reveal: { en: 'Show every red flag' } as LText,
  reset: { en: 'Start again' } as LText,
  checklist: { en: 'What a trustworthy label shows' } as LText,
};
export const LABEL_CHECKLIST: LText[] = [
  { en: 'The maker’s name and address, a batch number and an expiry date' },
  { en: 'Every ingredient by its Latin name, with the part used and the amount' },
  { en: 'A clear dose: how much, how often and for how long' },
  { en: 'A named independent laboratory, or a test certificate you can check, including heavy metals' },
  { en: 'Who should not take it, and the medicines it may affect' },
  { en: 'No claim that it treats, reverses or prevents a disease' },
];

// ── Shared labels for herb and spice cards ────────────────────────────
export const CARD_TEXT = {
  tastes: { en: 'Tastes' } as LText,
  potency: { en: 'Potency' } as LText,
  afterEffect: { en: 'After digestion' } as LText,
  qualities: { en: 'Qualities' } as LText,
  effects: { en: 'Effect on each dosha' } as LText,
  actions: { en: 'Traditional actions' } as LText,
  uses: { en: 'Traditional uses' } as LText,
  kitchen: { en: 'In the kitchen' } as LText,
  research: { en: 'Research' } as LText,
  evidence: { en: 'Evidence: {{level}}' } as LText,
  notRated: {
    spice: { en: 'Its medicinal research is not reviewed here: the course treats it as a food and spice.' },
    herb: { en: 'The course has not reviewed trials of it. Its cautions come from safety sources.' },
  } as Record<'spice' | 'herb', LText>,
  noTrials: { en: 'The course found no good human trials of it.' } as LText,
  cautions: { en: 'Cautions' } as LText,
  medicines: { en: 'Medicines' } as LText,
  levels: {
    documented: { en: 'Documented' }, theoretical: { en: 'Possible' }, 'none-known': { en: 'None known' },
  } as Record<'documented' | 'theoretical' | 'none-known', LText>,
  pregnancy: { en: 'Pregnancy' } as LText,
  pregnancyText: {
    avoid: { en: 'Avoid it.' },
    'culinary-amounts-only': { en: 'Kitchen amounts only; nothing stronger without your doctor or midwife.' },
    'ask-your-doctor': { en: 'Ask your doctor or midwife first.' },
  } as Record<'avoid' | 'culinary-amounts-only' | 'ask-your-doctor', LText>,
  identity: { en: 'Which plant?' } as LText,
  photo: { en: 'Photo for identification' } as LText,
  photoNote: { en: 'A licensed photo will go here: {{alt}}' } as LText,
  latinOld: { en: 'Also labelled {{names}}' } as LText,
  part: { en: 'Part used: {{parts}}' } as LText,
  parts: {
    leaf: { en: 'leaf' }, root: { en: 'root' }, rhizome: { en: 'rhizome' }, seed: { en: 'seed' }, fruit: { en: 'fruit' },
    flower: { en: 'flower bud' }, bark: { en: 'bark' }, stem: { en: 'stem' }, resin: { en: 'resin' }, 'whole-plant': { en: 'whole plant' },
  } as Record<string, LText>,
  sources: { en: 'Sources' } as LText,
  source: { en: 'Energetics follow the dravyaguna texts as modern authors give them; lists of tastes and qualities vary between authors. They are general guides, not prescriptions.' } as LText,
};

// ── 17.2 The spice box ────────────────────────────────────────────────
export const RACK_TITLE: LText = { en: 'Clickable Spice Rack' };
/** The round tin: turmeric in the middle, six around it, clockwise from the top. Then the shelf, left to right. */
export const DABBA: HerbId[] = ['turmeric', 'cumin', 'coriander', 'fennel', 'fenugreek', 'ajwain', 'black-pepper'];
export const SHELF: HerbId[] = ['dry-ginger', 'cardamom', 'long-pepper', 'cinnamon', 'clove', 'hing'];
/** The colour of each spice in the tin and on the shelf, and of the three fruits in the ratio diagram. */
export const HERB_COLOURS: Partial<Record<HerbId, string>> = {
  turmeric: '#e2a31f', cumin: '#8a6a43', coriander: '#c9a96e', fennel: '#a7b36b', fenugreek: '#c98f2c', ajwain: '#9b8a6a',
  'black-pepper': '#3b332c', 'dry-ginger': '#d9c39a', cardamom: '#8fa35a', 'long-pepper': '#5b5148', cinnamon: '#a0522d',
  clove: '#5a3a26', hing: '#e7c76a', haritaki: '#c4a046', bibhitaki: '#8b7d6b', amalaki: '#9fb86a',
};
export const RACK_TEXT = {
  tin: { en: 'In the tin' } as LText,
  shelf: { en: 'On the shelf' } as LText,
  figure: { en: 'A round spice tin with seven bowls, turmeric in the middle, and a shelf of six jars.' } as LText,
  pick: { en: 'Tap a bowl, a jar or a name to open its card.' } as LText,
  add: { en: 'Add to my kitchen pharmacy' } as LText,
  remove: { en: 'Remove from my pharmacy' } as LText,
  added: { en: 'In your kitchen pharmacy' } as LText,
  mine: { en: 'My kitchen pharmacy ({{n}})' } as LText,
  empty: { en: 'Nothing yet: add the spices you keep at home.' } as LText,
  saved: { en: 'Saved on this device. It appears on this module’s cheat sheet.' } as LText,
  close: { en: 'Close' } as LText,
  tadka: { en: 'Tempering: whole spices sizzled briefly in hot ghee or oil release their flavour and, the tradition holds, their action, before the dish goes in.' } as LText,
};

// ── 17.2 Spice energetics chart ───────────────────────────────────────
export const SPICE_CHART = {
  title: { en: 'Thirteen spices, from heating to cooling' } as LText,
  bands: { hot: { en: 'Strongly heating' }, warm: { en: 'Heating' }, cool: { en: 'Cooling' } } as Record<'hot' | 'warm' | 'cool', LText>,
  differ: { en: 'Authors differ on cumin and cardamom: some call them warming.' } as LText,
  key: { en: 'Under each name: its effect on Vata, Pitta and Kapha, from −2 (calms strongly) to +2 (raises strongly).' } as LText,
};

// ── 17.3–17.4 Herb flip cards ─────────────────────────────────────────
export type CardSet = 'calmers' | 'cleansers' | 'all';
export const HERB_SETS: Record<CardSet, HerbId[]> = {
  calmers: ['ashwagandha', 'shatavari', 'brahmi', 'tulsi', 'guduchi', 'amalaki', 'yashtimadhu'],
  cleansers: ['haritaki', 'bibhitaki', 'neem', 'manjishtha', 'arjuna', 'turmeric', 'dry-ginger'],
  all: [
    'ashwagandha', 'shatavari', 'brahmi', 'tulsi', 'guduchi', 'amalaki', 'yashtimadhu', 'haritaki', 'bibhitaki', 'neem', 'manjishtha',
    'arjuna', 'turmeric', 'dry-ginger', 'cumin', 'coriander', 'fennel', 'cardamom', 'black-pepper', 'long-pepper', 'cinnamon', 'clove',
    'fenugreek', 'ajwain', 'hing',
  ],
};
export const CARDS_TITLE: Record<CardSet, LText> = {
  calmers: { en: 'Herb Flip Cards: rejuvenators and calmers' },
  cleansers: { en: 'Herb Flip Cards: cleansers and supporters' },
  all: { en: 'Herb Flip Cards' },
};
export type EvidenceFilter = 'any' | 'studied' | 'none';
export const CARDS_TEXT = {
  calms: { en: 'Calms' } as LText,
  anyDosha: { en: 'Any' } as LText,
  calmsDosha: { en: 'Calms {{dosha}}' } as LText,
  evidence: { en: 'Research' } as LText,
  evidenceFilter: { any: { en: 'Any' }, studied: { en: 'Some trials' }, none: { en: 'No good trials' } } as Record<EvidenceFilter, LText>,
  count: { en: '{{n}} of {{total}} cards' } as LText,
  none: { en: 'No card matches. Try another filter.' } as LText,
  turn: { en: 'Turn over' } as LText,
  turnBack: { en: 'Turn back' } as LText,
  front: { en: 'Front of the card for {{name}}' } as LText,
  back: { en: 'Back of the card for {{name}}' } as LText,
  compare: { en: 'Compare two' } as LText,
  compareTitle: { en: 'Side by side' } as LText,
  first: { en: 'First herb' } as LText,
  second: { en: 'Second herb' } as LText,
  mainCaution: { en: 'Main caution' } as LText,
  forYou: { en: 'Calms your dosha' } as LText,
  key: { en: 'On each card, the effect on each dosha at ordinary amounts: from −2 (calms strongly) to +2 (raises strongly).' } as LText,
};

// ── 17.4 The three fruits ─────────────────────────────────────────────
export const TRIPHALA_DIAGRAM = {
  title: { en: 'Triphala: three fruits in equal parts' } as LText,
  roles: {
    haritaki: { en: 'Mainly astringent, heating, gently laxative; said to favour Vata' },
    bibhitaki: { en: 'Astringent, heating, drying; said to favour Kapha' },
    amalaki: { en: 'Mainly sour, cooling; said to favour Pitta' },
  } as Partial<Record<HerbId, LText>>,
  whole: { en: 'Together: one part of each, balanced for all three doshas.' } as LText,
  note: { en: 'Which fruit favours which dosha is modern teaching.' } as LText,
};

// ── 17.5 Formula Builder ──────────────────────────────────────────────
export const BUILDER_TITLE: LText = { en: 'Formula Builder' };
export const BUILDER_TEXT = {
  choose: { en: 'Formula' } as LText,
  parts: { en: 'Parts' } as LText,
  partsOf: { en: '{{name}}: {{n}} parts' } as LText,
  more: { en: 'More of {{name}}' } as LText,
  less: { en: 'Less of {{name}}' } as LText,
  reset: { en: 'Back to the classic ratio' } as LText,
  classic: { en: 'The classic ratio' } as LText,
  changed: { en: 'Your own ratio' } as LText,
  ratio: { en: 'Ratio: {{ratio}}' } as LText,
  fixed: { en: 'Too many ingredients, in amounts that vary from maker to maker, to rebuild here. Its traditional effect:' } as LText,
  vehicle: { en: 'Taken with' } as LText,
  result: { en: 'The blend, as a teaching model' } as LText,
  tastes: { en: 'Tastes in the blend' } as LText,
  potency: { en: 'Potency' } as LText,
  potencyScale: {
    '-2': { en: 'Strongly cooling' }, '-1': { en: 'Cooling' }, '0': { en: 'Balanced' }, '1': { en: 'Heating' }, '2': { en: 'Strongly heating' },
  } as Record<string, LText>,
  effects: { en: 'Effect on each dosha' } as LText,
  modelNote: { en: 'A teaching model, not a prescription: each ingredient counts by its parts, and the vehicle nudges each dosha half a step its own way.' } as LText,
  traditional: { en: 'Traditional view of the classic recipe: {{effects}}' } as LText,
  recipe: { en: 'Recipe card' } as LText,
  method: { en: 'Method' } as LText,
  variations: { en: 'For each dosha' } as LText,
  yours: { en: 'yours' } as LText,
  uses: { en: 'Uses' } as LText,
  evidence: { en: 'Evidence' } as LText,
  cautions: { en: 'Cautions' } as LText,
  origin: {
    classical: { en: 'Classical recipe' }, household: { en: 'Household tradition' }, modern: { en: 'Modern favourite' },
  } as Record<'classical' | 'household' | 'modern', LText>,
  meaning: { en: 'The name means: {{meaning}}' } as LText,
};

// ── 17.5 Formula ratios diagram ───────────────────────────────────────
export const RATIO_DIAGRAM = {
  title: { en: 'What goes into each formula' } as LText,
  plus: { en: 'plus about 50 herbs and spices' } as LText,
  base: { en: 'amla base' } as LText,
};

// ── Cheat sheet ───────────────────────────────────────────────────────
export const SHEET_TEXT = {
  heading: { en: 'My kitchen pharmacy' } as LText,
  saved: { en: 'The spices and herbs you keep' } as LText,
  none: { en: 'Add the spices you keep in the Spice Rack (Lesson 17.2) to see them here, with their main caution.' } as LText,
  calming: { en: 'Spices that calm {{dosha}}' } as LText,
  everyone: { en: 'Take the dosha assessment to see the spices that calm your dosha.' } as LText,
  foot: { en: 'Svastha · My kitchen pharmacy, from the Module 17 cheat sheet · Educational, not medical advice.' } as LText,
};
