/**
 * Text for Module 6's interactives and diagrams: the seven tissues and how they are fed, the thirteen natural urges,
 * the body's channels and how they go wrong, and the ojas meter. Plain text throughout (checked in app-text.test.ts);
 * Sanskrit only in `sa` fields. Classical statements stay within what the lessons cite; everyday examples and
 * modern readings are marked as such.
 */
import type { Dosha, LText, Sanskrit, SourceTag } from '../schema';

// ── 6.1 The seven tissues ─────────────────────────────────────────────
export type TissueId = 'rasa' | 'rakta' | 'mamsa' | 'meda' | 'asthi' | 'majja' | 'shukra';
/** `work` is the tissue's main function (Ashtanga Hridayam, Sutrasthana ch. 11); `byproducts` and `waste` follow Charaka (Chikitsa Sthana ch. 15). */
export type Tissue = { id: TissueId; sa: Sanskrit; name: LText; short: LText; work: LText; workSa: Sanskrit; byproducts?: LText; waste: LText };

export const TISSUES: Tissue[] = [
  {
    id: 'rasa', sa: { deva: 'रस', iast: 'rasa' }, name: { en: 'Plasma' }, short: { en: 'Plasma' },
    work: { en: 'Nourishing: it carries nourishment from digested food to every part of the body.' }, workSa: { deva: 'प्रीणन', iast: 'prīṇana' },
    byproducts: { en: 'Breast milk and menstrual blood' }, waste: { en: 'Kapha, as mucus' },
  },
  {
    id: 'rakta', sa: { deva: 'रक्त', iast: 'rakta' }, name: { en: 'Blood' }, short: { en: 'Blood' },
    work: { en: 'Keeping alive: it brings life and colour to the whole body.' }, workSa: { deva: 'जीवन', iast: 'jīvana' },
    byproducts: { en: 'Tendons and blood vessels' }, waste: { en: 'Pitta, as bile' },
  },
  {
    id: 'mamsa', sa: { deva: 'मांस', iast: 'māṃsa' }, name: { en: 'Muscle' }, short: { en: 'Muscle' },
    work: { en: 'Covering: it plasters the frame and gives the body its shape.' }, workSa: { deva: 'लेपन', iast: 'lepana' },
    byproducts: { en: 'Muscle fat and the six layers of the skin' }, waste: { en: 'The wastes of the body’s openings, such as ear wax' },
  },
  {
    id: 'meda', sa: { deva: 'मेद', iast: 'meda' }, name: { en: 'Fat' }, short: { en: 'Fat' },
    work: { en: 'Oiling: it lubricates and cushions the body.' }, workSa: { deva: 'स्नेहन', iast: 'snehana' },
    byproducts: { en: 'Sinews' }, waste: { en: 'Sweat' },
  },
  {
    id: 'asthi', sa: { deva: 'अस्थि', iast: 'asthi' }, name: { en: 'Bone' }, short: { en: 'Bone' },
    work: { en: 'Support: it holds the body up.' }, workSa: { deva: 'धारण', iast: 'dhāraṇa' },
    waste: { en: 'The hair of the head and body' },
  },
  {
    id: 'majja', sa: { deva: 'मज्जा', iast: 'majjā' }, name: { en: 'Marrow' }, short: { en: 'Marrow' },
    work: { en: 'Filling: it fills the bones. Modern teachers include nerve tissue here.' }, workSa: { deva: 'पूरण', iast: 'pūraṇa' },
    waste: { en: 'The oiliness of the eyes, skin and stool' },
  },
  {
    id: 'shukra', sa: { deva: 'शुक्र', iast: 'śukra' }, name: { en: 'Reproductive tissue' }, short: { en: 'Reproductive' },
    work: { en: 'Conception: it creates new life.' }, workSa: { deva: 'गर्भोत्पाद', iast: 'garbhotpāda' },
    waste: { en: 'None named' },
  },
];

export const CASCADE_TITLE: LText = { en: 'Nourishment cascade' };

export type AnalogyId = 'curd' | 'irrigation' | 'pigeons';
export const ANALOGIES: Record<AnalogyId, { sa: Sanskrit; name: LText; picture: LText; idea: LText }> = {
  curd: {
    sa: { deva: 'क्षीरदधि न्याय', iast: 'kṣīra-dadhi nyāya' }, name: { en: 'Milk into curd' },
    picture: { en: 'Milk sets into curd, curd is churned into butter, and butter is melted into ghee. Each is made wholly from the one before.' },
    idea: { en: 'Each tissue is transformed, in turn, into the next, so the last tissue is fed only after all the others.' },
  },
  irrigation: {
    sa: { deva: 'केदारीकुल्या न्याय', iast: 'kedārī-kulyā nyāya' }, name: { en: 'Irrigation channels' },
    picture: { en: 'Water runs along a channel past a row of fields. The first field drinks first, the next takes what flows on, and so down the line.' },
    idea: { en: 'Nourishment flows past each tissue in turn, and each takes its own share as it passes.' },
  },
  pigeons: {
    sa: { deva: 'खलेकपोत न्याय', iast: 'khale-kapota nyāya' }, name: { en: 'Pigeons at the threshing floor' },
    picture: { en: 'Pigeons fly down to a threshing floor, pick up grain and fly back to their own nests. Nests close by are filled sooner, distant ones later.' },
    idea: { en: 'Each tissue picks out the nourishment it needs and takes it by its own path, some faster than others.' },
  },
};

export const CASCADE_TEXT = {
  food: { en: 'Digested food' } as LText,
  ojas: { en: 'Ojas, the essence of all seven' } as LText,
  picture: { en: 'The picture' } as LText,
  idea: { en: 'What it says about the tissues' } as LText,
  choose: { en: 'Tap a tissue to read about it.' } as LText,
  work: { en: 'Its work' } as LText,
  byproducts: { en: 'Secondary tissues' } as LText,
  noByproducts: { en: 'None named by Charaka' } as LText,
  waste: { en: 'By-product (waste)' } as LText,
  pictures: { en: 'Three pictures of how the tissues are fed' } as LText,
  note: { en: 'These pictures come from later commentators, not from Charaka or Sushruta themselves. The commentators debated which one fits best, and some combined them.' } as LText,
  source: { en: 'Functions: Ashtanga Hridayam, Sutrasthana ch. 11. By-products: Charaka Samhita, Chikitsa Sthana ch. 15.' } as LText,
  list: { en: 'The seven tissues' } as LText,
  pause: { en: 'Pause the flow' } as LText,
  play: { en: 'Play the flow' } as LText,
  flowAlt: { en: 'Nourishment reaching the seven tissues: {{picture}}' } as LText,
};

/** 6.1 diagram: the seven-step cascade with its secondary tissues and wastes. */
export const TISSUE_CASCADE = {
  food: { en: 'Digested food' } as LText,
  byproducts: { en: 'Secondary tissues' } as LText,
  waste: { en: 'Wastes' } as LText,
  none: { en: 'none named' } as LText,
  ojas: { en: 'Ojas: the essence of all seven' } as LText,
  /** Short forms for the diagram; a missing entry is drawn as `none`. */
  short: {
    rasa: { by: { en: 'Breast milk, menstrual blood' }, waste: { en: 'Mucus (Kapha)' } },
    rakta: { by: { en: 'Tendons, vessels' }, waste: { en: 'Bile (Pitta)' } },
    mamsa: { by: { en: 'Muscle fat, skin' }, waste: { en: 'Ear wax, nasal mucus' } },
    meda: { by: { en: 'Sinews' }, waste: { en: 'Sweat' } },
    asthi: { waste: { en: 'Head and body hair' } },
    majja: { waste: { en: 'Oil of eyes, skin, stool' } },
    shukra: {},
  } as Record<TissueId, { by?: LText; waste?: LText }>,
};

// ── 6.2 The thirteen natural urges ────────────────────────────────────
export type Urge = { id: string; sa: Sanskrit; name: LText; held: LText; modern?: LText };

/** Charaka's thirteen urges never to hold back, in his order, with what he says follows if they are (Sutrasthana ch. 7). */
export const URGES: Urge[] = [
  { id: 'urine', sa: { deva: 'मूत्र', iast: 'mūtra' }, name: { en: 'Urine' }, held: { en: 'Pain in the bladder and genitals, difficulty passing urine, and headache.' } },
  {
    id: 'stool', sa: { deva: 'पुरीष', iast: 'purīṣa' }, name: { en: 'Stool' }, held: { en: 'Cramping pain in the belly, headache, trapped wind and cramps in the calves.' },
    modern: { en: 'The NHS lists often ignoring the urge to go among the common causes of constipation.' },
  },
  { id: 'semen', sa: { deva: 'शुक्र', iast: 'śukra' }, name: { en: 'Semen' }, held: { en: 'Pain in the genitals, body aches, pain in the chest and difficulty passing urine.' } },
  { id: 'flatus', sa: { deva: 'वात', iast: 'vāta' }, name: { en: 'Wind' }, held: { en: 'Trapped stool and urine, a bloated belly, pain and tiredness.' } },
  { id: 'vomiting', sa: { deva: 'छर्दि', iast: 'chardi' }, name: { en: 'Vomiting' }, held: { en: 'Itching, rashes and other skin trouble, loss of appetite and nausea.' } },
  {
    id: 'sneezing', sa: { deva: 'क्षवथु', iast: 'kṣavathu' }, name: { en: 'Sneezing' }, held: { en: 'Headache, a stiff neck and weakened senses.' },
    modern: { en: 'Doctors warn against stopping a sneeze by pinching the nose and closing the mouth: in one reported case it tore the back of a man’s throat.' },
  },
  { id: 'belching', sa: { deva: 'उद्गार', iast: 'udgāra' }, name: { en: 'Belching' }, held: { en: 'Hiccups, breathlessness, loss of appetite and a tight chest.' } },
  { id: 'yawning', sa: { deva: 'जृम्भा', iast: 'jṛmbhā' }, name: { en: 'Yawning' }, held: { en: 'Stiffness, cramps, numbness and trembling.' } },
  { id: 'hunger', sa: { deva: 'क्षुधा', iast: 'kṣudhā' }, name: { en: 'Hunger' }, held: { en: 'Thinness, weakness, a poor colour and dizziness.' } },
  {
    id: 'thirst', sa: { deva: 'पिपासा', iast: 'pipāsā' }, name: { en: 'Thirst' }, held: { en: 'A dry mouth and throat, tiredness, weakness and dulled hearing.' },
    modern: { en: 'Dark yellow urine, headaches and tiredness are common signs of not drinking enough.' },
  },
  {
    id: 'tears', sa: { deva: 'बाष्प', iast: 'bāṣpa' }, name: { en: 'Tears' }, held: { en: 'A blocked, runny nose, eye trouble, loss of appetite and dizziness.' },
    modern: { en: 'Crying is a normal response to strong feeling. Whether holding back tears harms health has hardly been studied.' },
  },
  {
    id: 'sleep', sa: { deva: 'निद्रा', iast: 'nidrā' }, name: { en: 'Sleep' }, held: { en: 'Yawning, body aches, drowsiness, headache and heavy eyes.' },
    modern: { en: 'Sleep experts recommend that adults sleep seven or more hours a night, regularly.' },
  },
  {
    id: 'exertion', sa: { deva: 'श्रमश्वास', iast: 'śrama-śvāsa' }, name: { en: 'Breathing hard after exertion' },
    held: { en: 'Fainting or confusion, and in time lumps in the belly and heart trouble.' },
  },
];

export const URGES_TITLE: LText = { en: 'Natural urges' };

export const URGES_TEXT = {
  ask: { en: 'What does Charaka say follows when this urge is held back?' } as LText,
  progress: { en: 'Urge {{n}} of {{total}}' } as LText,
  right: { en: 'Right.' } as LText,
  wrong: { en: 'Not this one. Charaka’s answer is highlighted.' } as LText,
  next: { en: 'Next urge' } as LText,
  finish: { en: 'See all thirteen' } as LText,
  score: { en: 'You matched {{n}} of {{total}}.' } as LText,
  again: { en: 'Start again' } as LText,
  modern: { en: 'Modern view' } as LText,
  all: { en: 'The thirteen urges and what Charaka says follows if they are held back' } as LText,
  holdTitle: { en: 'Urges to hold back' } as LText,
  hold: { en: 'Charaka also names urges a wise person does hold back: greed, grief, fear, anger and the like.' } as LText,
  why: { en: 'Most urges carry something down and out of the body, the work of Vata. Holding them back turns that movement upward, Charaka explains, and disturbs Vata.' } as LText,
  source: { en: 'Charaka Samhita, Sutrasthana ch. 7' } as LText,
};

/** 6.2 diagram: healthy and out-of-balance wastes. Modern teaching built on the classical descriptions. */
export type WasteId = 'stool' | 'urine' | 'sweat';
export type WasteCol = 'balanced' | Dosha;
export const WASTE_CHART = {
  wastes: [
    { id: 'stool', name: { en: 'Stool' }, sa: { deva: 'पुरीष', iast: 'purīṣa' } },
    { id: 'urine', name: { en: 'Urine' }, sa: { deva: 'मूत्र', iast: 'mūtra' } },
    { id: 'sweat', name: { en: 'Sweat' }, sa: { deva: 'स्वेद', iast: 'sveda' } },
  ] as { id: WasteId; name: LText; sa: Sanskrit }[],
  cols: { balanced: { en: 'In balance' }, vata: { en: 'Vata' }, pitta: { en: 'Pitta' }, kapha: { en: 'Kapha' } } as Record<WasteCol, LText>,
  cells: {
    stool: { balanced: { en: 'Formed, easy, daily' }, vata: { en: 'Dry, hard, irregular' }, pitta: { en: 'Loose, frequent, hot' }, kapha: { en: 'Heavy, sticky, slow' } },
    urine: { balanced: { en: 'Pale straw, clear' }, vata: { en: 'Scanty, frequent' }, pitta: { en: 'Dark yellow, burning' }, kapha: { en: 'Pale, cloudy' } },
    sweat: { balanced: { en: 'Some, with heat or effort' }, vata: { en: 'Little; dry skin' }, pitta: { en: 'Plenty, with a strong smell' }, kapha: { en: 'Slow to start, clammy' } },
  } as Record<WasteId, Record<WasteCol, LText>>,
  note: { en: 'Modern teaching built on classical descriptions' } as LText,
};

// ── 6.3 The body's channels ───────────────────────────────────────────
export type ChannelGroup = 'intake' | 'tissue' | 'waste';
export type Channel = { id: string; group: ChannelGroup; sa: Sanskrit; name: LText; carries: LText };

/** Charaka's thirteen channels, in his order (Vimana Sthana ch. 5). */
export const CHANNELS: Channel[] = [
  { id: 'prana', group: 'intake', sa: { deva: 'प्राणवह', iast: 'prāṇavaha' }, name: { en: 'Breath' }, carries: { en: 'Breath and life-force' } },
  { id: 'udaka', group: 'intake', sa: { deva: 'उदकवह', iast: 'udakavaha' }, name: { en: 'Water' }, carries: { en: 'Water and the body’s fluids' } },
  { id: 'anna', group: 'intake', sa: { deva: 'अन्नवह', iast: 'annavaha' }, name: { en: 'Food' }, carries: { en: 'Food, from eating to digestion' } },
  { id: 'rasa', group: 'tissue', sa: { deva: 'रसवह', iast: 'rasavaha' }, name: { en: 'Plasma' }, carries: { en: 'Plasma' } },
  { id: 'rakta', group: 'tissue', sa: { deva: 'रक्तवह', iast: 'raktavaha' }, name: { en: 'Blood' }, carries: { en: 'Blood' } },
  { id: 'mamsa', group: 'tissue', sa: { deva: 'मांसवह', iast: 'māṃsavaha' }, name: { en: 'Muscle' }, carries: { en: 'Nourishment for muscle' } },
  { id: 'meda', group: 'tissue', sa: { deva: 'मेदोवह', iast: 'medovaha' }, name: { en: 'Fat' }, carries: { en: 'Nourishment for fat' } },
  { id: 'asthi', group: 'tissue', sa: { deva: 'अस्थिवह', iast: 'asthivaha' }, name: { en: 'Bone' }, carries: { en: 'Nourishment for bone' } },
  { id: 'majja', group: 'tissue', sa: { deva: 'मज्जावह', iast: 'majjāvaha' }, name: { en: 'Marrow' }, carries: { en: 'Nourishment for marrow' } },
  { id: 'shukra', group: 'tissue', sa: { deva: 'शुक्रवह', iast: 'śukravaha' }, name: { en: 'Reproductive' }, carries: { en: 'Nourishment for reproductive tissue' } },
  { id: 'mutra', group: 'waste', sa: { deva: 'मूत्रवह', iast: 'mūtravaha' }, name: { en: 'Urine' }, carries: { en: 'Urine' } },
  { id: 'purisha', group: 'waste', sa: { deva: 'पुरीषवह', iast: 'purīṣavaha' }, name: { en: 'Stool' }, carries: { en: 'Stool' } },
  { id: 'sveda', group: 'waste', sa: { deva: 'स्वेदवह', iast: 'svedavaha' }, name: { en: 'Sweat' }, carries: { en: 'Sweat' } },
];

export const CHANNEL_GROUPS: Record<ChannelGroup, { name: LText; count: LText }> = {
  intake: { name: { en: 'What comes in' }, count: { en: '3 channels' } },
  tissue: { name: { en: 'The seven tissues' }, count: { en: '7 channels' } },
  waste: { name: { en: 'What goes out' }, count: { en: '3 channels' } },
};

/** 6.3 diagram: the map of thirteen channels. */
export const CHANNEL_MAP = {
  total: { en: '3 + 7 + 3 = 13 channels' } as LText,
  mind: { en: 'and the mind’s own channels' } as LText,
  mindSa: { deva: 'मनोवह', iast: 'manovaha' } as Sanskrit,
};

export type FlowId = 'healthy' | 'flood' | 'block' | 'knot' | 'divert';

export const FLOWS: Record<FlowId, { sa?: Sanskrit; name: LText; verb: LText; what: LText }> = {
  healthy: { name: { en: 'Healthy flow' }, verb: { en: 'Healthy' }, what: { en: 'A steady flow, in the right amount, along the right path.' } },
  flood: { sa: { deva: 'अतिप्रवृत्ति', iast: 'atipravṛtti' }, name: { en: 'Too much flow' }, verb: { en: 'Flood' }, what: { en: 'More flows than should, or faster.' } },
  block: { sa: { deva: 'सङ्ग', iast: 'saṅga' }, name: { en: 'Blockage' }, verb: { en: 'Block' }, what: { en: 'The flow slows or stops, and builds up behind the block.' } },
  knot: { sa: { deva: 'सिराग्रन्थि', iast: 'sirāgranthi' }, name: { en: 'Knots and swelling' }, verb: { en: 'Knot' }, what: { en: 'The channel’s wall swells or forms knots.' } },
  divert: { sa: { deva: 'विमार्गगमन', iast: 'vimārgagamana' }, name: { en: 'Flow out of its path' }, verb: { en: 'Divert' }, what: { en: 'The contents leave their proper path.' } },
};

/** Channel Flow: five channels you can feel, each with an everyday example of every state, read in a modern way. */
export const FLOW_CHANNELS: { id: string; channel: string; examples: Record<FlowId, LText> }[] = [
  {
    id: 'breath', channel: 'prana',
    examples: {
      healthy: { en: 'Easy, quiet breathing through the nose.' },
      flood: { en: 'Panting: breathing too fast and too hard.' },
      block: { en: 'A blocked nose, or a tight chest.' },
      knot: { en: 'A swelling in the airway, such as a nasal polyp.' },
      divert: { en: 'A sip of water going down the wrong way, making you cough.' },
    },
  },
  {
    id: 'food', channel: 'anna',
    examples: {
      healthy: { en: 'Food moves down and is digested on time.' },
      flood: { en: 'Food rushing through half-digested.' },
      block: { en: 'A heavy, stuck feeling long after a meal.' },
      knot: { en: 'A swelling along the gut, which needs a doctor.' },
      divert: { en: 'Acid reflux: the stomach’s contents rising into the throat.' },
    },
  },
  {
    id: 'blood', channel: 'rakta',
    examples: {
      healthy: { en: 'Blood flows steadily through its vessels.' },
      flood: { en: 'A heavy nosebleed, or very heavy periods.' },
      block: { en: 'A clot that stops the flow.' },
      knot: { en: 'Varicose veins: swollen, knotted veins in the legs.' },
      divert: { en: 'A bruise: blood that has left its vessels.' },
    },
  },
  {
    id: 'urine', channel: 'mutra',
    examples: {
      healthy: { en: 'Clear urine, passed easily, a few times a day.' },
      flood: { en: 'Passing far more than usual, very often.' },
      block: { en: 'Difficulty starting, or a weak stream that stops and starts.' },
      knot: { en: 'A stone or a swelling along the urinary tract.' },
      divert: { en: 'Leaks when you cough, laugh or lift.' },
    },
  },
  {
    id: 'stool', channel: 'purisha',
    examples: {
      healthy: { en: 'A formed stool, passed easily, once or twice a day.' },
      flood: { en: 'Diarrhoea.' },
      block: { en: 'Constipation.' },
      knot: { en: 'Piles: swollen veins around the anus.' },
      divert: { en: 'After holding back the urge, wind and fullness push upward: bloating and belching.' },
    },
  },
];

export const FLOW_TITLE: LText = { en: 'Channel flow' };

export const FLOW_TEXT = {
  channel: { en: 'Channel' } as LText,
  state: { en: 'What happens to the flow' } as LText,
  example: { en: 'An everyday example' } as LText,
  carries: { en: 'Carries' } as LText,
  modern: { en: 'Everyday examples, read in a modern way. Several of them, such as heavy bleeding, a swelling in the gut or a change in urine, need a doctor.' } as LText,
  source: { en: 'The four disturbances: Charaka Samhita, Vimana Sthana ch. 5' } as LText,
  pictureAlt: { en: '{{channel}}: {{state}}' } as LText,
  pause: { en: 'Pause the flow' } as LText,
  play: { en: 'Play the flow' } as LText,
};

// ── 6.4 Ojas ──────────────────────────────────────────────────────────
export type OjasHabit = { id: string; label: LText; effect: number; why: LText; tags: SourceTag[] };

/** The Ojas Meter's habits. A positive effect builds ojas, a negative one drains it (engine/ojas.ts). */
export const OJAS_HABITS: OjasHabit[] = [
  { id: 'sleep', label: { en: 'Seven or more hours of sleep' }, effect: 2, why: { en: 'Sleep is one of the three pillars of life. Charaka counts staying awake at night among the drainers of ojas, and short sleep weakens the body’s defences.' }, tags: ['classical', 'research'] },
  { id: 'meals', label: { en: 'Regular, warm meals' }, effect: 2, why: { en: 'A steady fire builds every tissue in turn, and ojas is the essence of them all.' }, tags: ['classical'] },
  { id: 'ghee', label: { en: 'Milk or ghee with meals' }, effect: 1, why: { en: 'Teachers name foods that share ojas’s qualities, heavy, cool, sweet and oily, such as milk and ghee.' }, tags: ['modern'] },
  { id: 'quiet', label: { en: 'Meditation or quiet time' }, effect: 1, why: { en: 'Worry is one of the things Charaka says drains ojas, and a calmer mind protects it.' }, tags: ['classical', 'modern'] },
  { id: 'loved', label: { en: 'Time with people you love' }, effect: 1, why: { en: 'Grief and loneliness wear down body and mind. Warm company is one of the oldest comforts there is.' }, tags: ['modern'] },
  { id: 'stress', label: { en: 'A day of worry and stress' }, effect: -2, why: { en: 'Charaka names worry among the causes of depleted ojas, and long-lasting stress dampens the body’s defences.' }, tags: ['classical', 'research'] },
  { id: 'screens', label: { en: 'Screens late into the night' }, effect: -1, why: { en: 'Late screens push sleep back and cut it short.' }, tags: ['modern'] },
  { id: 'overwork', label: { en: 'Overwork with no rest' }, effect: -2, why: { en: 'Sushruta lists exhaustion among the causes of depleted ojas, and Charaka lists too much exercise.' }, tags: ['classical'] },
  { id: 'alcohol', label: { en: 'Several alcoholic drinks' }, effect: -2, why: { en: 'Charaka gives alcohol ten qualities, each the opposite of one of the ten qualities of ojas.' }, tags: ['classical'] },
  { id: 'anger', label: { en: 'An angry quarrel' }, effect: -1, why: { en: 'Sushruta names anger among the causes of depleted ojas.' }, tags: ['classical'] },
  { id: 'skipped', label: { en: 'Skipping meals' }, effect: -1, why: { en: 'Charaka lists fasting, and Sushruta hunger, among the causes of depleted ojas.' }, tags: ['classical'] },
];

export const OJAS_TITLE: LText = { en: 'Ojas meter' };

export const OJAS_TEXT = {
  builders: { en: 'Builders' } as LText,
  drainers: { en: 'Drainers' } as LText,
  levels: { low: { en: 'Running low' }, steady: { en: 'Steady' }, full: { en: 'Well stocked' } } as Record<'low' | 'steady' | 'full', LText>,
  start: { en: 'Choose what your day held. The meter starts halfway.' } as LText,
  reasons: { en: 'Why the meter moved' } as LText,
  empty: { en: 'Nothing chosen yet: an ordinary day leaves the meter where it is.' } as LText,
  meter: { en: 'Ojas meter: {{level}}' } as LText,
  reset: { en: 'Clear the day' } as LText,
  note: { en: 'A teaching picture, not a measurement: nobody can measure ojas. The drainers come from Charaka and Sushruta; some of the builders are modern teaching.' } as LText,
  source: { en: 'Charaka Samhita, Sutrasthana ch. 17 and Chikitsa Sthana ch. 24; Sushruta Samhita, Sutrasthana ch. 15' } as LText,
};

/** 6.4 diagram: bees gathering honey (a classical simile) and the modern prana, tejas and ojas triangle. */
export const OJAS_HONEY = {
  simile: { en: 'As bees gather honey from flowers, ojas gathers from all the tissues' } as LText,
  classical: { en: 'A classical simile' } as LText,
  comb: { en: 'Ojas' } as LText,
  modern: { en: 'A modern interpretation' } as LText,
  corners: [
    { sa: { deva: 'प्राण', iast: 'prāṇa' }, name: { en: 'Life-force' }, dosha: 'vata' },
    { sa: { deva: 'तेजस्', iast: 'tejas' }, name: { en: 'Radiance' }, dosha: 'pitta' },
    { sa: { deva: 'ओजस्', iast: 'ojas' }, name: { en: 'Vitality' }, dosha: 'kapha' },
  ] as { sa: Sanskrit; name: LText; dosha: Dosha }[],
  subtle: { en: 'subtle side of' } as LText,
};
