/**
 * Text for Module 5's interactives and diagrams: the thirteen fires, the digestive fire simulator, ama through the
 * day and the agni toolkit. Plain text throughout (checked in app-text.test.ts); Sanskrit only in `sa` fields.
 * Classical statements stay within what the texts are known to say (see the lessons' citations); everything else
 * is marked as modern teaching.
 */
import type { LText, Sanskrit, SourceTag } from '../schema';
import type { AgniInputs, AgniRuleId, AgniState } from '@/engine/agni';
import type { DayMood, MealSize, Slot } from '@/engine/ama';

// ── 5.1 The Thirteen Fires ────────────────────────────────────────────
export type FireGroup = 'digestive' | 'elemental' | 'tissue';
/** `short` labels the fire on the picture; `name` heads its description. */
export type Fire = { id: string; group: FireGroup; sa: Sanskrit; name: LText; short: LText; does: LText; falters: LText };

export const FIRES_TITLE: LText = { en: 'The thirteen fires' };

export const FIRE_GROUPS: Record<FireGroup, { name: LText; where: LText; summary: LText }> = {
  digestive: {
    name: { en: 'The digestive fire' },
    where: { en: 'In the belly: the stomach and small intestine.' },
    summary: { en: 'Digests each meal and separates its nourishing essence from its waste.' },
  },
  elemental: {
    name: { en: 'The five elemental fires' },
    where: { en: 'In the nourishment the digestive fire releases.' },
    summary: { en: 'Each turns its own element in food into the same element in the body.' },
  },
  tissue: {
    name: { en: 'The seven tissue fires' },
    where: { en: 'One in each of the body’s seven tissues.' },
    summary: { en: 'Each builds its tissue from the nourishment that reaches it, and passes the rest on to the next.' },
  },
};

export const FIRES: Fire[] = [
  {
    id: 'jatharagni', group: 'digestive', sa: { deva: 'जाठराग्नि', iast: 'jāṭharāgni' }, name: { en: 'Digestive fire' }, short: { en: 'Digestive' },
    does: { en: 'Cooks every meal and separates nourishing essence from waste. Chief of the thirteen: the other twelve depend on it.' },
    falters: { en: 'Food is left half-cooked. What remains is called ama, the subject of Lesson 5.3.' },
  },
  {
    id: 'parthiva', group: 'elemental', sa: { deva: 'पार्थिवाग्नि', iast: 'pārthivāgni' }, name: { en: 'Fire of earth' }, short: { en: 'Earth' },
    does: { en: 'Turns the earth in food into the body’s earth: its solid, heavy, stable parts.' },
    falters: { en: 'Half-digested food reaches it, so the body’s solid parts are poorly fed.' },
  },
  {
    id: 'apya', group: 'elemental', sa: { deva: 'आप्याग्नि', iast: 'āpyāgni' }, name: { en: 'Fire of water' }, short: { en: 'Water' },
    does: { en: 'Turns the water in food into the body’s water: its fluids and moistness.' },
    falters: { en: 'Half-digested food reaches it, so the body’s fluids are poorly fed.' },
  },
  {
    id: 'taijasa', group: 'elemental', sa: { deva: 'तैजसाग्नि', iast: 'taijasāgni' }, name: { en: 'Fire of fire' }, short: { en: 'Fire' },
    does: { en: 'Turns the fire in food into the body’s fire: its warmth and colour.' },
    falters: { en: 'Half-digested food reaches it, so the body’s warmth and colour are poorly fed.' },
  },
  {
    id: 'vayavya', group: 'elemental', sa: { deva: 'वायव्याग्नि', iast: 'vāyavyāgni' }, name: { en: 'Fire of air' }, short: { en: 'Air' },
    does: { en: 'Turns the air in food into the body’s air: its movement and lightness.' },
    falters: { en: 'Half-digested food reaches it, so the body’s movement is poorly fed.' },
  },
  {
    id: 'nabhasa', group: 'elemental', sa: { deva: 'नाभसाग्नि', iast: 'nābhasāgni' }, name: { en: 'Fire of space' }, short: { en: 'Space' },
    does: { en: 'Turns the space in food into the body’s space: its hollows and channels.' },
    falters: { en: 'Half-digested food reaches it, so the body’s hollows and channels are poorly fed.' },
  },
  {
    id: 'rasa', group: 'tissue', sa: { deva: 'रसधात्वग्नि', iast: 'rasadhātvagni' }, name: { en: 'Fire of plasma' }, short: { en: 'Plasma' },
    does: { en: 'Builds plasma, the first tissue: the nourishing fluid that carries food to all the others.' },
    falters: { en: 'Poorer nourishment arrives, so plasma is poorly formed, and every tissue after it feels the lack.' },
  },
  {
    id: 'rakta', group: 'tissue', sa: { deva: 'रक्तधात्वग्नि', iast: 'raktadhātvagni' }, name: { en: 'Fire of blood' }, short: { en: 'Blood' },
    does: { en: 'Builds blood from the nourishment plasma passes on.' },
    falters: { en: 'It receives poorer plasma, so blood is poorly built.' },
  },
  {
    id: 'mamsa', group: 'tissue', sa: { deva: 'मांसधात्वग्नि', iast: 'māṃsadhātvagni' }, name: { en: 'Fire of muscle' }, short: { en: 'Muscle' },
    does: { en: 'Builds muscle, which covers and strengthens the body.' },
    falters: { en: 'Less reaches it down the line, so muscle is poorly built.' },
  },
  {
    id: 'meda', group: 'tissue', sa: { deva: 'मेदोधात्वग्नि', iast: 'medodhātvagni' }, name: { en: 'Fire of fat' }, short: { en: 'Fat' },
    does: { en: 'Builds fat, which oils and insulates the body.' },
    falters: { en: 'Less reaches it down the line, so fat is poorly built.' },
  },
  {
    id: 'asthi', group: 'tissue', sa: { deva: 'अस्थिधात्वग्नि', iast: 'asthidhātvagni' }, name: { en: 'Fire of bone' }, short: { en: 'Bone' },
    does: { en: 'Builds bone, which holds the body up.' },
    falters: { en: 'Less reaches it down the line, so bone is poorly built.' },
  },
  {
    id: 'majja', group: 'tissue', sa: { deva: 'मज्जधात्वग्नि', iast: 'majjadhātvagni' }, name: { en: 'Fire of marrow' }, short: { en: 'Marrow' },
    does: { en: 'Builds marrow, which fills the bones.' },
    falters: { en: 'Less reaches it down the line, so marrow is poorly built.' },
  },
  {
    id: 'shukra', group: 'tissue', sa: { deva: 'शुक्रधात्वग्नि', iast: 'śukradhātvagni' }, name: { en: 'Fire of reproductive tissue' }, short: { en: 'Reproductive' },
    does: { en: 'Builds reproductive tissue, the last and most refined of the seven.' },
    falters: { en: 'Last in the line, it receives the least of all.' },
  },
];

export const FIRES_TEXT = {
  choose: { en: 'Tap a fire to see what it does.' } as LText,
  falter: { en: 'Let the digestive fire falter' } as LText,
  where: { en: 'Where' } as LText,
  does: { en: 'What it does' } as LText,
  whenFalters: { en: 'When the digestive fire falters' } as LText,
  count: { en: '1 + 5 + 7 = 13' } as LText,
  falterNote: { en: 'A simplified picture of a classical idea: the other twelve fires depend on the digestive fire. When it falters, every one of them has poorer material to work on.' } as LText,
  steadyNote: { en: 'All thirteen burn steadily: the digestive fire feeds the five elemental fires, and they feed the seven tissue fires in turn.' } as LText,
  source: { en: 'Charaka Samhita, Chikitsa Sthana ch. 15' } as LText,
  list: { en: 'All thirteen fires' } as LText,
};

/** 5.1 diagram: from a meal to the seven tissues. */
export const AGNI_CASCADE = {
  meal: { en: 'A meal' } as LText,
  digestive: { en: 'Digestive fire' } as LText,
  digestiveNote: { en: 'in the belly' } as LText,
  essence: { en: 'Nourishing essence' } as LText,
  waste: { en: 'Waste' } as LText,
  elemental: { en: 'Five elemental fires' } as LText,
  elementalNote: { en: 'element by element' } as LText,
  tissue: { en: 'Seven tissue fires' } as LText,
  tissueNote: { en: 'tissue by tissue' } as LText,
  tissues: [
    { en: 'Plasma' }, { en: 'Blood' }, { en: 'Muscle' }, { en: 'Fat' }, { en: 'Bone' }, { en: 'Marrow' }, { en: 'Reproductive' },
  ] as LText[],
  total: { en: '1 + 5 + 7 = 13 fires' } as LText,
};

// ── 5.2 Digestive Fire Simulator ──────────────────────────────────────
export const AGNI_SIM_TITLE: LText = { en: 'Digestive fire simulator' };

type ChoiceInput = Exclude<keyof AgniInputs, 'ginger' | 'warmWater' | 'screens' | 'walk'>;
type HabitInput = Extract<keyof AgniInputs, 'ginger' | 'warmWater' | 'screens' | 'walk'>;

export const AGNI_INPUTS: { id: ChoiceInput; label: LText; options: { id: string; label: LText }[] }[] = [
  {
    id: 'size', label: { en: 'How much' },
    options: [
      { id: 'small', label: { en: 'A small plate' } },
      { id: 'right', label: { en: 'The right amount' } },
      { id: 'large', label: { en: 'A large plate, and seconds' } },
    ],
  },
  {
    id: 'heaviness', label: { en: 'What kind of food' },
    options: [
      { id: 'light', label: { en: 'Light: rice, dal, vegetables' } },
      { id: 'medium', label: { en: 'An everyday meal' } },
      { id: 'heavy', label: { en: 'Heavy: fried, rich or sweet' } },
    ],
  },
  {
    id: 'temperature', label: { en: 'Food and drink' },
    options: [
      { id: 'iced', label: { en: 'Iced, or straight from the fridge' } },
      { id: 'room', label: { en: 'Room temperature' } },
      { id: 'warm', label: { en: 'Warm and freshly cooked' } },
    ],
  },
  {
    id: 'timing', label: { en: 'When' },
    options: [
      { id: 'hungry', label: { en: 'Hungry, at the usual time' } },
      { id: 'undigested', label: { en: 'Before the last meal was digested' } },
      { id: 'late', label: { en: 'Late at night' } },
      { id: 'skipped', label: { en: 'After skipping the last meal' } },
    ],
  },
  {
    id: 'mood', label: { en: 'Mood at the table' },
    options: [
      { id: 'calm', label: { en: 'Calm' } },
      { id: 'anxious', label: { en: 'Anxious or afraid' } },
      { id: 'angry', label: { en: 'Angry or frustrated' } },
      { id: 'low', label: { en: 'Low and sluggish' } },
    ],
  },
];

export const AGNI_HABITS: { id: HabitInput; label: LText }[] = [
  { id: 'ginger', label: { en: 'A slice of fresh ginger before the meal' } },
  { id: 'warmWater', label: { en: 'Sips of warm water with it' } },
  { id: 'screens', label: { en: 'Eating in front of a screen' } },
  { id: 'walk', label: { en: 'A short walk afterwards' } },
];

export const AGNI_STATES: Record<AgniState, { sa: Sanskrit; name: LText; dosha?: LText; feel: LText }> = {
  sama: {
    sa: { deva: 'समाग्नि', iast: 'samāgni' }, name: { en: 'Balanced' },
    feel: { en: 'Hungry at mealtimes, satisfied afterwards and light an hour later: the meal is digested fully and on time.' },
  },
  vishama: {
    sa: { deva: 'विषमाग्नि', iast: 'viṣamāgni' }, name: { en: 'Irregular' }, dosha: { en: 'Linked with Vata' },
    feel: { en: 'Hungry one day and not the next; wind, bloating and gurgling; sometimes constipated.' },
  },
  tikshna: {
    sa: { deva: 'तीक्ष्णाग्नि', iast: 'tīkṣṇāgni' }, name: { en: 'Sharp' }, dosha: { en: 'Linked with Pitta' },
    feel: { en: 'Fierce hunger that will not wait; irritable when a meal is late; heartburn, thirst or loose stools.' },
  },
  manda: {
    sa: { deva: 'मन्दाग्नि', iast: 'mandāgni' }, name: { en: 'Slow' }, dosha: { en: 'Linked with Kapha' },
    feel: { en: 'Little appetite; heavy and sleepy after eating; a meal seems to sit for hours.' },
  },
};

export const AGNI_RULE_TEXT: Record<AgniRuleId, { label: LText; why: LText; tip?: LText; tags: SourceTag[] }> = {
  adhyashana: {
    label: { en: 'Eating on top of the last meal' },
    why: { en: 'Fresh food mixes with half-digested food: the classical texts count this among the chief causes of ama.' },
    tip: { en: 'Wait for real hunger, the sign that the last meal is digested, before eating again.' },
    tags: ['classical'],
  },
  large: {
    label: { en: 'A large amount' },
    why: { en: 'More food than the fire can manage. The texts measure the right amount by the strength of your own digestion.' },
    tip: { en: 'Stop before you feel full.' },
    tags: ['classical'],
  },
  'heavy-large': {
    label: { en: 'Heavy food, and plenty of it' },
    why: { en: 'Heavy food in a large amount is the biggest load of all.' },
    tip: { en: 'Heavy food calls for a smaller helping.' },
    tags: ['classical'],
  },
  heavy: {
    label: { en: 'Heavy food' },
    why: { en: 'Fried, rich or very sweet food takes more fire to digest.' },
    tip: { en: 'Balance a heavy dish with lighter ones, and have it at lunch rather than supper.' },
    tags: ['classical'],
  },
  iced: {
    label: { en: 'Iced food and drink' },
    why: { en: 'Cold food and drink damp the fire. The texts list cold food among the causes of ama.' },
    tip: { en: 'Swap iced drinks for warm or room-temperature ones.' },
    tags: ['classical'],
  },
  warm: {
    label: { en: 'Warm, fresh food' },
    why: { en: 'Warm, freshly cooked food is easier to digest: eating warm food is one of Charaka’s rules for a meal.' },
    tags: ['classical'],
  },
  late: {
    label: { en: 'Late at night' },
    why: { en: 'Late at night the fire burns low, and a big supper sits in the stomach through the night.' },
    tip: { en: 'Make supper the lightest meal, two to three hours before bed.' },
    tags: ['modern'],
  },
  skipped: {
    label: { en: 'A skipped meal' },
    why: { en: 'Hunger builds with nothing to work on: the fire turns sharp and unsteady, and the next meal is often too big.' },
    tip: { en: 'Eat at regular times, and do not let a meal slip.' },
    tags: ['modern'],
  },
  hungry: {
    label: { en: 'Real hunger, on time' },
    why: { en: 'Hunger at your usual time is the sign that the last meal is digested and the fire is ready.' },
    tags: ['classical'],
  },
  anxious: {
    label: { en: 'Anxiety' },
    why: { en: 'Worry and fear stir Vata. Charaka says they upset the digestion of even wholesome food in the right amount.' },
    tip: { en: 'Take a few slow breaths before you start, and eat somewhere calm.' },
    tags: ['classical'],
  },
  angry: {
    label: { en: 'Anger' },
    why: { en: 'Anger is hot and sharp: it fans the fire too hard. Charaka names it among the feelings that upset digestion.' },
    tip: { en: 'Let the anger pass before you eat; a short walk first can help.' },
    tags: ['classical'],
  },
  low: {
    label: { en: 'A low, sluggish mood' },
    why: { en: 'Charaka names grief among the feelings that upset digestion. Here a heavy, low mood slows the fire, as heaviness does.' },
    tip: { en: 'Eat with someone if you can, and keep the meal light and warm.' },
    tags: ['classical', 'modern'],
  },
  screens: {
    label: { en: 'A screen at the table' },
    why: { en: 'Charaka advises eating with your mind on the meal; a screen pulls it away.' },
    tip: { en: 'Put the screen away and notice the food.' },
    tags: ['classical'],
  },
  ginger: {
    label: { en: 'Fresh ginger first' },
    why: { en: 'Ginger is one of the appetisers Charaka lists. A slice before a meal is a habit modern teachers recommend.' },
    tags: ['classical', 'modern'],
  },
  'warm-water': {
    label: { en: 'Warm water' },
    why: { en: 'Sips of warm water with a meal are a common modern tip for a sluggish fire.' },
    tags: ['modern'],
  },
  walk: {
    label: { en: 'A walk afterwards' },
    why: { en: 'A short, easy walk after eating is a common modern tip for heaviness after meals.' },
    tags: ['modern'],
  },
};

export type AgniPreset = { id: string; label: LText; inputs: Partial<AgniInputs>; expect: AgniState };
export const AGNI_PRESETS: AgniPreset[] = [
  { id: 'calm-lunch', label: { en: 'A calm, timely lunch' }, inputs: { size: 'right', heaviness: 'medium', temperature: 'warm', timing: 'hungry', mood: 'calm', ginger: true, walk: true }, expect: 'sama' },
  { id: 'exam-night', label: { en: 'Exam night' }, inputs: { size: 'right', heaviness: 'medium', temperature: 'room', timing: 'late', mood: 'anxious', screens: true }, expect: 'vishama' },
  { id: 'missed-lunch', label: { en: 'Missed lunch, big dinner' }, inputs: { size: 'large', heaviness: 'heavy', temperature: 'room', timing: 'skipped', mood: 'angry' }, expect: 'tikshna' },
  { id: 'sunday-feast', label: { en: 'Sunday feast' }, inputs: { size: 'large', heaviness: 'heavy', temperature: 'iced', timing: 'undigested', mood: 'calm' }, expect: 'manda' },
];

export const AGNI_SIM_TEXT = {
  presets: { en: 'Try a meal' } as LText,
  reset: { en: 'Reset' } as LText,
  meal: { en: 'The meal' } as LText,
  extras: { en: 'Extras' } as LText,
  result: { en: 'The fire after this meal' } as LText,
  tie: { en: '{{a}} and {{b}}, tied' } as LText,
  tendencies: { en: 'Tendencies' } as LText,
  ama: { en: 'Ama left behind' } as LText,
  limit: { en: 'Past the line, the fire is out of balance.' } as LText,
  moved: { en: 'What moved it' } as LText,
  helps: { en: 'What would help most' } as LText,
  allGood: { en: 'Nothing to change: this meal suits a balanced fire.' } as LText,
  useMine: { en: 'Start from my constitution' } as LText,
  startMine: { en: 'Starting from your constitution ({{type}}), which tilts the fire before the meal begins.' } as LText,
  startLevel: { en: 'All three tendencies start level. Take the assessment in Lesson 4.3 to start from your own constitution.' } as LText,
  model: { en: 'A teaching model, not a test: the numbers show only the direction and rough size of each push, following the causes the classical texts give. It cannot tell you how your own digestion works.' } as LText,
};

/** 5.2 diagram: the four flames. */
export const FOUR_FLAMES = {
  meal: {
    sama: { en: 'Digests a normal meal fully, on time' },
    vishama: { en: 'Sometimes digests well, sometimes not' },
    tikshna: { en: 'Digests fast, even a large meal' },
    manda: { en: 'Digests slowly, even a small meal' },
  } as Record<AgniState, LText>,
};

// ── 5.3 Ama Through the Day ───────────────────────────────────────────
export const AMA_DAY_TITLE: LText = { en: 'Ama through the day' };

export const AMA_DAY_TEXT = {
  days: [{ en: 'Day A' }, { en: 'Day B' }] as LText[],
  steady: { en: 'A steady day' } as LText,
  rushed: { en: 'A rushed day' } as LText,
  start: { en: 'Start from' } as LText,
  slots: {
    breakfast: { en: 'Breakfast, 8 am' },
    lunch: { en: 'Lunch, 1 pm' },
    snack: { en: 'Snack, 4 pm' },
    dinner: { en: 'Supper' },
  } as Record<Slot, LText>,
  sizes: { skip: { en: 'Skip' }, light: { en: 'Light' }, regular: { en: 'Regular' }, heavy: { en: 'Heavy' } } as Record<MealSize, LText>,
  supperAt: { en: 'Supper at' } as LText,
  times: [{ en: '6 pm' }, { en: '7 pm' }, { en: '8 pm' }, { en: '9 pm' }, { en: '10 pm' }, { en: '11 pm' }] as LText[],
  mood: { en: 'Mood' } as LText,
  moods: { calm: { en: 'Calm' }, rushed: { en: 'Rushed' }, upset: { en: 'Upset' } } as Record<DayMood, LText>,
  food: { en: 'Food in the stomach' } as LText,
  ama: { en: 'Ama' } as LText,
  asleep: { en: 'Asleep' } as LText,
  axis: [{ en: '7 am' }, { en: '1 pm' }, { en: '7 pm' }, { en: '1 am' }, { en: '7 am' }] as LText[],
  morningHead: { en: 'The next morning' } as LText,
  morning: {
    clear: { en: 'Wakes clear: the stomach was empty by bedtime, and the night cleared what was left. Light, and ready for breakfast.' },
    some: { en: 'Wakes with a little ama: a slow start, and not much appetite yet.' },
    heavy: { en: 'Wakes heavy: food sat in the stomach overnight and ama built up. In Ayurvedic terms: a coated tongue, no appetite and a sluggish morning.' },
  } as Record<'clear' | 'some' | 'heavy', LText>,
  onTop: { en: 'Meals eaten before the last was digested: {{n}}' } as LText,
  fullHours: { en: 'Hours asleep on a full stomach: {{n}}' } as LText,
  chartAlt: { en: '{{day}}: food in the stomach and ama from 7 am to 7 am the next morning. {{morning}}' } as LText,
  model: { en: 'A teaching model of the classical ideas, not physiology: the fire is strongest at midday and weakest at night; eating before the last meal is digested, an overfull stomach, going to bed full and eating while upset all leave ama; and ama clears slowly once the stomach is empty.' } as LText,
};

/** 5.3 diagram: how ama forms, and the signs teachers look for. */
export const AMA_FORMS = {
  causesHead: { en: 'Causes' } as LText,
  causes: [
    { en: 'Eating before the last meal is digested' },
    { en: 'Too much food' },
    { en: 'Heavy, cold or incompatible food' },
    { en: 'Eating at the wrong times' },
    { en: 'Worry, fear, grief or anger' },
  ] as LText[],
  fire: { en: 'A weak or disturbed fire' } as LText,
  ama: { en: 'Ama' } as LText,
  amaNote: { en: 'food left half-digested: heavy and sticky' } as LText,
  signsHead: { en: 'Signs teachers look for' } as LText,
  signs: [{ en: 'A coated tongue' }, { en: 'Heaviness and tiredness' }, { en: 'A dull appetite' }, { en: 'Sluggish bowels' }] as LText[],
};

// ── 5.4 Agni Toolkit ──────────────────────────────────────────────────
export type KitId = 'irregular' | 'sharp' | 'slow' | 'balanced';
export type Kit = {
  name: LText;
  /** The kit's name on the picker. */
  short: LText;
  who: LText;
  appetiser: LText;
  spices: LText;
  drink: LText;
  timing: LText[];
  easy: LText[];
  habits: { id: string; label: LText }[];
};

export const TOOLKIT_TITLE: LText = { en: 'Agni toolkit' };

export const TOOLKIT: Record<KitId, Kit> = {
  irregular: {
    name: { en: 'Irregular fire' },
    short: { en: 'Irregular' },
    who: { en: 'Hungry one day and not the next, with wind or bloating. Linked with Vata.' },
    appetiser: { en: 'A thin slice of fresh ginger with a pinch of salt, a little before lunch.' },
    spices: { en: 'Cumin, ajwain, hing and fresh ginger, cooked into warm food.' },
    drink: { en: 'Warm water or a mild ginger tea, sipped through the day.' },
    timing: [{ en: 'The same mealtimes every day: regularity is what an irregular fire needs most.' }, { en: 'Sit down to eat, and eat slowly, somewhere calm.' }],
    easy: [{ en: 'Cold, dry and raw food, and iced drinks' }, { en: 'Skipping meals, or grazing all day' }, { en: 'Eating on the move or while worried' }],
    habits: [
      { id: 'agni-regular-meals', label: { en: 'Eat at the same times every day' } },
      { id: 'agni-sit-to-eat', label: { en: 'Sit down and eat slowly' } },
      { id: 'agni-warm-sips', label: { en: 'Sip warm water with meals' } },
    ],
  },
  sharp: {
    name: { en: 'Sharp fire' },
    short: { en: 'Sharp' },
    who: { en: 'Fierce hunger that will not wait, with heartburn or a short temper when a meal is late. Linked with Pitta.' },
    appetiser: { en: 'None needed: this fire is already strong. A few fennel seeds after the meal soothe it instead.' },
    spices: { en: 'Coriander, fennel, cumin, cardamom and a little turmeric: mild and cooling.' },
    drink: { en: 'Water at room temperature, or water steeped with coriander and fennel seeds.' },
    timing: [{ en: 'Eat when hunger arrives: do not let lunch slip.' }, { en: 'Make lunch, at midday, the main meal.' }],
    easy: [{ en: 'Chilli, vinegar, fried and very salty food' }, { en: 'Alcohol, and coffee on an empty stomach' }, { en: 'Eating while angry or rushed' }],
    habits: [
      { id: 'agni-lunch-on-time', label: { en: 'Eat lunch on time' } },
      { id: 'agni-cooling-spices', label: { en: 'Cook with coriander and fennel' } },
      { id: 'agni-calm-meals', label: { en: 'Let anger pass before eating' } },
    ],
  },
  slow: {
    name: { en: 'Slow fire' },
    short: { en: 'Slow' },
    who: { en: 'Little appetite, and heavy or sleepy after meals. Linked with Kapha.' },
    appetiser: { en: 'A thin slice of fresh ginger with a pinch of rock salt before meals, or a cup of hot ginger tea.' },
    spices: { en: 'Black pepper, dry ginger, ajwain, cumin, hing and turmeric: warming and sharp.' },
    drink: { en: 'Hot water or ginger tea, and little that is cold.' },
    timing: [{ en: 'Eat only when truly hungry, and let snacks go.' }, { en: 'Make supper light and early.' }],
    easy: [{ en: 'Heavy, sweet, oily and cold food' }, { en: 'Eating again before you feel hungry' }, { en: 'Sleeping straight after a meal' }],
    habits: [
      { id: 'agni-wait-for-hunger', label: { en: 'Eat only when hungry' } },
      { id: 'agni-light-supper', label: { en: 'Have a light, early supper' } },
      { id: 'agni-walk-after', label: { en: 'Walk for ten minutes after meals' } },
    ],
  },
  balanced: {
    name: { en: 'Balanced fire' },
    short: { en: 'Balanced' },
    who: { en: 'Hungry at mealtimes and light after eating. The aim is to keep it that way.' },
    appetiser: { en: 'None needed: keep doing what works.' },
    spices: { en: 'A little of many: cumin, coriander, fennel, ginger and turmeric.' },
    drink: { en: 'Warm or room-temperature water.' },
    timing: [{ en: 'Keep your mealtimes regular.' }, { en: 'Make lunch the main meal and supper the lighter one.' }],
    easy: [{ en: 'Eating again before you are hungry' }, { en: 'Large, late suppers' }, { en: 'Iced drinks with meals' }],
    habits: [
      { id: 'agni-regular-meals', label: { en: 'Eat at the same times every day' } },
      { id: 'agni-main-lunch', label: { en: 'Make lunch the main meal' } },
      { id: 'agni-no-screens', label: { en: 'Eat without screens' } },
    ],
  },
};

export const TOOLKIT_TEXT = {
  pick: { en: 'Which fire sounds most like yours?' } as LText,
  fromType: { en: 'Chosen from your constitution ({{type}}). Your fire can differ from your type: pick the one that matches how you feel after meals.' } as LText,
  fromState: { en: 'Chosen because your Vikriti shows {{dosha}} running high. Pick another if it matches how you feel after meals better.' } as LText,
  noType: { en: 'Pick the fire that matches how you usually feel after meals.' } as LText,
  appetiser: { en: 'Before meals' } as LText,
  spices: { en: 'Spices to cook with' } as LText,
  drink: { en: 'To drink' } as LText,
  timing: { en: 'Timing' } as LText,
  easy: { en: 'Go easy on' } as LText,
  habits: { en: 'Turn one into a habit' } as LText,
  add: { en: 'Add' } as LText,
  added: { en: 'Added to your habits' } as LText,
  note: { en: 'Modern teaching built on classical ideas: the classical texts give the four states of agni and list ginger and black pepper among the appetisers, but these kits are today’s practical advice, not a classical prescription.' } as LText,
};

/** 5.4 diagram: kitchen spices for each kind of fire. 2 = often suggested, 1 = in moderation, 0 = go easy. */
export type SpiceRow = { id: string; name: LText; irregular: 0 | 1 | 2; sharp: 0 | 1 | 2; slow: 0 | 1 | 2 };
export const SPICE_AGNI = {
  spice: { en: 'Spice' } as LText,
  heads: { irregular: { en: 'Irregular' }, sharp: { en: 'Sharp' }, slow: { en: 'Slow' } } as Record<Exclude<KitId, 'balanced'>, LText>,
  rows: [
    { id: 'fresh-ginger', name: { en: 'Fresh ginger' }, irregular: 2, sharp: 1, slow: 2 },
    { id: 'dry-ginger', name: { en: 'Dry ginger' }, irregular: 1, sharp: 0, slow: 2 },
    { id: 'cumin', name: { en: 'Cumin' }, irregular: 2, sharp: 1, slow: 2 },
    { id: 'coriander', name: { en: 'Coriander' }, irregular: 1, sharp: 2, slow: 1 },
    { id: 'fennel', name: { en: 'Fennel' }, irregular: 2, sharp: 2, slow: 1 },
    { id: 'cardamom', name: { en: 'Cardamom' }, irregular: 2, sharp: 1, slow: 2 },
    { id: 'turmeric', name: { en: 'Turmeric' }, irregular: 1, sharp: 1, slow: 2 },
    { id: 'ajwain', name: { en: 'Ajwain' }, irregular: 2, sharp: 0, slow: 2 },
    { id: 'hing', name: { en: 'Hing (asafoetida)' }, irregular: 2, sharp: 0, slow: 2 },
    { id: 'black-pepper', name: { en: 'Black pepper' }, irregular: 1, sharp: 0, slow: 2 },
  ] as SpiceRow[],
  legend: [{ en: 'Go easy' }, { en: 'In moderation' }, { en: 'Often suggested' }] as LText[],
  note: { en: 'Modern teaching, gathered from common Ayurvedic advice: not a table from the classical texts.' } as LText,
};
