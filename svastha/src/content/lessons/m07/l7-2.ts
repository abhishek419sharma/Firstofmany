import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '7.2',
  module: 'm7',
  title: { en: 'Reading Early Signals' },
  sa: { deva: 'लक्षण', iast: 'lakṣaṇa' },
  minutes: 10,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Recognise the early signals of each dosha in your body, digestion, sleep and mood' },
    { en: 'Explain the idea of a weak spot, and why the same imbalance shows up differently in different people' },
    { en: 'Know the red flags that mean seeing a doctor, not changing your diet' },
  ],
  hook: {
    setting: 'india',
    art: 'weather-vane',
    text: { en: 'Every winter, Meera’s grandmother in Jaipur reads the family like a weather report. Cracked heels and a dry cough on her son: “The wind has got into him.” Her granddaughter snapping at everyone before lunch: “Too much fire. Feed her.” Her husband sleeping past eight and too heavy to walk: “The rains have come early for him.” She is rarely wrong about which way the wind is blowing, and she has never tried to treat a fever herself. Ayurveda counts this kind of noticing as the first skill of self-care.' },
  },
  core: [
    { type: 'heading', text: { en: 'Your body’s weather report' } },
    {
      type: 'p',
      text: { en: 'The first two stages in Lesson 7.1, accumulation and aggravation, have no disease name. They are felt as small changes: drier skin, a shorter temper, heavier mornings. Learning to notice them is like checking the weather before you go out. You cannot stop the rain, but you can take an umbrella.' },
    },
    {
      type: 'diagram',
      id: 'dosha-weather',
      alt: { en: 'Early signals as a weather report: a gusty wind for Vata, a blazing sun for Pitta, and fog with drizzle for Kapha, each with four signals.' },
      longDesc: { en: 'Three weather cards, one under another. Vata, a dry, gusty wind: dry skin and lips, wind and bloating, light, broken sleep, and a racing mind. Pitta, a heatwave: feeling hot and flushed, irritable when hungry, loose stools, and acid after meals. Kapha, fog and drizzle: heavy after meals, mucus and a stuffy nose, oversleeping, and slow to get going. A note says this is modern teaching, built on the classical signs of the first stages.' },
      caption: { en: 'Early signals as a weather report: modern teaching, built on the classical signs of the first stages.' },
    },
    {
      type: 'table',
      caption: { en: 'Early signals by dosha' },
      columns: [{ en: 'Dosha' }, { en: 'Body' }, { en: 'Digestion' }, { en: 'Sleep and mood' }],
      rows: [
        [{ en: '**Vata**' }, { en: 'Dry skin and lips, cold hands and feet, stiff joints' }, { en: 'Wind, bloating, hard or irregular stools, an appetite that comes and goes' }, { en: 'Light, broken sleep, worry, a racing mind' }],
        [{ en: '**Pitta**' }, { en: 'Feeling hot and flushed, sweating more, redness of the skin' }, { en: 'Acid or heartburn, loose stools, sharp hunger' }, { en: 'Irritable when a meal is late, impatient, critical' }],
        [{ en: '**Kapha**' }, { en: 'Heaviness, a stuffy nose or mucus, puffiness' }, { en: 'Heavy and sleepy after meals, little appetite in the morning, craving sweet food' }, { en: 'Oversleeping, groggy mornings, low motivation' }],
      ],
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Where these lists come from' }, tags: ['modern'],
      text: { en: 'These lists are modern teaching. They take the classical signs of the first stages, which you met in Lesson 7.1, and translate them into the language of daily life.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Why it shows up where it does' } },
    {
      type: 'p',
      text: { en: 'Two people eat the same heavy dinners through the same damp spring. One wakes with a blocked nose, the other with an aching knee. Ayurvedic teachers explain this with the idea of [[khavaigunya|khavaigunya]], a weak spot: a place in the body’s channels left weak by an old illness, an injury or long strain. A travelling dosha settles where a channel is already damaged, much as floodwater finds the low corner of a field.' },
    },
    {
      type: 'p',
      text: { en: 'That is why your early signals are personal. Learn where your own body tends to complain first: your gut, your skin, your sinuses, your sleep. That is the place to watch.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Know your first signal' },
      text: { en: 'Many people have one or two signals that always come first when they are run down: a cold sore, a stiff neck, a gurgling gut. Ayurveda would call that your weak spot speaking. Noticing it early buys you time.' },
    },
    { type: 'heading', text: { en: 'Turning signals into choices' } },
    {
      type: 'p',
      text: { en: 'An early signal is a prompt, not a diagnosis. The response is the principle you have used since Module 2: meet a quality with its opposite. Dryness calls for warmth and oil, heat for cooling and calm, heaviness for lightness and movement. Give it a week or two and see whether the signal fades.' },
    },
    {
      type: 'list',
      items: [
        { en: '**Vata signals:** warm, regular meals with a little ghee or oil, warm drinks, and the same bedtime every night.' },
        { en: '**Pitta signals:** never skip a meal, ease off chilli, sour and fried food, and spend time in the cool of the evening.' },
        { en: '**Kapha signals:** a brisk walk in the morning, a light, early dinner, and no naps in the day.' },
      ],
    },
    { type: 'heading', text: { en: 'Red flags: a doctor, not a diet' } },
    {
      type: 'p',
      text: { en: 'Some signals are not for self-care at all. They can be the first sign of an illness that needs treatment, and they need a doctor before anything else. The two boxes below list them. Learn them well: knowing when not to treat yourself is part of reading your body.' },
    },
  ],
  interactives: [
    { id: 'early-signals-radar', prompt: { en: 'Tick the signals you noticed this week and see which dosha they point to, with one gentle correction. Save each week to watch the pattern change. A teaching tool, not a diagnosis.' } },
  ],
  forYou: {
    vata: { en: 'Your first signals are likely to be dryness and restlessness: dry skin, wind, light sleep, a busy mind. They often appear in cold, dry or windy weather, after travel, or in a week of late nights.' },
    pitta: { en: 'Your first signals are likely to be heat and sharpness: feeling flushed, acid, loose stools, a short temper when hungry. Watch for them in hot weather and in busy, competitive weeks.' },
    kapha: { en: 'Your first signals are likely to be heaviness and slowness: sleepy after meals, a stuffy nose, groggy mornings, low motivation. Watch for them in late winter and spring, and in weeks with little movement.' },
    dual: {
      VP: { en: 'Your signals may mix dryness and heat: dry skin with acid, light sleep with irritability. Regular, warm meals that are not too spicy calm both.' },
      PK: { en: 'Your signals may mix heat and heaviness: loose stools in the heat, congestion in the damp. Fresh, light meals and daily movement suit both.' },
      VK: { en: 'Your signals may mix dryness and heaviness: cold hands with a stuffy nose, an irregular appetite with sleepy afternoons. Warmth helps both.' },
    },
    tridoshic: { en: 'Your signals can come from any dosha, so let the weather guide you: watch for Kapha’s in damp, cool spells, Pitta’s in the heat, and Vata’s in cold, dry or windy weather.' },
    unassessed: { en: 'Whatever your type, start by noticing which of the three lists sounds most like you this month. That points to the dosha to watch.' },
  },
  tryToday: {
    text: { en: 'Choose a time each week, say Sunday evening, to run through the early signals radar. After three or four weeks, look at the pattern: which dosha keeps showing up, and in what weather or what kind of week?' },
    minutes: 3,
    habit: { id: 'weekly-checkin', label: { en: 'Weekly early-signals check-in' } },
  },
  takeaways: [
    { en: 'The first two stages have no disease name: they show as small changes in body, digestion, sleep and mood.' },
    { en: 'Vata signals dryness and restlessness, Pitta heat and sharpness, Kapha heaviness and slowness.' },
    { en: 'A weak spot, khavaigunya, explains why the same imbalance shows up in different places in different people.' },
    { en: 'Meet each signal with its opposite quality, and give it a week or two.' },
    { en: 'A sign that lasts more than two or three weeks, gets worse, or comes with weight loss, bleeding, a lump or a fever needs a doctor.' },
  ],
  quiz: [
    {
      id: '7.2-q1', kind: 'match', examEligible: true,
      prompt: { en: 'Match each early signal to the dosha teachers link it with.' },
      pairs: [
        { left: { en: 'Dry, chapped lips' }, right: { en: 'Vata' }, why: { en: 'Dryness is Vata’s quality.' } },
        { left: { en: 'Irritable when a meal is late' }, right: { en: 'Pitta' }, why: { en: 'Pitta’s sharp hunger turns into a sharp temper when it is kept waiting.' } },
        { left: { en: 'Heavy and sleepy after meals' }, right: { en: 'Kapha' }, why: { en: 'Heaviness and slowness are Kapha’s qualities.' } },
      ],
    },
    {
      id: '7.2-q2', kind: 'single', examEligible: true,
      prompt: { en: 'What is khavaigunya?' },
      options: [
        { text: { en: 'A weak spot in the body’s channels, where a travelling dosha can settle' }, correct: true, why: { en: 'Right. An old illness, injury or long strain leaves a channel weak, and that is where a dosha lodges.' } },
        { text: { en: 'The second of Sushruta’s six stages' }, correct: false, why: { en: 'The second stage is aggravation, {sa|prakopa}.' } },
        { text: { en: 'A sign that the doshas are in balance' }, correct: false, why: { en: 'It is the opposite: a weakness that lets an imbalance take hold.' } },
        { text: { en: 'An examination of the pulse' }, correct: false, why: { en: 'Pulse reading comes in Lesson 7.4. Khavaigunya is a weak spot in the body.' } },
      ],
    },
    {
      id: '7.2-q3', kind: 'multi',
      prompt: { en: 'Which of these need a doctor rather than a change of diet? Choose all that apply.' },
      options: [
        { text: { en: 'Weight loss you cannot explain' }, correct: true, why: { en: 'Yes. Unexplained weight loss always needs a doctor.' } },
        { text: { en: 'Pain that wakes you at night' }, correct: true, why: { en: 'Yes. Pain that wakes you needs to be checked.' } },
        { text: { en: 'A symptom that has kept getting worse for three weeks' }, correct: true, why: { en: 'Yes. A sign that lasts more than two or three weeks, or keeps getting worse, needs a doctor.' } },
        { text: { en: 'Drier skin in the first cold week of autumn' }, correct: false, why: { en: 'That is a typical early Vata signal. Try warmth and oil, and see a doctor if it does not settle.' } },
        { text: { en: 'Feeling sleepy after a heavy lunch' }, correct: false, why: { en: 'A common Kapha signal. A lighter lunch and a short walk usually help.' } },
      ],
    },
    {
      id: '7.2-q4', kind: 'true-false',
      prompt: { en: 'An early signal tells you which illness you have.' },
      answer: false,
      whyTrue: { en: 'Not so. An early signal shows a pattern, a dosha running high, not a particular illness. That is why a sign that persists needs a doctor.' },
      whyFalse: { en: 'Right. Early signals point to a pattern, not a diagnosis, and they come before any illness has a name.' },
    },
    {
      id: '7.2-q5', kind: 'single',
      prompt: { en: 'Your skin and lips are dry, you feel bloated and you are sleeping badly. Which response fits the principle of opposites?' },
      options: [
        { text: { en: 'Warm, regular meals with a little ghee, and a fixed bedtime' }, correct: true, why: { en: 'Right. These are Vata signals, and warmth, oil and regularity are their opposites.' } },
        { text: { en: 'Cold salads and a long fast' }, correct: false, why: { en: 'Cold, dry and light would add to Vata, not calm it.' } },
        { text: { en: 'Extra chilli to stoke the fire' }, correct: false, why: { en: 'Chilli is hot but also dry, and its dryness adds to Vata.' } },
        { text: { en: 'Skipping dinner and working late' }, correct: false, why: { en: 'Irregular meals and late nights are among the main things that raise Vata.' } },
      ],
    },
  ],
  introduces: ['khavaigunya'],
  safety: ['persistent-signs', 'urgent-signs'],
};
