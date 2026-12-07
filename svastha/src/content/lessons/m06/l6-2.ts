import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '6.2',
  module: 'm6',
  title: { en: 'Malas, the Three Wastes' },
  sa: { deva: 'मल', iast: 'mala' },
  minutes: 9,
  tags: ['classical', 'modern', 'research'],
  objectives: [
    { en: 'Name the three main wastes and the work each does while it is still in the body' },
    { en: 'Describe what healthy wastes look like, and how teachers read them by dosha' },
    { en: 'List Charaka’s thirteen natural urges, and explain why he warns against holding them back' },
  ],
  hook: {
    setting: 'global',
    art: 'school-clock',
    text: { en: 'Inês teaches a class of eight-year-olds in Lisbon. Between the morning bell, playground duty and parents at the gate, she often goes all day without a toilet break, and she drinks little so that she will not need one. By Friday she has a headache, a tight, bloated belly and has not opened her bowels for two days. Nothing is wrong with her food. Ayurveda would say she has been ignoring two of the body’s most important signals.' },
  },
  core: [
    { type: 'heading', text: { en: 'Waste with a job' } },
    {
      type: 'p',
      text: { en: 'In Lesson 6.1 each tissue gave off small by-products. Now come the three main [[mala|malas]]: [[purisha|stool]], [[mutra|urine]] and [[sveda|sweat]]. Ayurveda does not treat them as mere rubbish. While they are in the body each has work to do, and forming them well and letting them go on time is a sign of balance.' },
    },
    {
      type: 'table',
      caption: { en: 'The three wastes and their work' },
      columns: [{ en: 'Waste' }, { en: 'Its work while in the body' }],
      rows: [
        [{ en: '**Stool**, {sa|purīṣa}' }, { en: 'Gives the body support and firmness.' }],
        [{ en: '**Urine**, {sa|mūtra}' }, { en: 'Carries excess fluid out of the body.' }],
        [{ en: '**Sweat**, {sa|sveda}' }, { en: 'Holds moisture in the skin.' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'Vagbhata gives these jobs in the same chapter as the work of the tissues. Too little of a waste is a problem as well as too much: dry, scanty stools, very little urine, or skin that never sweats are all signs that something is out of balance.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 11 }],
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Sweat and heat' }, tags: ['modern'],
      text: { en: 'Modern physiology adds a job the classical list does not name: as sweat evaporates, it carries heat away. It is the body’s main way of cooling down in hot weather or during exercise.' },
    },
    { type: 'heading', text: { en: 'Reading your wastes' } },
    {
      type: 'p',
      text: { en: 'Ayurvedic practitioners still ask about stool, urine and sweat. Modern teachers, building on the classical descriptions, read them by dosha: dry and irregular for Vata, loose and hot for Pitta, heavy and slow for Kapha.' },
    },
    {
      type: 'diagram',
      id: 'waste-chart',
      alt: { en: 'A chart of the three wastes, stool, urine and sweat, as they look in balance and when Vata, Pitta or Kapha is high.' },
      longDesc: { en: 'A grid with three rows, stool, urine and sweat, and four columns: in balance, Vata, Pitta and Kapha. Stool: formed, easy and daily in balance; dry, hard and irregular with Vata; loose, frequent and hot with Pitta; heavy, sticky and slow with Kapha. Urine: pale straw and clear in balance; scanty and frequent with Vata; dark yellow and burning with Pitta; pale and cloudy with Kapha. Sweat: some, with heat or effort, in balance; little, with dry skin, with Vata; plenty and strong-smelling with Pitta; slow to start and clammy with Kapha. A note says the chart is modern teaching built on classical descriptions.' },
      caption: { en: 'Healthy and out-of-balance wastes by dosha: modern teaching built on classical descriptions.' },
    },
    {
      type: 'p',
      text: { en: 'Use the chart as a guide, not a test. People differ, and a change from your own normal tells you more than any chart can. Some changes are not about the doshas at all, and need a doctor: see the box at the end of this lesson.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Never hold back a natural urge' } },
    {
      type: 'p',
      text: { en: 'Charaka gives a whole chapter to the [[vega|natural urges]]. Thirteen, he says, should never be held back: the urges to pass urine, pass stool, release semen, pass wind, vomit, sneeze, belch, yawn, eat when hungry, drink when thirsty, cry, sleep, and breathe hard after exertion. For each he lists the troubles that follow if it is held back.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 7 }],
    },
    {
      type: 'p',
      text: { en: 'Most of these urges carry something down and out of the body, the work of [[apana-vayu|apana vayu]], the downward-moving Vata you met in Module 3. Holding them back turns that movement the wrong way, Charaka explains, and disturbs Vata. That is why the troubles he lists so often include headache, pain and wind rising upward.' },
    },
    {
      type: 'p',
      text: { en: 'The same chapter lists urges a wise person does hold back: greed, grief, fear, anger and the like. Ayurveda is not saying “do whatever you feel”. It separates the body’s needs, which should be met, from impulses of the mind, which can be restrained.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 7 }],
    },
    {
      type: 'callout', tone: 'note', title: { en: 'What modern medicine says' }, tags: ['research'],
      text: { en: 'Some of Charaka’s warnings have modern echoes. The NHS lists often ignoring the urge to go among the common causes of constipation.[^nhs-constipation] Doctors also warn against stifling a sneeze by pinching the nose and closing the mouth: in one reported case, it tore the back of a man’s throat.[^yang-2018] For most of the thirteen urges, though, the effects Charaka lists have not been studied.' },
    },
    { type: 'heading', text: { en: 'A healthy rhythm' } },
    {
      type: 'p',
      text: { en: 'Modern Ayurvedic teachers describe healthy elimination as a rhythm: a formed, easy stool once or twice a day, ideally soon after waking; pale straw-coloured urine several times a day; and a little sweat with heat or effort. Get to know your own rhythm, and notice when it changes.' },
    },
  ],
  interactives: [
    { id: 'natural-urges', prompt: { en: 'Go through Charaka’s thirteen urges one at a time, and pick what he says follows when each is held back. A modern note appears where research has something to add.' } },
  ],
  forYou: {
    vata: { en: 'Vata governs elimination, and when it runs high wastes tend to be dry and irregular: hard stools, little sweat, frequent small amounts of urine. Warm water, regular mealtimes and cooked food with some oil help. Never put off the urge to go.' },
    pitta: { en: 'Pitta tends to make wastes hot and plentiful: loose stools, strong-smelling sweat, dark urine in hot weather. Drink enough cool (not iced) water, and go easy on very spicy, sour and fried food.' },
    kapha: { en: 'Kapha tends to make wastes slow and heavy: sluggish mornings, sticky stools, sweat that is slow to start. Move early in the day and keep meals warm and light.' },
    dual: {
      VP: { en: 'As a Vata-Pitta type, your wastes may swing between dry and loose. Regular, warm meals that are not too spicy, and enough water, steady both.' },
      PK: { en: 'As a Pitta-Kapha type, watch for loose, hot stools in summer and slow, heavy ones in the cold. Fresh, light meals and daily movement suit both.' },
      VK: { en: 'As a Vata-Kapha type, your bowels may be both irregular and slow. Warm water on waking, warm cooked food and a morning walk help both.' },
    },
    tridoshic: { en: 'With all three doshas close, your rhythm is often steady. Notice which way it drifts with the seasons and with stress.' },
    unassessed: { en: 'Whatever your type, start by learning your own normal: how often, how easy, what colour. A change from that is more useful than any chart.' },
  },
  tryToday: {
    text: { en: 'Tomorrow morning, before breakfast, notice three things: did your bowels move, and how easily? What colour was your urine? Does your belly feel light or heavy? Do not judge; just notice. After a week you will know your own normal.' },
    minutes: 2,
    habit: { id: 'morning-check', label: { en: 'Notice my morning elimination' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Is holding back urges harmful?' },
        tradition: {
          text: { en: 'Each of the thirteen natural urges brings its own troubles if it is held back, because holding back disturbs Vata.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 7 }],
        },
        research: {
          text: { en: 'Some of it is borne out. The NHS lists often ignoring the urge to go among the common causes of constipation.[^nhs-constipation] A reported case shows the danger of stifling a sneeze with the nose pinched and the mouth closed.[^yang-2018] For most of the thirteen urges, though, the specific effects Charaka lists have not been studied, and a single case is not proof of a general rule.' },
          evidence: 'limited',
          refs: ['nhs-constipation', 'yang-2018'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'The three main wastes are stool, urine and sweat.' },
    { en: 'Each has work while in the body: stool gives support, urine carries away excess fluid, sweat holds moisture in the skin (Ashtanga Hridayam, Sutrasthana ch. 11).' },
    { en: 'Forming wastes well and letting them go on time is a sign of balance. A change from your own normal is worth noticing.' },
    { en: 'Charaka lists thirteen natural urges never to hold back, and urges of the mind, such as greed and anger, that should be restrained (Charaka Samhita, Sutrasthana ch. 7).' },
    { en: 'Blood in your stool or urine, or a change in your bowels that lasts three weeks or more, needs a doctor.' },
  ],
  quiz: [
    {
      id: '6.2-q1', kind: 'single', examEligible: true,
      prompt: { en: 'What are the three main malas?' },
      options: [
        { text: { en: 'Stool, urine and sweat' }, correct: true, why: { en: 'Right. These are the three main wastes of the body.' } },
        { text: { en: 'Vata, Pitta and Kapha' }, correct: false, why: { en: 'Those are the three doshas. The malas are the wastes.' } },
        { text: { en: 'Mucus, bile and ear wax' }, correct: false, why: { en: 'These are minor by-products of the tissues, from Lesson 6.1, not the three main wastes.' } },
        { text: { en: 'Plasma, blood and muscle' }, correct: false, why: { en: 'Those are the first three tissues, not wastes.' } },
      ],
    },
    {
      id: '6.2-q2', kind: 'match',
      prompt: { en: 'Match each waste to its work while it is in the body.' },
      pairs: [
        { left: { en: 'Stool' }, right: { en: 'Gives support and firmness' }, why: { en: 'Vagbhata says stool supports the body while it is held.' } },
        { left: { en: 'Urine' }, right: { en: 'Carries excess fluid out' }, why: { en: 'Urine removes the fluid the body does not need.' } },
        { left: { en: 'Sweat' }, right: { en: 'Holds moisture in the skin' }, why: { en: 'Sweat keeps the skin moist; modern physiology adds that it cools the body.' } },
      ],
    },
    {
      id: '6.2-q3', kind: 'multi', examEligible: true,
      prompt: { en: 'Which of these are among Charaka’s thirteen urges that should never be held back? Choose all that apply.' },
      options: [
        { text: { en: 'Sneezing' }, correct: true, why: { en: 'Yes. Charaka says holding back a sneeze brings headache, a stiff neck and weakened senses.' } },
        { text: { en: 'Yawning' }, correct: true, why: { en: 'Yes. Yawning is one of the thirteen.' } },
        { text: { en: 'Tears' }, correct: true, why: { en: 'Yes. Charaka includes the urge to cry.' } },
        { text: { en: 'Anger' }, correct: false, why: { en: 'No. Anger is one of the urges of the mind that Charaka says should be held back.' } },
        { text: { en: 'Greed' }, correct: false, why: { en: 'No. Greed, like anger, is an urge a wise person restrains.' } },
      ],
    },
    {
      id: '6.2-q4', kind: 'true-false',
      prompt: { en: 'Holding back the natural urges disturbs Pitta more than any other dosha.' },
      answer: false,
      whyTrue: { en: 'Not quite. Most urges carry something down and out, which is Vata’s work, so holding them back disturbs Vata.' },
      whyFalse: { en: 'Right. Holding back an urge turns Vata’s downward movement the wrong way, so it is Vata that is disturbed.' },
    },
    {
      id: '6.2-q5', kind: 'single',
      prompt: { en: 'Which of these changes needs a doctor rather than a change of diet?' },
      options: [
        { text: { en: 'Blood in your stool or urine, even once' }, correct: true, why: { en: 'Right. Blood in your stool or urine always needs to be checked by a doctor.' } },
        { text: { en: 'Slightly looser stools the day after a very spicy meal' }, correct: false, why: { en: 'A one-off change after a meal like that is common and usually settles on its own.' } },
        { text: { en: 'Darker urine on a hot day when you have drunk little' }, correct: false, why: { en: 'That is usually a sign you need to drink more. If it persists, or comes with other symptoms, see a doctor.' } },
        { text: { en: 'Sweating more in summer than in winter' }, correct: false, why: { en: 'That is the body cooling itself, exactly as it should.' } },
      ],
    },
  ],
  introduces: ['purisha', 'mutra', 'sveda', 'vega'],
  safety: ['waste-changes'],
};
