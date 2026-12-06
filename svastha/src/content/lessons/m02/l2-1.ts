import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '2.1',
  module: 'm2',
  title: { en: 'The Five Great Elements' },
  sa: { deva: 'पञ्चमहाभूत', iast: 'pañcamahābhūta' },
  minutes: 10,
  tags: ['classical'],
  objectives: [
    { en: 'Name the five great elements and the sense linked with each' },
    { en: 'Read the elements as states and qualities of matter, not chemical elements' },
    { en: 'Spot the elements at work in your body and your kitchen' },
  ],
  hook: {
    setting: 'india',
    art: 'chai-pan',
    text: { en: 'Every morning Meera makes chai in the same dented pan. She pours in water and milk, lights the flame, drops in tea leaves, crushed ginger and a pod of cardamom, and watches the steam curl up. She has never thought of it as a lesson in anything, but all five of Ayurveda’s great elements are in that pan.' },
  },
  core: [
    { type: 'heading', text: { en: 'Five great elements' } },
    {
      type: 'p',
      text: { en: 'Ayurveda shares a very old idea with the philosophies of ancient India: everything in the world, from your body to your breakfast to the weather, is made of five great elements, the [[pancha-mahabhuta]]. They are [[akasha]] (space), [[vayu]] (air), [[tejas]] (fire), [[jala]] (water) and [[prithvi]] (earth). Charaka describes a person as these five elements with consciousness as a sixth.' },
      cite: [{ text: 'charaka', sthana: 'sharira', chapter: 1 }],
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Not the periodic table' },
      text: { en: 'These are not chemical elements. Think of them as five states and qualities of matter: what makes room, what moves, what heats and transforms, what flows and binds, and what is solid and steady. Every substance contains all five, with one or two in the lead; a substance is called earthy or watery after the element that leads.' },
      tags: ['classical'],
    },
    {
      type: 'p',
      text: { en: 'Charaka gives each element a sign you can observe for yourself: earth is hard, water is liquid, air moves, fire is hot, and space offers no resistance. Space is simply room, the emptiness in which everything else happens.' },
      cite: [{ text: 'charaka', sthana: 'sharira', chapter: 1 }],
    },
    {
      type: 'table',
      caption: { en: 'The five elements at a glance' },
      columns: [{ en: 'Element' }, { en: 'What it does' }, { en: 'Sense' }, { en: 'In your body' }],
      rows: [
        [{ en: 'Space, [[akasha]]' }, { en: 'Makes room' }, { en: 'Sound, through the ears' }, { en: 'The hollows: mouth, stomach, the inside of every vessel' }],
        [{ en: 'Air, [[vayu]]' }, { en: 'Moves' }, { en: 'Touch, through the skin' }, { en: 'Breath, heartbeat, every movement' }],
        [{ en: 'Fire, [[tejas]]' }, { en: 'Heats and transforms' }, { en: 'Sight, through the eyes' }, { en: 'Digestion, body heat, vision' }],
        [{ en: 'Water, [[jala]]' }, { en: 'Flows and binds' }, { en: 'Taste, through the tongue' }, { en: 'Saliva, blood, plasma' }],
        [{ en: 'Earth, [[prithvi]]' }, { en: 'Gives solidity' }, { en: 'Smell, through the nose' }, { en: 'Bones, teeth, nails, muscle' }],
      ],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'One element for each sense' } },
    {
      type: 'p',
      text: { en: 'Each element is paired with one of the five senses and the organ that perceives it: space with sound and the ears, air with touch and the skin, fire with sight and the eyes, water with taste and the tongue, and earth with smell and the nose. Charaka lists the five sense organs, the element each is made from and the object each perceives.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 8 }, { text: 'charaka', sthana: 'sharira', chapter: 1 }],
    },
    {
      type: 'diagram',
      id: 'element-yantras',
      alt: { en: 'The five elements drawn on their traditional shapes, each with its sense and sense organ.' },
      longDesc: { en: 'Five rows, one for each element, each drawn on a traditional shape. Space: a circle with a dot at its centre; its sense is sound and its organ the ears. Air: a six-pointed star; touch, through the skin. Fire: a triangle; sight, through the eyes. Water: a crescent with a wave above it; taste, through the tongue. Earth: a square; smell, through the nose.' },
      caption: { en: 'The elements and their senses follow Charaka Samhita, Sutrasthana ch. 8. The shapes, called yantras, come from the yoga and tantra tradition.' },
    },
    {
      type: 'p',
      text: { en: 'Some of the pairs make easy sense. You taste only what is moist: dry sugar on a dry tongue tastes of very little until saliva dissolves it. Sight needs light, the visible face of fire. And touch is how you feel air move across your skin.' },
    },
    {
      type: 'p',
      text: { en: 'Charaka adds a neat pattern. Each element has its own quality and those of the elements before it: space can only be heard; air can be heard and felt; fire can be heard, felt and seen; water can also be tasted; and earth, the densest, can also be smelled.' },
      cite: [{ text: 'charaka', sthana: 'sharira', chapter: 1 }],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The elements in your body and kitchen' } },
    {
      type: 'p',
      text: { en: 'Once you start looking, the elements are everywhere. In your body, space is the hollows: the mouth, the stomach, the inside of every vessel. Air is breath and movement. Fire is digestion and warmth, and the [[agni]] of Lesson 1.3 is the same word. Water is saliva, blood and plasma. Earth is bone, muscle and teeth.' },
    },
    {
      type: 'p',
      text: { en: 'In Meera’s kitchen, the empty pan and cup are space, the flame is fire, the water and milk are water, the tea leaves and spices are earth, and the rising steam and rolling bubbles are air. The interactive in this lesson walks you through it, step by step.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Why the elements matter' },
      text: { en: 'They explain qualities. A food rich in earth and water tends to be heavy and steadying; one rich in fire and air tends to be light and stimulating. The next lesson names those qualities, and Lesson 2.4 shows how the elements pair up into the three doshas.' },
      tags: ['classical'],
    },
  ],
  interactives: [
    { id: 'chai-elements', prompt: { en: 'Tap each step of making chai to find the element at work, then match each element to its sense.' } },
  ],
  forYou: {
    vata: { en: 'Vata is made mostly of space and air, so you may know their qualities well: lightness, quick movement, a love of change. Warm, moist, grounding food, rich in earth and water, tends to steady you.' },
    pitta: { en: 'Pitta is mostly fire, held in water. You may recognise it in a strong appetite and a warm body. Cool, watery foods and calm surroundings keep that fire in proportion.' },
    kapha: { en: 'Kapha is water and earth, which shows as steadiness and stamina. Light, warm, stimulating food, rich in fire and air, keeps you from feeling heavy.' },
    unassessed: { en: 'Whatever your constitution, notice which element is loudest today: an earthy heaviness after a big lunch, a fiery hunger at noon, or an airy restlessness on a windy evening.' },
  },
  tryToday: {
    text: { en: 'Make or drink one cup of tea, coffee or warm water slowly, and name the five elements as you go: the empty cup (space), the heat (fire), the water, the leaves or grounds (earth), the steam (air). Then notice which sense each one reaches.' },
    minutes: 5,
    habit: { id: 'five-elements-cup', label: { en: 'Find the five elements in one cup' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Five senses, one for each element' },
        tradition: {
          text: { en: 'There are five senses, each made from one element and tuned to it: hearing to space, touch to air, sight to fire, taste to water and smell to earth.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 8 }],
        },
        research: {
          text: { en: 'Neuroscience counts more senses than five. Besides hearing, touch, sight, taste and smell, the body senses balance, the position of its own limbs, temperature, pain and inner states such as hunger or a full bladder.[^purves-2018] Taste and smell do depend on dissolved and airborne molecules, but no study links the senses to five physical elements: the pairing is a way of thinking, not a finding.' },
          evidence: 'none',
          refs: ['purves-2018'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'The five great elements are space, air, fire, water and earth.' },
    { en: 'They are states and qualities of matter, not chemical elements: room, movement, heat, flow and solidity.' },
    { en: 'Each element pairs with a sense: space with sound, air with touch, fire with sight, water with taste, earth with smell.' },
    { en: 'Everything, from your body to a cup of chai, contains all five, with one or two in the lead.' },
  ],
  quiz: [
    {
      id: '2.1-q1', kind: 'match', examEligible: true,
      prompt: { en: 'Match each element to the sense linked with it.' },
      pairs: [
        { left: { en: 'Space' }, right: { en: 'Sound' }, why: { en: 'Space is linked with sound and the ears.' } },
        { left: { en: 'Air' }, right: { en: 'Touch' }, why: { en: 'Air is linked with touch and the skin.' } },
        { left: { en: 'Fire' }, right: { en: 'Sight' }, why: { en: 'Fire is linked with sight and the eyes: you see by light.' } },
        { left: { en: 'Water' }, right: { en: 'Taste' }, why: { en: 'Water is linked with taste and the tongue: you taste only what is moist.' } },
        { left: { en: 'Earth' }, right: { en: 'Smell' }, why: { en: 'Earth is linked with smell and the nose.' } },
      ],
    },
    {
      id: '2.1-q2', kind: 'single',
      prompt: { en: 'What does Ayurveda mean by an “element” such as fire?' },
      options: [
        { text: { en: 'A state or quality of matter: in this case, what heats and transforms' }, correct: true, why: { en: 'The five elements describe how things behave, not which atoms they contain.' } },
        { text: { en: 'A chemical element from the periodic table' }, correct: false, why: { en: 'Chemical elements are a different idea, from a different science.' } },
        { text: { en: 'Only the visible flame of a fire' }, correct: false, why: { en: 'The flame is the most obvious example, but fire also means digestion, body heat and the light that lets you see.' } },
        { text: { en: 'Something only found in the body' }, correct: false, why: { en: 'The elements make up everything: food, weather and the world around you as well as the body.' } },
      ],
    },
    {
      id: '2.1-q3', kind: 'true-false',
      prompt: { en: 'In Ayurveda, every substance contains all five elements, with one or two in the lead.' },
      answer: true,
      whyTrue: { en: 'Right. Nothing is made of a single element. A food or a body is called earthy, watery or fiery after the elements that lead in it.' },
      whyFalse: { en: 'It is true: nothing is made of a single element. The leading elements give a substance its character.' },
    },
    {
      id: '2.1-q4', kind: 'single',
      prompt: { en: 'In the chai, which element do the tea leaves, ginger and cardamom stand for?' },
      options: [
        { text: { en: 'Earth' }, correct: true, why: { en: 'They are the solid, fragrant ingredients, and earth is the element of solidity and smell.' } },
        { text: { en: 'Air' }, correct: false, why: { en: 'The rising steam and the bubbles stand for air.' } },
        { text: { en: 'Space' }, correct: false, why: { en: 'The empty pan and cup stand for space.' } },
        { text: { en: 'Water' }, correct: false, why: { en: 'The water and milk stand for water.' } },
      ],
    },
    {
      id: '2.1-q5', kind: 'multi', examEligible: true,
      prompt: { en: 'Which of these show the earth element in your body? Choose all that apply.' },
      options: [
        { text: { en: 'Bones' }, correct: true, why: { en: 'Hard and steady: earth.' } },
        { text: { en: 'Teeth' }, correct: true, why: { en: 'The hardest part of the body: earth.' } },
        { text: { en: 'Nails' }, correct: true, why: { en: 'Solid and firm: earth.' } },
        { text: { en: 'Breath' }, correct: false, why: { en: 'Breath is movement: air.' } },
        { text: { en: 'Saliva' }, correct: false, why: { en: 'Saliva flows: water.' } },
      ],
    },
  ],
  introduces: ['pancha-mahabhuta', 'akasha', 'vayu', 'tejas', 'jala', 'prithvi'],
};
