import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '10.3',
  module: 'm10',
  title: { en: 'Charaka\'s Eight Factors of Eating' },
  minutes: 12,
  tags: ['classical'],
  objectives: [
    { en: 'Name Charaka’s eight factors that decide whether a food helps or harms' },
    { en: 'Use them to see why the same food can suit one meal and not another' },
    { en: 'Analyse a real meal factor by factor, and improve it' },
  ],
  hook: {
    setting: 'india',
    art: 'midnight-biryani',
    text: { en: 'It is 1 am in a hostel in Hyderabad. Zoya and her roommates are cramming for an exam and finishing yesterday’s biryani straight from the fridge, washed down with sweet lassi. At lunch the day before, the same biryani was the best meal of the week. Tonight it sits like a brick, and the next morning she wakes heavy, bloated and foggy. Same food, very different result: why?' },
  },
  core: [
    { type: 'heading', text: { en: 'It is not only what you eat' } },
    {
      type: 'p',
      text: { en: 'Charaka saw that food alone does not decide its effect. In the first chapter of the Vimana Sthana he names **eight factors** that together determine whether a meal nourishes or harms. Each one is a question you can ask of any meal, and together they make up [[ahara-vidhi|āhāra vidhi]], the method of eating.' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 1 }],
    },
    { type: 'term', term: 'ahara-vidhi' },
    {
      type: 'diagram',
      id: 'eight-factor-wheel',
      alt: { en: 'A wheel with eight spokes around a plate. Each spoke carries one of Charaka’s eight factors of eating, with a small picture.' },
      longDesc: { en: 'At the hub is a plate. Eight spokes radiate from it, each ending in a labelled picture: a grain of rice for the nature of the food ({sa|prakṛti}); a pot on a flame for processing ({sa|karaṇa}); two bowls side by side for combination ({sa|saṃyoga}); a measuring scoop for quantity ({sa|rāśi}); a hill and a palm tree for place ({sa|deśa}); a sun and moon for time ({sa|kāla}); a person seated calmly for the rules of eating ({sa|upayoga-saṃsthā}); and a face for the eater ({sa|upayoktā}). The rim of the wheel reads “whether food helps or harms depends on all eight”.' },
      caption: { en: 'Charaka’s eight factors of eating, from the nature of the food to the person eating it.' },
    },
    {
      type: 'table',
      caption: { en: 'The eight factors and the question each one asks' },
      columns: [{ en: 'Factor' }, { en: 'The question' }, { en: 'An example' }],
      rows: [
        [{ en: '**Nature** of the food ({sa|prakṛti})' }, { en: 'Is it heavy or light, hot or cold by nature?' }, { en: 'Mung is light; urad (black gram) is heavy.' }],
        [{ en: '**Processing** ({sa|karaṇa})' }, { en: 'How was it prepared: cooked, soaked, roasted, spiced, stored?' }, { en: 'Dry-roasting makes grain lighter; a cold leftover is heavier than a fresh, warm meal.' }],
        [{ en: '**Combination** ({sa|saṃyoga})' }, { en: 'What is it eaten with?' }, { en: 'Ghee with rice is a classic pair; fish with milk is a classic clash (Lesson 10.4).' }],
        [{ en: '**Quantity** ({sa|rāśi})' }, { en: 'How much, of the whole meal and of each food?' }, { en: 'The three-part stomach (Lesson 10.2).' }],
        [{ en: '**Place** ({sa|deśa})' }, { en: 'Where was it grown, and where are you eating it?' }, { en: 'Heavy, oily food weighs more in a damp climate than in a dry one.' }],
        [{ en: '**Time** ([[kala|kāla]])' }, { en: 'What time of day and season is it, what is your age, and is the last meal digested?' }, { en: 'Curd at lunch is not the same as curd at midnight.' }],
        [{ en: '**Rules of eating** ({sa|upayoga-saṃsthā})' }, { en: 'How are you eating: warm, calm, attentive, at the right pace?' }, { en: 'Charaka’s rules of eating (Lesson 10.5).' }],
        [{ en: '**The eater** ({sa|upayoktā})' }, { en: 'Who is eating: what is your constitution, digestion and habit?' }, { en: 'What suits one person may not suit another (Module 9).' }],
      ],
    },
    { type: 'term', term: 'kala' },
    {
      type: 'p',
      text: { en: 'The last factor ties the others together. The same plate can nourish a hungry farmer after a day in the fields and burden someone recovering from flu. Ayurveda’s idea of [[satmya|sātmya]], what your body is used to, belongs here too.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'One meal, eight questions' } },
    {
      type: 'p',
      text: { en: 'Take Zoya’s midnight biryani. Its **nature** is heavy: rice, meat and ghee. Its **processing** makes it heavier: cooked a day ago, chilled, eaten cold. The **combination** adds a sweet, heavy lassi. The **quantity** is a full plate on top of dinner. The **place** is a desk piled with notes. The **time** is the middle of the night, when the body should be resting. The **rules of eating** are broken: eaten fast, cold and without attention. And the **eater** is tired and stressed, her digestion not at its best. Eight small strikes add up.' },
    },
    {
      type: 'p',
      text: { en: 'The fix is not to ban biryani. Eaten fresh and warm at lunch, in a sensible portion, with a cucumber raita instead of a sweet lassi, sitting down with friends, it does well on almost every factor.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Change one factor at a time' },
      text: { en: 'When a meal leaves you heavy or unsettled, do not blame the food first. Run through the eight questions and change the factor that is easiest to fix: often the time, the amount or the speed.' },
    },
    { type: 'heading', text: { en: 'Why this matters' } },
    {
      type: 'p',
      text: { en: 'The eight factors are Ayurveda’s answer to rigid food rules. A food is rarely good or bad in itself; it becomes wholesome or not through how, when, where, how much and by whom it is eaten. That is also why the dosha food lists in Module 9 are guides, not laws.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Modern echoes' }, tags: ['research'],
      text: { en: 'The eight factors have not been tested as a set, but several have modern echoes. The time of a meal changes how the body handles it,[^gu-2020] and eating while distracted makes people eat more later.[^robinson-2013]' },
    },
  ],
  interactives: [
    { id: 'eight-factors-wheel', prompt: { en: 'Three real meals: cold leftover biryani at midnight, a rushed desk lunch and a sweet lassi on a monsoon evening. Judge each meal factor by factor, then fix it and watch every strike on the wheel turn green.' } },
  ],
  forYou: {
    vata: { en: 'Your weakest factors are usually time and the rules of eating: irregular, rushed, cold meals. Fix those first, and the nature of the food matters less.' },
    pitta: { en: 'Watch combination and nature: sour, salty and spicy pile up quickly in one meal. And never let time slip; a late lunch is a Pitta trap.' },
    kapha: { en: 'Quantity and time are your levers: smaller portions, no late or heavy dinners, and eating only when you are truly hungry.' },
    dual: {
      VP: { en: 'Time and the rules of eating matter most for you: regular, calm, warm meals settle both your doshas.' },
      PK: { en: 'Watch quantity and nature: moderate portions of lighter foods suit both your doshas.' },
      VK: { en: 'Processing is your friend: warm, cooked, freshly made food suits both your doshas.' },
    },
    tridoshic: { en: 'Use the eight factors as a checklist for any meal that sat badly, rather than blaming the food alone.' },
    unassessed: { en: 'Think of a meal that left you heavy or unsettled and run it through the eight questions: the answer is often not the food itself.' },
  },
  tryToday: {
    text: { en: 'Choose one meal today and ask the eight questions about it. Change just one factor, such as the time, the portion or how fast you eat, and notice the difference.' },
    minutes: 4,
    habit: { id: 'eight-factor-check', label: { en: 'Run one meal through the eight factors' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does context change how food affects you?' },
        tradition: {
          text: { en: 'Eight factors, from the nature of the food to the eater, decide whether food helps or harms.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'vimana', chapter: 1 }],
        },
        research: {
          text: { en: 'In part. Meal timing and distraction change how the body handles food and how much people eat, but the eight factors have not been studied as a system.' },
          evidence: 'limited',
          refs: ['gu-2020', 'robinson-2013'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Charaka names eight factors that decide whether food helps or harms (Charaka Samhita, Vimanasthana ch. 1).' },
    { en: 'They are the nature of the food, processing, combination, quantity, place, time, the rules of eating and the eater.' },
    { en: 'The same food can nourish at one meal and burden at another.' },
    { en: 'When a meal sits badly, look at all eight factors, not just the food.' },
    { en: 'This is why the dosha food lists are guides, not laws.' },
  ],
  quiz: [
    {
      id: '10.3-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Which of these is not one of Charaka’s eight factors?' },
      options: [
        { text: { en: 'The price of the food' }, correct: true, why: { en: 'Right: price is not one of them.' } },
        { text: { en: 'Combination ({sa|saṃyoga})' }, correct: false, why: { en: 'It is one: what the food is eaten with.' } },
        { text: { en: 'Time ({sa|kāla})' }, correct: false, why: { en: 'It is one: the time of day, the season and your age.' } },
        { text: { en: 'The eater ({sa|upayoktā})' }, correct: false, why: { en: 'It is one, the last of the eight.' } },
      ],
    },
    {
      id: '10.3-q2', kind: 'single', examEligible: true,
      prompt: { en: 'Keeping yesterday’s dal in the fridge and eating it cold changes which factor most directly?' },
      options: [
        { text: { en: 'Processing ({sa|karaṇa})' }, correct: true, why: { en: 'Right: how food is prepared and stored.' } },
        { text: { en: 'Place ({sa|deśa})' }, correct: false, why: { en: 'Place is where food is grown or eaten.' } },
        { text: { en: 'Combination ({sa|saṃyoga})' }, correct: false, why: { en: 'Combination is about what it is eaten with.' } },
        { text: { en: 'The eater ({sa|upayoktā})' }, correct: false, why: { en: 'The eater is you, not the dal.' } },
      ],
    },
    {
      id: '10.3-q3', kind: 'match',
      prompt: { en: 'Match each situation to the factor it concerns.' },
      pairs: [
        { left: { en: 'A huge second helping' }, right: { en: 'Quantity ({sa|rāśi})' }, why: { en: 'How much is eaten.' } },
        { left: { en: 'Curd eaten at midnight' }, right: { en: 'Time ({sa|kāla})' }, why: { en: 'The same food at a different hour.' } },
        { left: { en: 'Fish with a milkshake' }, right: { en: 'Combination ({sa|saṃyoga})' }, why: { en: 'What it is eaten with: one of Charaka’s classic clashes.' } },
      ],
    },
    {
      id: '10.3-q4', kind: 'true-false',
      prompt: { en: 'According to the eight factors, a food is either good or bad for you, whatever the circumstances.' },
      answer: false,
      whyTrue: { en: 'It is false. The same food can help or harm depending on processing, quantity, time and the eater.' },
      whyFalse: { en: 'Right. The circumstances decide as much as the food does.' },
    },
    {
      id: '10.3-q5', kind: 'multi',
      prompt: { en: 'Which changes would improve Zoya’s midnight biryani? Choose all that apply.' },
      options: [
        { text: { en: 'Eat it at lunch instead' }, correct: true, why: { en: 'Yes: time.' } },
        { text: { en: 'Warm it up fresh rather than eating it cold from the fridge' }, correct: true, why: { en: 'Yes: processing.' } },
        { text: { en: 'Have cucumber raita with it instead of a sweet lassi' }, correct: true, why: { en: 'Yes: a lighter combination.' } },
        { text: { en: 'Eat it faster, to finish before bed' }, correct: false, why: { en: 'No: eating fast breaks the rules of eating.' } },
        { text: { en: 'Add a second plate so she is not hungry later' }, correct: false, why: { en: 'No: quantity is already a problem.' } },
      ],
    },
  ],
  introduces: ['ahara-vidhi', 'kala'],
};
