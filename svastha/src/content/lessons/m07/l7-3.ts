import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '7.3',
  module: 'm7',
  title: { en: 'How Practitioners Assess' },
  sa: { deva: 'परीक्षा', iast: 'parīkṣā' },
  minutes: 10,
  tags: ['classical', 'modern', 'research'],
  objectives: [
    { en: 'Name the three classical ways of examining a person, and the ten things Charaka assesses' },
    { en: 'List the eight parts of the eightfold examination, and say where it comes from' },
    { en: 'Know what to expect at a consultation with a qualified Ayurvedic doctor, and what to ask' },
  ],
  hook: {
    setting: 'global',
    art: 'clinic-desk',
    text: { en: 'Sofia, a nurse from Madrid, books a consultation at an Ayurvedic hospital in Kerala while on holiday, half expecting a massage and a cup of herbal tea. Instead Dr Lakshmi spends an hour with her. She asks about Sofia’s sleep, her bowels and her night shifts, looks at her tongue and eyes, presses gently on her belly, feels her pulse for a long time and checks her blood pressure. “That is more questions than I get at home,” Sofia says. What was the doctor looking for?' },
  },
  core: [
    { type: 'heading', text: { en: 'Looking, touching, asking' } },
    {
      type: 'p',
      text: { en: 'Vagbhata names three ways to examine a person: [[darshana|looking]], [[sparshana|touching]] and asking, the [[prashna|questioning]] you met in Module 4. Every other method is a refinement of these three.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
    },
    {
      type: 'p',
      text: { en: 'Looking takes in the skin, eyes, tongue, build and the way a person moves. Touching feels for warmth, moisture, swelling and the pulse. Asking covers everything the eye and hand cannot reach: the story of the complaint, digestion, sleep, habits and mood, and what makes it better or worse.' },
    },
    { type: 'heading', text: { en: 'Charaka’s ten questions about the patient' } },
    {
      type: 'p',
      text: { en: 'Before treating, Charaka asks the physician to assess ten things, the [[dashavidha-pariksha|tenfold examination]] you met in Lesson 4.4. Only one of the ten is the disorder itself. The rest describe the person who has it, because the aim is to judge how much treatment this person can bear, not just to name what is wrong.' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 8 }],
    },
    {
      type: 'table',
      caption: { en: 'Charaka’s tenfold examination' },
      columns: [{ en: 'What is assessed' }, { en: 'What it tells the physician' }],
      rows: [
        [{ en: 'Constitution, {sa|prakṛti}' }, { en: 'Who the person is by nature' }],
        [{ en: 'The disorder, {sa|vikṛti}' }, { en: 'What has gone wrong, and how strongly' }],
        [{ en: 'Quality of the tissues, {sa|sāra}' }, { en: 'Which tissues are strongest' }],
        [{ en: 'Build, {sa|saṃhanana}' }, { en: 'How compact and sturdy the body is' }],
        [{ en: 'Body proportions, {sa|pramāṇa}' }, { en: 'Measurements, and how well they fit together' }],
        [{ en: 'What suits the person, {sa|sātmya}' }, { en: 'The foods and habits they are used to' }],
        [{ en: 'Strength of mind, {sa|sattva}' }, { en: 'How well they bear pain and strain' }],
        [{ en: 'Capacity for food, {sa|āhāra-śakti}' }, { en: 'How much they can eat and digest' }],
        [{ en: 'Capacity for exercise, {sa|vyāyāma-śakti}' }, { en: 'How much exertion they can take' }],
        [{ en: 'Age, {sa|vayas}' }, { en: 'Childhood, middle life or old age' }],
      ],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The eightfold examination' } },
    {
      type: 'p',
      text: { en: 'Many centuries later, a seventeenth-century work called the Yogaratnakara, by an author whose name is lost, set out the [[ashtavidha-pariksha|eightfold examination]] that Ayurvedic doctors still learn: pulse, urine, stool, tongue, voice, touch, eyes and overall appearance. It is practical: eight things a physician can check at the bedside in a few minutes.' },
    },
    {
      type: 'diagram',
      id: 'eight-exams',
      alt: { en: 'The eightfold examination as eight small pictures: pulse, urine, stool, tongue, voice, touch, eyes and overall appearance.' },
      longDesc: { en: 'Eight panels in two columns, each labelled in English and Sanskrit. Pulse: three fingertips on a wrist. Urine: a glass with a drop of oil on the surface. Stool: a bowl of water. Tongue: a face with the tongue out. Voice: sound waves from a speaking mouth. Touch: a hand resting on a forehead. Eyes: an open eye. Overall appearance: a standing figure.' },
      caption: { en: 'The eightfold examination, {sa|aṣṭavidha parīkṣā}, from the Yogaratnakara.' },
    },
    {
      type: 'p',
      text: { en: 'Some of the eight have their own traditions. For urine, the Yogaratnakara describes dropping a little sesame oil onto a sample and reading how it spreads. Pulse reading has become the best known of all, and Lesson 7.4 looks at it closely. But the eight are meant to be read together, with the questions and the ten points above, never one at a time.' },
    },
    { type: 'heading', text: { en: 'At a consultation today' } },
    {
      type: 'p',
      text: { en: 'In India, Ayurvedic doctors study for five and a half years, including a year’s internship, for a Bachelor of Ayurvedic Medicine and Surgery (BAMS), and must be registered to practise. A national commission sets the standards for their training.' },
    },
    {
      type: 'steps',
      steps: [
        { title: { en: 'A long conversation' }, text: { en: 'Your health history, digestion, appetite, sleep, bowels, energy, mood, food and daily routine. A first visit is often longer than a typical doctor’s appointment.' } },
        { title: { en: 'An examination' }, text: { en: 'Pulse, tongue, eyes and skin. Many practitioners also check your blood pressure and read your test reports.' } },
        { title: { en: 'An assessment' }, text: { en: 'Your constitution, and what is out of balance now.' } },
        { title: { en: 'Advice' }, text: { en: 'Food, routine and sleep first; sometimes herbal preparations or therapies.' } },
        { title: { en: 'Follow-up' }, text: { en: 'Further visits to see what has changed, and to adjust the advice.' } },
      ],
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Questions worth asking' },
      text: { en: 'Where did you train, and are you registered? What is each product for, and has it been tested for heavy metals? How does this fit with the medicines I take, and should my doctor know?' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Outside India' }, tags: ['modern'],
      text: { en: 'Rules differ from country to country. In the United States, for example, no state requires Ayurvedic practitioners to be licensed.[^nccih-ayurveda] Wherever you are, ask where a practitioner trained and whether they belong to a professional body that sets standards.' },
    },
    {
      type: 'p',
      text: { en: 'Whoever you see, tell them about every medicine and supplement you take, and tell your own doctor what they suggest. A good practitioner will want to work alongside your doctor, not instead of them.' },
    },
  ],
  interactives: [
    { id: 'consultation-walkthrough', prompt: { en: 'Flip through the eight examinations. Each card shows what the practitioner looks for, why it matters, and a modern note. The last card shows what a consultation is like today.' } },
  ],
  forYou: {
    vata: { en: 'A practitioner may find signs of Vata in a thin, quick pulse, a dry or cracked tongue, cool, dry skin and a quick voice. If your Vata runs high, expect questions about sleep, bowels, worry and routine.' },
    pitta: { en: 'A practitioner may find signs of Pitta in a strong pulse, a reddish tongue, warm, moist skin and a sharp, clear voice. Expect questions about appetite, acid, temper and how much heat you feel.' },
    kapha: { en: 'A practitioner may find signs of Kapha in a slow, full pulse, a pale, coated tongue, cool, smooth skin and a deep, steady voice. Expect questions about energy, weight, mucus and sleep.' },
    dual: {
      VP: { en: 'As a Vata-Pitta type, expect questions about both your nerves and your digestion: sleep and worry as well as acid and temper.' },
      PK: { en: 'As a Pitta-Kapha type, expect questions about heat and heaviness: appetite and acid, and energy and mucus.' },
      VK: { en: 'As a Vata-Kapha type, expect questions about cold and slowness: circulation, bowels, energy and mucus.' },
    },
    tridoshic: { en: 'With balanced doshas, a practitioner looks for whichever one is out of line right now: your present state, not your nature.' },
    unassessed: { en: 'If you see a practitioner, take your results from the assessment in Module 4 and a list of your medicines. They make the conversation quicker and safer.' },
  },
  tryToday: {
    text: { en: 'Write a one-page health summary you could take to any practitioner: your main concerns, all your medicines and supplements, your sleep, digestion and bowel habits, your energy, and your Module 4 results if you have them. It takes ten minutes and makes any consultation, Ayurvedic or not, more useful.' },
    minutes: 10,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Do practitioners agree with one another?' },
        tradition: {
          text: { en: 'A skilled physician can judge a person’s constitution and imbalance by careful examination of the patient.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'vimana', chapter: 8 }],
        },
        research: {
          text: { en: 'In one study, fifteen Ayurvedic doctors assessed the same volunteers. Their agreement with one another was only fair for constitution, and slight for pulse and tongue.[^kurande-interrater-2013] A single small study cannot settle the question, but it suggests that assessments vary from one practitioner to the next.' },
          evidence: 'limited',
          refs: ['kurande-interrater-2013'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'The three classical ways to examine are looking, touching and asking (Ashtanga Hridayam, Sutrasthana ch. 1).' },
    { en: 'Charaka’s tenfold examination judges the person as well as the disorder: constitution, strength of mind, capacity for food and exercise, age and more (Charaka Samhita, Vimana Sthana ch. 8).' },
    { en: 'The eightfold examination of pulse, urine, stool, tongue, voice, touch, eyes and appearance comes from the much later Yogaratnakara.' },
    { en: 'In India, Ayurvedic doctors hold a BAMS degree and must be registered. Elsewhere the rules vary, so ask about training.' },
    { en: 'Tell any practitioner about your medicines, and tell your doctor what they suggest.' },
  ],
  quiz: [
    {
      id: '7.3-q1', kind: 'multi', examEligible: true,
      prompt: { en: 'Which of these are part of the eightfold examination? Choose all that apply.' },
      options: [
        { text: { en: 'Pulse' }, correct: true, why: { en: 'Yes. The pulse comes first in the list.' } },
        { text: { en: 'Tongue' }, correct: true, why: { en: 'Yes. Its colour, coating and cracks are all read.' } },
        { text: { en: 'Voice' }, correct: true, why: { en: 'Yes. The voice and way of speaking are one of the eight.' } },
        { text: { en: 'A blood test' }, correct: false, why: { en: 'Blood tests are modern. Many Ayurvedic doctors use them today, but they are not among the eight.' } },
        { text: { en: 'A horoscope' }, correct: false, why: { en: 'No. The eight examine the body, not the stars.' } },
      ],
    },
    {
      id: '7.3-q2', kind: 'single', examEligible: true,
      prompt: { en: 'Where does the eightfold examination come from?' },
      options: [
        { text: { en: 'The Yogaratnakara, a seventeenth-century work' }, correct: true, why: { en: 'Right. It came many centuries after Charaka and Sushruta.' } },
        { text: { en: 'The Charaka Samhita' }, correct: false, why: { en: 'Charaka gives the tenfold examination of the patient. The eightfold list comes much later.' } },
        { text: { en: 'The Rig Veda' }, correct: false, why: { en: 'The Vedas speak of healing, but not of this examination.' } },
        { text: { en: 'A modern textbook' }, correct: false, why: { en: 'It is centuries old, though modern textbooks teach it.' } },
      ],
    },
    {
      id: '7.3-q3', kind: 'match',
      prompt: { en: 'Match each classical way of examining to what it covers.' },
      pairs: [
        { left: { en: 'Looking' }, right: { en: 'Skin, eyes, tongue, build and movement' }, why: { en: 'Observation takes in everything that can be seen.' } },
        { left: { en: 'Touching' }, right: { en: 'Warmth, moisture, swelling and the pulse' }, why: { en: 'Touch finds what the eye cannot: temperature, texture and the pulse.' } },
        { left: { en: 'Asking' }, right: { en: 'History, digestion, sleep, habits and mood' }, why: { en: 'Questioning covers what neither eye nor hand can reach.' } },
      ],
    },
    {
      id: '7.3-q4', kind: 'true-false',
      prompt: { en: 'Charaka’s tenfold examination is only about naming the disease.' },
      answer: false,
      whyTrue: { en: 'No. Only one of the ten is the disorder. The rest are about the person: constitution, strength of mind, capacity for food and exercise, age. They decide how much treatment the person can bear.' },
      whyFalse: { en: 'Right. Only one of the ten, the disorder, is about the disease itself. The rest describe the person who has it.' },
    },
    {
      id: '7.3-q5', kind: 'single',
      prompt: { en: 'You are seeing an Ayurvedic practitioner for the first time, and you take blood-pressure tablets. What should you do?' },
      options: [
        { text: { en: 'Tell the practitioner about the tablets, and tell your doctor what they suggest' }, correct: true, why: { en: 'Right. Both need the full picture, because herbs can interact with medicines.' } },
        { text: { en: 'Stop the tablets so the herbs can work' }, correct: false, why: { en: 'Never stop a prescribed medicine without your doctor’s advice.' } },
        { text: { en: 'Keep the tablets quiet so the practitioner is not biased' }, correct: false, why: { en: 'A good practitioner needs to know what you take. Leaving it out could be dangerous.' } },
        { text: { en: 'Mention them only if the practitioner asks' }, correct: false, why: { en: 'Bring them up yourself. It is too important to leave to chance.' } },
      ],
    },
  ],
  introduces: ['ashtavidha-pariksha', 'darshana', 'sparshana'],
  safety: ['herbal-products', 'see-a-doctor'],
};
