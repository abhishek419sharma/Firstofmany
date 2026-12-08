import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '11.1',
  module: 'm11',
  title: { en: 'Why Rhythm Heals' },
  minutes: 9,
  tags: ['classical', 'research'],
  objectives: [
    { en: 'Explain why Ayurveda treats a daily routine as the first line of prevention' },
    { en: 'Say what brahma muhurta is, and what waking before sunrise means in practice' },
    { en: 'Describe what circadian science says about regular sleep, light and meal times' },
  ],
  hook: {
    setting: 'global',
    art: 'scattered-week',
    text: { en: 'Lena, a freelance translator in Berlin, has no fixed hours. Some nights she works until two and sleeps until ten; on others she is in bed by eleven and up at seven. She eats when she remembers. Her sleep tracker says she averages eight hours a night, so she cannot understand why she feels jet-lagged most mornings without ever leaving the city.' },
  },
  core: [
    { type: 'heading', text: { en: 'A timetable as medicine' } },
    {
      type: 'p',
      text: { en: 'Ayurveda’s first answer to staying well is not a herb but a timetable. The Ashtanga Hridayam gives its second chapter, straight after the basic principles and before any disease, to [[dinacharya|dinacharya]], the daily routine: when to wake, how to clean the teeth and tongue, oil the body, exercise and bathe, and how to work, speak and rest. Charaka covers the same ground in his chapter on daily care.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 2 }, { text: 'charaka', sthana: 'sutra', chapter: 5 }],
    },
    { type: 'term', term: 'dinacharya' },
    {
      type: 'p',
      text: { en: 'The logic follows from everything so far. The doshas rise and fall through the hours of the day (Lesson 10.1) and through the seasons, and like increases like. A body that wakes, eats and sleeps at the same times every day meets each period ready for it. A body whose hours keep shifting is always catching up, and Vata, the dosha of movement and change, is the first to be disturbed.' },
    },
    { type: 'heading', text: { en: 'Up before the sun' } },
    {
      type: 'p',
      text: { en: 'The chapter’s first instruction is that the healthy person should rise in [[brahma-muhurta|brāhma muhūrta]], to protect their life. A {sa|muhūrta} is 48 minutes, a thirtieth of a day and night, and brahma muhurta is usually counted as the last but one before sunrise: roughly 96 to 48 minutes before the sun comes up.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 2 }],
    },
    { type: 'term', term: 'brahma-muhurta' },
    {
      type: 'p',
      text: { en: 'On a morning when the sun rises at 6:15, that is from about 4:40 to 5:25, and it moves with the seasons. The tradition values these minutes for their quiet, clear Vata quality, good for study, prayer and meditation. Few modern teachers insist on the exact window. What they ask is simpler: **wake before sunrise, or as close to it as your life allows, and at the same time every day.** The instruction is addressed to the healthy, and modern teachers do not expect someone who is ill, or up in the night with a baby, to keep it.' },
    },
    {
      type: 'diagram',
      id: 'ideal-day-ring',
      alt: { en: 'The ideal day drawn as a 24-hour ring, with noon at the top and midnight at the bottom, and eight numbered moments placed around it.' },
      longDesc: { en: 'The ring is coloured by the modern dosha clock: Kapha from 6 to 10, Pitta from 10 to 2 and Vata from 2 to 6, in the day and again at night. A sun marks sunrise at 6 am and a moon marks sunset at 6 pm. Eight numbered points follow the day: 1, up before sunrise at about 5:30, in the last part of Vata’s night; 2, cleansing, oiling, exercise and a bath in the early Kapha morning; 3, focused work at about 10, as Pitta takes over; 4, the main meal at about 12:30, then a short walk; 5, lighter tasks and a warm drink at about 4, in the Vata afternoon; 6, a light, early dinner at about 6:30; 7, lights low and screens off at about 9; 8, asleep by about 10, before Pitta’s night period. A key under the ring lists the eight points in order.' },
      caption: { en: 'The classical routine laid over the modern dosha clock. Your own times will differ: the order matters more than the minutes.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'What circadian science says' } },
    {
      type: 'p',
      text: { en: 'Biology has found a daily clock of its own. The body runs on a rhythm of about 24 hours, set mainly by light reaching the eyes, and also by meals and activity: light in the morning pulls it earlier, light late in the evening pushes it later.[^purves-2018] Three findings line up closely with the classical routine.' },
    },
    {
      type: 'list',
      items: [
        { en: '**Regular hours.** In about 61,000 UK adults whose sleep was tracked for a week, the most regular sleepers had a 20–48% lower risk of dying over the next eight years than the least regular, and regularity predicted this better than how long they slept.[^windred-2024] The study shows a link, not a cause.' },
        { en: '**Dark evenings.** Reading from a light-emitting tablet for the four hours before bed suppressed melatonin, delayed sleep and dulled the next morning, compared with reading a printed book.[^chang-2015]' },
        { en: '**Early dinners.** The same dinner eaten at 10 pm instead of 6 pm raised blood glucose higher and left more of its fat unburned overnight.[^gu-2020]' },
      ],
    },
    {
      type: 'p',
      text: { en: 'None of this tests the doshas. But the overlap is real: a steady wake time, daylight in the morning, darkness in the evening and an early dinner are what both traditions ask for. For Lena, the eight hours were never the problem. Her body clock simply never knew when the day began.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Shift work, babies and long winters' },
      text: { en: 'If your hours are not yours to choose, keep steady what you can: meals at regular times, a dark, quiet room for sleep, and a short routine you can do whenever your day begins. A routine that bends is better than none.' },
    },
  ],
  interactives: [
    { id: 'day-vs-clock', prompt: { en: 'Enter the times of a usual weekday. The ring shows where your day flows with the dosha clock and where it runs against it. Then choose one change and add it to your habits.' } },
  ],
  forYou: {
    vata: { en: 'Regularity is your medicine. Vata is the dosha most upset by changing hours, so the same wake time, meal times and bedtime every day, weekends included, will do more for you than any single practice.' },
    pitta: { en: 'Watch the late evening. Pitta’s night period, from about 10, brings a second wind that keeps you working. Set a firm finishing time for work and screens, and protect the midday meal.' },
    kapha: { en: 'Watch the morning. Sleeping past sunrise is the habit most likely to leave you heavy and slow all day. An alarm that gets you up and moving before 6 is worth more to you than any other change.' },
    dual: {
      VP: { en: 'Both your doshas dislike irregular days. A steady bedtime by about 10:30 settles Vata’s restlessness and keeps Pitta from its second wind.' },
      PK: { en: 'Get up early to stay ahead of Kapha, and make lunch the big meal for Pitta’s strong midday digestion.' },
      VK: { en: 'You need warmth and rhythm: up early but unhurried, warm meals at the same times, and to bed early.' },
    },
    tridoshic: { en: 'With the three in balance, a steady rhythm keeps them there: the same times every day for waking, meals and sleep.' },
    unassessed: { en: 'Whatever your type, regular hours help: the same wake time every day, the main meal at midday and an early night. The assessment in Module 4 shows which part of the day to protect most.' },
  },
  tryToday: {
    text: { en: 'Set one alarm for the same wake time tomorrow and every day this week, weekends included. Each evening, note how easily you woke.' },
    minutes: 2,
    habit: { id: 'same-wake-time', label: { en: 'Wake at the same time every day' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does a regular routine protect health?' },
        tradition: {
          text: { en: 'The healthy person rises in brahma muhurta to protect their life, and keeps a fixed daily routine.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 2 }],
        },
        research: {
          text: { en: 'In about 61,000 adults, regular sleep times went with a 20–48% lower risk of dying than irregular ones, and predicted it better than sleep length. Observational, so it shows a link, not a cause.' },
          evidence: 'moderate',
          refs: ['windred-2024'],
        },
      },
      {
        topic: { en: 'Is waking before sunrise better?' },
        tradition: {
          text: { en: 'Rise before the sun, in the clear last part of the night.' },
          tags: ['classical'],
        },
        research: {
          text: { en: 'Waking in brahma muhurta itself has not been tested. Morning light helps keep the body clock early and steady, and irregular sleep is linked to poorer health.' },
          evidence: 'limited',
          refs: ['purves-2018', 'windred-2024'],
        },
      },
      {
        topic: { en: 'Do late meals and evening light disturb the body?' },
        tradition: {
          text: { en: 'The main meal at midday, a light, early dinner and sleep early in the night: modern teaching built on the dosha clock.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'In short studies, yes: a 10 pm dinner raised blood glucose more than a 6 pm one, and an evening of reading on a light-emitting tablet delayed the body clock and sleep.' },
          evidence: 'moderate',
          refs: ['gu-2020', 'chang-2015'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Ayurveda treats the daily routine, dinacharya, as the first line of prevention (Ashtanga Hridayam, Sutrasthana ch. 2).' },
    { en: 'Brahma muhurta is the last part of the night, roughly 96 to 48 minutes before sunrise; in practice, wake before sunrise or as close to it as you can.' },
    { en: 'The same times every day matter as much as the hours themselves, and irregular days unsettle Vata first.' },
    { en: 'Circadian science agrees on regular sleep, morning light, dark evenings and early dinners, though it has not tested the doshas.' },
  ],
  quiz: [
    {
      id: '11.1-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Why does the Ashtanga Hridayam tell the healthy person to rise in brahma muhurta?' },
      options: [
        { text: { en: 'To protect their life' }, correct: true, why: { en: 'Right. The text gives the protection of life, health and lifespan, as the reason.' } },
        { text: { en: 'To finish work before the heat of the day' }, correct: false, why: { en: 'The text gives health as the reason, not work.' } },
        { text: { en: 'To make time for a big breakfast' }, correct: false, why: { en: 'No. A heavy breakfast sits badly in the Kapha morning.' } },
        { text: { en: 'Because the stars are best seen then' }, correct: false, why: { en: 'The reason given is the protection of life.' } },
      ],
    },
    {
      id: '11.1-q2', kind: 'single', examEligible: true,
      prompt: { en: 'Roughly when is brahma muhurta?' },
      options: [
        { text: { en: 'About 96 to 48 minutes before sunrise' }, correct: true, why: { en: 'Right: the last but one muhurta of the night, each muhurta being 48 minutes.' } },
        { text: { en: 'Exactly 4 am, all year' }, correct: false, why: { en: 'It moves with sunrise, so its clock time changes through the year.' } },
        { text: { en: 'The first hour after sunrise' }, correct: false, why: { en: 'By then the Kapha morning has begun.' } },
        { text: { en: 'From midnight to 2 am' }, correct: false, why: { en: 'That is Pitta’s night period, a time for deep sleep.' } },
      ],
    },
    {
      id: '11.1-q3', kind: 'true-false',
      prompt: { en: 'In the large UK study of sleep tracked by wrist sensors, how regular people’s sleep times were predicted their risk of dying better than how long they slept.' },
      answer: true,
      whyTrue: { en: 'Right. Regularity was the stronger predictor, though the study was observational and cannot prove cause.' },
      whyFalse: { en: 'It is true: regularity predicted the risk better than duration, though the study shows a link, not a cause.' },
    },
    {
      id: '11.1-q4', kind: 'multi',
      prompt: { en: 'Which of these do both circadian science and Ayurvedic teaching favour? Choose all that apply.' },
      options: [
        { text: { en: 'Waking at the same time every day' }, correct: true, why: { en: 'Yes: regular hours steady Vata, and regular sleep is linked to better health.' } },
        { text: { en: 'Bright screens until bedtime' }, correct: false, why: { en: 'No. Bright evening light delays the body clock and sleep.' } },
        { text: { en: 'An early, light dinner' }, correct: true, why: { en: 'Yes: a late dinner raised blood glucose more than an early one in a crossover trial.' } },
        { text: { en: 'Sleeping in at weekends to catch up' }, correct: false, why: { en: 'No. Shifting your hours at weekends is exactly the irregularity both warn against.' } },
        { text: { en: 'Daylight early in the day' }, correct: true, why: { en: 'Yes: morning light sets the body clock early, and the classical day starts at dawn.' } },
      ],
    },
    {
      id: '11.1-q5', kind: 'order',
      prompt: { en: 'Put these in the order of the ideal day, from waking.' },
      items: [
        { text: { en: 'Up before sunrise' }, why: { en: 'The day starts in the last part of the night.' } },
        { text: { en: 'The main meal at midday' }, why: { en: 'In Pitta’s period, when digestion is strongest.' } },
        { text: { en: 'A light, early dinner' }, why: { en: 'Early in the Kapha evening, about three hours before sleep.' } },
        { text: { en: 'Screens off, lights low' }, why: { en: 'About an hour before sleep.' } },
        { text: { en: 'Asleep by about 10' }, why: { en: 'Before Pitta’s night period begins.' } },
      ],
    },
  ],
  introduces: ['dinacharya', 'brahma-muhurta'],
};
