import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '3.5',
  module: 'm3',
  title: { en: 'Doshas in Motion' },
  sa: { deva: 'वृद्धि क्षय', iast: 'vṛddhi kṣaya' },
  minutes: 11,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Predict which dosha a food, a habit or a day will raise, from its qualities' },
    { en: 'Describe how the seasons and the hours of the day move the doshas' },
    { en: 'Choose a simple opposite to bring a rising dosha back down' },
  ],
  hook: {
    setting: 'global',
    art: 'plane-window',
    text: { en: 'Arjun takes the overnight flight from Delhi to Toronto in November: eleven hours of dry cabin air, a cold sandwich and crisps at what his body thinks is two in the morning, and a few hours of broken sleep. He lands into a freezing wind. For a week his skin is dry, his digestion is all over the place and he wakes at four every morning. Nothing about Arjun has changed, except everything around him.' },
  },
  core: [
    { type: 'heading', text: { en: 'Always on the move' } },
    {
      type: 'p',
      text: { en: 'Your constitution, the mix you were born with, stays the same all your life; Module 4 helps you find it. The doshas themselves never stand still. They rise and fall every day, pushed by anything that has qualities: the season, the hour, the weather, what you eat, how you sleep, what you feel, how you move and where you travel.' },
    },
    {
      type: 'p',
      text: { en: 'You already know the rule that predicts which way they move. Like increases like: anything that shares a dosha’s qualities makes it grow, [[vriddhi]]. Opposites bring it down, [[kshaya]]. So the question to ask of anything in your day is simple: what are its qualities?' },
    },
    {
      type: 'diagram',
      id: 'cause-quality-dosha',
      alt: { en: 'A flow chart in three rows: everyday causes lead to qualities, and the qualities lead to the dosha they raise.' },
      longDesc: { en: 'Three rows, each read from left to right. Cold salads, wind, travel, late nights and worry lead to the qualities cold, dry, light and mobile, which raise Vata. Chilli and fried food, the midday sun and anger lead to hot, sharp and oily, which raise Pitta. Heavy sweets, sleeping by day, a damp spring and no exercise lead to heavy, cold, slow and sticky, which raise Kapha.' },
      caption: { en: 'From cause to quality to dosha: the master rule at work.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The big rhythms: the year and the day' } },
    {
      type: 'p',
      text: { en: 'Each dosha builds up in one season, flares in the next and settles in the third. In the Indian year, Vata builds in the dry heat of summer, flares in the cold, windy rains and settles in autumn. Pitta builds in the rains, flares in autumn’s sharp sun and settles in early winter. Kapha builds in late winter, flares as spring’s warmth melts it and settles in summer. Module 12 follows the seasons in detail.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 12 }],
    },
    {
      type: 'p',
      text: { en: 'The day has a shape too. The doshas lead in turn at the beginning, middle and end of the day and of the night: Kapha in the morning and evening, Pitta at midday and around midnight, Vata in the late afternoon and before dawn. The same order runs through a lifetime, from Kapha-rich childhood to Vata-rich old age, and through the digestion of every meal. Module 10 turns this into a live clock.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Everyday pushes' } },
    {
      type: 'table',
      caption: { en: 'What raises each dosha, and why' },
      columns: [{ en: 'Push' }, { en: 'Its qualities' }, { en: 'Raises' }],
      rows: [
        [{ en: 'Cold salads, crackers and dry snacks' }, { en: 'Cold, dry, light, rough' }, { en: '**Vata**' }],
        [{ en: 'Late nights and broken sleep' }, { en: 'Dry, light, mobile' }, { en: '**Vata**' }],
        [{ en: 'Worry, fear and grief' }, { en: 'Light, mobile' }, { en: '**Vata**' }],
        [{ en: 'Long journeys and flights' }, { en: 'Mobile, dry, light' }, { en: '**Vata**' }],
        [{ en: 'Chilli, sour, salty and fried food' }, { en: 'Hot, sharp, oily' }, { en: '**Pitta**' }],
        [{ en: 'The midday sun, anger and frustration' }, { en: 'Hot, sharp' }, { en: '**Pitta**' }],
        [{ en: 'Heavy sweets, cream and cold drinks' }, { en: 'Heavy, cold, oily, sticky' }, { en: '**Kapha**' }],
        [{ en: 'Sleeping by day, and no exercise' }, { en: 'Heavy, slow, stable' }, { en: '**Kapha**' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'Sleep shows how precise the texts can be. Staying awake at night is drying, Charaka says, sleeping by day is oily, and dozing while sitting up is neither. That is why late nights raise Vata and afternoon naps raise Kapha.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 21 }],
    },
    {
      type: 'p',
      text: { en: 'Most days push more than one dosha, sometimes in opposite directions. A hot, sunny afternoon raises Pitta while a cold salad at lunch raises Vata. The pushes add up, and the dosha with the most behind it is the one to answer first.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Predict, then answer' },
      text: { en: 'Before you change anything, name the qualities: cold or hot, dry or oily, heavy or light, still or moving. Then choose one opposite. A warm drink after a cold, windy walk, a cool shower after a hot afternoon, a brisk walk after a long, heavy day on the sofa: each is the master rule in a single step.' },
    },
  ],
  interactives: [
    { id: 'dosha-simulator', prompt: { en: 'Set up a day: the season, the hour, the weather, food, sleep, mood, exercise and travel. Watch how each dosha responds and read why, then try one of the sample days.' } },
  ],
  forYou: {
    vata: { en: 'Your leading dosha is the one that moves most easily. Travel, late nights, cold food and worry all raise it, so you feel them sooner than most. Build your days on warm, steady, regular habits, and take extra care when you travel.' },
    pitta: { en: 'Your leading dosha rises with heat, sharp food, skipped meals and frustration. Summer afternoons and deadlines are your danger zones: keep meals regular and find something cool and calm for the hottest part of the day.' },
    kapha: { en: 'Your leading dosha rises with heavy food, long sleep, sitting still and damp weather, and late winter and spring are its seasons. Daily movement and an early start are the opposites you need most.' },
    unassessed: { en: 'Until you know your constitution, watch the pushes themselves. The dosha that rises most easily in you is a clue to your nature, which Module 4 helps you find.' },
  },
  tryToday: {
    text: { en: 'This evening, look back at your day and pick out three pushes: something you ate, how you slept and how you felt. Name the qualities of each and the dosha it would raise. Then choose one opposite for tomorrow.' },
    minutes: 5,
    habit: { id: 'name-the-push', label: { en: 'Name one push and its opposite' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Daily rhythms' },
        tradition: {
          text: { en: 'The day and the night each pass through Kapha, Pitta and Vata in turn, so the same meal or the same hour of sleep acts differently at different times.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
        },
        research: {
          text: { en: 'The body does keep time. The 2017 Nobel Prize in Physiology or Medicine was awarded for uncovering the molecular clock that gives our cells a daily rhythm, timing sleep, hormones, body temperature and metabolism.[^nobel-2017] Regular hours seem to matter: in a month-long study of 61 students, those who slept at irregular times had later body clocks and lower grades.[^phillips-2017] This supports the idea that timing matters, but no study has tested the dosha clock itself.' },
          evidence: 'moderate',
          refs: ['nobel-2017', 'phillips-2017'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Doshas in motion: they rise and fall every day, while your constitution stays the same.' },
    { en: 'The question to ask of anything: what are its qualities? Like raises like, and opposites bring it down.' },
    { en: 'Each dosha builds, flares and settles through the seasons, and leads in turn through the day and the night.' },
    { en: 'Food, sleep, mood, exercise and travel all push the doshas, and the pushes add up.' },
  ],
  quiz: [
    {
      id: '3.5-q1', kind: 'single', examEligible: true,
      prompt: { en: 'A cold, windy day, a cold sandwich eaten on the run and a late-night flight. Which dosha is most likely to rise?' },
      options: [
        { text: { en: 'Vata' }, correct: true, why: { en: 'Cold, dry, light and mobile, three times over.' } },
        { text: { en: 'Pitta' }, correct: false, why: { en: 'Nothing here is hot or sharp.' } },
        { text: { en: 'Kapha' }, correct: false, why: { en: 'Wind and travel are light and mobile, the opposite of Kapha.' } },
        { text: { en: 'None of them' }, correct: false, why: { en: 'Everything here has qualities, and they all point the same way.' } },
      ],
    },
    {
      id: '3.5-q2', kind: 'multi',
      prompt: { en: 'Which of these raise Kapha? Choose all that apply.' },
      options: [
        { text: { en: 'A long nap in the afternoon' }, correct: true, why: { en: 'Sleeping by day is heavy and oily.' } },
        { text: { en: 'A big bowl of sweet rice pudding' }, correct: true, why: { en: 'Heavy, sweet and sticky.' } },
        { text: { en: 'A week without exercise' }, correct: true, why: { en: 'Inactivity is heavy and stable.' } },
        { text: { en: 'A long-haul flight' }, correct: false, why: { en: 'Travel is mobile and dry: it raises Vata.' } },
        { text: { en: 'A hot curry with plenty of chilli' }, correct: false, why: { en: 'Hot and sharp: it raises Pitta, and its heat works against Kapha.' } },
      ],
    },
    {
      id: '3.5-q3', kind: 'order',
      prompt: { en: 'Put Vata’s year in order, starting with the season when it builds up.' },
      items: [
        { text: { en: 'Summer: Vata builds' }, why: { en: 'The dry heat of summer makes the body light and dry.' } },
        { text: { en: 'The rains: Vata flares' }, why: { en: 'Cold, damp, windy weather sets the stored Vata off.' } },
        { text: { en: 'Autumn: Vata settles' }, why: { en: 'The warmth after the rains calms it again.' } },
      ],
    },
    {
      id: '3.5-q4', kind: 'true-false',
      prompt: { en: 'Your constitution changes from day to day.' },
      answer: false,
      whyTrue: { en: 'Not so: your constitution is the mix you were born with. What changes from day to day is the state of the doshas.' },
      whyFalse: { en: 'Right. Your constitution stays the same; the doshas rise and fall around it every day.' },
    },
    {
      id: '3.5-q5', kind: 'single', examEligible: true,
      prompt: { en: 'According to Charaka, what quality does staying awake late at night have?' },
      options: [
        { text: { en: 'Dry' }, correct: true, why: { en: 'Night waking is drying, which is why late nights raise Vata.' } },
        { text: { en: 'Oily' }, correct: false, why: { en: 'That is sleeping by day, which raises Kapha.' } },
        { text: { en: 'Heavy' }, correct: false, why: { en: 'Heaviness comes from too much sleep, not too little.' } },
        { text: { en: 'Neither dry nor oily' }, correct: false, why: { en: 'That is dozing while sitting up.' } },
      ],
    },
  ],
  introduces: [],
};
