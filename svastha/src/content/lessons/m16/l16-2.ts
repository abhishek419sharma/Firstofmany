import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '16.2',
  module: 'm16',
  title: { en: 'Surya Namaskar' },
  sa: { deva: 'सूर्य नमस्कार', iast: 'sūrya namaskāra' },
  minutes: 11,
  tags: ['yoga-tantra', 'research'],
  objectives: [
    { en: 'Move through the twelve positions of the Sun Salutation with the breath' },
    { en: 'Choose a pace for your dosha: slow for Vata, moderate for Pitta, brisk for Kapha' },
    { en: 'Tell the history of the sequence honestly, and know when to change or skip it' },
  ],
  hook: {
    setting: 'india',
    art: 'sunrise-terrace',
    text: { en: 'In Pune, Aarav’s grandfather has saluted the sun on the terrace every morning for fifty years, a few rounds before his tea. Aarav, who is eleven, wants to join in, and asks how old the practice is. “Thousands of years,” says his grandfather. Aarav’s yoga teacher at school says it is about a hundred. Who is right?' },
  },
  core: [
    { type: 'heading', text: { en: 'Twelve positions, one breath each' } },
    {
      type: 'p',
      text: { en: '[[surya-namaskar|Surya Namaskar]], the Sun Salutation, links twelve positions into one flowing sequence, each taken on a breath in or a breath out. The rule most teachers give is simple: breathe in as you open or lift, and breathe out as you fold. Several versions are taught; this is a widely used twelve-position form.' },
    },
    {
      type: 'steps',
      steps: [
        { title: { en: '1 Prayer Pose' }, text: { en: 'Stand tall with the feet together and the palms together in front of the chest. Breathe out.' } },
        { title: { en: '2 Raised Arms' }, text: { en: 'Breathe in as you raise the arms overhead and arch back a little.' } },
        { title: { en: '3 Hand to Foot' }, text: { en: 'Breathe out as you fold forward from the hips, hands beside the feet. Bend the knees as much as you need.' } },
        { title: { en: '4 Equestrian Pose' }, text: { en: 'Breathe in as you step one foot back, lower that knee to the floor and look forward.' } },
        { title: { en: '5 Inverted V' }, text: { en: 'Breathe out as you step the other foot back and lift the hips.' } },
        { title: { en: '6 Eight-Point Salute' }, text: { en: 'Keeping the breath out, lower the knees, chest and chin to the floor with the hips raised, so that eight points touch: feet, knees, hands, chest and chin.' } },
        { title: { en: '7 Cobra' }, text: { en: 'Breathe in as you slide forward and lift the chest, elbows bent and hips down.' } },
        { title: { en: '8 to 12 Back the way you came' }, text: { en: 'Breathe out into the inverted V; in as you step the same foot forward into the lunge; out as you fold; in as you rise with the arms raised; and out as you bring the palms back to the chest.' } },
      ],
    },
    {
      type: 'diagram',
      id: 'surya-cycle',
      alt: { en: 'The twelve positions of the Sun Salutation drawn as a ring of small figures, numbered 1 to 12 clockwise from the top, each marked with its breath: in, out or pause.' },
      longDesc: { en: 'Twelve small line figures stand in a ring, joined by arrows that run clockwise, with the number of each position just inside the ring and its breath written beside it. At the top, 1, Prayer Pose, breath out. Then 2, Raised Arms, in; 3, Hand to Foot, out; 4, the lunge with one leg back, in; 5, the inverted V, out; 6, the Eight-Point Salute, a pause with the breath out; 7, at the bottom, the Cobra, in; 8, the inverted V again, out; 9, the lunge with the same leg forward, in; 10, Hand to Foot, out; 11, Raised Arms, in; and 12, Prayer Pose, out, back beside the start. In the middle of the ring are the words: one half-round, then again, the other leg leading. A note below says to breathe in as you open or lift, and out as you fold.' },
      caption: { en: 'One half-round of twelve positions; the second half-round repeats it with the other leg leading.' },
    },
    { type: 'heading', text: { en: 'Pace by dosha' } },
    {
      type: 'p',
      text: { en: 'The same sequence can settle or energise, depending on the pace. For Vata, go slowly, with one long, smooth breath for each position, about six seconds, and rest between rounds. For Pitta, keep an easy rhythm of about four seconds a position, at three quarters of your effort, and stop before you get hot. For Kapha, move briskly, about two and a half seconds a position, to build warmth, and slow down if you run out of breath. A full round is two half-rounds: the right leg leads in the first and the left in the second.' },
    },
    {
      type: 'list',
      items: [
        { en: '**Easier ways in.** Bend the knees in the folds as much as you need, and keep the back knee down in each lunge.' },
        { en: 'Keep the Cobra low, with the elbows bent, or simply keep breathing in place of the Eight-Point Salute.' },
        { en: 'Start with two to four rounds, slowly, and build up over weeks.' },
      ],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'An honest history' } },
    {
      type: 'p',
      text: { en: 'Honouring the sun is ancient in India: the oldest Vedic hymns praise the sun, and bowing to the rising sun is a long-standing custom. In Maharashtra, the seventeenth-century saint Samarth Ramdas is remembered for encouraging sun salutations, though no record says which movements were used. But the twelve-position sequence practised today has no known source earlier than the twentieth century.[^singleton-2010]' },
    },
    {
      type: 'p',
      text: { en: 'It was spread in the 1920s and 1930s by Bhawanrao Pant Pratinidhi, the Raja of Aundh, a small princely state in what is now Maharashtra, who taught it in his schools as daily exercise for health. He called it an old Marathi custom, not yoga, and his book about it appeared in English in 1938 as The Ten-Point Way to Health.[^pant-pratinidhi-1938] Only later did yoga teachers take it into their classes, where it has become one of the best-known sequences of all. So Aarav’s grandfather and his teacher are both partly right: the bowing is ancient, the sequence modern.' },
    },
    { type: 'heading', text: { en: 'What research shows' } },
    {
      type: 'p',
      text: { en: 'As exercise, the Sun Salutation is more demanding than it looks. In a small study of six experienced young adults, four rounds raised the heart rate to about 80% of its age-predicted maximum on average, enough to train the heart and lungs, and a 30-minute session was estimated to use about 230 kcal for a person weighing 60 kg.[^mody-2011] That makes it moderate to vigorous exercise: one more reason to start gently, and to check with a doctor first if you have a heart condition.' },
    },
  ],
  interactives: [
    { id: 'surya-namaskar', prompt: { en: 'Choose a pace and press Start to follow the figure, or switch to Step by step and move through the twelve positions at your own speed.' } },
  ],
  forYou: {
    vata: { en: 'Practise slowly, one long breath for each position, and stop after two to four rounds. Rest for a minute before you go on, and practise somewhere warm.' },
    pitta: { en: 'Keep an easy rhythm at three quarters of your effort, in the cool of the morning. If you catch yourself counting rounds or racing, slow down.' },
    kapha: { en: 'Move briskly and build up over a few weeks to six to twelve rounds, ideally first thing in the morning. It is one of the best ways for Kapha to start the day.' },
    tridoshic: { en: 'A moderate pace and four to six rounds suit most days. Slow down in cold, windy weather or when you feel scattered; speed up when you feel heavy.' },
    unassessed: { en: 'Start with two to four rounds at a moderate pace. The dosha assessment (Lesson 4.3) will show the pace that suits you.' },
  },
  tryToday: {
    text: { en: 'Do two full rounds of the Sun Salutation at your dosha’s pace, each leg leading once in each round. Then stand still for a few breaths and notice your heartbeat and breath.' },
    minutes: 5,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Is the Sun Salutation ancient?' },
        tradition: {
          text: { en: 'It is often taught as thousands of years old, part of the worship of the sun.' },
          tags: ['yoga-tantra'],
        },
        research: {
          text: { en: 'Sun worship is ancient, but no record of the twelve-position sequence is known before the twentieth century, when the Raja of Aundh spread it as exercise.' },
          evidence: 'moderate',
          refs: ['singleton-2010', 'pant-pratinidhi-1938'],
        },
      },
      {
        topic: { en: 'Is it real exercise?' },
        tradition: {
          text: { en: 'It is said to warm the body, build strength and steady the breath.' },
          tags: ['yoga-tantra'],
        },
        research: {
          text: { en: 'In six experienced young adults, four rounds raised the heart rate to about 80% of the age-predicted maximum, enough to train the heart and lungs. A very small study.' },
          evidence: 'limited',
          refs: ['mody-2011'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'The Sun Salutation is twelve positions, each on a breath: in as you open or lift, out as you fold.' },
    { en: 'A full round is two half-rounds, each leg leading once.' },
    { en: 'Slow for Vata, moderate for Pitta, brisk for Kapha.' },
    { en: 'Bowing to the sun is ancient; the sequence itself was spread in the 1920s and 1930s as exercise.' },
    { en: 'Change it or skip it with a back injury, high blood pressure, heart disease or pregnancy.' },
  ],
  quiz: [
    {
      id: '16.2-q1', kind: 'order',
      prompt: { en: 'Put these positions in the order they come in the first half of the sequence.' },
      items: [
        { text: { en: 'Prayer Pose' }, why: { en: 'Position 1: palms together, breathing out.' } },
        { text: { en: 'Raised Arms' }, why: { en: 'Position 2: breathe in as you reach up.' } },
        { text: { en: 'Hand to Foot' }, why: { en: 'Position 3: breathe out as you fold.' } },
        { text: { en: 'Equestrian Pose' }, why: { en: 'Position 4: breathe in as you step one foot back.' } },
        { text: { en: 'Cobra' }, why: { en: 'Position 7: breathe in as you lift the chest.' } },
      ],
    },
    {
      id: '16.2-q2', kind: 'single', examEligible: true,
      prompt: { en: 'What is the usual rule for the breath?' },
      options: [
        { text: { en: 'In as you open or lift, out as you fold' }, correct: true, why: { en: 'Right: lifting the chest makes room for the breath; folding presses it out.' } },
        { text: { en: 'Out as you open or lift, in as you fold' }, correct: false, why: { en: 'The other way round: folding squeezes the belly, so the breath goes out.' } },
        { text: { en: 'Hold the breath in every position' }, correct: false, why: { en: 'No: the breath keeps moving; only position 6 pauses, with the breath out.' } },
        { text: { en: 'Breathe fast through the mouth' }, correct: false, why: { en: 'No: breathe through the nose, at your own pace.' } },
      ],
    },
    {
      id: '16.2-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'The twelve-position Sun Salutation is described in the ancient Vedas.' },
      answer: false,
      whyTrue: { en: 'No: the Vedas praise the sun, but the twelve-position sequence has no known record before the twentieth century.' },
      whyFalse: { en: 'Right: the Vedas praise the sun, but the sequence itself was spread in the 1920s and 1930s.' },
    },
    {
      id: '16.2-q4', kind: 'single', examEligible: true,
      prompt: { en: 'Which pace suits Kapha?' },
      options: [
        { text: { en: 'Brisk, about two and a half seconds a position' }, correct: true, why: { en: 'Right: a quicker pace warms and lightens heavy, slow Kapha.' } },
        { text: { en: 'Slow, about six seconds a position' }, correct: false, why: { en: 'That pace suits Vata.' } },
        { text: { en: 'As slowly as possible, with long rests' }, correct: false, why: { en: 'Long rests suit Vata; Kapha needs warming up.' } },
        { text: { en: 'As fast as possible, until exhausted' }, correct: false, why: { en: 'No: brisk, not frantic. Slow down if you get out of breath.' } },
      ],
    },
    {
      id: '16.2-q5', kind: 'multi',
      prompt: { en: 'Who should ask a doctor or a qualified teacher before practising the Sun Salutation? Choose all that apply.' },
      options: [
        { text: { en: 'Someone with a back injury' }, correct: true, why: { en: 'Yes: they may need to leave out the folds and the Cobra, or skip it.' } },
        { text: { en: 'Someone with high blood pressure' }, correct: true, why: { en: 'Yes: go slowly and keep the head above the heart, once a doctor agrees.' } },
        { text: { en: 'Someone who is pregnant' }, correct: true, why: { en: 'Yes: only with a qualified prenatal teacher.' } },
        { text: { en: 'A healthy beginner' }, correct: false, why: { en: 'No need: start gently, with a few slow rounds.' } },
        { text: { en: 'Someone who feels a little stiff in the morning' }, correct: false, why: { en: 'No: bend the knees in the folds and go slowly; it may well help.' } },
      ],
    },
  ],
  safety: ['surya-care'],
  introduces: ['surya-namaskar'],
};
