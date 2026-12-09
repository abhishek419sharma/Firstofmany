import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '16.4',
  module: 'm16',
  title: { en: 'Pranayama, Breath by Dosha' },
  sa: { deva: 'प्राणायाम', iast: 'prāṇāyāma' },
  minutes: 12,
  tags: ['yoga-tantra', 'research'],
  objectives: [
    { en: 'Practise five breathing techniques safely: alternate-nostril, humming bee, cooling, ocean and skull-shining breath' },
    { en: 'Choose the breathing practices that suit your dosha' },
    { en: 'Say what research shows about slow breathing, and why forceful breathing needs care' },
  ],
  hook: {
    setting: 'india',
    art: 'exam-breath',
    text: { en: 'In Chennai, Divya has her final school exams next week, and her heart races every time she opens a textbook. A video on her phone promises that one minute of fast “fire breathing” will supercharge her focus. Her grandmother, who has done her breathing practice every morning for forty years, says the opposite: slow down. Which advice is right for a racing heart?' },
  },
  core: [
    { type: 'heading', text: { en: 'The breath as a bridge' } },
    {
      type: 'p',
      text: { en: '[[pranayama|Pranayama]], breath control, is the fourth limb of yoga (Lesson 16.1). Yoga sees the breath as the most visible form of [[prana|prana]], and as a bridge between body and mind: the breath changes with your mood, and changing the breath changes your mood. The Hatha Yoga Pradipika, a medieval manual of hatha yoga, describes eight kinds of breath retention, [[kumbhaka|kumbhaka]], and six cleansing practices, [[shatkarma|shatkarma]], one of which is skull-shining breath.[^muktibodhananda-1985]' },
      cite: [{ text: 'hatha-yoga-pradipika', chapter: 2 }],
    },
    {
      type: 'p',
      text: { en: 'In the texts, holding the breath is an advanced practice, learned slowly from a teacher. The practices here leave the holds out. For beginners, and for anyone with high blood pressure or a heart or lung condition, gentle breathing without holds is the safer way.' },
    },
    { type: 'heading', text: { en: 'Five practices' } },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Alternate-nostril breathing, for everyone' }, text: { en: '[[nadi-shodhana|Nadi shodhana]]. Close the right nostril with the thumb and breathe in through the left; close the left with the ring finger, open the right and breathe out. Breathe in through the right, close it, and breathe out through the left. Yoga says it balances the left and right channels, [[ida|ida]] and [[pingala|pingala]] (Lesson 14.2).' } },
        { title: { en: 'Humming bee breath, calming, for Vata and Pitta' }, text: { en: '[[bhramari|Bhramari]]. Breathe in through the nose, then breathe out slowly with a soft, steady hum, like a bee. Close the ears gently with the thumbs if you like. Humming also raises nitric oxide in the nose many times over.[^weitzberg-2002]' } },
        { title: { en: 'Cooling breath, for Pitta' }, text: { en: '[[sheetali|Sheetali]]. Curl the sides of the tongue into a tube, breathe in through it and feel the cool air, then breathe out through the nose. Many people cannot curl the tongue; they breathe in through closed teeth instead, the hissing breath. Leave it out in cold weather or with a cold.' } },
        { title: { en: 'Ocean breath, for Vata and Kapha' }, text: { en: '[[ujjayi|Ujjayi]]. Breathe slowly through the nose while narrowing the back of the throat a little, as if whispering, so that the breath makes a soft sound like distant waves. You should hear it; someone across the room should not.' } },
        { title: { en: 'Skull-shining breath, for Kapha, with care' }, text: { en: '[[kapalabhati|Kapalabhati]]. Short, sharp breaths out through the nose, made by pulling the belly in quickly, each followed by a breath in that happens by itself. Start with 20 at about one a second, then breathe normally for half a minute: two or three rounds at most.' } },
      ],
    },
    {
      type: 'diagram',
      id: 'breath-ratios',
      alt: { en: 'Bars showing the starting counts of each breathing practice in seconds breathing in and out, with skull-shining breath drawn as twenty quick breaths out and then a rest.' },
      longDesc: { en: 'Six rows of bars share a scale of seconds from 0 to 12. Each row has a blue bar for the breath in and a green bar for the breath out. Even breathing: in 4, out 4. Slow breathing: in 4, out 6. Alternate-nostril breathing: in 4, out 4. Humming bee breath: in 4, then a hum of 8. Cooling breath: in 4, out 6. Ocean breath: in 5, out 5. Below the scale, skull-shining breath is drawn differently: a row of twenty short strokes, then a box marked rest, with the words 20 quick breaths out, then rest. A note says these are starting counts, to be lengthened slowly over weeks, never by straining.' },
      caption: { en: 'Starting counts for each practice: no holds, and a longer breath out for the calming ones.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Breath by dosha' } },
    {
      type: 'p',
      text: { en: 'Modern teachers match the practices to the doshas, using the rule that opposites balance. Vata, anxious and scattered when out of balance, settles with slow breathing and a long breath out, alternate-nostril breathing, the humming bee and the ocean breath. Pitta, hot and intense, cools with the cooling breath and calms with alternate-nostril breathing and the humming bee. Kapha, heavy and slow, is lifted by the ocean breath and, if it is safe for you, skull-shining breath. Alternate-nostril breathing suits everyone.' },
    },
    { type: 'heading', text: { en: 'What research shows' } },
    {
      type: 'p',
      text: { en: 'Slow breathing, at about four to ten breaths a minute, is the best-studied part of pranayama. In healthy people it makes the heart rate rise and fall more with each breath, and strengthens the reflex that steadies blood pressure.[^russo-2017][^zaccaro-2018] Across 12 randomised trials with 785 adults, breathwork, mostly slow breathing, lowered stress, anxiety and low mood a little more than the comparisons did.[^fincham-2023] Across 15 trials, breathing exercises lowered blood pressure modestly: systolic pressure by about 7 mm Hg and diastolic by about 3.4 mm Hg.[^garg-2024] And in one small trial, a month of the cooling and hissing breaths lowered systolic pressure in people with high blood pressure more than waiting did.[^shetty-2017]' },
    },
    {
      type: 'p',
      text: { en: 'Forceful breathing is another matter. It can make you dizzy or light-headed, and forceful breathing is among the practices most often named in reports of harm from yoga.[^cramer-2013] It can feel energising, but it will not calm a racing heart. For Divya, her grandmother is right: slow breathing with a long breath out is the place to start.' },
    },
  ],
  interactives: [
    { id: 'breath-pacer', prompt: { en: 'Choose a practice (the ones suggested for your dosha are starred) and a length, sit upright and press Start. Breathe in as the circle grows and out as it shrinks. Skull-shining breath asks a few safety questions first.' } },
  ],
  forYou: {
    vata: { en: 'Slow breathing with a long breath out, alternate-nostril breathing and the humming bee are yours, especially in the evening or when you feel anxious. Keep it gentle and leave out forceful breathing.' },
    pitta: { en: 'The cooling breath is yours on hot days and after a heated moment, and the humming bee and alternate-nostril breathing calm the mind. Leave out the cooling breath in cold weather.' },
    kapha: { en: 'The ocean breath and, if it is safe for you, skull-shining breath are yours, best in the morning on an empty stomach. Answer the safety questions honestly before you start.' },
    tridoshic: { en: 'Alternate-nostril breathing suits you all year. Add the cooling breath in summer and the ocean breath in the cold months.' },
    unassessed: { en: 'Start with even breathing or alternate-nostril breathing, which suit everyone. The dosha assessment (Lesson 4.3) will show the practices suggested for you.' },
  },
  tryToday: {
    text: { en: 'Do three minutes of one starred practice in the Breath Pacer, sitting upright. Before and after, notice how fast your heart is beating and how your mind feels.' },
    minutes: 5,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does slow breathing calm you down?' },
        tradition: {
          text: { en: 'Slow, steady breathing calms the mind and steadies prana.' },
          tags: ['yoga-tantra'],
        },
        research: {
          text: { en: 'In 12 randomised trials with 785 adults, breathwork, mostly slow breathing, lowered stress, anxiety and low mood a little more than the comparisons. The effects were small to medium, with a moderate risk of bias.' },
          evidence: 'moderate',
          refs: ['fincham-2023', 'russo-2017'],
        },
      },
      {
        topic: { en: 'Does pranayama lower blood pressure?' },
        tradition: {
          text: { en: 'Cooling and calming breaths are said to settle a heated, agitated system.' },
          tags: ['yoga-tantra'],
        },
        research: {
          text: { en: 'Across 15 trials, breathing exercises lowered systolic blood pressure by about 7 mm Hg and diastolic by about 3.4 mm Hg. One small trial found the cooling breaths helped people with high blood pressure.' },
          evidence: 'moderate',
          refs: ['garg-2024', 'shetty-2017'],
        },
      },
      {
        topic: { en: 'Is skull-shining breath safe?' },
        tradition: {
          text: { en: 'One of the cleansing practices of the Hatha Yoga Pradipika: energising and clearing.' },
          tags: ['yoga-tantra'],
        },
        research: {
          text: { en: 'Good trials are few. Forceful breathing is among the practices most often named in case reports of harm from yoga, so the cautions matter.' },
          evidence: 'limited',
          refs: ['cramer-2013'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Pranayama, breath control, is the fourth limb of yoga; beginners do best with gentle breathing and no holds.' },
    { en: 'Alternate-nostril breathing suits everyone; the humming bee calms Vata and Pitta; the cooling breath cools Pitta; the ocean breath steadies Vata and Kapha.' },
    { en: 'Skull-shining breath energises Kapha, but not in pregnancy or with high blood pressure, heart disease, epilepsy, a hernia or recent surgery.' },
    { en: 'Slow breathing is well studied: it eases stress a little and lowers blood pressure modestly.' },
    { en: 'Stop and breathe normally if you feel dizzy, light-headed or anxious.' },
  ],
  quiz: [
    {
      id: '16.4-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Divya’s heart races before her exams. Which practice suits her best?' },
      options: [
        { text: { en: 'Slow breathing with a long breath out' }, correct: true, why: { en: 'Right: slow breathing calms the body, and it is the best-studied practice for stress.' } },
        { text: { en: 'Skull-shining breath' }, correct: false, why: { en: 'No: forceful breathing energises and can make you dizzy; it will not calm a racing heart.' } },
        { text: { en: 'Holding the breath for as long as possible' }, correct: false, why: { en: 'No: long holds are an advanced practice, and do not ease anxiety.' } },
        { text: { en: 'Fast breathing through the mouth' }, correct: false, why: { en: 'No: that can make anxiety worse.' } },
      ],
    },
    {
      id: '16.4-q2', kind: 'single', examEligible: true,
      prompt: { en: 'In alternate-nostril breathing, you have just breathed in through the left nostril. What comes next?' },
      options: [
        { text: { en: 'Close the left nostril and breathe out through the right' }, correct: true, why: { en: 'Right: then breathe in through the right, close it and breathe out through the left.' } },
        { text: { en: 'Breathe out through the left' }, correct: false, why: { en: 'No: the breath goes out through the other nostril.' } },
        { text: { en: 'Breathe out through the mouth' }, correct: false, why: { en: 'No: it all happens through the nose.' } },
        { text: { en: 'Hold the breath for a count of twenty' }, correct: false, why: { en: 'No: keep it gentle, with no holds, unless a teacher shows you how.' } },
      ],
    },
    {
      id: '16.4-q3', kind: 'single', examEligible: true,
      prompt: { en: 'Which practice is cooling, and suits Pitta?' },
      options: [
        { text: { en: 'Breathing in over a curled tongue' }, correct: true, why: { en: 'Right: the cooling breath, or the hissing breath through the teeth if your tongue will not curl.' } },
        { text: { en: 'Skull-shining breath' }, correct: false, why: { en: 'No: it is heating and energising.' } },
        { text: { en: 'Ocean breath' }, correct: false, why: { en: 'It steadies and warms; it suits Vata and Kapha.' } },
        { text: { en: 'Humming bee breath' }, correct: false, why: { en: 'It calms the mind, but it is not a cooling breath.' } },
      ],
    },
    {
      id: '16.4-q4', kind: 'true-false', examEligible: true,
      prompt: { en: 'Skull-shining breath is safe for everyone, as long as you do it slowly.' },
      answer: false,
      whyTrue: { en: 'No: it is not for pregnancy, high blood pressure, heart disease, epilepsy, vertigo, a hernia, a stomach ulcer or recent surgery, however you do it.' },
      whyFalse: { en: 'Right: it is not for pregnancy, high blood pressure, heart disease, epilepsy, vertigo, a hernia, a stomach ulcer or recent surgery.' },
    },
    {
      id: '16.4-q5', kind: 'multi',
      prompt: { en: 'What should you do if you feel dizzy or light-headed during a breathing practice? Choose all that apply.' },
      options: [
        { text: { en: 'Stop the practice' }, correct: true, why: { en: 'Yes.' } },
        { text: { en: 'Breathe normally' }, correct: true, why: { en: 'Yes: let the breath find its own pace.' } },
        { text: { en: 'Sit or lie down until it passes' }, correct: true, why: { en: 'Yes: dizziness can make you fall.' } },
        { text: { en: 'Breathe harder to push through it' }, correct: false, why: { en: 'No: that can make it worse.' } },
        { text: { en: 'Hold your breath' }, correct: false, why: { en: 'No: let the breath settle by itself.' } },
      ],
    },
  ],
  safety: ['breath-care'],
  introduces: ['pranayama', 'kumbhaka', 'nadi-shodhana', 'bhramari', 'sheetali', 'ujjayi', 'kapalabhati', 'shatkarma'],
};
