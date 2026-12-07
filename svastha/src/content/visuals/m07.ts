/**
 * Text for Module 7's interactives and diagrams: Sushruta's six stages, early signals by dosha, the eightfold
 * examination, and the pulse and tongue illustrations. Plain text throughout (checked in app-text.test.ts);
 * Sanskrit only in `sa` fields. Classical signs stay within what the lessons cite; examples, everyday readings and
 * the tongue map are modern, and say so.
 */
import type { Dosha, LText, Sanskrit } from '../schema';

// ── 7.1 The six stages ────────────────────────────────────────────────
export type StageId = 'sanchaya' | 'prakopa' | 'prasara' | 'sthana' | 'vyakti' | 'bheda';
/** `self`: the first three stages, where daily choices work best; `care`: the last three, which need a practitioner. */
export type StageZone = 'self' | 'care';
/** `signs` are the signs Sushruta lists for the first three stages (Sutrasthana ch. 21). */
export type Stage = { id: StageId; sa: Sanskrit; name: LText; short: LText; what: LText; helps: LText; zone: StageZone; signs?: Record<Dosha, LText> };

export const STAGES: Stage[] = [
  {
    id: 'sanchaya', sa: { deva: 'सञ्चय', iast: 'sañcaya' }, name: { en: 'Accumulation' }, short: { en: 'Builds up in its seat' }, zone: 'self',
    what: { en: 'The dosha quietly builds up in its own seat. The signs are mild, and the person starts to go off whatever is causing the build-up.' },
    helps: { en: 'Notice it and remove the cause: favour the opposite qualities. Sushruta teaches that a dosha dealt with at this stage goes no further.' },
    signs: {
      vata: { en: 'A stiff, full feeling in the belly' },
      pitta: { en: 'A yellowish tinge' },
      kapha: { en: 'Heaviness of the body and lethargy' },
    },
  },
  {
    id: 'prakopa', sa: { deva: 'प्रकोप', iast: 'prakopa' }, name: { en: 'Aggravation' }, short: { en: 'Stirred up' }, zone: 'self',
    what: { en: 'The built-up dosha is stirred up and pushes at its seat. The signs are stronger, but still close to home.' },
    helps: { en: 'Take the same steps more firmly: simplify meals, rest, and keep away from whatever is stirring it up. Food and routine work best in these first stages.' },
    signs: {
      vata: { en: 'Pricking pain and wind moving about in the belly' },
      pitta: { en: 'Sour belching, thirst and a burning feeling' },
      kapha: { en: 'No interest in food, and a heavy, queasy feeling in the chest' },
    },
  },
  {
    id: 'prasara', sa: { deva: 'प्रसर', iast: 'prasara' }, name: { en: 'Spread' }, short: { en: 'Overflows and travels' }, zone: 'self',
    what: { en: 'The dosha overflows its seat and travels through the body’s channels, looking for somewhere to settle.' },
    helps: { en: 'Act now: lighten meals, rest and stop the cause. If the signs last more than two or three weeks, or keep coming back, see a practitioner and your doctor.' },
    signs: {
      vata: { en: 'Wind moving the wrong way, with bloating and gurgling' },
      pitta: { en: 'Burning, and heat spreading through the body' },
      kapha: { en: 'Loss of taste, poor digestion, tired limbs and sometimes vomiting' },
    },
  },
  {
    id: 'sthana', sa: { deva: 'स्थानसंश्रय', iast: 'sthānasaṃśraya' }, name: { en: 'Localisation' }, short: { en: 'Settles in a weak spot' }, zone: 'care',
    what: { en: 'The travelling dosha settles in a weak spot and mixes with the tissue there. The first hints of a particular illness appear: its early warning signs.' },
    helps: { en: 'This is the time for professional care. A qualified practitioner and your doctor can find out what is settling where. Good daily habits still help alongside.' },
  },
  {
    id: 'vyakti', sa: { deva: 'व्यक्ति', iast: 'vyakti' }, name: { en: 'Manifestation' }, short: { en: 'The illness shows itself' }, zone: 'care',
    what: { en: 'The illness shows itself in full, with its own clear signs.' },
    helps: { en: 'Treatment by a qualified practitioner and your doctor. Self-care supports treatment but cannot replace it.' },
  },
  {
    id: 'bheda', sa: { deva: 'भेद', iast: 'bheda' }, name: { en: 'Differentiation' }, short: { en: 'Takes its own form' }, zone: 'care',
    what: { en: 'The illness takes its particular form. It can now be told apart from others by its type, and it may become long-lasting or bring complications.' },
    helps: { en: 'Specialist care, often over a long time, with your doctor and practitioner working together.' },
  },
];

/** One made-up course of events per dosha, a stage at a time: modern illustrations, not case histories. */
export const STAGE_STORIES: Record<Dosha, { seat: LText; weak: LText; steps: [LText, LText, LText, LText, LText, LText] }> = {
  vata: {
    seat: { en: 'The colon' },
    weak: { en: 'A knee injured years ago' },
    steps: [
      { en: 'Weeks of late nights, travel and cold, dry snacks. Vata builds up in the colon, and you start to shrink from the cold.' },
      { en: 'A cold, windy spell arrives on top. Vata is stirred up: wind and cramping come and go.' },
      { en: 'Vata overflows and travels. Bloating comes with dry skin and light, broken sleep.' },
      { en: 'It settles in the old knee injury. The knee feels stiff and achy on cold mornings: an early warning.' },
      { en: 'The joint pain is now clear: aching and cracking, worse in the cold.' },
      { en: 'The knee problem takes its own lasting form, and needs ongoing care.' },
    ],
  },
  pitta: {
    seat: { en: 'The small intestine, around the navel' },
    weak: { en: 'Skin that has always reacted easily' },
    steps: [
      { en: 'A hot summer, tight deadlines and spicy, sour food. Pitta builds up around the navel, and you start to go off hot, spicy food.' },
      { en: 'Pitta is stirred up: sour belching, thirst and a burning feeling after meals.' },
      { en: 'Pitta overflows and travels. You feel hot, flushed and short-tempered.' },
      { en: 'It settles in the skin, which has always reacted easily. Itching and redness come and go: an early warning.' },
      { en: 'A rash appears in full, red and hot.' },
      { en: 'The skin problem takes its own lasting form, flaring again and again, and needs ongoing care.' },
    ],
  },
  kapha: {
    seat: { en: 'The chest and stomach' },
    weak: { en: 'Sinuses weakened by many colds' },
    steps: [
      { en: 'Late winter turns to spring, dinners are heavy and naps long. Kapha builds up in the chest and stomach, and you feel heavy and slow.' },
      { en: 'Kapha is stirred up: little appetite, and a heavy, queasy feeling in the chest.' },
      { en: 'Kapha overflows and travels. Food tastes dull, digestion slows and your limbs feel tired.' },
      { en: 'It settles in the sinuses, weakened by many colds. You wake with a blocked nose and a dull head: an early warning.' },
      { en: 'Full congestion sets in and lingers.' },
      { en: 'The congestion takes its own lasting form, returning season after season, and needs ongoing care.' },
    ],
  },
};

export const TIMELINE = {
  title: { en: 'The six stages' },
  self: { title: { en: 'Self-care window' }, text: { en: 'Daily choices work best here' } },
  care: { title: { en: 'Professional care' }, text: { en: 'See a qualified practitioner and your doctor' } },
  source: { en: 'Sushruta Samhita, Sutrasthana ch. 21' },
};

export const SCRUBBER_TITLE: LText = { en: 'Six-stage scrubber' };

export const SCRUBBER_TEXT = {
  dosha: { en: 'Follow a dosha' },
  slider: { en: 'Stage of the imbalance' },
  stageOf: { en: 'Stage {{n}} of 6: {{name}}' },
  example: { en: 'An example' },
  signs: { en: 'Signs Sushruta lists' },
  helps: { en: 'What helps here' },
  zone: { self: { en: 'Self-care window' }, care: { en: 'Professional care' } } as Record<StageZone, LText>,
  seat: { en: 'Seat' },
  weak: { en: 'Weak spot' },
  pause: { en: 'Pause' },
  play: { en: 'Play' },
  pictureAlt: { en: '{{dosha}} at stage {{n}}, {{name}}. {{example}}' },
  note: { en: 'The examples are modern illustrations of the stages, not case histories, and real illness rarely moves in such tidy steps. Signs for the first three stages: Sushruta Samhita, Sutrasthana ch. 21.' },
};

// ── 7.2 Reading early signals ─────────────────────────────────────────
export type SignalGroup = 'body' | 'digestion' | 'sleep' | 'mind';
export const SIGNAL_GROUPS: Record<SignalGroup, LText> = {
  body: { en: 'Body and skin' },
  digestion: { en: 'Digestion' },
  sleep: { en: 'Sleep and energy' },
  mind: { en: 'Mind and mood' },
};

export type Signal = { id: string; dosha: Dosha; group: SignalGroup; label: LText };
/** Six early signals per dosha, as modern teachers read the first two stages. Grouped by area, not by dosha. */
export const SIGNALS: Signal[] = [
  { id: 'dry-skin', dosha: 'vata', group: 'body', label: { en: 'Dry skin or chapped lips' } },
  { id: 'cold-hands', dosha: 'vata', group: 'body', label: { en: 'Cold hands and feet' } },
  { id: 'hot', dosha: 'pitta', group: 'body', label: { en: 'Feeling hot or flushed' } },
  { id: 'sweaty', dosha: 'pitta', group: 'body', label: { en: 'Sweating more than usual' } },
  { id: 'stuffy', dosha: 'kapha', group: 'body', label: { en: 'A stuffy nose or mucus' } },
  { id: 'gas', dosha: 'vata', group: 'digestion', label: { en: 'Wind or bloating' } },
  { id: 'hard-stools', dosha: 'vata', group: 'digestion', label: { en: 'Hard or irregular stools' } },
  { id: 'heartburn', dosha: 'pitta', group: 'digestion', label: { en: 'Acid or heartburn' } },
  { id: 'loose-stools', dosha: 'pitta', group: 'digestion', label: { en: 'Loose stools' } },
  { id: 'heavy-meals', dosha: 'kapha', group: 'digestion', label: { en: 'Heavy and sleepy after meals' } },
  { id: 'slow-appetite', dosha: 'kapha', group: 'digestion', label: { en: 'Little appetite in the morning' } },
  { id: 'sweet-craving', dosha: 'kapha', group: 'digestion', label: { en: 'Craving sweet, heavy food' } },
  { id: 'light-sleep', dosha: 'vata', group: 'sleep', label: { en: 'Light or broken sleep' } },
  { id: 'oversleep', dosha: 'kapha', group: 'sleep', label: { en: 'Oversleeping and groggy mornings' } },
  { id: 'worry', dosha: 'vata', group: 'mind', label: { en: 'Worry or a racing mind' } },
  { id: 'hangry', dosha: 'pitta', group: 'mind', label: { en: 'Irritable when a meal is late' } },
  { id: 'impatient', dosha: 'pitta', group: 'mind', label: { en: 'Impatient or quick to anger' } },
  { id: 'sluggish', dosha: 'kapha', group: 'mind', label: { en: 'Low motivation, slow to start' } },
];

/** One gentle correction per dosha, from the lesson. */
export const CORRECTIONS: Record<Dosha, LText> = {
  vata: { en: 'Warm, regular meals with a little ghee or oil, warm drinks, and the same bedtime every night.' },
  pitta: { en: 'Keep cool: never skip a meal, ease off chilli, sour and fried food, and walk in the cool of the evening.' },
  kapha: { en: 'Get moving: a brisk walk in the morning, a light, early dinner, and no naps in the day.' },
};

export const RADAR_TITLE: LText = { en: 'Early signals radar' };

export const RADAR_TEXT = {
  ask: { en: 'Tick the signals you noticed this week.' },
  likely: { en: 'Most of your signals point to {{dosha}}.' },
  tie: { en: 'Your signals are split between {{doshas}}.' },
  and: { en: '{{a}} and {{b}}' },
  steady: { en: 'Nothing ticked yet. A steady week, or tick what you noticed.' },
  correction: { en: 'One gentle correction' },
  save: { en: 'Save this week' },
  update: { en: 'Update this week' },
  saved: { en: 'Saved for the week of {{week}}.' },
  history: { en: 'Your saved weeks' },
  weekOf: { en: 'Week of {{week}}' },
  counts: { en: 'Vata {{v}}, Pitta {{p}}, Kapha {{k}}' },
  clear: { en: 'Clear saved weeks' },
  cleared: { en: 'Saved weeks cleared.' },
  undo: { en: 'Undo' },
  chartAlt: { en: 'Signals this week: Vata {{v}}, Pitta {{p}} and Kapha {{k}}, out of 6 each.' },
  earlier: { en: 'Faint outlines show your last few saved weeks.' },
  local: { en: 'Saved weeks stay on this device, in your profile, and go into your backup file.' },
  note: { en: 'A teaching tool, not a diagnosis. Signals show a pattern, not its cause. If a sign lasts more than two or three weeks, gets worse or worries you, see a doctor.' },
};

export const WEATHER = {
  title: { en: 'Early signals as a weather report' },
  doshas: {
    vata: { weather: { en: 'Dry, gusty wind' }, signals: [{ en: 'Dry skin and lips' }, { en: 'Wind and bloating' }, { en: 'Light, broken sleep' }, { en: 'A racing mind' }] },
    pitta: { weather: { en: 'Heatwave' }, signals: [{ en: 'Feeling hot and flushed' }, { en: 'Irritable when hungry' }, { en: 'Loose stools' }, { en: 'Acid after meals' }] },
    kapha: { weather: { en: 'Fog and drizzle' }, signals: [{ en: 'Heavy after meals' }, { en: 'Mucus, a stuffy nose' }, { en: 'Oversleeping' }, { en: 'Slow to get going' }] },
  } as Record<Dosha, { weather: LText; signals: LText[] }>,
  note: { en: 'Modern teaching, built on the classical signs of the first stages' },
};

// ── 7.3 How practitioners assess ──────────────────────────────────────
export type ExamId = 'nadi' | 'mutra' | 'mala' | 'jihva' | 'shabda' | 'sparsha' | 'drik' | 'akriti';
export type Exam = { id: ExamId; sa: Sanskrit; name: LText; looks: LText; why: LText; modern: LText };

/** The eightfold examination, in the Yogaratnakara's order. */
export const EXAMS: Exam[] = [
  {
    id: 'nadi', sa: { deva: 'नाडी', iast: 'nāḍī' }, name: { en: 'Pulse' },
    looks: { en: 'The pulse at the wrist, felt with three fingers: its speed, rhythm and strength, and the way it moves.' },
    why: { en: 'Later texts teach that each dosha has its own movement under the fingers. Lesson 7.4 shows them.' },
    modern: { en: 'Doctors take the pulse too, for its rate and rhythm.' },
  },
  {
    id: 'mutra', sa: { deva: 'मूत्र', iast: 'mūtra' }, name: { en: 'Urine' },
    looks: { en: 'Colour, amount, clarity and smell. The Yogaratnakara also describes dropping a little sesame oil onto a urine sample and reading how it spreads.' },
    why: { en: 'Urine reflects digestion, the body’s fluids and its heat.' },
    modern: { en: 'A urine test is one of the commonest checks in modern medicine as well.' },
  },
  {
    id: 'mala', sa: { deva: 'मल', iast: 'mala' }, name: { en: 'Stool' },
    looks: { en: 'Colour, form, smell and regularity, and whether the stool floats or sinks in water.' },
    why: { en: 'Stool shows how well food has been digested. In Ayurvedic teaching, stool that sinks suggests undigested ama.' },
    modern: { en: 'Doctors ask about bowel habits too, and some changes need tests (Lesson 6.2).' },
  },
  {
    id: 'jihva', sa: { deva: 'जिह्वा', iast: 'jihvā' }, name: { en: 'Tongue' },
    looks: { en: 'Colour, coating, moisture and cracks.' },
    why: { en: 'The tongue is the start of the digestive tract. A thick coating is read as a sign of ama.' },
    modern: { en: 'Doctors look at the tongue as well, for dryness, colour and sores.' },
  },
  {
    id: 'shabda', sa: { deva: 'शब्द', iast: 'śabda' }, name: { en: 'Voice' },
    looks: { en: 'The voice and the way of speaking: clear or hoarse, strong or weak, quick or slow.' },
    why: { en: 'Modern teachers link a quick, dry voice with Vata, a sharp, clear one with Pitta, and a deep, slow one with Kapha.' },
    modern: { en: 'A hoarse voice that has not gone away after about three weeks should be checked by a doctor.' },
  },
  {
    id: 'sparsha', sa: { deva: 'स्पर्श', iast: 'sparśa' }, name: { en: 'Touch' },
    looks: { en: 'The skin’s warmth, moisture and texture, and any tender or swollen places.' },
    why: { en: 'Cool and dry, warm and moist, or cool and clammy skin each point to a different dosha.' },
    modern: { en: 'Doctors examine by touch too: temperature, swelling and tenderness.' },
  },
  {
    id: 'drik', sa: { deva: 'दृक्', iast: 'dṛk' }, name: { en: 'Eyes' },
    looks: { en: 'The whites of the eyes, and the eyes’ colour, moisture and brightness.' },
    why: { en: 'The eyes are a seat of Pitta, and show heat and dryness.' },
    modern: { en: 'Yellowing of the whites of the eyes needs a doctor promptly.' },
  },
  {
    id: 'akriti', sa: { deva: 'आकृति', iast: 'ākṛti' }, name: { en: 'Overall appearance' },
    looks: { en: 'Build, posture, gait and general look.' },
    why: { en: 'It gives a first sense of the person’s constitution and strength.' },
    modern: { en: 'Doctors begin the same way: how a person looks, moves and speaks.' },
  },
];

export const WALK_TITLE: LText = { en: 'Consultation walk-through' };

export const WALK_TEXT = {
  looks: { en: 'What the practitioner looks for' },
  why: { en: 'Why it matters' },
  modern: { en: 'Modern note' },
  card: { en: 'Card {{n}} of {{total}}' },
  prev: { en: 'Previous' },
  next: { en: 'Next' },
  jump: { en: 'Card {{n}}: {{name}}' },
  cards: { en: 'Cards' },
  visitTitle: { en: 'At a consultation today' },
  visitName: { en: 'The visit' },
  visit: [
    { en: 'A long first conversation: your health history, digestion, appetite, sleep, bowels, energy, mood, food and daily routine.' },
    { en: 'An examination: pulse, tongue, eyes and skin. Many practitioners also check your blood pressure and read your test reports.' },
    { en: 'An assessment of your constitution and of what is out of balance now.' },
    { en: 'Advice on food, routine and sleep first; sometimes herbal preparations or therapies.' },
    { en: 'Follow-up visits to see what has changed.' },
  ],
  ask: { en: 'Questions worth asking' },
  questions: [
    { en: 'Where did you train, and are you registered?' },
    { en: 'What is each product for, and has it been tested for heavy metals?' },
    { en: 'How does this fit with the medicines I take? Should my doctor know?' },
  ],
  source: { en: 'The eightfold examination: Yogaratnakara, seventeenth century. Modern notes are general information, not medical advice.' },
};

// ── 7.4 Pulse and tongue ──────────────────────────────────────────────
/** Finger positions and gaits as later texts describe them (from the Sharngadhara Samhita onward). */
export const PULSES: Record<Dosha, { finger: LText; animal: LText; animalSa: Sanskrit; gait: LText }> = {
  vata: { finger: { en: 'Index finger' }, animal: { en: 'Snake' }, animalSa: { deva: 'सर्प', iast: 'sarpa' }, gait: { en: 'Quick, thin and irregular, moving in waves like a snake.' } },
  pitta: { finger: { en: 'Middle finger' }, animal: { en: 'Frog' }, animalSa: { deva: 'मण्डूक', iast: 'maṇḍūka' }, gait: { en: 'Strong and jumping, like a frog.' } },
  kapha: { finger: { en: 'Ring finger' }, animal: { en: 'Swan' }, animalSa: { deva: 'हंस', iast: 'haṃsa' }, gait: { en: 'Slow, steady and full, gliding like a swan.' } },
};

export const PULSE_TITLE: LText = { en: 'Pulse waveform demo' };

export const PULSE_TEXT = {
  choose: { en: 'Choose a dosha' },
  under: { en: 'Felt under the' },
  like: { en: 'Moves like a' },
  crease: { en: 'Wrist crease' },
  thumb: { en: 'Thumb side' },
  wrist: { en: 'Fingers on the wrist' },
  waveAlt: { en: '{{dosha}} pulse, felt under the {{finger}}: {{gait}}' },
  pause: { en: 'Pause' },
  play: { en: 'Play' },
  note: { en: 'An illustration of how later texts describe the three movements, not a recording. Reading a real pulse takes years of supervised training.' },
  source: { en: 'Finger positions and gaits: the Sharngadhara Samhita and later works.' },
  own: {
    title: { en: 'Count your own pulse' },
    how: { en: 'Sit and rest for five minutes. Place two fingers on the thumb side of your inner wrist, press lightly, and count the beats for 30 seconds.' },
    start: { en: 'Start 30 seconds' },
    counting: { en: 'Counting: {{s}} seconds left' },
    done: { en: 'Time. How many beats did you count?' },
    beats: { en: 'Beats in 30 seconds' },
    result: { en: 'That is {{bpm}} beats a minute.' },
    range: { en: 'For most adults a resting pulse is between 60 and 100 beats a minute, and very fit people can be lower. If yours is often outside that range, or feels irregular, tell your doctor.' },
    again: { en: 'Count again' },
    stop: { en: 'Stop' },
  },
};

export type ZoneId = 'front' | 'middle' | 'back';
/** A modern tongue map: the tongue mirrors the trunk, front to back, with each dosha’s home region. */
export const TONGUE_ZONES: Record<ZoneId, { name: LText; region: LText; dosha: Dosha }> = {
  front: { name: { en: 'Front' }, region: { en: 'The chest: heart and lungs' }, dosha: 'kapha' },
  middle: { name: { en: 'Middle' }, region: { en: 'The stomach and small intestine' }, dosha: 'pitta' },
  back: { name: { en: 'Back' }, region: { en: 'The colon and lower belly' }, dosha: 'vata' },
};

export type CoatingId = 'clear' | 'white' | 'yellow' | 'dry';
export const COATINGS: Record<CoatingId, { name: LText; teachers: LText; everyday: LText }> = {
  clear: {
    name: { en: 'Pink, with a thin, clear coat' },
    teachers: { en: 'A sign of good digestion and balance.' },
    everyday: { en: 'This is how most healthy tongues look.' },
  },
  white: {
    name: { en: 'A thick white coating' },
    teachers: { en: 'Read as Kapha running high, or as ama, undigested residue.' },
    everyday: { en: 'Often from a dry mouth, smoking, not drinking enough, or not cleaning the tongue.' },
  },
  yellow: {
    name: { en: 'A yellowish coating' },
    teachers: { en: 'Read as Pitta running high: heat in the digestion.' },
    everyday: { en: 'Coffee, tea, smoking and some foods can stain a coating yellow.' },
  },
  dry: {
    name: { en: 'Dry, rough or cracked' },
    teachers: { en: 'Read as Vata running high: dryness in the body.' },
    everyday: { en: 'Often from not drinking enough, breathing through the mouth, or some medicines. Some people simply have a cracked tongue.' },
  },
};

export const TONGUE_TITLE: LText = { en: 'Tongue map' };

export const TONGUE_TEXT = {
  view: { en: 'Show' },
  zones: { en: 'Zones' },
  coatings: { en: 'Coatings' },
  modernMap: { en: 'Modern map' },
  zoneHint: { en: 'Tap a zone of the tongue.' },
  region: { en: 'Linked with' },
  dosha: { en: 'Dosha' },
  coating: { en: 'Coating' },
  teachers: { en: 'What teachers say' },
  everyday: { en: 'Everyday causes' },
  doctorTitle: { en: 'See a dentist or doctor for' },
  doctor: { en: 'White patches on the tongue, a mouth ulcer that has not healed in three weeks, or a sore tongue that does not go away or gets worse.' },
  mapNote: { en: 'The zone map is a modern synthesis. Teachers draw it in different ways, and it has not been tested.' },
  tongueAlt: { en: 'A tongue: {{coating}}.' },
  zoneAlt: { en: '{{zone}} of the tongue highlighted. {{region}}.' },
};
