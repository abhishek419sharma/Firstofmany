import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '4.1',
  module: 'm4',
  title: { en: 'Prakriti, Your Nature from Birth' },
  sa: { deva: 'प्रकृति', iast: 'prakṛti' },
  minutes: 10,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Explain what prakriti is, and what Charaka says shapes it' },
    { en: 'Name the seven constitution types and describe each in a phrase' },
    { en: 'Read a triangle chart, where one point shows three percentages' },
  ],
  hook: {
    setting: 'india',
    art: 'three-siblings',
    text: { en: 'At a family wedding in Lucknow, three siblings stand under the marigold garlands. Meera, the eldest, is wiry and quick, already shivering in the evening breeze and talking fast. Arjun, in the middle, is hungry on the dot and running the whole programme. Nandini, the youngest, is broad-shouldered and calm, and could sleep through the band. Same parents, same house, the same dal and rice for twenty years. So why are they so different? Ayurveda’s answer: each was born with a different nature.' },
  },
  core: [
    { type: 'heading', text: { en: 'Your nature, set at the start' } },
    {
      type: 'p',
      text: { en: 'Your [[prakriti|prakriti]] ({sa|prakṛti}, “nature”) is the blend of the three doshas you were born with. It is your baseline: the build, the habits of body and mind and the strengths that have been true of you for most of your life. It does not change from season to season. What changes is your state, the subject of the next lesson.' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 8 }],
    },
    {
      type: 'p',
      text: { en: 'Charaka explains that prakriti is set at conception, and lists what shapes it: the seed of each parent, the season and the state of the womb, the mother’s food and habits, and the elements that form the embryo. Whichever dosha is strongest when these come together leaves its mark on the child’s nature, and that mark stays for life.' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 8 }],
    },
    {
      type: 'p',
      text: { en: 'He describes seven kinds of constitution. In three, one dosha leads: Vata, Pitta or Kapha. In three more, two lead together: Vata-Pitta, Pitta-Kapha or Vata-Kapha. In the seventh, all three are in balance.' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 8 }],
    },
    { type: 'heading', text: { en: 'One point, three shares' } },
    {
      type: 'p',
      text: { en: 'A triangle chart shows a whole constitution as a single point. Each corner stands for one dosha at 100%. The nearer the point sits to a corner, the bigger that dosha’s share, and the three shares always add up to 100%. The chart is divided into seven regions, one for each type, and in Lesson 4.3 your own result lands on it.' },
    },
    {
      type: 'diagram',
      id: 'triangle-reading',
      alt: { en: 'A triangle chart with Vata at the top corner, Kapha at the bottom left and Pitta at the bottom right, and one point that reads Vata 50%, Pitta 30% and Kapha 20%.' },
      longDesc: { en: 'A triangle with a dosha at each corner: Vata at the top, Kapha at the bottom left and Pitta at the bottom right. Each corner stands for 100% of its dosha. Faint dashed grid lines mark every 20%. One point sits in the upper half of the triangle, nearer the Vata corner than the other two. Three dashed lines, one in each dosha’s colour, run from the point to the edges where the scales are read: Vata 50%, Pitta 30% and Kapha 20%. Three numbered notes sum it up: the nearer a corner, the more of that dosha; a corner is 100% of its dosha and the far side 0%; this point reads Vata 50%, Pitta 30%, Kapha 20%.' },
      caption: { en: 'Reading a triangle chart: one point, three percentages that add up to 100.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The seven types' } },
    {
      type: 'table',
      caption: { en: 'The seven constitution types' },
      columns: [{ en: 'Type' }, { en: 'Which doshas lead' }, { en: 'In a phrase' }],
      rows: [
        [{ en: 'Vata' }, { en: 'Vata, clearly ahead' }, { en: 'Light, quick and changeable, like the wind' }],
        [{ en: 'Pitta' }, { en: 'Pitta, clearly ahead' }, { en: 'Warm, sharp and focused, like a flame' }],
        [{ en: 'Kapha' }, { en: 'Kapha, clearly ahead' }, { en: 'Steady, calm and enduring, like the earth' }],
        [{ en: 'Vata-Pitta' }, { en: 'Vata and Pitta, close together' }, { en: 'Quick and driven: Vata’s speed with Pitta’s fire' }],
        [{ en: 'Pitta-Kapha' }, { en: 'Pitta and Kapha, close together' }, { en: 'Strong and steady: Pitta’s fire with Kapha’s stability' }],
        [{ en: 'Vata-Kapha' }, { en: 'Vata and Kapha, close together' }, { en: 'Cool and gentle: both doshas share the cold quality' }],
        [{ en: 'Three-dosha' }, { en: 'All three, close together' }, { en: 'Balanced and adaptable, while routines hold' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'How close is close? This course calls two doshas close when their shares are within 10 points of each other. Someone with Vata 45%, Pitta 38% and Kapha 17% is a Vata-Pitta type. Someone with Vata 20%, Pitta 50% and Kapha 30% is a Pitta type, because Pitta leads by 20 points.' },
    },
    {
      type: 'p',
      text: { en: 'A dual type is not half of one type and half of another. Its two doshas combine, for good and ill: a Vata-Pitta person can have Vata’s quickness and Pitta’s drive, and also Vata’s poor sleep and Pitta’s acidity, especially when both are pushed at once.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Tendencies, not destiny' } },
    {
      type: 'p',
      text: { en: 'Prakriti describes the way you lean, not what you must become. It tells you which strengths come easily, which imbalances you are most likely to meet, and which habits keep you steady. A Vata person can become calm and grounded, and a Kapha person quick and lively; they simply work a little harder at it than someone whose nature already leans that way.' },
    },
    {
      type: 'p',
      text: { en: 'Prakriti is also a description of health. Every type is a way of being well. A Pitta person’s warmth and strong appetite are normal for them, while the same heat could be a sign of imbalance in a Kapha person. That is why Ayurveda judges any change against your own nature, not against an average.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'No type is better' },
      text: { en: 'Modern teachers stress that no constitution is better or worse than another. Each has its gifts and its weak spots, and every type can be in balance or out of it. Your prakriti is not a score to improve but a map to work with.' },
      tags: ['modern'],
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Who knows you best?' },
      text: { en: 'We see ourselves less clearly than we think. Parents, siblings and old friends have watched your nature for years, and often see it better than you do. When a portrait leaves you unsure, ask them.' },
    },
  ],
  interactives: [
    { id: 'seven-types-triangle', prompt: { en: 'Explore the seven regions of the triangle. Choose a region, or a type from the list, to read its portrait: body, mind, strengths, what to watch for and what keeps it steady. If you have a result, it shows as a dot.' } },
  ],
  forYou: {
    vata: { en: 'With Vata leading, you may recognise the light frame, the quick mind and the cold hands. Your gifts are creativity and quick understanding. Because Vata is light and mobile, warmth and rhythm are what keep you steady.' },
    pitta: { en: 'With Pitta leading, you may recognise the strong appetite, the warmth and the drive. Your gifts are focus and courage. Because Pitta is hot and sharp, staying cool and knowing when to stop keep you steady.' },
    kapha: { en: 'With Kapha leading, you may recognise the steady frame, the deep sleep and the calm. Your gifts are stamina and loyalty. Because Kapha is heavy and slow, movement and lightness keep you steady.' },
    dual: {
      VP: { en: 'As a Vata-Pitta type, you have Vata’s speed and Pitta’s drive. Watch for the habits that push both at once: skipped meals, late nights and carrying on when you are tired.' },
      PK: { en: 'As a Pitta-Kapha type, you have Pitta’s focus and Kapha’s stamina, with strong digestion and staying power. Watch for overwork and heavy eating, which feed both.' },
      VK: { en: 'As a Vata-Kapha type, both of your leading doshas are cold. Warmth helps you most: warm food, warm drinks and warm clothes, with gentle movement every day.' },
    },
    tridoshic: { en: 'With all three doshas close, you may recognise a little of every portrait. Your strength is balance; your task is to notice which dosha the season or your habits push up, and to steady that one first.' },
    unassessed: { en: 'You have no result yet. As you read the seven portraits, note the lines that describe how you have been for most of your life. Then take the quick quiz, or the full assessment in Lesson 4.3.' },
  },
  tryToday: {
    text: { en: 'Read the seven portraits with someone who has known you for years: a parent, a sibling or an old friend. Ask which one sounds most like you have been for most of your life, and compare it with your own guess.' },
    minutes: 10,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Can constitution be assessed consistently?' },
        tradition: {
          text: { en: 'Charaka makes prakriti one of the things a physician examines in every patient, read from the body, the mind and behaviour.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'vimana', chapter: 8 }],
        },
        research: {
          text: { en: 'In a study of 3,416 healthy young men in India, an Ayurvedic doctor and a computer questionnaire, used separately, agreed on a man’s constitution in about four cases out of five.[^rotti-2014] But overviews of the research find that how well practitioners agree varies widely from study to study, and that the studies are still few.[^kurande-2013]' },
          evidence: 'limited',
          refs: ['rotti-2014', 'kurande-2013'],
        },
      },
      {
        topic: { en: 'Is constitution in the genes?' },
        tradition: {
          text: { en: 'Charaka says prakriti is set at conception, shaped in part by the seed of each parent.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'vimana', chapter: 8 }],
        },
        research: {
          text: { en: 'Two studies of healthy people in India found differences between those classed as clearly Vata, Pitta or Kapha: one in gene activity and blood tests,[^prasher-2008] the other, in 262 men, in their genes.[^govindaraj-2015] These are early findings from small groups, not yet widely repeated, and they do not show that a gene test can tell your type.' },
          evidence: 'limited',
          refs: ['prasher-2008', 'govindaraj-2015'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Prakriti: the blend of the three doshas you are born with, your baseline for life.' },
    { en: 'What shapes it, says Charaka: the parents’ seed, the season and the womb, the mother’s food and habits, and the elements.' },
    { en: 'Seven types: Vata, Pitta and Kapha; Vata-Pitta, Pitta-Kapha and Vata-Kapha; and the three-dosha type.' },
    { en: 'A triangle chart: one point shows three shares that add up to 100%; the nearer a corner, the more of that dosha.' },
    { en: 'Tendencies, not destiny: no type is better than another, and every type can be in balance.' },
  ],
  quiz: [
    {
      id: '4.1-q1', kind: 'single', examEligible: true,
      prompt: { en: 'According to Charaka, when is your prakriti set?' },
      options: [
        { text: { en: 'At conception' }, correct: true, why: { en: 'Charaka places it at conception, shaped by the parents’ seed, the season and the womb, the mother’s food and habits, and the elements.' } },
        { text: { en: 'At birth, with the first breath' }, correct: false, why: { en: 'Charaka places it earlier, at conception.' } },
        { text: { en: 'By the age of seven, once habits form' }, correct: false, why: { en: 'Habits shape your state, not your nature, which is set at conception.' } },
        { text: { en: 'It is reset with every season' }, correct: false, why: { en: 'The seasons move your state, the subject of Lesson 4.2. Your prakriti stays the same for life.' } },
      ],
    },
    {
      id: '4.1-q2', kind: 'multi',
      prompt: { en: 'Which of these does Charaka name as shaping prakriti? Choose all that apply.' },
      options: [
        { text: { en: 'The seed of each parent' }, correct: true, why: { en: 'Yes: the parents’ seed is the first factor on his list.' } },
        { text: { en: 'The season and the state of the womb' }, correct: true, why: { en: 'Yes: both are on his list.' } },
        { text: { en: 'The mother’s food and habits' }, correct: true, why: { en: 'Yes: what the mother eats and does plays its part.' } },
        { text: { en: 'The food the child likes best' }, correct: false, why: { en: 'Prakriti is set before the child eats anything. Likes and dislikes can hint at it, but they do not shape it.' } },
        { text: { en: 'The town the child grows up in' }, correct: false, why: { en: 'Where you live affects your state and your health, but your prakriti is set before you are born.' } },
      ],
    },
    {
      id: '4.1-q3', kind: 'match',
      prompt: { en: 'Match each type to its phrase.' },
      pairs: [
        { left: { en: 'Vata type' }, right: { en: 'Light, quick and changeable' }, why: { en: 'Like the wind: Vata is light and mobile.' } },
        { left: { en: 'Pitta type' }, right: { en: 'Warm, sharp and focused' }, why: { en: 'Like a flame: Pitta is hot and sharp.' } },
        { left: { en: 'Kapha type' }, right: { en: 'Steady, calm and enduring' }, why: { en: 'Like the earth: Kapha is heavy and stable.' } },
        { left: { en: 'Three-dosha type' }, right: { en: 'All three doshas in near balance' }, why: { en: 'All three shares are close together.' } },
      ],
    },
    {
      id: '4.1-q4', kind: 'true-false',
      prompt: { en: 'A Kapha type has a better constitution than a Vata type, because Kapha gives stamina.' },
      answer: false,
      whyTrue: { en: 'Not quite. Kapha does give stamina, but Vata gives quickness and creativity. No type is better: each has its gifts and its weak spots.' },
      whyFalse: { en: 'Right. Every type has its gifts and its weak spots, and every type can be in balance or out of it.' },
    },
    {
      id: '4.1-q5', kind: 'single', examEligible: true,
      prompt: { en: 'A point on the triangle chart reads Vata 20%, Pitta 50%, Kapha 30%. Which type is it?' },
      options: [
        { text: { en: 'Pitta type' }, correct: true, why: { en: 'Pitta leads by 20 points, more than the 10 that would make it a dual type.' } },
        { text: { en: 'Pitta-Kapha type' }, correct: false, why: { en: 'A dual type needs its top two doshas within 10 points of each other. Here Pitta and Kapha are 20 points apart.' } },
        { text: { en: 'Three-dosha type' }, correct: false, why: { en: 'All three would need to be close together. Here they range from 20% to 50%.' } },
        { text: { en: 'Kapha type' }, correct: false, why: { en: 'Kapha has 30%, less than Pitta’s 50%.' } },
      ],
    },
  ],
  introduces: ['prakriti'],
};
