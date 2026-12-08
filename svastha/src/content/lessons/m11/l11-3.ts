import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '11.3',
  module: 'm11',
  title: { en: 'Through the Day and Into the Night' },
  minutes: 10,
  tags: ['classical', 'research'],
  objectives: [
    { en: 'Fit work, meals and movement to the dosha periods of the day' },
    { en: 'Plan an evening that winds down: an early, light dinner, a short walk, low light without screens, and oil on the feet' },
    { en: 'Explain what research says about walking after meals, evening light, warm baths and regular sleep' },
  ],
  hook: {
    setting: 'global',
    art: 'phone-in-bed',
    text: { en: 'Daniel, an accountant in Toronto, gets home at seven, eats dinner on the sofa at nine with a show on, and takes his phone to bed. He means to be asleep by eleven but scrolls until after midnight, then lies awake. In the morning he hits snooze three times and needs two coffees before he feels human. He has tried sleep apps, a new mattress and melatonin. Nobody has asked him about his evenings.' },
  },
  core: [
    { type: 'heading', text: { en: 'The middle of the day' } },
    {
      type: 'p',
      text: { en: 'After the bath, the Ashtanga Hridayam turns from the body to conduct: how to speak, act and treat others. It says less about the hours themselves, so modern teachers fill the day in from the dosha clock (Lesson 10.1). The Pitta hours around midday suit the main meal and the work that needs most focus; the Vata afternoon suits lighter or creative tasks, a pause and a warm drink; and the day’s effort should ease off as the sun goes down.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 2 }],
    },
    {
      type: 'p',
      text: { en: 'A short walk after eating is an old custom, sometimes called shatapavali, the hundred steps. No classical source for it has been found, but research backs the idea: in one-day studies, breaking up sitting with light walking lowered the rise in blood glucose after meals, and did so better than standing breaks.[^buffey-2022]' },
    },
    {
      type: 'p',
      text: { en: 'Charaka is clear about naps. Sleeping by day suits everyone in the hot season, when the nights are short; at other times it disturbs Kapha and Pitta, and people who are overweight or Kapha by nature should avoid it. Sleep by day makes the body heavy and oily, he says, and staying up at night dries it out.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 21 }],
    },
    { type: 'heading', text: { en: 'Lowering the lamps' } },
    {
      type: 'diagram',
      id: 'evening-lamps',
      alt: { en: 'The evening as seven oil lamps down a timeline from sunset to sleep, each smaller and dimmer than the last.' },
      longDesc: { en: 'A timeline runs down the page from 6:30 pm to 10 pm. Beside it, on a band that shades from warm yellow (brighter) at the top to deep blue (dimmer) at the bottom, seven lamps shrink from a tall, bright flame to an unlit lamp with a wisp of smoke. The stops are: 6:30, sunset, lamps lit; 7:00, a light dinner; 7:45, a short walk; 9:00, screens off; 9:15, lamps low and a warm drink; 9:45, oil the feet; 10:00, lights out.' },
      caption: { en: 'An evening that grows steadily darker and quieter. The times are an example: count yours back from your own sleep time.' },
    },
    {
      type: 'p',
      text: { en: 'Before electric light, evenings darkened by themselves; now they have to be dimmed on purpose. The body clock reads bright light as daytime, so light late in the evening, above all from screens held close to the face, pushes it later. In a laboratory study, people who read from a light-emitting tablet for the four hours before bed made less melatonin, fell asleep later and were less alert the next morning than when they read a printed book.[^chang-2015]' },
    },
    {
      type: 'p',
      text: { en: 'Dinner belongs early in the evening. Modern Ayurvedic teaching puts it at least three hours before sleep and lighter than lunch (Lesson 10.2), so that digestion is done before bed. In a crossover trial, the same dinner eaten at 10 pm rather than 6 pm left blood glucose higher and more of its fat unburned overnight.[^gu-2020]' },
    },
    {
      type: 'p',
      text: { en: 'A warm bath or shower helps too. In studies pooled together, water at about 40–42.5 °C, one to two hours before bed, went with falling asleep sooner and better self-rated sleep, even after a soak of about ten minutes.[^haghayegh-2019] The warmth draws blood to the skin, and the body cools afterwards, which is one of its own signals for sleep.' },
    },
    { type: 'heading', text: { en: 'Oil on the feet' } },
    {
      type: 'p',
      text: { en: '[[padabhyanga|Pādābhyaṅga]], rubbing oil into the feet, is part of Charaka’s chapter on daily care, and the Ashtanga Hridayam names the feet, with the head and ears, as the places to oil above all. The tradition says it eases tired, dry feet and brings sound sleep. Research on it as such is lacking, but a meta-analysis of 26 small trials of foot reflexology, a structured foot massage, found better self-reported sleep and less anxiety than in comparison groups.[^wang-2020-reflexology]' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 5 }, { text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 2 }],
    },
    { type: 'term', term: 'padabhyanga' },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Asleep by about ten' } },
    {
      type: 'p',
      text: { en: 'Charaka counts sleep as one of the three supports of life, with food and a disciplined life (Lesson 1.4). Modern teachers put bedtime at about 10, early in the calm Kapha evening and before Pitta’s night period brings its second wind. That hour is modern teaching built on the dosha clock rather than a classical rule. What research supports most strongly is a regular bedtime: in about 61,000 adults, regular sleep times went with a lower risk of dying than irregular ones, whatever the length of sleep.[^windred-2024]' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 11 }],
    },
    {
      type: 'p',
      text: { en: 'Put together, the evening becomes a wind-down of about an hour: screens off first, the lights lowered, something warm, oil on the feet, a book on paper, and sleep at the same time each night. The planner below builds one from cards and checks it against your sleep time.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Daniel’s evenings' },
      text: { en: 'Daniel did not need another app. He moved dinner to 7:30, charged his phone in the kitchen, took a shower at ten and read for twenty minutes. Within two weeks he was asleep by eleven, and the snooze button stopped getting much use.' },
    },
  ],
  interactives: [
    { id: 'wind-down-planner', prompt: { en: 'Set the time you want to be asleep, then build a wind-down of about an hour from the cards: add, remove and reorder them. The planner counts back from your sleep time and checks the timing.' } },
  ],
  forYou: {
    vata: { en: 'Vata is the dosha that keeps you awake with a racing mind. A fixed bedtime, a warm drink, oil on the feet and a wind-down that is the same every night are your best tools.' },
    pitta: { en: 'Your risk is working late: Pitta’s night period from about 10 brings a second wind. Set a hard stop for work and screens, keep dinner moderate and not too spicy, and keep the bedroom cool.' },
    kapha: { en: 'You fall asleep easily but may sleep too long. Keep dinner small and early, take the walk after it, and set the alarm for before sunrise. Skip naps outside the hot season.' },
    dual: {
      VP: { en: 'A racing mind and a second wind make late nights easy for you. Start winding down by 9, with screens off and a warm drink.' },
      PK: { en: 'Walk after a light dinner, and be in bed before Pitta’s night period begins.' },
      VK: { en: 'Warmth helps you both: a warm bath, warm feet and a warm drink, then an early night.' },
    },
    tridoshic: { en: 'Keep the evening steady: an early dinner, low lights and the same bedtime most nights.' },
    unassessed: { en: 'Start with the evening’s two big levers: an earlier, lighter dinner, and screens away an hour before sleep. The assessment in Module 4 shows what to add for you.' },
  },
  tryToday: {
    text: { en: 'Tonight, put your phone on charge outside the bedroom an hour before you plan to sleep. If it is your alarm, use a simple alarm clock instead.' },
    minutes: 2,
    habit: { id: 'phone-out-of-bedroom', label: { en: 'Phone out of the bedroom an hour before sleep' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does a short walk after meals help?' },
        tradition: {
          text: { en: 'Walk a hundred steps after eating: a long-standing custom, not found in the classical texts.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'In one-day studies, light walking breaks after meals lowered the rise in blood glucose and insulin, more than standing breaks did.' },
          evidence: 'moderate',
          refs: ['buffey-2022'],
        },
      },
      {
        topic: { en: 'Do screens in the evening disturb sleep?' },
        tradition: {
          text: { en: 'Let the evening darken and sleep early in the calm Kapha evening: modern teaching built on the dosha clock.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'In a small laboratory study, a light-emitting tablet before bed suppressed melatonin, delayed sleep and dulled the next morning, compared with a printed book.' },
          evidence: 'moderate',
          refs: ['chang-2015'],
        },
      },
      {
        topic: { en: 'Does a warm bath before bed help?' },
        tradition: {
          text: { en: 'A warm bath and a quiet evening prepare the body for sleep: modern teaching on the classical evening.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'Pooled studies: a warm bath or shower one to two hours before bed helped people fall asleep sooner and rate their sleep better. The findings are preliminary.' },
          evidence: 'moderate',
          refs: ['haghayegh-2019'],
        },
      },
      {
        topic: { en: 'Does foot massage help sleep?' },
        tradition: {
          text: { en: 'Oiling the feet eases tired, dry feet and brings sound sleep.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 5 }],
        },
        research: {
          text: { en: 'Small trials of foot reflexology found better self-reported sleep and less anxiety, but they were small and varied.' },
          evidence: 'limited',
          refs: ['wang-2020-reflexology'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Put the main meal and the hardest work in the Pitta hours around midday, and lighter tasks in the Vata afternoon.' },
    { en: 'A short walk after meals is a custom rather than a classical rule, but research shows it lowers the rise in blood glucose.' },
    { en: 'Let the evening darken: lights low, screens away an hour before sleep, and a light dinner three hours before it.' },
    { en: 'Charaka allows a daytime nap only in the hot season (Sutrasthana ch. 21), and oiling the feet is part of his daily care (ch. 5).' },
    { en: 'Asleep by about 10 is modern teaching; a regular bedtime is what research supports most.' },
  ],
  quiz: [
    {
      id: '11.3-q1', kind: 'single', examEligible: true,
      prompt: { en: 'According to Charaka, when does sleeping in the daytime suit everyone?' },
      options: [
        { text: { en: 'In the hot season, when the nights are short' }, correct: true, why: { en: 'Right. At other times he says it disturbs Kapha and Pitta.' } },
        { text: { en: 'In winter, when the nights are long' }, correct: false, why: { en: 'In the cold seasons day sleep disturbs Kapha and Pitta, he says.' } },
        { text: { en: 'After every lunch' }, correct: false, why: { en: 'Outside the hot season he advises against it for most people.' } },
        { text: { en: 'Never' }, correct: false, why: { en: 'He allows it in the hot season.' } },
      ],
    },
    {
      id: '11.3-q2', kind: 'true-false',
      prompt: { en: 'The custom of walking a hundred steps after a meal comes from the Ashtanga Hridayam.' },
      answer: false,
      whyTrue: { en: 'It is false. No classical source for it has been found, though research supports a short walk after eating.' },
      whyFalse: { en: 'Right. It is a custom, and research rather than the texts backs it.' },
    },
    {
      id: '11.3-q3', kind: 'single', examEligible: true,
      prompt: { en: 'In the tablet study, what happened when people read from a light-emitting tablet before bed instead of a printed book?' },
      options: [
        { text: { en: 'They made less melatonin and fell asleep later' }, correct: true, why: { en: 'Right, and they were less alert the next morning.' } },
        { text: { en: 'They fell asleep faster' }, correct: false, why: { en: 'The opposite: they took longer to fall asleep.' } },
        { text: { en: 'Nothing measurable changed' }, correct: false, why: { en: 'Melatonin, the timing of the body clock and sleep all changed.' } },
        { text: { en: 'They were more alert the next morning' }, correct: false, why: { en: 'The opposite: they were less alert.' } },
      ],
    },
    {
      id: '11.3-q4', kind: 'multi',
      prompt: { en: 'Which belong in a good wind-down? Choose all that apply.' },
      options: [
        { text: { en: 'Screens off about an hour before sleep' }, correct: true, why: { en: 'Yes: bright screens push the body clock later.' } },
        { text: { en: 'A warm bath or shower one to two hours before bed' }, correct: true, why: { en: 'Yes: pooled studies link it to falling asleep sooner.' } },
        { text: { en: 'Answering work emails in bed' }, correct: false, why: { en: 'No: bright light and work stir up the mind, Pitta’s second wind included.' } },
        { text: { en: 'Oil rubbed into the feet' }, correct: true, why: { en: 'Yes: the classical foot massage, padabhyanga.' } },
        { text: { en: 'A large meal just before bed' }, correct: false, why: { en: 'No: dinner belongs at least three hours before sleep.' } },
      ],
    },
    {
      id: '11.3-q5', kind: 'match',
      prompt: { en: 'Match each evening practice to the reason given for it.' },
      pairs: [
        { left: { en: 'An early, light dinner' }, right: { en: 'Digestion is done before sleep' }, why: { en: 'A late dinner left blood glucose higher in a crossover trial.' } },
        { left: { en: 'Low lights and no screens' }, right: { en: 'Bright light pushes the body clock later' }, why: { en: 'Evening light delays melatonin and sleep.' } },
        { left: { en: 'Oil on the feet' }, right: { en: 'Eases tired feet and brings sound sleep' }, why: { en: 'The traditional reason for padabhyanga.' } },
        { left: { en: 'The same bedtime every night' }, right: { en: 'Regular sleep is linked to better health' }, why: { en: 'Regularity predicted the risk of dying better than sleep length.' } },
      ],
    },
  ],
  introduces: ['padabhyanga'],
  safety: ['sleep-problems'],
};
