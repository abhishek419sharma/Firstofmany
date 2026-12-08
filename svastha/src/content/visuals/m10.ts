/**
 * Text for Module 10's interactives and diagrams: the dosha clock, the three-part stomach and the meal-timing planner,
 * Charaka's eight factors with three meals to judge, the combination chart and checker, the place setting, the mindful
 * bite and fasting by dosha. Plain text throughout (checked in app-text.test.ts). The combination verdicts come from
 * the food database (content/foods/pairings.ts), which loads only with the checker.
 */
import type { Dosha, LText } from '../schema';
import type { MealFlag } from '@/engine/meals';

// ── 10.1 The dosha clock ──────────────────────────────────────────────
export const CLOCK_EXPLORER_TITLE: LText = { en: 'Live dosha clock' };

/** The diagram: the modern clock outside, the classical thirds of a long summer day inside. */
export const CLOCK_OVERLAY = {
  modern: { en: 'Outer ring: the modern four-hour clock' } as LText,
  classical: { en: 'Inner ring: the classical thirds, summer day' } as LText,
  sunrise: { en: 'Sunrise 5:00' } as LText,
  sunset: { en: 'Sunset 19:30' } as LText,
};

/** What each period suits, by day and by night (the table in Lesson 10.1; modern teaching built on the clock). */
export const PERIOD_GUIDE: Record<Dosha, Record<'day' | 'night', { name: LText; good: LText; easy: LText }>> = {
  kapha: {
    day: { name: { en: 'Kapha morning' }, good: { en: 'Waking before it begins, exercise, a light breakfast' }, easy: { en: 'Sleeping in, a heavy breakfast' } },
    night: { name: { en: 'Kapha evening' }, good: { en: 'A light, early dinner, winding down, falling asleep' }, easy: { en: 'Heavy late meals, bright screens' } },
  },
  pitta: {
    day: { name: { en: 'Pitta midday' }, good: { en: 'The main meal of the day, focused work' }, easy: { en: 'Skipping lunch' } },
    night: { name: { en: 'Pitta night' }, good: { en: 'Being asleep while the body digests and repairs' }, easy: { en: 'Working, snacking, chasing a second wind' } },
  },
  vata: {
    day: { name: { en: 'Vata afternoon' }, good: { en: 'Creative work, talking things through, a short walk, a warm drink' }, easy: { en: 'Cold snacks, rushing, too much coffee' } },
    night: { name: { en: 'Vata before dawn' }, good: { en: 'Deep rest, then waking in its last part' }, easy: { en: 'Staying up through it' } },
  },
};

export const CLOCK_EXPLORER_TEXT = {
  time: { en: 'Time on the clock' } as LText,
  now: { en: 'Now' } as LText,
  live: { en: 'Showing the time now.' } as LText,
  drag: { en: 'Drag the hand round the dial, or use the slider.' } as LText,
  at: { en: 'At {{time}}' } as LText,
  span: { en: '{{from}} to {{to}}' } as LText,
  good: { en: 'Good for' } as LText,
  easy: { en: 'Go easy on' } as LText,
  model: { en: 'The suggestions are modern teaching built on the clock; the periods themselves follow the Ashtanga Hridayam.' } as LText,
};

// ── 10.2 The three-part stomach and the meal-timing planner ───────────
export const STOMACH_DIAGRAM = {
  food: { en: 'One part solid food' } as LText,
  liquid: { en: 'One part liquid' } as LText,
  space: { en: 'One part left for the doshas' } as LText,
  spaceNote: { en: 'room for digestion to work' } as LText,
  gauge: { en: 'Stop here: light, satisfied, not full' } as LText,
  source: { en: 'Charaka Samhita, Vimanasthana ch. 2' } as LText,
};

export const PLANNER_TITLE: LText = { en: 'Meal-timing planner' };

export const PLANNER_TEXT = {
  wake: { en: 'I wake up at' } as LText,
  sleep: { en: 'I go to sleep at' } as LText,
  timedFor: { en: 'Timings for' } as LText,
  general: { en: 'General' } as LText,
  saved: { en: 'Your wake and sleep times are saved on this device and printed on the Module 10 cheat sheet.' } as LText,
  day: { en: 'Your day' } as LText,
  wakeUp: { en: 'Wake up' } as LText,
  breakfast: { en: 'Breakfast' } as LText,
  lunch: { en: 'Lunch, the main meal' } as LText,
  snack: { en: 'A warm drink or a small snack' } as LText,
  dinner: { en: 'Dinner, light' } as LText,
  bed: { en: 'Sleep' } as LText,
  overnight: { en: '{{hours}} hours from dinner to breakfast.' } as LText,
  barLabel: { en: 'Your day on the dosha clock: wake up {{wake}}, breakfast {{breakfast}}, lunch {{lunch}}, dinner {{dinner}}, sleep {{sleep}}.' } as LText,
  note: { en: 'Modern teaching built on the dosha clock and on Charaka’s rule to eat once the last meal is digested: let real hunger confirm the times, and keep them regular.' } as LText,
};

export const PLANNER_TIPS: Record<Dosha | 'general', LText> = {
  general: { en: 'Keep the times regular, and let hunger confirm them: eat once the last meal is digested.' },
  vata: { en: 'Regular times matter most for you: eat soon after waking, never skip a meal, and have a warm drink or a small snack in the afternoon.' },
  pitta: { en: 'Do not let lunch slip: a late lunch is when Pitta flares. If you are hungry in the afternoon, have something sweet and cooling.' },
  kapha: { en: 'Breakfast can be small, or wait until you are truly hungry. Skip snacks between meals, and finish dinner at least three and a half hours before bed.' },
};

export const PLANNER_FLAGS: Record<MealFlag, LText> = {
  'late-sleep': { en: 'You go to sleep after 11 pm. Modern teachers suggest being asleep by about 10, before the night’s Pitta period: try moving bedtime 15 minutes earlier every few days.' },
  'short-night': { en: 'These times leave less than seven hours for sleep.' },
  'late-wake': { en: 'You wake more than two hours after sunrise, so the morning meals run late and lunch is pushed past midday.' },
  'late-dinner': { en: 'Dinner still falls after 8 pm. An earlier bedtime would bring it forward.' },
};

/** The personal block on the Module 10 cheat sheet. */
export const SHEET_TEXT = {
  title: { en: 'Your meal times' } as LText,
  basis: { en: 'Waking at {{wake}} and sleeping at {{sleep}}, timed for {{who}}.' } as LText,
  everyone: { en: 'anyone' } as LText,
  change: { en: 'Change them in the meal-timing planner' } as LText,
};

// ── 10.3 Charaka's eight factors ──────────────────────────────────────
export type FactorId = 'prakriti' | 'karana' | 'samyoga' | 'rashi' | 'desha' | 'kala' | 'upayoga' | 'upayokta';

export const FACTORS: { id: FactorId; name: LText; sa: { iast: string; deva: string }; question: LText }[] = [
  { id: 'prakriti', name: { en: 'Nature' }, sa: { iast: 'prakṛti', deva: 'प्रकृति' }, question: { en: 'Is the food heavy or light, hot or cold by nature?' } },
  { id: 'karana', name: { en: 'Processing' }, sa: { iast: 'karaṇa', deva: 'करण' }, question: { en: 'How was it prepared: cooked, chilled, fried, kept?' } },
  { id: 'samyoga', name: { en: 'Combination' }, sa: { iast: 'saṃyoga', deva: 'संयोग' }, question: { en: 'What is it eaten with?' } },
  { id: 'rashi', name: { en: 'Quantity' }, sa: { iast: 'rāśi', deva: 'राशि' }, question: { en: 'How much?' } },
  { id: 'desha', name: { en: 'Place' }, sa: { iast: 'deśa', deva: 'देश' }, question: { en: 'Where is it eaten, and in what climate?' } },
  { id: 'kala', name: { en: 'Time' }, sa: { iast: 'kāla', deva: 'काल' }, question: { en: 'What time of day and season is it, and is the last meal digested?' } },
  { id: 'upayoga', name: { en: 'Rules of eating' }, sa: { iast: 'upayoga-saṃsthā', deva: 'उपयोगसंस्था' }, question: { en: 'Is it eaten warm, calmly, attentively and unhurried?' } },
  { id: 'upayokta', name: { en: 'The eater' }, sa: { iast: 'upayoktā', deva: 'उपयोक्ता' }, question: { en: 'Who is eating: what is their constitution and digestion?' } },
];

/** The diagram's hub and rim. */
export const FACTOR_WHEEL = {
  hub: { en: 'The meal' } as LText,
  rim: { en: 'Whether food helps or harms depends on all eight' } as LText,
};

export type FactorCall = { strike: boolean; why: LText; fix?: LText };
export type FactorMeal = { id: string; name: LText; short: LText; scene: LText; calls: Record<FactorId, FactorCall>; fixed: LText };

export const FACTOR_MEALS: FactorMeal[] = [
  {
    id: 'midnight-biryani',
    name: { en: 'Biryani at midnight' },
    short: { en: 'Midnight biryani' },
    scene: { en: 'Zoya, cramming for an exam in a stuffy hostel room, eats yesterday’s biryani cold from the fridge at 1 am, with a glass of sweet lassi, after a full dinner.' },
    calls: {
      prakriti: { strike: true, why: { en: 'Rice, meat and ghee: heavy by nature.' }, fix: { en: 'If she is truly hungry, something light by nature, such as a cup of warm milk or a few roasted makhana.' } },
      karana: { strike: true, why: { en: 'Cooked a day ago, chilled and eaten cold: heavier still.' }, fix: { en: 'Food eaten fresh and warm, not straight from the fridge.' } },
      samyoga: { strike: true, why: { en: 'A sweet, heavy lassi on top of a heavy plate, and curd at night.' }, fix: { en: 'Warm water or a mild herbal tea instead of the lassi.' } },
      rashi: { strike: true, why: { en: 'A full plate on top of a full dinner.' }, fix: { en: 'A few spoonfuls at most, or nothing.' } },
      desha: { strike: true, why: { en: 'A cramped desk in a stuffy room, among the notes.' }, fix: { en: 'Away from the desk, by an open window.' } },
      kala: { strike: true, why: { en: 'The middle of the night, before dinner is digested, when the body should be resting.' }, fix: { en: 'Save the biryani for tomorrow’s lunch, when digestion is strongest.' } },
      upayoga: { strike: true, why: { en: 'Eaten fast, cold and without attention.' }, fix: { en: 'Five calm minutes, eyes on the food.' } },
      upayokta: { strike: true, why: { en: 'Tired and stressed, with digestion at its lowest.' }, fix: { en: 'Sleep comes first: a rested eater digests far better.' } },
    },
    fixed: { en: 'Leave the biryani for tomorrow’s lunch and go to sleep. If hunger keeps her awake, a cup of warm milk, sipped slowly away from the desk, is plenty.' },
  },
  {
    id: 'desk-lunch',
    name: { en: 'A rushed desk lunch' },
    short: { en: 'Desk lunch' },
    scene: { en: 'Ravi, a software tester in Bengaluru, eats a cheese sandwich straight from the fridge with an iced cola at 2:30 pm, at his desk, answering emails. It takes six minutes.' },
    calls: {
      prakriti: { strike: false, why: { en: 'Bread and cheese are fairly heavy, but an ordinary lunch for a healthy person.' } },
      karana: { strike: true, why: { en: 'Fridge-cold food and an iced drink dampen the digestive fire.' }, fix: { en: 'Take the sandwich out of the fridge an hour earlier, or toast it, and swap the iced cola for warm water.' } },
      samyoga: { strike: false, why: { en: 'Nothing here clashes.' } },
      rashi: { strike: false, why: { en: 'A normal amount for lunch.' } },
      desha: { strike: true, why: { en: 'At the desk, with work in front of him.' }, fix: { en: 'Fifteen minutes away from the desk, outside if he can.' } },
      kala: { strike: true, why: { en: 'Half past two, after the midday peak of digestion has passed.' }, fix: { en: 'Lunch by 1 pm, in the Pitta part of the day.' } },
      upayoga: { strike: true, why: { en: 'Six minutes, eyes on the screen.' }, fix: { en: 'Screen off, and time to chew.' } },
      upayokta: { strike: false, why: { en: 'Ravi is healthy and hungry: the eater is not the problem.' } },
    },
    fixed: { en: 'The same sandwich, warmed or toasted, with warm water instead of iced cola, eaten at 1 pm away from the desk, in fifteen unhurried minutes.' },
  },
  {
    id: 'monsoon-lassi',
    name: { en: 'Sweet lassi on a monsoon evening' },
    short: { en: 'Monsoon lassi' },
    scene: { en: 'Meera, a Kapha type in Mumbai, has a large glass of cold, sweet lassi and a plate of fried pakoras at 7 pm on a wet July evening, sitting quietly on her balcony to watch the rain.' },
    calls: {
      prakriti: { strike: true, why: { en: 'Thick curd and fried batter: both heavy by nature.' }, fix: { en: 'Lighter foods, such as roasted chana or a bowl of clear soup.' } },
      karana: { strike: true, why: { en: 'The lassi is chilled and the pakoras deep-fried.' }, fix: { en: 'Thin, spiced buttermilk at room temperature, and something roasted rather than fried.' } },
      samyoga: { strike: false, why: { en: 'Lassi with pakoras is not one of the classical clashes.' } },
      rashi: { strike: false, why: { en: 'One glass and a small plate: a moderate amount.' } },
      desha: { strike: true, why: { en: 'Damp, humid Mumbai, where heavy food weighs more.' }, fix: { en: 'In a damp place, choose drier, lighter food.' } },
      kala: { strike: true, why: { en: 'Evening, in the rainy season, when digestion, already tired from the summer, is said to weaken further (Module 12).' }, fix: { en: 'Have any curd at lunch, not in the evening.' } },
      upayoga: { strike: false, why: { en: 'Calm, unhurried and attentive: the rules of eating are well kept.' } },
      upayokta: { strike: true, why: { en: 'A Kapha type, for whom cold, heavy, sweet food adds up quickest.' }, fix: { en: 'Warm, light and spiced food suits Kapha best.' } },
    },
    fixed: { en: 'A cup of ginger tea or warm, thin spiced buttermilk, with a small bowl of roasted chana, still on the balcony, still watching the rain.' },
  },
];

export const FACTORS_TITLE: LText = { en: 'Eight factors wheel' };

export const FACTORS_TEXT = {
  meal: { en: 'Meal' } as LText,
  ask: { en: 'For each factor, decide: does it help this meal, or is it a strike against it?' } as LText,
  fine: { en: 'Fine' } as LText,
  strike: { en: 'A strike' } as LText,
  right: { en: 'Right.' } as LText,
  notQuite: { en: 'Not quite.' } as LText,
  isStrike: { en: 'A strike:' } as LText,
  isFine: { en: 'Fine:' } as LText,
  progress: { en: '{{done}} of 8 factors judged, {{right}} correctly. Strikes found: {{strikes}}.' } as LText,
  fixIt: { en: 'Fix this meal' } as LText,
  fixed: { en: 'The meal, fixed' } as LText,
  fix: { en: 'Fix:' } as LText,
  again: { en: 'Start again' } as LText,
  wheel: { en: 'The eight factors for {{meal}}: {{strikes}} strikes found so far, {{left}} factors still to judge.' } as LText,
  wheelFixed: { en: 'The eight factors for {{meal}}, all fixed.' } as LText,
};

// ── 10.4 Incompatible foods ───────────────────────────────────────────
/** The small food pictures the combination chart uses. */
export type ComboGlyph = 'fish' | 'milk' | 'sour' | 'honey' | 'ghee' | 'flame' | 'curd' | 'moon' | 'banana' | 'fruit' | 'egg' | 'melon' | 'plate';

export const COMBO_CHART = {
  classical: { en: 'Classical: Charaka' } as LText,
  modern: { en: 'Modern teaching' } as LText,
  research: { en: 'Research: little or no evidence either way' } as LText,
  equal: { en: 'equal amounts' } as LText,
  items: {
    classical: [
      { a: 'fish', b: 'milk', name: { en: 'Fish with milk' }, kind: { en: 'potency clash' } },
      { a: 'sour', b: 'milk', name: { en: 'Sour things with milk' }, kind: { en: 'combination clash' } },
      { a: 'honey', b: 'ghee', name: { en: 'Honey and ghee, equal' }, kind: { en: 'quantity clash' } },
      { a: 'honey', b: 'flame', name: { en: 'Heated honey' }, kind: { en: 'processing clash' } },
      { a: 'curd', b: 'moon', name: { en: 'Curd at night' }, kind: { en: 'time clash' } },
    ],
    modern: [
      { a: 'banana', b: 'milk', name: { en: 'Banana with milk' } },
      { a: 'curd', b: 'fruit', name: { en: 'Yogurt with fruit' } },
      { a: 'egg', b: 'milk', name: { en: 'Eggs with milk' } },
      { a: 'melon', b: 'plate', name: { en: 'Melons with other food' } },
    ],
  } as { classical: { a: ComboGlyph; b: ComboGlyph; name: LText; kind: LText }[]; modern: { a: ComboGlyph; b: ComboGlyph; name: LText }[] },
};

export const CHECKER_TITLE: LText = { en: 'Food combination checker' };

export const CHECKER_TEXT = {
  add: { en: 'Add a food' } as LText,
  placeholder: { en: 'Milk, banana, honey…' } as LText,
  noMatch: { en: 'No food by that name. Try another word.' } as LText,
  quick: { en: 'Or tap one' } as LText,
  chosen: { en: 'Your foods' } as LText,
  empty: { en: 'No foods yet.' } as LText,
  remove: { en: 'Remove {{food}}' } as LText,
  full: { en: 'Four foods at most: remove one to add another.' } as LText,
  when: { en: 'Eaten at' } as LText,
  breakfast: { en: 'Breakfast' } as LText,
  lunch: { en: 'Lunch' } as LText,
  dinner: { en: 'Dinner' } as LText,
  heated: { en: 'The honey is heated or cooked' } as LText,
  examples: { en: 'Try an example' } as LText,
  clear: { en: 'Clear' } as LText,
  result: { en: 'What the tradition says' } as LText,
  pick: { en: 'Pick two to four foods to check them.' } as LText,
  none: { en: 'Nothing here that the tradition keeps apart.' } as LText,
  avoided: { en: 'Traditionally avoided' } as LText,
  goEasy: { en: 'Go easy' } as LText,
  between: { en: '{{a}} with {{b}}' } as LText,
  evidenceNone: { en: 'Research: no good evidence either way.' } as LText,
  evidenceLimited: { en: 'Research: limited evidence.' } as LText,
  instead: { en: 'Instead:' } as LText,
  found: { en: '{{n}} combinations to know about.' } as LText,
  foundOne: { en: 'One combination to know about.' } as LText,
  note: { en: 'Research has not shown harm from any of these combinations: they are traditional advice, not warnings. If one bothers you, try the foods at different meals.' } as LText,
};

/** Foods offered as one-tap buttons. */
export const CHECKER_QUICK = ['milk', 'yogurt', 'banana', 'berries', 'honey', 'ghee', 'sea-fish', 'eggs', 'watermelon', 'white-rice'];

export const CHECKER_EXAMPLES: { id: string; name: LText; foods: string[]; meal: 'breakfast' | 'lunch' | 'dinner'; heated?: boolean }[] = [
  { id: 'smoothie', name: { en: 'Priya’s smoothie' }, foods: ['banana', 'berries', 'yogurt', 'milk'], meal: 'breakfast' },
  { id: 'fish-milk', name: { en: 'Fish curry and a glass of milk' }, foods: ['sea-fish', 'white-rice', 'milk'], meal: 'lunch' },
  { id: 'honey-tea', name: { en: 'Honey stirred into boiling tea' }, foods: ['honey', 'black-tea'], meal: 'breakfast', heated: true },
  { id: 'raita-dinner', name: { en: 'Cucumber raita at dinner' }, foods: ['yogurt', 'cucumber', 'white-rice'], meal: 'dinner' },
];

// ── 10.5 Fasting and mindful eating ───────────────────────────────────
export const PLACE_SETTING = {
  rules: [
    { en: 'Warm' }, { en: 'A little ghee' }, { en: 'The right amount' }, { en: 'After the last meal is digested' }, { en: 'Nothing that clashes' },
    { en: 'A pleasant place, everything at hand' }, { en: 'Neither too fast nor too slowly' }, { en: 'No talking or laughing while chewing' },
    { en: 'With attention' }, { en: 'Knowing what suits you' },
  ] as LText[],
  source: { en: 'Charaka Samhita, Vimanasthana ch. 1' } as LText,
};

export const MINDFUL_TITLE: LText = { en: 'Mindful bite' };

export const MINDFUL_STEPS: { id: string; seconds: number; title: LText; text: LText }[] = [
  { id: 'settle', seconds: 30, title: { en: 'Settle' }, text: { en: 'Sit down with your food in front of you. Put the phone away, and take three slow breaths.' } },
  { id: 'look', seconds: 30, title: { en: 'Look' }, text: { en: 'Take one small bite on your spoon or fingers. Look at its colours, shapes and textures as if you had never seen it before.' } },
  { id: 'smell', seconds: 30, title: { en: 'Smell' }, text: { en: 'Bring it close and breathe in. Notice whether your mouth begins to water: digestion starts here.' } },
  { id: 'taste', seconds: 30, title: { en: 'First taste' }, text: { en: 'Rest it on your tongue without chewing. Which tastes arrive first: sweet, sour, salty, pungent, bitter or astringent?' } },
  { id: 'chew', seconds: 90, title: { en: 'Chew slowly' }, text: { en: 'Chew slowly, until the food is smooth. Notice how the taste and the texture change as you chew.' } },
  { id: 'swallow', seconds: 30, title: { en: 'Swallow' }, text: { en: 'Swallow, and notice the warmth go down. Rest your hands for a moment before the next bite.' } },
  { id: 'check', seconds: 60, title: { en: 'Check in' }, text: { en: 'How hungry are you now, from one to ten? Carry this pace into the rest of the meal, and stop while you still feel light.' } },
];

export const MINDFUL_TEXT = {
  start: { en: 'Start' } as LText,
  pause: { en: 'Pause' } as LText,
  resume: { en: 'Resume' } as LText,
  restart: { en: 'Start again' } as LText,
  next: { en: 'Next step' } as LText,
  step: { en: 'Step {{n}} of {{total}}' } as LText,
  left: { en: '{{time}} left in this step' } as LText,
  total: { en: '{{time}} left in all' } as LText,
  ready: { en: 'Five minutes, seven steps. Have a little food ready, then press Start.' } as LText,
  done: { en: 'Done. That is how slowly a bite can be eaten: try the first three bites of every meal this way.' } as LText,
  steps: { en: 'The steps' } as LText,
};

export const FASTING_TITLE: LText = { en: 'Fasting by dosha' };

export const FASTING_CHECKS: { id: string; text: LText; ask?: boolean }[] = [
  { id: 'pregnant', text: { en: 'I am pregnant or breastfeeding' } },
  { id: 'diabetes', text: { en: 'I take medicine for diabetes, or another medicine that lowers blood sugar' } },
  { id: 'underweight', text: { en: 'I am underweight, or losing weight without trying' } },
  { id: 'young', text: { en: 'I am under 18' } },
  { id: 'eating-disorder', text: { en: 'I have, or have had, an eating disorder' } },
  { id: 'illness', text: { en: 'I have a long-term illness, or take medicines every day' }, ask: true },
];

export const FASTING_TEXT = {
  check: { en: 'Tick any that apply to you. The guide opens once you have answered.' } as LText,
  checks: { en: 'Safety check' } as LText,
  noneApply: { en: 'None of these apply to me' } as LText,
  continue: { en: 'Show me the guide' } as LText,
  stopTitle: { en: 'Please do not fast' } as LText,
  stopText: { en: 'Fasting is not safe for you. You can still lighten your meals gently: regular meals, a dinner that is early and not too heavy, and Charaka’s rules of eating.' } as LText,
  askTitle: { en: 'Ask your doctor first' } as LText,
  askText: { en: 'With a long-term illness or daily medicines, check with your doctor before you change when or how much you eat. Until then, keep your meals regular and follow the rules of eating.' } as LText,
  forDosha: { en: 'Show the guide for' } as LText,
  fit: { en: 'How fasting suits {{dosha}}' } as LText,
  how: { en: 'Gentle ways to lighten' } as LText,
  stop: { en: 'Stop and eat if you feel' } as LText,
  stopSigns: { en: 'dizzy, shaky, faint, very weak or unwell, or if a headache builds.' } as LText,
  breakWith: { en: 'Break the fast with' } as LText,
  again: { en: 'Change my answers' } as LText,
  note: { en: 'Modern teaching, built on Charaka’s rule that lightening must never harm strength. Nothing here goes beyond a light day or an early dinner.' } as LText,
};

export const FASTING_BY_DOSHA: Record<Dosha, { fit: LText; how: LText[]; breakWith: LText }> = {
  kapha: {
    fit: { en: 'Kapha usually gains most from lightening.' },
    how: [
      { en: 'An early, light dinner, leaving a long gap until breakfast' },
      { en: 'One day a week of simple meals: khichdi, soup and cooked vegetables' },
      { en: 'No snacks between meals' },
    ],
    breakWith: { en: 'warm water with a slice of ginger, then a light, warm meal.' },
  },
  pitta: {
    fit: { en: 'Pitta does better with lighter meals than with no meals.' },
    how: [
      { en: 'Keep every meal, but make dinner small and early' },
      { en: 'A day of simple, cooling meals: rice with mung dal, and cooked greens' },
      { en: 'Never skip lunch' },
    ],
    breakWith: { en: 'something sweet and cooling, such as a ripe fruit or coconut water.' },
  },
  vata: {
    fit: { en: 'Fasting rarely suits Vata.' },
    how: [
      { en: 'Do not skip meals: eat warm, simple food at regular times' },
      { en: 'To lighten, make dinner early and soupy' },
      { en: 'Sip warm water through the day' },
    ],
    breakWith: { en: 'a warm, soupy meal with a little ghee.' },
  },
};
