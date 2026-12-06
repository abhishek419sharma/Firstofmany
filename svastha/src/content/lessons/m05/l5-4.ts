import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '5.4',
  module: 'm5',
  title: { en: 'Kindling the Fire Gently' },
  sa: { deva: 'दीपन', iast: 'dīpana' },
  minutes: 10,
  tags: ['classical', 'modern', 'research'],
  objectives: [
    { en: 'Use simple, safe habits to support a slow or irregular fire' },
    { en: 'Tell kindling (deepana) from digesting (pachana), and match kitchen spices to your fire' },
    { en: 'Know which digestive symptoms need a doctor, not a spice' },
  ],
  hook: {
    setting: 'india',
    art: 'ginger-salt',
    text: { en: 'In many Indian kitchens, a small dish waits by the stove before lunch: thin slices of fresh ginger, a pinch of rock salt and a squeeze of lemon. One slice, chewed slowly a little before the meal, and the mouth begins to water. It costs almost nothing and takes a minute, and many Ayurvedic teachers recommend it for waking a sleepy appetite.' },
  },
  core: [
    { type: 'heading', text: { en: 'Kindle, then cook' } },
    {
      type: 'p',
      text: { en: 'A cold hearth needs kindling before it can cook. Ayurveda names both jobs. [[deepana|Deepana]], kindling, wakes up the appetite and the fire. [[pachana|Pachana]], digesting, helps the fire finish what is already there, ama included. Many kitchen spices do a little of both.' },
    },
    {
      type: 'p',
      text: { en: 'Charaka gives a list of appetisers, plants that kindle the fire. Ginger, black pepper and long pepper are among them, and all three are still found in Indian kitchens today.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 4 }],
    },
    { type: 'heading', text: { en: 'Gentle ways to kindle agni' } },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Wait for real hunger' }, text: { en: 'The simplest kindling is time. Eat when you are truly hungry, once the last meal is digested, and the fire is ready for you.' } },
        { title: { en: 'A slice of ginger before meals' }, text: { en: 'A thin slice of fresh ginger with a pinch of salt and a few drops of lemon, chewed a little before lunch: a habit modern teachers recommend for a slow or irregular fire.' } },
        { title: { en: 'Sip warm water' }, text: { en: 'Warm water, sipped with and between meals, is a common tip for a sluggish fire. Large, cold drinks with food do the opposite.' } },
        { title: { en: 'Cook with digestive spices' }, text: { en: 'Cumin, ajwain and hing in dal and vegetables, as Indian cooks have long done. The chart below shows which spices suit which fire.' } },
        { title: { en: 'Eat lighter when appetite is low' }, text: { en: 'A fire with little fuel needs small, warm, simple meals, such as soup, khichdi or cooked vegetables. Do not force a big meal on a dull appetite.' } },
      ],
    },
    {
      type: 'diagram',
      id: 'spice-agni',
      alt: { en: 'A chart of ten kitchen spices against the three disturbed fires, irregular, sharp and slow, each marked often suggested, in moderation or go easy. Warming spices such as black pepper, dry ginger, ajwain and hing suit the slow fire; coriander and fennel suit the sharp fire.' },
      longDesc: { en: 'A table with ten spices as rows and three columns: irregular, sharp and slow. A full dot means often suggested, a half dot in moderation, an empty ring go easy. Fresh ginger: often for irregular and slow, in moderation for sharp. Dry ginger: in moderation for irregular, go easy for sharp, often for slow. Cumin: often for irregular and slow, in moderation for sharp. Coriander: in moderation for irregular and slow, often for sharp. Fennel: often for irregular and sharp, in moderation for slow. Cardamom: often for irregular and slow, in moderation for sharp. Turmeric: in moderation for irregular and sharp, often for slow. Ajwain and hing: often for irregular and slow, go easy for sharp. Black pepper: in moderation for irregular, go easy for sharp, often for slow. A note says this is modern teaching, not a table from the classical texts.' },
      caption: { en: 'Modern teaching, not a classical table: warming spices for a slow fire, mild and cooling ones for a sharp fire.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Match the help to the fire' } },
    {
      type: 'p',
      text: { en: 'Not every fire needs kindling. An irregular fire needs rhythm more than heat. A sharp fire needs soothing, not stoking: kindling a fire that already burns hot is how heartburn starts. A slow fire benefits most from warming spices and lighter food. A balanced fire needs only to be left alone.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Spices in the kitchen, not by the spoonful' },
      text: { en: 'Everything in this lesson is about everyday cooking amounts. Larger, medicinal doses of spices and herbs are a different matter: if you are pregnant, take medicines or have a long-term illness, check with your doctor and a qualified Ayurvedic doctor first.' },
    },
  ],
  interactives: [
    { id: 'agni-toolkit', prompt: { en: 'Choose the fire that sounds most like yours and read your kit. Add one habit to your tracker, and try it for a week.' } },
  ],
  forYou: {
    vata: { en: 'Your irregular fire needs rhythm first and kindling second. Fix your mealtimes, then add warm water and a pinch of cumin, ajwain or hing to your cooking.' },
    pitta: { en: 'Your fire is already strong, so kindle it rarely. Favour coriander, fennel and cardamom, keep chilli modest, and never let a meal slip.' },
    kapha: { en: 'Yours is the fire that kindling helps most: a slice of ginger before lunch, hot water, black pepper and dry ginger in your food, and a light, early supper.' },
    dual: {
      VP: { en: 'As a Vata-Pitta type, keep your meals regular and your spices mild: cumin, coriander and fennel steady both of your doshas.' },
      PK: { en: 'As a Pitta-Kapha type, warm your fire gently: a little fresh ginger, cumin and turmeric, but go easy on chilli and black pepper.' },
      VK: { en: 'As a Vata-Kapha type, warming spices suit you well: fresh ginger, cumin, ajwain and hing, in warm, cooked food.' },
    },
    tridoshic: { en: 'With all three doshas close, a little of many spices keeps your fire steady: cumin, coriander, fennel, ginger and turmeric.' },
    unassessed: { en: 'Not sure which fire you have? Start with what suits nearly everyone: eat when hungry, sip warm water, and cook with cumin and coriander.' },
  },
  tryToday: {
    text: { en: 'Before lunch today, chew a thin slice of fresh ginger with a pinch of salt and a few drops of lemon. Notice your appetite, and how you feel an hour after the meal. If ginger gives you heartburn, skip it and sip warm water instead.' },
    minutes: 3,
    habit: { id: 'ginger-before-lunch', label: { en: 'A slice of fresh ginger before lunch' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does ginger help digestion?' },
        tradition: {
          text: { en: 'Ginger is one of the appetisers that kindle the digestive fire.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 4 }],
        },
        research: {
          text: { en: 'In a small, double-blind trial, 24 healthy volunteers took 1.2 g of ginger or a placebo before a bowl of soup. With ginger, their stomachs emptied about twice as fast, half-empty after about 13 minutes instead of 27, though they felt no different.[^wu-2008] A review of clinical trials found the clearest support for ginger in nausea; for other digestive complaints there were too few studies to say much.[^nikkhah-bodagh-2019]' },
          evidence: 'limited',
          refs: ['wu-2008', 'nikkhah-bodagh-2019'],
        },
      },
      {
        topic: { en: 'When is indigestion more than indigestion?' },
        tradition: {
          text: { en: 'Kitchen remedies are for everyday digestive niggles; illness belongs with a doctor.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'Doctors in England follow NICE guidance on indigestion and reflux, which sends people for prompt tests when warning signs appear, such as difficulty swallowing or, in older adults, weight loss alongside indigestion.[^nice-cg184] Spices and habits cannot rule out the causes of these signs; a doctor can.' },
          evidence: 'moderate',
          refs: ['nice-cg184'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Deepana and pachana: kindling wakes the fire; digesting helps it finish, ama included.' },
    { en: 'The classical appetisers: Charaka lists ginger and black pepper among them (Sutra Sthana ch. 4).' },
    { en: 'Gentle kindling: real hunger, a slice of ginger before meals, warm water and digestive spices.' },
    { en: 'Match the help to the fire: rhythm for irregular, soothing for sharp, warming for slow.' },
    { en: 'Warning signs need a doctor: difficulty swallowing, weight loss, blood, or pain that keeps coming back.' },
  ],
  quiz: [
    {
      id: '5.4-q1', kind: 'single', examEligible: true,
      prompt: { en: 'What does deepana mean?' },
      options: [
        { text: { en: 'Kindling: waking up the appetite and the digestive fire' }, correct: true, why: { en: 'Deepana means “lighting”: it gets the fire going.' } },
        { text: { en: 'Digesting ama that is already there' }, correct: false, why: { en: 'That is pachana, digesting. Deepana is kindling.' } },
        { text: { en: 'Fasting for a day' }, correct: false, why: { en: 'Deepana is about lighting the fire, not going without food.' } },
        { text: { en: 'Cooling a sharp fire' }, correct: false, why: { en: 'Deepana does the opposite: it kindles.' } },
      ],
    },
    {
      id: '5.4-q2', kind: 'single', examEligible: true,
      prompt: { en: 'Who is most likely to benefit from warming spices such as black pepper and dry ginger?' },
      options: [
        { text: { en: 'Someone with a slow fire: little appetite, heavy after meals' }, correct: true, why: { en: 'A slow fire is the one that kindling helps most.' } },
        { text: { en: 'Someone with a sharp fire and frequent heartburn' }, correct: false, why: { en: 'Hot spices stoke a fire that already burns too hot.' } },
        { text: { en: 'Someone whose fire is balanced' }, correct: false, why: { en: 'A balanced fire needs no extra kindling.' } },
        { text: { en: 'Nobody: spices make no difference to digestion' }, correct: false, why: { en: 'Ayurveda uses spices to kindle and to digest, and a small trial found ginger speeds the emptying of the stomach.' } },
      ],
    },
    {
      id: '5.4-q3', kind: 'true-false',
      prompt: { en: 'Difficulty swallowing is a digestive niggle best treated with ginger tea.' },
      answer: false,
      whyTrue: { en: 'No. Difficulty swallowing is a warning sign: see a doctor promptly.' },
      whyFalse: { en: 'Right. Difficulty swallowing is a warning sign that needs a doctor, not a spice.' },
    },
    {
      id: '5.4-q4', kind: 'multi',
      prompt: { en: 'Which are gentle ways to support a slow fire? Choose all that apply.' },
      options: [
        { text: { en: 'Waiting for real hunger before eating' }, correct: true, why: { en: 'Hunger is the sign that the fire is ready.' } },
        { text: { en: 'A slice of fresh ginger before lunch' }, correct: true, why: { en: 'A habit modern teachers recommend to wake a sleepy appetite.' } },
        { text: { en: 'Sipping warm water' }, correct: true, why: { en: 'A common tip for a sluggish fire.' } },
        { text: { en: 'A large, late supper' }, correct: false, why: { en: 'A big meal late at night overloads a slow fire.' } },
        { text: { en: 'Iced drinks with every meal' }, correct: false, why: { en: 'Cold damps the fire further.' } },
      ],
    },
    {
      id: '5.4-q5', kind: 'match',
      prompt: { en: 'Match each fire to the help it needs most.' },
      pairs: [
        { left: { en: 'Irregular' }, right: { en: 'Regular mealtimes and warm, cooked food' }, why: { en: 'An irregular fire needs rhythm more than heat.' } },
        { left: { en: 'Sharp' }, right: { en: 'Mild, cooling spices and meals on time' }, why: { en: 'A sharp fire needs soothing, not stoking.' } },
        { left: { en: 'Slow' }, right: { en: 'Warming spices, lighter food and real hunger' }, why: { en: 'A slow fire benefits most from kindling.' } },
      ],
    },
  ],
  introduces: ['deepana', 'pachana'],
  safety: ['digestive-red-flags', 'see-a-doctor'],
};
