import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '9.5',
  module: 'm9',
  title: { en: 'My Plate, Your Personal Food Guide' },
  minutes: 11,
  tags: ['classical', 'modern', 'research'],
  objectives: [
    { en: 'Build your own favour, moderate and go-easy guide from your constitution, diet style and the season' },
    { en: 'Change gradually, one meal and one swap at a time, the way Charaka advises' },
    { en: 'Use rock salt and other traditional foods without missing what modern nutrition adds, such as iodine' },
  ],
  hook: {
    setting: 'global',
    art: 'fridge-list',
    text: { en: 'Sam is a nurse in Toronto who has tried five diets in ten years. Each began with a long list of banned foods and a burst of willpower, and each ended, around week three, with a night shift and a drive-through. This time a colleague suggests something smaller: one list on the fridge of the foods that suit her, and one change a week, starting with the meal she finds easiest. Six months later there is no “diet” to quit, just breakfasts and lunches that look different from the ones she used to eat.' },
  },
  core: [
    { type: 'heading', text: { en: 'Your guide, from your profile' } },
    {
      type: 'p',
      text: { en: 'My Plate puts the last three lessons together for you. It reads three things you have already told the course: **your constitution** (or the dosha your Vikriti shows raised right now), **your diet style**, and **the season** where you live. From them it sorts about 180 foods into favour, moderate and go easy on, group by group, and draws a plate.' },
    },
    {
      type: 'diagram',
      id: 'my-plate-svg',
      alt: { en: 'Your plate, drawn from your profile: a round plate divided into grains, vegetables, protein and extras, each section naming a few foods to favour, with the dosha it is built for and the season around the rim.' },
      longDesc: { en: 'The plate is divided into four sections whose sizes follow the dosha it is built for: grains, vegetables, protein foods, and extras such as fats, fruit and spices. Each section names two or three foods to favour that suit your diet style. The rim names the dosha or doshas the plate is built for and the current season. Before you have taken the assessment, it shows a balanced plate for all three doshas.' },
      caption: { en: 'Your plate, built from your profile, diet style and the season. It changes when they do.' },
    },
    {
      type: 'p',
      text: { en: 'The shares on the plate are rough guides, not portions to weigh: a Kapha plate gives vegetables half the space, a Vata plate gives more room to grains and good fats, and a Pitta plate sits between. The category lists matter more than the picture.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Change gradually: a quarter at a time' } },
    {
      type: 'p',
      text: { en: 'Charaka gives a method for changing habits that suits food better than any diet plan. Give up an unwholesome habit gradually and take up the wholesome one gradually, **a quarter at a time**, so that the old habit does not come back and the new one becomes firm. Sudden, total change, he warns, invites trouble.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 7 }],
    },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Pick one meal' }, text: { en: 'Start with the meal that is easiest to change, often breakfast. Leave the others alone for now.' } },
        { title: { en: 'Make one swap' }, text: { en: 'Replace one go-easy food with a favour food from the same group: an apple for a pastry, ginger tea for a second coffee.' } },
        { title: { en: 'Add before you take away' }, text: { en: 'Put the new food on the plate first; the old one often shrinks by itself.' } },
        { title: { en: 'Keep it going for a few weeks' }, text: { en: 'When the change feels ordinary, choose the next one. A missed day does not undo it.' } },
      ],
    },
    {
      type: 'p',
      text: { en: 'Modern research on habits agrees with the spirit of this. In one study, volunteers repeated a new eating, drinking or exercise habit each day in the same setting. It grew automatic gradually, more complex habits took longer, and missing a single day did not set them back.[^lally-2010]' },
    },
    { type: 'heading', text: { en: 'Swaps, not sacrifices' } },
    {
      type: 'list',
      items: [
        { en: '**Vata:** crackers or puffed snacks → soaked almonds and dates; iced coffee → warm spiced milk or ginger tea.' },
        { en: '**Pitta:** a second coffee → coconut water or fennel water; chilli pickle → mint or coriander chutney.' },
        { en: '**Kapha:** a mid-morning sweet → an apple or pear; milky tea → ginger tea with a little raw honey.' },
      ],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Old foods, new knowledge' } },
    {
      type: 'p',
      text: { en: 'Some traditional favourites need one modern footnote. Rock salt, praised by Charaka for daily use, has no added iodine, and iodised salt is how many people get enough. If you love rock salt, use it alongside iodised salt rather than instead of it.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 5 }],
    },
    {
      type: 'p',
      text: { en: 'My Plate is a compass, not a cage. It points the way your meals can lean; it does not count, weigh or forbid. Use the printable My Foods sheet on the fridge, the way Sam did, and let it change with the seasons.' },
    },
  ],
  interactives: [
    { id: 'my-plate', prompt: { en: 'Your personal plate: see what to favour, keep moderate and go easy on in each food group, search any food, and get gentle swaps. Print it as your My Foods sheet.' } },
  ],
  forYou: {
    vata: { en: 'Your first swap: one cold or dry snack a day for something warm and moist. Your plate gives more room to grains and good fats.' },
    pitta: { en: 'Your first swap: one hot, sour or salty extra a day for a cooling one. Your plate keeps lunch the biggest meal.' },
    kapha: { en: 'Your first swap: a lighter breakfast. Your plate gives vegetables half the space.' },
    dual: {
      VP: { en: 'Your plate leans toward whichever of your doshas the season is stirring; check it again when the season turns.' },
      PK: { en: 'Your plate leans toward whichever of your doshas the season is stirring; check it again when the season turns.' },
      VK: { en: 'Your plate leans toward whichever of your doshas the season is stirring; check it again when the season turns.' },
    },
    tridoshic: { en: 'Your plate follows the season, since all three doshas are close in you. Check it at each change of season.' },
    unassessed: { en: 'Until you take the assessment in Module 4, My Plate shows a balanced plate for all three doshas, or you can choose a dosha to try it out.' },
  },
  tryToday: {
    text: { en: 'Open My Plate, pick one go-easy food you eat often, and choose one of its suggested swaps for tomorrow. Print or save your My Foods sheet and put it where you will see it.' },
    minutes: 5,
    habit: { id: 'one-swap', label: { en: 'Make one food swap from My Plate' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Is gradual change better than a sudden overhaul?' },
        tradition: {
          text: { en: 'Give up an unwholesome habit and take up a wholesome one gradually, a quarter at a time, so that the new habit becomes firm.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 7 }],
        },
        research: {
          text: { en: 'In a study of 96 volunteers, a new daily eating, drinking or activity habit, repeated in the same setting, became automatic gradually; complex habits took longer, and missing one day did not undo the progress.[^lally-2010] It did not compare gradual with sudden change.' },
          evidence: 'limited',
          refs: ['lally-2010'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'My Plate builds your favour, moderate and go-easy guide from your constitution or current imbalance, your diet style and the season.' },
    { en: 'Change gradually: Charaka advises taking up the wholesome and leaving the unwholesome a quarter at a time (Charaka Samhita, Sutrasthana ch. 7).' },
    { en: 'One meal, one swap, added before anything is taken away, kept up for a few weeks.' },
    { en: 'Keep modern essentials alongside tradition: rock salt has no added iodine.' },
    { en: 'The plate is a compass, not a cage: it changes with you and the seasons.' },
  ],
  quiz: [
    {
      id: '9.5-q1', kind: 'multi', examEligible: true,
      prompt: { en: 'Which three things does My Plate use to build your guide? Choose all that apply.' },
      options: [
        { text: { en: 'Your constitution, or the dosha raised now' }, correct: true, why: { en: 'Yes: it decides which doshas the plate calms.' } },
        { text: { en: 'Your diet style' }, correct: true, why: { en: 'Yes: vegetarian, vegan, Jain, with eggs, or with meat and fish.' } },
        { text: { en: 'The season where you live' }, correct: true, why: { en: 'Yes: the season tips the balance for dual and three-dosha types.' } },
        { text: { en: 'Your weight' }, correct: false, why: { en: 'No. The guide does not use or ask for your weight.' } },
      ],
    },
    {
      id: '9.5-q2', kind: 'single', examEligible: true,
      prompt: { en: 'How does Charaka advise changing a habit?' },
      options: [
        { text: { en: 'Gradually, a quarter at a time, leaving the old as you take up the new' }, correct: true, why: { en: 'Right. Gradual change keeps the old habit from returning and makes the new one firm.' } },
        { text: { en: 'All at once, from the next morning' }, correct: false, why: { en: 'He warns that sudden, total change invites trouble.' } },
        { text: { en: 'Only after a long fast' }, correct: false, why: { en: 'Fasting is not part of this method.' } },
        { text: { en: 'Never: habits cannot be changed' }, correct: false, why: { en: 'He gives a method precisely because habits can change.' } },
      ],
    },
    {
      id: '9.5-q3', kind: 'order',
      prompt: { en: 'Put the steps of a gentle food change in order.' },
      items: [
        { text: { en: 'Pick one meal to change' }, why: { en: 'Start small, with the easiest meal.' } },
        { text: { en: 'Make one swap in that meal' }, why: { en: 'One go-easy food for one favour food.' } },
        { text: { en: 'Keep it going until it feels ordinary' }, why: { en: 'A habit grows automatic with repetition.' } },
        { text: { en: 'Choose the next change' }, why: { en: 'Only then move on.' } },
      ],
    },
    {
      id: '9.5-q4', kind: 'true-false',
      prompt: { en: 'Rock salt is a good source of iodine, so you can stop using iodised salt.' },
      answer: false,
      whyTrue: { en: 'It is false. Rock salt has no added iodine; use it alongside iodised salt, not instead of it.' },
      whyFalse: { en: 'Right. Rock salt has no added iodine, so keep iodised salt in your kitchen too.' },
    },
    {
      id: '9.5-q5', kind: 'single',
      prompt: { en: 'A Pitta type drinks three coffees a day. Which first step fits this lesson best?' },
      options: [
        { text: { en: 'Swap the afternoon coffee for coconut water or fennel water for a few weeks' }, correct: true, why: { en: 'Right: one swap, kept up until it feels ordinary.' } },
        { text: { en: 'Give up coffee, chilli, pickles and tomatoes from tomorrow' }, correct: false, why: { en: 'Too much at once: the kind of overhaul that rarely lasts.' } },
        { text: { en: 'Add a fourth coffee to stay alert' }, correct: false, why: { en: 'Coffee is heating, which is the opposite of what Pitta needs.' } },
        { text: { en: 'Skip lunch instead' }, correct: false, why: { en: 'Skipping meals unsettles Pitta.' } },
      ],
    },
  ],
  introduces: [],
  safety: ['iodised-salt', 'food-worry'],
};
