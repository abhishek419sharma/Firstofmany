import type { Lesson } from '../../schema';

/** Charaka, Vimanasthana ch. 8: the three ways of gaining knowledge, study, teaching and discussion with experts. */
const CH_VI_8 = { text: 'charaka', sthana: 'vimana', chapter: 8 } as const;

export const lesson: Lesson = {
  id: '19.4',
  module: 'm19',
  title: { en: 'Final Exam and Certificate' },
  minutes: 12,
  tags: ['modern'],
  objectives: [
    { en: 'Take the final exam across all seven levels, and learn from every explanation' },
    { en: 'Explain what your certificate of completion does and does not mean' },
    { en: 'Know how to find a qualified practitioner and where to read further' },
  ],
  hook: {
    setting: 'india',
    art: 'framed-degree',
    text: { en: 'In Meera’s family home in Kochi, her grandfather’s BAMS degree hangs in a frame beside the door of his old consulting room: five and a half years of study, the last of them in hospital wards. Meera has just finished an online course in Ayurveda, in a few months of evenings. She is proud of it, and her grandfather is too. But as she looks at the frame, she wonders: what would her own certificate mean?' },
  },
  core: [
    { type: 'heading', text: { en: 'The final exam' } },
    {
      type: 'p',
      text: { en: 'The exam has 40 questions drawn from every level of the course, in proportion to its lessons: 8 from Foundations, 6 from Inner Workings, 7 from Food as Medicine, 4 from Rhythms of Life, 6 from Energy, Mind and the Subtle Body, 7 from Practices and Remedies and 2 from Integration. You need 28 right, 70%, to pass. There is no clock. Each new attempt draws a fresh set, leaving out the questions you saw last time where it can, and the results explain every answer, right or wrong.' },
    },
    {
      type: 'p',
      text: { en: 'Treat it as one more way of learning. Charaka names three ways of gaining knowledge: study, teaching, and discussion with those who know the subject. Modern research adds a fourth that suits an exam: students who were tested on what they had read remembered more a week later than students who simply read it again.[^roediger-2006]' },
      cite: [CH_VI_8],
    },
    { type: 'heading', text: { en: 'What your certificate means' } },
    {
      type: 'p',
      text: { en: 'Pass, and you can make a certificate of completion with your name, the date and a serial number, and download it as an image or print it. Be clear about what it is: a record that you completed an educational course. It is not a professional or medical qualification, it does not make anyone a practitioner, and it should never be shown as one. There is no verification server: the serial is made on your own device from the date and your name, and the course keeps no list of who has passed.' },
    },
    {
      type: 'diagram',
      id: 'certificate-parts',
      alt: { en: 'The certificate, with its parts labelled: the title, your name, what you completed, the date, the serial, the seal and the line saying it is not a professional or medical qualification.' },
      longDesc: { en: 'A landscape certificate with a lotus seal at the top. Labels point to its parts: the title, Certificate of completion; your name in large letters; what you completed, Svastha, seven levels, 19 modules and 83 lessons, with the final exam; the date; a serial made on your device; the seal; and, along the bottom, the line: Svastha is an educational course; this is not a professional or medical qualification.' },
      caption: { en: 'A record of learning, not a licence to practise.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Who is a qualified practitioner?' } },
    {
      type: 'p',
      text: { en: 'In India, an Ayurvedic doctor studies for five and a half years, including a year’s internship, for a BAMS degree (Bachelor of Ayurvedic Medicine and Surgery), and many go on to an MD in Ayurveda. Education and practice are regulated by the National Commission for Indian System of Medicine,[^ncism] and doctors register with a state board. Outside India the rules differ from country to country, and in many there are none: ask any practitioner about their training and registration, and keep your own doctor informed.' },
    },
    {
      type: 'list',
      items: [
        { en: '**See a qualified practitioner** for any illness, for anything stronger than kitchen herbs, and before any purifying treatment.' },
        { en: '**See your own doctor** first for new, severe or lasting symptoms, in pregnancy, and before changing any medicine.' },
        { en: '**Be wary of anyone** who promises to treat everything, sells you their own products at the first visit, or tells you to stop a medicine.' },
      ],
    },
    { type: 'heading', text: { en: 'Where to go next' } },
    {
      type: 'list',
      items: [
        { en: '**Keep your plan alive.** Look at it again at each change of season: the plan generator follows the season, and the habit tracker shows what has stuck.' },
        { en: '**Keep your flashcards going.** A few minutes a day keeps the course in memory.' },
        { en: '**Read the classics in translation.** Priyavrat Sharma’s Charaka Samhita,[^sharma-caraka] K. R. Srikantha Murthy’s Ashtanga Hridayam[^murthy-ashtanga-hridayam] and Dominik Wujastyk’s The Roots of Ayurveda,[^wujastyk-roots] a readable selection, are listed with the course’s other sources.' },
        { en: '**Share one thing.** Cook a kitchari for a friend, or show someone the dosha clock. Teaching, says Charaka, is itself a way of learning.' },
      ],
    },
  ],
  interactives: [
    { id: 'final-exam', prompt: { en: 'Forty questions, one at a time, from every level. Answer each and move on; your answers are kept in this tab until you finish. The results explain every question.' } },
    { id: 'certificate', prompt: { en: 'Once you have passed, enter your name to make your certificate of completion, then download it as a PNG or print it as a PDF.' } },
  ],
  forYou: {
    vata: { en: 'Take the exam in a quiet half hour, warm and fed, rather than squeezed between other things. If your attention drifts, stop: your answers are kept until you finish.' },
    pitta: { en: 'It is a check of your learning, not a contest. Read the explanations for the questions you got right as well; that is where the deepest learning is.' },
    kapha: { en: 'Do not wait until you feel completely ready. Start it today: the results show exactly what to revise, and a retake is always there.' },
    unassessed: { en: 'The exam covers the whole course, including Module 4. Take the Quick Dosha Quiz if you have not: it makes the course and your plan yours.' },
  },
  tryToday: {
    text: { en: 'Before the exam, spend five minutes with your flashcards, then open the concept map in Lesson 19.1, choose the topic you feel least sure of and read its lessons’ key takeaways again.' },
    minutes: 10,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Testing as learning' },
        tradition: {
          text: { en: 'Knowledge grows through study, teaching and discussion with those who know the subject.' },
          tags: ['classical'],
          cite: [CH_VI_8],
        },
        research: {
          text: { en: 'Students tested on a passage remembered more of it a week later than students who reread it.' },
          evidence: 'moderate',
          refs: ['roediger-2006'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'The final exam has 40 questions from all seven levels; 28 right, 70%, passes, and each retake draws a fresh set.' },
    { en: 'The certificate records that you completed an educational course: it is not a professional or medical qualification.' },
    { en: 'In India, a qualified Ayurvedic doctor holds a BAMS degree and is registered under NCISM; elsewhere, ask about training and registration.' },
    { en: 'Keep learning: review your plan each season, keep up your flashcards and read the classics in translation.' },
  ],
  quiz: [
    {
      id: '19.4-q1', kind: 'single',
      prompt: { en: 'What does the Svastha certificate of completion show?' },
      options: [
        { text: { en: 'That you completed an educational course in Ayurveda' }, correct: true, why: { en: 'Right, and no more than that.' } },
        { text: { en: 'That you are qualified to treat patients' }, correct: false, why: { en: 'It is not a professional or medical qualification.' } },
        { text: { en: 'That you are registered with NCISM' }, correct: false, why: { en: 'Registration follows a recognised degree such as BAMS.' } },
        { text: { en: 'That a server has verified your result' }, correct: false, why: { en: 'There is no verification server: the serial is made on your device.' } },
      ],
    },
    {
      id: '19.4-q2', kind: 'single',
      prompt: { en: 'What is the standard degree of an Ayurvedic doctor in India?' },
      options: [
        { text: { en: 'BAMS, Bachelor of Ayurvedic Medicine and Surgery' }, correct: true, why: { en: 'Right: five and a half years, including a year’s internship.' } },
        { text: { en: 'A weekend certificate in Ayurvedic massage' }, correct: false, why: { en: 'Useful for massage, but not a medical qualification.' } },
        { text: { en: 'A yoga teacher training' }, correct: false, why: { en: 'Yoga teaching is a different field.' } },
        { text: { en: 'This course’s certificate' }, correct: false, why: { en: 'An educational course does not qualify anyone to practise.' } },
      ],
    },
    {
      id: '19.4-q3', kind: 'true-false',
      prompt: { en: 'A practitioner who tells you to stop a prescribed medicine and take only their own products is following good practice.' },
      answer: false,
      whyTrue: { en: 'That is a warning sign. Never stop a prescribed medicine without your own doctor.' },
      whyFalse: { en: 'Right: that is a warning sign. Never stop a prescribed medicine without your own doctor.' },
    },
    {
      id: '19.4-q4', kind: 'multi',
      prompt: { en: 'When should you see a qualified practitioner or your own doctor rather than rely on self-care?' },
      options: [
        { text: { en: 'For any illness, or new, severe or lasting symptoms' }, correct: true, why: { en: 'Yes: self-care is for everyday balance.' } },
        { text: { en: 'Before any purifying treatment' }, correct: true, why: { en: 'Yes: purification only with a qualified doctor.' } },
        { text: { en: 'Before taking anything stronger than kitchen herbs' }, correct: true, why: { en: 'Yes: and tell your doctor what you take.' } },
        { text: { en: 'Before drinking a cup of warm water in the morning' }, correct: false, why: { en: 'Everyday habits like this are safe self-care for most people.' } },
      ],
    },
    {
      id: '19.4-q5', kind: 'single',
      prompt: { en: 'You fail the final exam with 25 of 40. What happens next?' },
      options: [
        { text: { en: 'Read the explanations, revise, and retake it with a fresh draw any time' }, correct: true, why: { en: 'Right: there is no limit on retakes, and each draws a fresh set of questions.' } },
        { text: { en: 'You must start the whole course again' }, correct: false, why: { en: 'Your progress is kept; just revise and retake.' } },
        { text: { en: 'You can never get the certificate' }, correct: false, why: { en: 'Pass any attempt and the certificate is yours.' } },
        { text: { en: 'You must wait a month' }, correct: false, why: { en: 'You can retake it straight away, though a little revision first helps.' } },
      ],
    },
  ],
  introduces: [],
};
