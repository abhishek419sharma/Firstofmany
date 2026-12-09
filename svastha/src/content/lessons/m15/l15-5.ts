import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '15.5',
  module: 'm15',
  title: { en: 'A Gentle Chakra Meditation' },
  sa: { deva: 'बीज', iast: 'bīja' },
  minutes: 10,
  tags: ['yoga-tantra', 'research'],
  objectives: [
    { en: 'Follow a gentle seven-to-ten-minute meditation from the base of the spine to the crown, with the seed sounds' },
    { en: 'Practise it safely: posture, pace, and when to stop' },
    { en: 'Say what meditation research shows, and what it does not' },
  ],
  hook: {
    setting: 'global',
    art: 'quiet-corner',
    text: { en: 'In Manila, Joy finishes a twelve-hour night shift on a hospital ward. Before she sleeps, she wants ten quiet minutes to let the day go. A colleague suggests a chakra meditation that moves attention from the base of the spine to the crown. Joy is curious but cautious: she wants nothing intense, just something calm. Is there a gentle way to do it?' },
  },
  core: [
    { type: 'heading', text: { en: 'A short walk up the spine' } },
    {
      type: 'p',
      text: { en: 'This meditation borrows the traditional order of the centres and their seed syllables, but keeps everything gentle: no forceful breathing, no breath holds and no effort to raise anything. You simply rest your attention at each centre in turn, from the base of the spine to the crown, for a few easy breaths, with its sound said softly or silently. It is a modern practice built on the old map, not a tantric initiation.' },
    },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Settle' }, text: { en: 'Sit upright but relaxed, on a chair or a cushion, with your eyes closed or lowered. Let the breath slow down by itself for about a minute.' } },
        { title: { en: 'Base, belly, navel' }, text: { en: 'Rest your attention at the base of the spine (LAM), then the low belly (VAM), then the navel (RAM), for a few breaths each.' } },
        { title: { en: 'Heart, throat, brow' }, text: { en: 'Move on to the centre of the chest (YAM), the throat (HAM) and the point between the eyebrows (OM).' } },
        { title: { en: 'Crown' }, text: { en: 'Let your attention open to the crown of the head, with no sound, and rest in the quiet.' } },
        { title: { en: 'Rest and return' }, text: { en: 'Feel the whole body breathing, then your feet and hands. Take a fuller breath and open your eyes slowly.' } },
      ],
    },
    {
      type: 'diagram',
      id: 'attention-path',
      alt: { en: 'A seated figure with a dotted path rising from the base of the spine to the crown, stopping at each of the seven centres with its seed sound.' },
      longDesc: { en: 'A cross-legged figure sits facing you. A dotted line rises up the middle of the body, with a stop at each centre: the base of the spine with LAM, the low belly with VAM, the navel with RAM, the heart with YAM, the throat with HAM, between the eyebrows with OM, and the crown with silence. Labels give the four stages: settle, with a minute of easy breathing; rise, resting at each centre with its sound; rest, with the whole body breathing; and return, with feet, hands and eyes open. A note says to spend about a minute at each centre in a ten-minute sitting.' },
      caption: { en: 'The path of breath and attention, from base to crown.' },
    },
    { type: 'heading', text: { en: 'How to say the sounds' } },
    {
      type: 'p',
      text: { en: 'Each seed syllable rhymes with hum: LAM, VAM, RAM, YAM and HAM, each ending in a soft, humming M. OM is a long O closing into M. You can say them aloud on a breath out, whisper them, or simply think them. If the sounds feel strange to you, leave them out: you can still follow the order with your attention alone.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Practising safely' } },
    {
      type: 'list',
      items: [
        { en: 'Keep it gentle: easy breathing through the nose, never forced, and no breath holds.' },
        { en: 'Sit so you can stay alert and comfortable; a chair is fine.' },
        { en: 'Rest your attention lightly at each point. If you notice strain, such as frowning at the brow, soften and move on.' },
        { en: 'Stop whenever you like. If you feel anxious, dizzy or unwell, open your eyes, feel your feet on the floor and breathe normally.' },
      ],
    },
    { type: 'heading', text: { en: 'What research shows' } },
    {
      type: 'p',
      text: { en: 'Meditation in general has been studied a great deal. A large review of 47 trials with 3,515 people found that mindfulness meditation programmes brought small to moderate improvements in anxiety, depression and pain, but did no better than other active treatments, such as exercise.[^goyal-2014] Chakra meditation itself has hardly been tested: the few studies are small and often mix it with yoga. So any calm you notice is best read as the effect of slow breathing and focused attention, not as proof of the chakras.' },
    },
    {
      type: 'p',
      text: { en: 'Meditation is safe for most people, but not for everyone at every moment: in research studies, a small share of people report unwanted effects such as anxiety (Lesson 15.4).[^farias-2020]' },
    },
  ],
  interactives: [
    { id: 'chakra-meditation', prompt: { en: 'Choose a length from seven to ten minutes, sit comfortably and press Start. The timer moves you from one centre to the next; you can pause, skip or stop at any time.' } },
  ],
  forYou: {
    vata: { en: 'Vata minds wander. Choose the seven-minute sitting, keep your eyes a little open if closing them makes you restless, and give the first, earthy centres your fullest attention.' },
    pitta: { en: 'Pitta may turn meditation into a performance. There is nothing to achieve here: if you notice effort, especially at the brow, soften and simply follow the breath.' },
    kapha: { en: 'Kapha can drift towards sleep. Sit upright on a chair, meditate before a meal rather than after, and say the sounds aloud to stay alert.' },
    tridoshic: { en: 'Start with seven minutes and add a minute each week if it suits you. Morning or early evening both work well.' },
    unassessed: { en: 'Start with seven minutes and add a minute each week if it suits you. Morning or early evening both work well.' },
  },
  tryToday: {
    text: { en: 'Do the guided meditation once today, at whatever length suits you. Afterwards, note in a word or two how you feel.' },
    minutes: 10,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does meditation ease stress and anxiety?' },
        tradition: {
          text: { en: 'Meditation is said to calm the mind and steady the senses.' },
          tags: ['yoga-tantra'],
        },
        research: {
          text: { en: 'In 47 trials with 3,515 people, mindfulness programmes brought small to moderate improvements in anxiety, depression and pain, but did no better than other active treatments, such as exercise.[^goyal-2014]' },
          evidence: 'moderate',
          refs: ['goyal-2014'],
        },
      },
      {
        topic: { en: 'Does chakra meditation balance the chakras?' },
        tradition: {
          text: { en: 'Modern teachers say that attending to each chakra in turn opens, clears or balances it.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'There is no way to measure a chakra, and chakra meditation itself has been tested only in a few small studies, often mixed with yoga. Any calm you feel is best read as the effect of slow breathing and focused attention.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'The meditation rests attention at each centre in turn, base to crown, with its seed sound, then rests and returns.' },
    { en: 'Keep it gentle: easy breathing, no breath holds, and stop if you feel unwell.' },
    { en: 'Meditation in general brings small to moderate benefits for anxiety, depression and pain; chakra meditation itself is barely studied.' },
    { en: 'A small share of people have unwanted effects from meditation, so go gently and look for support if you need it.' },
  ],
  quiz: [
    {
      id: '15.5-q1', kind: 'order',
      prompt: { en: 'Put the steps of the meditation in order.' },
      items: [
        { text: { en: 'Settle with a minute of easy breathing' }, why: { en: 'Let the breath slow down first.' } },
        { text: { en: 'Rest at the base of the spine with LAM' }, why: { en: 'The first centre, of earth.' } },
        { text: { en: 'Rest at the heart with YAM' }, why: { en: 'The fourth centre, of air.' } },
        { text: { en: 'Rest at the crown in silence' }, why: { en: 'The seventh: no sound.' } },
        { text: { en: 'Feel your feet and hands, and open your eyes' }, why: { en: 'Return slowly before you get up.' } },
      ],
    },
    {
      id: '15.5-q2', kind: 'single', examEligible: true,
      prompt: { en: 'Which seed syllable goes with the point between the eyebrows?' },
      options: [
        { text: { en: 'OM' }, correct: true, why: { en: 'Right: the seed syllable of Ajna.' } },
        { text: { en: 'HAM' }, correct: false, why: { en: 'HAM belongs to the throat.' } },
        { text: { en: 'LAM' }, correct: false, why: { en: 'LAM belongs to the base of the spine.' } },
        { text: { en: 'None: it is silent' }, correct: false, why: { en: 'Silence is for the crown.' } },
      ],
    },
    {
      id: '15.5-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'In this gentle meditation, you hold your breath at each centre to build up energy.' },
      answer: false,
      whyTrue: { en: 'No: there are no breath holds. Easy, natural breathing keeps the practice gentle and safe.' },
      whyFalse: { en: 'Right: no breath holds. Easy, natural breathing keeps the practice gentle and safe.' },
    },
    {
      id: '15.5-q4', kind: 'single', examEligible: true,
      prompt: { en: 'What did a large review of 47 meditation trials find?' },
      options: [
        { text: { en: 'Small to moderate improvements in anxiety, depression and pain' }, correct: true, why: { en: 'Right, though meditation did no better than other active treatments, such as exercise.' } },
        { text: { en: 'That meditation balances the chakras' }, correct: false, why: { en: 'No study has measured the chakras; the review measured symptoms.' } },
        { text: { en: 'No effect at all' }, correct: false, why: { en: 'There were real, if modest, improvements.' } },
        { text: { en: 'That meditation works better than every other treatment' }, correct: false, why: { en: 'It did no better than other active treatments, such as exercise.' } },
      ],
    },
    {
      id: '15.5-q5', kind: 'multi',
      prompt: { en: 'What should you do if you feel anxious or unwell during the meditation? Choose all that apply.' },
      options: [
        { text: { en: 'Open your eyes' }, correct: true, why: { en: 'Yes: come back to the room around you.' } },
        { text: { en: 'Feel your feet on the floor' }, correct: true, why: { en: 'Yes: it brings your attention back to the body and the ground.' } },
        { text: { en: 'Breathe normally' }, correct: true, why: { en: 'Yes: let the breath find its own pace.' } },
        { text: { en: 'Push on to finish the session' }, correct: false, why: { en: 'No: you can stop at any time.' } },
        { text: { en: 'Breathe faster and harder' }, correct: false, why: { en: 'No: forceful breathing can make it worse.' } },
      ],
    },
  ],
  safety: ['meditation-care'],
  introduces: [],
};
