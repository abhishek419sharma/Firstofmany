import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '14.2',
  module: 'm14',
  title: { en: 'Nadis: Ida, Pingala and Sushumna' },
  sa: { deva: 'नाडी', iast: 'nāḍī' },
  minutes: 10,
  tags: ['yoga-tantra', 'research'],
  objectives: [
    { en: 'Say what a nadi is in yoga and tantra, and how the texts count them' },
    { en: 'Describe Ida, Pingala and Sushumna: their sides, their qualities and where they end' },
    { en: 'Feel the nasal cycle for yourself, and tell what research shows from what tradition claims' },
  ],
  hook: {
    setting: 'global',
    art: 'blocked-nostril',
    text: { en: 'On a winter morning in Toronto, Daniel notices that his left nostril is blocked and his right is clear. By lunchtime it has swapped: the right is stuffy and the left wide open. He has no cold. Puzzled, he searches online and finds two answers: a physiology page calling it the nasal cycle, and a yoga page saying his breath has moved from the sun channel to the moon channel. Both, it turns out, are describing the same thing.' },
  },
  core: [
    { type: 'heading', text: { en: 'Rivers of prana' } },
    {
      type: 'p',
      text: { en: 'If prana is the breath of life, the [[nadi|nāḍīs]] are the channels it flows along. The word means a tube or a stream; Ayurveda also uses it for the pulse (Lesson 7.4). The channels of Lesson 6.3, the [[srotas|srotas]], belong to the physical body. The nadis of yoga and tantra belong to what those traditions call the subtle body: a map for breath, attention and meditation rather than for dissection.' },
    },
    { type: 'term', term: 'nadi' },
    {
      type: 'p',
      text: { en: 'The texts disagree on how many there are. The Hatha Yoga Pradipika counts 72,000; the Shiva Samhita gives 350,000, and another tantra 300,000. The Katha Upanishad, centuries older, speaks of a hundred and one channels of the heart, one of which rises to the crown of the head. Whatever the total, three channels matter most.' },
      cite: [{ text: 'hatha-yoga-pradipika' }],
    },
    { type: 'heading', text: { en: 'The three main channels' } },
    {
      type: 'p',
      text: { en: '[[ida|Iḍā]] runs on the left and ends at the left nostril. It is cooling and lunar, linked with the moon, rest and calm. [[pingala|Piṅgalā]] runs on the right and ends at the right nostril: heating and solar, linked with the sun, activity and effort. Between them, along the spine, runs [[sushumna|suṣumṇā]], the central channel.' },
    },
    {
      type: 'p',
      text: { en: 'In hatha yoga, breath and attention usually flow through Ida or Pingala. When the two are in balance, prana is said to enter Sushumna, the state that meditation aims for. A later, symbolic reading even hears the two channels in the word hatha, taking ha as the sun and tha as the moon; the word itself means force.' },
    },
    {
      type: 'diagram',
      id: 'nadi-spiral',
      alt: { en: 'Three channels running up the spine: a straight central one, Sushumna, with Ida and Pingala spiralling around it, crossing at each centre, and ending at the left and right nostrils.' },
      longDesc: { en: 'A seated figure faces you, drawn like your reflection in a mirror, so its left side is on your left. A straight central line runs up the spine from its base to the crown: {sa|suṣumṇā}. Two curving lines wind around it, crossing at several points along the way. The cool blue line, {sa|iḍā}, starts on the left and ends at the left nostril, under a small moon. The warm red line, {sa|piṅgalā}, starts on the right and ends at the right nostril, under a small sun. A note says the channels cross at each centre along the spine, and that this is a map for practice from yoga and tantra, not anatomy.' },
      caption: { en: 'Ida, Pingala and Sushumna, as yoga and tantra describe them.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'A map, not anatomy' },
      text: { en: 'No dissection or scan has found the nadis. Read them as a map for practice: a way of describing what breath and attention feel like from the inside.' },
      tags: ['yoga-tantra'],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The nostrils as a window' } },
    {
      type: 'p',
      text: { en: 'Here tradition meets something you can check. At most moments one nostril is more open than the other, and the lead passes back and forth through the day and night. Yoga reads this as the flow moving between Ida and Pingala. Physiology calls it the nasal cycle: the soft lining inside one side of the nose swells with blood while the other side shrinks, and then they change over.' },
    },
    {
      type: 'p',
      text: { en: 'In one study, 33 healthy adults wore a small airflow recorder in the nose for 24 hours. The more open side switched about every two hours while they were awake and about every four and a half hours while they slept, and most spent a little more time breathing mainly through the left side.[^kahana-zweig-2016]' },
    },
    {
      type: 'p',
      text: { en: 'Tradition goes further. Breathing through the left nostril is said to calm, and through the right to energise, and some teachers time their activities by whichever side is open. Studies of breathing through one nostril on purpose are few and small, and none settles these claims (see the evidence panel). Alternate-nostril breathing, which works with both channels in turn, comes in Lesson 16.4.' },
    },
    {
      type: 'callout', tone: 'safety', title: { en: 'Blocked for weeks?' },
      text: { en: 'A nostril that stays blocked for weeks, bleeds, or comes with pain or swelling of the face is not the nasal cycle: see a doctor.' },
    },
  ],
  interactives: [
    { id: 'nadi-animation', prompt: { en: 'Watch Ida and Pingala spiral around Sushumna and pause the flow whenever you like. Then check which nostril is more open right now, and check again later to catch the switch.' } },
  ],
  forYou: {
    vata: { en: 'When your mind races, notice which nostril is open. Teachers link a calmer state with Ida, the left channel, but slow, easy breathing through both sides is the simplest place to start.' },
    pitta: { en: 'Pitta runs hot, and teachers link heat with Pingala, the right channel. On fiery days, a few minutes of quiet, slow breathing through the nose is a simple way to settle.' },
    kapha: { en: 'Kapha mornings can feel heavy. Teachers link Pingala, the right, solar channel, with activity: a brisk start and some movement match what they mean.' },
    tridoshic: { en: 'Your constitution leans no one way, so use the nostrils as a gauge of the moment: notice which side is open when you feel calm, and which when you feel driven.' },
    unassessed: { en: 'Whatever your constitution, the nasal cycle runs in you. Check your nostrils a few times today and see whether you catch the switch.' },
  },
  tryToday: {
    text: { en: 'Check your nostrils three times today: in the morning, the afternoon and the evening. Note which side was more open each time, and whether it switched.' },
    minutes: 2,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does the open nostril switch sides?' },
        tradition: {
          text: { en: 'The breath flows mainly through one nostril at a time, moving between Ida on the left and Pingala on the right.' },
          tags: ['yoga-tantra'],
        },
        research: {
          text: { en: 'Yes: the nasal cycle is well documented. In 33 healthy adults recorded over 24 hours, the more open side switched about every two hours while awake and about every four and a half hours while asleep.[^kahana-zweig-2016] Physiology explains it by the lining of each side of the nose swelling and shrinking in turn.' },
          evidence: 'strong',
          refs: ['kahana-zweig-2016'],
        },
      },
      {
        topic: { en: 'Does breathing through one nostril change mind and brain?' },
        tradition: {
          text: { en: 'Breathing through the left nostril calms and through the right energises; the open side shows which channel leads.' },
          tags: ['yoga-tantra', 'modern'],
        },
        research: {
          text: { en: 'The studies are few and small. In one pilot study, 20 people breathed through one nostril for eight days, and those using the right nostril reported more upbeat, high-energy feelings and less mind-wandering.[^vanutelli-2024] Claims that each nostril switches on the opposite half of the brain rest on small, mixed studies and remain unproven.' },
          evidence: 'limited',
          refs: ['vanutelli-2024'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Nadis are the channels of prana in yoga and tantra: a subtle-body map, not anatomy.' },
    { en: 'The texts count 72,000 or more; three matter most: Ida on the left, Pingala on the right and Sushumna in the centre.' },
    { en: 'Ida is cooling and lunar, Pingala heating and solar; balance between them is said to open Sushumna.' },
    { en: 'The nasal cycle, the open nostril switching every few hours, is well documented; claims about its effects on the brain are not.' },
  ],
  quiz: [
    {
      id: '14.2-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Which nadi runs on the left and ends at the left nostril?' },
      options: [
        { text: { en: 'Ida' }, correct: true, why: { en: 'Right. Ida is the cooling, lunar channel on the left.' } },
        { text: { en: 'Pingala' }, correct: false, why: { en: 'Pingala runs on the right and ends at the right nostril.' } },
        { text: { en: 'Sushumna' }, correct: false, why: { en: 'Sushumna is the central channel, along the spine.' } },
        { text: { en: 'Vyana' }, correct: false, why: { en: 'Vyana is one of the five vayus, not a nadi.' } },
      ],
    },
    {
      id: '14.2-q2', kind: 'match',
      prompt: { en: 'Match each channel to its nature.' },
      pairs: [
        { left: { en: 'Ida' }, right: { en: 'Cooling and lunar' }, why: { en: 'Ida, on the left, is linked with the moon and with rest.' } },
        { left: { en: 'Pingala' }, right: { en: 'Heating and solar' }, why: { en: 'Pingala, on the right, is linked with the sun and with activity.' } },
        { left: { en: 'Sushumna' }, right: { en: 'The central channel of balance' }, why: { en: 'Prana is said to enter Sushumna when the other two are balanced.' } },
      ],
    },
    {
      id: '14.2-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'The nasal cycle, in which the more open nostril switches sides every few hours, has been measured in research studies.' },
      answer: true,
      whyTrue: { en: 'Right. In one study of 33 adults, the open side switched about every two hours while they were awake.' },
      whyFalse: { en: 'It has been measured: in one study of 33 adults, the open side switched about every two hours while they were awake.' },
    },
    {
      id: '14.2-q4', kind: 'single',
      prompt: { en: 'How many nadis does the Hatha Yoga Pradipika count?' },
      options: [
        { text: { en: '72,000' }, correct: true, why: { en: 'Right. Other texts give larger numbers, but all agree that three are central.' } },
        { text: { en: '107' }, correct: false, why: { en: 'That is Sushruta’s count of marma points, the subject of the next lesson.' } },
        { text: { en: '7' }, correct: false, why: { en: 'Seven is the usual count of chakras today, the subject of Module 15.' } },
        { text: { en: '350,000' }, correct: false, why: { en: 'That is the Shiva Samhita’s count, not the Hatha Yoga Pradipika’s.' } },
      ],
    },
    {
      id: '14.2-q5', kind: 'multi',
      prompt: { en: 'Which statements fit what this lesson says about nadis? Choose all that apply.' },
      options: [
        { text: { en: 'They belong to the subtle body described by yoga and tantra' }, correct: true, why: { en: 'Yes: they are a map for practice, not anatomy.' } },
        { text: { en: 'Different texts give different totals' }, correct: true, why: { en: 'Yes: 72,000, 300,000 or 350,000, depending on the text.' } },
        { text: { en: 'Balance between Ida and Pingala is said to let prana enter Sushumna' }, correct: true, why: { en: 'Yes: that is the aim of much hatha yoga practice.' } },
        { text: { en: 'They can be seen on a scan' }, correct: false, why: { en: 'No dissection or scan has found them: they are a map for practice.' } },
        { text: { en: 'They are the same as the srotas of the physical body' }, correct: false, why: { en: 'The srotas are physical channels, such as those for food and water; the nadis belong to the subtle body.' } },
      ],
    },
  ],
  introduces: ['nadi', 'ida', 'pingala', 'sushumna'],
};
