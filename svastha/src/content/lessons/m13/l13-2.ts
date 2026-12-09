import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '13.2',
  module: 'm13',
  title: { en: 'Your Mental Constitution' },
  minutes: 10,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Describe Charaka’s sixteen kinds of mind and the three groups they fall into' },
    { en: 'Explain how a physician grades strength of mind, and why it matters for treatment' },
    { en: 'Use the dosha and guna grid, a modern teaching, as a mirror for your own moods' },
  ],
  hook: {
    setting: 'india',
    art: 'two-beds',
    text: { en: 'On the same ward in Kochi, two women are recovering from the same knee operation. Lakshmi is up on crutches by the second day, joking with the physiotherapist about the hospital food. Susan, in the next bed, is in pain, frightened of every step and sure that something has gone wrong. The surgeon says both knees look the same. An Ayurvedic physician would want to examine one more thing: the strength of each woman’s mind.' },
  },
  core: [
    { type: 'heading', text: { en: 'Sixteen kinds of mind' } },
    {
      type: 'p',
      text: { en: 'In his chapter on how a person takes shape in the womb, Charaka sorts minds into sixteen kinds, each named after a being whose character it shares. Seven are sattvic, named after gods and sages; six are rajasic, named after demons, spirits and creatures; three are tamasic, named after animals, fish and plants. Together they describe a person’s [[manasa-prakriti|mānasa prakṛti]], the mental constitution they are born with.' },
      cite: [{ text: 'charaka', sthana: 'sharira', chapter: 4 }],
    },
    { type: 'term', term: 'manasa-prakriti' },
    {
      type: 'table',
      caption: { en: 'Charaka’s sixteen kinds of mind' },
      columns: [{ en: 'Group' }, { en: 'The kinds, and who they are like' }, { en: 'Marked by' }],
      rows: [
        [
          { en: '**Sattvic** (seven)' },
          { en: '{sa|brāhma}, {sa|ārṣa}, {sa|aindra}, {sa|yāmya}, {sa|vāruṇa}, {sa|kaubera}, {sa|gāndharva}: like Brahma, the sages, Indra, Yama, Varuna, Kubera and the heavenly musicians' },
          { en: 'purity, learning and self-control, each in its own style: the Brahma kind wise and free from anger and greed, the Indra kind energetic and commanding, the musicians’ kind drawn to music, dance and poetry' },
        ],
        [
          { en: '**Rajasic** (six)' },
          { en: '{sa|āsura}, {sa|rākṣasa}, {sa|paiśāca}, {sa|sārpa}, {sa|praita}, {sa|śākuna}: like demons, ogres, ghouls, snakes, ghosts and birds' },
          { en: 'anger, envy, greed, cruelty or restlessness, in different blends' },
        ],
        [
          { en: '**Tamasic** (three)' },
          { en: '{sa|pāśava}, {sa|mātsya}, {sa|vānaspatya}: like animals, fish and plants' },
          { en: 'dullness, laziness, too much sleep and little interest beyond food and comfort' },
        ],
      ],
    },
    {
      type: 'p',
      text: { en: 'Notice that the sattvic kinds are not all hermits: one is drawn to music and dance, another to authority. Sattva is clarity and self-command, not giving up the good things of life.' },
    },
    { type: 'heading', text: { en: 'Strength of mind' } },
    {
      type: 'p',
      text: { en: 'Before treating anyone, Charaka’s physician examines ten things about the patient, and the mind is one of them. Its strength is graded superior, medium or inferior.' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 8 }],
    },
    { type: 'term', term: 'sattva-bala' },
    {
      type: 'p',
      text: { en: 'In plain words: a strong mind bears pain, fear and setbacks without being overwhelmed; a medium one copes, especially with support; a weak one is easily shaken, even by a small trouble. The grade helps the physician judge how much treatment a patient can bear, and how much reassurance and explanation they need. In Kochi, Lakshmi and Susan have the same knee, but not, this week, the same strength of mind.' },
    },
    {
      type: 'p',
      text: { en: 'Strength of mind is not a fixed score. Illness, grief and exhaustion lower it for a while, and Lesson 13.4 looks at how Charaka set out to build it up.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Your doshas colour your mind' } },
    {
      type: 'p',
      text: { en: 'Modern teachers, above all the American writer David Frawley, add one more layer: each dosha shows its own face in each quality. Vata’s mind is quick and changeable, Pitta’s sharp and focused, Kapha’s steady and caring, and each can turn clear, restless or dull. This grid is modern teaching, not classical, but many people find it a useful mirror.' },
    },
    {
      type: 'diagram',
      id: 'dosha-guna-grid',
      alt: { en: 'A three-by-three grid with Vata, Pitta and Kapha as rows and sattva, rajas and tamas as columns, each cell describing that dosha’s mind in that quality.' },
      longDesc: { en: 'The grid has a row for each dosha and a column for each quality. Vata: sattvic, creative, quick to learn and adaptable; rajasic, anxious, restless and scattered; tamasic, fearful, withdrawn and confused. Pitta: sattvic, clear, focused and a fair, warm leader; rajasic, driven, critical and angry; tamasic, resentful, vengeful and destructive. Kapha: sattvic, calm, loving, patient and loyal; rajasic, possessive, clinging and greedy for comfort; tamasic, dull, sluggish and apathetic. The sattvic column is shaded lightest and the tamasic column darkest.' },
      caption: { en: 'One dosha, three faces. Modern teaching, popularised by David Frawley.' },
    },
    {
      type: 'p',
      text: { en: 'Read your own row first, then ask which column you live in most days. Most people move between two columns, and the aim, as in Lesson 13.1, is more time in the first.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'A mirror, not a label' },
      text: { en: 'None of this is a personality test or a diagnosis. Nobody is fixed in one box, and a hard season can push anyone into the third column for a while. The self-check that follows is for reflection only.' },
    },
  ],
  interactives: [
    { id: 'guna-mirror', prompt: { en: 'Answer twelve questions about the past two weeks. Your answers appear as a point in the guna triangle, with prompts for your journal. A reflection, not a test or a diagnosis; your answers are not saved.' } },
  ],
  forYou: {
    vata: { en: 'Your row: at its best a Vata mind is creative, quick and adaptable; under strain it turns anxious and scattered, and in a long slump, fearful and withdrawn. Steadiness, warmth and routine bring it back.' },
    pitta: { en: 'Your row: at its best a Pitta mind is clear, focused and fair; under strain it turns critical and angry, and in a long slump, resentful. Cooling down, slowing down and letting go of being right bring it back.' },
    kapha: { en: 'Your row: at its best a Kapha mind is calm, loving and loyal; under strain it turns clinging and possessive, and in a long slump, dull and stuck. Movement, novelty and early mornings bring it back.' },
    dual: {
      VP: { en: 'Your two rows share a weakness for rajas: Vata as worry and Pitta as irritation. When both flare together, rest and regular meals settle both.' },
      PK: { en: 'Pitta’s rajas and Kapha’s tamas can alternate in you: a hard push, then a slump. A steady middle pace protects your clarity.' },
      VK: { en: 'Vata can make you anxious and Kapha can make you withdraw. Warm, regular routines with daily movement suit both rows.' },
    },
    tridoshic: { en: 'You may recognise yourself in all three rows on different days. Notice which dosha is speaking when you feel restless or dull, and use that row’s remedy.' },
    unassessed: { en: 'Read all three rows and notice which feels most like you under strain. The assessment in Module 4 will show which rows to watch.' },
  },
  tryToday: {
    text: { en: 'Find your dosha’s row in the grid and pick the column that best fits you this week. Then write down one thing that pushed you towards the second or third column, and one that pulled you back towards the first.' },
    minutes: 5,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Can the three qualities of mind be measured?' },
        tradition: {
          text: { en: 'Minds come in sixteen kinds, grouped by sattva, rajas and tamas.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sharira', chapter: 4 }],
        },
        research: {
          text: { en: 'Researchers have built self-report questionnaires for the three qualities, such as the Vedic Personality Inventory. In one trial, healthy adults did eight weeks of yoga or of physical exercise: sattva scores rose in both groups, rajas scores fell in both, and tamas scores fell only with exercise. Such questionnaires are research tools, not diagnoses.' },
          evidence: 'limited',
          refs: ['deshpande-2008'],
        },
      },
      {
        topic: { en: 'Does strength of mind affect recovery?' },
        tradition: {
          text: { en: 'The physician grades strength of mind before treatment: superior, medium or inferior.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'vimana', chapter: 8 }],
        },
        research: {
          text: { en: 'No study has tested Charaka’s three grades. A related idea has been studied: across 83 studies, more optimistic people had somewhat better physical health, including recovery from illness, though the link was weaker when health was measured objectively.' },
          evidence: 'limited',
          refs: ['rasmussen-2009'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Charaka describes sixteen kinds of mind: seven sattvic, six rajasic and three tamasic (Charaka Samhita, Sharirasthana ch. 4).' },
    { en: 'The physician grades strength of mind as superior, medium or inferior before treating (Vimanasthana ch. 8).' },
    { en: 'Strength of mind rises and falls; illness and grief lower it for a while.' },
    { en: 'The dosha and guna grid is modern teaching: sattvic Vata creative, rajasic Vata anxious, tamasic Vata fearful, and so on.' },
  ],
  quiz: [
    {
      id: '13.2-q1', kind: 'single', examEligible: true,
      prompt: { en: 'How many kinds of mind does Charaka describe, and how are they grouped?' },
      options: [
        { text: { en: 'Sixteen: seven sattvic, six rajasic and three tamasic' }, correct: true, why: { en: 'Right. Each kind is named after a being whose character it shares.' } },
        { text: { en: 'Three: one for each quality' }, correct: false, why: { en: 'The three qualities group the kinds; Charaka describes sixteen within them.' } },
        { text: { en: 'Seven: one for each body constitution' }, correct: false, why: { en: 'Seven is the number of body constitutions in Module 4; the mind has its own sixteen kinds.' } },
        { text: { en: 'Twenty: one for each physical quality' }, correct: false, why: { en: 'The twenty qualities of Module 2 describe matter, not kinds of mind.' } },
      ],
    },
    {
      id: '13.2-q2', kind: 'single', examEligible: true,
      prompt: { en: 'What does Charaka’s physician grade as superior, medium or inferior when examining the mind?' },
      options: [
        { text: { en: 'Its strength: how well it bears pain, fear and setbacks' }, correct: true, why: { en: 'Right. It tells the physician how much treatment the patient can bear, and how much support they need.' } },
        { text: { en: 'How clever the patient is' }, correct: false, why: { en: 'Strength of mind is steadiness under strain, not cleverness.' } },
        { text: { en: 'How religious the patient is' }, correct: false, why: { en: 'The grade is about how the mind bears trouble, not about belief.' } },
        { text: { en: 'Which of the sixteen kinds the mind belongs to' }, correct: false, why: { en: 'The sixteen kinds describe character; strength is graded separately, in three grades.' } },
      ],
    },
    {
      id: '13.2-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'The grid of sattvic, rajasic and tamasic Vata, Pitta and Kapha comes from the Charaka Samhita.' },
      answer: false,
      whyTrue: { en: 'Not so. The grid is modern teaching, popularised by David Frawley. Charaka gives the sixteen kinds of mind and the three grades of strength.' },
      whyFalse: { en: 'Right. It is modern teaching, popularised by David Frawley: a useful mirror, but not classical.' },
    },
    {
      id: '13.2-q4', kind: 'match',
      prompt: { en: 'Match each face of Vata to its quality.' },
      pairs: [
        { left: { en: 'Sattvic Vata' }, right: { en: 'Creative and adaptable' }, why: { en: 'Vata’s quickness, steered by clarity.' } },
        { left: { en: 'Rajasic Vata' }, right: { en: 'Anxious and restless' }, why: { en: 'Vata’s movement, stirred up by rajas.' } },
        { left: { en: 'Tamasic Vata' }, right: { en: 'Fearful and withdrawn' }, why: { en: 'Vata’s lightness, clouded by tamas.' } },
      ],
    },
    {
      id: '13.2-q5', kind: 'single',
      prompt: { en: 'Lakshmi and Susan have the same knee operation, but Susan is frightened and overwhelmed. What would an Ayurvedic physician take from this?' },
      options: [
        { text: { en: 'Her strength of mind is lower for now, so she needs more reassurance and explanation' }, correct: true, why: { en: 'Right. Grading strength of mind is about fitting care to the person.' } },
        { text: { en: 'Her knee must be worse than the scan shows' }, correct: false, why: { en: 'The surgeon found both knees the same; the difference lies in how each mind bears the strain.' } },
        { text: { en: 'She is a tamasic person and cannot change' }, correct: false, why: { en: 'Strength of mind is not fixed, and one hard week does not make anyone a type.' } },
        { text: { en: 'She should be treated exactly like Lakshmi' }, correct: false, why: { en: 'The point of grading the mind is to adjust care to each patient.' } },
      ],
    },
  ],
  introduces: ['manasa-prakriti', 'sattva-bala'],
  safety: ['mental-health'],
};
