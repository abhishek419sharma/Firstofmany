/**
 * Text and data for Module 18's interactives and diagrams: cleansing and rejuvenation. The practices to sort into the
 * two paths, the steps of a course of panchakarma and its five therapies, the kitchari recipes for each dosha and diet,
 * and the rejuvenating habits of the rasayana wheel. Plain text throughout (checked in app-text.test.ts); Sanskrit only
 * in iast and deva fields.
 */
import type { Dosha, LText, SourceTag } from '../schema';

// ── 18.1 Which path? ──────────────────────────────────────────────────
export const WHICH_TITLE: LText = { en: 'Which path?' };
export type PathId = 'home' | 'clinic';
export const WHICH_ITEMS: { id: string; text: LText; path: PathId; why: LText }[] = [
  { id: 'warm-meals', path: 'home', text: { en: 'Warm, freshly cooked meals at regular times' }, why: { en: 'Food is the first pacifying medicine: regular, warm meals steady the digestive fire (Module 10).' } },
  { id: 'ginger', path: 'home', text: { en: 'A slice of fresh ginger with a pinch of salt before lunch' }, why: { en: 'An appetiser, one of the seven pacifying measures (Lesson 5.4).' } },
  { id: 'vamana', path: 'clinic', text: { en: 'Drinking salt water or a herbal brew to make yourself vomit' }, why: { en: 'That is therapeutic vomiting, a purifying therapy. Without preparation and a doctor it can injure the gullet, let vomit into the lungs or upset the body’s salts.' } },
  { id: 'hunger', path: 'home', text: { en: 'Waiting for real hunger before the next meal' }, why: { en: 'Bearing hunger, within reason, is one of the seven pacifying measures. It is not a fast.' } },
  { id: 'ghee-week', path: 'clinic', text: { en: 'Drinking a rising amount of ghee every morning for a week' }, why: { en: 'That is oleation, the preparation for purging. A doctor sets the dose, watches your digestion and follows it with the purge and the after-care.' } },
  { id: 'sun', path: 'home', text: { en: 'Ten minutes in the morning sun and fresh air' }, why: { en: 'Sun and wind are two of the seven pacifying measures, and morning light helps set your body clock.' } },
  { id: 'enema-kit', path: 'clinic', text: { en: 'A home enema kit with herbal oil' }, why: { en: 'Medicated enemas are the main purifying therapy for Vata, given by trained staff after preparation. At home they can injure the bowel or upset the body’s salts.' } },
  { id: 'abhyanga', path: 'home', text: { en: 'Self-massage with warm oil before a bath' }, why: { en: 'Daily oiling is routine care (Lesson 11.2). Oil massage is also part of the preparation for purification, but on its own it purifies nothing.' } },
  { id: 'senna', path: 'clinic', text: { en: 'A senna “detox tea” every night for two weeks' }, why: { en: 'Senna is a strong laxative: this is purging without a doctor. Used for weeks, laxative teas can cause cramps, diarrhoea and low potassium.' } },
  { id: 'nasal-oil', path: 'home', text: { en: 'Two drops of plain sesame oil in each nostril in the morning' }, why: { en: 'Part of the daily routine (Lesson 11.2), with its cautions. The strong medicated nasal therapy of panchakarma is a different thing.' } },
  { id: 'leeches', path: 'clinic', text: { en: 'Leech therapy for a skin complaint' }, why: { en: 'Bloodletting is a purifying procedure: Sushruta counts it among the five actions. Only in a clinic, with sterile care.' } },
  { id: 'triphala', path: 'home', text: { en: 'Half a teaspoon of triphala in warm water at bedtime' }, why: { en: 'A gentle herb in a kitchen amount (Lesson 17.4), with its cautions. It is not a purge.' } },
];
export const WHICH_TEXT = {
  home: { en: 'Safe at home' } as LText,
  clinic: { en: 'Only with a doctor' } as LText,
  homeLong: { en: 'Pacifying: safe at home for most healthy adults' } as LText,
  clinicLong: { en: 'Purifying: only with a qualified doctor' } as LText,
  question: { en: 'Where does it belong?' } as LText,
  right: { en: 'Right' } as LText,
  wrong: { en: 'Not quite' } as LText,
  belongs: { en: 'It belongs to: {{path}}.' } as LText,
  start: { en: '{{total}} practices to sort' } as LText,
  tally: { en: '{{right}} right of {{done}} sorted, {{left}} to go' } as LText,
  done: { en: 'All {{total}} sorted: {{right}} right first time.' } as LText,
  someShown: { en: '{{right}} of {{mine}} right first time; {{shown}} shown with the answer.' } as LText,
  allShown: { en: 'Every answer is shown. Start again to sort them yourself.' } as LText,
  reveal: { en: 'Show every answer' } as LText,
  reset: { en: 'Start again' } as LText,
  rule: { en: 'The rule of thumb: anything that forces a dosha out of the body, by vomiting, purging, enemas, strong nasal medicines or bloodletting, or that prepares for it with days of drinking ghee, is purifying, and belongs with a qualified doctor.' } as LText,
};

/** 18.1 diagram: the two kinds of treatment, and the two kinds of lightening. */
export const TWO_PATHS = {
  title: { en: 'Two kinds of treatment, two kinds of lightening' } as LText,
  treatment: { en: 'Treatment' } as LText,
  nourishing: { name: { en: 'Nourishing' } as LText, iast: 'bṛṃhaṇa', deva: 'बृंहण', text: { en: 'builds the body up' } as LText },
  lightening: { name: { en: 'Lightening' } as LText, iast: 'laṅghana', deva: 'लङ्घन', text: { en: 'makes the body lighter' } as LText },
  purifying: { name: { en: 'Purifying' } as LText, iast: 'śodhana', deva: 'शोधन', text: { en: 'expels the excess dosha' } as LText },
  pacifying: { name: { en: 'Pacifying' } as LText, iast: 'śamana', deva: 'शमन', text: { en: 'calms it where it is' } as LText },
  five: [
    { en: 'Therapeutic vomiting' }, { en: 'Purging' }, { en: 'Medicated enemas' }, { en: 'Nasal therapy' }, { en: 'Bloodletting' },
  ] as LText[],
  seven: [
    { en: 'Digestives' }, { en: 'Appetisers' }, { en: 'Bearing hunger' }, { en: 'Bearing thirst' }, { en: 'Exercise' }, { en: 'Sun' }, { en: 'Fresh air' },
  ] as LText[],
  plus: { en: 'with food, routine and herbs' } as LText,
  clinic: { en: 'In a clinic, with a doctor' } as LText,
  home: { en: 'At home' } as LText,
};

// ── 18.2 Panchakarma process flow ─────────────────────────────────────
export const FLOW_TITLE: LText = { en: 'Panchakarma process flow' };
export type PhaseId = 'pre' | 'main' | 'post';
export const PHASES: { id: PhaseId; name: LText; iast: string; deva: string }[] = [
  { id: 'pre', name: { en: 'Preparation' }, iast: 'pūrvakarma', deva: 'पूर्वकर्म' },
  { id: 'main', name: { en: 'The main therapy' }, iast: 'pradhānakarma', deva: 'प्रधानकर्म' },
  { id: 'post', name: { en: 'After-care' }, iast: 'paścātkarma', deva: 'पश्चात्कर्म' },
];
export type FlowStepId = 'exam' | 'kindle' | 'oleation' | 'sweating' | 'main' | 'diet' | 'rasayana';
export const FLOW_STEPS: { id: FlowStepId; phase: PhaseId; name: LText; purpose: LText; duration: LText; cautions: LText[] }[] = [
  {
    id: 'exam', phase: 'pre', name: { en: 'Examination' },
    purpose: { en: 'The doctor takes your history, examines you and decides whether you are fit for purification at all, and which therapy suits you.' },
    duration: { en: 'A consultation, often with tests, before anything starts' },
    cautions: [{ en: 'Tell the doctor about every illness, medicine and supplement, and whether you might be pregnant.' }, { en: 'Being told it is not for you is good care, not a refusal.' }],
  },
  {
    id: 'kindle', phase: 'pre', name: { en: 'Kindling digestion' },
    purpose: { en: 'Digestive and appetising herbs and light food clear ama and strengthen the fire, so that it can handle the ghee that follows.' },
    duration: { en: 'A few days, until digestion is clear' },
    cautions: [{ en: 'Light, warm food only, eaten when hungry.' }],
  },
  {
    id: 'oleation', phase: 'pre', name: { en: 'Oleation' },
    purpose: { en: 'Medicated ghee taken by mouth each morning, in rising amounts, with daily oil massage. In the tradition, oil loosens the doshas.' },
    duration: { en: 'Three to seven days, until the signs of proper oleation appear' },
    cautions: [{ en: 'The doctor sets each day’s dose and watches your digestion.' }, { en: 'Heavy on digestion: never on your own.' }],
  },
  {
    id: 'sweating', phase: 'pre', name: { en: 'Sweating' },
    purpose: { en: 'Herbal steam or warm compresses after the massage. In the tradition, heat draws the loosened doshas to the gut.' },
    duration: { en: 'Daily with the massage, often for two or three days before the main therapy' },
    cautions: [{ en: 'The head and heart are kept cool.' }, { en: 'Not for everyone: the doctor decides, for example in pregnancy or with heart disease.' }],
  },
  {
    id: 'main', phase: 'main', name: { en: 'The main therapy' },
    purpose: { en: 'Usually one or two of the five actions, chosen for your dosha, your strength and the season. Choose each one below to see what it involves.' },
    duration: { en: 'Depends on the therapy' },
    cautions: [],
  },
  {
    id: 'diet', phase: 'post', name: { en: 'The graduated diet' },
    purpose: { en: 'Thin rice gruel, then thick gruel, then lentil soup or a light broth, then ordinary meals: from liquid to solid and from light to heavy, to rebuild the fire.' },
    duration: { en: 'Three to seven days, depending on how strong the purification was' },
    cautions: [{ en: 'The fire is weak: heavy, cold or rich food can upset it.' }, { en: 'Rest, warmth and quiet: no hard exercise or long journeys.' }],
  },
  {
    id: 'rasayana', phase: 'post', name: { en: 'Rejuvenation' },
    purpose: { en: 'Rejuvenating food, herbs and habits, once the fire is strong again (Lesson 18.4).' },
    duration: { en: 'Weeks to months; the everyday habits for life' },
    cautions: [{ en: 'Rejuvenating herbs only with a qualified practitioner, and with the cautions of Module 17.' }],
  },
];
export type TherapyId = 'vamana' | 'virechana' | 'basti' | 'nasya' | 'raktamokshana';
export const THERAPIES: { id: TherapyId; name: LText; iast: string; deva: string; for: LText; what: LText; duration: LText; cautions: LText[] }[] = [
  {
    id: 'vamana', name: { en: 'Therapeutic vomiting' }, iast: 'vamana', deva: 'वमन', for: { en: 'Kapha' },
    what: { en: 'Herbal drinks given early in the morning bring on vomiting, under close watch, to clear Kapha from the chest and stomach.' },
    duration: { en: 'One morning, after the preparation' },
    cautions: [{ en: 'Not for the weak, young children, the very old or in pregnancy.' }, { en: 'Not with heart disease or bleeding from the upper body.' }],
  },
  {
    id: 'virechana', name: { en: 'Purging' }, iast: 'virecana', deva: 'विरेचन', for: { en: 'Pitta' },
    what: { en: 'A herbal purgative given in the morning brings on a series of bowel movements, to clear Pitta from the gut.' },
    duration: { en: 'One day, after two or three days of rest with massage and steam' },
    cautions: [{ en: 'Too strong a purge brings dehydration and low salts: the doctor watches.' }, { en: 'Not in pregnancy, with diarrhoea or when weak.' }],
  },
  {
    id: 'basti', name: { en: 'Medicated enemas' }, iast: 'basti', deva: 'बस्ति', for: { en: 'Vata' },
    what: { en: 'Enemas of herbal decoction and of oil, alternated, to clear Vata from the colon, its main seat.' },
    duration: { en: 'A course: classical schedules have 8, about 16 or 30 enemas' },
    cautions: [{ en: 'Given only by trained staff, after preparation.' }, { en: 'Not for everyone: the doctor decides, for example with a bowel disease.' }],
  },
  {
    id: 'nasya', name: { en: 'Nasal therapy' }, iast: 'nasya', deva: 'नस्य', for: { en: 'The head and neck' },
    what: { en: 'Medicated oils or herbal preparations given through the nose, after a massage of the face and gentle steam.' },
    duration: { en: 'A course over several days' },
    cautions: [{ en: 'Far stronger than the two drops of plain oil of the daily routine.' }, { en: 'Not straight after a meal or a bath, in pregnancy, or with a fresh cold or fever.' }],
  },
  {
    id: 'raktamokshana', name: { en: 'Bloodletting' }, iast: 'raktamokṣaṇa', deva: 'रक्तमोक्षण', for: { en: 'The blood and skin' },
    what: { en: 'A little blood removed with medicinal leeches or a sterile needle. Sushruta counts it among the five actions.' },
    duration: { en: 'One session, sometimes repeated' },
    cautions: [{ en: 'Not with anaemia, a bleeding disorder or blood thinners, or in pregnancy.' }, { en: 'Only in a clinic, with sterile care.' }],
  },
];
export const FLOW_TEXT = {
  banner: { en: 'An educational overview, not a guide: panchakarma only under a qualified doctor’s supervision.' } as LText,
  step: { en: 'Step {{n}} of {{total}}' } as LText,
  purpose: { en: 'Purpose' } as LText,
  duration: { en: 'Typically' } as LText,
  cautions: { en: 'Cautions' } as LText,
  chiefly: { en: 'Chiefly for' } as LText,
  choose: { en: 'The five actions' } as LText,
  back: { en: 'Back' } as LText,
  next: { en: 'Next' } as LText,
  steps: { en: 'Steps of a course' } as LText,
};

/** 18.2 diagram: the three phases. */
export const PHASES_DIAGRAM = {
  title: { en: 'A course of panchakarma' } as LText,
  pre: [{ en: 'Examination' }, { en: 'Kindling digestion' }, { en: 'Oleation, 3 to 7 days' }, { en: 'Sweating' }] as LText[],
  main: [{ en: 'Vomiting: Kapha' }, { en: 'Purging: Pitta' }, { en: 'Enemas: Vata' }, { en: 'Nasal: head and neck' }, { en: 'Bloodletting: blood' }] as LText[],
  mainNote: { en: 'one or two of the five' } as LText,
  post: [{ en: 'Thin gruel' }, { en: 'Thick gruel' }, { en: 'Lentil soup' }, { en: 'Ordinary meals' }] as LText[],
  postNote: { en: '3 to 7 days, with rest' } as LText,
  then: { en: 'then rejuvenation' } as LText,
  rasayana: { iast: 'rasāyana' },
};

// ── 18.3 Kitchari builder ─────────────────────────────────────────────
export const KITCHARI_TITLE: LText = { en: 'Kitchari builder' };
export type KitchariDiet = 'ghee' | 'vegan' | 'jain';
export const KITCHARI_DIETS: { id: KitchariDiet; name: LText; note: LText }[] = [
  { id: 'ghee', name: { en: 'With ghee' }, note: { en: 'The classic pot.' } },
  { id: 'vegan', name: { en: 'Vegan' }, note: { en: 'Oil in place of ghee.' } },
  { id: 'jain', name: { en: 'Jain' }, note: { en: 'No roots: dry ginger in place of fresh, and no carrot. Cauliflower gives way to bottle gourd, as many Jain kitchens skip it; follow your own family’s custom.' } },
];
/** An ingredient. `jain` is what a Jain pot uses in its place (fresh ginger, cauliflower), or false to leave it out (carrot). */
export type KitchariItem = { text: LText; jain?: LText | false };
export const KITCHARI_RECIPES: Record<Dosha, { base: LText[]; ghee: LText; oil: LText; spices: KitchariItem[]; veg: KitchariItem[]; finish: LText; drink: LText; tip: LText }> = {
  vata: {
    base: [{ en: 'Half a cup of split yellow mung dal' }, { en: 'Half a cup of white basmati rice' }, { en: 'Five cups of water, for a soupy pot' }, { en: 'Half a teaspoon of salt' }],
    ghee: { en: 'A tablespoon of ghee, and a teaspoon more on top' },
    oil: { en: 'A tablespoon of sesame oil' },
    spices: [
      { text: { en: 'Half a teaspoon of cumin seeds' } },
      { text: { en: 'A pinch of hing' } },
      { text: { en: 'Half a teaspoon of turmeric' } },
      { text: { en: 'A teaspoon of grated fresh ginger' }, jain: { en: 'A quarter of a teaspoon of dry ginger powder' } },
      { text: { en: 'A pinch of black pepper' } },
    ],
    veg: [{ text: { en: 'Half a cup of carrot, diced' }, jain: false }, { text: { en: 'Half a cup of pumpkin, diced' } }, { text: { en: 'Half a cup of bottle gourd, diced' } }],
    finish: { en: 'A squeeze of lime and a few fresh coriander leaves' },
    drink: { en: 'Warm water, or CCF tea' },
    tip: { en: 'Keep it soupy and well oiled, stay warm, and stop at one day if you feel cold, light-headed or anxious.' },
  },
  pitta: {
    base: [{ en: 'Half a cup of split yellow mung dal' }, { en: 'Half a cup of white basmati rice' }, { en: 'Four cups of water' }, { en: 'Half a teaspoon of salt' }],
    ghee: { en: 'Two teaspoons of ghee' },
    oil: { en: 'Two teaspoons of coconut oil' },
    spices: [
      { text: { en: 'Half a teaspoon of cumin seeds' } },
      { text: { en: 'Half a teaspoon of fennel seeds' } },
      { text: { en: 'A teaspoon of ground coriander' } },
      { text: { en: 'Half a teaspoon of turmeric' } },
      { text: { en: 'Half a teaspoon of grated fresh ginger' }, jain: { en: 'A pinch of dry ginger powder' } },
    ],
    veg: [{ text: { en: 'Half a cup of bottle gourd, diced' } }, { text: { en: 'Half a cup of courgette, diced' } }, { text: { en: 'Half a cup of green beans, chopped' } }],
    finish: { en: 'Plenty of fresh coriander leaves and a squeeze of lime' },
    drink: { en: 'CCF tea, warm or at room temperature' },
    tip: { en: 'Eat on time, because a hungry Pitta gets irritable, and leave out chilli and hing.' },
  },
  kapha: {
    base: [{ en: 'Half a cup of split yellow mung dal' }, { en: 'A quarter of a cup of white basmati rice' }, { en: 'Four cups of water' }, { en: 'A quarter of a teaspoon of salt' }],
    ghee: { en: 'A teaspoon of ghee' },
    oil: { en: 'A teaspoon of sunflower oil' },
    spices: [
      { text: { en: 'Half a teaspoon of cumin seeds' } },
      { text: { en: 'A pinch of hing' } },
      { text: { en: 'Half a teaspoon of turmeric' } },
      { text: { en: 'Two teaspoons of grated fresh ginger' }, jain: { en: 'Half a teaspoon of dry ginger powder' } },
      { text: { en: 'A quarter of a teaspoon of black pepper' } },
    ],
    veg: [{ text: { en: 'Half a cup of green beans, chopped' } }, { text: { en: 'Half a cup of cauliflower, in small florets' }, jain: { en: 'Half a cup of bottle gourd, diced' } }, { text: { en: 'A handful of spinach, chopped' } }, { text: { en: 'Half a cup of carrot, diced' }, jain: false }],
    finish: { en: 'A squeeze of lime' },
    drink: { en: 'Hot water with a pinch of dry ginger' },
    tip: { en: 'A reset suits you well: add a brisk walk, and keep supper small and early.' },
  },
};
export const KITCHARI_METHOD: LText[] = [
  { en: 'Rinse the dal and rice until the water runs clear. Soak them for half an hour if you have time.' },
  { en: 'Warm the fat in a heavy pan. Add the whole seeds; when they sizzle, add the hing if your recipe has it, then the ground spices and the ginger.' },
  { en: 'Stir in the dal and rice, then the water and salt. Bring to the boil and skim off the foam.' },
  { en: 'Cover and simmer for 30 to 40 minutes, adding the vegetables halfway, until it is soft, like a thick porridge.' },
  { en: 'Finish, and eat it warm. Keep the rest covered, and warm it through before each meal.' },
];
export const KITCHARI_DAY: { when: LText; what: LText }[] = [
  { when: { en: 'On waking' }, what: { en: 'A cup of warm water' } },
  { when: { en: 'Breakfast' }, what: { en: 'A small bowl of kitchari, or a stewed apple' } },
  { when: { en: 'Mid-morning' }, what: { en: '{{drink}}' } },
  { when: { en: 'Lunch' }, what: { en: 'A full bowl of kitchari: your main meal' } },
  { when: { en: 'Afternoon' }, what: { en: '{{drink}}, and a gentle walk' } },
  { when: { en: 'Supper, before 7' }, what: { en: 'A smaller bowl of kitchari' } },
  { when: { en: 'Evening' }, what: { en: 'Screens off early, and in bed by about ten' } },
];
export const KITCHARI_TEXT = {
  dosha: { en: 'Your dosha' } as LText,
  diet: { en: 'How you eat' } as LText,
  days: { en: 'How many days' } as LText,
  dayCount: { en: '{{n}} day' } as LText,
  dayCountPlural: { en: '{{n}} days' } as LText,
  yours: { en: 'yours' } as LText,
  ingredients: { en: 'Ingredients for one day' } as LText,
  base: { en: 'The pot' } as LText,
  fat: { en: 'Fat' } as LText,
  spices: { en: 'Spices' } as LText,
  veg: { en: 'Vegetables' } as LText,
  finish: { en: 'To finish' } as LText,
  method: { en: 'Method' } as LText,
  plan: { en: 'Your day' } as LText,
  more: { en: 'Make a fresh pot each morning. On the second and third days, vary the vegetables.' } as LText,
  after: { en: 'The morning after: a simple breakfast, then ease back into your usual meals over the day.' } as LText,
  skip: { en: 'Ask your doctor first if you are pregnant or breastfeeding, take medicine for diabetes, are underweight or have had an eating disorder. Stop and eat normally if you feel faint or unwell.' } as LText,
  card: { en: 'Kitchari for {{dosha}}' } as LText,
  planMany: { en: 'Each of your {{n}} days' } as LText,
  sheet: { en: 'The Module 18 cheat sheet carries the recipe for your own dosha, ready to print.' } as LText,
};

/** 18.3 diagram: the kitchari bowl and its ingredients. */
export const BOWL_DIAGRAM = {
  title: { en: 'What goes into kitchari' } as LText,
  base: { en: 'The base' } as LText,
  dal: { en: 'Split yellow mung dal' } as LText,
  rice: { en: 'White basmati rice' } as LText,
  ratio: { en: 'Equal parts, or more dal for Kapha' } as LText,
  water: { en: 'About four times as much water' } as LText,
  fat: { en: 'Ghee' } as LText,
  fatHead: { en: 'The fat' } as LText,
  spices: { en: 'Sizzled first' } as LText,
  spiceNames: [{ en: 'Cumin seeds' }, { en: 'Hing' }, { en: 'Turmeric' }, { en: 'Ginger' }] as LText[],
  veg: { en: 'Seasonal vegetables' } as LText,
  finish: { en: 'Lime and coriander leaves' } as LText,
  salt: { en: 'A little salt' } as LText,
  fatNote: { en: 'or oil, for a vegan pot' } as LText,
  vegHead: { en: 'Then' } as LText,
  note: { en: 'Pulse and grain together: a fuller protein than either alone.' } as LText,
};

// ── 18.4 Rasayana wheel ───────────────────────────────────────────────
export const WHEEL_TITLE: LText = { en: 'Rasayana wheel' };
export type SpokeId = 'food' | 'herbs' | 'sleep' | 'movement' | 'people' | 'conduct';
export const SPOKES: { id: SpokeId; name: LText; colour: string }[] = [
  { id: 'food', name: { en: 'Food' }, colour: 'var(--turmeric)' },
  { id: 'herbs', name: { en: 'Herbs' }, colour: 'var(--neem)' },
  { id: 'sleep', name: { en: 'Sleep' }, colour: 'var(--indigo)' },
  { id: 'movement', name: { en: 'Movement' }, colour: 'var(--kumkum)' },
  { id: 'people', name: { en: 'People' }, colour: 'var(--sandal-strong)' },
  { id: 'conduct', name: { en: 'Conduct' }, colour: 'var(--ink-muted)' },
];
export const RASAYANA_HABITS: { id: string; spoke: SpokeId; label: LText; why: LText; tags: SourceTag[] }[] = [
  { id: 'rasayana-sleep', spoke: 'sleep', label: { en: 'In bed by about ten, for seven hours or more' }, why: { en: 'Sleep is one of the three pillars of life, and both short and long sleep go with a higher risk of early death.' }, tags: ['classical', 'research'] },
  { id: 'rasayana-milk-ghee', spoke: 'food', label: { en: 'Milk or ghee with a meal' }, why: { en: 'Charaka counts the daily use of milk and ghee among the best things for rejuvenation. Kapha needs only a little.' }, tags: ['classical'] },
  { id: 'rasayana-almonds', spoke: 'food', label: { en: 'A few soaked almonds or dates' }, why: { en: 'A modern favourite: sweet, nourishing and easy to digest when soaked overnight.' }, tags: ['modern'] },
  { id: 'rasayana-amla', spoke: 'herbs', label: { en: 'Amla, or a spoon of chyawanprash' }, why: { en: 'Charaka places amalaki among the herbs that hold back ageing. Fresh, dried, as juice or as a pickle.' }, tags: ['classical'] },
  { id: 'rasayana-walk', spoke: 'movement', label: { en: 'A walk or yoga, at half your strength' }, why: { en: 'Exercise to half your strength is the classical measure, and regular activity is among the best-supported habits for a long life.' }, tags: ['classical', 'research'] },
  { id: 'rasayana-people', spoke: 'people', label: { en: 'Time with someone you love' }, why: { en: 'Across 148 studies, stronger social ties went with about 50% greater odds of survival.' }, tags: ['research'] },
  { id: 'rasayana-kindness', spoke: 'conduct', label: { en: 'A kind word, a true word, no anger' }, why: { en: 'Charaka counts truthfulness, kindness and freedom from anger as rejuvenation in their own right.' }, tags: ['classical'] },
  { id: 'rasayana-quiet', spoke: 'conduct', label: { en: 'Ten minutes of quiet or meditation' }, why: { en: 'A calm mind protects ojas, which worry drains.' }, tags: ['classical', 'modern'] },
];
export const WHEEL_TEXT = {
  week: { en: 'This week, {{from}} to {{to}}' } as LText,
  intro: { en: 'Tick each day you keep a habit. A ticked habit joins your habit list, so you can also tick it on the Today page.' } as LText,
  meter: { en: 'Ojas meter: {{level}}' } as LText,
  ticks: { en: '{{n}} ticks this week' } as LText,
  tick: { en: 'One tick this week' } as LText,
  key: { en: 'The six spokes' } as LText,
  empty: { en: 'Nothing ticked yet this week: the jar fills as you tick.' } as LText,
  future: { en: 'Days still to come can be ticked when they arrive.' } as LText,
  inList: { en: 'In your habits' } as LText,
  remove: { en: 'Remove from my habits' } as LText,
  why: { en: 'Why it rejuvenates' } as LText,
  dayOf: { en: '{{habit}}, {{day}}' } as LText,
  note: { en: 'A teaching picture, not a measurement: nobody can measure ojas. It is the same jar as the Ojas Meter in Lesson 6.4, filled here by the habits you keep this week.' } as LText,
};

/** The personal block of the Module 18 cheat sheet. */
export const SHEET_TEXT = {
  heading: { en: 'My reset and rejuvenation' } as LText,
  kitchari: { en: 'Your kitchari for {{dosha}} · {{diet}}' } as LText,
  drink: { en: 'Through the day' } as LText,
  noDosha: { en: 'Take the dosha assessment to see the kitchari for your dosha here.' } as LText,
  take: { en: 'Take the assessment' } as LText,
  habits: { en: 'Your rejuvenation habits this week' } as LText,
  days: { en: '{{n}} of 7 days' } as LText,
  noHabits: { en: 'Tick a habit in the Rasayana Wheel (Lesson 18.4) to see it here.' } as LText,
  foot: { en: 'Svastha · My reset and rejuvenation, from the Module 18 cheat sheet · Educational, not medical advice.' } as LText,
};

/** 18.4 diagram: the rasayana wheel. */
export const SPOKES_DIAGRAM = {
  title: { en: 'The rasayana wheel' } as LText,
  hub: { en: 'Ojas' } as LText,
  examples: {
    food: { en: 'Milk and ghee, amla, dates, soaked almonds' },
    herbs: { en: 'Amalaki, chyawanprash, with care' },
    sleep: { en: 'Early to bed, seven to nine hours' },
    movement: { en: 'Walking or yoga at half your strength' },
    people: { en: 'Time with those you love' },
    conduct: { en: 'Truthfulness, calm, kindness, moderation' },
  } as Record<SpokeId, LText>,
  rim: { en: 'It turns by daily habits, not one-off treatments' } as LText,
};
