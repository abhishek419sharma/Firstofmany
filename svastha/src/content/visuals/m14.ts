/**
 * Text and data for Module 14's interactives and diagrams: the five vayus with their seats, paths and work (Ashtanga
 * Hridayam, Sutrasthana ch. 12), the directions modern yoga teaching gives them and a short breathing focus for each;
 * the three main nadis and the nostril check; Sushruta's 107 marma points (Sharirasthana ch. 6) by region,
 * structure, effect of injury and size; and the six steps of the gentle self-marma routine. Plain text throughout
 * (checked in app-text.test.ts); Sanskrit only in iast and deva fields.
 */
import type { LText } from '../schema';

// ── 14.1 The five prana vayus ────────────────────────────────────────
export type VayuId = 'prana' | 'udana' | 'samana' | 'vyana' | 'apana';
/** From the head down, the order the lesson and the figure use. */
export const VAYU_ORDER: VayuId[] = ['prana', 'udana', 'vyana', 'samana', 'apana'];

export const VAYUS: Record<VayuId, {
  iast: string; deva: string; name: LText; gloss: LText; seat: LText; moves: LText; work: LText; direction: LText; signs: LText; breathe: LText;
}> = {
  prana: {
    iast: 'prāṇa', deva: 'प्राण', name: { en: 'Prana' }, gloss: { en: 'the breath of life' },
    seat: { en: 'The head' },
    moves: { en: 'Through the chest and throat' },
    work: { en: 'Breathing in and swallowing, and also spitting, sneezing and belching. It sustains the mind, the senses, the intellect and the heart.' },
    direction: { en: 'Inward' },
    signs: { en: 'Shallow or catching breath, hiccups, a restless and scattered mind.' },
    breathe: { en: 'Breathe in slowly through the nose and feel the cool air come in and fill the chest.' },
  },
  udana: {
    iast: 'udāna', deva: 'उदान', name: { en: 'Udana' }, gloss: { en: 'the upward breath' },
    seat: { en: 'The chest' },
    moves: { en: 'Through the nose, navel and throat' },
    work: { en: 'Speech, effort and enthusiasm, strength, complexion and memory.' },
    direction: { en: 'Upward' },
    signs: { en: 'A weak or hoarse voice, tiredness, little enthusiasm.' },
    breathe: { en: 'Breathe in, then hum softly on a long breath out and feel the sound rise through the throat.' },
  },
  vyana: {
    iast: 'vyāna', deva: 'व्यान', name: { en: 'Vyana' }, gloss: { en: 'the pervading breath' },
    seat: { en: 'The heart' },
    moves: { en: 'Through the whole body' },
    work: { en: 'Almost every movement: walking, bending and stretching, opening and closing the eyes.' },
    direction: { en: 'Outward, from the centre to the limbs' },
    signs: { en: 'Cold hands and feet, stiffness, clumsy or jerky movement.' },
    breathe: { en: 'Breathe in and picture the breath spreading from the chest out to the fingers and toes.' },
  },
  samana: {
    iast: 'samāna', deva: 'समान', name: { en: 'Samana' }, gloss: { en: 'the balancing breath' },
    seat: { en: 'Beside the digestive fire' },
    moves: { en: 'Through the belly' },
    work: { en: 'Takes in food, digests it, separates the nourishing part from the waste and moves the waste on.' },
    direction: { en: 'Towards the centre' },
    signs: { en: 'Indigestion, bloating, a weak or erratic appetite.' },
    breathe: { en: 'Rest a hand on the navel. Let the belly rise as you breathe in and draw gently back as you breathe out.' },
  },
  apana: {
    iast: 'apāna', deva: 'अपान', name: { en: 'Apana' }, gloss: { en: 'the downward breath' },
    seat: { en: 'The large intestine' },
    moves: { en: 'Through the hips, bladder, genitals and thighs' },
    work: { en: 'Expels stool, urine, semen and menstrual blood, and the baby at birth.' },
    direction: { en: 'Downward' },
    signs: { en: 'Constipation, wind, urinary or menstrual trouble, an aching low back.' },
    breathe: { en: 'Breathe out slowly and fully, and feel your weight settle down into the floor.' },
  },
};

/** Seconds in and out for each guided breath, and how many breaths. */
export const VAYU_BREATH = { inhale: 4, exhale: 6, breaths: 4 } as const;

export const VAYU_TITLE: LText = { en: 'Vayu Directions' };

export const VAYU_TEXT = {
  choose: { en: 'Choose a vayu' } as LText,
  seat: { en: 'Seat' } as LText,
  moves: { en: 'Moves through' } as LText,
  work: { en: 'Its work' } as LText,
  direction: { en: 'Direction (modern yoga teaching)' } as LText,
  signs: { en: 'Signs often linked to it' } as LText,
  breathe: { en: 'Breathe with it' } as LText,
  start: { en: 'Begin four breaths' } as LText,
  stop: { en: 'Stop' } as LText,
  again: { en: 'Again' } as LText,
  in: { en: 'Breathe in' } as LText,
  out: { en: 'Breathe out' } as LText,
  of: { en: 'Breath {{n}} of {{total}}' } as LText,
  done: { en: 'Four breaths done. Notice how you feel.' } as LText,
  figure: { en: 'A seated figure with arrows showing {{vayu}}, {{gloss}}. Seat: {{seat}}. Direction: {{direction}}.' } as LText,
  breathFigure: { en: 'A ring that grows as you breathe in and shrinks as you breathe out.' } as LText,
  note: { en: 'Seats, paths and work follow the Ashtanga Hridayam. The directions are modern yoga teaching.' } as LText,
};

/** The five-vayu figure diagram. */
export const FIVE_VAYUS = {
  note: { en: 'Seats from the Ashtanga Hridayam; arrows show the directions of modern yoga teaching.' } as LText,
};

// ── 14.2 Nadis: Ida, Pingala and Sushumna ────────────────────────────
export type NadiId = 'ida' | 'pingala' | 'sushumna';
export const NADI_ORDER: NadiId[] = ['ida', 'sushumna', 'pingala'];

export const NADIS: Record<NadiId, { iast: string; deva: string; name: LText; side: LText; nature: LText }> = {
  ida: { iast: 'iḍā', deva: 'इडा', name: { en: 'Ida' }, side: { en: 'Left, ending at the left nostril' }, nature: { en: 'Cooling and lunar: linked with rest and calm' } },
  sushumna: { iast: 'suṣumṇā', deva: 'सुषुम्णा', name: { en: 'Sushumna' }, side: { en: 'The centre, along the spine' }, nature: { en: 'The channel of balance, linked with meditation' } },
  pingala: { iast: 'piṅgalā', deva: 'पिङ्गला', name: { en: 'Pingala' }, side: { en: 'Right, ending at the right nostril' }, nature: { en: 'Heating and solar: linked with activity and effort' } },
};

export const NADI_TITLE: LText = { en: 'Nadi Animation and Nostril Check' };

export type NostrilSide = 'left' | 'right' | 'same';
export const NOSTRIL_SIDES: NostrilSide[] = ['left', 'right', 'same'];

export const NADI_TEXT = {
  figure: { en: 'Three channels run up the spine: Ida and Pingala spiral around the central Sushumna, crossing at each centre, and end at the left and right nostrils.' } as LText,
  pause: { en: 'Pause the flow' } as LText,
  play: { en: 'Play the flow' } as LText,
  checkTitle: { en: 'Which nostril is more open right now?' } as LText,
  steps: [
    { en: 'Sit upright and breathe normally for a few breaths.' },
    { en: 'Close your right nostril gently with a finger and breathe in and out through the left three times. Notice how easily the air flows.' },
    { en: 'Now close the left nostril and breathe through the right three times.' },
    { en: 'Compare the two sides.' },
  ] as LText[],
  question: { en: 'Which side was more open?' } as LText,
  // In Hindi, the sides are written in here: “Right” elsewhere means “correct” (सही).
  sides: { left: { en: 'Left', hi: 'बायाँ' }, right: { en: 'Right', hi: 'दायाँ' }, same: { en: 'About the same' } } as Record<NostrilSide, LText>,
  results: {
    left: { en: 'Your left side is more open just now. Yoga calls this a time of Ida, the cooling, lunar channel, said to suit rest and quiet work.' },
    right: { en: 'Your right side is more open just now. Yoga calls this a time of Pingala, the heating, solar channel, said to suit activity, effort and eating.' },
    same: { en: 'Both sides feel open. Yoga links this with Sushumna, the central channel, a moment said to suit meditation.' },
  } as Record<NostrilSide, LText>,
  science: { en: 'Physiology calls this the nasal cycle: the lining on one side of the nose swells while the other side shrinks, then they swap. In a study of 33 adults the sides switched about every two hours while awake.' } as LText,
  log: { en: 'Your checks so far' } as LText,
  logItem: { en: '{{time}}: {{side}}' } as LText,
  later: { en: 'Check again in an hour or two to catch the switch. Your checks stay on this page and are not saved.' } as LText,
  again: { en: 'Check again' } as LText,
  caution: { en: 'A nostril that stays blocked for weeks, bleeds, or comes with pain or swelling of the face needs a doctor.' } as LText,
};

/** The nadi spiral diagram. */
export const NADI_SPIRAL = {
  centres: { en: 'The channels cross at each centre along the spine.' } as LText,
  note: { en: 'Yoga and tantra teaching: a map for practice, not anatomy.' } as LText,
  mirror: { en: 'Drawn like your reflection in a mirror: your left side is on the left.' } as LText,
  labels: {
    ida: { en: 'left · moon · cooling' },
    sushumna: { en: 'centre · along the spine' },
    pingala: { en: 'right · sun · heating' },
  } as Record<NadiId, LText>,
};

// ── 14.3 Marma, the 107 vital points ─────────────────────────────────
export type MarmaRegion = 'arms' | 'legs' | 'chest' | 'back' | 'head';
export type MarmaStructure = 'muscle' | 'vessel' | 'ligament' | 'bone' | 'joint';
export type MarmaEffect = 'fatal-soon' | 'fatal-later' | 'fatal-removal' | 'disabling' | 'painful';
/** Size in finger-widths (anguli): half, one, two, three, the width of one's own palm, or not agreed. */
export type MarmaSize = 'half' | 'one' | 'two' | 'three' | 'palm' | 'differ';

export type Marma = {
  id: string;
  iast: string;
  deva: string;
  name: LText;
  gloss?: LText;
  region: MarmaRegion;
  /** How many of these points the whole body has. */
  count: number;
  structure: MarmaStructure;
  effect: MarmaEffect;
  size: MarmaSize;
  where: LText;
};

export const MARMA_REGIONS: MarmaRegion[] = ['arms', 'legs', 'chest', 'back', 'head'];
export const MARMA_STRUCTURES: MarmaStructure[] = ['muscle', 'vessel', 'ligament', 'bone', 'joint'];
export const MARMA_EFFECTS: MarmaEffect[] = ['fatal-soon', 'fatal-later', 'fatal-removal', 'disabling', 'painful'];
export const MARMA_SIZES: MarmaSize[] = ['half', 'one', 'two', 'three', 'palm', 'differ'];

/** Sushruta's 107 marma points, one entry per kind of point, region by region (Sushruta Samhita, Sharirasthana ch. 6). */
export const MARMAS: Marma[] = [
  // Each arm (11 points in each, 22 in all)
  { id: 'kshipra-arm', iast: 'kṣipra', deva: 'क्षिप्र', name: { en: 'Kshipra' }, gloss: { en: 'quick' }, region: 'arms', count: 2, structure: 'ligament', effect: 'fatal-later', size: 'half', where: { en: 'In the web between the thumb and the index finger.' } },
  { id: 'talahridaya-arm', iast: 'talahṛdaya', deva: 'तलहृदय', name: { en: 'Talahridaya' }, gloss: { en: 'heart of the palm' }, region: 'arms', count: 2, structure: 'muscle', effect: 'fatal-later', size: 'half', where: { en: 'In the centre of the palm, in line with the middle finger.' } },
  { id: 'kurcha-arm', iast: 'kūrca', deva: 'कूर्च', name: { en: 'Kurcha' }, gloss: { en: 'bundle' }, region: 'arms', count: 2, structure: 'ligament', effect: 'disabling', size: 'palm', where: { en: 'A little above the kshipra, towards the wrist, at the root of the thumb.' } },
  { id: 'kurchashira-arm', iast: 'kūrcaśira', deva: 'कूर्चशिर', name: { en: 'Kurchashira' }, gloss: { en: 'head of the bundle' }, region: 'arms', count: 2, structure: 'ligament', effect: 'painful', size: 'one', where: { en: 'Just below the wrist, at the base of the palm.' } },
  { id: 'manibandha', iast: 'maṇibandha', deva: 'मणिबन्ध', name: { en: 'Manibandha' }, gloss: { en: 'the wrist' }, region: 'arms', count: 2, structure: 'joint', effect: 'painful', size: 'two', where: { en: 'The wrist joint.' } },
  { id: 'indrabasti-arm', iast: 'indrabasti', deva: 'इन्द्रबस्ति', name: { en: 'Indrabasti' }, region: 'arms', count: 2, structure: 'muscle', effect: 'fatal-later', size: 'half', where: { en: 'In the middle of the forearm, on the palm side.' } },
  { id: 'kurpara', iast: 'kūrpara', deva: 'कूर्पर', name: { en: 'Kurpara' }, gloss: { en: 'the elbow' }, region: 'arms', count: 2, structure: 'joint', effect: 'disabling', size: 'three', where: { en: 'The elbow joint.' } },
  { id: 'ani-arm', iast: 'āṇi', deva: 'आणि', name: { en: 'Ani' }, region: 'arms', count: 2, structure: 'ligament', effect: 'disabling', size: 'half', where: { en: 'A little above the elbow.' } },
  { id: 'urvi-arm', iast: 'urvī', deva: 'उर्वी', name: { en: 'Urvi' }, region: 'arms', count: 2, structure: 'vessel', effect: 'disabling', size: 'one', where: { en: 'In the middle of the upper arm.' } },
  { id: 'lohitaksha-arm', iast: 'lohitākṣa', deva: 'लोहिताक्ष', name: { en: 'Lohitaksha' }, region: 'arms', count: 2, structure: 'vessel', effect: 'disabling', size: 'half', where: { en: 'At the root of the arm, just below the shoulder joint, at the front of the armpit.' } },
  { id: 'kakshadhara', iast: 'kakṣadhara', deva: 'कक्षधर', name: { en: 'Kakshadhara' }, gloss: { en: 'holder of the armpit' }, region: 'arms', count: 2, structure: 'ligament', effect: 'disabling', size: 'one', where: { en: 'Between the chest and the armpit, at the top of the shoulder.' } },
  // Each leg (11 points in each, 22 in all)
  { id: 'kshipra-leg', iast: 'kṣipra', deva: 'क्षिप्र', name: { en: 'Kshipra' }, gloss: { en: 'quick' }, region: 'legs', count: 2, structure: 'ligament', effect: 'fatal-later', size: 'half', where: { en: 'In the web between the big toe and the second toe.' } },
  { id: 'talahridaya-leg', iast: 'talahṛdaya', deva: 'तलहृदय', name: { en: 'Talahridaya' }, gloss: { en: 'heart of the sole' }, region: 'legs', count: 2, structure: 'muscle', effect: 'fatal-later', size: 'half', where: { en: 'In the centre of the sole, in line with the middle toe.' } },
  { id: 'kurcha-leg', iast: 'kūrca', deva: 'कूर्च', name: { en: 'Kurcha' }, gloss: { en: 'bundle' }, region: 'legs', count: 2, structure: 'ligament', effect: 'disabling', size: 'palm', where: { en: 'A little above the kshipra, on the arch of the foot.' } },
  { id: 'kurchashira-leg', iast: 'kūrcaśira', deva: 'कूर्चशिर', name: { en: 'Kurchashira' }, gloss: { en: 'head of the bundle' }, region: 'legs', count: 2, structure: 'ligament', effect: 'painful', size: 'one', where: { en: 'Just below the ankle, towards the heel.' } },
  { id: 'gulpha', iast: 'gulpha', deva: 'गुल्फ', name: { en: 'Gulpha' }, gloss: { en: 'the ankle' }, region: 'legs', count: 2, structure: 'joint', effect: 'painful', size: 'two', where: { en: 'The ankle joint.' } },
  { id: 'indrabasti-leg', iast: 'indrabasti', deva: 'इन्द्रबस्ति', name: { en: 'Indrabasti' }, region: 'legs', count: 2, structure: 'muscle', effect: 'fatal-later', size: 'half', where: { en: 'In the middle of the calf.' } },
  { id: 'janu', iast: 'jānu', deva: 'जानु', name: { en: 'Janu' }, gloss: { en: 'the knee' }, region: 'legs', count: 2, structure: 'joint', effect: 'disabling', size: 'three', where: { en: 'The knee joint.' } },
  { id: 'ani-leg', iast: 'āṇi', deva: 'आणि', name: { en: 'Ani' }, region: 'legs', count: 2, structure: 'ligament', effect: 'disabling', size: 'half', where: { en: 'A little above the knee.' } },
  { id: 'urvi-leg', iast: 'urvī', deva: 'उर्वी', name: { en: 'Urvi' }, region: 'legs', count: 2, structure: 'vessel', effect: 'disabling', size: 'one', where: { en: 'In the middle of the thigh.' } },
  { id: 'lohitaksha-leg', iast: 'lohitākṣa', deva: 'लोहिताक्ष', name: { en: 'Lohitaksha' }, region: 'legs', count: 2, structure: 'vessel', effect: 'disabling', size: 'half', where: { en: 'At the root of the thigh, just below the groin.' } },
  { id: 'vitapa', iast: 'viṭapa', deva: 'विटप', name: { en: 'Vitapa' }, region: 'legs', count: 2, structure: 'ligament', effect: 'disabling', size: 'one', where: { en: 'In the groin, between the thigh and the genitals.' } },
  // Chest and abdomen (12)
  { id: 'guda', iast: 'guda', deva: 'गुद', name: { en: 'Guda' }, gloss: { en: 'the anus' }, region: 'chest', count: 1, structure: 'muscle', effect: 'fatal-soon', size: 'palm', where: { en: 'The anus and the end of the large intestine.' } },
  { id: 'basti', iast: 'basti', deva: 'बस्ति', name: { en: 'Basti' }, gloss: { en: 'the bladder' }, region: 'chest', count: 1, structure: 'ligament', effect: 'fatal-soon', size: 'palm', where: { en: 'The bladder, low in the belly.' } },
  { id: 'nabhi', iast: 'nābhi', deva: 'नाभि', name: { en: 'Nabhi' }, gloss: { en: 'the navel' }, region: 'chest', count: 1, structure: 'vessel', effect: 'fatal-soon', size: 'palm', where: { en: 'The navel.' } },
  { id: 'hridaya', iast: 'hṛdaya', deva: 'हृदय', name: { en: 'Hridaya' }, gloss: { en: 'the heart' }, region: 'chest', count: 1, structure: 'vessel', effect: 'fatal-soon', size: 'palm', where: { en: 'The heart, in the chest between the breasts.' } },
  { id: 'stanamula', iast: 'stanamūla', deva: 'स्तनमूल', name: { en: 'Stanamula' }, gloss: { en: 'root of the breast' }, region: 'chest', count: 2, structure: 'vessel', effect: 'fatal-later', size: 'two', where: { en: 'Two finger-widths below each nipple.' } },
  { id: 'stanarohita', iast: 'stanarohita', deva: 'स्तनरोहित', name: { en: 'Stanarohita' }, region: 'chest', count: 2, structure: 'muscle', effect: 'fatal-later', size: 'half', where: { en: 'Two finger-widths above each nipple.' } },
  { id: 'apalapa', iast: 'apalāpa', deva: 'अपलाप', name: { en: 'Apalapa' }, region: 'chest', count: 2, structure: 'vessel', effect: 'fatal-later', size: 'half', where: { en: 'Below the tip of each shoulder, at the upper sides of the chest.' } },
  { id: 'apastambha', iast: 'apastambha', deva: 'अपस्तम्भ', name: { en: 'Apastambha' }, region: 'chest', count: 2, structure: 'vessel', effect: 'fatal-later', size: 'half', where: { en: 'On either side of the upper chest, over the vessels that carry air.' } },
  // Back (14)
  { id: 'katikataruna', iast: 'kaṭīkataruṇa', deva: 'कटीकतरुण', name: { en: 'Katikataruna' }, region: 'back', count: 2, structure: 'bone', effect: 'fatal-later', size: 'half', where: { en: 'On either side of the spine, in the bones of the hips.' } },
  { id: 'kukundara', iast: 'kukundara', deva: 'कुकुन्दर', name: { en: 'Kukundara' }, region: 'back', count: 2, structure: 'joint', effect: 'disabling', size: 'half', where: { en: 'On either side of the spine, at the dimples above the buttocks.' } },
  { id: 'nitamba', iast: 'nitamba', deva: 'नितम्ब', name: { en: 'Nitamba' }, gloss: { en: 'the buttock' }, region: 'back', count: 2, structure: 'bone', effect: 'fatal-later', size: 'half', where: { en: 'At the top of the hip bones, towards the back.' } },
  { id: 'parshvasandhi', iast: 'pārśvasandhi', deva: 'पार्श्वसन्धि', name: { en: 'Parshvasandhi' }, gloss: { en: 'joint of the flank' }, region: 'back', count: 2, structure: 'vessel', effect: 'fatal-later', size: 'half', where: { en: 'On the sides of the lower back, just above the hips.' } },
  { id: 'brihati', iast: 'bṛhatī', deva: 'बृहती', name: { en: 'Brihati' }, gloss: { en: 'the broad one' }, region: 'back', count: 2, structure: 'vessel', effect: 'fatal-later', size: 'half', where: { en: 'On either side of the spine, level with the breasts.' } },
  { id: 'amsaphalaka', iast: 'aṃsaphalaka', deva: 'अंसफलक', name: { en: 'Amsaphalaka' }, gloss: { en: 'the shoulder blade' }, region: 'back', count: 2, structure: 'bone', effect: 'disabling', size: 'half', where: { en: 'On the shoulder blades.' } },
  { id: 'amsa', iast: 'aṃsa', deva: 'अंस', name: { en: 'Amsa' }, gloss: { en: 'the shoulder' }, region: 'back', count: 2, structure: 'ligament', effect: 'disabling', size: 'half', where: { en: 'On top of the shoulders, between the neck and the shoulder joint.' } },
  // Neck and head (37)
  { id: 'nila', iast: 'nīlā', deva: 'नीला', name: { en: 'Nila' }, region: 'head', count: 2, structure: 'vessel', effect: 'disabling', size: 'palm', where: { en: 'At the front of the neck, one on either side of the windpipe.' } },
  { id: 'manya', iast: 'manyā', deva: 'मन्या', name: { en: 'Manya' }, region: 'head', count: 2, structure: 'vessel', effect: 'disabling', size: 'palm', where: { en: 'Beside the nila, a little further out on either side of the windpipe.' } },
  { id: 'siramatrika', iast: 'sirāmātṛkā', deva: 'सिरामातृका', name: { en: 'Siramatrika' }, gloss: { en: 'mothers of the vessels' }, region: 'head', count: 8, structure: 'vessel', effect: 'fatal-soon', size: 'palm', where: { en: 'Four on each side of the neck, over its great vessels.' } },
  { id: 'krikatika', iast: 'kṛkāṭikā', deva: 'कृकाटिका', name: { en: 'Krikatika' }, region: 'head', count: 2, structure: 'joint', effect: 'disabling', size: 'half', where: { en: 'At the back, where the head joins the neck.' } },
  { id: 'vidhura', iast: 'vidhura', deva: 'विधुर', name: { en: 'Vidhura' }, region: 'head', count: 2, structure: 'ligament', effect: 'disabling', size: 'half', where: { en: 'Behind and below each ear.' } },
  { id: 'phana', iast: 'phaṇa', deva: 'फण', name: { en: 'Phana' }, region: 'head', count: 2, structure: 'vessel', effect: 'disabling', size: 'half', where: { en: 'On either side of the nostrils.' } },
  { id: 'apanga', iast: 'apāṅga', deva: 'अपाङ्ग', name: { en: 'Apanga' }, gloss: { en: 'the outer corner of the eye' }, region: 'head', count: 2, structure: 'vessel', effect: 'disabling', size: 'half', where: { en: 'At the outer corner of each eye.' } },
  { id: 'avarta', iast: 'āvarta', deva: 'आवर्त', name: { en: 'Avarta' }, gloss: { en: 'whorl' }, region: 'head', count: 2, structure: 'joint', effect: 'disabling', size: 'half', where: { en: 'Above the outer end of each eyebrow.' } },
  { id: 'shankha', iast: 'śaṅkha', deva: 'शङ्ख', name: { en: 'Shankha' }, gloss: { en: 'the temple' }, region: 'head', count: 2, structure: 'bone', effect: 'fatal-soon', size: 'half', where: { en: 'The temples, between the end of each eyebrow and the ear.' } },
  { id: 'utkshepa', iast: 'utkṣepa', deva: 'उत्क्षेप', name: { en: 'Utkshepa' }, region: 'head', count: 2, structure: 'ligament', effect: 'fatal-removal', size: 'half', where: { en: 'Above each temple, at the hairline.' } },
  { id: 'sthapani', iast: 'sthapanī', deva: 'स्थपनी', name: { en: 'Sthapani' }, region: 'head', count: 1, structure: 'vessel', effect: 'fatal-removal', size: 'half', where: { en: 'Between the eyebrows.' } },
  { id: 'simanta', iast: 'sīmanta', deva: 'सीमन्त', name: { en: 'Simanta' }, gloss: { en: 'parting' }, region: 'head', count: 5, structure: 'joint', effect: 'fatal-later', size: 'differ', where: { en: 'The five seams (sutures) of the skull.' } },
  { id: 'shringataka', iast: 'śṛṅgāṭaka', deva: 'शृङ्गाटक', name: { en: 'Shringataka' }, gloss: { en: 'crossroads' }, region: 'head', count: 4, structure: 'vessel', effect: 'fatal-soon', size: 'differ', where: { en: 'Deep in the head, where the vessels that feed the nose, ears, eyes and tongue meet.' } },
  { id: 'adhipati', iast: 'adhipati', deva: 'अधिपति', name: { en: 'Adhipati' }, gloss: { en: 'overlord' }, region: 'head', count: 1, structure: 'joint', effect: 'fatal-soon', size: 'half', where: { en: 'On the crown of the head, where the seams of the skull meet.' } },
];

/** Names and short words for the regions, structures, effects and sizes. */
export const MARMA_LABELS = {
  regions: {
    arms: { en: 'Arms' }, legs: { en: 'Legs' }, chest: { en: 'Chest and belly' }, back: { en: 'Back' }, head: { en: 'Head and neck' },
  } as Record<MarmaRegion, LText>,
  structures: {
    muscle: { name: { en: 'Muscle' }, iast: 'māṃsa', deva: 'मांस' },
    vessel: { name: { en: 'Vessel' }, iast: 'sirā', deva: 'सिरा' },
    ligament: { name: { en: 'Ligament and tendon' }, iast: 'snāyu', deva: 'स्नायु' },
    bone: { name: { en: 'Bone' }, iast: 'asthi', deva: 'अस्थि' },
    joint: { name: { en: 'Joint' }, iast: 'sandhi', deva: 'सन्धि' },
  } as Record<MarmaStructure, { name: LText; iast: string; deva: string }>,
  effects: {
    'fatal-soon': { name: { en: 'Fatal soon after injury' }, short: { en: 'Fatal soon' } },
    'fatal-later': { name: { en: 'Fatal after a time' }, short: { en: 'Fatal in time' } },
    'fatal-removal': { name: { en: 'Fatal when an embedded weapon is pulled out' }, short: { en: 'Fatal on removal' } },
    disabling: { name: { en: 'Disabling' }, short: { en: 'Disabling' } },
    painful: { name: { en: 'Painful' }, short: { en: 'Painful' } },
  } as Record<MarmaEffect, { name: LText; short: LText }>,
  sizes: {
    half: { en: 'Half a finger-width' },
    one: { en: 'One finger-width' },
    two: { en: 'Two finger-widths' },
    three: { en: 'Three finger-widths' },
    palm: { en: 'The width of your own palm, four fingers' },
    differ: { en: 'Sources differ' },
  } as Record<MarmaSize, LText>,
};

export const MARMA_TITLE: LText = { en: 'Marma Layer' };

export type MarmaCountBy = 'region' | 'structure' | 'effect';

export const MARMA_TEXT = {
  region: { en: 'Region' } as LText,
  structure: { en: 'Structure' } as LText,
  allStructures: { en: 'All structures' } as LText,
  inRegion: { en: '{{n}} points in {{kinds}} places' } as LText,
  pairsNote: { en: 'Points come in pairs, one on each side, unless the count says otherwise; the drawing marks one side.' } as LText,
  listLabel: { en: 'Points in this region' } as LText,
  count: { en: 'How many' } as LText,
  where: { en: 'Where' } as LText,
  size: { en: 'Size' } as LText,
  effect: { en: 'Injury here is' } as LText,
  made: { en: 'Made of' } as LText,
  means: { en: 'Meaning' } as LText,
  times: { en: '× {{n}}' } as LText,
  none: { en: 'This region has no points of this kind. Choose another structure or region.' } as LText,
  figure: { en: 'A drawing of the {{region}} with its marma points numbered: {{names}}.' } as LText,
  countBy: { en: 'Count all 107 by' } as LText,
  countByOptions: { region: { en: 'Region' }, structure: { en: 'Structure' }, effect: { en: 'Effect' } } as Record<MarmaCountBy, LText>,
  limbs: { en: 'Arms and legs' } as LText,
  trunk: { en: 'Chest, belly and back' } as LText,
  headNeck: { en: 'Head and neck' } as LText,
  total: { en: '{{n}} points' } as LText,
  note: { en: 'Sushruta listed these points so that a surgeon would know where an injury, or a cut, is dangerous. Sizes follow the usual reading of his text; a few are disputed. This map is for learning, not for pressing.' } as LText,
};

/** The marma counts diagram. */
export const MARMA_COUNTS = {
  byRegion: { en: 'By region' } as LText,
  byStructure: { en: 'By structure' } as LText,
  total: { en: '107 points' } as LText,
  limbsNote: { en: '{{n}} in each limb' } as LText,
  trunkNote: { en: '{{front}} in front, {{back}} behind' } as LText,
};

// ── 14.4 Gentle self-care marma ──────────────────────────────────────
export type SelfMarmaSpot = 'palm' | 'hand-web' | 'sole' | 'foot-web' | 'brow' | 'rest';

export const SELF_MARMA_STEPS: { id: SelfMarmaSpot; title: LText; text: LText; seconds: number; marma?: string }[] = [
  { id: 'palm', marma: 'talahridaya-arm', seconds: 60, title: { en: 'Centre of the palms' }, text: { en: 'Warm a drop of oil between your hands. With the thumb of the other hand, make slow circles in the centre of one palm, in line with the middle finger, then change hands.' } },
  { id: 'hand-web', marma: 'kshipra-arm', seconds: 60, title: { en: 'Web of the thumb' }, text: { en: 'Hold the soft web between the thumb and index finger lightly between the thumb and finger of the other hand. Circle slowly, then change hands.' } },
  { id: 'sole', marma: 'talahridaya-leg', seconds: 60, title: { en: 'Centre of the soles' }, text: { en: 'Sit and draw one foot onto the opposite knee. Circle slowly in the centre of the sole with your thumb, then change feet.' } },
  { id: 'foot-web', marma: 'kshipra-leg', seconds: 60, title: { en: 'Web of the big toe' }, text: { en: 'Circle gently in the web between the big toe and the second toe of each foot.' } },
  { id: 'brow', marma: 'sthapani', seconds: 60, title: { en: 'Between the eyebrows' }, text: { en: 'Wipe the oil from one fingertip first. Close your eyes, rest that fingertip between the eyebrows and make small, slow circles with almost no pressure.' } },
  { id: 'rest', seconds: 60, title: { en: 'Rest' }, text: { en: 'Rest your hands in your lap, breathe slowly and notice how your hands, feet and face feel.' } },
];

export const SELF_MARMA_CHECKS: { id: string; text: LText; ask?: true }[] = [
  { id: 'pregnant', text: { en: 'I am pregnant' } },
  { id: 'injury', text: { en: 'My hands, feet or face have an injury, swelling, inflammation or broken skin' } },
  { id: 'condition', text: { en: 'I have a bleeding disorder or take blood thinners, or my hands or feet are numb (for example from diabetes)' }, ask: true },
];

export const SELF_MARMA_TITLE: LText = { en: 'Self-Marma Routine' };

export const SELF_MARMA_TEXT = {
  checks: { en: 'Before you start' } as LText,
  check: { en: 'Tick any that apply to you today.' } as LText,
  noneApply: { en: 'None of these apply to me' } as LText,
  continue: { en: 'Continue' } as LText,
  stopTitle: { en: 'Please skip the routine for now' } as LText,
  stopText: { en: 'In pregnancy, skip marma work unless a qualified practitioner guides you. Leave out any area that is injured, swollen, inflamed or has broken skin; if that is your hands, feet or face, wait until it has healed.' } as LText,
  askTitle: { en: 'Ask your doctor first' } as LText,
  askText: { en: 'With a bleeding disorder, blood thinners or numb hands and feet, even light pressure can bruise or go unfelt. Ask your doctor whether gentle self-massage is safe for you.' } as LText,
  again: { en: 'Change my answers' } as LText,
  how: { en: 'Light, slow circles with warm oil: about the pressure you would use on your closed eyelid. Never press hard, and stop if anything hurts.' } as LText,
  step: { en: 'Step {{n}} of {{total}}' } as LText,
  ready: { en: 'Six minutes, six steps. Start the timer when you are sitting comfortably with a little warm oil to hand.' } as LText,
  done: { en: 'Done. Wash the oil from your hands before you touch your eyes or pick up your phone.' } as LText,
  left: { en: '{{time}} left in this step' } as LText,
  total: { en: '{{time}} in all' } as LText,
  start: { en: 'Start the timer' } as LText,
  pause: { en: 'Pause' } as LText,
  resume: { en: 'Resume' } as LText,
  back: { en: 'Previous step' } as LText,
  next: { en: 'Next step' } as LText,
  restart: { en: 'Start again' } as LText,
  figure: { en: 'Where to touch: {{spot}}.' } as LText,
  note: { en: 'A modern self-care routine with classical roots: the points come from Sushruta, the gentle touch from today’s teachers.' } as LText,
};

/** The self-marma point maps diagram: hand, foot and face. */
export const SELF_MARMA_MAPS = {
  hand: { en: 'Hand' } as LText,
  foot: { en: 'Foot' } as LText,
  face: { en: 'Face' } as LText,
  palm: { en: 'Centre of the palm' } as LText,
  handWeb: { en: 'Web of the thumb' } as LText,
  sole: { en: 'Centre of the sole' } as LText,
  footWeb: { en: 'Web of the big toe' } as LText,
  brow: { en: 'Between the eyebrows' } as LText,
};
