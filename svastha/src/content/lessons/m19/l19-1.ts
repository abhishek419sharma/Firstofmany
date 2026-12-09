import type { Lesson } from '../../schema';

/** Charaka, Sutrasthana chs 5–8: the four chapters on the healthy person (quantity of food, the seasons, the urges, the senses and good conduct). */
const CH_SU_5 = { text: 'charaka', sthana: 'sutra', chapter: 5 } as const;
const CH_SU_6 = { text: 'charaka', sthana: 'sutra', chapter: 6 } as const;
const CH_SU_7 = { text: 'charaka', sthana: 'sutra', chapter: 7 } as const;
const CH_SU_8 = { text: 'charaka', sthana: 'sutra', chapter: 8 } as const;
/** Charaka, Chikitsasthana ch. 15: agni, the root of life. */
const CH_CHI_15 = { text: 'charaka', sthana: 'chikitsa', chapter: 15 } as const;
/** Charaka, Sutrasthana ch. 11: the three supports of life. */
const CH_SU_11 = { text: 'charaka', sthana: 'sutra', chapter: 11 } as const;

export const lesson: Lesson = {
  id: '19.1',
  module: 'm19',
  title: { en: 'Seeing the Whole Picture' },
  sa: { deva: 'स्वस्थवृत्त', iast: 'svasthavṛtta' },
  minutes: 10,
  tags: ['classical', 'yoga-tantra', 'modern', 'research'],
  objectives: [
    { en: 'Connect the main ideas of the course, from the elements to daily practice, in one chain' },
    { en: 'Explain what svasthavritta, the regimen of the healthy, means' },
    { en: 'Choose where to start: agni, sleep and routine first' },
  ],
  hook: {
    setting: 'global',
    art: 'full-notebook',
    text: { en: 'Leila has filled a whole notebook over eighteen modules: elements and qualities, a dosha clock, six seasons, three gunas, seven chakras, twenty-five herbs. “I know so much more,” she tells her sister, “and I have no idea where to start.” Her sister, who has never opened the course, asks one question: “If you could change only one thing, what would it be?”' },
  },
  core: [
    { type: 'heading', text: { en: 'One idea, many layers' } },
    {
      type: 'p',
      text: { en: 'Almost everything in this course grows from one rule you met in Lesson 2.3: like increases like, and opposites balance. The five elements combine into the three doshas. Each dosha is a set of qualities, and your constitution is your own mix of them. Every module since, from food to the seasons to the breath, has been a way of meeting a quality that is running high with its opposite, at the right time and in the right amount.' },
    },
    {
      type: 'diagram',
      id: 'course-tree',
      alt: { en: 'The course drawn as a tree: health in the ground, the foundations as roots, the inner workings as the trunk, four branches and a plan as the fruit.' },
      longDesc: { en: 'A tree. In the ground, health, the aim of the whole course. The roots are the foundations: the elements, the qualities, the doshas and your constitution. The trunk is the inner workings: agni, the tissues and ojas. Four branches grow from it: food, rhythms of the day and the year, the mind and its energy, and practices and remedies. At the top hangs the fruit: your plan, the part you live by every day.' },
      caption: { en: 'The course as a tree: the roots feed everything above them.' },
    },
    { type: 'heading', text: { en: 'The chain of cause' } },
    {
      type: 'p',
      text: { en: 'Read the course as a chain. The doshas rise and fall with the hours of the day and the seasons of the year. [[agni|Agni]], the digestive fire, turns food into the tissues, one after another, and finally into [[ojas|ojas]], the essence of strength. When the fire falters, [[ama|ama]] forms and clogs the channels, and a dosha that has built up can spread and settle wherever a tissue is weak: the six stages of Module 7. Food, routine, the seasons and practice are how you keep the chain running well, and the earlier you act, the less there is to undo.' },
    },
    {
      type: 'p',
      text: { en: 'The yoga traditions add a second map, of [[prana|prana]], the channels and the chakras (Modules 14 and 15). It describes the same person from the inside, and breath and meditation are where the two maps meet.' },
    },
    { type: 'heading', text: { en: 'The regimen of the healthy' } },
    {
      type: 'p',
      text: { en: 'Near the start of his book, Charaka gives four chapters to the healthy person: how much to eat, how to live through the seasons, which urges never to hold back and which to restrain, and how to care for the senses and live well. The tradition calls this [[svasthavritta|svasthavṛtta]], the regimen of the healthy. It is what this whole course has been about: not a list of treatments, but a way of living that keeps a healthy person well.' },
      cite: [CH_SU_5, CH_SU_6, CH_SU_7, CH_SU_8],
    },
    { type: 'term', term: 'svasthavritta' },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'First things first' } },
    {
      type: 'p',
      text: { en: 'With so much to choose from, where should you begin? This course suggests three foundations, in this order. **Agni**, because Charaka calls the fire the root of life, and a steady appetite and easy digestion are the first signs of balance (Lesson 5.1). **Sleep**, one of the three supports of life (Lesson 1.4). And **routine**, because regular times for waking, eating and sleeping steady everything else (Module 11). Food for your type and the seasons build on these; breath, practice and the mind come next; herbs after that; and purifying treatments, only with a doctor, last of all.' },
      cite: [CH_CHI_15, CH_SU_11],
    },
    {
      type: 'diagram',
      id: 'first-things-first',
      alt: { en: 'A stack of four layers: agni, sleep and routine at the bottom, then food and the seasons, then the mind, practice and herbs, and purifying treatments at the top.' },
      longDesc: { en: 'Four layers, built from the bottom up. First, the foundation: agni, sleep and routine. Next: food for your type and the seasons. Then: the mind, breath and practice, and herbs. Last, and only with a doctor: purifying treatments. Each layer rests on the ones below it.' },
      caption: { en: 'Build from the bottom: agni, sleep and routine first.' },
    },
    {
      type: 'callout',
      tone: 'note',
      title: { en: 'A suggestion, not a ranking from the texts' },
      text: { en: 'This order is the course’s own suggestion, built on the weight the classical texts give to the fire, to sleep and to daily and seasonal routine. The texts do not rank them in this way, and a practitioner may start you somewhere else.' },
      tags: ['modern'],
    },
    {
      type: 'p',
      text: { en: 'Research points the same way. In a model built on large cohort studies, five everyday habits, never smoking, a healthy weight, half an hour of activity a day, little alcohol and a good diet, went with more than a decade of extra life at 50.[^li-2018] Both short and long sleep go with a higher risk of early death,[^cappuccio-2010] and in one large study, people who kept regular sleep times had a lower risk of dying over the next eight years than those who did not.[^windred-2024] None of these studies tested Ayurveda, and they show what tends to go with good health, not a guarantee for one person.' },
    },
  ],
  interactives: [
    { id: 'concept-map', prompt: { en: 'Choose any topic to see what it is, how it connects and which lessons to revise, or walk the chain from health to your plan. Each topic can show the flashcards from its lessons.' } },
  ],
  forYou: {
    vata: { en: 'For you, routine comes first: the same times for waking, meals and sleep calm Vata more than any single food or herb.' },
    pitta: { en: 'Your fire is usually strong, so protect it: never skip lunch, and leave the evening for winding down rather than for one more task.' },
    kapha: { en: 'Your foundation is movement and a light evening meal: an early, light dinner keeps your slow fire bright, and a morning walk starts the day.' },
    unassessed: { en: 'Start with the three foundations everyone shares: real hunger before meals, enough sleep and the same times each day.' },
  },
  tryToday: {
    text: { en: 'Answer Leila’s sister: if you could change only one thing, what would it be? Write it in one line that says what, when and where, such as: lunch at the table by one o’clock. That line is the seed of your plan.' },
    minutes: 5,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Everyday habits and long life' },
        tradition: {
          text: { en: 'The regimen of the healthy, followed every day and every season, keeps a healthy person well.' },
          tags: ['classical'],
          cite: [CH_SU_5, CH_SU_6],
        },
        research: {
          text: { en: 'In a model built on large cohorts, five healthy habits at 50 went with about 14 more years of life for women and 12 for men.' },
          evidence: 'moderate',
          refs: ['li-2018'],
        },
      },
      {
        topic: { en: 'Sleep and regular times' },
        tradition: {
          text: { en: 'Sleep is one of the three supports of life, and a daily routine keeps the doshas steady.' },
          tags: ['classical'],
          cite: [CH_SU_11],
        },
        research: {
          text: { en: 'Short and long sleep both go with higher mortality, and regular sleep times with lower mortality, in observational studies.' },
          evidence: 'moderate',
          refs: ['cappuccio-2010', 'windred-2024'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'The course is one chain: elements make doshas, doshas meet agni, agni builds the tissues and ojas, and imbalance grows in six stages.' },
    { en: 'Svasthavritta, the regimen of the healthy, is a way of living that keeps a healthy person well: Charaka gives it four chapters.' },
    { en: 'Start with three foundations: agni, sleep and routine; then food and the seasons; then practice and herbs.' },
    { en: 'Purifying treatments come last, and only with a qualified doctor.' },
  ],
  quiz: [
    {
      id: '19.1-q1', kind: 'single', examEligible: true,
      prompt: { en: 'What does svasthavritta mean?' },
      options: [
        { text: { en: 'The regimen of the healthy: the routines and conduct that keep a healthy person well' }, correct: true, why: { en: 'Right: Charaka gives it four chapters near the start of his book.' } },
        { text: { en: 'A cleansing treatment in a clinic' }, correct: false, why: { en: 'That is purification, the five actions of Module 18.' } },
        { text: { en: 'The study of the pulse' }, correct: false, why: { en: 'Pulse reading is one part of a practitioner’s examination (Lesson 7.4).' } },
        { text: { en: 'A herbal tonic' }, correct: false, why: { en: 'Svasthavritta is a way of living, not a medicine.' } },
      ],
    },
    {
      id: '19.1-q2', kind: 'order',
      prompt: { en: 'Put these in the order the course builds them, from the first idea to the last.' },
      items: [
        { text: { en: 'The five elements' }, why: { en: 'Everything is made of them: the starting point (Module 2).' } },
        { text: { en: 'The three doshas' }, why: { en: 'The elements combine into the doshas (Module 3).' } },
        { text: { en: 'Agni, the digestive fire' }, why: { en: 'The fire transforms food, and each type has its typical fire (Module 5).' } },
        { text: { en: 'The seven tissues and ojas' }, why: { en: 'The fire builds the tissues one after another, ending in ojas (Module 6).' } },
        { text: { en: 'Your personal plan' }, why: { en: 'The plan puts all of it into practice (Module 19).' } },
      ],
    },
    {
      id: '19.1-q3', kind: 'single', examEligible: true,
      prompt: { en: 'Which three foundations does this course suggest working on first?' },
      options: [
        { text: { en: 'Agni, sleep and routine' }, correct: true, why: { en: 'Right: the fire, sleep and regular times steady everything else.' } },
        { text: { en: 'Herbs, oils and supplements' }, correct: false, why: { en: 'Herbs build on the foundations; they do not replace them.' } },
        { text: { en: 'Panchakarma, fasting and detox teas' }, correct: false, why: { en: 'Purification comes last and only with a doctor, and detox teas are not Ayurvedic purification.' } },
        { text: { en: 'The chakras, mantras and crystals' }, correct: false, why: { en: 'The subtle body is a later layer, and crystals are not part of the course.' } },
      ],
    },
    {
      id: '19.1-q4', kind: 'true-false',
      prompt: { en: 'The suggested order, agni, sleep and routine first, is a ranking given in the classical texts.' },
      answer: false,
      whyTrue: { en: 'It is the course’s own suggestion, built on the weight the texts give to the fire, sleep and routine; the texts do not rank them this way.' },
      whyFalse: { en: 'Right: it is the course’s own suggestion, built on the weight the texts give to the fire, sleep and routine.' },
    },
    {
      id: '19.1-q5', kind: 'match',
      prompt: { en: 'Match each idea to what it is.' },
      pairs: [
        { left: { en: 'Agni' }, right: { en: 'The fire that transforms food' }, why: { en: 'Charaka calls it the root of life.' } },
        { left: { en: 'Ama' }, right: { en: 'Food the fire could not finish' }, why: { en: 'Heavy and sticky, it clogs the channels.' } },
        { left: { en: 'Ojas' }, right: { en: 'The essence of strength and immunity' }, why: { en: 'The finest product of good digestion.' } },
        { left: { en: 'Prakriti' }, right: { en: 'Your mix of the doshas from birth' }, why: { en: 'Live by your nature; correct your current state.' } },
      ],
    },
  ],
  introduces: ['svasthavritta'],
};
