import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '11.4',
  module: 'm11',
  title: { en: 'Build Your Dinacharya' },
  minutes: 11,
  tags: ['modern'],
  objectives: [
    { en: 'Turn the practices of this module into a routine that fits your hours, dosha, season and life' },
    { en: 'Start with three habits, not twenty, and tie each to something you already do' },
    { en: 'Use the Routine Builder to save your routine, print it and track your first three practices' },
  ],
  hook: {
    setting: 'india',
    art: 'habit-list',
    text: { en: 'Ritu, a schoolteacher in Jaipur, finished the last three lessons full of plans. On Sunday night she wrote out her new routine: up at 4:45, tongue scraper, oil pulling, nasal drops, a full oil massage, forty minutes of yoga, a bath, meditation, warm water every hour, a walk after every meal, a foot massage and bed at 9:30. On Monday she did all of it and was late for school. By Thursday she had given up on the lot.' },
  },
  core: [
    { type: 'heading', text: { en: 'Three, not twenty' } },
    {
      type: 'p',
      text: { en: 'This module has described nearly twenty practices. Nobody needs to start them all at once. The texts describe an ideal day for a healthy person with time to keep it, and Ayurveda has always fitted its advice to the person, the place and the season. Ritu’s list failed not because the practices were wrong but because there were too many to keep.' },
    },
    {
      type: 'p',
      text: { en: 'Research on habits backs a slower start. In a study that followed 96 volunteers repeating one new daily habit in the same setting, it became automatic gradually: after a median of 66 days, ranging from 18 to 254 depending on the person and the habit. Simple habits came faster than complex ones, and missing a single day made no real difference.[^lally-2010]' },
    },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Choose three' }, text: { en: 'Pick the three practices that matter most for you. The Routine Builder suggests three for your dosha, and you can change them.' } },
        { title: { en: 'Tie each to an anchor' }, text: { en: 'Attach each new habit to something you already do: scrape your tongue straight after brushing, oil your feet as you sit down on the bed.' } },
        { title: { en: 'Same time, same place' }, text: { en: 'Do it at the same time and in the same place every day, so the setting does the remembering.' } },
        { title: { en: 'Start small' }, text: { en: 'Two minutes of oil on the feet counts. Let it grow once it feels automatic.' } },
        { title: { en: 'Then add the next' }, text: { en: 'When the first three run without thinking, often after a couple of months, add one more.' } },
      ],
    },
    { type: 'heading', text: { en: 'Fitting it to you' } },
    {
      type: 'table',
      caption: { en: 'Shaping the routine to your dosha (modern teaching)' },
      columns: [{ en: 'Dosha' }, { en: 'Lean on' }, { en: 'Go easy on' }],
      rows: [
        [{ en: '**Vata**' }, { en: 'the same hours every day; warm sesame oil; warm, regular meals; a calm, early evening' }, { en: 'skipped meals, late nights, exercise to exhaustion' }],
        [{ en: '**Pitta**' }, { en: 'exercise in the cool of the morning; lunch as the main meal; coconut oil; a firm end to work' }, { en: 'working late, competitive exercise in the heat, skipped meals' }],
        [{ en: '**Kapha**' }, { en: 'up before 6; vigorous exercise; a light breakfast; a small, early dinner' }, { en: 'sleeping in, daytime naps, heavy evening meals' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'The routine also turns with the year. The Ashtanga Hridayam advises exercise to half your strength in the cold season and spring and only lightly at other times, and Charaka allows a daytime nap only in the hot season. Module 12 takes the seasons one by one.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 2 }, { text: 'charaka', sthana: 'sutra', chapter: 21 }],
    },
    {
      type: 'p',
      text: { en: 'And it has to fit your life. If you start work at 7, a twenty-minute morning you keep beats a ninety-minute one you skip. If you have a new baby, sleep when you can. A routine is a tool for your health, not a test of it.' },
    },
    {
      type: 'diagram',
      id: 'routine-timeline',
      alt: { en: 'Your routine as a timeline from waking to sleep, with each practice placed at its time and your three starting practices starred.' },
      longDesc: { en: 'A day drawn from your wake time to your sleep time and divided into morning, day and evening. Each practice in your routine sits at its time as a dot with its name and time beside it, in time order; the three you chose to start with carry a star. Until you save a routine of your own, the timeline shows the one suggested for your dosha from the wake and sleep times in your profile.' },
      caption: { en: 'Built from your saved routine, or from the suggestion for your dosha until you save one. It prints on the Module 11 cheat sheet.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Track the three' },
      text: { en: 'The Routine Builder can put your three starting practices straight into your habits in My Ayurveda, where you tick them off each day. Watching a run of ticks grow is one of the simplest ways to keep going.' },
    },
  ],
  interactives: [
    { id: 'routine-builder', prompt: { en: 'Set your wake and sleep times and load the suggestion for your dosha. Then switch practices on or off, slide their times to fit your day, and star the three to start with. Save it to My Ayurveda, and add your three to your habits.' } },
  ],
  forYou: {
    vata: { en: 'Your three: wake at the same time every day, a warm sesame oil massage (even just the feet), and a calm wind-down at the same hour each night. For you, regularity matters more than any single practice.' },
    pitta: { en: 'Your three: lunch as the main meal, on time; a short walk after dinner; and a firm stop to work and screens before 10. Keep exercise moderate and in the cool of the morning.' },
    kapha: { en: 'Your three: up before 6, vigorous exercise early, and a light, early dinner. Swap the long oil massage for a brisk dry rub.' },
    dual: {
      VP: { en: 'Start with a fixed bedtime and wake time, a regular lunch, and oil on the feet before bed.' },
      PK: { en: 'Start with exercise early in the morning, lunch as the main meal and a light, early dinner.' },
      VK: { en: 'Start with a warm, regular morning: the same wake time, warm water, and oil before a warm bath.' },
    },
    tridoshic: { en: 'Start with the three that help everyone: the same wake time, lunch as the main meal and an early bedtime.' },
    unassessed: { en: 'Start with the three that help everyone: the same wake time, lunch as the main meal and a wind-down an hour before bed. The assessment in Module 4 will let you tailor the rest.' },
  },
  tryToday: {
    text: { en: 'Open the Routine Builder, choose your three starting practices, save the routine and add the three to your habits. Tick off whichever you manage today.' },
    minutes: 5,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'How long does a new habit take?' },
        tradition: {
          text: { en: 'Change gradually: modern teachers advise starting with a few practices and adding more as they settle.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'In 96 volunteers, a new daily habit took a median of 66 days to become automatic, ranging from 18 to 254. Simpler habits came faster, and missing a day did not matter.' },
          evidence: 'limited',
          refs: ['lally-2010'],
        },
      },
      {
        topic: { en: 'Does keeping a routine help?' },
        tradition: {
          text: { en: 'Follow the daily routine every day, as the first line of prevention.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 2 }],
        },
        research: {
          text: { en: 'Regular sleep times went with a lower risk of dying in a large cohort. No study has tested a whole Ayurvedic routine.' },
          evidence: 'limited',
          refs: ['windred-2024'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Start with three practices, not twenty, and add more once they feel automatic.' },
    { en: 'In the best-known study, new habits took a median of 66 days to become automatic, and missing a day did not undo them.' },
    { en: 'Tie each new practice to something you already do, at the same time and in the same place.' },
    { en: 'Fit the routine to your dosha, the season and your real life: a short routine kept beats a long one dropped.' },
  ],
  quiz: [
    {
      id: '11.4-q1', kind: 'single', examEligible: true,
      prompt: { en: 'In the habit study, how long did a new daily habit take to become automatic, at the median?' },
      options: [
        { text: { en: 'About 66 days' }, correct: true, why: { en: 'Right, with a wide range: from 18 to 254 days.' } },
        { text: { en: '21 days' }, correct: false, why: { en: 'A popular figure, but the study found a median of 66 days.' } },
        { text: { en: 'One week' }, correct: false, why: { en: 'Even the fastest took 18 days.' } },
        { text: { en: 'A full year' }, correct: false, why: { en: 'Some took up to 254 days, but the median was 66.' } },
      ],
    },
    {
      id: '11.4-q2', kind: 'true-false',
      prompt: { en: 'Missing a single day sends a new habit back to the start.' },
      answer: false,
      whyTrue: { en: 'It does not. In the study, missing one day made no real difference to progress.' },
      whyFalse: { en: 'Right. One missed day did not undo the progress.' },
    },
    {
      id: '11.4-q3', kind: 'multi',
      prompt: { en: 'Which make a new practice more likely to stick? Choose all that apply.' },
      options: [
        { text: { en: 'Tying it to something you already do' }, correct: true, why: { en: 'Yes: the existing habit becomes the cue.' } },
        { text: { en: 'Starting twenty practices at once' }, correct: false, why: { en: 'No: Ritu tried that and dropped them all by Thursday.' } },
        { text: { en: 'Doing it at the same time and place each day' }, correct: true, why: { en: 'Yes: habits form through repetition in a steady setting.' } },
        { text: { en: 'Starting small, even two minutes' }, correct: true, why: { en: 'Yes: simple habits became automatic faster.' } },
        { text: { en: 'Doing it only when you feel like it' }, correct: false, why: { en: 'No: it is the daily repetition that builds the habit.' } },
      ],
    },
    {
      id: '11.4-q4', kind: 'match',
      prompt: { en: 'Match each dosha to the practices that matter most for it.' },
      pairs: [
        { left: { en: 'Vata' }, right: { en: 'Regular hours and warm oil massage' }, why: { en: 'Steadiness and warmth balance Vata’s irregular, cold and dry nature.' } },
        { left: { en: 'Pitta' }, right: { en: 'Lunch as the main meal, and no late nights' }, why: { en: 'Pitta’s strong midday digestion, and its second wind after 10.' } },
        { left: { en: 'Kapha' }, right: { en: 'Up before 6 and vigorous exercise' }, why: { en: 'Early rising and effort counter Kapha’s heaviness.' } },
      ],
    },
    {
      id: '11.4-q5', kind: 'single',
      prompt: { en: 'Ritu planned eighteen new practices at once and dropped them all by Thursday. What would this lesson advise?' },
      options: [
        { text: { en: 'Start with three, tied to habits she already has, and add more later' }, correct: true, why: { en: 'Right: few, anchored and small, then build.' } },
        { text: { en: 'Get up even earlier to fit everything in' }, correct: false, why: { en: 'Cutting sleep to fit more in works against the routine itself.' } },
        { text: { en: 'Give up: routines do not work' }, correct: false, why: { en: 'They do, but they are built gradually.' } },
        { text: { en: 'Do them all only at weekends' }, correct: false, why: { en: 'Habits form through daily repetition in the same setting.' } },
      ],
    },
  ],
  introduces: [],
};
