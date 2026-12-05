/**
 * Text for Module 1's interactives and diagrams. Kept in content (LText) so it can be translated and checked
 * like lesson text: no term before its lesson, no claim words, rich text well formed.
 */
import type { LText, Sanskrit, SourceTag } from '../schema';

/** Where in the course an idea is taught. Module ids point at the module page; lesson ids at the lesson. */
export type LearnMore = { module: string; lesson?: string; text: LText };

// ── 1.1 Ayurveda in Your Kitchen ──────────────────────────────────────
export type KitchenItem = { id: 'haldi-doodh' | 'ginger-tea' | 'khichdi' | 'sesame-oil' | 'tongue-scraper' | 'tulsi'; name: LText; local: string; what: LText; idea: LText; learn: LearnMore; tags: SourceTag[] };

export const KITCHEN_TITLE: LText = { en: 'Ayurveda in your kitchen' };
export const KITCHEN: KitchenItem[] = [
  {
    id: 'haldi-doodh', name: { en: 'Turmeric milk' }, local: 'haldi doodh',
    what: { en: 'Warm milk with turmeric and a pinch of black pepper, often given at bedtime to someone with a cold or a sore throat.' },
    idea: { en: 'Choosing food for its qualities. Ayurveda describes turmeric as warming, with a bitter and pungent taste, and warm milk as soothing and nourishing.' },
    learn: { module: 'm17', text: { en: 'Spices and the kitchen pharmacy, Module 17' } },
    tags: ['classical', 'modern'],
  },
  {
    id: 'ginger-tea', name: { en: 'Ginger tea' }, local: 'adrak chai',
    what: { en: 'Slices of fresh ginger simmered in water or tea, made when someone feels cold, heavy or has no appetite.' },
    idea: { en: 'Helping digestion. Fresh ginger is one of the most praised spices in Ayurveda for waking up a sluggish appetite.' },
    learn: { module: 'm5', lesson: '5.4', text: { en: 'Kindling the digestive fire gently, lesson 5.4' } },
    tags: ['classical'],
  },
  {
    id: 'khichdi', name: { en: 'Khichdi' }, local: 'khichdi',
    what: { en: 'Rice and split mung dal cooked soft together with a little ghee and mild spices: the meal many families make for anyone who is unwell or tired.' },
    idea: { en: 'Food that is easy to digest. When digestion is weak, Ayurveda prefers simple, warm, soft meals.' },
    learn: { module: 'm18', lesson: '18.3', text: { en: 'A gentle home reset with kitchari, lesson 18.3' } },
    tags: ['classical', 'modern'],
  },
  {
    id: 'sesame-oil', name: { en: 'A bottle of sesame oil' }, local: 'til ka tel',
    what: { en: 'Oil warmed and rubbed into the skin and scalp before a bath, a weekly or daily habit in many homes, especially in winter.' },
    idea: { en: 'A daily routine that cares for the body. Oil massage is part of the ideal day described in the classical texts.' },
    learn: { module: 'm11', lesson: '11.2', text: { en: 'Morning rituals, lesson 11.2' } },
    tags: ['classical'],
  },
  {
    id: 'tongue-scraper', name: { en: 'A copper tongue scraper' }, local: 'jibhi',
    what: { en: 'A curved strip of copper or steel, drawn gently over the tongue each morning before brushing.' },
    idea: { en: 'Morning cleansing. Cleaning the tongue appears among the morning habits in the classical texts.' },
    learn: { module: 'm11', lesson: '11.2', text: { en: 'Morning rituals, lesson 11.2' } },
    tags: ['classical'],
  },
  {
    id: 'tulsi', name: { en: 'The tulsi pot' }, local: 'tulsi',
    what: { en: 'Holy basil growing in a pot on the balcony or in the courtyard. A few leaves go into tea, and the plant is honoured in daily worship in many Hindu homes.' },
    idea: { en: 'Plants as part of daily life. Tulsi is valued in Ayurveda as well as in religious life. Herbs have real effects, so they deserve the same care as medicines.' },
    learn: { module: 'm17', text: { en: 'Key herbs and how to use them safely, Module 17' } },
    tags: ['classical', 'modern'],
  },
];

// ── 1.2 History Timeline ──────────────────────────────────────────────
export type Certainty = 'well-dated' | 'estimate' | 'debated';
export type TimelineEvent = { id: string; when: LText; sortYear: number; title: LText; text: LText; certainty: Certainty; refs?: string[] };

export const TIMELINE_TITLE: LText = { en: 'Two thousand years on palm leaves' };
export const TIMELINE_MYTH: LText = { en: 'The “5,000 years” claim' };
export const CERTAINTY: Record<Certainty, LText> = {
  'well-dated': { en: 'Well dated' },
  estimate: { en: 'Scholarly estimate' },
  debated: { en: 'Debated by scholars' },
};
export const TIMELINE: TimelineEvent[] = [
  {
    id: 'atharvaveda', when: { en: 'About 1200–1000 BCE' }, sortYear: -1100,
    title: { en: 'Healing hymns in the Atharvaveda' },
    text: { en: 'Charms and hymns against fever, cough and other illnesses, and praise for healing plants. The roots of Ayurveda, though not yet a medical system.' },
    certainty: 'estimate',
  },
  {
    id: 'charaka', when: { en: 'About 100 BCE – 200 CE' }, sortYear: 50,
    title: { en: 'The Charaka Samhita' },
    text: { en: 'Charaka revises an older treatise by Agnivesha into a great compendium of internal medicine. Dridhabala later completes its missing chapters.' },
    certainty: 'debated', refs: ['meulenbeld-himl'],
  },
  {
    id: 'sushruta', when: { en: 'Early centuries CE, revised for several centuries' }, sortYear: 200,
    title: { en: 'The Sushruta Samhita' },
    text: { en: 'The great text of surgery and anatomy. Its oldest layer may be about as old as Charaka’s; its final section was added later.' },
    certainty: 'debated', refs: ['meulenbeld-himl'],
  },
  {
    id: 'ashtanga-hridayam', when: { en: 'About 7th century CE' }, sortYear: 650,
    title: { en: 'Vagbhata’s Ashtanga Hridayam' },
    text: { en: 'An elegant synthesis of Charaka and Sushruta in verse. It becomes one of the most widely studied Ayurvedic textbooks, and is later translated into Tibetan.' },
    certainty: 'estimate', refs: ['meulenbeld-himl'],
  },
  {
    id: 'later-manuals', when: { en: 'About 700–1600 CE' }, sortYear: 1100,
    title: { en: 'New manuals' },
    text: { en: 'Later authors write specialised works: the Madhava Nidana on diagnosis, the Sharngadhara Samhita on pharmacy, and the Bhavaprakasha (16th century), which describes newly known diseases and medicines.' },
    certainty: 'estimate', refs: ['meulenbeld-himl'],
  },
  {
    id: 'colonial', when: { en: '19th century' }, sortYear: 1850,
    title: { en: 'Loss of official support' },
    text: { en: 'Under British rule, Western medicine becomes the medicine of the state, and Ayurveda continues mostly in families and local practice.' },
    certainty: 'well-dated',
  },
  {
    id: 'revival', when: { en: '1902' }, sortYear: 1902,
    title: { en: 'Revival: colleges and pharmacies' },
    text: { en: 'Around 1900, new colleges, journals and pharmacies appear. The Arya Vaidya Sala at Kottakkal in Kerala, founded in 1902, still runs today.' },
    certainty: 'well-dated',
  },
  {
    id: 'ministry', when: { en: '2014' }, sortYear: 2014,
    title: { en: 'A ministry of its own' },
    text: { en: 'India’s department for Ayurveda, yoga and other traditional systems becomes the Ministry of Ayush.' },
    certainty: 'well-dated', refs: ['ministry-of-ayush'],
  },
  {
    id: 'ncism', when: { en: '2021' }, sortYear: 2021,
    title: { en: 'A new regulator' },
    text: { en: 'The National Commission for Indian System of Medicine (NCISM) starts to regulate the education and practice of Ayurveda in India.' },
    certainty: 'well-dated', refs: ['ncism'],
  },
];

// ── 1.3 Health Mandala ────────────────────────────────────────────────
export type MandalaPart = { id: 'doshas' | 'agni' | 'dhatu-mala' | 'self' | 'senses' | 'mind'; ring: 'body' | 'inner'; title: LText; sa: Sanskrit; meaning: LText; sign: LText; learn: LearnMore };

export const MANDALA_TITLE: LText = { en: 'The Health Mandala' };
export const MANDALA_CENTRE: { title: LText; sa: Sanskrit; text: LText } = {
  title: { en: 'Healthy' },
  sa: { deva: 'स्वस्थ', iast: 'svastha' },
  text: { en: '“Established in oneself”: all six parts in their own balance.' },
};
export const MANDALA: MandalaPart[] = [
  {
    id: 'doshas', ring: 'body', title: { en: 'Balanced doshas' }, sa: { deva: 'समदोष', iast: 'samadoṣa' },
    meaning: { en: 'The three forces of movement, transformation and structure are each in their own balance.' },
    sign: { en: 'Your energy, sleep and digestion feel much the same from one day to the next.' },
    learn: { module: 'm3', text: { en: 'The three doshas, Module 3' } },
  },
  {
    id: 'agni', ring: 'body', title: { en: 'Balanced agni' }, sa: { deva: 'समाग्नि', iast: 'samāgni' },
    meaning: { en: 'The digestive fire is neither weak nor fierce.' },
    sign: { en: 'You feel real hunger at mealtimes, and light rather than heavy after eating.' },
    learn: { module: 'm5', text: { en: 'Agni and ama, Module 5' } },
  },
  {
    id: 'dhatu-mala', ring: 'body', title: { en: 'Balanced tissues and wastes' }, sa: { deva: 'समधातुमलक्रिय', iast: 'samadhātumalakriya' },
    meaning: { en: 'The tissues are well nourished, and the body’s wastes leave regularly.' },
    sign: { en: 'Steady strength, and bowel movements that are regular and easy.' },
    learn: { module: 'm6', text: { en: 'Tissues, wastes and channels, Module 6' } },
  },
  {
    id: 'self', ring: 'inner', title: { en: 'A clear, content self' }, sa: { deva: 'प्रसन्नात्मा', iast: 'prasannātmā' },
    meaning: { en: 'The self is at peace: a quiet sense of who you are and what matters.' },
    sign: { en: 'Moments of contentment, and a sense that your days have meaning.' },
    learn: { module: 'm13', text: { en: 'Mind and the three qualities, Module 13' } },
  },
  {
    id: 'senses', ring: 'inner', title: { en: 'Clear senses' }, sa: { deva: 'प्रसन्नेन्द्रिय', iast: 'prasannendriya' },
    meaning: { en: 'The senses work clearly, and are neither dulled nor overwhelmed.' },
    sign: { en: 'Food tastes good, and you can enjoy sights and sounds without feeling flooded by them.' },
    learn: { module: 'm11', text: { en: 'Daily routine, including care of the senses, Module 11' } },
  },
  {
    id: 'mind', ring: 'inner', title: { en: 'A clear, calm mind' }, sa: { deva: 'प्रसन्नमनस्', iast: 'prasannamanas' },
    meaning: { en: 'The mind is calm and clear, able to focus and able to rest.' },
    sign: { en: 'You can concentrate when you need to, and switch off when it is time to sleep.' },
    learn: { module: 'm13', text: { en: 'Mind and the three qualities, Module 13' } },
  },
];
export const MANDALA_RATINGS: { value: 1 | 2 | 3; label: LText }[] = [
  { value: 3, label: { en: 'Mostly true' } },
  { value: 2, label: { en: 'Sometimes' } },
  { value: 1, label: { en: 'Rarely' } },
];

// ── 1.4 Three Pillars Tripod ──────────────────────────────────────────
export type Pillar = { id: 'food' | 'sleep' | 'energy'; title: LText; short: LText; sa: Sanskrit; question: LText; low: LText; levels: [LText, LText, LText, LText, LText] };

export const PILLARS_TITLE: LText = { en: 'Your three-legged stool' };
export const PILLARS: Pillar[] = [
  {
    id: 'food', title: { en: 'Food' }, short: { en: 'Food' }, sa: { deva: 'आहार', iast: 'āhāra' },
    question: { en: 'Over the last two weeks, how regular and nourishing were your meals?' },
    low: { en: 'Start with one fixed mealtime, ideally lunch, and eat it sitting down, without a screen.' },
    levels: [{ en: 'Chaotic' }, { en: 'Often rushed' }, { en: 'Mixed' }, { en: 'Mostly good' }, { en: 'Regular and nourishing' }],
  },
  {
    id: 'sleep', title: { en: 'Sleep' }, short: { en: 'Sleep' }, sa: { deva: 'निद्रा', iast: 'nidrā' },
    question: { en: 'Over the last two weeks, how well and how long did you sleep?' },
    low: { en: 'Start with a fixed bedtime, 30 minutes earlier than usual, and dim the screens an hour before it.' },
    levels: [{ en: 'Very poorly' }, { en: 'Short or broken' }, { en: 'Mixed' }, { en: 'Mostly good' }, { en: 'Long and restful' }],
  },
  {
    id: 'energy', title: { en: 'Wise use of energy' }, short: { en: 'Energy' }, sa: { deva: 'ब्रह्मचर्य', iast: 'brahmacarya' },
    question: { en: 'Over the last two weeks, how well did you protect your energy from what drains it?' },
    low: { en: 'Start by saying no to one thing this week that drains you, whether a late night, a habit or an obligation.' },
    levels: [{ en: 'Running on empty' }, { en: 'Often drained' }, { en: 'Mixed' }, { en: 'Mostly balanced' }, { en: 'Well protected' }],
  },
];
export const PILLARS_TEXT = {
  steady: { en: 'Your stool stands level. Keep all three legs strong, and notice early if one starts to slip.' } as LText,
  start: { en: 'Your shortest leg is {{pillar}}. Start there:' } as LText,
  tie: { en: 'Two legs are equally short. Start with whichever feels easier to change.' } as LText,
};

// ── Diagram labels ────────────────────────────────────────────────────
export const FOUR_STRANDS = {
  strands: [
    { id: 'body', label: { en: 'Body' } as LText, sa: 'śarīra' },
    { id: 'senses', label: { en: 'Senses' } as LText, sa: 'indriya' },
    { id: 'mind', label: { en: 'Mind' } as LText, sa: 'sattva' },
    { id: 'self', label: { en: 'Self' } as LText, sa: 'ātman' },
  ],
  cord: { label: { en: 'Life' } as LText, sa: 'āyus' },
  note: { en: 'If one strand frays, the whole cord is weaker.' } as LText,
};

export const EIGHT_BRANCHES = {
  hub: { en: 'Ayurveda' } as LText,
  spokes: [
    { label: { en: 'Internal medicine' } as LText, sa: 'kāyacikitsā' },
    { label: { en: 'Children’s health' } as LText, sa: 'kaumārabhṛtya' },
    { label: { en: 'The mind' } as LText, sa: 'bhūtavidyā' },
    { label: { en: 'Eyes, ears, nose, mouth and head' } as LText, sa: 'śālākya' },
    { label: { en: 'Surgery' } as LText, sa: 'śalya' },
    { label: { en: 'Poisons and antidotes' } as LText, sa: 'agadatantra' },
    { label: { en: 'Rejuvenation' } as LText, sa: 'rasāyana' },
    { label: { en: 'Reproductive health' } as LText, sa: 'vājīkaraṇa' },
  ],
};

export const HEALTH_VERSE = {
  phrases: [
    { iast: 'samadoṣaḥ', label: { en: 'balanced doshas' } as LText },
    { iast: 'samāgniḥ', label: { en: 'balanced agni' } as LText },
    { iast: 'samadhātumalakriyaḥ', label: { en: 'balanced tissues and wastes' } as LText },
    { iast: 'prasanna-ātmā', label: { en: 'a clear, content self' } as LText },
    { iast: 'prasanna-indriya', label: { en: 'clear senses' } as LText },
    { iast: 'prasanna-manāḥ', label: { en: 'a clear, calm mind' } as LText },
  ],
  centre: { iast: 'svastha', label: { en: 'healthy' } as LText },
  rings: { body: { en: 'The body' } as LText, inner: { en: 'The inner life' } as LText },
};

export const TRIPOD = {
  seat: { en: 'Life' } as LText,
  legs: [
    { label: { en: 'Food' } as LText, sa: 'āhāra' },
    { label: { en: 'Sleep' } as LText, sa: 'nidrā' },
    { label: { en: 'Wise use of energy' } as LText, sa: 'brahmacarya' },
  ],
  note: { en: 'If one leg is short, the whole seat tips.' } as LText,
};

export const SOURCE_TAG_PROMISES: Record<SourceTag, LText> = {
  classical: { en: 'What the classical Ayurvedic texts say, cited by name and chapter.' },
  'yoga-tantra': { en: 'Ideas from the yoga and tantra traditions: related to Ayurveda, but from different texts.' },
  modern: { en: 'Modern interpretations, adaptations and simplifications, including foods that reached India after the classical texts.' },
  research: { en: 'What scientific studies have found, rated strong, moderate, limited or no good evidence.' },
};
