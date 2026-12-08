import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '8.3',
  module: 'm8',
  title: { en: 'Virya, Heating and Cooling' },
  sa: { deva: 'वीर्य', iast: 'vīrya' },
  minutes: 10,
  tags: ['classical'],
  objectives: [
    { en: 'Explain what potency (virya) is, and why foods are called heating or cooling' },
    { en: 'Give examples of foods whose potency does not follow their taste' },
    { en: 'Use heating and cooling foods to suit your dosha and the season' },
  ],
  hook: {
    setting: 'india',
    art: 'mango-bucket',
    text: { en: 'It is May in Nagpur, and the thermometer outside Asha’s kitchen reads 45 °C. Her mother brings home a crate of mangoes and, before anyone may eat one, tips them into a bucket of cold water to soak for an hour. “Mangoes are garam,” she says, heating, “and so is the day.” At lunch there is buttermilk for everyone, and the pickle jar stays shut. Asha’s mother has never read Charaka, but she is sorting her family’s food by the quality Ayurveda calls virya.' },
  },
  core: [
    { type: 'heading', text: { en: 'A food’s power' } },
    {
      type: 'p',
      text: { en: '[[virya|Potency]], {sa|vīrya}, means strength or power: the active force through which a food or herb works. Charaka records a debate about it. Some teachers counted eight potencies, others only two, hot and cold, and most later teaching settles on the two.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 26 }],
    },
    { type: 'term', term: 'virya' },
    {
      type: 'p',
      text: { en: 'A heating food, [[ushna|hot]] in potency, warms the body, sharpens digestion and tends to raise Pitta. A cooling food, [[shita|cold]] in potency, calms heat and thirst, and in excess tends to raise Kapha and Vata. Potency is not the temperature on the plate: iced yogurt is still heating by potency, and warm milk is still cooling.' },
    },
    {
      type: 'diagram',
      id: 'virya-thermometer',
      alt: { en: 'A thermometer running from strongly cooling at the bottom to strongly heating at the top, with foods placed along it.' },
      longDesc: { en: 'A tall thermometer. Near the bottom, strongly cooling: coconut water, cucumber, coriander leaves, ghee, milk. Mildly cooling: rice, mung dal, fennel, sweet grapes, amalaki, rock salt. In the middle, a band labelled “gentle either way”: cumin, cardamom. Mildly heating: fresh ginger, yogurt, tomato, sesame, fish. Strongly heating at the top: black pepper, garlic, mustard oil, chilli, pickles. Four foods carry a star as exceptions to the taste rule: amalaki (sour yet cooling), rock salt (salty yet not heating), and sesame and fish (sweet yet heating).' },
      caption: { en: 'Heating and cooling foods, with four that break the taste rule.' },
    },
    { type: 'heading', text: { en: 'Potency usually follows taste' } },
    {
      type: 'p',
      text: { en: 'As a rule of thumb, pungent, sour and salty foods are heating, and sweet, bitter and astringent foods are cooling. That matches the elements from Lesson 8.1: the three heating tastes are the three that contain fire.' },
    },
    { type: 'heading', text: { en: 'When potency breaks the rule' } },
    {
      type: 'p',
      text: { en: 'Charaka names substances whose potency goes against their taste: rock salt is salty yet not heating, and amalaki is sour yet not heating, while guduchi, a bitter herb, is heating.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 26 }],
    },
    {
      type: 'list',
      items: [
        { en: '**Sesame** is sweet, yet heating, which is why sesame sweets belong to the cold season in India.' },
        { en: '**Fish** is sweet, yet heating.' },
        { en: '**Mint** is pungent, yet cooling, in modern tables.' },
        { en: '**Honey** is sweet and astringent, and the sources disagree on its potency: many call it heating, some cooling. The Thermometer Sort leaves it out.' },
      ],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Fish with milk' } },
    {
      type: 'p',
      text: { en: 'Potency also lies behind Ayurveda’s best-known food rule. Charaka lists fish with milk as [[viruddha-ahara|incompatible food]]: milk is cooling and fish heating, and he says the clash of potencies spoils the blood and blocks the body’s channels.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 26 }],
    },
    { type: 'term', term: 'viruddha-ahara' },
    {
      type: 'callout', tone: 'note', title: { en: 'A traditional rule, not a proven harm' }, tags: ['classical'],
      text: { en: 'Research has not shown harm from eating fish and milk together, and several cuisines combine them. Module 10 looks at food combinations in more detail, and at how to weigh rules like this one.' },
    },
    { type: 'heading', text: { en: 'Using potency' } },
    {
      type: 'list',
      items: [
        { en: '**In hot weather, or with Pitta high:** lean on cooling foods such as coconut water, cucumber, coriander, mung and ghee, and keep strongly heating ones, such as chilli, garlic, mustard oil and pickles, small.' },
        { en: '**In cold weather, or with Vata or Kapha high:** warming foods and spices help, such as ginger, black pepper, cinnamon, soups and cooked grains.' },
        { en: '**Temperature matters too:** modern teachers advise warm rather than iced food and drink, especially for Vata and Kapha, even when the food itself is cooling.' },
      ],
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Heat is not only chilli' },
      text: { en: 'A food can be heating without tasting spicy. Yogurt, tomato, vinegar, sesame and jaggery are all heating by potency.' },
    },
  ],
  interactives: [
    { id: 'thermometer-sort', prompt: { en: 'Sort 20 foods into heating or cooling. The surprises explain the exceptions.' } },
  ],
  forYou: {
    vata: { en: 'Warming foods suit you, especially in cold, windy weather: cooked grains, ginger, cinnamon, warm milk with a pinch of spice. Cooling foods are fine when they are cooked and eaten warm.' },
    pitta: { en: 'Cooling foods are your friends, especially in summer: coconut, cucumber, coriander, fennel, sweet fruit, ghee. Keep strongly heating foods to small amounts, and watch the hidden ones: yogurt, tomato and vinegar.' },
    kapha: { en: 'Warming, drying foods suit you: ginger, black pepper, mustard, barley, millets. The cooling foods to watch are the heavy ones, such as ice cream, cold milk and sweets.' },
    dual: {
      VP: { en: 'Vata wants warmth and Pitta wants cooling, so let the season decide: cooling foods in summer and autumn, warming ones in the cold months. Gentle spices such as cumin, coriander and fennel, which do not heat, suit you all year.' },
      PK: { en: 'In summer, favour foods that are cooling but light, such as mung, greens and coriander. In spring, warming and light: ginger, barley and millets.' },
      VK: { en: 'Both your doshas are cold, so warming foods and warm meals suit you through most of the year.' },
    },
    tridoshic: { en: 'Use potency to answer the season: cooling foods in the heat, warming ones in the cold.' },
    unassessed: { en: 'Use potency to answer the weather and how you feel: cooling foods when you are hot and irritable, warming ones when you are cold and sluggish.' },
  },
  tryToday: {
    text: { en: 'Look at today’s meals and mark each food H for heating or C for cooling, using the thermometer. Then swap one item toward what you need: a cooling side if you feel hot and bothered, a warming spice if you feel cold and heavy.' },
    minutes: 3,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Do heating foods warm you?' },
        tradition: {
          text: { en: 'Every food has a potency, usually heating or cooling, that warms or cools the body.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 26 }],
        },
        research: {
          text: { en: 'A few pungent spices have been tested. Capsaicin, from chilli, slightly raises the body’s heat production and fat burning, an effect the reviewers call small.[^ludy-2012] For most foods, the heating and cooling labels have never been tested, and the sources disagree on some, as they do on honey.' },
          evidence: 'limited',
          refs: ['ludy-2012'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Potency (virya) is a food’s active power; most teaching counts two, heating and cooling (Charaka Samhita, Sutrasthana ch. 26).' },
    { en: 'Potency usually follows taste: pungent, sour and salty heat; sweet, bitter and astringent cool.' },
    { en: 'Some foods break the rule: rock salt and amalaki are not heating, guduchi is heating, and sesame and fish are sweet yet heating.' },
    { en: 'Charaka lists fish with milk as incompatible because their potencies clash; research has not shown harm.' },
    { en: 'Cooling foods help Pitta and hot weather; warming foods help Vata, Kapha and cold weather.' },
  ],
  quiz: [
    {
      id: '8.3-q1', kind: 'single', examEligible: true,
      prompt: { en: 'How many potencies does most later teaching count?' },
      options: [
        { text: { en: 'Two: heating and cooling' }, correct: true, why: { en: 'Right. Charaka records some teachers counting eight, but most teaching settles on two.' } },
        { text: { en: 'Six: one for each taste' }, correct: false, why: { en: 'There are six tastes, but potency is a separate quality.' } },
        { text: { en: 'Eight, and no one disagrees' }, correct: false, why: { en: 'Charaka records a debate: some teachers counted eight, others two.' } },
        { text: { en: 'Twenty, like the qualities' }, correct: false, why: { en: 'Twenty is the number of qualities (gunas), not potencies.' } },
      ],
    },
    {
      id: '8.3-q2', kind: 'multi', examEligible: true,
      prompt: { en: 'Which of these break the rule that potency follows taste? Choose all that apply.' },
      options: [
        { text: { en: 'Amalaki: sour, yet cooling' }, correct: true, why: { en: 'Yes. One of Charaka’s named exceptions.' } },
        { text: { en: 'Sesame: sweet, yet heating' }, correct: true, why: { en: 'Yes. A sweet food with a heating potency.' } },
        { text: { en: 'Rock salt: salty, yet not heating' }, correct: true, why: { en: 'Yes. Charaka names it alongside amalaki.' } },
        { text: { en: 'Black pepper: pungent and heating' }, correct: false, why: { en: 'No. Pungent and heating is what the rule predicts.' } },
        { text: { en: 'Cucumber: sweet and cooling' }, correct: false, why: { en: 'No. Sweet and cooling follows the rule.' } },
      ],
    },
    {
      id: '8.3-q3', kind: 'true-false',
      prompt: { en: 'Yogurt straight from the fridge is cooling by potency, because it is cold.' },
      answer: false,
      whyTrue: { en: 'It is false. Potency is a food’s inherent action, not its serving temperature. Yogurt is heating by potency, cold or not.' },
      whyFalse: { en: 'Right. Yogurt is heating by potency, whatever its temperature.' },
    },
    {
      id: '8.3-q4', kind: 'single',
      prompt: { en: 'Why does Charaka call fish with milk incompatible?' },
      options: [
        { text: { en: 'Milk is cooling and fish heating, and he says the clash of potencies harms the blood and the channels.' }, correct: true, why: { en: 'Right. It is an incompatibility of potency.' } },
        { text: { en: 'Both are sour.' }, correct: false, why: { en: 'Neither is sour: both are sweet in taste.' } },
        { text: { en: 'Both are cooling, so together they are too cold.' }, correct: false, why: { en: 'Fish is heating; the problem is that the potencies are opposite.' } },
        { text: { en: 'Because they take different times to cook.' }, correct: false, why: { en: 'Charaka’s reason is the clash of potencies, not cooking time.' } },
      ],
    },
    {
      id: '8.3-q5', kind: 'match',
      prompt: { en: 'Match each situation to the choice that best answers it.' },
      pairs: [
        { left: { en: 'A hot summer afternoon, feeling irritable' }, right: { en: 'Coconut water and cucumber' }, why: { en: 'Cooling foods answer heat and Pitta.' } },
        { left: { en: 'A cold, windy morning, feeling dry and restless' }, right: { en: 'Warm soup with ginger' }, why: { en: 'Warm, moist and warming: the opposite of cold, dry Vata.' } },
        { left: { en: 'A damp spring day, feeling heavy and sluggish' }, right: { en: 'Barley with black pepper' }, why: { en: 'Light, drying and warming foods answer Kapha.' } },
      ],
    },
  ],
  introduces: ['virya', 'viruddha-ahara'],
};
