import type { Lesson } from '../../schema';

/** Charaka, Sutrasthana ch. 13: oleation, three to seven days by the nature of the bowel. */
const CH_SU_13 = { text: 'charaka', sthana: 'sutra', chapter: 13 } as const;
/** Charaka, Sutrasthana ch. 14: sweating therapy. */
const CH_SU_14 = { text: 'charaka', sthana: 'sutra', chapter: 14 } as const;
/** Charaka, Siddhisthana ch. 2: who is fit and who is unfit for each purifying therapy. */
const CH_SI_2 = { text: 'charaka', sthana: 'siddhi', chapter: 2 } as const;
/** Charaka, Siddhisthana ch. 6: the complications of emesis and purgation. */
const CH_SI_6 = { text: 'charaka', sthana: 'siddhi', chapter: 6 } as const;
/** Ashtanga Hridayam, Sutrasthana ch. 1: basti, purgation and emesis, the best therapies for Vata, Pitta and Kapha. */
const AH_SU_1 = { text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 } as const;

export const lesson: Lesson = {
  id: '18.2',
  module: 'm18',
  title: { en: 'Panchakarma: An Educational Overview' },
  sa: { deva: 'पञ्चकर्म', iast: 'pañcakarma' },
  minutes: 12,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Describe the three phases of panchakarma and what happens in each' },
    { en: 'Name the five main therapies and the dosha each is chiefly for' },
    { en: 'Know who should not have panchakarma, and how to choose a properly supervised centre' },
  ],
  hook: {
    setting: 'india',
    art: 'treatment-room',
    text: { en: 'In a clinic in Thrissur, Dr Menon reads the form Lena filled in online: two weeks of “panchakarma”, booked months ago with her flights. Then she asks about the tablets in Lena’s bag. Lena had not thought her blood pressure medicine mattered. “It matters,” says Dr Menon, “and so does everything else about you. We decide on the treatment after I have examined you, not before.”' },
  },
  core: [
    { type: 'heading', text: { en: 'Five actions in three phases' } },
    {
      type: 'p',
      text: { en: '[[panchakarma|Pañcakarma]] means “five actions”. Charaka’s five are therapeutic vomiting, purging, two kinds of enema, one of herbal decoction and one of oil, and nasal therapy. Sushruta counts the enemas once and adds bloodletting. Either way, a course of treatment has three phases: preparation, the main therapy and after-care. This lesson describes them so that you understand what a centre offers. It is not a guide to doing any of it yourself.' },
    },
    { type: 'term', term: 'panchakarma' },
    {
      type: 'diagram',
      id: 'panchakarma-phases',
      alt: { en: 'Three phases in a row: preparation, the main therapy and after-care, each with its steps, ending in rejuvenation.' },
      longDesc: { en: 'Three panels joined by arrows. Preparation ({sa|pūrvakarma}): an examination by the doctor; kindling the digestive fire; oleation, medicated ghee taken for three to seven days, with oil massage; and sweating, by steam or warm compresses. The main therapy ({sa|pradhānakarma}): one or two of the five, chosen for the person: therapeutic vomiting for Kapha, purging for Pitta, medicated enemas for Vata, nasal therapy for the head and neck, and bloodletting for the blood. After-care ({sa|paścātkarma}): a graduated diet over three to seven days, from thin gruel to ordinary meals, with rest. An arrow from after-care leads on to rejuvenation ({sa|rasāyana}).' },
      caption: { en: 'Preparation loosens the doshas, the main therapy removes them, and after-care rebuilds the fire.' },
    },
    { type: 'heading', text: { en: '1. Preparation' } },
    {
      type: 'p',
      text: { en: 'Preparation, [[purvakarma|pūrvakarma]], begins with an examination: the doctor decides whether you are fit for purification at all, and which therapy suits you. Then come a few days of digestives, to kindle the fire and clear [[ama|ama]]. Next is oleation, [[snehana|snehana]]: medicated ghee taken each morning in rising amounts for three to seven days, three for a soft bowel and seven for a hard one, says Charaka, until the signs of proper oleation appear, together with oil massage.' },
      cite: [CH_SU_13],
    },
    {
      type: 'p',
      text: { en: 'Last comes sweating, [[svedana|svedana]], by herbal steam or warm compresses, with the head kept cool. In the tradition’s picture, oil loosens the doshas, as oil loosens grime from a pot, and heat draws them from the tissues to the gut, ready to leave by the nearest exit.' },
      cite: [CH_SU_14],
    },
    { type: 'term', term: 'purvakarma' },
    { type: 'heading', text: { en: '2. The main therapy' } },
    {
      type: 'p',
      text: { en: 'The main therapy, [[pradhanakarma|pradhānakarma]], is usually one or two of the five, chosen by the doctor for your dosha, your strength and the season, not all five in a row. The Ashtanga Hridayam names the best route out for each dosha: enemas for Vata, purging for Pitta and vomiting for Kapha.' },
      cite: [AH_SU_1],
    },
    {
      type: 'table',
      caption: { en: 'The five main therapies' },
      columns: [{ en: 'Therapy' }, { en: 'What happens' }, { en: 'Chiefly for' }],
      rows: [
        [{ en: 'Therapeutic vomiting, [[vamana|vamana]]' }, { en: 'Herbal drinks given early in the morning bring on vomiting, under close watch' }, { en: 'Kapha' }],
        [{ en: 'Purging, [[virechana|virecana]]' }, { en: 'A herbal purgative given in the morning, after two or three days of rest with massage and steam' }, { en: 'Pitta' }],
        [{ en: 'Medicated enemas, [[basti|basti]]' }, { en: 'Enemas of herbal decoction and of oil, alternated as a course: classical schedules have 8, about 16 or 30' }, { en: 'Vata' }],
        [{ en: 'Nasal therapy, [[nasya|nasya]]' }, { en: 'Medicated oils or herbal preparations given through the nose over several days; far stronger than the two drops of oil in Lesson 11.2' }, { en: 'The head and neck' }],
        [{ en: 'Bloodletting, [[raktamokshana|raktamokṣaṇa]]' }, { en: 'Removing a little blood with leeches or a needle; Sushruta counts it among the five' }, { en: 'The blood and skin' }],
      ],
    },
    { type: 'heading', text: { en: '3. After-care' } },
    {
      type: 'p',
      text: { en: 'After-care, [[paschatkarma|paścātkarma]], matters as much as the rest. Purification leaves the digestive fire low, like a small flame that must be fed with care. The graduated diet, [[samsarjana-krama|saṃsarjana krama]], rebuilds it: thin rice gruel, [[peya|peyā]], then thick gruel, then lentil soup or a light broth, then ordinary meals, from liquid to solid and from light to heavy, over three to seven days depending on how strong the purification was. Rest, warmth and quiet go with it. Then, in the tradition, the body is ready for rejuvenation, the subject of Lesson 18.4.' },
      cite: [{ text: 'charaka' }],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Who it is for, and who should not have it' } },
    {
      type: 'p',
      text: { en: 'In the tradition, purification is for people with an excess of dosha who are strong enough to bear it, often timed to the seasons (Lesson 12.2). Charaka lists, for each therapy, who must not have it: among them the weak and emaciated, young children, the very old and pregnant women. He also gives a whole chapter to what goes wrong when a purge does too much or too little.' },
      cite: [CH_SI_2, CH_SI_6],
    },
    {
      type: 'p',
      text: { en: 'Today, anyone with a heart, kidney or liver condition, diabetes, high or low blood pressure or an eating disorder, anyone pregnant or breastfeeding, and anyone who takes medicines should talk to their own doctor before booking, and tell the Ayurvedic doctor everything, as Lena learned.' },
    },
    { type: 'heading', text: { en: 'Choosing a centre' } },
    {
      type: 'list',
      items: [
        { en: '**A qualified doctor** examines you before you start and checks on you every day. In India, look for a BAMS or MD (Ayurveda) degree and registration with a state board under the national commission.[^ncism]' },
        { en: '**A written plan**: which therapies, for how many days, what the risks are, and what will happen if something goes wrong.' },
        { en: '**Questions about you**: every illness and every medicine, and a willingness to talk to your own doctor.' },
        { en: '**Clean rooms and trained therapists.** In India, accreditation by NABH, which publishes standards for panchakarma clinics, is a good sign.[^nabh-ayush]' },
        { en: '**No promises**: no claims to reverse or flush out a disease, and no pressure to buy herbal or mineral products.' },
        { en: '**After-care built in**, with a diet plan and time to rest, not rushed onto a flight home.' },
      ],
    },
    { type: 'heading', text: { en: 'What research says' } },
    {
      type: 'p',
      text: { en: 'Panchakarma has been studied very little. In a US study of a five-day retreat, 20 women reported better health habits and, three months later, less depression, but their quality of life did not change significantly, and there was no comparison group.[^conboy-2009] In another, 65 healthy adults on a six-day panchakarma-based programme showed changes in some blood fats compared with 54 people who simply relaxed; the authors thought the vegetarian diet was the likely cause, and what the changes mean for health is unknown.[^peterson-2016] There are no large, well-run trials of panchakarma for any illness.' },
    },
  ],
  interactives: [
    { id: 'panchakarma-flow', prompt: { en: 'Step through a course of panchakarma, from the first examination to after-care. Each step shows its purpose, how long it usually takes and its cautions. For the main therapy, choose each of the five in turn.' } },
  ],
  forYou: {
    vata: { en: 'In the tradition, a course of medicated enemas is the main purifying therapy for Vata, given with plenty of oil and rest. At home, your version is the pacifying one: warmth, oil and regular meals.' },
    pitta: { en: 'Purging is the tradition’s main purifying therapy for Pitta, classically in autumn. At home, cool, regular meals and calm evenings do the everyday work.' },
    kapha: { en: 'Therapeutic vomiting is the classical purifying therapy for Kapha, in spring. At home, exercise and light, warm meals are your pacifying path.' },
    unassessed: { en: 'Only a qualified doctor can say whether any purifying therapy suits you. Everything else in this course is the pacifying path.' },
  },
  tryToday: {
    text: { en: 'Write down three questions you would ask a panchakarma centre before booking: for example, who will examine me, what are the risks, and what happens after the treatment. Keep the list with your notes.' },
    minutes: 5,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Panchakarma as a whole' },
        tradition: {
          text: { en: 'Removes excess doshas, protects health through the seasons and prepares the body for rejuvenation.' },
          tags: ['classical'],
        },
        research: {
          text: { en: 'Two small studies: one of 20 women with no comparison group, and one of 65 healthy adults against 54 who relaxed. Neither tested an illness, and harms are poorly reported.' },
          evidence: 'limited',
          refs: ['conboy-2009', 'peterson-2016'],
        },
      },
      {
        topic: { en: 'Oleation and sweating' },
        tradition: {
          text: { en: 'Oil loosens the doshas and heat draws them to the gut, ready to be expelled.' },
          tags: ['classical'],
          cite: [CH_SU_13, CH_SU_14],
        },
        research: {
          text: { en: 'The idea has not been tested. Drinking large amounts of ghee is heavy on digestion and belongs with a doctor.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Panchakarma means five actions, given in three phases: preparation, the main therapy and after-care.' },
    { en: 'Preparation is kindling digestion, oleation for three to seven days and sweating; the main therapy is usually one or two of the five.' },
    { en: 'After-care rebuilds the weak fire with a graduated diet over three to seven days.' },
    { en: 'It is a medical treatment: only with a qualified doctor, after an examination, and never at home.' },
  ],
  quiz: [
    {
      id: '18.2-q1', kind: 'order',
      prompt: { en: 'Put the steps of a course of panchakarma in order.' },
      items: [
        { text: { en: 'Kindling the digestive fire' }, why: { en: 'Clearing ama first, so that the fire can handle what follows.' } },
        { text: { en: 'Oleation: medicated ghee for three to seven days' }, why: { en: 'Oil loosens the doshas.' } },
        { text: { en: 'Sweating by steam or compresses' }, why: { en: 'Heat draws the loosened doshas to the gut.' } },
        { text: { en: 'The main therapy' }, why: { en: 'Now the doshas are expelled by the nearest exit.' } },
        { text: { en: 'The graduated diet' }, why: { en: 'It rebuilds the fire, from gruel to ordinary meals.' } },
        { text: { en: 'Rejuvenation' }, why: { en: 'Last of all, the body is ready to be rebuilt.' } },
      ],
    },
    {
      id: '18.2-q2', kind: 'single', examEligible: true,
      prompt: { en: 'What does the word panchakarma mean?' },
      options: [
        { text: { en: 'Five actions' }, correct: true, why: { en: 'Right: {sa|pañca} is five and {sa|karma} is action.' } },
        { text: { en: 'Five elements' }, correct: false, why: { en: 'That is pancha mahabhuta, from Module 2.' } },
        { text: { en: 'A five-day fast' }, correct: false, why: { en: 'It is not a fast, and a course often takes longer than five days.' } },
        { text: { en: 'Cleansing the five senses' }, correct: false, why: { en: 'The five actions are therapies such as purging and enemas.' } },
      ],
    },
    {
      id: '18.2-q3', kind: 'match', examEligible: true,
      prompt: { en: 'Match each therapy to what it is.' },
      pairs: [
        { left: { en: 'Vamana' }, right: { en: 'Therapeutic vomiting' }, why: { en: 'Chiefly for Kapha.' } },
        { left: { en: 'Virechana' }, right: { en: 'Purging' }, why: { en: 'Chiefly for Pitta.' } },
        { left: { en: 'Basti' }, right: { en: 'Medicated enemas' }, why: { en: 'Chiefly for Vata.' } },
        { left: { en: 'Nasya' }, right: { en: 'Medicines given through the nose' }, why: { en: 'For the head and neck.' } },
        { left: { en: 'Raktamokshana' }, right: { en: 'Bloodletting' }, why: { en: 'Sushruta counts it among the five.' } },
      ],
    },
    {
      id: '18.2-q4', kind: 'true-false',
      prompt: { en: 'After purification you can go straight back to your usual meals.' },
      answer: false,
      whyTrue: { en: 'No: the fire is weak afterwards. The graduated diet goes from thin gruel to ordinary meals over three to seven days.' },
      whyFalse: { en: 'Right: the fire is weak afterwards. The graduated diet goes from thin gruel to ordinary meals over three to seven days.' },
    },
    {
      id: '18.2-q5', kind: 'multi',
      prompt: { en: 'Which are signs of a properly supervised centre?' },
      options: [
        { text: { en: 'A qualified doctor examines you before you start' }, correct: true, why: { en: 'Yes: nobody should start without an examination.' } },
        { text: { en: 'You get a written plan that includes the risks' }, correct: true, why: { en: 'Yes: you should know what will happen and what could go wrong.' } },
        { text: { en: 'They ask about every medicine you take' }, correct: true, why: { en: 'Yes: medicines change what is safe, as Lena found.' } },
        { text: { en: 'They promise to flush every disease out of your body' }, correct: false, why: { en: 'No: no honest centre promises that.' } },
        { text: { en: 'They send you home on the day of your last treatment, with no diet plan' }, correct: false, why: { en: 'No: after-care is part of the treatment.' } },
      ],
    },
  ],
  safety: ['panchakarma-supervision', 'see-a-doctor'],
  introduces: ['panchakarma', 'purvakarma', 'snehana', 'svedana', 'pradhanakarma', 'vamana', 'virechana', 'basti', 'raktamokshana', 'paschatkarma', 'samsarjana-krama', 'peya'],
};
