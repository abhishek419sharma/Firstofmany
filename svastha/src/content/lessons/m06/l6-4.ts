import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '6.4',
  module: 'm6',
  title: { en: 'Ojas, Tejas and Prana' },
  sa: { deva: 'ओजस्', iast: 'ojas' },
  minutes: 11,
  tags: ['classical', 'modern', 'research'],
  objectives: [
    { en: 'Explain what ojas is, and describe its ten qualities' },
    { en: 'Name the things the classical texts say drain ojas, and the habits that build it' },
    { en: 'Tell the classical teaching on ojas apart from the modern trio of prana, tejas and ojas' },
  ],
  hook: {
    setting: 'india',
    art: 'honeycomb',
    text: { en: 'In the Nilgiri hills, honey gatherers climb down cliffs on rope ladders to reach the combs of wild rock bees. A single comb holds the work of thousands of bees, each of which has visited hundreds of flowers and taken only a tiny drop of nectar from each. The honey is the best of every flower, gathered and concentrated. Ayurveda describes your vitality in much the same way.' },
  },
  core: [
    { type: 'heading', text: { en: 'The essence of all the tissues' } },
    {
      type: 'p',
      text: { en: 'In Lesson 6.1 the seven tissues were built one after another. Sushruta says the finest essence of all seven, from plasma to reproductive tissue, is [[ojas|ojas]], and that it is what we call strength, [[bala|bala]]. It is not an eighth tissue. It is the best of all seven, the way honey is the best of the flowers.' },
      cite: [{ text: 'sushruta', sthana: 'sutra', chapter: 15 }],
    },
    {
      type: 'p',
      text: { en: 'Charaka places ojas in the heart, and says that when it is lost, life is lost. He describes it as the colour of ghee, with the taste of honey.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 17 }],
    },
    {
      type: 'p',
      text: { en: 'He also gives the simile in the picture below: as bees gather honey from fruits and flowers, ojas is gathered from all the tissues.' },
      cite: [{ text: 'charaka' }],
    },
    {
      type: 'diagram',
      id: 'ojas-honey',
      alt: { en: 'Above, bees carry nectar from flowers to a honeycomb labelled ojas: a classical simile. Below, a triangle joins prana, tejas and ojas, labelled as the subtle sides of Vata, Pitta and Kapha: a modern interpretation.' },
      longDesc: { en: 'The top half shows seven flowers in a row, one for each tissue from plasma to reproductive tissue, and bees flying from them to a honeycomb, whose central cell glows and is labelled ojas. The caption reads: “As bees gather honey from flowers, ojas gathers from all the tissues”, marked as a classical simile. A dashed line separates the bottom half, which is marked as a modern interpretation. It shows a triangle with a corner for each of three words: prana, life-force, the subtle side of Vata; tejas, radiance, the subtle side of Pitta; and ojas, vitality, the subtle side of Kapha.' },
      caption: { en: 'Above: a classical simile (Charaka Samhita). Below: a modern pairing that the classical texts do not make.' },
    },
    { type: 'heading', text: { en: 'Ten qualities' } },
    {
      type: 'p',
      text: { en: 'Charaka lists ten qualities of ojas, in the language of Module 2: [[guru|heavy]], [[shita|cool]], [[mridu|soft]], [[shlakshna|smooth]], dense, sweet, [[sthira|stable]], [[prasanna|clear]], [[picchila|slimy]] and [[snigdha|oily]]. He gives them in his chapter on alcohol, because alcohol has ten qualities that are the exact opposite: light, hot, sharp and so on. That, he explains, is why too much alcohol undoes ojas.' },
      cite: [{ text: 'charaka', sthana: 'chikitsa', chapter: 24 }],
    },
    {
      type: 'p',
      text: { en: 'Notice how close these are to Kapha’s qualities. Ojas is often described as Kapha at its best: the steadiness, smoothness and strength of Kapha, without its dullness.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'What drains ojas' } },
    {
      type: 'p',
      text: { en: 'Both great texts list what depletes ojas. Charaka names too much exercise, fasting, worry, dry or too little food, wind and sun, fear, grief, drying drinks, staying awake at night, losing too much blood or other fluids, and age. Sushruta’s list is injury, wasting, anger, grief, worry, exhaustion and hunger.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 17 }, { text: 'sushruta', sthana: 'sutra', chapter: 15 }],
    },
    {
      type: 'p',
      text: { en: 'Sushruta describes ojas running low in three stages: first it is loosened and the body feels weak and slack; then it is disturbed, with heaviness and dullness; and finally it is depleted, with fainting and wasting. The last stage is serious illness, not a bad week.' },
      cite: [{ text: 'sushruta', sthana: 'sutra', chapter: 15 }],
    },
    { type: 'heading', text: { en: 'What builds ojas' } },
    {
      type: 'p',
      text: { en: 'Turn the drainers around and you have the builders: enough sleep, regular nourishing meals, a calm mind, moderate exercise and rest after effort. Modern teachers add foods that share the qualities of ojas, such as milk, ghee, dates and almonds, for those who digest them well, and time with people you love.' },
    },
    { type: 'heading', text: { en: 'Prana, tejas and ojas: a modern trio' } },
    {
      type: 'callout', tone: 'note', title: { en: 'A modern interpretation' }, tags: ['modern'],
      text: { en: 'Modern teachers, among them David Frawley, pair ojas with [[tejas|tejas]], radiance, and [[prana|prana]], life-force, as the subtle, positive sides of the three doshas: prana of Vata, tejas of Pitta and ojas of Kapha. It is a useful picture of balance, energy, clarity and resilience together. But it is a modern pairing: Charaka and Sushruta do not group the three this way.' },
    },
    {
      type: 'p',
      text: { en: 'Modern writers often translate ojas as “immunity”. That is a reading, not a translation. In the classical texts ojas is wider: strength, steadiness and the healthy working of body and mind, as well as resistance to illness. Research cannot measure ojas, but it can test some of the drainers, and the evidence panel in this lesson shows that two of them, short sleep and long-lasting stress, really do weaken the body’s defences.' },
    },
  ],
  interactives: [
    { id: 'ojas-meter', prompt: { en: 'Choose what your day held and watch the meter fill or drain, with a reason for each change. It is a teaching picture, not a measurement.' } },
  ],
  forYou: {
    vata: { en: 'Vata drains ojas fastest: worry, irregular meals, late nights and overwork all count. A steady routine, warm, nourishing food and early nights are your best builders.' },
    pitta: { en: 'Pitta burns ojas through intensity: anger, overwork, competing, too much heat or alcohol. Rest, cooling food, time outdoors in the evening and time with friends rebuild it.' },
    kapha: { en: 'Kapha shares most of the qualities of ojas, and teachers say Kapha types often have plenty of it. Keep it clear rather than dull: daily movement and lighter meals stop steadiness turning into heaviness.' },
    dual: {
      VP: { en: 'As a Vata-Pitta type, worry and intensity can drain you twice over. Protect your sleep and your mealtimes before anything else.' },
      PK: { en: 'As a Pitta-Kapha type, you usually have good reserves. Guard them from overwork and late nights, and keep moving.' },
      VK: { en: 'As a Vata-Kapha type, irregular habits drain you and heaviness dulls you. Warm, regular meals and gentle daily exercise build clear, steady ojas.' },
    },
    tridoshic: { en: 'With all three doshas close, your ojas is often steady. Notice what drains you most, whether sleep, stress or skipped meals, and guard against it.' },
    unassessed: { en: 'Whatever your type, sleep and calm are the two builders that research and tradition agree on most. Start with those.' },
  },
  tryToday: {
    text: { en: 'Tonight, protect your sleep: switch off screens an hour before bed, dim the lights, and go to bed at a time that gives you seven or more hours. Charaka counts staying awake at night among the drainers of ojas.' },
    minutes: 2,
    habit: { id: 'screens-off', label: { en: 'Screens off an hour before bed' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Do sleep and stress affect resilience?' },
        tradition: {
          text: { en: 'Staying awake at night, worry and grief drain ojas, the essence that gives strength and resistance to illness.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 17 }],
        },
        research: {
          text: { en: 'In one study, 164 healthy adults wore sleep monitors for a week and were then given a cold virus. The people who slept least were about four times as likely to catch a cold as those who slept longest.[^prather-2015] A review of about 300 studies found that brief stress can sharpen some immune responses, but long-lasting stress dampens them.[^segerstrom-miller-2004] This cannot measure ojas, which no one can measure, but it supports the classical idea that sleep and a calm mind protect the body.' },
          evidence: 'moderate',
          refs: ['prather-2015', 'segerstrom-miller-2004'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Ojas is the finest essence of all seven tissues, and Sushruta calls it strength (Sushruta Samhita, Sutrasthana ch. 15).' },
    { en: 'Its ten qualities include heavy, cool, smooth, stable, sweet and oily, the exact opposite of alcohol’s (Charaka Samhita, Chikitsa Sthana ch. 24).' },
    { en: 'Worry, grief, anger, overwork, hunger and staying awake at night all drain it; sleep, regular meals and a calm mind build it.' },
    { en: 'Prana, tejas and ojas as the subtle sides of Vata, Pitta and Kapha is a modern pairing, not a classical one.' },
  ],
  quiz: [
    {
      id: '6.4-q1', kind: 'single', examEligible: true,
      prompt: { en: 'What is ojas, according to Sushruta?' },
      options: [
        { text: { en: 'The finest essence of all seven tissues, also called strength' }, correct: true, why: { en: 'Right. Sushruta calls it the finest essence of the tissues from plasma to reproductive tissue, and says it is what we call strength.' } },
        { text: { en: 'An eighth tissue, built after reproductive tissue' }, correct: false, why: { en: 'Ojas is not an eighth tissue. It is the essence of all seven.' } },
        { text: { en: 'A waste product of the reproductive tissue' }, correct: false, why: { en: 'Ojas is the best of the tissues, not a waste.' } },
        { text: { en: 'Another name for the digestive fire' }, correct: false, why: { en: 'The digestive fire builds the tissues; ojas is their finest essence.' } },
      ],
    },
    {
      id: '6.4-q2', kind: 'multi', examEligible: true,
      prompt: { en: 'Which of these do Charaka or Sushruta say drain ojas? Choose all that apply.' },
      options: [
        { text: { en: 'Worry' }, correct: true, why: { en: 'Yes. Both texts name worry.' } },
        { text: { en: 'Grief' }, correct: true, why: { en: 'Yes. Both texts name grief.' } },
        { text: { en: 'Staying awake at night' }, correct: true, why: { en: 'Yes. Charaka names staying awake at night.' } },
        { text: { en: 'Anger' }, correct: true, why: { en: 'Yes. Sushruta names anger.' } },
        { text: { en: 'Regular, nourishing meals' }, correct: false, why: { en: 'No. Regular meals build ojas; it is fasting and too little food that drain it.' } },
      ],
    },
    {
      id: '6.4-q3', kind: 'true-false',
      prompt: { en: 'Charaka groups prana, tejas and ojas as the subtle sides of Vata, Pitta and Kapha.' },
      answer: false,
      whyTrue: { en: 'No. That pairing comes from modern teachers. Charaka and Sushruta do not group the three this way.' },
      whyFalse: { en: 'Right. It is a modern interpretation, a useful picture, but not a classical teaching.' },
    },
    {
      id: '6.4-q4', kind: 'single',
      prompt: { en: 'Which simile does Charaka use for how ojas is gathered?' },
      options: [
        { text: { en: 'Bees gathering honey from fruits and flowers' }, correct: true, why: { en: 'Right. Ojas is gathered from all the tissues, as honey is gathered from many flowers.' } },
        { text: { en: 'Milk turning into curd' }, correct: false, why: { en: 'That is one of the commentators’ pictures of how the tissues are fed, from Lesson 6.1.' } },
        { text: { en: 'Pigeons carrying grain to their nests' }, correct: false, why: { en: 'That is another of the commentators’ pictures from Lesson 6.1.' } },
        { text: { en: 'Water filling a row of lakes' }, correct: false, why: { en: 'That was the picture of channels in Lesson 6.3, not ojas.' } },
      ],
    },
    {
      id: '6.4-q5', kind: 'single',
      prompt: { en: 'Why does Charaka say too much alcohol harms ojas?' },
      options: [
        { text: { en: 'Alcohol’s ten qualities are the exact opposite of the ten qualities of ojas' }, correct: true, why: { en: 'Right. Alcohol is light, hot and sharp, among other things, where ojas is heavy, cool and soft (Charaka Samhita, Chikitsa Sthana ch. 24).' } },
        { text: { en: 'Alcohol is a waste product' }, correct: false, why: { en: 'Charaka’s reason is about qualities: alcohol’s are the opposite of those of ojas.' } },
        { text: { en: 'Alcohol blocks the channels of the mind' }, correct: false, why: { en: 'Charaka’s reason here is the opposition of qualities.' } },
        { text: { en: 'Alcohol is too heavy to digest' }, correct: false, why: { en: 'In Charaka’s description alcohol is light, not heavy: the opposite of ojas.' } },
      ],
    },
  ],
  introduces: ['ojas', 'prana'],
};
