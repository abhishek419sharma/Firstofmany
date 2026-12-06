import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '5.3',
  module: 'm5',
  title: { en: 'Ama, When Digestion Is Incomplete' },
  sa: { deva: 'आम', iast: 'āma' },
  minutes: 10,
  tags: ['classical', 'modern', 'research'],
  objectives: [
    { en: 'Explain what ama is and how it forms' },
    { en: 'List the main causes of ama, from eating on top of a meal to eating while upset' },
    { en: 'Recognise the signs teachers look for, and the everyday habits that let ama clear' },
  ],
  hook: {
    setting: 'global',
    art: 'sticky-pot',
    text: { en: 'A pan of porridge left on a flame turned down too low never quite cooks. The top stays raw and gluey, and the bottom becomes a grey, sticky crust that clings to the pan long after breakfast. Too much in the pan, too little fire, and what is left is neither food nor waste. Ayurveda has a name for the same residue inside you.' },
  },
  core: [
    { type: 'heading', text: { en: 'What ama is' } },
    {
      type: 'p',
      text: { en: 'When agni cannot finish its work, the food it leaves half-done does not simply pass through. Ayurveda calls it [[ama|ama]], “unripe” or “uncooked”: food the digestive fire was too weak to cook, heavy and sticky like the crust in the pan. Ashtanga Hridayam describes it as the first product of digestion, left uncooked because the body’s heat was too weak.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 13 }],
    },
    {
      type: 'p',
      text: { en: 'Ama matters because Ayurveda sees it as a beginning. Many disorders are traced back to it, as Module 7 will show. Clearing ama, and not making more, is one of the first things an Ayurvedic doctor looks at.' },
    },
    { type: 'heading', text: { en: 'How it forms' } },
    {
      type: 'p',
      text: { en: 'Charaka lists the usual culprits. Some are about the food: too much of it; food that is heavy, cold, stale or unclean; foods that do not go together; food eaten at the wrong time. Some are about you: eating while anxious, afraid, grieving or angry upsets the digestion of even wholesome food in the right amount.' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 2 }],
    },
    {
      type: 'p',
      text: { en: 'One cause has a name of its own: [[adhyashana|adhyashana]], eating on top. Charaka’s rule is to eat only once the last meal is digested. A fresh meal on a half-digested one mixes cooked with uncooked, and the grazing habit, a biscuit here and a handful there, is adhyashana in slow motion.' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 1 }],
    },
    {
      type: 'diagram',
      id: 'ama-forms',
      alt: { en: 'Causes such as eating on top of a meal, too much food, heavy or cold food, eating at the wrong times and strong feelings lead to a weak fire, which leaves ama, a heavy, sticky residue. Its signs: a coated tongue, heaviness and tiredness, a dull appetite and sluggish bowels.' },
      longDesc: { en: 'A flow from top to bottom. Causes: eating before the last meal is digested; too much food; heavy, cold or incompatible food; eating at the wrong times; worry, fear, grief or anger. An arrow leads to a low, smoky flame: a weak or disturbed fire. Another arrow leads to a sticky blob: ama, food left half-digested, heavy and sticky. A last arrow leads to the four signs teachers look for: a coated tongue; heaviness and tiredness; a dull appetite; sluggish bowels.' },
      caption: { en: 'The causes follow Charaka Samhita, Vimana Sthana ch. 2; the signs are the ones teachers most often give.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The signs teachers look for' } },
    {
      type: 'p',
      text: { en: 'Ama cannot be seen directly, so teachers read it from its effects. The signs they most often give are:' },
    },
    {
      type: 'list',
      items: [
        { en: '**A thick coating on the tongue**, especially first thing in the morning.' },
        { en: '**Heaviness and tiredness**, often with a foggy head.' },
        { en: '**A dull appetite**, even when a meal is due.' },
        { en: '**Sluggish bowels**, or wind and bloating.' },
      ],
    },
    {
      type: 'p',
      text: { en: 'These are everyday signs with many possible causes. A coated tongue after a late, heavy dinner is common. Pain, weight loss, vomiting or blood are a different matter: they need a doctor, as the warning signs below explain.' },
    },
    { type: 'heading', text: { en: 'How ama clears' } },
    {
      type: 'p',
      text: { en: 'The usual advice is to stop adding to it and let the fire catch up: eat lightly and only when hungry, choose warm, simple food, and leave enough time between meals. The longest gap of all is the night. A light, early supper gives the fire hours to clear the day’s work, which is why, in the interactive, an early supper wakes clear and a late, heavy one wakes heavy.' },
    },
    {
      type: 'callout', tone: 'safety', title: { en: 'Fasting is not for everyone' },
      text: { en: 'Skipping meals to clear ama is not safe for everyone. If you have diabetes, take regular medicines, are pregnant or breastfeeding, or have ever had an eating disorder, talk to your doctor before you change how much or how often you eat.' },
    },
  ],
  interactives: [
    { id: 'ama-day', prompt: { en: 'Plan two days, meal by meal, and compare the mornings after. Start from a steady day and a rushed one, then change one thing at a time: move supper later, add a snack on top of lunch, or make the day upset instead of calm.' } },
  ],
  forYou: {
    vata: { en: 'Irregular meals are your main route to ama: a skipped breakfast, then a big, rushed lunch on top of a snack. Keep regular mealtimes, and eat sitting down.' },
    pitta: { en: 'Your strong fire clears ama quickly, until you overload it or eat in a temper. Watch the late, heavy dinner at the end of a long, hungry day.' },
    kapha: { en: 'With a slow fire, ama builds most easily in you. Leave real gaps between meals, let snacks go, and keep supper light and early.' },
    dual: {
      VP: { en: 'As a Vata-Pitta type, ama tends to follow a skipped meal and the big, fast meal that comes after it. Regular meals prevent both.' },
      PK: { en: 'As a Pitta-Kapha type, watch the large evening meal: strong hunger meets a fire that slows at night. Make lunch the main meal.' },
      VK: { en: 'As a Vata-Kapha type, cold, heavy food and irregular meals are your main routes to ama. Choose warm, light meals at regular times.' },
    },
    tridoshic: { en: 'With all three doshas close, ama comes mostly from habits rather than your nature: grazing, late suppers and eating while upset. Change those and your fire keeps up.' },
    unassessed: { en: 'Tomorrow morning, look at your tongue in the mirror before you brush your teeth, and notice how hungry you are. Then think back to when, and how much, you ate the night before.' },
  },
  tryToday: {
    text: { en: 'Tonight, make supper the lightest meal of the day, and finish it two to three hours before bed. Tomorrow morning, check your tongue and your appetite, and compare them with a usual morning.' },
    minutes: 2,
    habit: { id: 'early-supper', label: { en: 'Finish a light supper two to three hours before bed' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Is ama a real substance?' },
        tradition: {
          text: { en: 'Ama is the heavy, sticky residue of incomplete digestion, and the beginning of many disorders.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 13 }],
        },
        research: {
          text: { en: 'Ama is a concept from Ayurvedic theory. Modern medicine does not recognise it, and there is no agreed laboratory test for it, so it has not been studied directly. The signs used to spot it, such as a coated tongue, heaviness and a poor appetite, are real but common, and they have many causes.' },
          evidence: 'none',
          refs: [],
        },
      },
      {
        topic: { en: 'Is an early supper worth it?' },
        tradition: {
          text: { en: 'Eat a light supper well before bed, so that food does not sit in the stomach through the night.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'For people with reflux, the American College of Gastroenterology suggests not eating for two to three hours before lying down, while noting that the evidence behind this advice is of low quality.[^katz-2022] For everyone else, there is little direct research on supper times and digestion.' },
          evidence: 'limited',
          refs: ['katz-2022'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Ama means unripe: the heavy, sticky residue left when agni cannot finish its work.' },
    { en: 'What causes ama: too much food, heavy or cold food, eating at the wrong time, and eating while upset.' },
    { en: 'Adhyashana, eating on top: a fresh meal before the last is digested, a chief cause of ama.' },
    { en: 'Signs teachers look for: a coated tongue, heaviness, a dull appetite and sluggish bowels.' },
    { en: 'How ama clears: stop adding to it, with light, warm food, real hunger and a long night.' },
  ],
  quiz: [
    {
      id: '5.3-q1', kind: 'single', examEligible: true,
      prompt: { en: 'What is ama?' },
      options: [
        { text: { en: 'The heavy, sticky residue left when digestion is incomplete' }, correct: true, why: { en: 'Ama means “unripe”: food the fire was too weak to cook.' } },
        { text: { en: 'A fourth dosha' }, correct: false, why: { en: 'There are only three doshas. Ama is a residue, not a dosha.' } },
        { text: { en: 'A kind of digestive fire' }, correct: false, why: { en: 'Ama is what a weak fire leaves behind, not a fire.' } },
        { text: { en: 'Healthy fat stored for later' }, correct: false, why: { en: 'Fat is one of the seven tissues. Ama is undigested residue.' } },
      ],
    },
    {
      id: '5.3-q2', kind: 'multi',
      prompt: { en: 'Which of these can lead to ama, according to Ayurveda? Choose all that apply.' },
      options: [
        { text: { en: 'Eating before the last meal is digested' }, correct: true, why: { en: 'This is adhyashana, eating on top, a chief cause of ama.' } },
        { text: { en: 'A very large, heavy meal' }, correct: true, why: { en: 'Too much food, and heavy food, overwhelm the fire.' } },
        { text: { en: 'Eating while angry or anxious' }, correct: true, why: { en: 'Charaka says strong feelings upset the digestion of even wholesome food.' } },
        { text: { en: 'Iced food and drink' }, correct: true, why: { en: 'Cold food damps the fire.' } },
        { text: { en: 'A moderate, warm meal eaten when hungry' }, correct: false, why: { en: 'This is exactly what a fire can digest fully.' } },
      ],
    },
    {
      id: '5.3-q3', kind: 'true-false',
      prompt: { en: 'Adhyashana means eating again before the last meal has been digested.' },
      answer: true,
      whyTrue: { en: 'Right. Adhyashana, “eating on top”, is a chief cause of ama.' },
      whyFalse: { en: 'It does: adhyashana means “eating on top”, a fresh meal on a half-digested one.' },
    },
    {
      id: '5.3-q4', kind: 'single', examEligible: true,
      prompt: { en: 'Two friends eat the same supper. One finishes at 7 pm; the other at 11 pm, then goes straight to bed. Who is more likely to wake with signs of ama?' },
      options: [
        { text: { en: 'The one who ate at 11 pm, because the food sat in the stomach through the night' }, correct: true, why: { en: 'The fire is low at night, and food eaten just before bed sits undigested for hours.' } },
        { text: { en: 'The one who ate at 7 pm, because the gap before breakfast is longer' }, correct: false, why: { en: 'A long, empty gap is what lets the fire clear the day’s food.' } },
        { text: { en: 'Neither, because the food was the same' }, correct: false, why: { en: 'In Ayurveda, when you eat matters as well as what you eat.' } },
        { text: { en: 'Both equally, because timing makes no difference' }, correct: false, why: { en: 'Timing makes a difference: the later supper has less time to digest before sleep.' } },
      ],
    },
    {
      id: '5.3-q5', kind: 'single',
      prompt: { en: 'You wake with a thick coating on your tongue, feel heavy and have no appetite. What would the usual Ayurvedic advice suggest?' },
      options: [
        { text: { en: 'Wait until you are hungry, eat something light and warm, and have an early, light supper tonight' }, correct: true, why: { en: 'Stop adding to the ama and let the fire catch up.' } },
        { text: { en: 'A large breakfast to stoke the fire' }, correct: false, why: { en: 'More food on a fire that has not finished only adds to the ama.' } },
        { text: { en: 'An iced smoothie to freshen up' }, correct: false, why: { en: 'Cold food damps the fire further.' } },
        { text: { en: 'Snack through the morning to keep your energy up' }, correct: false, why: { en: 'Snacking on top of undigested food is adhyashana.' } },
      ],
    },
  ],
  introduces: ['ama', 'adhyashana'],
  safety: ['digestive-red-flags'],
};
