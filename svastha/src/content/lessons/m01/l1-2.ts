import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '1.2',
  module: 'm1',
  title: { en: 'Roots, Texts and Teachers' },
  sa: { deva: 'बृहत्त्रयी', iast: 'bṛhat-trayī' },
  minutes: 10,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Place the main Ayurvedic texts on a timeline, with honest dates' },
    { en: 'Name the great three texts and the eight branches of Ayurveda' },
    { en: 'Describe how Ayurveda is taught and regulated today' },
  ],
  hook: {
    setting: 'global',
    art: 'tea-label',
    text: { en: 'A shop in London sells a herbal tea labelled “a 5,000-year-old Ayurvedic recipe”. In Kerala, a student is in the fourth year of a five-and-a-half-year degree in Ayurvedic medicine. Both use the same word. Which story is closer to the truth?' },
  },
  core: [
    { type: 'heading', text: { en: 'Roots in the Vedas' } },
    {
      type: 'p',
      text: { en: 'The oldest Indian texts that speak of healing are the Vedas. The Atharvaveda, compiled around 1200–1000 BCE by most scholarly estimates, contains hymns and charms against fever, cough and other illnesses, and praises healing plants. These are the deep roots of Ayurveda, but they are not yet a medical system.' },
    },
    {
      type: 'p',
      text: { en: 'The system itself appears in great medical compendia, each called a [[samhita]]. Three of them are honoured as the [[brihat-trayi]], “the great three”:' },
    },
    {
      type: 'list',
      items: [
        { en: '**Charaka Samhita**: internal medicine, physiology, diagnosis and the philosophy behind them. Charaka revised an earlier work by Agnivesha; scholars place his version between about 100 BCE and 200 CE, and a later physician, Dridhabala, completed its missing chapters.[^meulenbeld-himl]' },
        { en: '**Sushruta Samhita**: famous for surgery, anatomy and surgical instruments, including an early account of rebuilding the nose. Its core may be as old as Charaka’s text; it was revised over the following centuries, and its final section was added later.' },
        { en: '**Ashtanga Hridayam**: Vagbhata’s elegant synthesis of both, in verse, written around the 7th century CE. It became one of the most widely studied textbooks of Ayurveda.' },
      ],
    },
    {
      type: 'p',
      text: { en: 'All three divide medicine into eight branches, [[ashtanga-ayurveda]], “eight-limbed Ayurveda”:' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 30 }, { text: 'sushruta', sthana: 'sutra', chapter: 1 }, { text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
    },
    {
      type: 'diagram',
      id: 'eight-branches',
      alt: { en: 'A wheel with eight spokes, each spoke labelled with one branch of Ayurveda.' },
      longDesc: { en: 'An eight-spoked wheel. Clockwise from the top, the spokes are: internal medicine ({sa|kāyacikitsā}); children’s health ({sa|kaumārabhṛtya}); the mind ({sa|bhūtavidyā}); eyes, ears, nose, mouth and head ({sa|śālākya}); surgery ({sa|śalya}); poisons and antidotes ({sa|agadatantra}); rejuvenation ({sa|rasāyana}); and reproductive health ({sa|vājīkaraṇa}). The hub is labelled Ayurveda.' },
      caption: { en: 'The eight branches, as listed in all three great texts.' },
    },
    {
      type: 'table',
      caption: { en: 'The eight branches' },
      columns: [{ en: 'Branch' }, { en: 'What it covers' }],
      rows: [
        [{ en: '[[kayachikitsa]]' }, { en: 'Internal medicine' }],
        [{ en: '[[kaumarabhritya]]' }, { en: 'Care of children, from newborns onwards' }],
        [{ en: '[[bhutavidya]]' }, { en: 'Disorders of the mind that the texts attribute to unseen beings; often compared with psychiatry today' }],
        [{ en: '[[shalakya]]' }, { en: 'Eyes, ears, nose, mouth and head' }],
        [{ en: '[[shalya]]' }, { en: 'Surgery' }],
        [{ en: '[[agada-tantra]]' }, { en: 'Poisons, bites and stings, and their antidotes' }],
        [{ en: '[[rasayana]]' }, { en: 'Rejuvenation and healthy ageing' }],
        [{ en: '[[vajikarana]]' }, { en: 'Reproductive health and vitality' }],
      ],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'From then to now' } },
    {
      type: 'p',
      text: { en: 'Over the next thousand years, later authors added manuals of diagnosis, of pharmacy and of new medicines and foods. Then, under colonial rule in the 19th century, Ayurveda lost most official support, and Western medicine became the medicine of the state.' },
    },
    {
      type: 'p',
      text: { en: 'A revival followed around 1900, with new colleges and pharmacies. The Arya Vaidya Sala at Kottakkal in Kerala, founded in 1902, is one that still runs today.' },
    },
    {
      type: 'p',
      text: { en: 'In India today, Ayurveda is a recognised system of medicine with its own hospitals and colleges. Doctors train for five and a half years, including a year’s internship, for a BAMS degree (Bachelor of Ayurvedic Medicine and Surgery). The Ministry of Ayush, a full ministry since 2014, oversees the field[^ministry-of-ayush], and since 2021 the National Commission for Indian System of Medicine (NCISM) has regulated education and practice[^ncism]. A trained Ayurvedic physician is called a [[vaidya]].' },
    },
    {
      type: 'p',
      text: { en: 'Outside South Asia, the picture is different. In many countries Ayurvedic practitioners are not licensed as doctors, and Ayurvedic products are sold as food supplements, with lighter checks than medicines.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'What about “5,000 years”?' },
      text: { en: 'The figure is popular in marketing, but the evidence does not support it. The Vedic roots are roughly 3,000 years old, and the great texts took shape roughly 2,000 years ago.[^meulenbeld-himl] That is old enough to be remarkable, and it does not need exaggerating.' },
      tags: ['research', 'modern'],
    },
  ],
  interactives: [
    { id: 'history-timeline', prompt: { en: 'Scroll along the palm leaves. Open each one to see what changed, and how sure historians are about the date.' } },
  ],
  forYou: {
    vata: { en: 'Lots of names and dates? You do not need to memorise them. Keep one picture in mind, the great three texts and the eight branches, and let the cheat sheet hold the rest.' },
    pitta: { en: 'If you like precision, notice how this lesson separates what is well dated from what is estimated. Scholars still debate many dates, and an honest range is worth more than a confident myth.' },
    kapha: { en: 'You may enjoy the long view: a tradition that has kept growing for two thousand years, through good times and hard ones. Take your time with the timeline.' },
    unassessed: { en: 'Skim the timeline for the big picture first, then come back to the details. The cheat sheet at the end of this module gathers them on one page.' },
  },
  tryToday: {
    text: { en: 'Find the label of an “Ayurvedic” product at home or online. Does it claim to be thousands of years old, or promise to “cure” something? Using this lesson, decide which of its claims you would trust.' },
    minutes: 5,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'How old is Ayurveda?' },
        tradition: {
          text: { en: 'The Charaka Samhita tells how the knowledge of life passed from the creator god Brahma, through other gods, to human sages, and from them to Agnivesha, whose work Charaka revised.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 1 }],
        },
        research: {
          text: { en: 'Historians date the Atharvaveda to around 1200–1000 BCE and Charaka’s version of his text to between about 100 BCE and 200 CE, using the language of the texts, their references to one another and surviving manuscripts. Exact dates remain estimates.' },
          evidence: 'moderate',
          refs: ['meulenbeld-himl', 'wujastyk-roots'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Ayurveda’s roots are in the Vedas; the Atharvaveda contains healing hymns and praises healing plants.' },
    { en: 'The great three texts are the Charaka Samhita, the Sushruta Samhita and the Ashtanga Hridayam.' },
    { en: 'Ayurveda has eight branches, from internal medicine and surgery to rejuvenation.' },
    { en: 'The great texts took shape about 2,000 years ago; “5,000 years old” is a marketing myth.' },
    { en: 'In India, Ayurvedic doctors train for five and a half years for a BAMS degree; NCISM regulates the profession.' },
  ],
  quiz: [
    {
      id: '1.2-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Which of these is **not** one of the great three texts, the {sa|bṛhat-trayī}?' },
      options: [
        { text: { en: 'Charaka Samhita' }, correct: false, why: { en: 'It is one of the three, known above all for internal medicine.' } },
        { text: { en: 'Sushruta Samhita' }, correct: false, why: { en: 'It is one of the three, famous for surgery.' } },
        { text: { en: 'Ashtanga Hridayam' }, correct: false, why: { en: 'Vagbhata’s synthesis is the third of the great three.' } },
        { text: { en: 'Atharvaveda' }, correct: true, why: { en: 'The Atharvaveda is a Vedic text with healing hymns: a root of Ayurveda, but not one of its medical compendia.' } },
      ],
    },
    {
      id: '1.2-q2', kind: 'order',
      prompt: { en: 'Put these events in order, oldest first.' },
      items: [
        { text: { en: 'The Atharvaveda is compiled' }, why: { en: 'Around 1200–1000 BCE: healing hymns, not yet a medical system.' } },
        { text: { en: 'Charaka’s version of his compendium takes shape' }, why: { en: 'Between about 100 BCE and 200 CE.' } },
        { text: { en: 'Vagbhata writes the Ashtanga Hridayam' }, why: { en: 'Around the 7th century CE.' } },
        { text: { en: 'The Arya Vaidya Sala is founded at Kottakkal' }, why: { en: '1902, part of the revival after colonial neglect.' } },
        { text: { en: 'NCISM begins regulating Ayurveda in India' }, why: { en: '2021, replacing the older Central Council of Indian Medicine.' } },
      ],
    },
    {
      id: '1.2-q3', kind: 'match',
      prompt: { en: 'Match each branch to what it covers.' },
      pairs: [
        { left: { en: '{sa|śalya}' }, right: { en: 'Surgery' }, why: { en: 'The word means a dart or thorn: something to be removed.' } },
        { left: { en: '{sa|kaumārabhṛtya}' }, right: { en: 'Children’s health' }, why: { en: 'It means nurturing the young.' } },
        { left: { en: '{sa|rasāyana}' }, right: { en: 'Rejuvenation' }, why: { en: 'The branch for vitality and healthy ageing.' } },
        { left: { en: '{sa|agadatantra}' }, right: { en: 'Poisons and antidotes' }, why: { en: 'An {sa|agada} is an antidote.' } },
      ],
    },
    {
      id: '1.2-q4', kind: 'true-false', examEligible: true,
      prompt: { en: 'Ayurveda has been practised in its present form for 5,000 years.' },
      answer: false,
      whyTrue: { en: 'That is the popular claim, but there is no evidence for it. The roots are about 3,000 years old and the great texts about 2,000.' },
      whyFalse: { en: 'Right. The Vedic roots are about 3,000 years old, and the classical texts took shape roughly 2,000 years ago.' },
    },
    {
      id: '1.2-q5', kind: 'single',
      prompt: { en: 'In India today, how does someone qualify as an Ayurvedic doctor?' },
      options: [
        { text: { en: 'With a five-and-a-half-year BAMS degree, including an internship' }, correct: true, why: { en: 'The Bachelor of Ayurvedic Medicine and Surgery is the standard qualification, regulated by NCISM.' } },
        { text: { en: 'With a weekend certificate course' }, correct: false, why: { en: 'Short courses can teach self-care, but they do not qualify anyone to practise as a doctor.' } },
        { text: { en: 'By inheriting the family practice' }, correct: false, why: { en: 'Family lineages of physicians still exist, but practising as a doctor in India today requires a recognised qualification and registration.' } },
        { text: { en: 'No training is needed' }, correct: false, why: { en: 'Ayurveda is a regulated profession in India.' } },
      ],
    },
  ],
  introduces: ['samhita', 'brihat-trayi', 'ashtanga-ayurveda', 'vaidya', 'kayachikitsa', 'kaumarabhritya', 'bhutavidya', 'shalakya', 'shalya', 'agada-tantra', 'rasayana', 'vajikarana'],
};
