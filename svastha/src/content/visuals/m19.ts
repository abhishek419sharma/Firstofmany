/**
 * Text and data for Module 19's interactives and diagrams: your personal plan. The concept map of the whole course,
 * the plan generator, the habit tracker with its starter habits, the final exam and the certificate. Plain text
 * throughout (checked in app-text.test.ts); Sanskrit only in iast and deva fields.
 */
import type { LText } from '../schema';

// ── 19.1 Concept map ─────────────────────────────────────────────────
export const MAP_TITLE: LText = { en: 'Concept map' };
export type MapNodeId =
  | 'health' | 'elements' | 'qualities' | 'doshas' | 'constitution'
  | 'agni' | 'ama' | 'tissues' | 'disease'
  | 'tastes' | 'eating' | 'timing'
  | 'day' | 'seasons'
  | 'mind' | 'prana' | 'chakras'
  | 'practice' | 'herbs' | 'renewal'
  | 'plan';
/** Every topic of the course, in the order of the guided walk; level is the course level (1 to 7). */
export const MAP_NODES: { id: MapNodeId; level: number; name: LText; iast?: string; deva?: string; lessons: string[]; what: LText }[] = [
  { id: 'health', level: 1, name: { en: 'Health' }, iast: 'svastha', deva: 'स्वस्थ', lessons: ['1.1', '1.2', '1.3', '1.4'], what: { en: 'Ayurveda has two aims: to keep the healthy healthy and to help the sick. Health means balance in body, senses and mind, held up by three pillars: food, sleep and the wise use of energy.' } },
  { id: 'elements', level: 1, name: { en: 'Five elements' }, iast: 'pañcamahābhūta', deva: 'पञ्चमहाभूत', lessons: ['2.1', '2.4'], what: { en: 'Space, air, fire, water and earth make up everything, your body and your food included.' } },
  { id: 'qualities', level: 1, name: { en: 'Twenty qualities' }, iast: 'guṇa', deva: 'गुण', lessons: ['2.2', '2.3'], what: { en: 'Ten pairs of opposites, such as heavy and light or hot and cold. Like increases like and opposites balance: the rule behind every choice in this course.' } },
  { id: 'doshas', level: 1, name: { en: 'Three doshas' }, iast: 'tridoṣa', deva: 'त्रिदोष', lessons: ['3.1', '3.2', '3.3', '3.4', '3.5'], what: { en: 'Vata, of air and space, moves; Pitta, of fire and water, transforms; Kapha, of water and earth, holds together. Each is a bundle of qualities.' } },
  { id: 'constitution', level: 1, name: { en: 'Your constitution' }, iast: 'prakṛti', deva: 'प्रकृति', lessons: ['4.1', '4.2', '4.3', '4.4'], what: { en: 'Your mix of the three doshas from birth, and your state now. Live by the first and correct the second.' } },
  { id: 'agni', level: 2, name: { en: 'Agni' }, iast: 'agni', deva: 'अग्नि', lessons: ['5.1', '5.2', '5.4'], what: { en: 'The fire that transforms food. It can be balanced, irregular, sharp or slow, and Charaka calls it the root of life.' } },
  { id: 'ama', level: 2, name: { en: 'Ama' }, iast: 'āma', deva: 'आम', lessons: ['5.3'], what: { en: 'Food the fire could not finish: heavy and sticky. A coated tongue and dullness after meals are among its signs.' } },
  { id: 'tissues', level: 2, name: { en: 'Tissues and ojas' }, iast: 'dhātu', deva: 'धातु', lessons: ['6.1', '6.2', '6.3', '6.4'], what: { en: 'Seven tissues, each built from the one before; three wastes; the channels; and ojas, the essence of strength and immunity.' } },
  { id: 'disease', level: 2, name: { en: 'Imbalance to illness' }, lessons: ['7.1', '7.2', '7.3', '7.4'], what: { en: 'An imbalance builds up, spreads and settles in six stages before it becomes an illness. Self-care helps in the early stages; after that, see a doctor.' } },
  { id: 'tastes', level: 3, name: { en: 'Six tastes' }, iast: 'rasa', deva: 'रस', lessons: ['8.1', '8.2', '8.3', '8.4', '8.5'], what: { en: 'Sweet, sour, salty, pungent, bitter and astringent. Each taste carries qualities, so each moves the doshas.' } },
  { id: 'eating', level: 3, name: { en: 'Eating for your type' }, lessons: ['9.1', '9.2', '9.3', '9.4', '9.5'], what: { en: 'Favour foods whose qualities oppose your dosha, and adjust for the season, your family and real life.' } },
  { id: 'timing', level: 3, name: { en: 'When and how to eat' }, lessons: ['10.1', '10.2', '10.3', '10.4', '10.5'], what: { en: 'When and how you eat matter as much as what: the main meal at midday, the right amount, sensible combinations and calm, attentive eating.' } },
  { id: 'day', level: 4, name: { en: 'Daily routine' }, iast: 'dinacaryā', deva: 'दिनचर्या', lessons: ['11.1', '11.2', '11.3', '11.4'], what: { en: 'A day in step with the sun: early rising, the morning practices, meals at regular times and early sleep.' } },
  { id: 'seasons', level: 4, name: { en: 'The seasons' }, iast: 'ṛtucaryā', deva: 'ऋतुचर्या', lessons: ['12.1', '12.2', '12.3', '12.4'], what: { en: 'Each dosha builds, flares and settles through the year. Adjust food and routine with the season, and change gently at the junctions.' } },
  { id: 'mind', level: 5, name: { en: 'Mind and the gunas' }, iast: 'sattva', deva: 'सत्त्व', lessons: ['13.1', '13.2', '13.3', '13.4'], what: { en: 'The mind has three qualities: sattva, rajas and tamas. Food, habits and company move it towards clarity or away from it.' } },
  { id: 'prana', level: 5, name: { en: 'Prana and marma' }, iast: 'prāṇa', deva: 'प्राण', lessons: ['14.1', '14.2', '14.3', '14.4'], what: { en: 'Life force moves as five winds through the channels, and the marma points are where vital energy gathers.' } },
  { id: 'chakras', level: 5, name: { en: 'The chakras' }, iast: 'cakra', deva: 'चक्र', lessons: ['15.1', '15.2', '15.3', '15.4', '15.5'], what: { en: 'Seven centres along the spine, from the yoga and tantra traditions rather than the classical medical texts.' } },
  { id: 'practice', level: 6, name: { en: 'Yoga, breath and meditation' }, lessons: ['16.1', '16.2', '16.3', '16.4', '16.5'], what: { en: 'Practice chosen by dosha: grounding for Vata, cooling for Pitta and energising for Kapha.' } },
  { id: 'herbs', level: 6, name: { en: 'Herbs and spices' }, lessons: ['17.1', '17.2', '17.3', '17.4', '17.5'], what: { en: 'The kitchen pharmacy first: spices that kindle the digestive fire. Stronger herbs only with care, tested products and a practitioner’s advice.' } },
  { id: 'renewal', level: 6, name: { en: 'Cleansing and renewal' }, iast: 'rasāyana', deva: 'रसायन', lessons: ['18.1', '18.2', '18.3', '18.4'], what: { en: 'Pacify at home, purify only with a doctor, and rejuvenate every day through food, sleep, people and conduct.' } },
  { id: 'plan', level: 7, name: { en: 'Your plan' }, iast: 'svasthavṛtta', deva: 'स्वस्थवृत्त', lessons: ['19.1', '19.2', '19.3', '19.4'], what: { en: 'All of it in one plan you can follow: first things first, a quarter at a time.' } },
];
/** How the topics connect. The chain links make the guided walk, one after another; the rest are cross-links. */
export const MAP_LINKS: { from: MapNodeId; to: MapNodeId; why: LText; chain?: true }[] = [
  { from: 'health', to: 'elements', chain: true, why: { en: 'Health is balance, so the course starts from what is being balanced: the elements everything is made of.' } },
  { from: 'elements', to: 'qualities', chain: true, why: { en: 'Each element is a bundle of qualities: earth is heavy and stable, fire hot and sharp.' } },
  { from: 'qualities', to: 'doshas', chain: true, why: { en: 'The doshas are qualities at work: Vata is dry, light and cold; Pitta hot and sharp; Kapha heavy and stable.' } },
  { from: 'doshas', to: 'constitution', chain: true, why: { en: 'Your own mix of the three, from birth and now, is your constitution.' } },
  { from: 'constitution', to: 'agni', chain: true, why: { en: 'Each type has its typical fire: irregular with Vata, sharp with Pitta, slow with Kapha.' } },
  { from: 'agni', to: 'ama', chain: true, why: { en: 'When the fire cannot finish its work, it leaves ama behind.' } },
  { from: 'ama', to: 'tissues', chain: true, why: { en: 'Ama clogs the channels that carry nourishment to the tissues.' } },
  { from: 'tissues', to: 'disease', chain: true, why: { en: 'A dosha that has built up and spread settles where a tissue is weak or a channel blocked.' } },
  { from: 'disease', to: 'tastes', chain: true, why: { en: 'The early stages respond to everyday choices, and food comes first: its six tastes.' } },
  { from: 'tastes', to: 'eating', chain: true, why: { en: 'Knowing what each taste does, you can choose food for your type.' } },
  { from: 'eating', to: 'timing', chain: true, why: { en: 'What you eat is half the story; when and how you eat is the other half.' } },
  { from: 'timing', to: 'day', chain: true, why: { en: 'Meals at regular times are the backbone of a daily routine.' } },
  { from: 'day', to: 'seasons', chain: true, why: { en: 'The rhythm of the doshas through the day repeats on a larger scale through the year.' } },
  { from: 'seasons', to: 'mind', chain: true, why: { en: 'Body and mind share the same rhythms, and the mind has qualities of its own.' } },
  { from: 'mind', to: 'prana', chain: true, why: { en: 'Prana links mind and body: steady the breath and the mind follows.' } },
  { from: 'prana', to: 'chakras', chain: true, why: { en: 'The yoga traditions map the channels of prana onto seven centres.' } },
  { from: 'chakras', to: 'practice', chain: true, why: { en: 'Postures, breath and meditation are how the yoga traditions work with the subtle body.' } },
  { from: 'practice', to: 'herbs', chain: true, why: { en: 'Alongside practice, spices and gentle herbs support balance from the kitchen.' } },
  { from: 'herbs', to: 'renewal', chain: true, why: { en: 'Beyond everyday herbs: cleansing with a doctor, and rejuvenation for everyone.' } },
  { from: 'renewal', to: 'plan', chain: true, why: { en: 'Your plan gathers the everyday parts: food, routine, seasons, practice and rejuvenation.' } },
  { from: 'qualities', to: 'tastes', why: { en: 'Tastes carry qualities, so they move the doshas.' } },
  { from: 'doshas', to: 'day', why: { en: 'Each dosha has its hours of the day: the dosha clock.' } },
  { from: 'doshas', to: 'seasons', why: { en: 'Each dosha has its seasons, when it builds, flares and settles.' } },
  { from: 'agni', to: 'timing', why: { en: 'Eat when the fire is strongest, around midday.' } },
  { from: 'agni', to: 'tissues', why: { en: 'Each tissue has its own fire that builds it.' } },
  { from: 'tissues', to: 'renewal', why: { en: 'Rejuvenation nourishes the tissues and builds ojas.' } },
  { from: 'mind', to: 'practice', why: { en: 'Meditation and breath move the mind towards sattva.' } },
  { from: 'constitution', to: 'plan', why: { en: 'Your plan starts from your constitution and your state now.' } },
];
export const MAP_TEXT = {
  intro: { en: 'Twenty-one topics, one for each part of the course, in the order they build on each other. Choose a topic to see what it is, how it connects and where to revise it, or walk the whole chain from start to finish.' } as LText,
  label: { en: 'The course as a chain of topics' } as LText,
  key: { en: 'The seven levels' } as LText,
  level: { en: 'Level {{n}}: {{name}}' } as LText,
  progress: { en: 'Topics with every lesson complete: {{done}} of {{total}}' } as LText,
  complete: { en: 'All its lessons are complete' } as LText,
  builds: { en: 'Builds on' } as LText,
  leads: { en: 'Leads to' } as LText,
  also: { en: 'Also connects to' } as LText,
  lessons: { en: 'Revise it' } as LText,
  step: { en: 'Topic {{i}} of {{n}}' } as LText,
  prev: { en: 'Previous topic' } as LText,
  next: { en: 'Next topic' } as LText,
  cards: { en: 'Flashcards from these lessons' } as LText,
  cardsOpen: { en: 'Flip through {{n}} cards' } as LText,
  cardOf: { en: 'Card {{i}} of {{n}}' } as LText,
  show: { en: 'Show the answer' } as LText,
  nextCard: { en: 'Next card' } as LText,
  loading: { en: 'Loading the cards…' } as LText,
  allCards: { en: 'Review your due cards' } as LText,
};
/** 19.1 diagram: the course as a tree, from the roots of health to the fruit of a plan. */
export const TREE_DIAGRAM = {
  ground: { en: 'Health, the aim' } as LText,
  roots: { en: 'Foundations' } as LText,
  rootsWhat: { en: 'elements, qualities, doshas, your constitution' } as LText,
  trunk: { en: 'Inner workings' } as LText,
  trunkWhat: { en: 'agni, tissues, ojas' } as LText,
  branches: [
    { en: 'Food' }, { en: 'Rhythms' }, { en: 'Mind and energy' }, { en: 'Practices and remedies' },
  ] as LText[],
  fruit: { en: 'Your plan' } as LText,
};
/** 19.1 diagram: what to do first. Three foundations, then the rest built on them. */
export const FIRST_DIAGRAM = {
  title: { en: 'First things first' } as LText,
  tiers: [
    { label: { en: 'Last, and only with a doctor' }, items: [{ en: 'Purifying treatments' }] },
    { label: { en: 'Then' }, items: [{ en: 'Herbs' }, { en: 'Breath and practice' }, { en: 'The mind' }] },
    { label: { en: 'Next' }, items: [{ en: 'Food for your type' }, { en: 'The seasons' }] },
    { label: { en: 'First' }, items: [{ en: 'Agni' }, { en: 'Sleep' }, { en: 'Routine' }] },
  ] as { label: LText; items: LText[] }[],
};

// ── 19.2 Plan generator ──────────────────────────────────────────────
export const PLAN_TITLE: LText = { en: 'Plan generator' };
export type PlanSection = 'routine' | 'meals' | 'practices' | 'season' | 'habits';
export const PLAN_SECTIONS: { id: PlanSection; name: LText }[] = [
  { id: 'routine', name: { en: 'Daily routine' } },
  { id: 'meals', name: { en: 'Seven days of meals' } },
  { id: 'practices', name: { en: 'Practices' } },
  { id: 'season', name: { en: 'This season' } },
  { id: 'habits', name: { en: 'Habits' } },
];
export const PLAN_TEXT = {
  intro: { en: 'Your plan is built from your profile and the choices you made in earlier lessons. Make it yours: swap a dish, choose your kitchen, hide a section and add one intention. It is saved on this device.' } as LText,
  noResult: { en: 'You have not taken a dosha assessment, so this plan gives general guidance. Take the Quick Dosha Quiz or the full assessment to make it yours.' } as LText,
  takeQuiz: { en: 'Take the Quick Dosha Quiz' } as LText,
  builtFor: { en: 'Built for {{dosha}}, in {{season}}.' } as LText,
  builtGeneral: { en: 'General guidance, in {{season}}.' } as LText,
  basis: {
    vikriti: { en: 'Your current state shows {{dosha}} running high, so the plan calms it first.' },
    prakriti: { en: 'From your full assessment.' },
    quick: { en: 'From the Quick Dosha Quiz: a provisional result.' },
  } as Record<'vikriti' | 'prakriti' | 'quick', LText>,
  show: { en: 'Show in my plan' } as LText,
  kitchen: { en: 'Kitchen' } as LText,
  indian: { en: 'Indian' } as LText,
  global: { en: 'Global' } as LText,
  diet: { en: 'Diet: {{diet}}.' } as LText,
  dietAny: { en: 'No diet chosen, so every dish can appear.' } as LText,
  dietChange: { en: 'Change it in your profile' } as LText,
  intention: { en: 'My intention' } as LText,
  intentionHint: { en: 'One line in your own words, such as: to sleep by ten and wake rested.' } as LText,
  routine: { en: 'Daily routine' } as LText,
  routineSaved: { en: 'Your routine from Lesson 11.4.' } as LText,
  routineSuggested: { en: 'A suggested routine for your wake and sleep times. Build your own in Lesson 11.4.' } as LText,
  startWith: { en: 'start here' } as LText,
  meals: { en: 'Seven days of meals' } as LText,
  mealsHint: { en: 'Dishes that suit your diet and kitchen, chosen for your dosha and the season, with the six tastes spread across each day. Swap any dish you do not want.' } as LText,
  days: { en: 'Days of the week' } as LText,
  meal: { breakfast: { en: 'Breakfast' }, lunch: { en: 'Lunch' }, dinner: { en: 'Dinner' } } as Record<'breakfast' | 'lunch' | 'dinner', LText>,
  swap: { en: 'Swap' } as LText,
  swapFor: { en: 'Swap {{dish}}' } as LText,
  swapped: { en: 'your swap' } as LText,
  noSwap: { en: 'No other dish suits this part of the meal.' } as LText,
  newMenu: { en: 'New menu' } as LText,
  newMenuDone: { en: 'A new menu. Your swaps are kept.' } as LText,
  undoSwaps: { en: 'Undo my swaps' } as LText,
  swapsUndone: { en: 'Your swaps are undone.' } as LText,
  practices: { en: 'Practices' } as LText,
  practicesHint: { en: 'Ten to twenty minutes a day is a good start. Open each one to practise with the course’s tools.' } as LText,
  breath: { en: 'Breath' } as LText,
  poses: { en: 'Postures' } as LText,
  meditation: { en: 'Meditation' } as LText,
  minutes: { en: '{{n}} min' } as LText,
  sun: { en: 'Sun salutations, at an easy pace' } as LText,
  season: { en: 'This season' } as LText,
  favour: { en: 'Favour' } as LText,
  reduce: { en: 'Go easy on' } as LText,
  routineTips: { en: 'Routine' } as LText,
  junctionNext: { en: 'The next junction, {{from}} to {{to}}, runs from {{start}} to {{end}}: change your routine gently then.' } as LText,
  junctionNow: { en: 'You are in a junction, day {{day}} of 14, from {{from}} to {{to}}: change your routine gently.' } as LText,
  habits: { en: 'Habits' } as LText,
  habitsNone: { en: 'No habits yet. Add them from any lesson’s Try it today, or in the Habit Tracker in Lesson 19.3.' } as LText,
  habitsTrack: { en: 'Track them in the Habit Tracker' } as LText,
  print: { en: 'Print or save as PDF' } as LText,
  printHint: { en: 'Opens your one-page summary with your full plan after it, ready to print or save.' } as LText,
  saved: { en: 'Saved on this device.' } as LText,
  safety: { en: 'A plan for everyday balance, not treatment. If you are pregnant, have a long-term illness or take medicines, show it to your doctor first.' } as LText,
};
/** 19.2 diagram: how the plan fits together, from what you chose to the five parts of the plan. */
export const PLAN_DIAGRAM = {
  inputs: { en: 'What you chose' } as LText,
  inputItems: [
    { en: 'Your type and state' }, { en: 'Your diet and kitchen' }, { en: 'Your wake and sleep times' }, { en: 'Where you live' }, { en: 'Your habits' },
  ] as LText[],
  centre: { en: 'Your plan' } as LText,
  outputs: { en: 'What you get' } as LText,
  outputItems: [
    { en: 'A daily routine' }, { en: 'Seven days of meals' }, { en: 'Practices' }, { en: 'Seasonal changes' }, { en: 'Habits to track' },
  ] as LText[],
  after: { en: 'Print it, follow it, review it each season' } as LText,
};

// ── 19.3 Habit tracker ───────────────────────────────────────────────
export const HABIT_TITLE: LText = { en: 'Habit tracker' };
export type HabitArea = 'agni' | 'sleep' | 'routine' | 'mind';
/** Starter habits, the course's own habits with the same ids and labels as their lessons, so ticks are shared. */
export const STARTER_HABITS: { id: string; lesson: string; area: HabitArea; label: LText }[] = [
  { id: 'hunger-check', lesson: '5.1', area: 'agni', label: { en: 'Rate my hunger before meals' } },
  { id: 'midday-meal', lesson: '3.2', area: 'agni', label: { en: 'Main meal at midday' } },
  { id: 'early-light-dinner', lesson: '10.2', area: 'agni', label: { en: 'Eat a light dinner at least two hours before bed' } },
  { id: 'phone-out-of-bedroom', lesson: '11.3', area: 'sleep', label: { en: 'Phone out of the bedroom an hour before sleep' } },
  { id: 'same-wake-time', lesson: '11.1', area: 'routine', label: { en: 'Wake at the same time every day' } },
  { id: 'warm-water-morning', lesson: '6.3', area: 'routine', label: { en: 'A cup of warm water on waking' } },
  { id: 'morning-move', lesson: '3.3', area: 'routine', label: { en: 'Move within half an hour of waking' } },
  { id: 'six-slow-breaths', lesson: '3.4', area: 'mind', label: { en: 'Six slow breaths' } },
];
export const HABIT_AREAS: Record<HabitArea, LText> = {
  agni: { en: 'Agni' },
  sleep: { en: 'Sleep' },
  routine: { en: 'Routine' },
  mind: { en: 'Mind' },
};
export const HABIT_TEXT = {
  intro: { en: 'Your habits from across the course in one weekly grid. Tick each day you keep one. Streaks count the days in a row, and the note beside each habit is a gentle nudge, not a grade.' } as LText,
  empty: { en: 'No habits yet. Choose one or two to start with: agni, sleep and routine first.' } as LText,
  starters: { en: 'Starter habits' } as LText,
  add: { en: 'Add' } as LText,
  addThis: { en: 'Add: {{habit}}' } as LText,
  inList: { en: 'In your list' } as LText,
  own: { en: 'Your own habit' } as LText,
  ownHint: { en: 'Small and specific works best, such as: a ten-minute walk after dinner.' } as LText,
  addOwn: { en: 'Add my habit' } as LText,
  week: { en: 'Week of {{from}} to {{to}}' } as LText,
  prevWeek: { en: 'Previous week' } as LText,
  nextWeek: { en: 'Next week' } as LText,
  thisWeek: { en: 'Back to this week' } as LText,
  dayOf: { en: '{{habit}}, {{day}}' } as LText,
  streak: { en: '{{n}} days in a row' } as LText,
  streakOne: { en: '1 day' } as LText,
  streakNone: { en: 'No streak yet' } as LText,
  best: { en: 'best {{n}}' } as LText,
  weekCount: { en: '{{n}} of 7 this week' } as LText,
  anchor: { en: 'After I…' } as LText,
  anchorHint: { en: 'Tie it to something you already do every day, such as: after I brush my teeth.' } as LText,
  anchorShown: { en: 'After I {{anchor}}' } as LText,
  pause: { en: 'Pause' } as LText,
  resume: { en: 'Resume' } as LText,
  remove: { en: 'Remove' } as LText,
  paused: { en: 'Paused habits' } as LText,
  fromLesson: { en: 'From Lesson {{id}}' } as LText,
  future: { en: 'Days still to come cannot be ticked yet.' } as LText,
  note: { en: 'Ticks are shared with the Today page and saved on this device.' } as LText,
  nudge: {
    start: { en: 'Start small: the smallest version of a habit still counts.' },
    today: { en: 'Done today.' },
    keepGoing: { en: 'Keep it going today.' },
    missedOne: { en: 'Missed a day? One missed day does not undo a habit. Pick it up today.' },
    missedMore: { en: 'It has been a few days. Make it smaller, or tie it to something you already do every day.' },
    streak: { en: 'A good run. Keep it easy enough to keep going.' },
    settling: { en: 'Settling in: in one study, new habits took about 66 days on average to become automatic.' },
  } as Record<'start' | 'today' | 'keepGoing' | 'missedOne' | 'missedMore' | 'streak' | 'settling', LText>,
};
/** 19.3 diagram: a ladder of quarter-steps from the old habit to the new one, with a worked example. */
export const QUARTER_DIAGRAM = {
  old: { en: 'Old habit' } as LText,
  next: { en: 'New habit' } as LText,
  steps: [
    { en: 'All old' }, { en: 'A quarter new' }, { en: 'Half and half' }, { en: 'Three quarters new' }, { en: 'All new' },
  ] as LText[],
  example: { en: 'Bedtime, a quarter hour at a time' } as LText,
  times: ['11:30', '11:15', '11:00', '10:45', '10:30'],
  hold: { en: 'Hold each step until it feels ordinary' } as LText,
};

// ── 19.4 Final exam and certificate ──────────────────────────────────
export const EXAM_TITLE: LText = { en: 'Final exam' };
export const EXAM_TEXT = {
  intro: { en: '40 questions from every level of the course, in proportion to its lessons. You need 28 right, 70%, to pass. There is no clock, and you can retake it any time with a fresh draw.' } as LText,
  start: { en: 'Start the exam' } as LText,
  resume: { en: 'Carry on with your exam' } as LText,
  resumeHint: { en: 'You have an exam under way in this tab: {{done}} of {{n}} answered.' } as LText,
  discard: { en: 'Start a fresh draw instead' } as LText,
  loading: { en: 'Drawing questions from every level…' } as LText,
  loadFailed: { en: 'The questions could not be loaded. Check your connection and try again.' } as LText,
  retry: { en: 'Try again' } as LText,
  stale: { en: 'The course’s questions have changed since this exam was started, so it cannot go on. Start a new one.' } as LText,
  question: { en: 'Question {{i}} of {{n}}' } as LText,
  level: { en: 'Level {{n}}: {{name}}' } as LText,
  next: { en: 'Next question' } as LText,
  back: { en: 'Previous question' } as LText,
  finish: { en: 'Finish and see my result' } as LText,
  saved: { en: 'Your answers are kept in this tab until you finish.' } as LText,
  passed: { en: 'Passed: {{correct}} of {{total}}, {{percent}}%.' } as LText,
  failed: { en: 'Not this time: {{correct}} of {{total}}, {{percent}}%. You need {{need}} to pass.' } as LText,
  passedMore: { en: 'Well done. Your certificate is ready to make.' } as LText,
  failedMore: { en: 'Read the explanations below, revise the levels with the lowest scores, and try again with a fresh draw.' } as LText,
  byLevel: { en: 'By level' } as LText,
  levelScore: { en: '{{correct}} of {{total}}' } as LText,
  review: { en: 'Every question, with its explanation' } as LText,
  right: { en: 'right' } as LText,
  wrong: { en: 'not right' } as LText,
  retake: { en: 'Take a fresh exam' } as LText,
  certificate: { en: 'Make your certificate' } as LText,
  attempts: { en: 'Your attempts' } as LText,
  attempt: { en: '{{date}}: {{correct}} of {{total}}' } as LText,
  pass: { en: 'passed' } as LText,
  fail: { en: 'not passed' } as LText,
};
export const CERT_TITLE: LText = { en: 'Certificate' };
export const CERT_TEXT = {
  locked: { en: 'Pass the final exam to unlock your certificate.' } as LText,
  name: { en: 'Your name, as it should appear' } as LText,
  make: { en: 'Make my certificate' } as LText,
  update: { en: 'Change the name' } as LText,
  made: { en: 'Your certificate is ready.' } as LText,
  heading: { en: 'Certificate of completion' } as LText,
  certifies: { en: 'This is to record that' } as LText,
  completed: { en: 'has completed Svastha: Learn Ayurveda, Step by Step' } as LText,
  scope: { en: 'seven levels, 19 modules and 83 lessons, with the final exam' } as LText,
  date: { en: 'Date' } as LText,
  serial: { en: 'Serial' } as LText,
  disclaimer: { en: 'Svastha is an educational course; this is not a professional or medical qualification.' } as LText,
  noServer: { en: 'There is no verification server. The serial is made on this device from the date and your name, so no one else can look it up.' } as LText,
  png: { en: 'Download as PNG' } as LText,
  making: { en: 'Making your image…' } as LText,
  pngFailed: { en: 'The image could not be made in this browser. Use Print or save as PDF instead.' } as LText,
  pdf: { en: 'Print or save as PDF' } as LText,
  open: { en: 'Open the printable certificate' } as LText,
  printHint: { en: 'In the print dialogue, choose landscape and Save as PDF.' } as LText,
  back: { en: 'Back to Lesson 19.4' } as LText,
  alt: { en: 'Certificate of completion for {{name}}, dated {{date}}, serial {{serial}}.' } as LText,
};
/** 19.4 diagram: the parts of the certificate, labelled. */
export const CERT_DIAGRAM = {
  title: { en: 'Title' } as LText,
  name: { en: 'Your name' } as LText,
  what: { en: 'What you completed' } as LText,
  date: { en: 'The date' } as LText,
  serial: { en: 'A serial made on your device' } as LText,
  seal: { en: 'The seal' } as LText,
  line: { en: 'Not a professional or medical qualification' } as LText,
  sample: { en: 'Your Name' } as LText,
};

// ── The Module 19 cheat sheet: my plan, on its own page ─────────────
export const SHEET_TEXT = {
  title: { en: 'My plan' } as LText,
  forLabel: { en: 'For {{who}}' } as LText,
  noPlan: { en: 'Your full plan prints here: open the Plan Generator in Lesson 19.2 to make it yours.' } as LText,
  open: { en: 'Open the Plan Generator' } as LText,
  foot: { en: 'From the Svastha plan generator, saved on this device.' } as LText,
};
