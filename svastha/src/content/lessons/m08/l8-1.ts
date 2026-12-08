import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '8.1',
  module: 'm8',
  title: { en: 'Rasa, the Six Tastes' },
  sa: { deva: 'षड्रस', iast: 'ṣaḍrasa' },
  minutes: 11,
  tags: ['classical'],
  objectives: [
    { en: 'Name the six tastes in English and Sanskrit, with an everyday food for each' },
    { en: 'Say which two elements make each taste, and how that explains what it does' },
    { en: 'Recognise what too much of each taste does' },
  ],
  hook: {
    setting: 'india',
    art: 'banana-leaf',
    text: { en: 'At a wedding lunch in Udupi, a server lays a banana leaf in front of eight-year-old Anvi and starts to fill it in a set order: a pinch of salt at the top left, a sliver of lime pickle, a spoon of kosambari salad, a slice of fried bitter gourd, a dollop of sweet payasam. “Why salt first, Ajji?” Her grandmother points at each in turn. “Salty, sour, astringent, bitter, sweet. The rasam will bring pungent. Every taste has a job, and a good meal gives each one a turn.” Anvi tries the bitter gourd, pulls a face and reaches for the payasam. She has met all six of Ayurveda’s tastes before the rice arrives.' },
  },
  core: [
    { type: 'heading', text: { en: 'Taste is information' } },
    {
      type: 'p',
      text: { en: 'In Ayurveda, [[rasa|taste]], {sa|rasa}, is the first thing you learn about a food, and the quickest. Your tongue reports it before digestion has begun, and each taste hints at what the food will do inside you. Charaka counts six: sweet, sour, salty, pungent, bitter and astringent.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 26 }],
    },
    { type: 'term', term: 'rasa' },
    {
      type: 'p',
      text: { en: 'Rasa is a rich word in Sanskrit: juice, essence, taste, even delight. You met it in Module 6 as [[rasa-dhatu|rasa dhatu]], the nourishing fluid made from digested food. In this module it means taste.' },
    },
    {
      type: 'diagram',
      id: 'taste-wheel-elements',
      alt: { en: 'A wheel of the six tastes. Each segment shows a taste with the two elements that make it.' },
      longDesc: { en: 'A circle divided into six coloured segments. Sweet: earth and water. Sour: earth and fire. Salty: water and fire. Pungent: fire and air. Bitter: air and space. Astringent: air and earth. Around the rim, the tastes made with fire (sour, salty, pungent) are marked as warming, and the tastes made with air or space (pungent, bitter, astringent) as lightening and drying. Sweet sits at the top, the heaviest and most nourishing.' },
      caption: { en: 'Each taste is made of two elements (Charaka Samhita, Sutrasthana ch. 26).' },
    },
    { type: 'heading', text: { en: 'Each taste is made of two elements' } },
    {
      type: 'p',
      text: { en: 'Charaka explains every taste by its elements, the five you met in Module 2. Sweet is earth and water; sour, earth and fire; salty, water and fire; pungent, air and fire; bitter, air and space; astringent, air and earth.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 26 }],
    },
    {
      type: 'table',
      caption: { en: 'The six tastes at a glance' },
      columns: [{ en: 'Taste' }, { en: 'Sanskrit' }, { en: 'Elements' }, { en: 'Qualities' }, { en: 'Examples' }],
      rows: [
        [{ en: '**Sweet**' }, { en: '[[madhura|madhura]]' }, { en: 'earth + water' }, { en: 'heavy, oily, cool' }, { en: 'rice, wheat, milk, ghee, dates, sweet potato' }],
        [{ en: '**Sour**' }, { en: '[[amla-rasa|amla]]' }, { en: 'earth + fire' }, { en: 'light, oily, hot' }, { en: 'lime, yogurt, tamarind, tomato, vinegar' }],
        [{ en: '**Salty**' }, { en: '[[lavana|lavaṇa]]' }, { en: 'water + fire' }, { en: 'oily, hot' }, { en: 'rock salt, sea salt, pickles, soy sauce' }],
        [{ en: '**Pungent**' }, { en: '[[katu|kaṭu]]' }, { en: 'air + fire' }, { en: 'light, dry, hot' }, { en: 'ginger, black pepper, mustard, garlic, radish, chilli' }],
        [{ en: '**Bitter**' }, { en: '[[tikta|tikta]]' }, { en: 'air + space' }, { en: 'light, dry, cool' }, { en: 'bitter gourd, fenugreek, turmeric, leafy greens, coffee' }],
        [{ en: '**Astringent**' }, { en: '[[kashaya|kaṣāya]]' }, { en: 'air + earth' }, { en: 'dry, cool, firm' }, { en: 'lentils, pomegranate, raw banana, jamun, green tea' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'The elements explain the effects. Earth and water are heavy and moist, so sweet builds and steadies. Fire is hot and sharp, so sour, salty and pungent warm you and stir digestion. Air and space are light and dry, so pungent, bitter and astringent lighten and dry. In the next lesson you will use this to work out which tastes calm which dosha, without memorising a list.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'What each taste does' } },
    {
      type: 'p',
      text: { en: 'Charaka describes what each taste does for the body and mind, and what too much of it does. In brief:' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 26 }],
    },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Sweet' }, text: { en: 'Builds and nourishes the tissues, settles hunger and thirst, and soothes the mind: the most nourishing taste. **Too much:** heaviness, weight gain, sluggish digestion, drowsiness and congestion.' } },
        { title: { en: 'Sour' }, text: { en: 'Wakes up the appetite and digestion, moistens, and makes food enjoyable. **Too much:** thirst, heartburn, sensitive teeth, and irritated skin.' } },
        { title: { en: 'Salty' }, text: { en: 'Softens, moistens, helps digestion and brings out flavour; a little goes a long way. **Too much:** thirst, puffiness, early wrinkles and greying, and skin trouble.' } },
        { title: { en: 'Pungent' }, text: { en: 'Kindles the digestive fire, clears the nose and sinuses, and cuts through heaviness and grease. **Too much:** burning, thirst, dizziness, weakness and dryness.' } },
        { title: { en: 'Bitter' }, text: { en: 'Cools, cleanses and dries, and brings back a dulled appetite, though few people love it. **Too much:** dryness, weight loss, coldness, and Vata troubles such as wind and aches.' } },
        { title: { en: 'Astringent' }, text: { en: 'Tightens, dries and binds; it helps wounds heal and firms loose stools. **Too much:** constipation, wind, a dry mouth and stiffness.' } },
      ],
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Taste it, then wait' },
      text: { en: 'Taste a food slowly and notice what happens a second later. Sour makes your mouth water; pungent burns and may make your eyes water; astringent leaves the tongue dry and puckered; bitter lingers at the back. These after-sensations help you tell the tastes apart.' },
    },
    { type: 'heading', text: { en: 'The tastes in modern science' } },
    {
      type: 'p',
      text: { en: 'Modern taste science counts five basic tastes, each with its own receptor cells on the tongue: sweet, sour, salty, bitter and umami, the savoury taste of broth and mushrooms.[^chandrashekar-2006] Two of Ayurveda’s six are different kinds of sensation. Pungency is felt by pain nerves that also respond to heat, which is why chilli feels hot,[^caterina-1997] and astringency, the dry pucker of strong tea, travels mainly along the nerves of touch.[^schobel-2014] Ayurveda groups the tastes by what they do in the body, not by the nerve that detects them.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Where is umami?' }, tags: ['modern'],
      text: { en: 'Ayurveda has no separate savoury taste. Foods rich in umami are described by their other tastes, such as the sweetness of a meat broth or the saltiness of soy sauce.' },
    },
  ],
  interactives: [
    { id: 'taste-wheel', prompt: { en: 'Turn the wheel. Each taste opens its two elements, its qualities, Indian and global examples, what it does and what too much of it does.' } },
  ],
  forYou: {
    vata: { en: 'Vata, light and dry, is steadied by the heavier, moister tastes: sweet, sour and salty. Notice how much of your week is bitter and astringent, such as raw salads, dry crackers and black coffee. The next lesson shows why that matters for you.' },
    pitta: { en: 'Pitta, hot and sharp, is cooled by sweet, bitter and astringent tastes. Notice how much sour, salty and pungent food fills your week: chilli, pickles, vinegar and salty snacks.' },
    kapha: { en: 'Kapha, heavy and moist, is lightened by pungent, bitter and astringent tastes. Notice how often sweet, sour and salty foods turn up in your snacks.' },
    dual: {
      VP: { en: 'Sweet is the taste both your doshas welcome. Notice how often pungent, which raises both, finds its way into your meals.' },
      PK: { en: 'Bitter and astringent calm both your doshas. Notice whether your plate has any of them, beyond the odd salad.' },
      VK: { en: 'Your doshas want opposite tastes: Vata likes sweet, sour and salty, Kapha pungent, bitter and astringent. Notice which you reach for in each season.' },
    },
    tridoshic: { en: 'With your doshas close together, all six tastes have a place. Notice whether one or two tastes crowd out the rest in your week.' },
    unassessed: { en: 'Whatever your type, start by noticing. Most everyday diets lean heavily on sweet and salty and run short of bitter and astringent.' },
  },
  tryToday: {
    text: { en: 'At your next meal, name the tastes on your plate before you eat. Tick off which of the six are there and which are missing. Most everyday meals have plenty of sweet and salty and little bitter or astringent.' },
    minutes: 3,
    habit: { id: 'name-the-tastes', label: { en: 'Name the tastes on your plate' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Are there six tastes?' },
        tradition: {
          text: { en: 'There are six tastes, each made of two elements and each with its own actions on the body and mind.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 26 }],
        },
        research: {
          text: { en: 'Taste science counts five basic tastes, each with its own receptors: sweet, sour, salty, bitter and umami.[^chandrashekar-2006] Pungency is sensed by pain and heat nerves,[^caterina-1997] and astringency mainly by touch.[^schobel-2014] Ayurveda’s list overlaps with the modern one but sorts tastes by their effects rather than their receptors. The idea that each taste is made of two elements is a traditional model, not something research has tested.' },
          evidence: 'limited',
          refs: ['chandrashekar-2006', 'caterina-1997', 'schobel-2014'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Ayurveda counts six tastes: sweet, sour, salty, pungent, bitter and astringent (Charaka Samhita, Sutrasthana ch. 26).' },
    { en: 'Each taste is made of two elements, and the elements explain what it does: earth and water build, fire warms, air and space lighten and dry.' },
    { en: 'Sweet nourishes; sour and salty stir digestion; pungent heats and clears; bitter cools and cleanses; astringent dries and binds.' },
    { en: 'Too much of any one taste brings its own trouble.' },
    { en: 'Modern science counts five basic tastes; Ayurveda’s pungent and astringent are felt as heat and touch.' },
  ],
  quiz: [
    {
      id: '8.1-q1', kind: 'match', examEligible: true,
      prompt: { en: 'Match each taste to the two elements that make it.' },
      pairs: [
        { left: { en: 'Sweet' }, right: { en: 'Earth and water' }, why: { en: 'The two heaviest, moistest elements make the most nourishing taste.' } },
        { left: { en: 'Sour' }, right: { en: 'Earth and fire' }, why: { en: 'Fire gives sour its heat; earth gives it substance.' } },
        { left: { en: 'Salty' }, right: { en: 'Water and fire' }, why: { en: 'Water makes salt moistening; fire makes it warming.' } },
        { left: { en: 'Pungent' }, right: { en: 'Air and fire' }, why: { en: 'Fire makes it hot; air makes it light, dry and penetrating.' } },
        { left: { en: 'Bitter' }, right: { en: 'Air and space' }, why: { en: 'The two lightest elements make bitter light, dry and cool.' } },
        { left: { en: 'Astringent' }, right: { en: 'Air and earth' }, why: { en: 'Air dries; earth binds and firms.' } },
      ],
    },
    {
      id: '8.1-q2', kind: 'single', examEligible: true,
      prompt: { en: 'Which taste is the most nourishing, building the tissues?' },
      options: [
        { text: { en: 'Sweet' }, correct: true, why: { en: 'Right. Made of earth and water, sweet builds and steadies the body.' } },
        { text: { en: 'Salty' }, correct: false, why: { en: 'Salty moistens and helps digestion, but a little goes a long way; it is not the building taste.' } },
        { text: { en: 'Pungent' }, correct: false, why: { en: 'Pungent is light and dry: it stirs digestion and lightens, rather than building.' } },
        { text: { en: 'Astringent' }, correct: false, why: { en: 'Astringent dries and binds. Too much of it leaves you dry and stiff.' } },
      ],
    },
    {
      id: '8.1-q3', kind: 'multi',
      prompt: { en: 'Which of these can too much pungent food cause? Choose all that apply.' },
      options: [
        { text: { en: 'Burning' }, correct: true, why: { en: 'Yes. Pungent is hot and sharp.' } },
        { text: { en: 'Thirst' }, correct: true, why: { en: 'Yes. Its heat and dryness use up moisture.' } },
        { text: { en: 'Dizziness and weakness' }, correct: true, why: { en: 'Yes. In excess, its light, drying quality depletes.' } },
        { text: { en: 'Heaviness and drowsiness' }, correct: false, why: { en: 'No. That is too much sweet, the heavy taste.' } },
        { text: { en: 'Puffiness from water retention' }, correct: false, why: { en: 'No. That is a sign of too much salt.' } },
      ],
    },
    {
      id: '8.1-q4', kind: 'true-false',
      prompt: { en: 'Modern taste science counts pungent as one of the basic tastes.' },
      answer: false,
      whyTrue: { en: 'It is false. Chilli’s heat is sensed by pain and heat nerves, not by taste receptor cells. The five basic tastes are sweet, sour, salty, bitter and umami.' },
      whyFalse: { en: 'Right. Pungency is a sensation of heat and pain, carried by different nerves. The five basic tastes are sweet, sour, salty, bitter and umami.' },
    },
    {
      id: '8.1-q5', kind: 'single',
      prompt: { en: 'A cup of strong black tea leaves your mouth dry and puckered. Which taste is that feeling?' },
      options: [
        { text: { en: 'Astringent' }, correct: true, why: { en: 'Right. The dry, tightening pucker is astringent, made of air and earth.' } },
        { text: { en: 'Bitter' }, correct: false, why: { en: 'Tea is bitter too, but bitterness lingers on the tongue. The drying pucker is astringent.' } },
        { text: { en: 'Sour' }, correct: false, why: { en: 'Sour makes your mouth water, the opposite of drying it.' } },
        { text: { en: 'Pungent' }, correct: false, why: { en: 'Pungent burns; it does not pucker.' } },
      ],
    },
  ],
  introduces: ['rasa', 'madhura', 'amla-rasa', 'lavana', 'katu', 'tikta', 'kashaya'],
};
