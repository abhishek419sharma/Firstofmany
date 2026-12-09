import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '15.1',
  module: 'm15',
  title: { en: 'Where Chakras Come From' },
  sa: { deva: 'चक्र', iast: 'cakra' },
  minutes: 10,
  tags: ['yoga-tantra', 'modern'],
  objectives: [
    { en: 'Say what a chakra is, and where the idea comes from' },
    { en: 'Name the key texts in its history, from the early tantras to The Serpent Power' },
    { en: 'Tell the traditional picture apart from the modern Western additions' },
  ],
  hook: {
    setting: 'global',
    art: 'rainbow-poster',
    text: { en: 'In a yoga studio in Melbourne, Chloe sees a poster of a meditating figure with seven glowing wheels up the spine, coloured like a rainbow from red at the base to violet at the crown, each labelled with a word such as security, power or love. A week later, in a museum, she finds an old painting from India of the same centres. There is no rainbow. Each centre is a lotus with its own number of petals, a shape inside it and a single syllable at its heart. Which picture is the chakra system?' },
  },
  core: [
    { type: 'heading', text: { en: 'Wheels of the subtle body' } },
    {
      type: 'p',
      text: { en: 'The Sanskrit word [[chakra|cakra]] means wheel. In the yoga and [[tantra|tantra]] traditions it names a centre of the subtle body, the map for breath and meditation you met in Module 14. The centres sit on [[sushumna|Sushumna]], the central channel, and the texts picture each one as a lotus, with its own number of petals, a geometric shape, a seed syllable and, in several, an animal.' },
    },
    { type: 'term', term: 'chakra' },
    {
      type: 'p',
      text: { en: 'Most books today count seven. Six lie along the spine: {sa|mūlādhāra} at its base, {sa|svādhiṣṭhāna} at the root of the genitals, {sa|maṇipūra} at the navel, {sa|anāhata} at the heart, {sa|viśuddha} at the throat and {sa|ājñā} between the eyebrows. The seventh, {sa|sahasrāra}, the thousand-petalled lotus, crowns them at the top of the head. Lessons 15.2 and 15.3 visit each in turn.' },
    },
    {
      type: 'diagram',
      id: 'chakra-spine',
      alt: { en: 'A seated figure with seven wheels along the spine, numbered from the base to the crown, each with its name and place.' },
      longDesc: { en: 'A cross-legged figure sits facing you. A straight line runs up the middle of the body from the base of the spine to the crown, and seven small wheels sit on it, numbered from the bottom: 1, {sa|mūlādhāra}, at the base of the spine; 2, {sa|svādhiṣṭhāna}, in the low belly; 3, {sa|maṇipūra}, at the navel; 4, {sa|anāhata}, at the heart; 5, {sa|viśuddha}, at the throat; 6, {sa|ājñā}, between the eyebrows; and 7, {sa|sahasrāra}, at the crown. A note says that six centres lie along the central channel and the thousand-petalled lotus sits at the crown.' },
      caption: { en: 'The seven chakras, numbered from the base, the way the texts count them.' },
    },
    { type: 'heading', text: { en: 'Where the idea comes from' } },
    {
      type: 'p',
      text: { en: 'The chakra system comes from the tantric traditions, Hindu and Buddhist, rather than from Ayurveda’s classical medical texts, which map the body through doshas, tissues, channels and marma points. Early tantras disagree about how many centres there are: medieval Buddhist tantras name four, and Hindu texts give other numbers. The Kubjikamata Tantra, from the tenth or eleventh century, is the earliest text known to number and name chakras much as they are known today.' },
    },
    {
      type: 'p',
      text: { en: 'The most influential text is the {sa|ṣaṭ-cakra-nirūpaṇa}, “the description of the six centres”, written by Purnananda in 1577 as one chapter of a longer work. It describes the six lotuses along the central channel and the thousand-petalled lotus above them, and how [[kundalini|Kuṇḍalinī]], “the coiled one”, wakes at the base of the spine in deep meditation and rises through them to the crown.' },
      cite: [{ text: 'shat-chakra-nirupana' }],
    },
    { type: 'term', term: 'kundalini' },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'How the chakras came West' } },
    {
      type: 'p',
      text: { en: 'In 1919 Arthur Avalon, the pen name of Sir John Woodroffe, a British judge in Calcutta, translated the {sa|ṣaṭ-cakra-nirūpaṇa} in The Serpent Power. The book carried the chakras to the West, and it is still in print.[^avalon-1919]' },
    },
    {
      type: 'p',
      text: { en: 'Much of what is taught about chakras today was added after that, in the West. The Theosophist C. W. Leadbeater’s The Chakras (1927) gave each centre several colours. Christopher Hills’s Nuclear Evolution (1977) set the seven to the colours of the rainbow, from red at the base to violet at the crown. Books such as Anodea Judith’s Wheels of Life (1987) then linked each chakra with a part of the personality, such as security, will or love.[^leland-2016]' },
    },
    {
      type: 'diagram',
      id: 'chakra-timeline',
      alt: { en: 'A timeline of the chakra idea, from the early tantras to the rainbow chakras of the 1970s and 1980s.' },
      longDesc: { en: 'Seven entries run down the page, each with a date and a tag. Tantric tradition: early tantras count different numbers of centres, and Buddhist tantras name four; the Kubjikamata Tantra, from the tenth or eleventh century, numbers and names chakras much as today; in 1577 Purnananda describes the six centres and the thousand-petalled lotus. Translation: in 1919 Arthur Avalon’s The Serpent Power carries them to the West. Modern Western additions: in 1927 Leadbeater gives each centre several colours; in 1977 Christopher Hills sets them to the rainbow; in 1987 Anodea Judith links each with a part of the personality.' },
      caption: { en: 'From the tantras to the rainbow: the chakra idea over a thousand years.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Two layers, kept apart' },
      text: { en: 'This module labels the layers. Traditional means what the tantric texts describe: lotuses, petals, shapes, seed syllables and elements. Modern means later additions: the rainbow colours, the personality themes, and links with glands, nerves or doshas. Both can be useful, but they are not the same thing.' },
      tags: ['yoga-tantra', 'modern'],
    },
  ],
  interactives: [
    { id: 'chakra-explorer', props: { range: 'all' }, prompt: { en: 'Tap each wheel to see its name, meaning and place. Then switch between the Traditional and Modern views to see which details come from the texts and which were added later.' } },
  ],
  forYou: {
    vata: { en: 'A busy vata mind can collect systems the way others collect souvenirs. Hold the chakras as a map for attention, and let one simple practice, such as the meditation in Lesson 15.5, matter more than many charts.' },
    pitta: { en: 'Pitta likes to know what is true. Use the labels in this module (tradition, modern addition or research) to weigh each claim you read about chakras.' },
    kapha: { en: 'Kapha does well with one steady practice. Rather than reading about all seven wheels, try the short meditation in Lesson 15.5 and repeat it.' },
    tridoshic: { en: 'Whatever your balance, the main skill here is telling layers apart: what the old texts say, what was added later, and what research shows.' },
    unassessed: { en: 'Whatever your constitution, the main skill here is telling layers apart: what the old texts say, what was added later, and what research shows.' },
  },
  tryToday: {
    text: { en: 'Look at the next chakra picture you come across, on a poster, an app or a website. Is it the traditional lotus picture or the modern rainbow? Note one detail it adds to the texts.' },
    minutes: 3,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Is the rainbow chakra system ancient?' },
        tradition: {
          text: { en: 'Many modern books present seven rainbow-coloured chakras, each tied to a part of the personality, as an ancient and unchanging system.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'Historians trace the seven-centre system to the tantras, above all the {sa|ṣaṭ-cakra-nirūpaṇa} of 1577; earlier texts count the centres differently. The rainbow colours were added in 1977, and the personality themes were spread by books of the 1980s.[^leland-2016]' },
          evidence: 'moderate',
          refs: ['leland-2016'],
        },
      },
      {
        topic: { en: 'Are the chakras physical structures?' },
        tradition: {
          text: { en: 'The tantric texts describe the chakras as centres of the subtle body, to be pictured and felt in meditation.' },
          tags: ['yoga-tantra'],
        },
        research: {
          text: { en: 'No dissection or scan has found them. Some modern books match each chakra with a bundle of nerves or a gland near the same place, but these are comparisons, not discoveries, and no study has shown that the chakras exist as physical centres.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Chakra means wheel: a centre of the subtle body, pictured as a lotus on the central channel.' },
    { en: 'The system comes from the tantric traditions; its most influential text is the {sa|ṣaṭ-cakra-nirūpaṇa} of 1577.' },
    { en: 'Arthur Avalon’s The Serpent Power (1919) carried it to the West.' },
    { en: 'The rainbow colours and the personality themes are twentieth-century Western additions.' },
  ],
  quiz: [
    {
      id: '15.1-q1', kind: 'single', examEligible: true,
      prompt: { en: 'What does the word chakra mean?' },
      options: [
        { text: { en: 'Wheel' }, correct: true, why: { en: 'Right. The texts picture each wheel as a lotus.' } },
        { text: { en: 'Lotus' }, correct: false, why: { en: 'The texts picture chakras as lotuses, but the word itself means wheel.' } },
        { text: { en: 'Channel' }, correct: false, why: { en: 'A channel is a nadi; the chakras are centres along the central channel.' } },
        { text: { en: 'Seed' }, correct: false, why: { en: 'The seed is the syllable at the heart of each chakra, which you meet in Lesson 15.2.' } },
      ],
    },
    {
      id: '15.1-q2', kind: 'true-false', examEligible: true,
      prompt: { en: 'The rainbow colours of the seven chakras, red at the base to violet at the crown, come from the old tantric texts.' },
      answer: false,
      whyTrue: { en: 'They do not: the rainbow was added in 1977, in Christopher Hills’s Nuclear Evolution. The texts give each lotus its own colours.' },
      whyFalse: { en: 'Right. The rainbow dates from 1977; the texts give each lotus its own colours, such as crimson petals at the root.' },
    },
    {
      id: '15.1-q3', kind: 'single', examEligible: true,
      prompt: { en: 'Which text did Arthur Avalon translate in The Serpent Power (1919)?' },
      options: [
        { text: { en: 'The {sa|ṣaṭ-cakra-nirūpaṇa}' }, correct: true, why: { en: 'Right. Purnananda wrote it in 1577.' } },
        { text: { en: 'The Charaka Samhita' }, correct: false, why: { en: 'That is Ayurveda’s great text of internal medicine; the chakra system comes from the tantric traditions.' } },
        { text: { en: 'The Hatha Yoga Pradipika' }, correct: false, why: { en: 'That hatha yoga text counts the nadis (Lesson 14.2), but it is not the text in The Serpent Power.' } },
        { text: { en: 'The Yoga Sutra' }, correct: false, why: { en: 'Patanjali’s Yoga Sutra is a much older text on yoga; it does not set out the six centres.' } },
      ],
    },
    {
      id: '15.1-q4', kind: 'order',
      prompt: { en: 'Put these moments in the history of the chakra idea in order, earliest first.' },
      items: [
        { text: { en: 'The Kubjikamata Tantra numbers and names chakras much as today' }, why: { en: 'The tenth or eleventh century.' } },
        { text: { en: 'Purnananda writes the {sa|ṣaṭ-cakra-nirūpaṇa}' }, why: { en: '1577.' } },
        { text: { en: 'Arthur Avalon publishes The Serpent Power' }, why: { en: '1919.' } },
        { text: { en: 'Christopher Hills sets the chakras to the rainbow' }, why: { en: '1977.' } },
      ],
    },
    {
      id: '15.1-q5', kind: 'multi',
      prompt: { en: 'Which of these are modern Western additions to the chakra picture? Choose all that apply.' },
      options: [
        { text: { en: 'Rainbow colours, red at the base to violet at the crown' }, correct: true, why: { en: 'Yes: they date from 1977.' } },
        { text: { en: 'Personality themes such as security, will or love' }, correct: true, why: { en: 'Yes: books of the 1980s spread them.' } },
        { text: { en: 'Lotuses with a set number of petals' }, correct: false, why: { en: 'No: the petals come from the texts, such as four at the root and two between the eyebrows.' } },
        { text: { en: 'A seed syllable for each centre' }, correct: false, why: { en: 'No: the seed syllables, such as LAM at the root, come from the texts (Lesson 15.2).' } },
      ],
    },
  ],
  introduces: ['chakra', 'tantra', 'kundalini'],
};
