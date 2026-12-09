/**
 * Text and data for Module 13's interactives and diagrams: the triangle of the three qualities and eight everyday
 * scenes for the Guna Dial, the twelve statements of the Guna Mirror, the dosha and guna grid, the three bowls and
 * twenty foods and habits to sort into them, the sattva ladder, and the practices of the Sattva Planner. Plain text
 * throughout (checked in app-text.test.ts); Sanskrit only in iast and deva fields. The mixes of the three qualities
 * are pictures to think with, not measurements.
 */
import type { Dosha, LText } from '../schema';

export type Guna = 'sattva' | 'rajas' | 'tamas';
/** Percentages of sattva, rajas and tamas, adding up to 100. */
export type GunaMix = Record<Guna, number>;

// ── 13.1 The mind and its three qualities ────────────────────────────
export const GUNAS: Guna[] = ['sattva', 'rajas', 'tamas'];

/** The three qualities: their names, a word for each, and the words the triangle writes at its corners. */
export const GUNA_INFO: Record<Guna, { iast: string; deva: string; name: LText; gist: LText; words: LText }> = {
  sattva: { iast: 'sattva', deva: 'सत्त्व', name: { en: 'Sattva' }, gist: { en: 'clarity' }, words: { en: 'clear, balanced, light' } },
  rajas: { iast: 'rajas', deva: 'रजस्', name: { en: 'Rajas' }, gist: { en: 'activity' }, words: { en: 'moving, wanting, driven' } },
  tamas: { iast: 'tamas', deva: 'तमस्', name: { en: 'Tamas' }, gist: { en: 'inertia' }, words: { en: 'heavy, dull, still' } },
};

/** The guna triangle diagram: an example mix, closer to sattva than to the base. */
export const GUNA_TRIANGLE = {
  example: { sattva: 56, rajas: 27, tamas: 17 } as GunaMix,
  dot: { en: 'Every mind holds all three, and the mix shifts' } as LText,
  base: { en: 'the doshas of the mind' } as LText,
};

export const GUNA_DIAL_TITLE: LText = { en: 'Guna Dial' };

export type GunaScene = { id: string; title: LText; mix: GunaMix; thought: LText; speech: LText; action: LText; nudge: LText };

/** Eight everyday scenes, each with an illustrative mix of the three qualities and how it shows. */
export const GUNA_SCENES: GunaScene[] = [
  {
    id: 'calm-morning', title: { en: 'A calm morning' }, mix: { sattva: 70, rajas: 20, tamas: 10 },
    thought: { en: 'Clear and unhurried: one thing at a time.' },
    speech: { en: 'Few words, kindly meant.' },
    action: { en: 'Tea by the window, then the first task of the day, done properly.' },
    nudge: { en: 'Protect it: leave the phone in another room for the first half hour.' },
  },
  {
    id: 'deadline-rush', title: { en: 'The deadline rush' }, mix: { sattva: 15, rajas: 75, tamas: 10 },
    thought: { en: 'Racing: three things at once, none of them finished.' },
    speech: { en: 'Short and sharp; you snap at whoever interrupts.' },
    action: { en: 'Skipping lunch, typing fast, mistakes creeping in.' },
    nudge: { en: 'Slow down to speed up: three slow breaths, then one task at a time.' },
  },
  {
    id: 'sunday-sofa', title: { en: 'Sunday on the sofa' }, mix: { sattva: 15, rajas: 10, tamas: 75 },
    thought: { en: 'Foggy: you cannot decide what to do, so you do nothing.' },
    speech: { en: 'Hardly any; a grunt when someone asks about dinner.' },
    action: { en: 'Another episode, another snack, and the walk you planned put off again.' },
    nudge: { en: 'The way out of tamas passes through rajas: stand up and do one small thing.' },
  },
  {
    id: 'group-chat', title: { en: 'An argument in the group chat' }, mix: { sattva: 10, rajas: 70, tamas: 20 },
    thought: { en: 'Rehearsing replies, sure that you are right.' },
    speech: { en: 'Typed fast, and regretted later.' },
    action: { en: 'Checking the phone every minute for the next message.' },
    nudge: { en: 'Put the phone face down, and answer tomorrow or in person.' },
  },
  {
    id: 'festive-lunch', title: { en: 'After a heavy festive lunch' }, mix: { sattva: 20, rajas: 15, tamas: 65 },
    thought: { en: 'Slow and drowsy.' },
    speech: { en: 'Contented murmurs, then silence.' },
    action: { en: 'Too full to move, then a long nap that leaves you groggy.' },
    nudge: { en: 'A short, gentle walk after the meal, and a light supper.' },
  },
  {
    id: 'walk-friend', title: { en: 'A walk with a friend' }, mix: { sattva: 75, rajas: 15, tamas: 10 },
    thought: { en: 'Open and easy; ideas come by themselves.' },
    speech: { en: 'Honest and unhurried; you listen as much as you talk.' },
    action: { en: 'Walking steadily, in step with someone else.' },
    nudge: { en: 'Make it a habit: the same friend, the same route, once a week.' },
  },
  {
    id: 'scrolling', title: { en: 'Scrolling at 1 a.m.' }, mix: { sattva: 5, rajas: 40, tamas: 55 },
    thought: { en: 'Wired and tired at once: restless, but too dull to stop.' },
    speech: { en: 'None; the screen does the talking.' },
    action: { en: 'Thumb moving, body still, and sleep slipping away.' },
    nudge: { en: 'Charge the phone outside the bedroom, and keep a book by the bed.' },
  },
  {
    id: 'bike-lesson', title: { en: 'Teaching a child to ride a bike' }, mix: { sattva: 60, rajas: 35, tamas: 5 },
    thought: { en: 'Focused and patient, with a little excitement.' },
    speech: { en: 'Encouraging; your voice stays calm when the bike wobbles.' },
    action: { en: 'Running alongside, and letting go at the right moment.' },
    nudge: { en: 'This is rajas working for sattva: energy steered by care. It is the balance to aim for.' },
  },
];

export const GUNA_DIAL_TEXT = {
  scene: { en: 'Scene' } as LText,
  of: { en: 'Scene {{n}} of {{total}}' } as LText,
  prev: { en: 'Previous scene' } as LText,
  next: { en: 'Next scene' } as LText,
  thought: { en: 'Thought' } as LText,
  speech: { en: 'Speech' } as LText,
  action: { en: 'Action' } as LText,
  nudge: { en: 'What helps' } as LText,
  leads: { en: '{{guna}} leads' } as LText,
  mix: { en: 'The mix' } as LText,
  figure: { en: 'The triangle of the three qualities, with the dot for {{scene}}: sattva {{s}}%, rajas {{r}}%, tamas {{t}}%.' } as LText,
  note: { en: 'The mixes are pictures to think with, not measurements.' } as LText,
};

// ── 13.2 Your mental constitution ────────────────────────────────────
/** One dosha, three faces: modern teaching, popularised by David Frawley. Each entry is a comma-separated list. */
export const DOSHA_GUNA: Record<Dosha, Record<Guna, LText>> = {
  vata: {
    sattva: { en: 'creative, quick to learn, adaptable' },
    rajas: { en: 'anxious, restless, scattered' },
    tamas: { en: 'fearful, withdrawn, confused' },
  },
  pitta: {
    sattva: { en: 'clear, focused, a fair and warm leader' },
    rajas: { en: 'driven, critical, angry' },
    tamas: { en: 'resentful, vengeful, destructive' },
  },
  kapha: {
    sattva: { en: 'calm, loving, patient, loyal' },
    rajas: { en: 'possessive, clinging, greedy for comfort' },
    tamas: { en: 'dull, sluggish, apathetic' },
  },
};

/** The dosha and guna grid diagram. */
export const DOSHA_GUNA_GRID = {
  source: { en: 'Modern teaching, popularised by David Frawley' } as LText,
};

export const MIRROR_TITLE: LText = { en: 'Guna Mirror' };

export type Rating = 'rarely' | 'sometimes' | 'often';
export const RATING_POINTS: Record<Rating, number> = { rarely: 0, sometimes: 1, often: 2 };

/** Twelve statements about the past two weeks, four for each quality, mixed in order. */
export const MIRROR_STATEMENTS: { id: string; guna: Guna; text: LText; interest?: true }[] = [
  { id: 's1', guna: 'sattva', text: { en: 'I felt calm and clear-headed.' } },
  { id: 'r1', guna: 'rajas', text: { en: 'My thoughts raced, or jumped from one thing to the next.' } },
  { id: 't1', guna: 'tamas', text: { en: 'I felt heavy or sluggish, even after a night’s sleep.' } },
  { id: 's2', guna: 'sattva', text: { en: 'I could give my full attention to one thing at a time.' } },
  { id: 'r2', guna: 'rajas', text: { en: 'I felt irritable, or snapped at people.' } },
  { id: 't2', guna: 'tamas', text: { en: 'I put off things I knew mattered.' } },
  { id: 's3', guna: 'sattva', text: { en: 'I was patient and kind with the people around me.' } },
  { id: 'r3', guna: 'rajas', text: { en: 'I rushed, or found it hard to sit still.' } },
  { id: 't3', guna: 'tamas', text: { en: 'I slept much more than usual, or found it hard to get up.' } },
  { id: 's4', guna: 'sattva', text: { en: 'I felt content with what I had.' } },
  { id: 'r4', guna: 'rajas', text: { en: 'I kept checking my phone, the news or my messages.' } },
  { id: 't4', guna: 'tamas', text: { en: 'I lost interest in things I usually enjoy.' }, interest: true },
];

export const MIRROR_TEXT = {
  intro: { en: 'Over the past two weeks, how often did each of these happen?' } as LText,
  ratings: { rarely: { en: 'Rarely' }, sometimes: { en: 'Sometimes' }, often: { en: 'Often' } } as Record<Rating, LText>,
  progress: { en: '{{n}} of 12 answered' } as LText,
  show: { en: 'Show my mirror' } as LText,
  missing: { en: 'Answer all twelve to see your mirror.' } as LText,
  heading: { en: 'Your two weeks in the triangle' } as LText,
  leads: {
    sattva: { en: 'Sattva has led these two weeks: clarity and steadiness. Notice what has helped, so that you can keep it.' },
    rajas: { en: 'Rajas has led these two weeks: drive and restlessness. Look for one thing to slow down or leave out.' },
    tamas: { en: 'Tamas has led these two weeks: heaviness and low energy. Start with one small, active step each day.' },
  } as Record<Guna, LText>,
  even: { en: 'No single quality has led: the three have been close these two weeks.' } as LText,
  scores: { en: 'Sattva {{s}} of 8, rajas {{r}} of 8, tamas {{t}} of 8.' } as LText,
  journal: { en: 'For your journal' } as LText,
  prompts: {
    sattva: [{ en: 'What helped me feel clear these two weeks?' }, { en: 'Which part of my day felt most peaceful, and what was I doing?' }],
    rajas: [{ en: 'What am I rushing towards, and what would happen if I slowed down?' }, { en: 'Which habit stirs me up the most, and could I do less of it this week?' }],
    tamas: [{ en: 'Which small task have I been putting off that would take ten minutes?' }, { en: 'When did I last feel lighter, and what was I doing?' }],
  } as Record<Guna, LText[]>,
  row: { en: 'In the {{dosha}} row of the grid, {{guna}} looks like this: {{words}}.' } as LText,
  rowNone: { en: 'Take the assessment in Module 4 to see your own row of the grid.' } as LText,
  safetyTitle: { en: 'Heaviness that lasts can be more than a mood' } as LText,
  safety: { en: 'If you have felt low, or lost interest in things you usually enjoy, most days for two weeks or more, please see a doctor: it can be a sign of depression, which is common and treatable. If you have thoughts of harming yourself, call a crisis line or your local emergency number now.' } as LText,
  again: { en: 'Start again' } as LText,
  figure: { en: 'Your answers as a point in the triangle of the three qualities: sattva {{s}}%, rajas {{r}}%, tamas {{t}}%.' } as LText,
  notSaved: { en: 'A reflection, not a test or a diagnosis. Your answers stay on this page and are not saved.' } as LText,
};

// ── 13.3 Food, habits and the mind ───────────────────────────────────
/** The three bowls diagram. */
export const THREE_BOWLS = {
  bowls: {
    sattva: { name: { en: 'Sattvic' }, words: { en: 'fresh, light, nourishing' } },
    rajas: { name: { en: 'Rajasic' }, words: { en: 'stimulating, hot, hurried' } },
    tamas: { name: { en: 'Tamasic' }, words: { en: 'stale, heavy, dulling' } },
  } as Record<Guna, { name: LText; words: LText }>,
  note: { en: 'The Gita gives qualities, not lists. The lists in each bowl are later teaching.' } as LText,
};

export const BOWLS_TITLE: LText = { en: 'Three Bowls' };

export type BowlItem = { id: string; name: LText; kind: 'food' | 'habit'; accept: Guna[]; why: LText; disputed?: true };

/** Twenty foods and habits, with the bowl or bowls that modern yoga teaching puts them in. */
export const BOWL_ITEMS: BowlItem[] = [
  { id: 'mung-dal', kind: 'food', accept: ['sattva'], name: { en: 'Freshly cooked mung dal and rice' }, why: { en: 'Fresh, light and nourishing: a classic sattvic meal.' } },
  { id: 'espresso', kind: 'food', accept: ['rajas'], name: { en: 'A double espresso' }, why: { en: 'Coffee stimulates: it is the textbook rajasic drink.' } },
  { id: 'reheated', kind: 'food', accept: ['tamas'], name: { en: 'Last night’s reheated takeaway' }, why: { en: 'Stale, left-over food is the Gita’s own example of tamasic food.' } },
  { id: 'dawn-walk', kind: 'habit', accept: ['sattva'], name: { en: 'A slow walk in the morning light' }, why: { en: 'Fresh air, daylight and gentle movement settle the mind.' } },
  { id: 'chilli-curry', kind: 'food', accept: ['rajas'], name: { en: 'A fiery chilli curry' }, why: { en: 'Very hot, pungent and burning: the Gita’s rajasic food is food in excess like this.' } },
  { id: 'garlic', kind: 'food', accept: ['rajas', 'tamas'], disputed: true, name: { en: 'Garlic' }, why: { en: 'Yoga teachers call garlic rajasic or tamasic, depending on the teacher, and leave it out of the kitchen. Ayurveda prizes it as a medicine, above all for Vata. Both views have their reasons.' } },
  { id: 'quiet-minutes', kind: 'habit', accept: ['sattva'], name: { en: 'Ten quiet minutes before breakfast' }, why: { en: 'A still, unhurried start lets clarity lead the day.' } },
  { id: 'crisps', kind: 'food', accept: ['rajas'], name: { en: 'A big bag of salted crisps' }, why: { en: 'Very salty and dry: both are on the Gita’s rajasic list.' } },
  { id: 'midnight-meal', kind: 'food', accept: ['tamas'], name: { en: 'A heavy meal at midnight' }, why: { en: 'Heavy food late at night dulls body and mind, and spoils sleep.' } },
  { id: 'email-lunch', kind: 'habit', accept: ['rajas'], name: { en: 'Answering emails over lunch' }, why: { en: 'Hurry and divided attention stir the mind up, and the meal goes unnoticed.' } },
  { id: 'fruit', kind: 'food', accept: ['sattva'], name: { en: 'Ripe fruit in season' }, why: { en: 'Fresh and sweet: fruit is on every sattvic list.' } },
  { id: 'noon-sleep', kind: 'habit', accept: ['tamas'], name: { en: 'Sleeping until noon' }, why: { en: 'Too much sleep is a classic sign of tamas, and it leaves you duller, not fresher.' } },
  { id: 'onion', kind: 'food', accept: ['rajas', 'tamas'], disputed: true, name: { en: 'Onion' }, why: { en: 'Yoga and some devotional traditions leave onion out, calling it rajasic or tamasic. In everyday Ayurvedic cooking it is a wholesome food.' } },
  { id: 'online-row', kind: 'habit', accept: ['rajas'], name: { en: 'Arguing in the comments online' }, why: { en: 'Heat, speed and the wish to win: rajas at full pace.' } },
  { id: 'warm-milk', kind: 'food', accept: ['sattva'], name: { en: 'Warm milk with cardamom' }, why: { en: 'Milk is on almost every sattvic list, warm and simply spiced.' } },
  { id: 'curtains-closed', kind: 'habit', accept: ['tamas'], name: { en: 'A whole day indoors with the curtains closed' }, why: { en: 'No light, no movement and no company: tamas settles in.' } },
  { id: 'news-first', kind: 'habit', accept: ['rajas'], name: { en: 'The news, first thing on waking' }, why: { en: 'A flood of stimulation before the day has even begun.' } },
  { id: 'cook-friend', kind: 'habit', accept: ['sattva'], name: { en: 'Cooking a fresh meal for a friend' }, why: { en: 'Fresh food, made with care and shared: sattva in the kitchen.' } },
  { id: 'wine', kind: 'food', accept: ['tamas'], name: { en: 'A bottle of wine' }, why: { en: 'Alcohol dulls the mind; yoga texts and modern teachers put it in the tamasic bowl.' } },
  { id: 'energy-drink', kind: 'food', accept: ['rajas'], name: { en: 'An energy drink to get through the afternoon' }, why: { en: 'A jolt of stimulation that borrows energy from later in the day.' } },
];

export const BOWLS_TEXT = {
  rule: { en: 'Sort each food or habit into the bowl modern yoga teaching would put it in. Two are disputed between the traditions.' } as LText,
  progress: { en: '{{n}} of {{total}}' } as LText,
  food: { en: 'Food' } as LText,
  habit: { en: 'Habit' } as LText,
  question: { en: 'Which bowl?' } as LText,
  choose: { en: 'Put {{item}} in the {{bowl}} bowl' } as LText,
  right: { en: 'Yes: {{bowl}}.' } as LText,
  either: { en: 'Yes: {{bowls}} both count, because the traditions disagree.' } as LText,
  wrong: { en: 'Usually {{bowls}}.' } as LText,
  disputed: { en: 'Disputed' } as LText,
  next: { en: 'Next' } as LText,
  finish: { en: 'See my bowls' } as LText,
  score: { en: '{{n}} of {{total}} in a bowl the teaching would choose.' } as LText,
  after: { en: 'Most days mix all three bowls. The aim is not a perfect sattvic day but a little more sattva than before.' } as LText,
  again: { en: 'Sort again' } as LText,
  missed: { en: 'Placed in another bowl' } as LText,
  and: { en: 'and' } as LText,
};

// ── 13.4 Cultivating sattva ──────────────────────────────────────────
/** The sattva ladder diagram, rungs from the bottom up. */
export const SATTVA_LADDER = {
  rungs: [
    { en: 'Wake at the same time' },
    { en: 'Five quiet minutes' },
    { en: 'A fresh, simple meal' },
    { en: 'Time outdoors' },
    { en: 'A real conversation' },
    { en: 'Screens off an hour before bed' },
    { en: 'One kind act' },
  ] as LText[],
  top: { en: 'Clarity' } as LText,
  note: { en: 'You do not need every rung. Start with the lowest one you are missing.' } as LText,
};

export const SATTVA_PLANNER_TITLE: LText = { en: 'Sattva Planner' };

export type SattvaPractice = { id: string; title: LText; why: LText; suits: Dosha[] };

/** Practices for a week of clarity: the tradition's reasons, and the research where there is some. */
export const SATTVA_PRACTICES: SattvaPractice[] = [
  { id: 'wake', title: { en: 'Wake at the same time every day' }, suits: ['vata'], why: { en: 'A steady rhythm is the base of the daily routine in Module 11, and it settles a restless Vata mind most of all.' } },
  { id: 'quiet', title: { en: 'Five quiet minutes before breakfast' }, suits: ['vata', 'pitta'], why: { en: 'Sit still and follow the breath. In trials, programmes of mindfulness meditation eased anxiety and low mood a little.' } },
  { id: 'fresh-meal', title: { en: 'One fresh, simple meal a day' }, suits: ['vata', 'pitta', 'kapha'], why: { en: 'Freshly cooked food is the heart of the sattvic bowl, and one small trial linked a healthier diet with better mood.' } },
  { id: 'outdoors', title: { en: 'Two hours a week outdoors' }, suits: ['pitta', 'kapha'], why: { en: 'In a large survey, people who spent two hours a week in nature reported better health and well-being. Short visits add up.' } },
  { id: 'talk', title: { en: 'A real conversation every day' }, suits: ['vata', 'kapha'], why: { en: 'Kind speech is on Charaka’s list of conduct that rejuvenates, and strong social ties go with a longer life.' } },
  { id: 'screens', title: { en: 'Screens off an hour before bed' }, suits: ['vata', 'pitta'], why: { en: 'A balance of sleep and waking is on Charaka’s list. An hour without screens lets the mind slow down before sleep.' } },
  { id: 'social', title: { en: 'Social media down to 30 minutes a day' }, suits: ['vata', 'pitta'], why: { en: 'The limit from a trial in which students who cut back felt less lonely and less low after three weeks.' } },
  { id: 'pause', title: { en: 'Three breaths before answering in anger' }, suits: ['pitta'], why: { en: 'Freedom from anger comes second on Charaka’s list. A pause lets the first heat pass.' } },
  { id: 'kind-act', title: { en: 'One kind act a day' }, suits: ['pitta', 'kapha'], why: { en: 'Generosity and compassion are on Charaka’s list, and doing something for someone else gets a heavy day moving.' } },
];

export const SATTVA_PLANNER_TEXT = {
  choose: { en: 'Choose up to three practices for the coming week.' } as LText,
  count: { en: '{{n}} of 3 chosen' } as LText,
  full: { en: 'Three chosen. Untick one to choose another.' } as LText,
  suits: { en: 'Suits {{doshas}}' } as LText,
  yours: { en: 'Suits your dosha' } as LText,
  week: { en: 'Your week' } as LText,
  empty: { en: 'Nothing chosen yet.' } as LText,
  add: { en: 'Add to my habits' } as LText,
  added: { en: 'Added to your habits.' } as LText,
  inHabits: { en: 'Already in your habits' } as LText,
  note: { en: 'Start small: three practices you keep are worth more than ten you drop.' } as LText,
};

/** The personal block of the Module 13 cheat sheet. */
export const MIND_SHEET = {
  title: { en: 'Your mind' } as LText,
  row: { en: 'Your row of the grid, {{dosha}}: at its best {{sattva}}; under strain {{rajas}}; in a long slump {{tamas}}.' } as LText,
  rowNone: { en: 'Take the assessment in Module 4 to see your own row of the grid.' } as LText,
  practices: { en: 'Your practices for clarity' } as LText,
  none: { en: 'No practices chosen yet. The Sattva Planner in Lesson 13.4 helps you choose up to three.' } as LText,
};
