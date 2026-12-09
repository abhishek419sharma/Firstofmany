import type { Lesson } from '../../schema';

/** Charaka, Sutrasthana ch. 7: giving up an unwholesome habit and taking up a wholesome one a quarter at a time. */
const CH_SU_7 = { text: 'charaka', sthana: 'sutra', chapter: 7 } as const;

export const lesson: Lesson = {
  id: '19.3',
  module: 'm19',
  title: { en: 'Making It Stick' },
  sa: { deva: 'पादांशिक क्रम', iast: 'pādāṃśika krama' },
  minutes: 10,
  tags: ['classical', 'research'],
  objectives: [
    { en: 'Change a habit gradually, a quarter at a time, as Charaka advises' },
    { en: 'Use habit stacking, if-then plans and tracking to make new habits last' },
    { en: 'Know how long habits take to form, and what to do after a missed day' },
  ],
  hook: {
    setting: 'global',
    art: 'new-year-list',
    text: { en: 'Every January, Tom decides to change everything at once: up at six, no sugar, a run every morning and meditation every night. By the third week he has dropped all four. This year his grandmother, who taught yoga for forty years, makes him a different offer. “Change one thing,” she says. “Change it by a quarter. Then we talk.”' },
  },
  core: [
    { type: 'heading', text: { en: 'The way of quarters' } },
    {
      type: 'p',
      text: { en: 'You met Charaka’s method in Lessons 9.5 and 12.4: give up an unwholesome habit gradually and take up a wholesome one gradually, a quarter at a time, so that the old habit does not come back and the new one becomes firm. He warns that a sudden change, even a change for the better, can itself unsettle the body. It is the oldest advice in this course on how to change, and the way of quarters, [[padamshika-krama|pādāṃśika krama]], fits well with what research has found since.' },
      cite: [CH_SU_7],
    },
    {
      type: 'diagram',
      id: 'quarter-ladder',
      alt: { en: 'A ladder of five rungs from the old habit to the new one, a quarter at a time, with bedtime moving from 11:30 to 10:30 in quarter-hour steps.' },
      longDesc: { en: 'Five rungs rise from left to right. On each rung, a bar shows the share of the old habit and the new one: all old; a quarter new; half and half; three quarters new; all new. Below, a worked example: bedtime moving from 11:30 to 11:15, 11:00, 10:45 and then 10:30, holding each step until it feels ordinary.' },
      caption: { en: 'A quarter at a time: small enough to barely notice.' },
    },
    {
      type: 'p',
      text: { en: 'In practice, it looks like this. If you go to bed at 11:30 and want to sleep at 10:30, move bedtime by a quarter of an hour, and hold each step until it feels ordinary before taking the next. If you drink four cups of coffee a day, swap one cup for a herbal tea first. Each step is small enough that you barely notice it, which is the point.' },
    },
    { type: 'heading', text: { en: 'How long a habit takes' } },
    {
      type: 'p',
      text: { en: 'The popular figure of 21 days has no study behind it. In a study at University College London, 96 volunteers each repeated one new eating, drinking or activity habit every day in the same setting. On average it took 66 days for the habit to become automatic, from 18 days to, by the researchers’ estimate, 254, and harder habits took longer. Missing a single day did not undo the progress.[^lally-2010] So be patient, and be kind to yourself after a missed day: what matters is the long run, not a perfect streak.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Three tools that help' } },
    {
      type: 'list',
      items: [
        { en: '**Stack it.** Tie the new habit to one you already have: after I brush my teeth, I scrape my tongue. Habits form when the same action is repeated in the same setting, until the setting itself starts the action without a decision.[^gardner-2012] The daily routine of Module 11 is a stack of this kind: each practice follows the one before.' },
        { en: '**Plan it.** Say when and where, in an if-then form: if it is 12:30, I eat lunch at the table. Across 94 tests, plans like this made people markedly more likely to follow through than good intentions alone.[^gollwitzer-2006]' },
        { en: '**Track it.** Tick a box on each day you keep the habit. Across 138 trials, helping people to monitor their progress helped them reach their goals, and more so when they wrote it down.[^harkin-2016]' },
      ],
    },
    {
      type: 'callout',
      tone: 'tip',
      title: { en: 'When you miss a day' },
      text: { en: 'Pick it up the next day without making up for it. If you miss several days, the habit is probably too big: make it a quarter of the size, or tie it to something you already do every day.' },
      tags: ['research'],
    },
    {
      type: 'p',
      text: { en: 'Start with one or two habits, not ten, and choose them from the foundations of Lesson 19.1: agni, sleep and routine. When one feels automatic, add the next. The habit tracker below shows the habits you chose across the course, with a weekly grid, your streaks and a gentle note for each.' },
    },
  ],
  interactives: [
    { id: 'habit-tracker', prompt: { en: 'Here are the habits you chose across the course, in a weekly grid. Add a starter habit or your own, tie each to something you already do, and tick the days you keep it. The notes are nudges, not grades.' } },
  ],
  forYou: {
    vata: { en: 'Vata loves new starts and tires of them quickly. Choose one habit, make it tiny, and tie it to a fixed time of day: steadiness is the habit you are really building.' },
    pitta: { en: 'Pitta can turn a habit into a competition and then feel it has failed after one missed day. Aim for most days, not every day, and let a broken streak go.' },
    kapha: { en: 'Kapha’s habits last once they start, so the hard part is the first week. Make the first step so small it is easier to do than to put off, and start today.' },
    unassessed: { en: 'Choose one habit from the foundations, make it a quarter of its full size and tie it to something you already do every day.' },
  },
  tryToday: {
    text: { en: 'Choose one habit you want and shrink it to a quarter: two minutes of slow breathing instead of ten, one cup of coffee in four swapped for tea. Tie it to something you already do every day, and tick it in the tracker tonight.' },
    minutes: 5,
    habit: { id: 'quarter-step', label: { en: 'One habit, a quarter at a time' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Changing gradually' },
        tradition: {
          text: { en: 'Give up the unwholesome and take up the wholesome a quarter at a time; sudden change can itself cause illness.' },
          tags: ['classical'],
          cite: [CH_SU_7],
        },
        research: {
          text: { en: 'In one study of 96 people, a daily habit took 66 days on average to become automatic, and one missed day did not undo it.' },
          evidence: 'limited',
          refs: ['lally-2010'],
        },
      },
      {
        topic: { en: 'Cues and plans' },
        tradition: {
          text: { en: 'The daily routine links each practice to its time and to the practice before it.' },
          tags: ['classical', 'modern'],
        },
        research: {
          text: { en: 'Habits form by repetition in a stable setting; if-then plans had a medium to large effect across 94 tests.' },
          evidence: 'moderate',
          refs: ['gardner-2012', 'gollwitzer-2006'],
        },
      },
      {
        topic: { en: 'Tracking' },
        tradition: {
          text: { en: 'Modern teachers suggest a simple diary of habits and how you feel.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'Across 138 randomised trials, monitoring progress helped people reach their goals, more so when it was written down.' },
          evidence: 'strong',
          refs: ['harkin-2016'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Charaka advises changing habits a quarter at a time, because sudden change, even for the better, can unsettle the body.' },
    { en: 'In one study, new daily habits took 66 days on average to become automatic, and one missed day did not undo them.' },
    { en: 'Stack a new habit onto an old one, plan when and where, and track it: each makes a habit more likely to last.' },
    { en: 'Start with one or two habits from the foundations, and add the next only when the first feels automatic.' },
  ],
  quiz: [
    {
      id: '19.3-q1', kind: 'single', examEligible: true,
      prompt: { en: 'How does Charaka advise changing a habit?' },
      options: [
        { text: { en: 'Gradually, a quarter at a time' }, correct: true, why: { en: 'Right: so the old habit does not return and the new one becomes firm.' } },
        { text: { en: 'All at once, on an auspicious day' }, correct: false, why: { en: 'He warns that sudden change can itself unsettle the body.' } },
        { text: { en: 'Only after a course of purification' }, correct: false, why: { en: 'The way of quarters applies to any change of habit.' } },
        { text: { en: 'By fasting until the old craving goes' }, correct: false, why: { en: 'Fasting is not the method; gradual replacement is.' } },
      ],
    },
    {
      id: '19.3-q2', kind: 'single', examEligible: true,
      prompt: { en: 'In the University College London study, how long did a new daily habit take to become automatic, on average?' },
      options: [
        { text: { en: 'About 66 days' }, correct: true, why: { en: 'Right, with a wide range: from 18 days to an estimated 254.' } },
        { text: { en: 'Exactly 21 days' }, correct: false, why: { en: 'The 21-day figure is popular, but no study supports it.' } },
        { text: { en: 'About 7 days' }, correct: false, why: { en: 'Far longer for most people.' } },
        { text: { en: 'More than three years' }, correct: false, why: { en: 'The average was about two months.' } },
      ],
    },
    {
      id: '19.3-q3', kind: 'true-false',
      prompt: { en: 'Missing one day means you have to start a new habit again from the beginning.' },
      answer: false,
      whyTrue: { en: 'In the study, missing a single day did not undo the progress. Pick it up the next day.' },
      whyFalse: { en: 'Right: missing a single day did not undo the progress. Pick it up the next day.' },
    },
    {
      id: '19.3-q4', kind: 'match',
      prompt: { en: 'Match each tool to an example.' },
      pairs: [
        { left: { en: 'Stacking' }, right: { en: 'After I brush my teeth, I scrape my tongue' }, why: { en: 'The old habit becomes the cue for the new one.' } },
        { left: { en: 'An if-then plan' }, right: { en: 'If it is 12:30, I eat lunch at the table' }, why: { en: 'It names when and where.' } },
        { left: { en: 'Tracking' }, right: { en: 'A tick in the weekly grid each evening' }, why: { en: 'Writing progress down helps most.' } },
        { left: { en: 'A quarter-step' }, right: { en: 'Bedtime 15 minutes earlier this week' }, why: { en: 'Small enough to barely notice.' } },
      ],
    },
    {
      id: '19.3-q5', kind: 'single',
      prompt: { en: 'You keep missing your new ten-minute meditation. What is the best next step?' },
      options: [
        { text: { en: 'Make it smaller, such as two minutes, and tie it to something you already do' }, correct: true, why: { en: 'Right: a habit you keep missing is usually too big, or has no cue.' } },
        { text: { en: 'Make it thirty minutes to make up for the missed days' }, correct: false, why: { en: 'Making up for missed days makes the habit harder, not easier.' } },
        { text: { en: 'Give up: it is not for you' }, correct: false, why: { en: 'Shrink it first; most habits fail because they start too big.' } },
        { text: { en: 'Add three more habits for motivation' }, correct: false, why: { en: 'One or two at a time works better than many.' } },
      ],
    },
  ],
  introduces: [],
};
