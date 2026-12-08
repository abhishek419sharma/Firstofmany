import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '10.2',
  module: 'm10',
  title: { en: 'Meal Timing and the Right Amount' },
  minutes: 12,
  tags: ['classical', 'modern', 'research'],
  objectives: [
    { en: 'Plan the day’s meals around the dosha clock: lunch as the main meal, a light and early dinner' },
    { en: 'Explain Charaka’s three-part stomach and the signs of having eaten the right amount' },
    { en: 'Recognise the signs that the last meal has been digested, and weigh what research says about meal timing' },
  ],
  hook: {
    setting: 'global',
    art: 'late-dinner',
    text: { en: 'Hannah, an accountant in Manchester, skips breakfast, nibbles biscuits at her desk all afternoon, and eats her one proper meal at nine at night, after the gym: a big bowl of pasta in front of the television. She goes to bed full, wakes with no appetite, and skips breakfast again. At her last check-up her blood sugar was creeping up, and she cannot see why: she hardly eats all day.' },
  },
  core: [
    { type: 'heading', text: { en: 'When to eat' } },
    {
      type: 'p',
      text: { en: 'Ayurveda’s timetable for meals follows the dosha clock from Lesson 10.1. The main meal belongs in the middle of the day, when Pitta, and with it digestion, is at its height. Breakfast, in the heavy Kapha morning, should be light. Dinner, as the Kapha evening slows the body down, should be lighter than lunch and eaten early, ideally two to three hours before bed. This timetable is modern teaching built on the clock.' },
    },
    {
      type: 'p',
      text: { en: 'The timing rule the classical texts state outright is simpler: **eat once the previous meal is digested.** Charaka includes it among his rules of eating, and a later classic, the Madhava Nidana, lists the signs to wait for:' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 1 }, { text: 'madhava-nidana' }],
    },
    {
      type: 'list',
      items: [
        { en: 'A **clean belch**, with no taste of the last meal' },
        { en: '**Lightness** in the body' },
        { en: '**Energy** and enthusiasm' },
        { en: 'The urges to pass stool and urine **coming on time**' },
        { en: 'Real **hunger** and **thirst**' },
      ],
    },
    {
      type: 'p',
      text: { en: 'That is what Ayurveda means by being ready to eat: not the time on the clock, and not a craving. Grazing all day never gives the last meal a chance to finish, which is why modern teachers suggest three meals, or two for many Kapha types, with three to six hours between them.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'How much to eat' } },
    {
      type: 'diagram',
      id: 'three-part-stomach',
      alt: { en: 'A stomach divided into three bands: the lowest filled with food, the middle with liquid, and the top left empty, with small swirls of air for the doshas.' },
      longDesc: { en: 'A rounded stomach shape is divided into three equal bands. The bottom band is filled with grains, vegetables and dal and labelled “one part solid food”. The middle band is filled with blue liquid and labelled “one part liquid”. The top band is empty except for three small swirls labelled Vata, Pitta and Kapha, with the caption “one part left for the doshas: room for digestion to work”. To the side, a gauge reads “stop here: light, satisfied, not full”.' },
      caption: { en: 'Charaka’s three-part stomach: a third for food, a third for liquid, and a third left empty for the doshas, so that digestion has room to work.' },
    },
    {
      type: 'p',
      text: { en: 'Charaka’s answer to “how much?” is the [[trividha-kukshi|three-part stomach]]: fill one part with solid food, one with liquid, and leave one part for the doshas, the space digestion needs. He also lists the signs of having eaten the right amount: no undue pressure in the stomach, no heaviness around the heart, the sides not stretched, no heaviness in the belly, the senses satisfied, and hunger and thirst relieved. In plain terms: **stop while you still feel light, not when you feel full.**' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 2 }],
    },
    { type: 'term', term: 'trividha-kukshi' },
    {
      type: 'p',
      text: { en: 'So the right amount, [[matra|mātrā]], is not a fixed portion. It depends on the strength of your [[agni|digestive fire]]: a strong appetite can handle more and a weak one less. It also depends on the food: heavy foods such as fried snacks, sweets and cheese should fill less of the stomach than light ones such as rice or mung.' },
    },
    { type: 'term', term: 'matra' },
    {
      type: 'p',
      text: { en: 'The Ashtanga Hridayam adds a rule for water. Drunk before a meal, it says, water thins the body and dulls digestion; after a meal it adds weight; and taken in sips during the meal it keeps the body balanced. Most teachers suggest it warm or at room temperature, not iced.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 8 }],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'What research says about meal timing' } },
    {
      type: 'p',
      text: { en: 'Several trials point the same way as the dosha clock. Women with overweight who ate a large breakfast and a small dinner lost more weight over twelve weeks than women eating the same calories the other way round.[^jakubowicz-2013] Men with prediabetes who ate all their food within six hours, finishing by mid-afternoon, improved their insulin sensitivity and blood pressure without losing weight.[^sutton-2018] And in healthy young adults, the same dinner eaten at 10 pm instead of 6 pm led to higher blood sugar and less fat burned overnight.[^gu-2020]' },
    },
    {
      type: 'p',
      text: { en: 'These studies are small and short, and none of them tests the doshas. But on the practical advice, a bigger meal earlier in the day and a lighter, earlier dinner, the tradition and the research agree.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Hannah’s first change' },
      text: { en: 'Hannah does not need to eat less overall. She needs to move food earlier: a small breakfast once she is hungry, a proper lunch as the main meal, and a lighter dinner before 8 pm. The planner below turns your own wake and sleep times into a timetable like this.' },
    },
  ],
  interactives: [
    { id: 'meal-timing-planner', prompt: { en: 'Enter when you wake and when you go to sleep. The planner lays a meal timetable over the dosha clock and adjusts it for your dosha. Change the times or the dosha to see the meals move.' } },
  ],
  forYou: {
    vata: { en: 'Regularity is your medicine: three warm meals at the same times every day, never skipped, with lunch the largest. If you get hungry between meals, have a small warm snack rather than going without.' },
    pitta: { en: 'Your hunger arrives on time and arrives sharp, so honour it: never skip lunch, and keep it the biggest meal. A light dinner by about 7 pm keeps away the evening heartburn Pitta types know well.' },
    kapha: { en: 'You may not need three meals. A very light breakfast, or none if you are not hungry, a good lunch and an early, light dinner suit you. Wait for real hunger, and leave the table before you feel full.' },
    dual: {
      VP: { en: 'Regular meals suit both your doshas: Vata needs the rhythm and Pitta the fuel. Three meals at steady times, lunch the largest, none skipped.' },
      PK: { en: 'Lunch as the main meal suits both your doshas. Keep breakfast and dinner light, and don’t graze between meals.' },
      VK: { en: 'Warm, regular, modest meals suit both your doshas: Vata needs the regularity, Kapha the modest amounts. Keep dinner small and early.' },
    },
    tridoshic: { en: 'Use the general pattern: a light breakfast, the main meal at midday, a light dinner two to three hours before bed, and lean towards whichever dosha is stirred at the time.' },
    unassessed: { en: 'Start with the general pattern: the main meal at midday, a light and early dinner, and eating only once the last meal is digested.' },
  },
  tryToday: {
    text: { en: 'Make lunch your biggest meal today and dinner your smallest, eaten at least two hours before bed. At each meal, stop when you feel about three-quarters full.' },
    minutes: 2,
    habit: { id: 'early-light-dinner', label: { en: 'Eat a light dinner at least two hours before bed' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'A bigger meal earlier, a lighter one later' },
        tradition: {
          text: { en: 'Make lunch the main meal and dinner light and early, following the dosha clock.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'Small trials agree: a bigger breakfast and smaller dinner led to more weight loss, an early eating window improved insulin sensitivity, and a late dinner raised blood sugar.' },
          evidence: 'limited',
          refs: ['jakubowicz-2013', 'sutton-2018', 'gu-2020'],
        },
      },
      {
        topic: { en: 'Leave a third of the stomach empty' },
        tradition: {
          text: { en: 'Fill a third with food and a third with liquid, and leave a third empty for the doshas.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'vimana', chapter: 2 }],
        },
        research: {
          text: { en: 'No trial has tested the three-part rule. Eating more slowly and attentively tends to reduce how much people eat, which Lesson 10.5 covers.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Eat the main meal at midday, when digestion is strongest, and keep breakfast and dinner lighter.' },
    { en: 'Eat once the last meal is digested: a clean belch, lightness, energy and real hunger are the signs.' },
    { en: 'Charaka’s three-part stomach: a third solid food, a third liquid, a third left empty (Charaka Samhita, Vimanasthana ch. 2).' },
    { en: 'The right amount depends on your digestive fire and on how heavy the food is: stop while you still feel light.' },
    { en: 'Small trials of meal timing agree with the tradition: bigger meals earlier, and a lighter, earlier dinner.' },
  ],
  quiz: [
    {
      id: '10.2-q1', kind: 'single', examEligible: true,
      prompt: { en: 'In Charaka’s three-part stomach, what is the third part for?' },
      options: [
        { text: { en: 'It is left empty for the doshas, so digestion can work' }, correct: true, why: { en: 'Right: one part food, one part liquid, one part space.' } },
        { text: { en: 'More solid food, if you are still hungry' }, correct: false, why: { en: 'Solid food fills one part only.' } },
        { text: { en: 'Water' }, correct: false, why: { en: 'Liquid fills one part; the third is left empty.' } },
        { text: { en: 'Something sweet to finish' }, correct: false, why: { en: 'The third part is left empty, not kept for dessert.' } },
      ],
    },
    {
      id: '10.2-q2', kind: 'multi', examEligible: true,
      prompt: { en: 'Which are signs that the last meal has been digested? Choose all that apply.' },
      options: [
        { text: { en: 'A clean belch, with no taste of the meal' }, correct: true, why: { en: 'Yes: one of the classic signs.' } },
        { text: { en: 'Lightness in the body' }, correct: true, why: { en: 'Yes: heaviness has gone.' } },
        { text: { en: 'Real hunger' }, correct: true, why: { en: 'Yes: the clearest sign of all.' } },
        { text: { en: 'A craving for something sweet' }, correct: false, why: { en: 'A craving is not hunger. The texts mean a genuine appetite.' } },
        { text: { en: 'Heaviness in the stomach' }, correct: false, why: { en: 'Heaviness means the meal is still being digested.' } },
      ],
    },
    {
      id: '10.2-q3', kind: 'single',
      prompt: { en: 'According to the Ashtanga Hridayam, when is water with a meal best?' },
      options: [
        { text: { en: 'In sips during the meal' }, correct: true, why: { en: 'Right: in the middle of the meal, it keeps the body balanced.' } },
        { text: { en: 'A large glass just before eating' }, correct: false, why: { en: 'Before a meal, the text says, water dulls digestion and thins the body.' } },
        { text: { en: 'A large glass straight after eating' }, correct: false, why: { en: 'After a meal, it says, water adds weight.' } },
        { text: { en: 'Iced, to cool digestion down' }, correct: false, why: { en: 'Teachers suggest warm or room-temperature water; iced drinks damp the digestive fire.' } },
      ],
    },
    {
      id: '10.2-q4', kind: 'true-false',
      prompt: { en: 'In a trial, the same dinner eaten at 10 pm instead of 6 pm led to higher blood sugar in healthy young adults.' },
      answer: true,
      whyTrue: { en: 'Right. It also reduced the amount of fat burned overnight.' },
      whyFalse: { en: 'It is true. The late dinner raised blood sugar and reduced fat burning overnight.' },
    },
    {
      id: '10.2-q5', kind: 'single',
      prompt: { en: 'Hannah eats nothing until noon, nibbles all afternoon and has one big meal at 9 pm. What is the most helpful first change?' },
      options: [
        { text: { en: 'Make lunch her main meal, and dinner smaller and earlier' }, correct: true, why: { en: 'Right: it moves the big meal into Pitta’s midday and gives digestion the evening to finish.' } },
        { text: { en: 'Add a large breakfast as well' }, correct: false, why: { en: 'That adds food without moving the late, heavy meal.' } },
        { text: { en: 'Drink iced water with dinner' }, correct: false, why: { en: 'Cold water does not fix the timing, and teachers say it damps digestion.' } },
        { text: { en: 'Eat the same meals, only faster' }, correct: false, why: { en: 'Eating faster tends to mean eating more, not less.' } },
      ],
    },
  ],
  introduces: ['matra', 'trividha-kukshi'],
  safety: ['blood-sugar-meds'],
};
