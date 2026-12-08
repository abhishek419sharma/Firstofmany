import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '8.5',
  module: 'm8',
  title: { en: 'Food Qualities and the Six-Taste Plate' },
  minutes: 12,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Explain how a food’s qualities and its preparation change its effect' },
    { en: 'Build a plate with all six tastes, using the thali as a model' },
    { en: 'Spot the combinations the tradition keeps apart' },
  ],
  hook: {
    setting: 'india',
    art: 'gujarati-thali',
    text: { en: 'At a thali restaurant in Ahmedabad, Kabir’s colleague Sophie, visiting from Bristol, watches the waiters fill the steel plate in front of her: dal, kadhi, two vegetables, a square of dhokla, rotli, rice, a spoon of mango pickle, green chutney, a little shrikhand, and a glass of buttermilk at the side. “How is anyone meant to finish this?” she asks. Kabir laughs. “You don’t eat a lot of anything. You eat a little of everything.” An hour later she is full but not heavy, and Kabir points out that she has eaten all six tastes.' },
  },
  core: [
    { type: 'heading', text: { en: 'The same food, changed' } },
    {
      type: 'p',
      text: { en: 'A food’s effect depends on more than its taste and potency. Its [[guna|qualities]], heavy or light, oily or dry, hot or cold, matter too, and how you prepare it can change them. Ayurveda calls this [[samskara|processing]], {sa|saṃskāra}: cooking, soaking, grinding, churning and mixing, each of which gives a food new qualities.' },
    },
    { type: 'term', term: 'samskara' },
    {
      type: 'table',
      caption: { en: 'How preparation changes a food' },
      columns: [{ en: 'Method' }, { en: 'What changes' }, { en: 'Example' }],
      rows: [
        [{ en: '**Cooking**' }, { en: 'Softer, warmer, easier to digest; cooked vegetables suit Vata better than raw.' }, { en: 'Steamed carrots instead of raw' }],
        [{ en: '**Soaking**' }, { en: 'Softens hard, dry foods and makes them easier to digest.' }, { en: 'Almonds soaked overnight and peeled; pulses soaked before cooking' }],
        [{ en: '**Sprouting**' }, { en: 'Makes pulses lighter, though rougher for Vata.' }, { en: 'Sprouted mung, steamed for Vata' }],
        [{ en: '**Spicing**' }, { en: 'Adds warmth and helps digest heavy or gassy food.' }, { en: 'Cumin and asafoetida in beans; ginger in dal' }],
        [{ en: '**Adding ghee or oil**' }, { en: 'Adds moisture and smoothness, countering dryness.' }, { en: 'Ghee on kitchari; sesame oil for Vata' }],
        [{ en: '**Churning and thinning**' }, { en: 'Turns heavy yogurt into light buttermilk.' }, { en: 'Spiced buttermilk after lunch' }],
        [{ en: '**Chilling and reheating**' }, { en: 'Iced food dampens digestion, and modern teachers count reheated leftovers heavier than fresh food.' }, { en: 'A fresh, warm meal' }],
      ],
    },
    {
      type: 'diagram',
      id: 'thali-anatomy',
      alt: { en: 'A round thali seen from above, with rice and chapati on the plate and small bowls around the rim, each labelled with its tastes.' },
      longDesc: { en: 'A round steel plate. In the centre, a mound of rice and two chapatis, labelled sweet. Around the rim, six small bowls, called katoris: dal (sweet, astringent), a green vegetable (bitter, astringent), kadhi or raita (sour), chutney (pungent, sour), a little pickle and salt (salty, sour, pungent), and a small sweet (sweet). A glass of buttermilk sits outside the plate (sour, astringent). A ring around the plate shows all six tastes ticked.' },
      caption: { en: 'The thali: a six-taste meal in small portions.' },
    },
    { type: 'heading', text: { en: 'The thali, a six-taste plate' } },
    {
      type: 'p',
      text: { en: 'An Indian thali is a ready-made six-taste meal. The grain and bread bring sweet; the dal, sweet and astringent; a green vegetable, bitter or astringent; raita or kadhi, sour; pickle and salt, salty; chutney, pungent and sour; and a little sweet to finish. The small bowls, called katoris, keep each portion modest.' },
    },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Start with a grain' }, text: { en: 'Rice, chapati or a millet roti, about a third of the plate (sweet).' } },
        { title: { en: 'Add a protein' }, text: { en: 'Dal, beans, paneer, fish or eggs (sweet and astringent).' } },
        { title: { en: 'Add one or two vegetables' }, text: { en: 'Include something green or bitter (bitter, astringent).' } },
        { title: { en: 'Add a sour touch' }, text: { en: 'Lime, raita, kadhi, tamarind or a tomato chutney (sour).' } },
        { title: { en: 'Add salt and a little pungency' }, text: { en: 'Rock salt, pickle, ginger, black pepper or chilli (salty, pungent).' } },
        { title: { en: 'Finish small' }, text: { en: 'A spoon of something sweet, or fruit between meals (sweet).' } },
      ],
    },
    {
      type: 'p',
      text: { en: 'Sushruta also gives an order for the tastes within a meal: sweet first, sour and salty in the middle, and pungent, bitter and astringent at the end.' },
      cite: [{ text: 'sushruta', sthana: 'sutra', chapter: 46 }],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Combinations to watch' } },
    {
      type: 'p',
      text: { en: 'Some foods are traditionally kept apart. Charaka lists many such clashes; the best known are fish with milk, sour things with milk, honey with ghee in equal amounts, and heated honey.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 26 }],
    },
    {
      type: 'p',
      text: { en: 'Modern authors add others, such as milk with banana, yogurt with fruit, and melons eaten with other food. Research has not shown harm from any of them; they are traditional advice. The Thali Builder flags them, and Module 10 looks at the reasoning in detail.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Variety and appetite' }, tags: ['research'],
      text: { en: 'Research backs one part of the thali’s logic. A food you have just eaten grows less appealing while other foods stay appealing,[^rolls-1981-satiety] and people eat more from a varied meal than from a single dish.[^rolls-1981-variety] Six tastes make a meal satisfying; the small bowls are what keep it light.' },
    },
    { type: 'heading', text: { en: 'Plate, not perfection' } },
    {
      type: 'p',
      text: { en: 'You will not fit all six tastes into every meal, and you do not need to. Aim for them across the day, and lean toward the tastes that calm your dosha. Module 9 turns this into a food guide of your own.' },
    },
  ],
  interactives: [
    { id: 'thali-builder', prompt: { en: 'Build a thali: choose a dish for each bowl and watch the taste balance, heating and cooling, the dosha meters and any clashing combinations. Tapping works as well as dragging.' } },
  ],
  forYou: {
    vata: { en: 'Your thali: warm rice or chapati with ghee, a soupy dal, a cooked sweet vegetable such as pumpkin, kadhi for sour, a pinch of salt and a little pickle. Keep raw salad small.' },
    pitta: { en: 'Your thali: rice, moong dal, a mild green vegetable, coconut chutney, cucumber raita in summer and a small sweet. Go light on pickle and chilli.' },
    kapha: { en: 'Your thali: a millet or barley roti, masoor dal, a bitter or leafy vegetable, mint chutney, and buttermilk instead of raita. Take a smaller scoop of rice and skip the sweet.' },
    dual: {
      VP: { en: 'Build on rice, moong dal and a cooked vegetable with ghee. Add sour sides in winter for Vata, and cooling chutneys in summer for Pitta.' },
      PK: { en: 'Build on lentils and leafy or bitter vegetables, with a moderate scoop of rice. Coriander and mint chutneys suit both your doshas.' },
      VK: { en: 'Keep everything warm and cooked, spiced with ginger and cumin. A small pickle and a soupy dal help both your doshas.' },
    },
    tridoshic: { en: 'A classic thali in small portions already suits you; adjust the sides to the season.' },
    unassessed: { en: 'Start with the six steps above. Module 9 shows how to adjust them to your type.' },
  },
  tryToday: {
    text: { en: 'Build one meal today with all six tastes from whatever you have: a grain, a dal or other protein, a green vegetable, a squeeze of lime, a pinch of salt and some ginger or pepper. Notice whether a smaller portion leaves you satisfied.' },
    minutes: 5,
    habit: { id: 'six-taste-meal', label: { en: 'One six-taste meal a day' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does a six-taste meal satisfy?' },
        tradition: {
          text: { en: 'A meal with all six tastes satisfies and keeps the doshas in balance, and Sushruta gives an order for the tastes within a meal.' },
          tags: ['classical', 'modern'],
          cite: [{ text: 'sushruta', sthana: 'sutra', chapter: 46 }],
        },
        research: {
          text: { en: 'A food grows less pleasant as you eat it while other foods stay appealing,[^rolls-1981-satiety] and people eat more from a varied meal than from a single food.[^rolls-1981-variety] So variety does make a meal satisfying, but it can also make you eat more, which is why portion size matters. No study has tested the six-taste plate itself.' },
          evidence: 'limited',
          refs: ['rolls-1981-satiety', 'rolls-1981-variety'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Qualities and preparation change a food: cooking, soaking, spicing and adding ghee can make a food suit a dosha it would otherwise disturb.' },
    { en: 'The thali is a model six-taste plate: grain, dal, vegetables, a sour side, salt and pickle, chutney and a little sweet.' },
    { en: 'Sushruta gives an order for a meal: sweet first, sour and salty in the middle, pungent, bitter and astringent last (Sushruta Samhita, Sutrasthana ch. 46).' },
    { en: 'Charaka’s best-known clashes are fish with milk, sour things with milk, honey with ghee in equal amounts, and heated honey (Charaka Samhita, Sutrasthana ch. 26).' },
    { en: 'Aim for all six tastes across the day, in small portions, leaning toward the ones that calm you.' },
  ],
  quiz: [
    {
      id: '8.5-q1', kind: 'multi', examEligible: true,
      prompt: { en: 'Which of these make heavy, gassy beans easier to digest? Choose all that apply.' },
      options: [
        { text: { en: 'Soaking them before cooking' }, correct: true, why: { en: 'Yes. Soaking softens them.' } },
        { text: { en: 'Cooking them until very soft' }, correct: true, why: { en: 'Yes. Long cooking makes them lighter to digest.' } },
        { text: { en: 'Adding cumin or asafoetida' }, correct: true, why: { en: 'Yes. Warming spices help digest heavy, gassy food.' } },
        { text: { en: 'Eating them cold from the fridge' }, correct: false, why: { en: 'No. Cold food dampens digestion.' } },
        { text: { en: 'Doubling the portion' }, correct: false, why: { en: 'No. A bigger portion of a heavy food is harder to digest, not easier.' } },
      ],
    },
    {
      id: '8.5-q2', kind: 'order', examEligible: true,
      prompt: { en: 'Put the tastes in the order Sushruta gives for a meal.' },
      items: [
        { text: { en: 'Sweet' }, why: { en: 'Sweet comes first.' } },
        { text: { en: 'Sour and salty' }, why: { en: 'Sour and salty come in the middle.' } },
        { text: { en: 'Pungent, bitter and astringent' }, why: { en: 'The light, drying tastes come at the end.' } },
      ],
    },
    {
      id: '8.5-q3', kind: 'single',
      prompt: { en: 'On a thali, which dish most often brings the sour taste?' },
      options: [
        { text: { en: 'Raita or kadhi' }, correct: true, why: { en: 'Right. Both are made with yogurt, which is sour.' } },
        { text: { en: 'Plain rice' }, correct: false, why: { en: 'Rice is sweet.' } },
        { text: { en: 'Bitter gourd sabzi' }, correct: false, why: { en: 'Bitter gourd brings bitter.' } },
        { text: { en: 'Chapati' }, correct: false, why: { en: 'Wheat is sweet.' } },
      ],
    },
    {
      id: '8.5-q4', kind: 'true-false',
      prompt: { en: 'In experiments, people ate more from a varied meal than from a single dish.' },
      answer: true,
      whyTrue: { en: 'Right. Variety keeps food appealing, which is why the thali relies on small portions.' },
      whyFalse: { en: 'It is true. People ate more when offered several foods in turn than when offered one.' },
    },
    {
      id: '8.5-q5', kind: 'multi',
      prompt: { en: 'Which combinations does Charaka himself list as incompatible? Choose all that apply.' },
      options: [
        { text: { en: 'Fish with milk' }, correct: true, why: { en: 'Yes: a clash of potencies.' } },
        { text: { en: 'Honey with ghee in equal amounts' }, correct: true, why: { en: 'Yes: a clash of quantity.' } },
        { text: { en: 'Heated honey' }, correct: true, why: { en: 'Yes: a clash of processing.' } },
        { text: { en: 'Yogurt with fruit' }, correct: false, why: { en: 'No. That is a later teaching from modern authors.' } },
        { text: { en: 'Melons with other food' }, correct: false, why: { en: 'No. That is a later teaching, not one of Charaka’s rules.' } },
      ],
    },
  ],
  introduces: ['samskara'],
  safety: ['food-first-aid'],
};
