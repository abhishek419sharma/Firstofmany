import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '13.4',
  module: 'm13',
  title: { en: 'Cultivating Sattva' },
  minutes: 10,
  tags: ['classical', 'modern', 'research'],
  objectives: [
    { en: 'Describe the code of conduct that Charaka says brings the benefits of rejuvenation' },
    { en: 'Explain mastering the mind, the third of Charaka’s three kinds of therapy' },
    { en: 'Build a small daily plan for clarity from practices that research supports' },
  ],
  hook: {
    setting: 'global',
    art: 'phone-drawer',
    text: { en: 'Tomás, a software tester in Lisbon, bets his sister fifty euros that he can go a month without social media apps. He deletes them and puts his old phone in a drawer. On day three he catches himself reaching for his pocket at every red light. By day ten he is falling asleep earlier and has finished a book. He has not added a single new habit. Has he simply taken something away, or has he added something without noticing?' },
  },
  core: [
    { type: 'heading', text: { en: 'Rejuvenation through conduct' } },
    {
      type: 'p',
      text: { en: 'Most of Charaka’s chapter on rejuvenation is about medicines: fruit jams, herbal powders and long courses taken in seclusion. Near its end comes a surprise. A person who lives in a certain way, Charaka says, enjoys the benefits of rejuvenation constantly, and one who also takes the medicines gets their full effect. The way of living is a list of habits of mind and conduct.' },
      cite: [{ text: 'charaka', sthana: 'chikitsa', chapter: 1 }],
    },
    {
      type: 'list',
      items: [
        { en: 'truthful and free from anger' },
        { en: 'keeping away from alcohol and from excess of every kind' },
        { en: 'non-violent, and not wearing yourself out' },
        { en: 'calm, and kind in speech' },
        { en: 'clean, and steady' },
        { en: 'generous, compassionate and free from cruelty' },
        { en: 'keeping a balance between sleep and waking' },
        { en: 'respectful of elders and teachers' },
        { en: 'taking milk and ghee regularly' },
        { en: 'knowing the right time and place, and free from conceit' },
      ],
    },
    { type: 'term', term: 'achara-rasayana' },
    {
      type: 'p',
      text: { en: 'The list mixes ethics, routine and diet without drawing lines between them, and that is the point. In Ayurveda a quarrel, a lie or a sleepless night is not only a moral matter: it unsettles the mind, and through the mind the body.' },
    },
    { type: 'heading', text: { en: 'Mastering the mind' } },
    {
      type: 'p',
      text: { en: 'Charaka divides all treatment into three kinds: spiritual therapy, such as prayer, chanting and good deeds; reasoned therapy, the planned use of diet and medicine; and [[sattvavajaya|sattvāvajaya]], mastering the mind, which he defines as holding the mind back from harmful objects.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 11 }],
    },
    { type: 'term', term: 'sattvavajaya' },
    {
      type: 'p',
      text: { en: 'In his first chapter Charaka also names the remedies for the mind’s own disturbances, rajas and tamas: knowledge, understanding, courage, memory and concentration. None of them comes in a bottle. They are skills, and skills can be practised.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 1 }],
    },
    {
      type: 'callout', tone: 'note', title: { en: 'An old idea in modern dress' },
      text: { en: 'Some Ayurvedic writers compare mastering the mind with cognitive behavioural therapy, which also teaches people to notice unhelpful thoughts and turn attention elsewhere. The comparison is a modern one: the two share an aim, not a method, and Charaka’s version has never been tested as a treatment in its own right.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'A modern toolkit' } },
    {
      type: 'p',
      text: { en: 'Several everyday habits that the tradition would call sattvic have been studied in their own right. None of them treats illness on its own, but each has some evidence behind it.' },
    },
    {
      type: 'list',
      items: [
        { en: '**Company.** People with stronger social ties live longer, on average, across many studies.' },
        { en: '**Time outdoors.** In a large survey in England, people who spent at least two hours a week in nature reported better health and well-being.' },
        { en: '**Less social media.** Students who cut it to half an hour a day for three weeks felt less lonely and less low.' },
        { en: '**Meditation.** Programmes of mindfulness meditation eased anxiety, low mood and pain a little, though no more than other active approaches such as exercise.' },
        { en: '**Fresh, simple food.** One small trial found that a healthier diet helped people with depression (Lesson 13.3).' },
        { en: '**Routine.** Regular times for waking, eating and sleeping are the foundation of Module 11, and steady your days.' },
      ],
    },
    {
      type: 'diagram',
      id: 'sattva-ladder',
      alt: { en: 'A ladder of seven rungs climbing towards a clear sky, each rung a small daily practice, from waking at the same time at the bottom to one kind act at the top.' },
      longDesc: { en: 'A ladder leans to the right, its seven numbered rungs labelled from the bottom: wake at the same time; five quiet minutes; a fresh, simple meal; time outdoors; a real conversation; screens off an hour before bed; one kind act. Above the top rung is the word clarity, with a small sun. A note below the ladder says that you do not need every rung: start with the lowest one you are missing.' },
      caption: { en: 'Small rungs, climbed daily. Start with the lowest one you are missing.' },
    },
    {
      type: 'p',
      text: { en: 'Back in Lisbon, Tomás has done what Charaka would recognise: he has held his mind back from something that was harming it. The space it left filled itself with sleep and a book. Taking away a rajasic habit is often the quickest way to make room for a sattvic one.' },
    },
    {
      type: 'callout', tone: 'safety', title: { en: 'Practices support treatment; they do not replace it' },
      text: { en: 'If low mood, hopelessness or anxiety last most days for two weeks or more, see a doctor. If you have thoughts of harming yourself, call a crisis line or your local emergency number now.' },
    },
  ],
  interactives: [
    { id: 'sattva-planner', prompt: { en: 'Choose up to three practices for the coming week, see why each helps, and add them to your habit tracker.' } },
  ],
  forYou: {
    vata: { en: 'Routine is your sattva practice: wake, eat and sleep at the same times, and keep your quiet minutes warm and still, with a slow breath. A restless Vata mind settles through rhythm more than through effort.' },
    pitta: { en: 'Kindness is your practice, towards others and yourself. Spend time near water or under the evening sky, and do not turn your sattva plan into another target to beat.' },
    kapha: { en: 'Movement and something new are your practice: an early walk, a real conversation, a small act of service. Kapha slides towards tamas when days are too comfortable, so keep one rung that asks a little effort.' },
    dual: {
      VP: { en: 'Your rajas shows as worry and irritation together. Fewer screens and steady meal times calm both; choose the screen rung first.' },
      PK: { en: 'You may swing between pushing hard and slumping. Time outdoors and a fixed bedtime keep you in the middle.' },
      VK: { en: 'You need both warmth and movement: a regular morning walk in daylight serves both your doshas at once.' },
    },
    tridoshic: { en: 'Choose by season: steadiness in the windy months, coolness and kindness in summer, movement in late winter and spring.' },
    unassessed: { en: 'Start with waking at the same time each day: it helps every constitution. The assessment in Module 4 will suggest which rungs to add next.' },
  },
  tryToday: {
    text: { en: 'Look at the ladder and find the lowest rung you are not already doing. Do just that one today, before bed, and notice tomorrow whether your mind feels any different.' },
    minutes: 10,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Do kindness and company protect health?' },
        tradition: {
          text: { en: 'Kind speech, compassion and respect for elders are part of the conduct that brings the benefits of rejuvenation.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'chikitsa', chapter: 1 }],
        },
        research: {
          text: { en: 'Across 148 studies following more than 300,000 people, those with stronger social relationships were about 50% more likely to be alive at follow-up. Such studies show a link, not that company itself is the cause.' },
          evidence: 'moderate',
          refs: ['holt-lunstad-2010'],
        },
      },
      {
        topic: { en: 'Can the mind be trained?' },
        tradition: {
          text: { en: 'Mastering the mind, holding it back from harmful objects, is one of the three kinds of therapy.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 11 }],
        },
        research: {
          text: { en: 'Across 47 trials, mindfulness meditation programmes eased anxiety, low mood and pain a little, but did no better than other active treatments such as exercise. In a separate trial, students who limited social media to 30 minutes a day for three weeks felt less lonely and less depressed than students who carried on as usual.' },
          evidence: 'moderate',
          refs: ['goyal-2014', 'hunt-2018'],
        },
      },
      {
        topic: { en: 'Is time in nature sattvic?' },
        tradition: {
          text: { en: 'Modern teachers count time outdoors among the most sattvic of habits.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'In a survey of nearly 20,000 people in England, those who spent at least two hours a week in nature were more likely to report good health and high well-being; less time than that showed no link. A survey cannot show which came first.' },
          evidence: 'limited',
          refs: ['white-2019'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Charaka says that truthful, calm, kind and moderate living brings the benefits of rejuvenation; today this is called {sa|ācāra rasāyana}.' },
    { en: 'Mastering the mind, holding it back from harmful objects, is the third of Charaka’s three kinds of therapy.' },
    { en: 'Knowledge, understanding, courage, memory and concentration are Charaka’s remedies for the mind.' },
    { en: 'Company, time outdoors, less social media, meditation, good food and routine all have some research behind them.' },
    { en: 'Practices for clarity support medical care for mental illness; they do not replace it.' },
  ],
  quiz: [
    {
      id: '13.4-q1', kind: 'single', examEligible: true,
      prompt: { en: 'What does Charaka say about a person who is truthful, calm, kind and moderate?' },
      options: [
        { text: { en: 'They enjoy the benefits of rejuvenation constantly, even without medicine' }, correct: true, why: { en: 'Right. This is why it is called rejuvenation through conduct.' } },
        { text: { en: 'They will never fall ill' }, correct: false, why: { en: 'Charaka promises the benefits of rejuvenation, not freedom from all illness.' } },
        { text: { en: 'They no longer need to eat well' }, correct: false, why: { en: 'Diet is part of the same list: milk and ghee are named in it.' } },
        { text: { en: 'Nothing: conduct is a matter for religion, not medicine' }, correct: false, why: { en: 'Charaka puts the list in his chapter on rejuvenation, among the medicines.' } },
      ],
    },
    {
      id: '13.4-q2', kind: 'single', examEligible: true,
      prompt: { en: 'In Charaka’s three kinds of therapy, what is {sa|sattvāvajaya}?' },
      options: [
        { text: { en: 'Mastering the mind by holding it back from harmful objects' }, correct: true, why: { en: 'Right. It is the therapy of the mind itself.' } },
        { text: { en: 'Prayer, chanting and good deeds' }, correct: false, why: { en: 'That is spiritual therapy, the first of the three kinds.' } },
        { text: { en: 'The planned use of diet and medicine' }, correct: false, why: { en: 'That is reasoned therapy, the second kind.' } },
        { text: { en: 'A rejuvenating herbal jam' }, correct: false, why: { en: 'Herbal jams belong to medicinal rejuvenation, not to mastering the mind.' } },
      ],
    },
    {
      id: '13.4-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'In a trial, students who limited social media to 30 minutes a day for three weeks felt less lonely and less depressed than students who carried on as usual.' },
      answer: true,
      whyTrue: { en: 'Right. Hunt and colleagues found this in 2018, in a small trial with university students.' },
      whyFalse: { en: 'It is true: in Hunt and colleagues’ 2018 trial the students who cut back felt less lonely and less depressed.' },
    },
    {
      id: '13.4-q4', kind: 'multi',
      prompt: { en: 'Which of these are in Charaka’s list of conduct that brings the benefits of rejuvenation? Choose all that apply.' },
      options: [
        { text: { en: 'Truthfulness' }, correct: true, why: { en: 'Yes: the list begins with it.' } },
        { text: { en: 'Freedom from anger' }, correct: true, why: { en: 'Yes: anger is named straight after truthfulness.' } },
        { text: { en: 'A balance between sleep and waking' }, correct: true, why: { en: 'Yes: routine is part of conduct.' } },
        { text: { en: 'Compassion' }, correct: true, why: { en: 'Yes: compassion and freedom from cruelty are both named.' } },
        { text: { en: 'Avoiding all company' }, correct: false, why: { en: 'No: the list asks for respect for elders and teachers and kind speech, which assume company.' } },
      ],
    },
    {
      id: '13.4-q5', kind: 'single',
      prompt: { en: 'A friend has felt hopeless for a month and no longer enjoys anything. What is the best first step?' },
      options: [
        { text: { en: 'Encourage them to see a doctor, and stay in touch' }, correct: true, why: { en: 'Right. Low mood most days for two weeks or more needs a doctor. Practices for clarity can support treatment later.' } },
        { text: { en: 'Give them a sattvic diet plan and wait a few months' }, correct: false, why: { en: 'Food can support recovery, but a month of hopelessness needs a doctor first.' } },
        { text: { en: 'Tell them it is just tamas and will pass' }, correct: false, why: { en: 'It may be depression, which is treatable; a label is no substitute for care.' } },
        { text: { en: 'Tell them to meditate for longer each day' }, correct: false, why: { en: 'Meditation helps some people, but it does not replace a medical assessment.' } },
      ],
    },
  ],
  introduces: ['achara-rasayana', 'sattvavajaya'],
  safety: ['mental-health'],
};
