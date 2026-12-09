import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '13.1',
  module: 'm13',
  title: { en: 'The Mind and Its Three Qualities' },
  minutes: 10,
  tags: ['classical'],
  objectives: [
    { en: 'Name the mind’s three qualities, sattva, rajas and tamas, and say how each shows in thought, speech and action' },
    { en: 'Explain why rajas and tamas are called the doshas of the mind, and why sattva is not' },
    { en: 'See the three as a mix that shifts through the day, not as fixed labels for people' },
  ],
  hook: {
    setting: 'global',
    art: 'three-minds',
    text: { en: 'At six in the morning, before the house wakes, Adaeze, a nurse in Lagos, drinks her tea by the window, clear-headed and unhurried. By ten she is on the ward, answering three call bells at once, snapping at a colleague and forgetting her own breakfast. At eleven at night, after a double shift, she lies on the sofa scrolling her phone, too tired to get up and too wired to sleep. Same person, same day, three different minds.' },
  },
  core: [
    { type: 'heading', text: { en: 'The mind in Ayurveda' } },
    {
      type: 'p',
      text: { en: 'Charaka counts four parts to a life: the body, the senses, the mind and the self (Lesson 1.1). The mind, [[manas|manas]], which Charaka also calls [[sattva|sattva]], sits between the senses and the self. Its work, he says, is to steer the senses, to hold itself in check, and to reason and weigh things up.' },
      cite: [{ text: 'charaka', sthana: 'sharira', chapter: 1 }],
    },
    {
      type: 'p',
      text: { en: 'Charaka also says that body and mind are both seats of illness and both seats of happiness. Each can unsettle the other, so caring for one is part of caring for the other.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 1 }],
    },
    { type: 'heading', text: { en: 'Three qualities' } },
    {
      type: 'p',
      text: { en: 'Ayurveda takes from {sa|Sāṃkhya}, one of India’s classical philosophies, the idea that all of nature is woven from three [[guna|guṇas]], or qualities: [[sattva|sattva]], [[rajas|rajas]] and [[tamas|tamas]]. Together they are the [[triguna|triguṇa]]. In the mind, sattva is clarity, balance and light; rajas is movement, desire and drive; tamas is heaviness, inertia and dullness.' },
    },
    { type: 'term', term: 'triguna' },
    { type: 'term', term: 'rajas' },
    { type: 'term', term: 'tamas' },
    {
      type: 'p',
      text: { en: 'The Bhagavad Gita gives a whole chapter to the three. Sattva, it says, binds a person through attachment to happiness and knowledge; rajas through craving and attachment to action; tamas through carelessness, laziness and sleep.' },
      cite: [{ text: 'bhagavad-gita', chapter: 14 }],
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Two kinds of guna' },
      text: { en: 'Module 2 used the same word, [[guna|guṇa]], for the twenty physical qualities, such as heavy and light, or hot and cold. Context tells you which is meant: in this module it is the three great qualities of nature and of the mind.' },
    },
    {
      type: 'diagram',
      id: 'guna-triangle',
      alt: { en: 'A triangle with sattva at the top, rajas at the lower left and tamas at the lower right, each corner labelled with its qualities, and a dot inside showing a mix of all three.' },
      longDesc: { en: 'A triangle stands on its base. At the top corner is {sa|sattva}, clarity, with the words clear, balanced and light. At the lower left is {sa|rajas}, activity, with the words moving, wanting and driven. At the lower right is {sa|tamas}, inertia, with the words heavy, dull and still. A dot sits inside the triangle, closer to the top than to the base, with the note that every mind holds all three qualities and the mix shifts. The base between rajas and tamas is marked “the doshas of the mind”.' },
      caption: { en: 'Every mind holds all three; the mix shifts from hour to hour.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The doshas of the mind' } },
    {
      type: 'p',
      text: { en: 'Charaka draws a neat parallel. The body has three doshas, Vata, Pitta and Kapha; the mind has two, rajas and tamas. Sattva is not a dosha at all: it is the mind’s own clear state, the one that rajas stirs up and tamas clouds over.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 1 }],
    },
    {
      type: 'p',
      text: { en: 'Like the body’s doshas, rajas and tamas have their uses. Modern teachers point out that rajas gets you out of bed and through a busy day, and tamas lets you stop, rest and fall asleep. Trouble starts when one of them takes over and crowds out sattva.' },
    },
    {
      type: 'table',
      caption: { en: 'How each quality shows' },
      columns: [{ en: 'Shows in' }, { en: 'Sattva' }, { en: 'Rajas' }, { en: 'Tamas' }],
      rows: [
        [{ en: '**Thought**' }, { en: 'clear, steady, open' }, { en: 'racing, restless, always wanting more' }, { en: 'foggy, slow, stuck' }],
        [{ en: '**Speech**' }, { en: 'calm, truthful, kind' }, { en: 'quick, forceful, ready to argue' }, { en: 'little, flat or careless' }],
        [{ en: '**Action**' }, { en: 'balanced, done for its own sake' }, { en: 'hurried, driven by results' }, { en: 'put off, avoided, heavy' }],
        [{ en: '**Feeling**' }, { en: 'content, light, grateful' }, { en: 'eager, irritable, anxious' }, { en: 'low, uninterested, sleepy' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'The table is modern teachers’ shorthand, drawing on the Gita and the yoga tradition. Use it as a mirror for moods, not as a set of labels for people.' },
    },
    { type: 'heading', text: { en: 'A mix that moves' } },
    {
      type: 'p',
      text: { en: 'Nobody is purely one quality. All three are present in every mind, and the balance shifts through a day, as Adaeze’s did, and through a life. The aim is not to banish rajas and tamas, which would be impossible, but to let sattva lead: clarity steering, with drive and rest each in their place.' },
    },
    {
      type: 'p',
      text: { en: 'Yoga teachers often add a practical rule: the way out of tamas usually passes through rajas. When you feel heavy and stuck, a brisk walk, a splash of cold water or one small task finished tends to help more than more rest. When rajas runs hot, slow down towards sattva: breathe, step outside, do one thing at a time.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Moods, not diagnoses' },
      text: { en: 'Rajas and tamas describe passing states of mind. They are not names for anxiety, depression or any other illness, and someone with depression is not “tamasic”. If low mood, worry or loss of interest lasts for weeks, talk to a doctor.' },
    },
  ],
  interactives: [
    { id: 'guna-dial', prompt: { en: 'Turn the dial through eight everyday scenes, from a calm morning to a deadline rush to a Sunday on the sofa, and see how each quality shows in thought, speech and action.' } },
  ],
  forYou: {
    vata: { en: 'A Vata mind tips most easily into rajas: racing thoughts, worry, too many plans at once. Regular meals, warmth and a fixed bedtime are your quickest way back to sattva.' },
    pitta: { en: 'A Pitta mind tips into rajas as drive turns to impatience and irritation. Build margins into your day, cool down before you reply, and let some things be good enough.' },
    kapha: { en: 'A Kapha mind tips most easily into tamas: heaviness, putting things off, one more hour on the sofa. Move first thing in the morning, and take the rajas route out: one small task, done now.' },
    dual: {
      VP: { en: 'Both your doshas lean towards rajas, Vata as worry and Pitta as impatience. Slowing down, with regular meals and real breaks, does double duty for you.' },
      PK: { en: 'Pitta pulls you towards rajas and Kapha towards tamas, often in turn: a hard push, then a slump. Aim for a steady middle pace rather than sprints and crashes.' },
      VK: { en: 'Vata can leave you scattered and Kapha can leave you stuck. Warm, regular routines steady the first, and morning movement lifts the second.' },
    },
    tridoshic: { en: 'Any of the three patterns can show in you, depending on the day and the season. Notice which quality is leading, and use the matching remedy: slow down for rajas, get moving for tamas.' },
    unassessed: { en: 'Notice which way your mind tips under pressure: towards racing and worry (rajas) or towards heaviness and putting things off (tamas). The assessment in Module 4 shows how your doshas fit in.' },
  },
  tryToday: {
    text: { en: 'Three times today, in the morning, the afternoon and the evening, stop for ten seconds and ask: which quality is leading right now, sattva, rajas or tamas? Write one word for each. Tomorrow, see whether a pattern shows.' },
    minutes: 2,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Do body and mind affect each other?' },
        tradition: {
          text: { en: 'Body and mind are both seats of illness and of happiness, and each can unsettle the other.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 1 }],
        },
        research: {
          text: { en: 'Modern research agrees on one link at least: across about 300 studies, long-lasting stress dampened the immune system’s responses, while brief stress could sharpen some of them.' },
          evidence: 'moderate',
          refs: ['segerstrom-miller-2004'],
        },
      },
      {
        topic: { en: 'Are sattva, rajas and tamas real things in the mind?' },
        tradition: {
          text: { en: 'The mind has three qualities, and rajas and tamas are its doshas.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 1 }],
        },
        research: {
          text: { en: 'The three qualities are a philosophical way of describing the mind, not something a scan or a blood test can show. Researchers have built questionnaires that score them (Lesson 13.2), but these rest on what people say about themselves.' },
          evidence: 'limited',
          refs: ['deshpande-2008'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'The mind (manas) has three qualities: sattva, clarity; rajas, activity; tamas, inertia.' },
    { en: 'Rajas and tamas are the doshas of the mind (Charaka Samhita, Sutrasthana ch. 1); sattva is the mind’s own clear state.' },
    { en: 'Rajas and tamas have their uses, drive and rest; trouble starts when one crowds out sattva.' },
    { en: 'The mix shifts through the day. To leave tamas, get moving; to calm rajas, slow down.' },
  ],
  quiz: [
    {
      id: '13.1-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Which two qualities does Charaka call the doshas of the mind?' },
      options: [
        { text: { en: 'Rajas and tamas' }, correct: true, why: { en: 'Right. Like the body’s doshas, they disturb the mind when they take over.' } },
        { text: { en: 'Sattva and rajas' }, correct: false, why: { en: 'Sattva is not a dosha: it is the mind’s own clear state.' } },
        { text: { en: 'Sattva and tamas' }, correct: false, why: { en: 'Tamas is one, but sattva is the clear state that the two doshas disturb.' } },
        { text: { en: 'Vata and Pitta' }, correct: false, why: { en: 'Those are doshas of the body. The mind has its own two.' } },
      ],
    },
    {
      id: '13.1-q2', kind: 'match',
      prompt: { en: 'Match each quality to the way it shows in thought.' },
      pairs: [
        { left: { en: 'Sattva' }, right: { en: 'Clear and steady' }, why: { en: 'Clarity is sattva’s mark.' } },
        { left: { en: 'Rajas' }, right: { en: 'Racing and restless' }, why: { en: 'Rajas is movement and wanting.' } },
        { left: { en: 'Tamas' }, right: { en: 'Foggy and stuck' }, why: { en: 'Tamas is heaviness and inertia.' } },
      ],
    },
    {
      id: '13.1-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'A healthy mind has no rajas or tamas at all.' },
      answer: false,
      whyTrue: { en: 'Not quite: every mind holds all three. Rajas brings drive and tamas brings rest; the aim is for sattva to lead, not for the others to vanish.' },
      whyFalse: { en: 'Right. Every mind holds all three. Rajas brings drive and tamas brings rest; the aim is for sattva to lead.' },
    },
    {
      id: '13.1-q4', kind: 'single',
      prompt: { en: 'You have spent all Sunday on the sofa and feel heavy and stuck. Which step do yoga teachers usually suggest first?' },
      options: [
        { text: { en: 'Get moving: a brisk walk or one small task' }, correct: true, why: { en: 'Right. The way out of tamas usually passes through a little rajas.' } },
        { text: { en: 'Another long nap' }, correct: false, why: { en: 'More rest tends to deepen tamas, not lift it.' } },
        { text: { en: 'A heavy meal for energy' }, correct: false, why: { en: 'Heavy food adds to the heaviness you already feel.' } },
        { text: { en: 'Wait until the mood passes by itself' }, correct: false, why: { en: 'It may, but a small action usually lifts tamas sooner.' } },
      ],
    },
    {
      id: '13.1-q5', kind: 'multi',
      prompt: { en: 'Which of these are signs of rajas leading? Choose all that apply.' },
      options: [
        { text: { en: 'Racing thoughts that jump from one thing to the next' }, correct: true, why: { en: 'Yes: restless movement of the mind is rajas.' } },
        { text: { en: 'Snapping at people when things are slow' }, correct: true, why: { en: 'Yes: impatience and irritation are rajas running hot.' } },
        { text: { en: 'Working through lunch to get more done' }, correct: true, why: { en: 'Yes: hurried action, driven by results, is rajas.' } },
        { text: { en: 'Putting off a task you know matters' }, correct: false, why: { en: 'Putting things off is more often tamas: heaviness and inertia.' } },
        { text: { en: 'Feeling calm and content while busy' }, correct: false, why: { en: 'That is sattva leading, even in a full day.' } },
      ],
    },
  ],
  introduces: ['triguna', 'rajas', 'tamas'],
  safety: ['mental-health'],
};
