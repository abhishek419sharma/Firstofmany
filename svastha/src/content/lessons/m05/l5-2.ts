import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '5.2',
  module: 'm5',
  title: { en: 'The Four States of Agni' },
  minutes: 11,
  tags: ['classical', 'modern', 'research'],
  objectives: [
    { en: 'Describe the four states of agni and how each feels after a meal' },
    { en: 'Link each disturbed state to the dosha behind it' },
    { en: 'Name everyday choices and feelings that push the fire into each state' },
  ],
  hook: {
    setting: 'india',
    art: 'thali-four',
    text: { en: 'Four colleagues in Bengaluru share the same office thali every weekday: rice, dal, sabzi and curd. Priya finishes hers and feels fine all afternoon. Rohan is starving by noon, eats fast and gets heartburn. Divya picks at hers and wants a nap by two. Sameer is hungry one day and not the next, and his stomach rumbles and bloats. One meal, four very different fires.' },
  },
  core: [
    { type: 'heading', text: { en: 'One meal, four fires' } },
    {
      type: 'p',
      text: { en: 'Charaka describes four states of the digestive fire. Only one is balanced. Each of the other three is pushed off course by one dosha, and each shows itself most clearly in how an ordinary meal goes.' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 6 }],
    },
    {
      type: 'table',
      caption: { en: 'The four states of agni' },
      columns: [{ en: 'State' }, { en: 'Pushed by' }, { en: 'An ordinary meal' }, { en: 'How it feels' }],
      rows: [
        [{ en: '**Balanced**, [[samagni|samagni]]' }, { en: 'None: the doshas in balance' }, { en: 'Digested fully, on time' }, { en: 'Hungry at mealtimes, light afterwards' }],
        [{ en: '**Irregular**, [[vishamagni|vishamagni]]' }, { en: 'Vata' }, { en: 'Sometimes digested well, sometimes not' }, { en: 'Appetite comes and goes; wind, bloating, constipation' }],
        [{ en: '**Sharp**, [[tikshnagni|tikshnagni]]' }, { en: 'Pitta' }, { en: 'Digested fast, even a large meal' }, { en: 'Fierce hunger; irritable when a meal is late; heartburn, thirst, loose stools' }],
        [{ en: '**Slow**, [[mandagni|mandagni]]' }, { en: 'Kapha' }, { en: 'Digested slowly, even a small meal' }, { en: 'Little appetite; heavy and sleepy after eating' }],
      ],
    },
    {
      type: 'diagram',
      id: 'four-flames',
      alt: { en: 'Four flames: balanced, steady and medium-sized; irregular, leaning and flickering, linked with Vata; sharp, tall and narrow, linked with Pitta; slow, low and broad with smoke, linked with Kapha.' },
      longDesc: { en: 'A grid of four flames, each with a caption. Top left: the balanced fire, {sa|samāgni}, a steady, medium flame that digests a normal meal fully and on time. Top right: the irregular fire, {sa|viṣamāgni}, linked with Vata, a leaning flame with small flickers breaking away; it sometimes digests well and sometimes not. Bottom left: the sharp fire, {sa|tīkṣṇāgni}, linked with Pitta, a tall, narrow flame that digests fast, even a large meal. Bottom right: the slow fire, {sa|mandāgni}, linked with Kapha, a low, broad flame with wisps of smoke that digests slowly, even a small meal.' },
      caption: { en: 'One balanced fire and three disturbed ones (Charaka Samhita, Vimana Sthana ch. 6).' },
    },
    {
      type: 'p',
      text: { en: 'Your constitution tilts your fire. Charaka links each of the four with a kind of person: those whose doshas are in balance have a balanced fire, while a Vata nature leans irregular, a Pitta nature sharp and a Kapha nature slow. A tilt is not a sentence. A Pitta type who skips lunch on a cold, busy day can feel the irregular fire too, and a Kapha type can have a perfectly balanced week.' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 6 }],
    },
    {
      type: 'p',
      text: { en: 'The words for the disturbed states come from qualities you met in Module 2: {sa|tīkṣṇa} is [[tikshna|sharp]] and {sa|manda} is [[manda|slow]], while {sa|viṣama} simply means uneven. The balanced fire takes its name from [[sama|sama]], the balance at the heart of the definition of health.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'What pushes the fire' } },
    {
      type: 'p',
      text: { en: 'Like increases like, so whatever raises a dosha pushes the fire towards that dosha’s state:' },
    },
    {
      type: 'list',
      items: [
        { en: '**Towards irregular (Vata):** skipped or erratic meals; cold, dry and raw food; eating on the move; worry and fear; late nights.' },
        { en: '**Towards sharp (Pitta):** long, hungry gaps; chilli, sour, salty and fried food; alcohol; eating while angry or rushed; midday heat.' },
        { en: '**Towards slow (Kapha):** large or heavy meals; sweet, oily and cold food; eating before the last meal is digested; sleeping straight after eating; sitting still.' },
      ],
    },
    {
      type: 'p',
      text: { en: 'Feelings count as much as food. Charaka observes that even wholesome food, eaten in the right amount, is not digested properly by someone who is anxious, afraid, grieving or angry.' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 2 }],
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Reading your own fire' }, tags: ['modern'],
      text: { en: 'Two signals tell you most: hunger before a meal and lightness after it. Real hunger at the usual time, and feeling light an hour after eating, mean the fire is doing its job. A week of noticing them tells you more about your fire than any quiz.' },
    },
  ],
  interactives: [
    { id: 'agni-simulator', prompt: { en: 'Set up a meal and watch the fire under the pot respond. Try the four ready-made meals first, then change one thing at a time, and see which choices push the fire off balance and which bring it back.' } },
  ],
  forYou: {
    vata: { en: 'Your fire leans irregular, and its best medicine is rhythm: meals at the same times each day, warm and cooked, eaten sitting down. Notice what happens when you skip a meal or eat on the run.' },
    pitta: { en: 'Your fire leans sharp. Never make it wait too long: eat on time, keep chilli and fried food modest, and do not sit down to eat in the middle of an argument.' },
    kapha: { en: 'Your fire leans slow. Let real hunger, not the clock, start your meals; keep them moderate and warm; and take a short walk afterwards instead of a nap.' },
    dual: {
      VP: { en: 'As a Vata-Pitta type, your fire can be irregular one week and sharp the next. The shared answer is regular, warm meals, on time.' },
      PK: { en: 'As a Pitta-Kapha type, your fire is often strong at midday and slow at night. Make lunch the main meal and keep supper light.' },
      VK: { en: 'As a Vata-Kapha type, your fire can be both irregular and slow. Warm, light, cooked meals at regular times suit it best.' },
    },
    tridoshic: { en: 'With all three doshas close, your fire has the best chance of staying balanced. Watch for the first sign of drift, often as the seasons turn, and correct it early.' },
    unassessed: { en: 'Which of the four colleagues sounds most like you after an ordinary lunch? Take that as a first guess at your fire, and test it against a week of noticing.' },
  },
  tryToday: {
    text: { en: 'For three days, write one line after lunch: how hungry you were before it, and how you felt an hour later (light, heavy, burning or bloated). On the third day, see which of the four fires your notes describe.' },
    minutes: 3,
    habit: { id: 'fire-diary', label: { en: 'Note how I feel an hour after lunch' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Is the fire weaker late in the day?' },
        tradition: {
          text: { en: 'Make lunch the main meal, when the digestive fire is strongest, and keep supper light.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'In a tightly controlled trial, 16 adults with overweight or obesity ate the same meals on two schedules, once early in the day and once about four hours later. On the late schedule they felt hungrier, their levels of leptin, a hormone that signals fullness, were lower, and they burned less energy while awake.[^vujovic-2022] It is a small study and says nothing about agni, but it fits the idea that the same food does not land the same way at every hour.' },
          evidence: 'limited',
          refs: ['vujovic-2022'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Four states of agni: balanced, irregular, sharp and slow (Charaka Samhita, Vimana Sthana ch. 6).' },
    { en: 'Irregular fire comes with Vata: appetite comes and goes, with wind and bloating.' },
    { en: 'Sharp fire comes with Pitta: fierce hunger, with heartburn when meals are late.' },
    { en: 'Slow fire comes with Kapha: little appetite, and heaviness after eating.' },
    { en: 'Choices and feelings push the fire: worry, fear, grief and anger upset even good food.' },
  ],
  quiz: [
    {
      id: '5.2-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Which state of agni digests an ordinary meal fully and on time?' },
      options: [
        { text: { en: 'Balanced' }, correct: true, why: { en: 'The balanced fire digests a normal meal fully and on time, without discomfort.' } },
        { text: { en: 'Sharp' }, correct: false, why: { en: 'The sharp fire digests fast, even a large meal, and can tip into heartburn.' } },
        { text: { en: 'Slow' }, correct: false, why: { en: 'The slow fire digests slowly, even a small meal.' } },
        { text: { en: 'Irregular' }, correct: false, why: { en: 'The irregular fire sometimes digests well and sometimes not.' } },
      ],
    },
    {
      id: '5.2-q2', kind: 'match',
      prompt: { en: 'Match each state of agni to the dosha that pushes it.' },
      pairs: [
        { left: { en: 'Irregular' }, right: { en: 'Vata' }, why: { en: 'Vata is mobile and changeable, and so is this fire.' } },
        { left: { en: 'Sharp' }, right: { en: 'Pitta' }, why: { en: 'Pitta is hot and sharp, and so is this fire.' } },
        { left: { en: 'Slow' }, right: { en: 'Kapha' }, why: { en: 'Kapha is heavy and slow, and so is this fire.' } },
      ],
    },
    {
      id: '5.2-q3', kind: 'single', examEligible: true,
      prompt: { en: 'Rohan is ravenous by noon, eats fast and gets heartburn if lunch is late. Which fire does this describe?' },
      options: [
        { text: { en: 'Sharp' }, correct: true, why: { en: 'Fierce hunger, irritability when a meal is late and heartburn are the signs of a sharp, Pitta fire.' } },
        { text: { en: 'Slow' }, correct: false, why: { en: 'A slow fire brings little appetite and heaviness, not fierce hunger.' } },
        { text: { en: 'Irregular' }, correct: false, why: { en: 'An irregular fire comes and goes. Rohan is hungry every day, on the dot.' } },
        { text: { en: 'Balanced' }, correct: false, why: { en: 'A balanced fire digests without discomfort. Heartburn is a sign of a fire running too hot.' } },
      ],
    },
    {
      id: '5.2-q4', kind: 'true-false',
      prompt: { en: 'According to Charaka, feelings such as worry or anger can stop even wholesome food from being digested properly.' },
      answer: true,
      whyTrue: { en: 'Right. Charaka says that anxiety, fear, grief and anger upset the digestion of even wholesome food in the right amount.' },
      whyFalse: { en: 'Charaka says they do: anxiety, fear, grief and anger all upset digestion, even of wholesome food.' },
    },
    {
      id: '5.2-q5', kind: 'multi',
      prompt: { en: 'Which choices push the fire towards slow? Choose all that apply.' },
      options: [
        { text: { en: 'A large, heavy meal' }, correct: true, why: { en: 'Heavy food in quantity is more than the fire can manage quickly.' } },
        { text: { en: 'Iced drinks with food' }, correct: true, why: { en: 'Cold damps the fire.' } },
        { text: { en: 'A nap straight after lunch' }, correct: true, why: { en: 'Sleeping by day is heavy and slow, like Kapha itself.' } },
        { text: { en: 'Skipping meals' }, correct: false, why: { en: 'Skipping meals tends to make the fire irregular or sharp, not slow.' } },
        { text: { en: 'Eating in a calm mood' }, correct: false, why: { en: 'A calm mood helps the fire do its work.' } },
      ],
    },
  ],
  introduces: ['samagni', 'vishamagni', 'tikshnagni', 'mandagni'],
};
