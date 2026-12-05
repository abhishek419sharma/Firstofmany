import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '1.3',
  module: 'm1',
  title: { en: 'Two Aims and the Meaning of Health' },
  sa: { deva: 'स्वस्थ', iast: 'svastha' },
  minutes: 9,
  tags: ['classical', 'research'],
  objectives: [
    { en: 'Name Ayurveda’s two aims' },
    { en: 'Explain each part of Sushruta’s definition of health' },
    { en: 'Notice which part of your own health needs attention first' },
  ],
  hook: {
    setting: 'india',
    art: 'report-card',
    text: { en: 'Priya’s yearly blood test comes back from the clinic in Pune: “all normal”. Yet she wakes up tired, feels bloated after lunch and snaps at her colleagues by evening. Is she healthy?' },
  },
  core: [
    { type: 'heading', text: { en: 'Two aims, in order' } },
    { type: 'p', text: { en: 'Charaka states the purpose of Ayurveda plainly:' } },
    {
      type: 'verse',
      deva: 'प्रयोजनं चास्य स्वस्थस्य स्वास्थ्यरक्षणमातुरस्य विकारप्रशमनं च ।',
      iast: 'prayojanaṃ cāsya svasthasya svāsthyarakṣaṇam āturasya vikārapraśamanaṃ ca |',
      translation: { en: 'Its purpose is to protect the health of the healthy, and to relieve the illness of the sick.' },
      source: { text: 'charaka', sthana: 'sutra', chapter: 30 },
      translator: 'Plain-English rendering for this course',
    },
    {
      type: 'p',
      text: { en: 'Notice the order. **Protecting health comes first**; treating illness comes second. Most of this course is about the first aim: staying well, and noticing early when you are drifting away from it.' },
    },
    { type: 'p', text: { en: 'So what does being well look like? Sushruta gives the classic answer, a definition of the healthy person, [[svastha]]:' } },
    {
      type: 'verse',
      deva: 'समदोषः समाग्निश्च समधातुमलक्रियः ।\nप्रसन्नात्मेन्द्रियमनाः स्वस्थ इत्यभिधीयते ॥',
      iast: 'samadoṣaḥ samāgniś ca samadhātumalakriyaḥ |\nprasannātmendriyamanāḥ svastha ity abhidhīyate ||',
      translation: { en: 'One whose doshas are balanced, whose digestive fire is balanced, whose tissues and wastes work in balance, and whose self, senses and mind are clear and content, is called healthy ({sa|svastha}).' },
      source: { text: 'sushruta', sthana: 'sutra', chapter: 15 },
      translator: 'Plain-English rendering for this course',
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The definition, phrase by phrase' } },
    {
      type: 'p',
      text: { en: 'Each part of the first line begins with [[sama]], “balanced” or “even”. The second line turns from the body to the inner life.' },
    },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Balanced doshas' }, text: { en: 'The three [[dosha|doshas]], the forces of movement, transformation and structure, are each in their own balance. You meet them in lesson 1.4 and properly in Module 3.' } },
        { title: { en: 'Balanced agni' }, text: { en: '[[agni]], the digestive fire, is neither too weak nor too fierce. It sits at the centre of the definition, and Ayurveda traces many problems back to digestion (Module 5).' } },
        { title: { en: 'Balanced tissues and wastes' }, text: { en: 'The body’s tissues ([[dhatu]]) are well nourished, and its wastes ([[mala]]) leave regularly (Module 6).' } },
        { title: { en: 'A clear, content self, senses and mind' }, text: { en: 'The self, the senses and the mind ([[manas]]) are [[prasanna]]: clear, calm and content. Health includes how you feel, not only how your body works (Module 13).' } },
        { title: { en: 'Called svastha' }, text: { en: 'Put together, this is [[svastha]], “established in oneself”: steady in your own nature. This course takes its name from that word.' } },
      ],
    },
    {
      type: 'diagram',
      id: 'health-verse-map',
      alt: { en: 'Sushruta’s two-line verse, with each phrase linked to one segment of a six-part mandala.' },
      longDesc: { en: 'A mandala of six numbered segments, with the verse below it split into six numbered phrases; each number marks a phrase and its segment. The outer ring, the body, holds 1 balanced doshas ({sa|samadoṣaḥ}), 2 balanced agni ({sa|samāgniḥ}) and 3 balanced tissues and wastes ({sa|samadhātumalakriyaḥ}). The inner ring, the inner life, holds 4 a clear, content self, 5 clear senses and 6 a clear, calm mind (together, {sa|prasannātmendriyamanāḥ}). At the centre is the word {sa|svastha}, healthy.' },
      caption: { en: 'Sushruta’s verse, mapped onto the Health Mandala you can explore next.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Health is a balance you return to' },
      text: { en: 'Sushruta does not describe someone who is never ill. Everyone drifts out of balance at times. Health is the ability to stay close to balance and to come back to it, and it includes contentment.' },
      tags: ['classical'],
    },
  ],
  interactives: [
    { id: 'health-mandala', prompt: { en: 'Tap each part of the mandala to see what it means, a sign you might notice day to day, and where the course teaches it.' } },
  ],
  forYou: {
    vata: { en: 'Steadiness is your foundation. Regular meals and regular bedtimes do more than anything else to keep your doshas balanced.' },
    pitta: { en: 'You may judge your health by what you achieve. Sushruta’s last line, a clear and content self, senses and mind, is a reminder that rest and pleasure count too.' },
    kapha: { en: 'Your natural steadiness is a gift. Keep your [[agni]] bright with a light breakfast and daily movement, so that steady never turns into sluggish.' },
    unassessed: { en: 'Read the definition once more and ask which phrase feels least true for you today. Whatever your constitution, that is a good place to start.' },
  },
  tryToday: {
    text: { en: 'Tonight, give yourself a score from 1 to 5 for each part of Sushruta’s definition: how steady you feel, how well you digest, how regular your body is, and how clear and content your mind is. Your lowest score is where this course can help you start.' },
    minutes: 5,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Health is more than the absence of disease' },
        tradition: {
          text: { en: 'Health is a balanced body together with a clear, content self, senses and mind.' },
          tags: ['classical'],
          cite: [{ text: 'sushruta', sthana: 'sutra', chapter: 15 }],
        },
        research: {
          text: { en: 'The World Health Organization’s constitution likewise defines health as complete physical, mental and social well-being, not merely the absence of disease.[^who-constitution] Long-term observational studies link positive well-being with lower mortality,[^chida-steptoe-2008] though an association is not proof that one causes the other.' },
          evidence: 'moderate',
          refs: ['who-constitution', 'chida-steptoe-2008'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Ayurveda’s first aim is to protect the health of the healthy; the second is to relieve illness.' },
    { en: 'Sushruta calls the healthy person svastha, “established in oneself”.' },
    { en: 'Health means balanced doshas, agni, tissues and wastes, with a clear, content self, senses and mind.' },
    { en: 'Agni, the digestive fire, sits at the centre of the definition.' },
    { en: 'Health is a balance you keep returning to, not never falling ill.' },
  ],
  quiz: [
    {
      id: '1.3-q1', kind: 'single', examEligible: true,
      prompt: { en: 'According to Charaka, what are Ayurveda’s two aims?' },
      options: [
        { text: { en: 'Protect the health of the healthy, and relieve the illness of the sick' }, correct: true, why: { en: 'Charaka puts prevention first and treatment second.' } },
        { text: { en: 'Cure every disease and extend life to 100 years' }, correct: false, why: { en: 'No classical text promises to cure everything.' } },
        { text: { en: 'Balance the doshas through a vegetarian diet' }, correct: false, why: { en: 'Diet is one tool, not the aim, and the classical texts include meat in their diets.' } },
        { text: { en: 'Prevent ageing' }, correct: false, why: { en: 'Rejuvenation is one of the eight branches, not the purpose of the whole system.' } },
      ],
    },
    {
      id: '1.3-q2', kind: 'single', examEligible: true,
      prompt: { en: 'Which of these is **not** part of Sushruta’s definition of health?' },
      options: [
        { text: { en: 'Balanced doshas' }, correct: false, why: { en: 'That is the very first phrase.' } },
        { text: { en: 'Balanced agni' }, correct: false, why: { en: 'The digestive fire is named explicitly.' } },
        { text: { en: 'A clear, content self, senses and mind' }, correct: false, why: { en: 'That is the second line of the verse.' } },
        { text: { en: 'Never falling ill' }, correct: true, why: { en: 'Health is the ability to stay in balance and return to it; falling ill sometimes is normal.' } },
      ],
    },
    {
      id: '1.3-q3', kind: 'single',
      prompt: { en: 'What does {sa|svastha} literally mean?' },
      options: [
        { text: { en: 'Established in oneself' }, correct: true, why: { en: '{sa|Sva}, one’s own self, and {sa|stha}, standing or established.' } },
        { text: { en: 'Free of all disease' }, correct: false, why: { en: 'The definition is about balance, not the absence of every illness.' } },
        { text: { en: 'Having a strong body' }, correct: false, why: { en: 'Strength may follow, but the word is about being settled in yourself.' } },
        { text: { en: 'Following the rules' }, correct: false, why: { en: 'Good conduct helps, but that is not what the word means.' } },
      ],
    },
    {
      id: '1.3-q4', kind: 'multi',
      prompt: { en: 'Priya’s blood tests are normal, but she is tired, bloated after lunch and irritable by evening. By Sushruta’s definition, which parts of her health need attention? Choose all that apply.' },
      options: [
        { text: { en: 'Agni, her digestion' }, correct: true, why: { en: 'Bloating after meals points to digestion.' } },
        { text: { en: 'A clear, content mind' }, correct: true, why: { en: 'Irritability by evening suggests her mind is not calm and content.' } },
        { text: { en: 'Balanced doshas' }, correct: true, why: { en: 'Tiredness and irritability are typical signs that a dosha is out of balance; later modules show how to tell which.' } },
        { text: { en: 'None: normal blood tests mean she is healthy' }, correct: false, why: { en: 'Sushruta’s definition is broader than test results.' } },
      ],
    },
    {
      id: '1.3-q5', kind: 'true-false',
      prompt: { en: 'In Ayurveda, agni sits at the centre of health.' },
      answer: true,
      whyTrue: { en: 'Yes. Sushruta names balanced agni in the definition itself, and Ayurveda traces many problems back to digestion.' },
      whyFalse: { en: 'Not so. Balanced agni is named in the definition itself, and much of Ayurveda starts with digestion.' },
    },
  ],
  introduces: ['svastha', 'sama', 'dosha', 'agni', 'dhatu', 'mala', 'prasanna', 'manas'],
};
