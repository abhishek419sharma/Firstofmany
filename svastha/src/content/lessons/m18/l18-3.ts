import type { Lesson } from '../../schema';

/** Ashtanga Hridayam, Sutrasthana ch. 14: bearing hunger and digestives among the pacifying measures. */
const AH_SU_14 = { text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 14 } as const;

export const lesson: Lesson = {
  id: '18.3',
  module: 'm18',
  title: { en: 'A Gentle Home Reset: The Kitchari Day' },
  sa: { deva: 'मुद्ग', iast: 'mudga' },
  minutes: 10,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Explain what a kitchari day is, and why it is pacifying rather than purifying' },
    { en: 'Cook a basic kitchari and adapt it to your dosha' },
    { en: 'Plan a one- to three-day reset, and know who should skip it' },
  ],
  hook: {
    setting: 'india',
    art: 'kitchari-pot',
    text: { en: 'The week after Diwali, the Sharma house is still full of sweets, and everyone is sluggish from late nights and rich food. On Sunday morning, Priya’s mother puts the pressure cooker on and announces: “Today, khichdi. Nothing else.” Priya groans. Her grandfather smiles: “Wait till this evening.” By nightfall, Priya has to admit she feels lighter than she has all week.' },
  },
  core: [
    { type: 'heading', text: { en: 'A reset, not a cleanse' } },
    {
      type: 'p',
      text: { en: 'A kitchari day is the gentlest kind of lightening you can do at home: one to three days of simple, warm food that is easy to digest, with warm drinks, rest and early nights. It gives your digestion a break. It is not purification (Lesson 18.2): nothing is forced out of the body. Nor is it a fast (Lesson 10.5): you eat three good meals. In the language of Lesson 18.1, it is pacifying, a mix of easy food, digestive spices and the discipline of eating only when hungry.' },
      cite: [AH_SU_14],
    },
    {
      type: 'p',
      text: { en: 'Kitchari, {hi-Latn|khichdi}, is rice and split mung dal cooked soft together, with a little ghee and digestive spices. Across India it is the food of rest days, of the sick, of the very young and the very old. The classical texts give no recipe by that name, but they praise its main ingredient: Charaka calls mung, [[mudga|mudga]], the best of the pulses. They also feed people thin rice gruels after purification. Kitchari brings the two together.' },
      cite: [{ text: 'charaka' }],
    },
    { type: 'term', term: 'mudga' },
    {
      type: 'diagram',
      id: 'kitchari-bowl',
      alt: { en: 'A bowl of kitchari with its ingredients around it: split mung dal, rice, ghee, cumin, turmeric, ginger, hing, salt, vegetables and coriander leaves.' },
      longDesc: { en: 'A steaming bowl in the centre, with its ingredients arranged around it and labelled. The base: split yellow mung dal and white basmati rice, in equal parts or with more mung than rice, cooked in about four times as much water. The fat: ghee, or oil for a vegan pot. The spices, sizzled first: cumin seeds, a pinch of hing, turmeric and fresh ginger. Then seasonal vegetables, cut small, salt, and a squeeze of lime with fresh coriander leaves to finish. A note at the side: mung and rice together make a fuller protein than either alone.' },
      caption: { en: 'Two staples, a spoon of ghee, four spices and whatever vegetables suit you.' },
    },
    {
      type: 'p',
      text: { en: 'There is a modern reason the pairing works too. Mung protein is easier to digest than that of many pulses, and pulses and grains make up for each other: grains are short of lysine, which pulses supply.[^hou-2019]' },
    },
    { type: 'heading', text: { en: 'The basic recipe' } },
    {
      type: 'p',
      text: { en: 'For one person for a day, three bowls:' },
    },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Rinse' }, text: { en: 'Rinse half a cup of split yellow mung dal and a quarter to half a cup of white basmati rice until the water runs clear. Soak them for half an hour if you have time.' } },
        { title: { en: 'Sizzle the spices' }, text: { en: 'Warm a tablespoon of ghee in a heavy pan. Add half a teaspoon of cumin seeds; when they sizzle, add a pinch of hing, half a teaspoon of turmeric and a teaspoon of grated fresh ginger.' } },
        { title: { en: 'Simmer' }, text: { en: 'Stir in the dal and rice, then four cups of water and half a teaspoon of salt. Bring to the boil, skim off the foam, cover and simmer for 30 to 40 minutes, until soft, like a thick porridge.' } },
        { title: { en: 'Add vegetables' }, text: { en: 'Halfway through, add a cup of vegetables cut small. Add more hot water if you like it thinner.' } },
        { title: { en: 'Finish' }, text: { en: 'Squeeze over a little lime juice and scatter fresh coriander leaves. Eat it warm, and keep the rest in the pan for later.' } },
      ],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The kitchari day' } },
    {
      type: 'table',
      caption: { en: 'A simple day plan' },
      columns: [{ en: 'When' }, { en: 'What' }],
      rows: [
        [{ en: 'On waking' }, { en: 'A cup of warm water' }],
        [{ en: 'Breakfast' }, { en: 'A small bowl of kitchari, or a stewed apple with a pinch of cinnamon' }],
        [{ en: 'Mid-morning' }, { en: 'Ginger tea or CCF tea (Lesson 17.5)' }],
        [{ en: 'Lunch, the main meal' }, { en: 'A full bowl of kitchari with vegetables' }],
        [{ en: 'Afternoon' }, { en: 'A warm drink and a gentle walk' }],
        [{ en: 'Supper, before 7' }, { en: 'A smaller bowl of kitchari' }],
        [{ en: 'Evening' }, { en: 'Screens off early; in bed by about ten' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'Rest is half of the reset: gentle walks or yoga, no hard exercise, and as little rushing as you can manage. For a second or third day, vary the vegetables. The morning after, start with a simple breakfast and ease back into your usual meals over the day.' },
    },
    { type: 'heading', text: { en: 'Your dosha’s version' } },
    {
      type: 'table',
      caption: { en: 'Kitchari for each dosha' },
      columns: [{ en: 'In the pot' }, { en: 'Vata' }, { en: 'Pitta' }, { en: 'Kapha' }],
      rows: [
        [{ en: 'Dal to rice' }, { en: 'Equal parts, cooked soupy' }, { en: 'Equal parts' }, { en: 'Twice as much dal as rice' }],
        [{ en: 'Fat' }, { en: 'A tablespoon of ghee, and a little more on top' }, { en: 'Two teaspoons of ghee or coconut oil' }, { en: 'A teaspoon of ghee or sunflower oil' }],
        [{ en: 'Spices' }, { en: 'Cumin, hing, ginger, turmeric, a pinch of black pepper' }, { en: 'Cumin, coriander, fennel, turmeric; little ginger, no hing or chilli' }, { en: 'Cumin, hing, plenty of ginger, black pepper, turmeric' }],
        [{ en: 'Vegetables' }, { en: 'Carrot, pumpkin, bottle gourd' }, { en: 'Bottle gourd, courgette, green beans' }, { en: 'Green beans, cauliflower, spinach, carrot' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'No trials have tested a kitchari day, and it is not a “detox”: the clearing work of the body is done every day by the liver, kidneys and gut.[^klein-kiat-2015] What it offers is simpler: a day of easy food, warmth and rest, and a chance to notice how your body feels when you give it one.' },
    },
  ],
  interactives: [
    { id: 'kitchari-builder', prompt: { en: 'Choose your dosha, how you eat and how many days, and get your recipe, with the spices, vegetables and fat that suit you, and a day plan.' } },
  ],
  forYou: {
    vata: { en: 'Make yours soupy, with a little extra ghee and ginger, and keep to one day at first: long resets can unsettle Vata. Keep warm and rest.' },
    pitta: { en: 'Cool the pot with coriander, fennel and fresh coriander leaves, keep the ginger light, and do not skip meals: a hungry Pitta gets irritable.' },
    kapha: { en: 'A kitchari day suits you well. Make it lighter, with more dal than rice and plenty of ginger and pepper, and add a brisk walk.' },
    unassessed: { en: 'Start with the basic recipe for a single day, and notice how you feel by the evening.' },
  },
  tryToday: {
    text: { en: 'Cook one pot of the basic kitchari, or just eat a bowl of it for supper tonight in place of your usual meal. Eat it slowly, and notice how you feel when you go to bed and when you wake.' },
    minutes: 10,
    habit: { id: 'kitchari-supper', label: { en: 'A simple kitchari supper once a week' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Mung and rice' },
        tradition: {
          text: { en: 'Charaka calls mung the best of the pulses; rice gruels rebuild the fire after purification.' },
          tags: ['classical'],
          cite: [{ text: 'charaka' }],
        },
        research: {
          text: { en: 'Mung protein is easier to digest than that of many pulses, and pulses and grains complement each other’s proteins.' },
          evidence: 'moderate',
          refs: ['hou-2019'],
        },
      },
      {
        topic: { en: 'A kitchari reset' },
        tradition: {
          text: { en: 'A modern practice: a day or three of kitchari, rest and early nights to give digestion a break.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'Not tested. It is not a “detox”; commercial detox diets have no good evidence behind them.' },
          evidence: 'none',
          refs: ['klein-kiat-2015'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'A kitchari day is pacifying: simple warm food, warm drinks, rest and early nights for one to three days.' },
    { en: 'Kitchari is rice and split mung cooked soft with ghee and digestive spices; Charaka calls mung the best of the pulses.' },
    { en: 'Adjust it to your dosha with its fat, spices and vegetables, and its share of dal.' },
    { en: 'Skip it, or ask your doctor first, if you are pregnant, take medicine for diabetes, are underweight or have had an eating disorder.' },
  ],
  quiz: [
    {
      id: '18.3-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Why is a kitchari day pacifying rather than purifying?' },
      options: [
        { text: { en: 'It calms and rests the digestion without forcing anything out of the body' }, correct: true, why: { en: 'Right: it is easy food, spices and rest, not a procedure.' } },
        { text: { en: 'Because it lasts less than a week' }, correct: false, why: { en: 'Length is not the point: purification expels doshas by procedures such as purging.' } },
        { text: { en: 'Because it uses ghee' }, correct: false, why: { en: 'Ghee is used in both, very differently: a spoonful in food, or large doses before purging.' } },
        { text: { en: 'It is purifying, not pacifying' }, correct: false, why: { en: 'Nothing is expelled: it is pacifying.' } },
      ],
    },
    {
      id: '18.3-q2', kind: 'true-false', examEligible: true,
      prompt: { en: 'Charaka calls mung the best of the pulses.' },
      answer: true,
      whyTrue: { en: 'Right: that is why mung is the pulse of kitchari and of gentle Ayurvedic cooking.' },
      whyFalse: { en: 'He does: that is why mung is the pulse of kitchari and of gentle Ayurvedic cooking.' },
    },
    {
      id: '18.3-q3', kind: 'match',
      prompt: { en: 'Match each dosha to its kitchari.' },
      pairs: [
        { left: { en: 'Vata' }, right: { en: 'Soupy, with extra ghee and ginger' }, why: { en: 'Moist, warm and oily against Vata’s dry, cold and light.' } },
        { left: { en: 'Pitta' }, right: { en: 'Coriander and fennel, little ginger, no chilli' }, why: { en: 'Cooling spices against Pitta’s heat.' } },
        { left: { en: 'Kapha' }, right: { en: 'More dal than rice, plenty of ginger and pepper' }, why: { en: 'Lighter and warmer against Kapha’s heavy and cold.' } },
      ],
    },
    {
      id: '18.3-q4', kind: 'multi',
      prompt: { en: 'Who should check with a doctor before a kitchari reset?' },
      options: [
        { text: { en: 'Someone who is pregnant' }, correct: true, why: { en: 'Yes: pregnancy needs steady, varied nourishment.' } },
        { text: { en: 'Someone who takes medicine for diabetes' }, correct: true, why: { en: 'Yes: a change in eating can upset blood sugar on medication.' } },
        { text: { en: 'Someone who is underweight or has had an eating disorder' }, correct: true, why: { en: 'Yes: any reset can do more harm than good here.' } },
        { text: { en: 'A healthy adult who feels sluggish after a holiday' }, correct: false, why: { en: 'For a healthy adult, a day or two is the gentle reset it is meant to be.' } },
      ],
    },
    {
      id: '18.3-q5', kind: 'order',
      prompt: { en: 'Put the steps of cooking kitchari in order.' },
      items: [
        { text: { en: 'Rinse the dal and rice' }, why: { en: 'Until the water runs clear.' } },
        { text: { en: 'Sizzle the spices in ghee' }, why: { en: 'Cumin first, then hing, turmeric and ginger.' } },
        { text: { en: 'Add the dal, rice and water and simmer' }, why: { en: 'For 30 to 40 minutes, until soft.' } },
        { text: { en: 'Finish with lime and coriander leaves' }, why: { en: 'Fresh flavours at the end.' } },
      ],
    },
  ],
  safety: ['kitchari-reset'],
  introduces: ['mudga'],
};
