import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '5.1',
  module: 'm5',
  title: { en: 'Agni, the Fire That Transforms' },
  sa: { deva: 'अग्नि', iast: 'agni' },
  minutes: 10,
  tags: ['classical', 'modern', 'research'],
  objectives: [
    { en: 'Explain what agni does: it turns food into you' },
    { en: 'Name the thirteen agnis: one digestive fire, five elemental fires and seven tissue fires' },
    { en: 'Explain why Ayurveda treats a steady fire as the root of health' },
  ],
  hook: {
    setting: 'india',
    art: 'chulha',
    text: { en: 'Before sunrise in a Rajasthan village, Kamla lights the chulha, the clay hearth her mother cooked on. She feeds it a little at a time: twigs first, then dried cow-dung cakes, never a load of wet wood, never water on the coals. By the time the family wakes, the dal is simmering. Too little fuel and the fire dies; too much and it smothers; a steady fire cooks everything. Ayurveda says there is a hearth like this inside you.' },
  },
  core: [
    { type: 'heading', text: { en: 'The fire inside' } },
    {
      type: 'p',
      text: { en: 'Food is not yet you. Rice, dal and spinach are made of the same five elements as your body, but they have to be broken down and rebuilt before they become your blood, muscle and bone. Ayurveda calls the power that does this [[agni|agni]], fire. It is the same word as the fire in a hearth, and the idea is the same: agni cooks, transforms, and releases what is useful.' },
    },
    {
      type: 'p',
      text: { en: 'Charaka puts it at the centre of life. When the body’s fire goes out, he says, life ends; when it burns in balance, a person lives long and free of illness; when it is disturbed, illness follows. That is why agni is called the root of life.' },
      cite: [{ text: 'charaka', sthana: 'chikitsa', chapter: 15 }],
    },
    { type: 'heading', text: { en: 'Thirteen fires, one chief' } },
    {
      type: 'p',
      text: { en: 'Charaka counts thirteen agnis: one [[jatharagni|digestive fire]] in the belly, five [[bhutagni|elemental fires]] and seven [[dhatvagni|tissue fires]]. Picture a kitchen with one great hearth and twelve small stoves, each lit from it.' },
      cite: [{ text: 'charaka', sthana: 'chikitsa', chapter: 15 }],
    },
    {
      type: 'diagram',
      id: 'agni-cascade',
      alt: { en: 'A meal goes into the digestive fire, which separates nourishing essence from waste. The essence feeds five elemental fires, which feed seven tissue fires, from plasma to reproductive tissue: 1 + 5 + 7 = 13 fires.' },
      longDesc: { en: 'From top to bottom: a bowl labelled “a meal”, and an arrow down to one large flame, the digestive fire, in the belly. A dashed arrow leads off to the side, labelled “waste”. The main arrow continues to “nourishing essence”, then down to a row of five smaller flames, the five elemental fires, which work element by element. Another arrow leads to a row of seven small flames on a line pointing right: the seven tissue fires, labelled in order plasma, blood, muscle, fat, bone, marrow and reproductive tissue. At the bottom: 1 + 5 + 7 = 13 fires.' },
      caption: { en: 'One chief fire feeds twelve smaller ones (Charaka Samhita, Chikitsa Sthana ch. 15).' },
    },
    {
      type: 'p',
      text: { en: '**The digestive fire**, {sa|jāṭharāgni}, works in the stomach and small intestine, where you met [[pachaka-pitta|pachaka pitta]] in Module 3. It cooks each meal and splits it in two: a nourishing essence, which goes on to feed the body, and waste, which leaves it. The other twelve fires depend on it. When it is strong, they are well fed; when it falters, they all go short.' },
    },
    {
      type: 'p',
      text: { en: '**The five elemental fires**, {sa|bhūtāgni}, turn the elements in food into the body’s own. Each works on its own element: the fire of earth on the earth in your food, the fire of water on its water, and so on, so that the earth in a grain of rice can become the earth in your bones.' },
    },
    {
      type: 'p',
      text: { en: '**The seven tissue fires**, {sa|dhātvagni}, sit one in each of the seven tissues, the [[dhatu|dhatus]] you will meet properly in Module 6. Each builds its own tissue from what reaches it and passes the rest along: plasma first, then blood, muscle, fat, bone, marrow and, last of all, reproductive tissue.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'More than digestion' } },
    {
      type: 'callout', tone: 'note', title: { en: 'A wider fire' }, tags: ['modern'],
      text: { en: 'Modern teachers speak of agni as the power of transformation wherever it happens: turning food into tissue, light into sight, experience into understanding. In Module 3 you saw Pitta at work in the eyes, the skin and the heart as well as the belly, and teachers often call Pitta the vessel that carries agni. When people in Ayurveda talk about “your agni”, though, they usually mean the digestive fire, and that is the one this module is about.' },
    },
    { type: 'heading', text: { en: 'Tend it like a hearth' } },
    {
      type: 'p',
      text: { en: 'Kamla’s chulha needs the right fuel, in the right amount, at the right time, and so does yours. Overload it and it smothers; starve it and it flares and dies down; feed it steadily and it cooks well all day. The rest of this module follows that idea: how the fire behaves (Lesson 5.2), what it leaves behind when it cannot finish its work (Lesson 5.3) and how to kindle it gently (Lesson 5.4).' },
    },
  ],
  interactives: [
    { id: 'thirteen-fires', prompt: { en: 'Tap each fire to see where it works and what it does. Then let the digestive fire falter, and watch what happens to the other twelve.' } },
  ],
  forYou: {
    vata: { en: 'Vata tends to make the fire unsteady: strong one day, weak the next. Take the hearth lesson literally: feed it at the same times every day, with warm, cooked food.' },
    pitta: { en: 'Your fire tends to burn hot. Strong digestion is a gift, but a fire with nothing to cook scorches the pot: do not skip meals, and do not let hunger turn into irritation.' },
    kapha: { en: 'Your fire tends to burn low and slow, like a hearth banked with damp wood. Give it time to clear before you add more: eat when you are truly hungry, and choose lighter, warm food.' },
    dual: {
      VP: { en: 'As a Vata-Pitta type, your fire can swing between unsteady and fierce. Regular, warm meals, eaten on time, steady both.' },
      PK: { en: 'As a Pitta-Kapha type, your fire is usually strong but slows after heavy meals. Eat on time, but lightly, and let hunger set the size of each meal.' },
      VK: { en: 'As a Vata-Kapha type, your fire can be both unsteady and slow. Warm, light, cooked food at regular times suits it best.' },
    },
    tridoshic: { en: 'With all three doshas close, your fire is often steady. Protect it: keep regular mealtimes, and notice which way it drifts as the seasons change.' },
    unassessed: { en: 'Whatever your type, start by noticing your fire. Before each meal today, ask whether you are truly hungry. An hour after it, ask whether you feel light or heavy.' },
  },
  tryToday: {
    text: { en: 'Before each meal today, rate your hunger from 0 (none) to 5 (ravenous). An hour after, rate how light you feel, from 0 (heavy) to 5 (light). Your fire speaks through hunger and lightness: these two numbers are how you will learn to read it.' },
    minutes: 2,
    habit: { id: 'hunger-check', label: { en: 'Rate my hunger before meals' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Is digestion really a kind of fire?' },
        tradition: {
          text: { en: 'Agni cooks food the way a hearth cooks a meal: digestion is a transformation by heat, and a steady fire is the root of health.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'chikitsa', chapter: 15 }],
        },
        research: {
          text: { en: 'Digesting food does give off heat. Breaking down, absorbing and storing a meal uses energy, and that energy leaves the body as heat: about a tenth of the energy in what you eat, between 5% and 15% depending on the meal.[^westerterp-2004] The image of a fire fits that much. Agni as Ayurveda describes it, thirteen fires that build the tissues, has not been tested in this way.' },
          evidence: 'moderate',
          refs: ['westerterp-2004'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'What agni does: it turns food into you, by cooking, transforming and releasing what is useful.' },
    { en: 'Thirteen fires: one digestive fire, five elemental fires and seven tissue fires (Charaka Samhita, Chikitsa Sthana ch. 15).' },
    { en: 'The digestive fire is chief: when it falters, the other twelve have poorer material to work on.' },
    { en: 'The root of life: Charaka says a balanced fire means a long, healthy life, and a disturbed one means illness.' },
    { en: 'Tend it like a hearth: the right fuel, in the right amount, at the right time.' },
  ],
  quiz: [
    {
      id: '5.1-q1', kind: 'single', examEligible: true,
      prompt: { en: 'What does agni do, in Ayurveda?' },
      options: [
        { text: { en: 'It transforms food into the body’s own tissues, the way a fire cooks a meal' }, correct: true, why: { en: 'Agni is the power of transformation: it cooks food and turns it into you.' } },
        { text: { en: 'It stores food until the body needs it' }, correct: false, why: { en: 'Storing is not agni’s job. Agni transforms.' } },
        { text: { en: 'It moves food along the gut' }, correct: false, why: { en: 'Moving things is Vata’s work. Agni transforms what arrives.' } },
        { text: { en: 'It cools the body after meals' }, correct: false, why: { en: 'Agni is hot by nature: it transforms by cooking.' } },
      ],
    },
    {
      id: '5.1-q2', kind: 'single', examEligible: true,
      prompt: { en: 'How many agnis does Charaka count, and how are they grouped?' },
      options: [
        { text: { en: 'Thirteen: one digestive fire, five elemental fires and seven tissue fires' }, correct: true, why: { en: 'Right: 1 + 5 + 7 = 13 (Charaka Samhita, Chikitsa Sthana ch. 15).' } },
        { text: { en: 'Three: one for each dosha' }, correct: false, why: { en: 'The doshas affect the fire, but the fires are counted differently: 1 + 5 + 7.' } },
        { text: { en: 'Five: one for each element' }, correct: false, why: { en: 'The five elemental fires are only part of the thirteen.' } },
        { text: { en: 'Seven: one for each tissue' }, correct: false, why: { en: 'The seven tissue fires are only part of the thirteen.' } },
      ],
    },
    {
      id: '5.1-q3', kind: 'true-false',
      prompt: { en: 'If the digestive fire is weak, the tissue fires can still work at full strength.' },
      answer: false,
      whyTrue: { en: 'No. The other twelve fires depend on the digestive fire: when it falters, they have poorer material to work on.' },
      whyFalse: { en: 'Right. The digestive fire feeds the other twelve, so when it is weak, they all go short.' },
    },
    {
      id: '5.1-q4', kind: 'match',
      prompt: { en: 'Match each group of fires to its work.' },
      pairs: [
        { left: { en: 'The digestive fire' }, right: { en: 'Cooks the meal and separates essence from waste' }, why: { en: 'It works in the belly, and every other fire depends on it.' } },
        { left: { en: 'The five elemental fires' }, right: { en: 'Turn the elements in food into the body’s own' }, why: { en: 'Each works on its own element: earth, water, fire, air or space.' } },
        { left: { en: 'The seven tissue fires' }, right: { en: 'Build each tissue from the nourishment that reaches it' }, why: { en: 'One sits in each tissue, from plasma to reproductive tissue.' } },
      ],
    },
    {
      id: '5.1-q5', kind: 'order',
      prompt: { en: 'Put the journey of a meal in order, as Ayurveda describes it.' },
      items: [
        { text: { en: 'The digestive fire cooks the meal' }, why: { en: 'It comes first: every other fire depends on it.' } },
        { text: { en: 'The nourishing essence is separated from the waste' }, why: { en: 'The digestive fire splits the meal in two.' } },
        { text: { en: 'The elemental fires turn its elements into the body’s own' }, why: { en: 'They work on the essence, element by element.' } },
        { text: { en: 'The tissue fires build plasma, then blood, then the tissues beyond' }, why: { en: 'Last, each tissue fire builds its own tissue and passes the rest along.' } },
      ],
    },
  ],
  introduces: ['jatharagni', 'bhutagni', 'dhatvagni'],
};
