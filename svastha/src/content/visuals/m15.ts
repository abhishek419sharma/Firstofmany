/**
 * Text and data for Module 15's interactives and diagrams: the seven chakras as the Shat-chakra-nirupana (1577)
 * describes them in Arthur Avalon's translation (1919), with the modern Western names, rainbow colours and themes
 * kept apart and labelled; the history of the idea; the stages of Kundalini's rise; the correspondences (element and
 * sense from the tradition and Lesson 2.1, dosha and vayu maps as modern interpretation); and the guided chakra
 * meditation. Plain text throughout (checked in app-text.test.ts); Sanskrit only in iast and deva fields.
 */
import type { Dosha, LText } from '../schema';
import type { VayuId } from './m14';

// ── 15.1–15.3 The seven chakras ──────────────────────────────────────
export type ChakraId = 'muladhara' | 'svadhishthana' | 'manipura' | 'anahata' | 'vishuddha' | 'ajna' | 'sahasrara';
/** From the base of the spine to the crown. */
export const CHAKRA_ORDER: ChakraId[] = ['muladhara', 'svadhishthana', 'manipura', 'anahata', 'vishuddha', 'ajna', 'sahasrara'];
/** The chakras each lesson covers: 15.2 the lower three, 15.3 the upper four. */
export const CHAKRA_RANGES = {
  all: CHAKRA_ORDER,
  lower: CHAKRA_ORDER.slice(0, 3),
  upper: CHAKRA_ORDER.slice(3),
} as const satisfies Record<string, ChakraId[]>;
export type ChakraRange = keyof typeof CHAKRA_RANGES;

export type ChakraElement = 'earth' | 'water' | 'fire' | 'air' | 'space' | 'mind' | 'beyond';
export type YantraShape = 'square' | 'crescent' | 'triangle' | 'hexagram' | 'circle' | 'two-petals' | 'thousand';

export const CHAKRA_ELEMENTS: Record<ChakraElement, LText> = {
  earth: { en: 'Earth' },
  water: { en: 'Water' },
  fire: { en: 'Fire' },
  air: { en: 'Air' },
  space: { en: 'Space' },
  mind: { en: 'The mind' },
  beyond: { en: 'Beyond the elements' },
};

export type Chakra = {
  iast: string; deva: string; name: LText; meaning: LText; place: LText; short: LText;
  element: ChakraElement; petals: number; shape: YantraShape;
  /** The seed syllable: `latin` is the usual English spelling, `say` a respelling for speech. The crown has none here. */
  bija?: { iast: string; deva: string; latin: string; say: string };
  /** As the text describes them (Avalon's translation). */
  petalColour: LText; shapeText: LText; imagery?: LText;
  /** Twentieth-century Western additions, shown only in the Modern view. */
  modern: { name: LText; colour: LText; theme: LText };
};

export const CHAKRAS: Record<ChakraId, Chakra> = {
  muladhara: {
    iast: 'mūlādhāra', deva: 'मूलाधार', name: { en: 'Muladhara' }, meaning: { en: 'root support' },
    place: { en: 'The base of the spine, between the anus and the genitals' }, short: { en: 'Base of the spine' },
    element: 'earth', petals: 4, shape: 'square', bija: { iast: 'laṃ', deva: 'लं', latin: 'LAM', say: 'LUM' },
    petalColour: { en: 'Crimson' }, shapeText: { en: 'A yellow square, the shape of earth' },
    imagery: { en: 'The elephant Airavata; Kundalini asleep, coiled three and a half times' },
    modern: { name: { en: 'Root chakra' }, colour: { en: 'Red' }, theme: { en: 'Security and survival' } },
  },
  svadhishthana: {
    iast: 'svādhiṣṭhāna', deva: 'स्वाधिष्ठान', name: { en: 'Svadhishthana' }, meaning: { en: 'one’s own seat' },
    place: { en: 'The root of the genitals' }, short: { en: 'Low belly' },
    element: 'water', petals: 6, shape: 'crescent', bija: { iast: 'vaṃ', deva: 'वं', latin: 'VAM', say: 'VUM' },
    petalColour: { en: 'Vermilion' }, shapeText: { en: 'A white crescent moon, the shape of water' },
    imagery: { en: 'The seed sound rides a makara, a mythical sea creature' },
    modern: { name: { en: 'Sacral chakra' }, colour: { en: 'Orange' }, theme: { en: 'Pleasure and creativity' } },
  },
  manipura: {
    iast: 'maṇipūra', deva: 'मणिपूर', name: { en: 'Manipura' }, meaning: { en: 'city of jewels' },
    place: { en: 'The navel' }, short: { en: 'Navel' },
    element: 'fire', petals: 10, shape: 'triangle', bija: { iast: 'raṃ', deva: 'रं', latin: 'RAM', say: 'RUM' },
    petalColour: { en: 'The colour of a rain cloud' }, shapeText: { en: 'A red triangle, the shape of fire' },
    modern: { name: { en: 'Solar plexus chakra' }, colour: { en: 'Yellow' }, theme: { en: 'Will and confidence' } },
  },
  anahata: {
    iast: 'anāhata', deva: 'अनाहत', name: { en: 'Anahata' }, meaning: { en: 'unstruck' },
    place: { en: 'The heart' }, short: { en: 'Heart' },
    element: 'air', petals: 12, shape: 'hexagram', bija: { iast: 'yaṃ', deva: 'यं', latin: 'YAM', say: 'YUM' },
    petalColour: { en: 'Deep red, like the bandhuka flower' }, shapeText: { en: 'A smoky six-pointed star, the shape of air' },
    imagery: { en: 'A black antelope; named after the unstruck sound heard in deep meditation' },
    modern: { name: { en: 'Heart chakra' }, colour: { en: 'Green' }, theme: { en: 'Love and compassion' } },
  },
  vishuddha: {
    iast: 'viśuddha', deva: 'विशुद्ध', name: { en: 'Vishuddha' }, meaning: { en: 'pure' },
    place: { en: 'The throat' }, short: { en: 'Throat' },
    element: 'space', petals: 16, shape: 'circle', bija: { iast: 'haṃ', deva: 'हं', latin: 'HAM', say: 'HUM' },
    petalColour: { en: 'Smoky purple' }, shapeText: { en: 'A white circle like the full moon, the shape of space' },
    imagery: { en: 'A white elephant' },
    modern: { name: { en: 'Throat chakra' }, colour: { en: 'Blue' }, theme: { en: 'Expression and communication' } },
  },
  ajna: {
    iast: 'ājñā', deva: 'आज्ञा', name: { en: 'Ajna' }, meaning: { en: 'command' },
    place: { en: 'Between the eyebrows' }, short: { en: 'Between the eyebrows' },
    element: 'mind', petals: 2, shape: 'two-petals', bija: { iast: 'oṃ', deva: 'ॐ', latin: 'OM', say: 'OM' },
    petalColour: { en: 'White' }, shapeText: { en: 'Two white petals, bearing the letters HA and KSHA' },
    imagery: { en: 'The seat of the mind' },
    modern: { name: { en: 'Third eye chakra' }, colour: { en: 'Indigo' }, theme: { en: 'Intuition and insight' } },
  },
  sahasrara: {
    iast: 'sahasrāra', deva: 'सहस्रार', name: { en: 'Sahasrara' }, meaning: { en: 'thousand-spoked' },
    place: { en: 'The crown of the head, or just above it' }, short: { en: 'Crown' },
    element: 'beyond', petals: 1000, shape: 'thousand',
    petalColour: { en: 'Not given here: we could not confirm one in the text' }, shapeText: { en: 'A lotus of a thousand petals' },
    imagery: { en: 'Where Kundalini’s rise ends, in union with Shiva' },
    modern: { name: { en: 'Crown chakra' }, colour: { en: 'Violet, or white' }, theme: { en: 'Spiritual connection' } },
  },
};

export const EXPLORER_TITLE: LText = { en: 'Chakra Explorer' };

export const EXPLORER_TEXT = {
  view: { en: 'View' } as LText,
  traditional: { en: 'Traditional' } as LText,
  modern: { en: 'Modern' } as LText,
  chakras: { en: 'Chakras' } as LText,
  figure: { en: 'A seated figure with seven chakras along the spine, from the base to the crown. View: {{view}}. Selected: {{name}}, {{place}}.' } as LText,
  number: { en: 'Chakra {{n}} of 7' } as LText,
  meaning: { en: 'Meaning' } as LText,
  place: { en: 'Where' } as LText,
  element: { en: 'Element' } as LText,
  petals: { en: 'Petals' } as LText,
  petalColour: { en: 'Petal colour' } as LText,
  shape: { en: 'Shape' } as LText,
  bija: { en: 'Seed sound' } as LText,
  imagery: { en: 'Also in the text' } as LText,
  modernName: { en: 'Modern name' } as LText,
  colour: { en: 'Rainbow colour' } as LText,
  theme: { en: 'Modern theme' } as LText,
  sounds: { en: 'sounds like {{say}}' } as LText,
  thousand: { en: 'A thousand' } as LText,
  traditionalNote: { en: 'From the Shat-chakra-nirupana of 1577, in Arthur Avalon’s translation (1919).' } as LText,
  modernNote: { en: 'Modern Western additions: the rainbow colours and the themes date from the twentieth century, not from the texts.' } as LText,
  draw: { en: 'Draw it again' } as LText,
  lower: { en: 'This lesson looks closely at the first three; the upper four come in Lesson 15.3.' } as LText,
  upper: { en: 'This lesson looks closely at the upper four; the first three were in Lesson 15.2.' } as LText,
  yantra: { en: 'The shape of {{name}}, drawn as a lotus of {{petals}} petals.' } as LText,
};

/** The spine diagram (15.1). */
export const CHAKRA_SPINE = {
  note: { en: 'Six centres along the central channel, and the thousand-petalled lotus at the crown.' } as LText,
};

/** The history of the chakra idea (15.1). */
export type TimelineTag = 'tradition' | 'translation' | 'modern';
export const CHAKRA_TIMELINE: { when: LText; what: LText; tag: TimelineTag }[] = [
  { when: { en: 'Early tantras' }, what: { en: 'Hindu and Buddhist texts count different numbers of centres; Buddhist tantras name four.' }, tag: 'tradition' },
  { when: { en: '10th–11th century' }, what: { en: 'The Kubjikamata Tantra numbers and names chakras much as they are known today.' }, tag: 'tradition' },
  { when: { en: '1577' }, what: { en: 'Purnananda describes six centres and the thousand-petalled lotus in the Shat-chakra-nirupana.' }, tag: 'tradition' },
  { when: { en: '1919' }, what: { en: 'Arthur Avalon translates it in The Serpent Power, carrying the chakras to the West.' }, tag: 'translation' },
  { when: { en: '1927' }, what: { en: 'C. W. Leadbeater’s The Chakras gives each centre several colours.' }, tag: 'modern' },
  { when: { en: '1977' }, what: { en: 'Christopher Hills’s Nuclear Evolution sets the seven to the rainbow, red to violet.' }, tag: 'modern' },
  { when: { en: '1987' }, what: { en: 'Anodea Judith’s Wheels of Life links each chakra with a part of the personality.' }, tag: 'modern' },
];
export const TIMELINE_TAGS: Record<TimelineTag, LText> = {
  tradition: { en: 'Tantric tradition' },
  translation: { en: 'Translation' },
  modern: { en: 'Modern Western addition' },
};

/** The yantra diagrams (15.2 and 15.3). */
export const YANTRA_DIAGRAM = {
  petals: { en: '{{n}} petals' } as LText,
  thousand: { en: 'A thousand petals' } as LText,
  seed: { en: 'Seed sound {{sound}}' } as LText,
  noSeed: { en: 'Beyond sound and element' } as LText,
  lowerNote: { en: 'Each yantra holds the shape of its element, as in Lesson 2.1.' } as LText,
  upperNote: { en: 'Above the throat the elements end: the brow holds the mind, the crown lies beyond.' } as LText,
};

// ── 15.4 Energy rising, and the correspondences ───────────────────────
export const RISING_TITLE: LText = { en: 'Energy-Rising Animation' };

/** Stage 0 is Kundalini asleep; stage n (1–7) has her at the nth chakra. */
export const RISING_STAGES: LText[] = [
  { en: 'Kundalini sleeps at the base of the spine, coiled three and a half times.' },
  { en: 'In deep meditation, the texts say, she wakes in Muladhara, the centre of earth, and enters the central channel.' },
  { en: 'She rises along Sushumna and pierces Svadhishthana, the centre of water.' },
  { en: 'She pierces Manipura, the centre of fire, at the navel.' },
  { en: 'She pierces Anahata, the centre of air, at the heart.' },
  { en: 'She pierces Vishuddha, the centre of space, at the throat.' },
  { en: 'She reaches Ajna, the seat of the mind, between the eyebrows.' },
  { en: 'At the crown she enters the thousand-petalled lotus and unites with Shiva: the goal the text describes.' },
];

export const RISING_TEXT = {
  figure: { en: 'Kundalini rising along the central channel. {{stage}}' } as LText,
  stage: { en: 'Stage {{n}} of {{total}}' } as LText,
  play: { en: 'Play' } as LText,
  pause: { en: 'Pause' } as LText,
  back: { en: 'Back' } as LText,
  next: { en: 'Next' } as LText,
  again: { en: 'Start again' } as LText,
  note: { en: 'A picture of a teaching from tantra, not an exercise to try. Forceful practices to raise Kundalini need a qualified teacher.' } as LText,
};

export const MATRIX_TITLE: LText = { en: 'Correspondences Matrix' };

export type DoshaMap = 'element' | 'zone';
/** What sits with each chakra: the sense of its element (Lesson 2.1), and two modern maps each to the doshas and the vayus. */
export const CORRESPONDENCES: Record<ChakraId, {
  sense?: LText;
  /** Dosha by the chakra's element (earth and water kapha, fire pitta, air and space vata). */
  byElement?: Dosha;
  /** Dosha by body zone (Ashtanga Hridayam: vata below the navel, pitta between navel and heart, kapha above the heart). */
  byZone?: Dosha;
  /** Vayu by its seat (Lesson 14.1). */
  vayus: VayuId[];
}> = {
  muladhara: { sense: { en: 'Smell' }, byElement: 'kapha', byZone: 'vata', vayus: ['apana'] },
  svadhishthana: { sense: { en: 'Taste' }, byElement: 'kapha', byZone: 'vata', vayus: ['apana'] },
  manipura: { sense: { en: 'Sight' }, byElement: 'pitta', byZone: 'pitta', vayus: ['samana'] },
  anahata: { sense: { en: 'Touch' }, byElement: 'vata', byZone: 'kapha', vayus: ['vyana', 'udana'] },
  vishuddha: { sense: { en: 'Hearing' }, byElement: 'vata', byZone: 'kapha', vayus: ['udana'] },
  ajna: { byZone: 'kapha', vayus: ['prana'] },
  sahasrara: { vayus: [] },
};

export const MATRIX_TEXT = {
  map: { en: 'Doshas by' } as LText,
  byElement: { en: 'Element' } as LText,
  byZone: { en: 'Body zone' } as LText,
  layers: { en: 'Show on the figure' } as LText,
  chakras: { en: 'Chakras' } as LText,
  vayus: { en: 'Vayus' } as LText,
  doshas: { en: 'Doshas' } as LText,
  chakra: { en: 'Chakra' } as LText,
  element: { en: 'Element' } as LText,
  sense: { en: 'Sense' } as LText,
  dosha: { en: 'Dosha' } as LText,
  vayu: { en: 'Vayu' } as LText,
  none: { en: 'None' } as LText,
  caption: { en: 'The seven chakras and what modern teachers link them with. Element: from the texts. Sense: from the element, as in Lesson 2.1. Dosha and vayu: modern interpretation.' } as LText,
  modernMark: { en: 'modern map' } as LText,
  figure: { en: 'A seated figure showing the seven chakras, the seats of the five vayus and the doshas. Selected: {{name}}.' } as LText,
  agree: { en: 'By element and by body zone, the two dosha maps agree only at the navel: one sign that they are interpretations, not findings.' } as LText,
  elementNote: { en: 'By element: earth and water are kapha’s elements, fire is pitta’s, air and space are vata’s. The brow and crown lie beyond the five elements.' } as LText,
  zoneNote: { en: 'By body zone: the Ashtanga Hridayam puts vata mainly below the navel, pitta between the navel and the heart, and kapha above the heart.' } as LText,
  vayuNote: { en: 'Vayus by their seats in Lesson 14.1: apana low in the pelvis, samana at the navel, vyana in the heart, udana in the chest and throat, prana in the head.' } as LText,
  zones: {
    vata: { en: 'Vata: below the navel' } as LText,
    pitta: { en: 'Pitta: navel to heart' } as LText,
    kapha: { en: 'Kapha: above the heart' } as LText,
  },
};

/** The correspondence table diagram (15.4). */
export const CORRESPONDENCE_DIAGRAM = {
  note: { en: 'Element and sense come from the texts; the dosha and vayu columns are modern maps, built here from the elements and from the vayus’ seats.' } as LText,
  modern: { en: 'Modern map' } as LText,
};

// ── 15.5 A gentle chakra meditation ──────────────────────────────────
export const MEDITATION_TITLE: LText = { en: 'Guided Chakra Meditation' };

/** Lengths to choose from, in minutes. */
export const MEDITATION_LENGTHS = [7, 8, 9, 10];

export type MeditationStepId = 'settle' | ChakraId | 'rest' | 'return';
export const MEDITATION_STEPS: { id: MeditationStepId; title: LText; text: LText }[] = [
  { id: 'settle', title: { en: 'Settle' }, text: { en: 'Sit upright but relaxed, on a chair or a cushion. Close your eyes or lower your gaze, and let the breath slow down by itself.' } },
  { id: 'muladhara', title: { en: 'Base of the spine' }, text: { en: 'Bring your attention to the base of the spine, where you meet the seat. Feel the body’s weight, solid like earth. If you like, repeat LAM softly or silently as you breathe out.' } },
  { id: 'svadhishthana', title: { en: 'Low belly' }, text: { en: 'Let your attention rise to the low belly, below the navel. Feel the breath move here, fluid like water. Sound: VAM.' } },
  { id: 'manipura', title: { en: 'Navel' }, text: { en: 'Rest your attention at the navel. Notice any warmth here, like a small fire. Sound: RAM.' } },
  { id: 'anahata', title: { en: 'Heart' }, text: { en: 'Move your attention to the centre of the chest. Feel the breath come and go, light like air. Sound: YAM.' } },
  { id: 'vishuddha', title: { en: 'Throat' }, text: { en: 'Notice the throat and the open space the breath passes through. Sound: HAM.' } },
  { id: 'ajna', title: { en: 'Between the eyebrows' }, text: { en: 'Rest your attention between the eyebrows, without straining the eyes. Sound: OM.' } },
  { id: 'sahasrara', title: { en: 'Crown' }, text: { en: 'Let your attention open to the crown of the head and the space above it. No sound now: rest in the quiet.' } },
  { id: 'rest', title: { en: 'Rest' }, text: { en: 'Let the points go. Feel the whole body breathing at once, from the seat to the crown.' } },
  { id: 'return', title: { en: 'Return' }, text: { en: 'Feel your feet on the floor and your hands in your lap. Take a fuller breath, move your fingers, and open your eyes slowly.' } },
];

/**
 * Seconds for each step of a sitting of the given length: a minute to settle, half a minute to return, the seven
 * centres shared equally, and what is left (at least 45 seconds) to rest.
 */
export function meditationPlan(minutes: number): number[] {
  const total = minutes * 60;
  const each = Math.floor((total - 60 - 30 - 45) / 7);
  const rest = total - 60 - 30 - 7 * each;
  return [60, ...Array<number>(7).fill(each), rest, 30];
}

export const MEDITATION_TEXT = {
  length: { en: 'Length' } as LText,
  minutes: { en: '{{n}} min' } as LText,
  speak: { en: 'Speak the prompts aloud' } as LText,
  ready: { en: 'Choose a length, sit comfortably and start when you are ready. You can pause or stop at any time.' } as LText,
  step: { en: 'Step {{n}} of {{total}}' } as LText,
  done: { en: 'Done. Sit for a moment before you get up.' } as LText,
  left: { en: '{{time}} left in this step' } as LText,
  total: { en: '{{time}} in all' } as LText,
  start: { en: 'Start' } as LText,
  pause: { en: 'Pause' } as LText,
  resume: { en: 'Resume' } as LText,
  back: { en: 'Previous step' } as LText,
  next: { en: 'Next step' } as LText,
  restart: { en: 'Start again' } as LText,
  figure: { en: 'Where to rest your attention: {{place}}.' } as LText,
  care: { en: 'Stop whenever you like. If you feel anxious or unwell, open your eyes, feel your feet on the floor and breathe normally.' } as LText,
  note: { en: 'A modern, gentle practice that follows the traditional order of the centres and their seed sounds.' } as LText,
};

/** The path of breath and attention (15.5). */
export const ATTENTION_PATH = {
  settle: { en: 'Settle: a minute of easy breathing' } as LText,
  rise: { en: 'Rise: rest at each centre, base to crown, with its sound' } as LText,
  rest: { en: 'Rest: the whole body breathing' } as LText,
  back: { en: 'Return: feet, hands, eyes open' } as LText,
  silence: { en: 'silence' } as LText,
  note: { en: 'About a minute at each centre in a ten-minute sitting, a little less in a shorter one.' } as LText,
};
