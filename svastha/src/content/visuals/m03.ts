/**
 * Text for Module 3's interactives and diagrams: signs of each dosha, their seats, the fifteen sub-doshas and the
 * balance simulator. Plain text throughout (checked in app-text.test.ts); Sanskrit only in `sa` fields.
 */
import type { Dosha, LText, Sanskrit, Season } from '../schema';
import type { GunaId } from './m02';

// ── 3.1–3.3 Signs Sort ────────────────────────────────────────────────
export type Sign = { id: string; text: LText; balanced: boolean; qualities: GunaId[]; why: LText };

export const SIGNS_TITLE: Record<Dosha, LText> = {
  vata: { en: 'Signs sort: Vata' },
  pitta: { en: 'Signs sort: Pitta' },
  kapha: { en: 'Signs sort: Kapha' },
};
export const SIGNS: Record<Dosha, Sign[]> = {
  vata: [
    { id: 'creative', text: { en: 'Quick, creative ideas' }, balanced: true, qualities: ['chala', 'sukshma'], why: { en: 'Mobile and subtle: in balance, Vata keeps the mind quick and inventive.' } },
    { id: 'dry-skin', text: { en: 'Dry, cracked lips and heels' }, balanced: false, qualities: ['ruksha', 'khara'], why: { en: 'Dry and rough: too much Vata dries the skin.' } },
    { id: 'enthusiasm', text: { en: 'Enthusiasm and lively speech' }, balanced: true, qualities: ['chala', 'laghu'], why: { en: 'Light and mobile: enthusiasm and speech are among Vata’s classical functions.' } },
    { id: 'constipation', text: { en: 'Constipation and wind' }, balanced: false, qualities: ['ruksha', 'chala'], why: { en: 'Dry stools and trapped wind: Vata’s dryness and movement out of control, in its own seat, the colon.' } },
    { id: 'breath', text: { en: 'Easy breathing, natural movement' }, balanced: true, qualities: ['chala'], why: { en: 'Mobile: Vata moves the breath and the limbs, and when balanced, it moves them smoothly.' } },
    { id: 'worry', text: { en: 'Worry, and a mind racing at 3 a.m.' }, balanced: false, qualities: ['chala', 'laghu'], why: { en: 'Light and mobile: an excess of Vata makes the mind restless and fearful, often in the Vata hours before dawn.' } },
    { id: 'cold-hands', text: { en: 'Cold hands and feet' }, balanced: false, qualities: ['shita'], why: { en: 'Cold: high Vata makes you feel the cold and crave warmth.' } },
    { id: 'adapts', text: { en: 'Adapts easily to change' }, balanced: true, qualities: ['chala', 'laghu'], why: { en: 'Light and mobile: balanced Vata makes you flexible.' } },
    { id: 'light-sleep', text: { en: 'Light, broken sleep' }, balanced: false, qualities: ['laghu', 'chala'], why: { en: 'Light and mobile: too much Vata disturbs sleep.' } },
  ],
  pitta: [
    { id: 'appetite', text: { en: 'Strong appetite, good digestion' }, balanced: true, qualities: ['ushna', 'tikshna'], why: { en: 'Hot and sharp: digestion is Pitta’s first job.' } },
    { id: 'heartburn', text: { en: 'Heartburn and sour belching' }, balanced: false, qualities: ['ushna', 'tikshna'], why: { en: 'Hot and sharp, in excess: digestive fire that burns instead of digesting.' } },
    { id: 'focus', text: { en: 'Clear understanding and sharp focus' }, balanced: true, qualities: ['tikshna'], why: { en: 'Sharp: intelligence and understanding are among Pitta’s classical functions.' } },
    { id: 'irritable', text: { en: 'Irritability and impatience' }, balanced: false, qualities: ['ushna', 'tikshna'], why: { en: 'Hot and sharp: too much Pitta heats the temper.' } },
    { id: 'courage', text: { en: 'Courage and drive' }, balanced: true, qualities: ['ushna', 'tikshna'], why: { en: 'Hot and sharp: balanced Pitta gives courage.' } },
    { id: 'rashes', text: { en: 'Skin rashes and redness' }, balanced: false, qualities: ['ushna'], why: { en: 'Hot: excess Pitta shows in the skin, one of its seats.' } },
    { id: 'glow', text: { en: 'Warm body, healthy glow' }, balanced: true, qualities: ['ushna', 'snigdha'], why: { en: 'Hot and slightly oily: body heat and lustre come from Pitta.' } },
    { id: 'burning', text: { en: 'Burning sensations, strong thirst' }, balanced: false, qualities: ['ushna'], why: { en: 'Hot: burning and thirst are classical signs of increased Pitta.' } },
    { id: 'sweat', text: { en: 'Heavy sweating and strong body odour' }, balanced: false, qualities: ['drava', 'snigdha'], why: { en: 'Liquid and oily, with a fleshy smell: Pitta in excess pours out through sweat.' } },
  ],
  kapha: [
    { id: 'stamina', text: { en: 'Steady energy and stamina' }, balanced: true, qualities: ['sthira', 'guru'], why: { en: 'Stable and heavy: Kapha gives endurance.' } },
    { id: 'heavy', text: { en: 'Heaviness and sleepiness after meals' }, balanced: false, qualities: ['guru', 'manda'], why: { en: 'Heavy and slow: too much Kapha dampens digestion.' } },
    { id: 'patience', text: { en: 'Calm, patient and forgiving' }, balanced: true, qualities: ['sthira', 'mridu'], why: { en: 'Stable and soft: forbearance is one of Kapha’s classical functions.' } },
    { id: 'congestion', text: { en: 'Congestion and mucus' }, balanced: false, qualities: ['picchila', 'shita'], why: { en: 'Sticky and cold: excess Kapha collects in the chest, throat and nose.' } },
    { id: 'joints', text: { en: 'Strong, well-lubricated joints' }, balanced: true, qualities: ['snigdha', 'picchila'], why: { en: 'Oily and sticky: Kapha binds and lubricates the joints.' } },
    { id: 'oversleep', text: { en: 'Oversleeping and a hard time getting up' }, balanced: false, qualities: ['guru', 'manda'], why: { en: 'Heavy and slow: excess sleep is a classical sign of increased Kapha.' } },
    { id: 'sleep', text: { en: 'Deep, sound sleep' }, balanced: true, qualities: ['guru', 'sthira'], why: { en: 'Heavy and stable: balanced Kapha lets you sleep deeply and wake refreshed.' } },
    { id: 'weight', text: { en: 'Weight gain that is hard to shift' }, balanced: false, qualities: ['guru', 'sandra'], why: { en: 'Heavy and dense: Kapha builds tissue, and in excess it builds too much.' } },
    { id: 'clinging', text: { en: 'Clinging, resisting change' }, balanced: false, qualities: ['sthira', 'picchila'], why: { en: 'Stable and sticky, in excess: steadiness turns into stuckness.' } },
  ],
};
export const SIGNS_TEXT = {
  inBalance: { en: 'In balance' } as LText,
  outOfBalance: { en: 'Out of balance' } as LText,
  right: { en: 'Right.' } as LText,
  notQuite: { en: 'Not quite.' } as LText,
  score: { en: '{{n}} of {{total}} sorted correctly' } as LText,
  allDone: { en: 'All sorted. The same qualities explain both columns: in balance they serve you, in excess they show as symptoms.' } as LText,
  again: { en: 'Sort again' } as LText,
  qualities: { en: 'Qualities' } as LText,
  next: { en: 'Next sign' } as LText,
  progress: { en: 'Sign {{n}} of {{total}}' } as LText,
  question: { en: 'In balance, or out of balance?' } as LText,
};

// ── Seats on the body ─────────────────────────────────────────────────
export type SeatId =
  | 'head' | 'eyes' | 'ears' | 'nose' | 'tongue' | 'throat' | 'chest' | 'heart' | 'stomach' | 'navel'
  | 'colon' | 'pelvis' | 'hips' | 'thighs' | 'joints' | 'skin' | 'bones';

export const SEATS: Record<SeatId, LText> = {
  head: { en: 'Head' },
  eyes: { en: 'Eyes' },
  ears: { en: 'Ears' },
  nose: { en: 'Nose' },
  tongue: { en: 'Tongue' },
  throat: { en: 'Throat' },
  chest: { en: 'Chest' },
  heart: { en: 'Heart' },
  stomach: { en: 'Stomach' },
  navel: { en: 'Navel (small intestine)' },
  colon: { en: 'Colon' },
  pelvis: { en: 'Pelvis' },
  hips: { en: 'Hips' },
  thighs: { en: 'Thighs' },
  joints: { en: 'Joints' },
  skin: { en: 'Skin' },
  bones: { en: 'Bones' },
};

/** The seats of each dosha, after Ashtanga Hridayam, Sutrasthana ch. 12. Seats that are not one place are listed in `also`. */
export const DOSHA_SEATS: Record<Dosha, { main: SeatId; seats: SeatId[]; also?: LText }> = {
  vata: { main: 'colon', seats: ['colon', 'hips', 'thighs', 'ears', 'bones', 'skin'] },
  pitta: { main: 'navel', seats: ['navel', 'stomach', 'eyes', 'skin'], also: { en: 'Also sweat, lymph, blood and plasma' } },
  kapha: { main: 'chest', seats: ['chest', 'throat', 'head', 'joints', 'stomach', 'nose', 'tongue'], also: { en: 'Also plasma and fat' } },
};
export const SEATS_DIAGRAM = {
  main: { en: 'Main seat' } as LText,
};

// ── 3.4 The fifteen sub-doshas ────────────────────────────────────────
export type Subdosha = { id: string; dosha: Dosha; term: string; sa: Sanskrit; name: LText; seat: SeatId; where: LText; job: LText };

/** After Ashtanga Hridayam, Sutrasthana ch. 12. */
export const SUBDOSHAS: Subdosha[] = [
  { id: 'prana', dosha: 'vata', term: 'prana-vayu', sa: { deva: 'प्राण', iast: 'prāṇa' }, name: { en: 'Prana' }, seat: 'head', where: { en: 'The head; it moves in the chest and throat' }, job: { en: 'Breathing in, swallowing, sneezing and spitting; it steadies the heart, the senses and the mind.' } },
  { id: 'udana', dosha: 'vata', term: 'udana-vayu', sa: { deva: 'उदान', iast: 'udāna' }, name: { en: 'Udana' }, seat: 'chest', where: { en: 'The chest; it moves in the nose, navel and throat' }, job: { en: 'Speech, effort, energy, strength, complexion and memory.' } },
  { id: 'vyana', dosha: 'vata', term: 'vyana-vayu', sa: { deva: 'व्यान', iast: 'vyāna' }, name: { en: 'Vyana' }, seat: 'heart', where: { en: 'The heart; it moves swiftly through the whole body' }, job: { en: 'Walking, stretching, bending, opening and closing the eyes: almost every movement.' } },
  { id: 'samana', dosha: 'vata', term: 'samana-vayu', sa: { deva: 'समान', iast: 'samāna' }, name: { en: 'Samana' }, seat: 'stomach', where: { en: 'Beside the digestive fire, moving through the digestive tract' }, job: { en: 'Takes in food, helps digest it, separates nourishment from waste and moves both on.' } },
  { id: 'apana', dosha: 'vata', term: 'apana-vayu', sa: { deva: 'अपान', iast: 'apāna' }, name: { en: 'Apana' }, seat: 'pelvis', where: { en: 'The lowest part of the gut, at the anus; it moves in the pelvis, bladder, genitals and thighs' }, job: { en: 'Everything that moves down and out: stool, urine, semen, menstrual blood and, in childbirth, the baby.' } },
  { id: 'pachaka', dosha: 'pitta', term: 'pachaka-pitta', sa: { deva: 'पाचक', iast: 'pācaka' }, name: { en: 'Pachaka' }, seat: 'navel', where: { en: 'Between the stomach and the large intestine' }, job: { en: 'Digests food and separates nourishment from waste; it supports the other four.' } },
  { id: 'ranjaka', dosha: 'pitta', term: 'ranjaka-pitta', sa: { deva: 'रञ्जक', iast: 'rañjaka' }, name: { en: 'Ranjaka' }, seat: 'stomach', where: { en: 'The stomach, says Vagbhata; the liver and spleen, says Sushruta' }, job: { en: 'Colours the nourishing fluid red, turning it into blood.' } },
  { id: 'sadhaka', dosha: 'pitta', term: 'sadhaka-pitta', sa: { deva: 'साधक', iast: 'sādhaka' }, name: { en: 'Sadhaka' }, seat: 'heart', where: { en: 'The heart' }, job: { en: 'Helps you reach your goals: understanding, intelligence and self-respect.' } },
  { id: 'alochaka', dosha: 'pitta', term: 'alochaka-pitta', sa: { deva: 'आलोचक', iast: 'ālocaka' }, name: { en: 'Alochaka' }, seat: 'eyes', where: { en: 'The eyes' }, job: { en: 'Sight.' } },
  { id: 'bhrajaka', dosha: 'pitta', term: 'bhrajaka-pitta', sa: { deva: 'भ्राजक', iast: 'bhrājaka' }, name: { en: 'Bhrajaka' }, seat: 'skin', where: { en: 'The skin' }, job: { en: 'Gives the skin its colour and lustre.' } },
  { id: 'avalambaka', dosha: 'kapha', term: 'avalambaka-kapha', sa: { deva: 'अवलम्बक', iast: 'avalambaka' }, name: { en: 'Avalambaka' }, seat: 'chest', where: { en: 'The chest' }, job: { en: 'Supports the heart and the other seats of Kapha.' } },
  { id: 'kledaka', dosha: 'kapha', term: 'kledaka-kapha', sa: { deva: 'क्लेदक', iast: 'kledaka' }, name: { en: 'Kledaka' }, seat: 'stomach', where: { en: 'The stomach' }, job: { en: 'Moistens and softens food so that it can be digested.' } },
  { id: 'bodhaka', dosha: 'kapha', term: 'bodhaka-kapha', sa: { deva: 'बोधक', iast: 'bodhaka' }, name: { en: 'Bodhaka' }, seat: 'tongue', where: { en: 'The tongue' }, job: { en: 'Perceiving taste.' } },
  { id: 'tarpaka', dosha: 'kapha', term: 'tarpaka-kapha', sa: { deva: 'तर्पक', iast: 'tarpaka' }, name: { en: 'Tarpaka' }, seat: 'head', where: { en: 'The head' }, job: { en: 'Nourishes the senses.' } },
  { id: 'shleshaka', dosha: 'kapha', term: 'shleshaka-kapha', sa: { deva: 'श्लेषक', iast: 'śleṣaka' }, name: { en: 'Shleshaka' }, seat: 'joints', where: { en: 'The joints' }, job: { en: 'Binds and lubricates the joints.' } },
];

export const BODY_MAP_TITLE: LText = { en: 'Layered body map' };
export const BODY_MAP_TEXT = {
  layer: { en: 'Layer' } as LText,
  doshas: { en: 'Doshas' } as LText,
  subdoshas: { en: 'Sub-doshas' } as LText,
  mode: { en: 'Mode' } as LText,
  explore: { en: 'Explore' } as LText,
  find: { en: 'Find it' } as LText,
  places: { en: 'Places on the body' } as LText,
  start: { en: 'Choose a place on the body to see what works there.' } as LText,
  seatOf: { en: 'Seat of' } as LText,
  mainSeat: { en: 'main seat' } as LText,
  nothing: { en: 'No sub-dosha has its seat here.' } as LText,
  where: { en: 'Where is {{name}}?' } as LText,
  right: { en: 'Right: {{name}} works in the {{seat}}.' } as LText,
  wrong: { en: 'Not there. {{name}} works in the {{seat}}.' } as LText,
  next: { en: 'Next' } as LText,
  score: { en: '{{n}} of {{total}} found first time' } as LText,
  done: { en: 'You found all fifteen.' } as LText,
  again: { en: 'Play again' } as LText,
  later: { en: 'Other modules map the tissues and channels (Module 6), the marma points (Module 14) and the chakras (Module 15).' } as LText,
};

// ── 3.5 Dosha Balance Simulator ───────────────────────────────────────
export type SimOption = { id: string; label: LText; effect: Partial<Record<Dosha, number>>; why: LText };
export type SimInput = { id: 'season' | 'time' | 'weather' | 'food' | 'sleep' | 'mind' | 'exercise' | 'travel'; label: LText; options: SimOption[] };

export const SIMULATOR_TITLE: LText = { en: 'Dosha balance simulator' };

/** Seasons follow the build, flare and settle cycle in engine/seasons.ts: flares +2, builds +1, settles −1 (checked in app-text.test.ts). */
export const SIM_SEASON_EFFECT = { builds: 1, flares: 2, settles: -1 } as const;
export const SIM_SEASON_WHY: Record<Season, LText> = {
  shishira: { en: 'Late winter is cold and heavy: Kapha builds.' },
  vasanta: { en: 'Spring’s warmth melts the Kapha stored over winter, so it flares.' },
  grishma: { en: 'Summer’s heat dries and lightens: Vata builds while Kapha settles.' },
  varsha: { en: 'The rains are cold, damp and windy: Vata flares, and Pitta starts to build.' },
  sharad: { en: 'The sharp sun after the rains makes Pitta flare; Vata settles.' },
  hemanta: { en: 'Cool early winter settles Pitta, and digestion is strong.' },
};

export const SIM_INPUTS: SimInput[] = [
  {
    id: 'time', label: { en: 'Time of day' },
    options: [
      { id: 'any', label: { en: 'Leave out' }, effect: {}, why: { en: 'Time of day left out.' } },
      { id: 'morning', label: { en: 'Morning' }, effect: { kapha: 1 }, why: { en: 'The first part of the day belongs to Kapha: slow and heavy.' } },
      { id: 'midday', label: { en: 'Midday' }, effect: { pitta: 1 }, why: { en: 'The middle of the day belongs to Pitta: the sun, and digestion, at their strongest.' } },
      { id: 'afternoon', label: { en: 'Late afternoon' }, effect: { vata: 1 }, why: { en: 'The end of the day belongs to Vata: light and mobile.' } },
      { id: 'evening', label: { en: 'Evening' }, effect: { kapha: 1 }, why: { en: 'The first part of the night belongs to Kapha again: heavy and ready for sleep.' } },
      { id: 'midnight', label: { en: 'Around midnight' }, effect: { pitta: 1 }, why: { en: 'The middle of the night belongs to Pitta, the time for digesting the day.' } },
      { id: 'pre-dawn', label: { en: 'Before dawn' }, effect: { vata: 1 }, why: { en: 'The end of the night belongs to Vata: light and wakeful.' } },
    ],
  },
  {
    id: 'weather', label: { en: 'Weather today' },
    options: [
      { id: 'mild', label: { en: 'Mild and pleasant' }, effect: {}, why: { en: 'Mild weather pushes no dosha either way.' } },
      { id: 'cold-windy', label: { en: 'Cold, dry and windy' }, effect: { vata: 2 }, why: { en: 'Cold, dry, light and mobile: Vata’s own qualities.' } },
      { id: 'hot-sunny', label: { en: 'Hot and sunny' }, effect: { pitta: 2 }, why: { en: 'Heat and a sharp sun share Pitta’s qualities.' } },
      { id: 'cold-damp', label: { en: 'Cold, grey and damp' }, effect: { kapha: 2 }, why: { en: 'Cold, heavy and wet: Kapha’s own qualities.' } },
    ],
  },
  {
    id: 'food', label: { en: 'Food today' },
    options: [
      { id: 'home', label: { en: 'Warm, freshly cooked meals' }, effect: { vata: -1 }, why: { en: 'Warm, freshly cooked food is steadying, especially for Vata.' } },
      { id: 'cold-dry', label: { en: 'Cold salads, crackers and snacks' }, effect: { vata: 2 }, why: { en: 'Cold, dry, light and rough foods raise Vata.' } },
      { id: 'spicy', label: { en: 'Spicy, sour, salty or fried' }, effect: { pitta: 2 }, why: { en: 'Hot, sharp and oily foods raise Pitta.' } },
      { id: 'heavy', label: { en: 'Heavy, sweet and creamy' }, effect: { kapha: 2 }, why: { en: 'Heavy, sweet, oily and cold foods raise Kapha.' } },
    ],
  },
  {
    id: 'sleep', label: { en: 'Sleep' },
    options: [
      { id: 'regular', label: { en: 'Enough, at night, at regular times' }, effect: {}, why: { en: 'Regular night sleep keeps all three steady.' } },
      { id: 'short', label: { en: 'Short or late nights' }, effect: { vata: 2 }, why: { en: 'Staying awake at night is drying, Charaka says: it raises Vata.' } },
      { id: 'long', label: { en: 'Long sleep and daytime naps' }, effect: { kapha: 2 }, why: { en: 'Sleeping by day is heavy and oily, Charaka says: it raises Kapha.' } },
    ],
  },
  {
    id: 'mind', label: { en: 'Mood' },
    options: [
      { id: 'calm', label: { en: 'Calm' }, effect: {}, why: { en: 'A calm mind leaves the doshas where they are.' } },
      { id: 'worry', label: { en: 'Worried or afraid' }, effect: { vata: 2 }, why: { en: 'Worry, fear and grief stir Vata.' } },
      { id: 'anger', label: { en: 'Angry or frustrated' }, effect: { pitta: 2 }, why: { en: 'Anger is hot and sharp: it fires up Pitta.' } },
      { id: 'idle', label: { en: 'Idle and comfortable' }, effect: { kapha: 1 }, why: { en: 'Ease without effort is heavy and slow: Kapha builds.' } },
    ],
  },
  {
    id: 'exercise', label: { en: 'Exercise' },
    options: [
      { id: 'moderate', label: { en: 'Moderate, most days' }, effect: { kapha: -1 }, why: { en: 'Regular moderate exercise lightens Kapha and kindles digestion.' } },
      { id: 'none', label: { en: 'None: mostly sitting' }, effect: { kapha: 2 }, why: { en: 'Inactivity is heavy and stable: Kapha builds.' } },
      { id: 'intense', label: { en: 'Very intense or exhausting' }, effect: { vata: 2 }, why: { en: 'Exercise beyond your strength depletes you: it raises Vata.' } },
    ],
  },
  {
    id: 'travel', label: { en: 'Travel' },
    options: [
      { id: 'home', label: { en: 'At home' }, effect: {}, why: { en: 'Staying put leaves the doshas where they are.' } },
      { id: 'journey', label: { en: 'A long journey or flight' }, effect: { vata: 2 }, why: { en: 'Travel is all movement, often in dry air with broken sleep: it raises Vata.' } },
    ],
  },
];

export type SimPreset = { id: string; label: LText; season?: Season; choices: Partial<Record<SimInput['id'], string>> };
export const SIM_PRESETS: SimPreset[] = [
  { id: 'monsoon', label: { en: 'Monsoon + travel + cold salads' }, season: 'varsha', choices: { weather: 'cold-damp', travel: 'journey', food: 'cold-dry' } },
  { id: 'deadline', label: { en: 'Summer deadline' }, season: 'grishma', choices: { time: 'midday', food: 'spicy', sleep: 'short', mind: 'anger' } },
  { id: 'sofa', label: { en: 'Spring on the sofa' }, season: 'vasanta', choices: { food: 'heavy', sleep: 'long', mind: 'idle', exercise: 'none' } },
  { id: 'steady', label: { en: 'A steady day' }, season: 'hemanta', choices: { food: 'home', exercise: 'moderate' } },
];
export const SIM_TEXT = {
  season: { en: 'Season' } as LText,
  noSeason: { en: 'Leave out' } as LText,
  noSeasonWhy: { en: 'Season left out.' } as LText,
  presets: { en: 'Try a day' } as LText,
  reset: { en: 'Reset' } as LText,
  meters: { en: 'How the doshas respond' } as LText,
  why: { en: 'Why' } as LText,
  start: { en: 'Change any setting to see how the doshas respond, and why.' } as LText,
  presetWhy: { en: '{{day}}: each push is explained under the dosha it moves.' } as LText,
  levels: [{ en: 'Settled' }, { en: 'Steady' }, { en: 'Rising' }, { en: 'High' }] as LText[],
  contributions: { en: 'What is moving it' } as LText,
  nothing: { en: 'Nothing is pushing it today.' } as LText,
  model: { en: 'A teaching model, not a measurement: the numbers only show the direction and rough size of each push, following the qualities the classical texts describe.' } as LText,
};

// ── Diagram labels ────────────────────────────────────────────────────
export const SUBDOSHA_RINGS = {
  centre: { en: 'Three doshas, fifteen forms' } as LText,
  rings: {
    vata: { en: 'outer ring' },
    pitta: { en: 'middle ring' },
    kapha: { en: 'inner ring' },
  } as Record<Dosha, LText>,
};

export const CAUSE_FLOW = {
  causes: { en: 'Causes' } as LText,
  qualities: { en: 'Qualities' } as LText,
  dosha: { en: 'Dosha' } as LText,
  rows: {
    vata: { causes: { en: 'Cold salads, wind, travel, late nights, worry' } as LText, qualities: { en: 'Cold, dry, light, mobile' } as LText },
    pitta: { causes: { en: 'Chilli and fried food, midday sun, anger' } as LText, qualities: { en: 'Hot, sharp, oily' } as LText },
    kapha: { causes: { en: 'Heavy sweets, day sleep, damp spring, no exercise' } as LText, qualities: { en: 'Heavy, cold, slow, sticky' } as LText },
  } as Record<Dosha, { causes: LText; qualities: LText }>,
};
