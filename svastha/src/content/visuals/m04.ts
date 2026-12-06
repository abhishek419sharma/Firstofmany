/**
 * Text for Module 4's interactives and diagrams: the seven constitution types, three example learners whose
 * state drifts through a year, the full assessment and the dosha profile. Plain text throughout (checked in
 * app-text.test.ts); Sanskrit only in `sa` fields.
 */
import type { ConstitutionType, Dosha, DoshaVector, LText } from '../schema';
import type { Domain } from '@/engine/scoring';

// ── 4.1 Seven-Types Triangle ──────────────────────────────────────────
export type Portrait = {
  name: LText;
  tagline: LText;
  body: LText;
  mind: LText;
  strengths: LText;
  watch: LText;
  steady: LText;
  /** The figure's build, from 0 (slight) to 1 (broad). */
  build: number;
};

export const SEVEN_TYPES_TITLE: LText = { en: 'The seven types' };

export const TYPE_PORTRAITS: Record<ConstitutionType, Portrait> = {
  V: {
    name: { en: 'Vata type' },
    tagline: { en: 'Light, quick and changeable, like the wind.' },
    body: { en: 'A slim, light frame; dry skin and hair; cold hands and feet; an appetite that comes and goes; light, easily broken sleep.' },
    mind: { en: 'Quick to learn and quick to forget; imaginative, enthusiastic and talkative; adapts readily, and worries easily.' },
    strengths: { en: 'Creativity, flexibility, quick understanding and enthusiasm.' },
    watch: { en: 'Dryness, constipation and wind, poor sleep, anxiety, feeling the cold, and exhaustion from doing too much.' },
    steady: { en: 'Warmth, a regular routine, warm and moist cooked food, oil on the skin and enough rest.' },
    build: 0.12,
  },
  P: {
    name: { en: 'Pitta type' },
    tagline: { en: 'Warm, sharp and focused, like a flame.' },
    body: { en: 'A medium, even build; warm, sensitive skin that flushes or freckles; a strong appetite and thirst; sweats easily; hair that may grey or thin early.' },
    mind: { en: 'Sharp, analytical and goal-driven; clear and persuasive in speech; brave, and quick to take the lead.' },
    strengths: { en: 'Focus, courage, strong digestion and decisiveness.' },
    watch: { en: 'Heartburn, rashes and other inflammation, overheating, irritability, perfectionism and burning out.' },
    steady: { en: 'Cooling food and drink, meals on time, shade at midday and time for play with no goal.' },
    build: 0.5,
  },
  K: {
    name: { en: 'Kapha type' },
    tagline: { en: 'Steady, calm and enduring, like the earth.' },
    body: { en: 'A broad, solid frame; smooth, slightly oily skin; thick hair; a steady but mild appetite; deep sleep and good stamina.' },
    mind: { en: 'Calm, patient and kind; slow to learn but long to remember; loyal and steady in what they take on.' },
    strengths: { en: 'Endurance, stability, calm and compassion.' },
    watch: { en: 'Weight gain, slow digestion, congestion, oversleeping, low motivation and holding on to things, or people, too long.' },
    steady: { en: 'Daily vigorous movement, lighter warm and spiced food, early rising and new experiences.' },
    build: 0.9,
  },
  VP: {
    name: { en: 'Vata-Pitta type' },
    tagline: { en: 'Quick and driven: the speed of Vata with the fire of Pitta.' },
    body: { en: 'Usually slim to medium; can feel both the cold and the heat; a strong but irregular appetite; skin that is dry and sensitive.' },
    mind: { en: 'Fast, bright and ambitious; quick to start and keen to finish; can swing between worry and irritation.' },
    strengths: { en: 'Quick thinking, energy and initiative.' },
    watch: { en: 'Burnout, poor sleep, skipped meals, acidity one week and bloating the next, and nervous tension.' },
    steady: { en: 'Regular meals that are warm but not fiery, a calm routine and plenty of rest.' },
    build: 0.3,
  },
  PK: {
    name: { en: 'Pitta-Kapha type' },
    tagline: { en: 'Strong and steady: the fire of Pitta with the stability of Kapha.' },
    body: { en: 'A solid, strong build; good digestion and stamina; warm, slightly oily skin.' },
    mind: { en: 'Focused and steady; determined, practical and self-assured.' },
    strengths: { en: 'Stamina, strength and focus that lasts.' },
    watch: { en: 'Weight gain and heaviness, overheating, stubbornness, and a tendency to overwork or overindulge.' },
    steady: { en: 'Lighter, cooler food (but not iced), regular exercise, and going easy on heavy, oily and salty dishes.' },
    build: 0.72,
  },
  VK: {
    name: { en: 'Vata-Kapha type' },
    tagline: { en: 'Cool and gentle: two doshas that share the cold quality.' },
    body: { en: 'A build that varies from person to person; cool hands and skin; slow or irregular digestion; sensitive to cold, damp weather.' },
    mind: { en: 'Gentle and caring; creative but sometimes hesitant; can swing between restless and sluggish.' },
    strengths: { en: 'Kindness, creativity, and adaptability with a steady core.' },
    watch: { en: 'Feeling cold, poor circulation, slow digestion, constipation and low energy in cold, damp weather.' },
    steady: { en: 'Warmth above all: warm, light, spiced food, a regular routine and gentle movement every day.' },
    build: 0.5,
  },
  VPK: {
    name: { en: 'Three-dosha type' },
    tagline: { en: 'All three doshas in near balance.' },
    body: { en: 'Features of all three; digestion and health are often steady when life is regular.' },
    mind: { en: 'Adaptable, with something of each temperament.' },
    strengths: { en: 'Resilience and balance while routines hold.' },
    watch: { en: 'An imbalance can start from any dosha, so the one the season is raising needs watching.' },
    steady: { en: 'Follow the seasons, keep a regular routine, and notice which dosha rises.' },
    build: 0.55,
  },
};

export const SEVEN_TYPES_TEXT = {
  pick: { en: 'Choose a type' } as LText,
  start: { en: 'Choose a region of the triangle, or a type below, to see its portrait.' } as LText,
  body: { en: 'Body' } as LText,
  mind: { en: 'Mind' } as LText,
  strengths: { en: 'Strengths' } as LText,
  watch: { en: 'Watch out for' } as LText,
  steady: { en: 'What keeps it steady' } as LText,
  you: { en: 'Your result is the dot.' } as LText,
  chart: { en: 'Triangle chart of the seven constitution types' } as LText,
  note: { en: 'Portraits describe tendencies, not rules: most people recognise some traits and not others. No type is better than another.' } as LText,
};

// ── 4.1 diagram: reading a triangle chart ─────────────────────────────
export const TRIANGLE_READING = {
  example: { vata: 50, pitta: 30, kapha: 20 } as DoshaVector,
  title: { en: 'Reading a triangle chart' } as LText,
  point: { en: 'One point' } as LText,
  steps: [
    { en: 'The nearer a corner, the more of that dosha.' },
    { en: 'A corner is 100% of its dosha; the far side, 0%.' },
    { en: 'This point: Vata 50%, Pitta 30%, Kapha 20%.' },
  ] as LText[],
};

// ── 4.2 From Nature to Now ────────────────────────────────────────────
export type LearnerStep = { when: LText; event: LText; now: DoshaVector; why: LText };
export type Learner = { id: string; name: LText; about: LText; nature: DoshaVector; steps: LearnerStep[] };

export const NATURE_TITLE: LText = { en: 'From nature to now' };

export const LEARNERS: Learner[] = [
  {
    id: 'ananya', name: { en: 'Ananya' }, about: { en: 'A Vata-Pitta student in Pune' },
    nature: { vata: 45, pitta: 38, kapha: 17 },
    steps: [
      { when: { en: 'January' }, event: { en: 'A settled term with regular meals' }, now: { vata: 45, pitta: 37, kapha: 18 }, why: { en: 'Life is regular, so her state sits close to her nature.' } },
      { when: { en: 'March' }, event: { en: 'Exams: late nights, skipped meals and worry' }, now: { vata: 57, pitta: 34, kapha: 9 }, why: { en: 'Late nights, skipped meals and worry are light, mobile and dry, so Vata climbs.' } },
      { when: { en: 'May' }, event: { en: 'A hot summer, spicy street food and a family argument' }, now: { vata: 38, pitta: 52, kapha: 10 }, why: { en: 'Heat, chilli and anger are hot and sharp, so Pitta rises above its usual share.' } },
      { when: { en: 'July' }, event: { en: 'Monsoon travel home, with cold drinks on the train' }, now: { vata: 54, pitta: 34, kapha: 12 }, why: { en: 'Travel, cold drinks and the cool, windy rains unsettle Vata again.' } },
      { when: { en: 'September' }, event: { en: 'Back to a routine and warm home food' }, now: { vata: 47, pitta: 37, kapha: 16 }, why: { en: 'Routine and warm food work against Vata’s qualities, so her state drifts back.' } },
      { when: { en: 'December' }, event: { en: 'A steady winter' }, now: { vata: 45, pitta: 38, kapha: 17 }, why: { en: 'Back where she started: her nature never changed, only her state did.' } },
    ],
  },
  {
    id: 'tom', name: { en: 'Tom' }, about: { en: 'A Kapha teacher in Manchester' },
    nature: { vata: 18, pitta: 22, kapha: 60 },
    steps: [
      { when: { en: 'January' }, event: { en: 'Dark, damp days, long sleeps and comfort food' }, now: { vata: 14, pitta: 18, kapha: 68 }, why: { en: 'Cold, damp weather, heavy food and oversleeping are heavy and slow, like Kapha, so it builds.' } },
      { when: { en: 'March' }, event: { en: 'Spring colds and a blocked nose' }, now: { vata: 13, pitta: 16, kapha: 71 }, why: { en: 'Spring loosens the Kapha gathered in winter: congestion and heaviness.' } },
      { when: { en: 'May' }, event: { en: 'Starts cycling to work' }, now: { vata: 20, pitta: 22, kapha: 58 }, why: { en: 'Daily exercise is light, warm and mobile, so Kapha settles back.' } },
      { when: { en: 'July' }, event: { en: 'A hot, busy end of term' }, now: { vata: 20, pitta: 29, kapha: 51 }, why: { en: 'Heat and deadlines lift Pitta a little.' } },
      { when: { en: 'October' }, event: { en: 'A half-term trip abroad, with jet lag' }, now: { vata: 31, pitta: 22, kapha: 47 }, why: { en: 'Flying and broken sleep raise Vata, even in a Kapha person.' } },
      { when: { en: 'December' }, event: { en: 'Home, with a regular routine' }, now: { vata: 18, pitta: 22, kapha: 60 }, why: { en: 'With routine restored, his state returns to his nature.' } },
    ],
  },
  {
    id: 'rahul', name: { en: 'Rahul' }, about: { en: 'A Pitta-Kapha chef in Chennai' },
    nature: { vata: 15, pitta: 45, kapha: 40 },
    steps: [
      { when: { en: 'January' }, event: { en: 'Pleasant weather and regular shifts' }, now: { vata: 15, pitta: 45, kapha: 40 }, why: { en: 'A comfortable season and a steady routine: his state matches his nature.' } },
      { when: { en: 'April' }, event: { en: 'Peak heat and long hours at the stove' }, now: { vata: 12, pitta: 60, kapha: 28 }, why: { en: 'Heat from the season and the kitchen is hot and sharp, so Pitta climbs.' } },
      { when: { en: 'June' }, event: { en: 'Late, heavy meals after work, and no exercise' }, now: { vata: 10, pitta: 40, kapha: 50 }, why: { en: 'Heavy food late at night and sitting still are heavy and slow, so Kapha builds.' } },
      { when: { en: 'September' }, event: { en: 'Night shifts for a festival rush' }, now: { vata: 26, pitta: 45, kapha: 29 }, why: { en: 'Working through the night and broken sleep raise Vata.' } },
      { when: { en: 'November' }, event: { en: 'The rainy season: lighter work and a daily walk' }, now: { vata: 16, pitta: 45, kapha: 39 }, why: { en: 'Rest, regular meals and walking bring him back toward his nature.' } },
    ],
  },
];

export const NATURE_TEXT = {
  who: { en: 'Choose a learner' } as LText,
  when: { en: 'Time of year' } as LText,
  nature: { en: 'Prakriti: their nature, which stays put' } as LText,
  now: { en: 'Vikriti: their state this month' } as LText,
  trail: { en: 'Faint dots show the months before.' } as LText,
  drift: { en: 'Well away from nature' } as LText,
  close: { en: 'Close to nature' } as LText,
  chart: { en: 'Triangle chart: {{name}}’s prakriti and this month’s vikriti' } as LText,
  reading: { en: '{{name}} in {{when}}: Vata {{v}}%, Pitta {{p}}%, Kapha {{k}}% (nature: Vata {{nv}}%, Pitta {{np}}%, Kapha {{nk}}%).' } as LText,
  lesson: { en: 'Live by your prakriti, correct your vikriti: the dot never moves; the ring is what you work with.' } as LText,
};

// ── 4.2 diagram: nature and now ───────────────────────────────────────
export const NATURE_DIAGRAM = {
  nature: { en: 'Prakriti' } as LText,
  now: { en: 'Vikriti' } as LText,
  course: { en: 'The river in its course' } as LText,
  flood: { en: 'The same river in flood' } as LText,
  courseNote: { en: 'Its nature' } as LText,
  floodNote: { en: 'Its state' } as LText,
  example: { nature: { vata: 22, pitta: 50, kapha: 28 }, now: { vata: 20, pitta: 63, kapha: 17 } } as { nature: DoshaVector; now: DoshaVector },
};

// ── 4.3 The full assessment ───────────────────────────────────────────
export const ASSESSMENT_TITLE: LText = { en: 'Prakriti and Vikriti assessment' };

export const DOMAIN_NAMES: Record<Domain, LText> = {
  frame: { en: 'Frame' },
  'skin-hair': { en: 'Skin and hair' },
  'appetite-digestion': { en: 'Appetite and digestion' },
  elimination: { en: 'Elimination' },
  sleep: { en: 'Sleep' },
  temperature: { en: 'Temperature' },
  'energy-activity': { en: 'Energy and activity' },
  mind: { en: 'Mind' },
  emotions: { en: 'Emotions' },
  'speech-memory': { en: 'Speech and memory' },
};

export const ASSESSMENT_TEXT = {
  choose: { en: 'Choose a part' } as LText,
  prakriti: { en: 'Prakriti: your nature' } as LText,
  prakritiAbout: { en: '36 questions about how you have been for most of your life. About 8 minutes.' } as LText,
  vikriti: { en: 'Vikriti: your state now' } as LText,
  vikritiAbout: { en: '24 questions about the last 30 days. About 5 minutes.' } as LText,
  orderTip: { en: 'Start with Prakriti. Your Vikriti result means most next to it.' } as LText,
  tipsTitle: { en: 'Tips for honest answers' } as LText,
  tips: [
    { en: 'For Prakriti, think of how you have been most of your life, or as a young adult, not how you would like to be.' },
    { en: 'For Vikriti, think only of the last 30 days.' },
    { en: 'Go with your first answer. If two fit, choose the one that fits more often.' },
    { en: 'Ask someone who knows you well about the questions on looks and habits: we see ourselves less clearly than we think.' },
  ] as LText[],
  resume: { en: 'Carry on where you left off' } as LText,
  begin: { en: 'Begin' } as LText,
  draftKept: { en: 'Your answers so far are kept on this device, so you can stop and come back.' } as LText,
  page: { en: '{{domain}} · page {{n}} of {{total}}' } as LText,
  answered: { en: '{{n}} of {{total}} answered' } as LText,
  finish: { en: 'See my result' } as LText,
  unanswered: { en: 'Answer every question on this page to go on.' } as LText,
  startOver: { en: 'Start this part again' } as LText,
  backToChoice: { en: 'Back to the two parts' } as LText,
  prakritiResult: { en: 'Your Prakriti' } as LText,
  vikritiResult: { en: 'Your Vikriti' } as LText,
  saved: { en: 'Saved on this device. Every “For you” box now uses it.' } as LText,
  steady: { en: 'No clear imbalance right now: fewer than six answers pointed to a dosha running high. Your Prakriti guides the course.' } as LText,
  closeCall: { en: 'A close call: a few different answers would change the type. Read both neighbouring portraits, and see which fits.' } as LText,
  vikritiAbove: { en: '{{dosha}} is {{n}} points above its share in your Prakriti, so the course will focus on calming {{dosha}} for now.' } as LText,
  vikritiNear: { en: 'Your Vikriti is close to your Prakriti: the course follows your nature.' } as LText,
  needsPrakriti: { en: 'Take the Prakriti part too, so the course can compare your state with your nature.' } as LText,
  chart: { en: 'Your triangle chart' } as LText,
  keyNature: { en: 'Prakriti (your nature)' } as LText,
  keyNow: { en: 'Vikriti (your state now)' } as LText,
  doAnother: { en: 'Take the other part' } as LText,
  retake: { en: 'Take this part again' } as LText,
  nextLesson: { en: 'Lesson 4.4 turns your result into a profile and three priorities.' } as LText,
  caution: { en: 'A questionnaire is a starting point, not a diagnosis. If a sign is strong, new or lasting, see a doctor: a questionnaire cannot tell an imbalance from an illness.' } as LText,
};

// ── 4.3 diagram: how your score is calculated ─────────────────────────
export const SCORE_WEIGHTS = {
  title: { en: 'How your score is calculated' } as LText,
  questions: { en: 'questions' } as LText,
  countNote: { en: 'Questions per area: Prakriti + Vikriti.' } as LText,
  weight: { en: 'weight' } as LText,
  body: { en: 'Body' } as LText,
  mindGroup: { en: 'Mind' } as LText,
  formula: { en: 'Each answer adds its dosha × the weight. The totals become shares that add up to 100%.' } as LText,
  rules: [
    { en: 'All three within 10 points: three-dosha type.' },
    { en: 'Top two within 10 points: dual type.' },
    { en: 'Otherwise: single type.' },
  ] as LText[],
};

// ── 4.4 My Dosha Profile ──────────────────────────────────────────────
export const PROFILE_TITLE: LText = { en: 'My dosha profile' };

/** Three priorities for each type (a dual or three-dosha type gets its own three, not a mix of two lists). */
export const PRIORITIES: Record<ConstitutionType, LText[]> = {
  V: [
    { en: 'Keep a rhythm: meals, sleep and waking at the same times every day.' },
    { en: 'Choose warm, cooked, moist food with a little oil, and sip warm water.' },
    { en: 'Calm the system: oil your skin, breathe slowly and rest before you are exhausted.' },
  ],
  P: [
    { en: 'Keep cool: go easy on midday sun, very spicy, sour or fried food, and alcohol.' },
    { en: 'Never skip a meal, and make lunch your main meal.' },
    { en: 'Make time for play with no goal, and cool down after effort.' },
  ],
  K: [
    { en: 'Move every day, enough to get warm and a little out of breath.' },
    { en: 'Eat lighter, warm, spiced food; skip snacks and go easy on heavy, sweet and oily food.' },
    { en: 'Rise early, avoid daytime naps and seek out new things.' },
  ],
  VP: [
    { en: 'Eat regular meals at the same times, warm but not fiery.' },
    { en: 'Protect your sleep with a calm wind-down and a regular bedtime.' },
    { en: 'Balance effort with rest, and step back before you burn out.' },
  ],
  PK: [
    { en: 'Exercise every day, for enjoyment rather than as a contest.' },
    { en: 'Choose lighter, cooler (not iced) food, and go easy on heavy, oily and salty dishes.' },
    { en: 'Leave space in your day: avoid overwork and overeating.' },
  ],
  VK: [
    { en: 'Warmth first: warm drinks, warm cooked food and warm clothes.' },
    { en: 'Eat light, lightly spiced meals at regular times.' },
    { en: 'Move gently every day, and keep a steady routine.' },
  ],
  VPK: [
    { en: 'Follow the season: each season’s guidance keeps all three in line.' },
    { en: 'Keep a regular daily routine.' },
    { en: 'Notice which dosha rises, and balance that one first.' },
  ],
};

/** Priorities while one dosha is running high in the Vikriti: correct the state first. */
export const CALM_PRIORITIES: Record<Dosha, LText[]> = {
  vata: PRIORITIES.V,
  pitta: PRIORITIES.P,
  kapha: PRIORITIES.K,
};

export const PROFILE_TEXT = {
  nature: { en: 'Your constitution' } as LText,
  state: { en: 'Your state now' } as LText,
  priorities: { en: 'Your top three priorities' } as LText,
  why: {
    vikriti: { en: '{{dosha}} is running high, so these calm it first. When it settles, your priorities return to your nature.' },
    prakriti: { en: 'From your Prakriti result.' },
    quick: { en: 'From your quick quiz. The full assessment will make them more reliable.' },
  } as Record<'vikriti' | 'prakriti' | 'quick', LText>,
  adapts: { en: 'How the course adapts to you' } as LText,
  adaptItems: {
    forYou: { en: 'Every lesson’s “For you” box speaks to {{type}}.' },
    focus: { en: 'For now, every lesson’s “For you” box speaks to calming {{dosha}}, because your Vikriti shows it running high. Once it settles, the box returns to your constitution.' },
    dual: { en: 'As a dual type, you see advice for both of your doshas, not just one.' },
    tri: { en: 'As a three-dosha type, the advice follows whichever dosha the current season raises.' },
    sheets: { en: 'Your Module 4 cheat sheet carries your own result, ready to print.' },
    nothingHidden: { en: 'Nothing is hidden: every dosha’s guidance stays one tap away.' },
  } as Record<'forYou' | 'focus' | 'dual' | 'tri' | 'sheets' | 'nothingHidden', LText>,
  none: { en: 'You have no result yet. Take the full assessment in lesson 4.3, or the quick quiz, and your profile appears here.' } as LText,
  takeFull: { en: 'Take the full assessment' } as LText,
  provisional: { en: 'Provisional: from the ten-question quick quiz.' } as LText,
  noVikriti: { en: 'No Vikriti check yet.' } as LText,
  steadyNow: { en: 'No clear imbalance right now.' } as LText,
  print: { en: 'Print my profile' } as LText,
  takenOn: { en: 'Taken on {{date}}' } as LText,
  limits: { en: 'A self-assessment is a starting point. A qualified Ayurvedic doctor examines you in person: pulse, tongue, eyes, skin, build and history.' } as LText,
  chart: { en: 'Your triangle chart: Prakriti as a dot, Vikriti as a ring' } as LText,
};

// ── 4.4 diagram: your own triangle ────────────────────────────────────
export const YOUR_TRIANGLE = {
  example: { nature: { vata: 40, pitta: 42, kapha: 18 }, now: { vata: 56, pitta: 34, kapha: 10 } } as { nature: DoshaVector; now: DoshaVector },
  yours: { en: 'Your result' } as LText,
  sample: { en: 'An example: take the assessment in lesson 4.3 to see your own' } as LText,
  title: { en: 'Your triangle: Prakriti and Vikriti' } as LText,
};

// ── Cheat sheet (Module 4, personal block) ────────────────────────────
export const SHEET_TEXT = {
  yours: { en: 'Your result' } as LText,
  nature: { en: 'Constitution' } as LText,
  quick: { en: 'Constitution (provisional, from the quick quiz)' } as LText,
  now: { en: 'State now' } as LText,
  none: { en: 'Take the assessment in lesson 4.3 and this space shows your percentages, triangle chart and top three priorities.' } as LText,
};
