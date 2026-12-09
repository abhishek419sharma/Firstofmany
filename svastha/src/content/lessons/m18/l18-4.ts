import type { Lesson } from '../../schema';

/** Charaka, Chikitsasthana ch. 1: rasayana, what it gives, the two ways of taking it, and the conduct that rejuvenates. */
const CH_CHI_1 = { text: 'charaka', sthana: 'chikitsa', chapter: 1 } as const;
/** Charaka, Sutrasthana ch. 4: the group of herbs that hold back ageing, amalaki among them. */
const CH_SU_4 = { text: 'charaka', sthana: 'sutra', chapter: 4 } as const;

export const lesson: Lesson = {
  id: '18.4',
  module: 'm18',
  title: { en: 'Rasayana, the Art of Rejuvenation' },
  sa: { deva: 'रसायन', iast: 'rasāyana' },
  minutes: 10,
  tags: ['classical', 'research'],
  objectives: [
    { en: 'Explain what rasayana means and what the tradition says it gives' },
    { en: 'Name rejuvenating foods, herbs and habits, including rejuvenation through conduct' },
    { en: 'Compare the tradition with what research says about lifestyle and ageing' },
  ],
  hook: {
    setting: 'india',
    art: 'temple-walk',
    text: { en: 'Every morning at six, Kamala Paati, who is 86, walks to the temple tank in Mylapore with two friends she has known for sixty years. They talk the whole way. At home she eats what she has always eaten: rice, dal, vegetables, a spoon of ghee and a gooseberry pickle. She sleeps early and is, her grandson says, impossible to argue with and impossible to stay angry with. Is there a secret?' },
  },
  core: [
    { type: 'heading', text: { en: 'The path of rasa' } },
    {
      type: 'p',
      text: { en: 'You met [[rasayana|rasāyana]] in Lesson 1.2 as one of the eight branches of Ayurveda: rejuvenation. The name is usually read as **rasa**, the nourishing first tissue (Lesson 6.1), and **ayana**, path: the way nourishment reaches every tissue. Charaka opens his book on treatment with it and lists what it gives: long life, memory, intelligence, freedom from disease, youthfulness, radiance, a good complexion and voice, and strength of body and senses.' },
      cite: [CH_CHI_1],
    },
    {
      type: 'p',
      text: { en: 'He describes two ways of taking it. In the indoor way, the person lives for a time in a specially built hut, after oleation, sweating and purification. In the outdoor way, they take it while going about ordinary life, in wind and sun. He advises beginning young, or at least in middle age. That is one reason the tradition places rejuvenation after panchakarma (Lesson 18.2), and why its everyday forms matter most for the rest of us.' },
      cite: [CH_CHI_1],
    },
    {
      type: 'diagram',
      id: 'rasayana-spokes',
      alt: { en: 'A wheel with ojas at the hub and six spokes: food, herbs, sleep, movement, people and conduct.' },
      longDesc: { en: 'A wheel. At the hub, a drop of honey labelled ojas, the essence the tradition says rejuvenation builds. Six spokes, each with examples. Food: milk and ghee, amla, dates, soaked almonds. Herbs: amalaki and chyawanprash, with care. Sleep: early to bed, seven to nine hours. Movement: walking or yoga at half your strength. People: time with those you love. Conduct ({sa|ācāra rasāyana}): truthfulness, calm, kindness and moderation. Under the wheel, the seven days of a week, because it turns by daily habits, not one-off treatments.' },
      caption: { en: 'Rejuvenation turns on six spokes, every day.' },
    },
    { type: 'heading', text: { en: 'Food that rejuvenates' } },
    {
      type: 'p',
      text: { en: 'Charaka counts the daily use of milk and ghee among the best things for rejuvenation. He places amalaki in his group of herbs that hold back ageing, [[vayahsthapana|vayaḥsthāpana]]; amla in any form, fresh, dried, as juice or as Kamala Paati’s pickle, is a food-strength way to take it. Modern teachers add dates and a few almonds soaked overnight. What these share is the quality of ojas itself (Lesson 6.4): sweet, unctuous and nourishing, taken in moderation and digested well.' },
      cite: [CH_CHI_1, CH_SU_4],
    },
    { type: 'term', term: 'vayahsthapana' },
    { type: 'heading', text: { en: 'Herbs, with care' } },
    {
      type: 'p',
      text: { en: 'The classical rasayana medicines include amalaki, haritaki and [[chyawanprash|chyawanprash]] (Lesson 17.5), and the rejuvenators of Lesson 17.3, such as ashwagandha and shatavari. They carry the same cautions: tell your doctor what you take, buy from makers who publish independent test results, and take anything stronger than a food amount only with a qualified practitioner.' },
    },
    { type: 'heading', text: { en: 'Sleep, people and conduct' } },
    {
      type: 'p',
      text: { en: 'Sleep is one of the three pillars of life (Lesson 1.4), and the night is when the tradition says the body rebuilds. People matter too: warm company is one of the oldest comforts there is. And Charaka ends his chapter on rejuvenating medicines with a list of conduct: telling the truth, freedom from anger, non-violence, moderation, kindness, respect for elders and teachers, and a calm, generous mind. He counts such a life as rejuvenation in its own right, [[achara-rasayana|ācāra rasāyana]] (Lesson 13.4). Kamala Paati’s secret is probably all of these together.' },
      cite: [CH_CHI_1],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'What research says' } },
    {
      type: 'p',
      text: { en: 'Research cannot test rasayana as the texts describe it, but it says a great deal about everyday habits and ageing. In a study modelled on data from large American cohorts, people who never smoked, kept a healthy weight, exercised for half an hour a day, drank little alcohol and ate well could expect, at 50, about 14 more years of life for women and 12 for men than people with none of those habits.[^li-2018] Across 148 studies, people with stronger social ties had about 50% greater odds of surviving through the follow-up, an effect as large as that of well-known risks such as smoking.[^holt-lunstad-2010] Both short and long sleep go with a higher risk of early death.[^cappuccio-2010]' },
    },
    {
      type: 'p',
      text: { en: 'The herbs have far less behind them. Amla has small trials, mostly of extracts,[^mskcc-amla] and chyawanprash has no large, well-run trials.[^sharma-2019] All these studies are of populations: they show what tends to go with a longer, healthier life, not a recipe that works for everyone. Still, the overlap with the tradition is striking. The everyday spokes of the wheel, food, sleep, movement, people and a calm, kind life, are the best-supported part of rasayana.' },
    },
  ],
  interactives: [
    { id: 'rasayana-wheel', prompt: { en: 'Tick the rejuvenating habits you keep on each day of this week. The wheel fills as the week goes, and the jar is your Ojas Meter from Lesson 6.4. Ticked habits join your habit list.' } },
  ],
  forYou: {
    vata: { en: 'Vata wears down fastest, so rejuvenation suits you most: warm milk with ghee at night, regular meals, early sleep and steady company.' },
    pitta: { en: 'Amla, ghee and rest from striving are your rasayana, and so is the conduct part: letting go of anger is classical rejuvenation.' },
    kapha: { en: 'Your rasayana is light: amla, movement every day, and only a little milk and ghee. Company and purpose keep you bright.' },
    unassessed: { en: 'Start with the spokes everyone shares: sleep, a walk, time with people you love and a kind word.' },
  },
  tryToday: {
    text: { en: 'Choose one spoke of the wheel and turn it today: an early night, a walk with a friend, a few soaked almonds, or a phone call to someone you have not spoken to for a while.' },
    minutes: 10,
    habit: { id: 'rasayana-spoke', label: { en: 'Turn one spoke of the rasayana wheel' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Everyday habits and long life' },
        tradition: {
          text: { en: 'Rejuvenation through food, sleep, routine and conduct gives long life, memory and strength.' },
          tags: ['classical'],
          cite: [CH_CHI_1],
        },
        research: {
          text: { en: 'In a model built on large cohort studies, five healthy habits at 50 went with about 14 more years for women and 12 for men.' },
          evidence: 'moderate',
          refs: ['li-2018'],
        },
      },
      {
        topic: { en: 'People and relationships' },
        tradition: {
          text: { en: 'Kindness, calm and good company are part of rejuvenating conduct.' },
          tags: ['classical', 'modern'],
        },
        research: {
          text: { en: 'Across 148 studies, stronger social ties went with about 50% greater odds of survival over the follow-up.' },
          evidence: 'moderate',
          refs: ['holt-lunstad-2010'],
        },
      },
      {
        topic: { en: 'Rasayana herbs' },
        tradition: {
          text: { en: 'Amalaki holds back ageing; chyawanprash is a classical rasayana.' },
          tags: ['classical'],
          cite: [CH_SU_4, CH_CHI_1],
        },
        research: {
          text: { en: 'Small trials, mostly of amla extracts, and no large, well-run trials of chyawanprash.' },
          evidence: 'limited',
          refs: ['mskcc-amla', 'sharma-2019'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Rasayana, rejuvenation, is the path by which nourishment reaches every tissue; Charaka says it gives long life, memory and strength.' },
    { en: 'Its everyday forms are food (milk, ghee, amla), herbs with care, sleep, movement, people and good conduct.' },
    { en: 'Charaka counts a truthful, calm, kind life as rejuvenation in its own right: achara rasayana.' },
    { en: 'Research on healthy habits, sleep and social ties agrees with the everyday spokes; the herbs have far less evidence.' },
  ],
  quiz: [
    {
      id: '18.4-q1', kind: 'single', examEligible: true,
      prompt: { en: 'What is rasayana?' },
      options: [
        { text: { en: 'Rejuvenation: foods, herbs and habits that support vitality and healthy ageing' }, correct: true, why: { en: 'Right: one of the eight branches of Ayurveda.' } },
        { text: { en: 'A purging therapy' }, correct: false, why: { en: 'Purging is virechana, one of the five actions.' } },
        { text: { en: 'The study of taste' }, correct: false, why: { en: 'Rasa can mean taste, but rasayana is rejuvenation.' } },
        { text: { en: 'A herbal tea for colds' }, correct: false, why: { en: 'It is a whole branch of Ayurveda, not one remedy.' } },
      ],
    },
    {
      id: '18.4-q2', kind: 'multi', examEligible: true,
      prompt: { en: 'Which of these are part of rejuvenation through conduct, achara rasayana?' },
      options: [
        { text: { en: 'Telling the truth' }, correct: true, why: { en: 'Yes: truthfulness heads the list.' } },
        { text: { en: 'Freedom from anger' }, correct: true, why: { en: 'Yes: anger is one of the drainers of ojas.' } },
        { text: { en: 'Kindness and respect for elders' }, correct: true, why: { en: 'Yes: both are on Charaka’s list.' } },
        { text: { en: 'A daily dose of chyawanprash' }, correct: false, why: { en: 'That is a rasayana medicine, not conduct.' } },
      ],
    },
    {
      id: '18.4-q3', kind: 'true-false',
      prompt: { en: 'Charaka counts the daily use of milk and ghee among the best things for rejuvenation.' },
      answer: true,
      whyTrue: { en: 'Right: in moderation, and digested well. Kapha types need only a little.' },
      whyFalse: { en: 'He does: in moderation, and digested well. Kapha types need only a little.' },
    },
    {
      id: '18.4-q4', kind: 'single',
      prompt: { en: 'What did a review of 148 studies find about social relationships?' },
      options: [
        { text: { en: 'Stronger social ties went with about 50% greater odds of survival' }, correct: true, why: { en: 'Right: an effect as large as some well-known risk factors.' } },
        { text: { en: 'They made no difference to health' }, correct: false, why: { en: 'The review found a clear association.' } },
        { text: { en: 'Only family ties mattered, not friends' }, correct: false, why: { en: 'The review looked at social relationships broadly.' } },
        { text: { en: 'They mattered only for people over 90' }, correct: false, why: { en: 'The studies covered adults of many ages.' } },
      ],
    },
    {
      id: '18.4-q5', kind: 'match',
      prompt: { en: 'Match each spoke of the rasayana wheel to an example.' },
      pairs: [
        { left: { en: 'Food' }, right: { en: 'Amla, milk and ghee' }, why: { en: 'Nourishing, in moderation.' } },
        { left: { en: 'Sleep' }, right: { en: 'Early to bed, seven to nine hours' }, why: { en: 'One of the three pillars.' } },
        { left: { en: 'People' }, right: { en: 'A walk with an old friend' }, why: { en: 'Company, like Kamala Paati’s.' } },
        { left: { en: 'Conduct' }, right: { en: 'Letting go of a quarrel' }, why: { en: 'Freedom from anger is achara rasayana.' } },
      ],
    },
  ],
  safety: ['herbs-and-medicines'],
  introduces: ['vayahsthapana'],
};
