/**
 * Text for Module 11's interactives and diagrams: the ideal day as a ring and your own day against the dosha clock,
 * the morning strip and the abhyanga guide, the evening lamps and the wind-down planner, and the routine builder with
 * its timeline, the cheat-sheet block and the summary in My Ayurveda. Plain text throughout (checked in
 * app-text.test.ts). The times themselves come from engine/routine.ts.
 */
import type { Dosha, LText } from '../schema';
import type { DayCheckId, DayPart, PracticeId, WindDownFlag } from '@/engine/routine';

// ── 11.1 The ideal day ────────────────────────────────────────────────
/** The ring: the modern dosha clock with the classical day laid over it, numbered, with a key underneath. */
export const IDEAL_DAY_RING = {
  marks: [
    { id: 'wake', at: 330, text: { en: 'Up before sunrise' } as LText },
    { id: 'morning', at: 375, text: { en: 'Cleanse, oil, move, bathe' } as LText },
    { id: 'work', at: 600, text: { en: 'Focused work' } as LText },
    { id: 'lunch', at: 750, text: { en: 'Main meal, then a short walk' } as LText },
    { id: 'afternoon', at: 960, text: { en: 'Lighter tasks, a warm drink' } as LText },
    { id: 'dinner', at: 1110, text: { en: 'Light, early dinner' } as LText },
    { id: 'wind-down', at: 1260, text: { en: 'Lights low, screens off' } as LText },
    { id: 'sleep', at: 1320, text: { en: 'Asleep by about 10' } as LText },
  ],
  sunrise: { en: 'Sunrise' } as LText,
  sunset: { en: 'Sunset' } as LText,
  noon: { en: 'Noon' } as LText,
  midnight: { en: 'Midnight' } as LText,
  centre: { en: 'One day' } as LText,
  key: { en: 'The day, in order' } as LText,
};

export const DAY_TITLE: LText = { en: 'Your day vs the dosha clock' };

export const DAY_TEXT = {
  intro: { en: 'Enter a usual weekday. Each time is checked against the dosha clock for today’s sunrise and sunset.' } as LText,
  wake: { en: 'I wake up at' } as LText,
  exercise: { en: 'I exercise at' } as LText,
  noExercise: { en: 'I do not exercise on most days' } as LText,
  mainMeal: { en: 'My biggest meal is at' } as LText,
  dinner: { en: 'I finish dinner at' } as LText,
  screens: { en: 'I put screens away at' } as LText,
  sleep: { en: 'I fall asleep at' } as LText,
  ringLabel: { en: 'Your day on the dosha clock: {{with}} with it, {{close}} close, {{against}} against it.' } as LText,
  with: { en: 'With the clock' } as LText,
  close: { en: 'Close' } as LText,
  against: { en: 'Against the clock' } as LText,
  score: { en: '{{with}} of 6 with the clock' } as LText,
  sun: { en: 'Today: sunrise {{sunrise}}, midday {{noon}}, sunset {{sunset}}.' } as LText,
  none: { en: 'None' } as LText,
  choose: { en: 'Choose one change to start with' } as LText,
  chooseHint: { en: 'One change kept for a few weeks does more than six changes dropped by Friday.' } as LText,
  allWith: { en: 'Your day already flows with the clock. Keep the times steady, weekends included: regular hours matter as much as the hours themselves.' } as LText,
  add: { en: 'Add it to my habits' } as LText,
  added: { en: 'Added to your habits.' } as LText,
  inHabits: { en: 'This one is already in your habits.' } as LText,
  note: { en: 'The verdicts follow the classical routine and the modern teaching built on the dosha clock. They are guides, not rules: shift work, small children and long winters all bend them.' } as LText,
};

/** Each of the six checks: its name, what each verdict means, and the change to try. */
export const DAY_CHECKS: Record<DayCheckId, { name: LText; with: LText; close: LText; against: LText; change: LText }> = {
  wake: {
    name: { en: 'Waking' },
    with: { en: 'Up by sunrise, in the clear, light last part of the night.' },
    close: { en: 'Within an hour after sunrise: the Kapha morning has begun, but only just.' },
    against: { en: 'Well into the Kapha morning, when the tradition says waking leaves you heavy and slow.' },
    change: { en: 'Wake 15 minutes earlier each week until you are up by sunrise' },
  },
  exercise: {
    name: { en: 'Exercise' },
    with: { en: 'In the morning, where the classical routine puts it and where Kapha’s heaviness most needs moving.' },
    close: { en: 'Exercise at any hour is good. The tradition simply prefers the morning.' },
    against: { en: 'No regular exercise. The texts make it part of every day, and the World Health Organization asks for at least 150 minutes of moderate activity a week.' },
    change: { en: 'A brisk 20-minute walk every morning' },
  },
  'main-meal': {
    name: { en: 'Biggest meal' },
    with: { en: 'Around midday, in Pitta’s time, when digestion is said to be strongest.' },
    close: { en: 'Before sunset but away from midday. Nearer noon suits the clock better.' },
    against: { en: 'After sunset, in the slow Kapha evening, when the tradition says a big meal sits heavily.' },
    change: { en: 'Make lunch the biggest meal of the day' },
  },
  dinner: {
    name: { en: 'Dinner' },
    with: { en: 'Three hours or more before sleep, so the meal is digested before bed.' },
    close: { en: 'Two to three hours before sleep: a little earlier or a little lighter would help.' },
    against: { en: 'Less than two hours before sleep, so you go to bed still digesting.' },
    change: { en: 'Finish dinner three hours before bed' },
  },
  screens: {
    name: { en: 'Screens away' },
    with: { en: 'An hour or more before sleep, so bright light no longer pushes your body clock later.' },
    close: { en: 'Half an hour to an hour before sleep: nearer an hour would help.' },
    against: { en: 'Screens until bedtime. Bright evening light delays the body clock and sleep.' },
    change: { en: 'Screens off an hour before bed' },
  },
  sleep: {
    name: { en: 'Sleep' },
    with: { en: 'Asleep by about 10:30, in the calm Kapha evening.' },
    close: { en: 'Asleep by 11, just as Pitta’s night period begins.' },
    against: { en: 'Asleep after 11, deep in Pitta’s night period, when teachers say a second wind keeps you up.' },
    change: { en: 'Go to bed 15 minutes earlier each week until you are asleep by about 10:30' },
  },
};

// ── 11.2 Morning rituals ──────────────────────────────────────────────
/** The morning strip, in the order of the Ashtanga Hridayam. */
export const MORNING_STRIP = {
  steps: [
    { id: 'wake', text: { en: 'Wake before sunrise' } as LText },
    { id: 'elimination', text: { en: 'Toilet, unhurried' } as LText },
    { id: 'teeth', text: { en: 'Teeth and tongue' } as LText },
    { id: 'nasya', text: { en: 'Nasal drops (optional)' } as LText },
    { id: 'oil-pulling', text: { en: 'Swish oil (optional)' } as LText },
    { id: 'abhyanga', text: { en: 'Warm oil massage' } as LText },
    { id: 'exercise', text: { en: 'Exercise, half effort' } as LText },
    { id: 'bath', text: { en: 'Warm bath' } as LText },
    { id: 'breakfast', text: { en: 'Breakfast, if hungry' } as LText },
  ],
  source: { en: 'In the order of the Ashtanga Hridayam, Sutrasthana ch. 2' } as LText,
};

export const ABHYANGA_TITLE: LText = { en: 'Abhyanga guide' };

/** The safety check before the guide opens. Items marked ask send you to a doctor; the others mean not today. */
export const ABHYANGA_CHECKS: { id: string; text: LText; ask?: boolean }[] = [
  { id: 'fever', text: { en: 'I have a fever, flu or a heavy cold' } },
  { id: 'indigestion', text: { en: 'I have indigestion, or I have just eaten' } },
  { id: 'skin', text: { en: 'I have broken, infected or inflamed skin' } },
  { id: 'pregnant', text: { en: 'I am pregnant' }, ask: true },
  { id: 'condition', text: { en: 'I have a heart, circulation or skin condition' }, ask: true },
];

/** Oil by dosha (Lesson 11.2): sesame is classical; the cooling oils for Pitta are modern teaching. */
export const ABHYANGA_OILS: Record<Dosha, { oil: LText; how: LText; why: LText }> = {
  vata: {
    oil: { en: 'Warm sesame oil, plenty of it' },
    how: { en: 'Slow, steady strokes. Leave the oil on for 15 to 20 minutes before a warm bath.' },
    why: { en: 'Sesame is warming and heavy, the opposite of Vata’s cold and dry. Charaka ranks it first among oils.' },
  },
  pitta: {
    oil: { en: 'Coconut or sunflower oil, barely warm' },
    how: { en: 'Gentle, soothing strokes, and not in the heat of the day.' },
    why: { en: 'Cooling oils for a hot dosha. This is modern teaching; the texts favour sesame for most people.' },
  },
  kapha: {
    oil: { en: 'A little warm sesame or mustard oil, or a dry massage with chickpea flour' },
    how: { en: 'Brisk, vigorous strokes towards the heart, with little oil or none.' },
    why: { en: 'Kapha is already oily and heavy. The Ashtanga Hridayam says a dry powder massage reduces Kapha.' },
  },
};

export type AbhyangaArea = 'head' | 'face' | 'neck' | 'arms' | 'trunk' | 'back' | 'legs' | 'feet';

/** The guided massage: eight areas, 13 minutes in all. The stroke directions are modern teaching. */
export const ABHYANGA_STEPS: { id: AbhyangaArea; seconds: number; title: LText; text: LText }[] = [
  { id: 'head', seconds: 120, title: { en: 'Scalp' }, text: { en: 'Warm a little oil between your palms and rub it into the scalp with your fingertips, in small circles from the crown outwards.' } },
  { id: 'face', seconds: 60, title: { en: 'Ears and face' }, text: { en: 'Rub the ears between finger and thumb, then make small circles at the temples, cheeks and jaw. Keep oil away from your eyes.' } },
  { id: 'neck', seconds: 60, title: { en: 'Neck and shoulders' }, text: { en: 'Long strokes down the sides and back of the neck, then circles over the tops of the shoulders.' } },
  { id: 'arms', seconds: 120, title: { en: 'Arms and hands' }, text: { en: 'Long strokes up and down the upper and lower arm, and circles round the shoulder, elbow and wrist. Finish with the palms and each finger.' } },
  { id: 'trunk', seconds: 120, title: { en: 'Chest and belly' }, text: { en: 'Wide, gentle circles over the chest. On the belly, slow circles that go up your right side, across and down your left, the way the large intestine runs.' } },
  { id: 'back', seconds: 60, title: { en: 'Back and hips' }, text: { en: 'Reach behind you as far as is comfortable: strokes up and down the back, and circles over the hips.' } },
  { id: 'legs', seconds: 120, title: { en: 'Legs' }, text: { en: 'Long strokes on the thighs and shins, and circles round the knees and ankles.' } },
  { id: 'feet', seconds: 120, title: { en: 'Feet' }, text: { en: 'Work oil into the soles with your thumbs, then the heels, the tops of the feet and each toe. The texts single out the feet, with the head and ears.' } },
];

export const ABHYANGA_TEXT = {
  checks: { en: 'Before you start' } as LText,
  check: { en: 'Tick any that apply to you today. The guide opens once you have answered.' } as LText,
  noneApply: { en: 'None of these apply to me' } as LText,
  continue: { en: 'Continue' } as LText,
  stopTitle: { en: 'Skip it today' } as LText,
  stopText: { en: 'Oil massage is for days when you are well and your last meal is digested. Leave it until you have recovered, or try it before a meal.' } as LText,
  askTitle: { en: 'Ask your doctor first' } as LText,
  askText: { en: 'Check with your doctor, or your midwife if you are pregnant, before you start oil massage. If they agree, oiling just the feet is a gentle place to begin.' } as LText,
  again: { en: 'Change my answers' } as LText,
  oilFor: { en: 'Oil for' } as LText,
  oilTitle: { en: 'Oil for {{dosha}}' } as LText,
  how: { en: 'How:' } as LText,
  why: { en: 'Why:' } as LText,
  step: { en: 'Step {{n}} of {{total}}' } as LText,
  start: { en: 'Start the timer' } as LText,
  pause: { en: 'Pause' } as LText,
  resume: { en: 'Resume' } as LText,
  back: { en: 'Previous step' } as LText,
  next: { en: 'Next step' } as LText,
  restart: { en: 'Start again' } as LText,
  left: { en: '{{time}} left on this step' } as LText,
  total: { en: '{{time}} left in all' } as LText,
  ready: { en: 'Sit somewhere warm on an old towel, with the oil warmed in a cup of hot water. Test a drop on your wrist: it should feel pleasantly warm, never hot.' } as LText,
  done: { en: 'Done. Rest for 10 to 15 minutes while the oil soaks in, then take a warm bath or shower. Wipe your soles before you walk.' } as LText,
  figure: { en: 'Where to massage now: {{area}}. Long strokes on the limbs, circles on the joints.' } as LText,
  note: { en: 'The stroke directions are modern teaching. The texts say only to oil the body every day, above all the head, ears and feet.' } as LText,
};

// ── 11.3 Into the night ───────────────────────────────────────────────
/** The evening as lamps being lowered, from sunset to sleep. */
export const EVENING_LAMPS = {
  stops: [
    { id: 'sunset', at: 1110, text: { en: 'Sunset: lamps lit' } as LText },
    { id: 'dinner', at: 1140, text: { en: 'Light dinner' } as LText },
    { id: 'walk', at: 1185, text: { en: 'A short walk' } as LText },
    { id: 'screens', at: 1260, text: { en: 'Screens off' } as LText },
    { id: 'low', at: 1275, text: { en: 'Lamps low, a warm drink' } as LText },
    { id: 'feet', at: 1305, text: { en: 'Oil the feet' } as LText },
    { id: 'sleep', at: 1320, text: { en: 'Lights out' } as LText },
  ],
  brighter: { en: 'Brighter' } as LText,
  dimmer: { en: 'Dimmer' } as LText,
};

export const WIND_DOWN_TITLE: LText = { en: 'Evening wind-down planner' };

/** The cards, with how long each usually takes. All modern suggestions built on the classical evening. */
export const WIND_DOWN_CARDS: { id: string; minutes: number; text: LText; note: LText }[] = [
  { id: 'screens-off', minutes: 5, text: { en: 'Screens off and out of the bedroom' }, note: { en: 'Charge the phone in another room and use a simple alarm clock.' } },
  { id: 'dim-lights', minutes: 5, text: { en: 'Dim the lights' }, note: { en: 'Low lamps with warm bulbs instead of bright ceiling lights.' } },
  { id: 'tidy', minutes: 10, text: { en: 'Set out tomorrow' }, note: { en: 'Clothes, bag and a short list, so tomorrow stops running through your head.' } },
  { id: 'shower', minutes: 15, text: { en: 'Warm bath or shower' }, note: { en: 'Best one to two hours before sleep: as the body cools afterwards, sleep comes more easily.' } },
  { id: 'warm-drink', minutes: 10, text: { en: 'A warm drink, no caffeine' }, note: { en: 'Warm milk is the traditional choice; a herbal tea works too.' } },
  { id: 'foot-massage', minutes: 10, text: { en: 'Oil your feet' }, note: { en: 'A little warm oil rubbed into the soles: the classical foot massage, padabhyanga.' } },
  { id: 'stretch', minutes: 10, text: { en: 'Gentle stretches' }, note: { en: 'Slow and easy. Save hard exercise for the morning.' } },
  { id: 'read', minutes: 20, text: { en: 'Read a printed book' }, note: { en: 'Paper under a warm lamp, not a backlit screen.' } },
  { id: 'journal', minutes: 10, text: { en: 'Write a few lines' }, note: { en: 'Three good things from today, or whatever is on your mind.' } },
  { id: 'talk', minutes: 15, text: { en: 'Talk with family' }, note: { en: 'Quiet conversation, not the news or work.' } },
  { id: 'breathe', minutes: 5, text: { en: 'Slow breathing' }, note: { en: 'In bed with the lights out: breathe in for four, out for six.' } },
  { id: 'prayer', minutes: 10, text: { en: 'Prayer or quiet sitting' }, note: { en: 'A few minutes of stillness, in whatever form suits you.' } },
];

/** The wind-down offered first: an hour, screens off at the start. */
export const WIND_DOWN_SUGGESTED = ['screens-off', 'shower', 'warm-drink', 'foot-massage', 'read'];

export const WIND_DOWN_TEXT = {
  sleep: { en: 'I want to be asleep at' } as LText,
  yours: { en: 'Your wind-down' } as LText,
  empty: { en: 'Add cards from the list below to build your wind-down.' } as LText,
  cards: { en: 'Cards to add' } as LText,
  allUsed: { en: 'Every card is in your wind-down.' } as LText,
  add: { en: 'Add {{card}}' } as LText,
  remove: { en: 'Remove {{card}}' } as LText,
  up: { en: 'Move {{card}} earlier' } as LText,
  down: { en: 'Move {{card}} later' } as LText,
  minutes: { en: '{{n}} min' } as LText,
  total: { en: '{{n}} minutes, from {{start}} to sleep at {{sleep}}' } as LText,
  barLabel: { en: 'Your wind-down from {{start}} to sleep at {{sleep}}: {{steps}}.' } as LText,
  good: { en: 'A good wind-down: about an hour, screens off first, and sleep at a sensible hour.' } as LText,
  save: { en: 'Save as my wind-down' } as LText,
  saved: { en: 'Saved. It is on your Module 11 cheat sheet and in My Ayurveda.' } as LText,
  isSaved: { en: 'This is your saved wind-down.' } as LText,
  reset: { en: 'Start from the suggestion' } as LText,
  note: { en: 'The cards are modern suggestions built on the classical evening: a light dinner, a quiet mind, oil on the feet and sleep early in the night.' } as LText,
};

export const WIND_DOWN_FLAGS: Record<WindDownFlag, LText> = {
  short: { en: 'Under 45 minutes. Most people need about an hour to unwind: add a card or two.' },
  long: { en: 'Over an hour and a half. A long routine is hard to keep: drop a card or two.' },
  'no-screens-off': { en: 'No screens-off card. Bright screens late in the evening delay sleep: add it, at the start.' },
  'screens-late': { en: 'Screens go off less than an hour before sleep. Move that card to the start, or add more after it.' },
  'late-sleep': { en: 'Sleep after 11 runs into Pitta’s night period. If you can, set an earlier time.' },
};

// ── 11.4 Your own routine ─────────────────────────────────────────────
export type PracticeTag = 'classical' | 'modern';

/** Every practice in the routine builder: its name, how to do it, where it comes from, and notes by dosha. */
export const PRACTICE_TEXT: Record<PracticeId, { name: LText; how: LText; tag: PracticeTag; dosha?: Partial<Record<Dosha, LText>> }> = {
  wake: {
    name: { en: 'Wake up' }, tag: 'classical',
    how: { en: 'Before sunrise if you can, and at the same time every day.' },
    dosha: {
      vata: { en: 'The same time every day, weekends too: regular hours steady Vata.' },
      pitta: { en: 'Early, but not by cutting sleep short: go to bed in time for seven to nine hours.' },
      kapha: { en: 'The practice that matters most for you: up before six keeps Kapha’s heavy morning from settling in.' },
    },
  },
  water: {
    name: { en: 'Warm water' }, tag: 'modern',
    how: { en: 'A glass of warm water on waking, a later custom said to help the bowels move.' },
    dosha: {
      vata: { en: 'Warm, never cold: it helps a dry, irregular gut.' },
      kapha: { en: 'Warm, perhaps with a slice of fresh ginger.' },
    },
  },
  elimination: {
    name: { en: 'Toilet' }, tag: 'classical',
    how: { en: 'Empty the bladder and bowels without straining, and never hold back a natural urge (Lesson 6.2).' },
  },
  teeth: {
    name: { en: 'Teeth and tongue' }, tag: 'classical',
    how: { en: 'Brush, then scrape the tongue from back to front a few times with a curved metal scraper.' },
  },
  nasya: {
    name: { en: 'Nasal drops' }, tag: 'classical',
    how: { en: 'A drop or two of warm sesame oil, or a prepared nasal oil, in each nostril. Learn it from a practitioner first.' },
    dosha: { vata: { en: 'Often recommended for dry noses and dry, cold weather.' } },
  },
  'oil-pulling': {
    name: { en: 'Oil pulling' }, tag: 'classical',
    how: { en: 'Swish a spoonful of sesame or coconut oil for 5 to 10 minutes, spit it into the bin and rinse. An extra, never instead of brushing.' },
    dosha: { pitta: { en: 'Coconut oil is the usual choice for Pitta.' } },
  },
  abhyanga: {
    name: { en: 'Oil massage' }, tag: 'classical',
    how: { en: 'Warm oil over the whole body, then 10 to 15 minutes to soak in before the bath. Oiling just the head and feet still counts.' },
    dosha: {
      vata: { en: 'Daily, with warm sesame oil: the most important practice for Vata.' },
      pitta: { en: 'Coconut or sunflower oil, gently.' },
      kapha: { en: 'Little oil and brisk strokes, or a dry powder massage instead.' },
    },
  },
  exercise: {
    name: { en: 'Exercise' }, tag: 'classical',
    how: { en: 'To about half your capacity: stop when sweat breaks out on the forehead and under the arms and the mouth turns dry.' },
    dosha: {
      vata: { en: 'Gentle and steady: walking, yoga or swimming, never to exhaustion.' },
      pitta: { en: 'Moderate and not too competitive, away from the midday heat.' },
      kapha: { en: 'Vigorous and daily: you gain the most from it.' },
    },
  },
  bath: {
    name: { en: 'Bath or shower' }, tag: 'classical',
    how: { en: 'Warm water on the body, but only lukewarm on the head: the texts say hot water there weakens the hair and eyes.' },
  },
  quiet: {
    name: { en: 'Quiet time' }, tag: 'modern',
    how: { en: 'A few minutes of prayer, meditation or simply sitting still before the day begins.' },
    dosha: { vata: { en: 'Especially steadying for a busy Vata mind.' } },
  },
  breakfast: {
    name: { en: 'Breakfast' }, tag: 'modern',
    how: { en: 'Light and warm, and once you are hungry.' },
    dosha: {
      vata: { en: 'Do not skip it: something warm and soft, such as porridge.' },
      pitta: { en: 'Do not skip it: hunger makes Pitta sharp and irritable.' },
      kapha: { en: 'Small, or none if you are not hungry.' },
    },
  },
  lunch: {
    name: { en: 'Lunch, the main meal' }, tag: 'modern',
    how: { en: 'The biggest meal of the day, around midday, sitting down and without screens.' },
    dosha: { pitta: { en: 'On time: a late lunch makes Pitta irritable.' } },
  },
  'walk-lunch': {
    name: { en: 'Walk after lunch' }, tag: 'modern',
    how: { en: 'Ten to fifteen easy minutes on your feet after eating.' },
  },
  dinner: {
    name: { en: 'Dinner' }, tag: 'modern',
    how: { en: 'Lighter than lunch, and at least three hours before sleep.' },
    dosha: { kapha: { en: 'Early and light: the meal that matters most for you after breakfast.' } },
  },
  'walk-dinner': {
    name: { en: 'Walk after dinner' }, tag: 'modern',
    how: { en: 'A short, easy stroll after the evening meal.' },
  },
  'wind-down': {
    name: { en: 'Wind-down' }, tag: 'modern',
    how: { en: 'Lights low and screens off about an hour before sleep (Lesson 11.3).' },
    dosha: { pitta: { en: 'Stop work in good time: Pitta finds it hardest to switch off.' } },
  },
  'foot-massage': {
    name: { en: 'Foot massage' }, tag: 'classical',
    how: { en: 'A little warm oil rubbed into the soles before bed: the classical padabhyanga.' },
    dosha: { vata: { en: 'Especially settling when Vata keeps you awake.' } },
  },
  sleep: {
    name: { en: 'Sleep' }, tag: 'modern',
    how: { en: 'In bed in time to be asleep by about 10 or 10:30, at the same time every night.' },
  },
};

export const ROUTINE_TITLE: LText = { en: 'Routine builder' };

export const ROUTINE_TEXT = {
  wake: { en: 'Wake at' } as LText,
  sleep: { en: 'Asleep by' } as LText,
  suggestFor: { en: 'Suggest a routine for' } as LText,
  general: { en: 'Everyone' } as LText,
  suggest: { en: 'Use this suggestion' } as LText,
  suggestDone: { en: 'Suggested routine loaded.' } as LText,
  parts: { morning: { en: 'Morning' }, day: { en: 'Day' }, evening: { en: 'Evening' } } as Record<DayPart, LText>,
  include: { en: 'Include {{practice}}' } as LText,
  time: { en: 'Time for {{practice}}' } as LText,
  fixed: { en: 'Set by your wake and sleep times' } as LText,
  focus: { en: 'Start with this' } as LText,
  focusCount: { en: 'Chosen to start with: {{n}} of 3' } as LText,
  focusFull: { en: 'You have chosen three. Take one off to choose another.' } as LText,
  focusHint: { en: 'Pick up to three practices to start with. Add the rest once those feel automatic.' } as LText,
  forYou: { en: 'For {{dosha}}:' } as LText,
  classical: { en: 'Classical' } as LText,
  modern: { en: 'Modern' } as LText,
  timeline: { en: 'Your routine as a timeline' } as LText,
  save: { en: 'Save my routine' } as LText,
  saved: { en: 'Saved. It is on your Module 11 cheat sheet and in My Ayurveda.' } as LText,
  savedOn: { en: 'Saved on {{date}}.' } as LText,
  unsaved: { en: 'Not saved yet.' } as LText,
  changed: { en: 'You have changes that are not saved.' } as LText,
  addHabits: { en: 'Add my three to habits' } as LText,
  habitsAdded: { en: 'Added to your habits: {{n}}.' } as LText,
  habitsHave: { en: 'Your three are in your habits.' } as LText,
  habitLabel: { en: '{{practice}} at {{time}}' } as LText,
  count: { en: '{{n}} practices' } as LText,
  season: { en: 'Season by season: the texts advise more exercise in the cold months, and less effort and a short afternoon rest in the hot ones. Module 12 adjusts the routine for each season.' } as LText,
  note: { en: 'Suggested times follow the classical order of the morning and your meal plan from Lesson 10.2. Change anything to fit your real day.' } as LText,
};

/** The timeline (diagram 11.4 and the builder). */
export const ROUTINE_TIMELINE = {
  label: { en: 'Your routine from {{wake}} to {{sleep}}: {{items}}.' } as LText,
  focus: { en: 'one of your three' } as LText,
  key: { en: 'Starred: the three to start with' } as LText,
  suggested: { en: 'A suggested routine. Build and save your own in Lesson 11.4.' } as LText,
};

/** The block at the top of the Module 11 cheat sheet. */
export const ROUTINE_SHEET = {
  title: { en: 'My daily routine' } as LText,
  saved: { en: 'Up at {{wake}}, asleep by {{sleep}}. The starred practices are the three to start with.' } as LText,
  suggested: { en: 'A suggested routine for {{who}}, from your wake and sleep times. Save your own in the Routine Builder.' } as LText,
  everyone: { en: 'everyone' } as LText,
  change: { en: 'Change it' } as LText,
  windDown: { en: 'Wind-down' } as LText,
};

/** The summary in My Ayurveda, under Your day. */
export const ROUTINE_SUMMARY = {
  title: { en: 'Your daily routine' } as LText,
  none: { en: 'No routine saved yet. The Routine Builder in Lesson 11.4 turns Module 11 into a day that fits you.' } as LText,
  build: { en: 'Build my routine' } as LText,
  edit: { en: 'Edit my routine' } as LText,
  print: { en: 'Print it' } as LText,
  focus: { en: 'Starting with' } as LText,
  practices: { en: '{{n}} practices, from {{wake}} to {{sleep}}.' } as LText,
  windDown: { en: 'Wind-down from {{time}}: {{steps}}.' } as LText,
};
