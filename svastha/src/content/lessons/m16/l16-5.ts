import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '16.5',
  module: 'm16',
  title: { en: 'Meditation for Every Mind' },
  sa: { deva: 'ध्यान', iast: 'dhyāna' },
  minutes: 10,
  tags: ['yoga-tantra', 'research'],
  objectives: [
    { en: 'Try five simple meditations: so’ham breath awareness, mantra, candle gazing, body scan and walking' },
    { en: 'Choose a style that suits your mind and your dosha' },
    { en: 'Say what research shows about meditation for stress and anxiety, and when to take care' },
  ],
  hook: {
    setting: 'global',
    art: 'two-cushions',
    text: { en: 'In Seoul, the siblings Min-jun and Seo-yeon have started meditating together every evening with a ten-minute app. By the fifth minute, Min-jun is nodding off, while Seo-yeon is fidgeting, checking the time and planning tomorrow. They are close to deciding that meditation is just not for them. Or are they doing the wrong kind?' },
  },
  core: [
    { type: 'heading', text: { en: 'Many doors to one room' } },
    {
      type: 'p',
      text: { en: '[[dhyana|Dhyana]], meditation, is the seventh limb of yoga: attention resting steadily on one thing (Lesson 16.1). There are many ways in. Some give the mind something to hold, such as the breath, a sound or a flame; others move the attention slowly through the body or through the steps of a walk. Each can lead to the same quiet, alert state, but different minds find different doors easier.' },
    },
    {
      type: 'steps',
      steps: [
        { title: { en: 'So’ham breath awareness' }, text: { en: '[[so-ham|So’ham]] means I am that. Breathe naturally; think so as you breathe in and ham as you breathe out. When the mind wanders, start again with the next breath.' } },
        { title: { en: 'Mantra' }, text: { en: 'Repeat a sacred sound or word, a [[mantra|mantra]], such as OM, aloud, in a whisper or silently. A seed syllable, [[bija|bija]], is a one-syllable mantra (Lesson 15.2).' } },
        { title: { en: 'Candle gazing' }, text: { en: '[[trataka|Trataka]]. Gaze softly at a candle flame at arm’s length, blinking whenever you need to, for about a minute; then close the eyes and watch the after-image fade. One of the six cleansing practices of hatha yoga (Lesson 16.4).' } },
        { title: { en: 'Body scan' }, text: { en: 'Move the attention slowly from the toes to the top of the head, noticing each part without trying to change it. A modern practice from mindfulness courses.' } },
        { title: { en: 'Walking meditation' }, text: { en: 'Walk slowly along a short path of ten to twenty steps, feeling each foot lift, move and touch the ground; then turn and walk back. An old Buddhist practice.' } },
      ],
    },
    {
      type: 'diagram',
      id: 'meditation-styles',
      alt: { en: 'A chart of five meditation styles against the three doshas, marking each as a good fit, fine, or fine with care.' },
      longDesc: { en: 'A table has a row for each of five meditation styles and a column for each dosha: Vata, Pitta and Kapha. A filled circle means a good fit, an open circle means fine, and a warning triangle means take care. So’ham breath awareness: a good fit for Vata and Pitta, fine for Kapha. Mantra: fine for Vata and Pitta, a good fit for Kapha. Candle gazing: fine for Vata, take care for Pitta, a good fit for Kapha. Body scan: a good fit for Vata and Pitta, take care for Kapha. Walking meditation: a good fit for Vata and Kapha, fine for Pitta. A note says these are modern suggestions, not classical rules: any style can suit anyone.' },
      caption: { en: 'Five styles and the doshas they suit best: a modern suggestion, not a rule.' },
    },
    { type: 'heading', text: { en: 'A style for each mind' } },
    {
      type: 'p',
      text: { en: 'Matching meditation to dosha is a modern suggestion, not a classical rule, and any style can suit anyone. Still, the reasoning helps. A Vata mind, quick and scattered, does well with one simple anchor, such as the breath, or with walking, which gives restlessness somewhere to go: that is Seo-yeon. A Pitta mind, sharp and driven, does well with practices that ask nothing to be achieved, such as breath awareness or a body scan, and may find a fixed gaze at a flame too intense. A Kapha mind, steady but prone to drowsiness, does well with something that keeps it awake, such as a mantra said aloud, candle gazing or walking, and with sitting upright rather than lying down: that is Min-jun.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'What research shows' } },
    {
      type: 'p',
      text: { en: 'Meditation has been studied a great deal. A large review of 47 trials with 3,515 people found that mindfulness programmes brought small to moderate improvements in anxiety, depression and pain, about as much as other active treatments such as exercise.[^goyal-2014] The single styles have less behind them. In one small trial, older adults who practised candle gazing for a month did better on tests of memory and attention than those who waited.[^talwadkar-2014] In another, walking meditation lowered depression in older adults with mild to moderate depression, where ordinary walking did not.[^prakhinkit-2014] Both need confirming in larger studies.' },
    },
    { type: 'heading', text: { en: 'Going gently' } },
    {
      type: 'p',
      text: { en: 'Meditation is safe for most people, but not for everyone at every moment. Across 83 studies, about 8% of people who meditated reported an unwanted effect, most often anxiety or low mood.[^farias-2020] Start with five or ten minutes, keep the eyes a little open if closing them feels unsettling, and stop if strong emotions or old memories flood in. If you have had psychosis, severe depression or trauma, talk to your doctor or therapist first, and practise with support.' },
    },
  ],
  interactives: [
    { id: 'meditation-timer', prompt: { en: 'Choose a style (good fits for your dosha are starred), a length and an interval bell, then press Start. The prompts change as you sit, and each finished sitting adds to your streak.' } },
  ],
  forYou: {
    vata: { en: 'So’ham breath awareness, the body scan or walking meditation suits you. Sit somewhere warm and quiet, at the same time each day, and start with five minutes.' },
    pitta: { en: 'So’ham or the body scan suits you: there is nothing to achieve. If you try candle gazing, gaze softly at a flower or a dark dot instead of a flame, and resist treating your streak as a score.' },
    kapha: { en: 'A mantra said aloud, candle gazing or walking meditation keeps you alert. Sit upright, meditate before meals rather than after, and keep the eyes a little open if you feel drowsy.' },
    tridoshic: { en: 'Any of the five can suit you. Let the day decide: walking when you feel restless, so’ham when you feel driven, a mantra aloud when you feel heavy.' },
    unassessed: { en: 'Start with so’ham breath awareness for five minutes; it suits almost everyone. The dosha assessment (Lesson 4.3) will show the styles suggested for you.' },
  },
  tryToday: {
    text: { en: 'Sit for five minutes with the Meditation Timer, using a style starred for you. Afterwards, note in a word or two how your mind felt.' },
    minutes: 5,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does meditation ease stress and anxiety?' },
        tradition: {
          text: { en: 'Meditation steadies the mind and leads to calm and clarity.' },
          tags: ['yoga-tantra'],
        },
        research: {
          text: { en: 'In 47 trials with 3,515 people, mindfulness programmes brought small to moderate improvements in anxiety, depression and pain, but did no better than other active treatments such as exercise.' },
          evidence: 'moderate',
          refs: ['goyal-2014'],
        },
      },
      {
        topic: { en: 'Do candle gazing and walking meditation have benefits of their own?' },
        tradition: {
          text: { en: 'Candle gazing is said to sharpen concentration and benefit the eyes; walking meditation joins attention to movement.' },
          tags: ['yoga-tantra'],
        },
        research: {
          text: { en: 'Single small trials suggest that candle gazing helped memory and attention in older adults, and that walking meditation helped mild to moderate depression. Promising, but not yet confirmed.' },
          evidence: 'limited',
          refs: ['talwadkar-2014', 'prakhinkit-2014'],
        },
      },
      {
        topic: { en: 'Does the right style depend on your dosha?' },
        tradition: {
          text: { en: 'Modern teachers match styles to the doshas: an anchor or walking for Vata, effortless practices for Pitta, alert ones for Kapha.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'No study has tested meditation matched to dosha. The suggestions are sensible starting points, not rules.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Meditation is attention resting steadily on one thing, and there are many ways in.' },
    { en: 'So’ham, mantra, candle gazing, body scan and walking are five simple styles.' },
    { en: 'An anchor or walking suits a scattered Vata mind; practices with nothing to achieve suit Pitta; alert ones suit drowsy Kapha.' },
    { en: 'Meditation brings small to moderate benefits for anxiety, depression and pain.' },
    { en: 'A minority of people have unwanted effects: start short, and stop if you feel distressed.' },
  ],
  quiz: [
    {
      id: '16.5-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Min-jun keeps nodding off during meditation. Which change is most likely to help?' },
      options: [
        { text: { en: 'Sit upright and say a mantra aloud' }, correct: true, why: { en: 'Right: an upright seat and a spoken sound keep a drowsy, Kapha-like mind awake.' } },
        { text: { en: 'Lie down for a body scan' }, correct: false, why: { en: 'Lying down invites sleep.' } },
        { text: { en: 'Meditate straight after dinner' }, correct: false, why: { en: 'A full stomach makes drowsiness worse; meditate before meals.' } },
        { text: { en: 'Close the eyes tightly' }, correct: false, why: { en: 'Keeping the eyes a little open helps you stay alert.' } },
      ],
    },
    {
      id: '16.5-q2', kind: 'single', examEligible: true,
      prompt: { en: 'In so’ham breath awareness, what do you think as you breathe?' },
      options: [
        { text: { en: 'So as you breathe in, ham as you breathe out' }, correct: true, why: { en: 'Right: the two syllables follow the breath.' } },
        { text: { en: 'OM on every breath out' }, correct: false, why: { en: 'That is a mantra practice.' } },
        { text: { en: 'A count of breaths, up to a hundred' }, correct: false, why: { en: 'No counting: just so and ham.' } },
        { text: { en: 'The names of the seven chakras' }, correct: false, why: { en: 'That is closer to the chakra meditation of Lesson 15.5.' } },
      ],
    },
    {
      id: '16.5-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'In candle gazing, the modern advice is to stare at the flame without blinking for as long as you can.' },
      answer: false,
      whyTrue: { en: 'No: gaze softly and blink whenever you need to, for about a minute at a time.' },
      whyFalse: { en: 'Right: gaze softly and blink whenever you need to, for about a minute at a time.' },
    },
    {
      id: '16.5-q4', kind: 'single', examEligible: true,
      prompt: { en: 'Across 83 studies, about how many people who meditated reported an unwanted effect, such as anxiety or low mood?' },
      options: [
        { text: { en: 'About 8 in 100' }, correct: true, why: { en: 'Right: so start short, and stop if you feel distressed.' } },
        { text: { en: 'None' }, correct: false, why: { en: 'Unwanted effects are uncommon, but real.' } },
        { text: { en: 'About half' }, correct: false, why: { en: 'Far fewer: about 8 in 100 overall.' } },
        { text: { en: 'Everyone, at first' }, correct: false, why: { en: 'No: most people have no unwanted effects.' } },
      ],
    },
    {
      id: '16.5-q5', kind: 'multi',
      prompt: { en: 'Which pairings follow this lesson’s modern suggestions? Choose all that apply.' },
      options: [
        { text: { en: 'Walking meditation for a restless Vata mind' }, correct: true, why: { en: 'Yes: moving gives restlessness somewhere to go.' } },
        { text: { en: 'A mantra said aloud for drowsy Kapha' }, correct: true, why: { en: 'Yes: the sound keeps the mind awake.' } },
        { text: { en: 'A body scan for driven Pitta' }, correct: true, why: { en: 'Yes: it asks nothing to be achieved.' } },
        { text: { en: 'A body scan lying down for drowsy Kapha' }, correct: false, why: { en: 'No: lying down invites sleep; Kapha does better sitting up.' } },
        { text: { en: 'A long, unblinking stare at a flame for Pitta' }, correct: false, why: { en: 'No: that can feel intense for Pitta; gaze softly at a flower instead.' } },
      ],
    },
  ],
  safety: ['meditation-care'],
  introduces: ['dhyana', 'mantra', 'so-ham', 'trataka'],
};
