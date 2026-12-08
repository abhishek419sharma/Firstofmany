import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '9.3',
  module: 'm9',
  title: { en: 'Eating for Kapha' },
  minutes: 12,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Describe a Kapha-calming diet: light, warm, dry and well spiced, leaning on pungent, bitter and astringent' },
    { en: 'Choose what to favour and what to go easy on in each food group, in your own diet style' },
    { en: 'Use honey the classical way: a little, raw, never heated' },
  ],
  hook: {
    setting: 'india',
    art: 'heavy-breakfast',
    text: { en: 'Harish is a 52-year-old bank manager in Kolkata. Sunday starts with luchi and aloor dom, weekdays with buttered toast and sweet milky tea, and a box of mishti is never far from his desk. After lunch he dozes in his chair. Each spring he puts on a little more weight, wakes with a blocked nose and feels, as he puts it, “like a wet blanket until noon”. His daughter, home from college, swaps his breakfast for a bowl of spiced poha and a cup of ginger tea, and he grumbles for a week before admitting he feels lighter.' },
  },
  core: [
    { type: 'heading', text: { en: 'The Kapha plate: light, warm, dry, well spiced' } },
    {
      type: 'p',
      text: { en: 'Kapha is heavy, cold, oily, slow and stable. Its opposites calm it: food that is **light, warm, dry and well spiced, in modest portions**. In taste terms that means leaning on **pungent, bitter and astringent**, the three tastes that calm Kapha, and keeping sweet, sour and salty modest.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
    },
    {
      type: 'diagram',
      id: 'kapha-plate',
      alt: { en: 'An illustrated Kapha plate: millet roti, a bowl of spiced lentils, plenty of cooked greens and vegetables, and a small cup of ginger tea, surrounded by the qualities light, warm, dry and spiced.' },
      longDesc: { en: 'Half the plate is cooked greens and vegetables; a quarter is millet roti; a quarter is a bowl of spiced lentils. A cup of ginger tea steams beside it, with a small spoon of honey. Around the plate are four words: light, warm, dry, spiced. Below are the three tastes to favour, pungent, bitter and astringent, and the things to go easy on: heavy, oily, sweet, cold and dairy-rich food.' },
      caption: { en: 'The Kapha plate: light, warm, dry and well spiced, with half the plate vegetables.' },
    },
    {
      type: 'p',
      text: { en: 'Kapha’s digestion is steady but slow, so it is the type that can most easily skip a snack, and the one most helped by a **light breakfast and a light, early dinner**. Many teachers add: don’t nap straight after a big lunch, and favour cooking that adds no fat, like dry roasting, steaming and grilling.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Food group by food group' } },
    {
      type: 'table',
      caption: { en: 'Kapha: what to favour and what to go easy on' },
      columns: [{ en: 'Food group' }, { en: 'Favour' }, { en: 'Go easy on' }],
      rows: [
        [{ en: 'Grains' }, { en: 'barley, bajra, ragi, jowar, corn, quinoa, buckwheat, puffed rice, amaranth grain' }, { en: 'wheat, oats, semolina, pasta, bread (yeasted), sabudana, brown rice' }],
        [{ en: 'Pulses' }, { en: 'mung dal, masoor dal, toor dal, chana dal, chickpeas, black chickpeas, black-eyed peas, horse gram, green peas, sprouted mung' }, { en: 'urad dal, tofu' }],
        [{ en: 'Vegetables' }, { en: 'spinach, fenugreek leaves, mustard greens, cabbage, cauliflower, broccoli, kale, green beans, radish, onion, garlic, eggplant, drumstick, carrot, asparagus, bitter gourd' }, { en: 'sweet potato, pumpkin, ash gourd, cucumber, tomato, taro root' }],
        [{ en: 'Fruits' }, { en: 'apple, pear, pomegranate, amla, jamun, lime and lemon' }, { en: 'banana, mango, dates, figs, coconut, avocado, watermelon, jackfruit, orange, sapota' }],
        [{ en: 'Dairy' }, { en: 'buttermilk' }, { en: 'cow’s milk, cream, butter, ghee, yogurt, paneer, hard cheese, ice cream' }],
        [{ en: 'Oils and fats' }, { en: 'mustard oil' }, { en: 'coconut oil, olive oil, groundnut oil' }],
        [{ en: 'Spices and herbs' }, { en: 'ginger, dry ginger, black pepper, long pepper, turmeric, cumin, mustard seeds, hing, ajwain, cinnamon, clove, chilli' }, { en: '—' }],
        [{ en: 'Nuts and seeds' }, { en: '—' }, { en: 'almonds, walnuts, cashews, peanuts, pistachios, sesame seeds' }],
        [{ en: 'Sweeteners' }, { en: 'honey' }, { en: 'sugar, rock sugar, jaggery, maple syrup' }],
        [{ en: 'Drinks' }, { en: 'green tea, black tea, coffee' }, { en: 'fizzy drinks, sugarcane juice, coconut milk, oat milk' }],
        [{ en: 'Meat and fish' }, { en: '—' }, { en: 'goat meat, sea fish, prawns' }],
        [{ en: 'Eggs' }, { en: '—' }, { en: '—' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'Anything not listed, such as rice, potato, papaya, chicken, freshwater fish, eggs, fennel or flaxseed, sits in the middle: fine in moderate amounts. Kapha is the one type for whom a cup of black tea or coffee leans helpful rather than harmful, though plain warm water and ginger tea are better daily drinks. One honest wrinkle: Charaka counts wheat, like barley, among the sweet foods that do not raise Kapha, while modern tables list it as heavy, so this table puts it under go easy on.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Honey, the classical way' },
      text: { en: 'Sweet foods generally raise Kapha, but Charaka names honey as an exception that does not. He also lists heated honey among the harmful combinations (both Sutrasthana ch. 26). So: a teaspoon of raw honey, stirred into warm, not hot, water or tea, or eaten as it is. Never cook or bake with it.' },
      tags: ['classical'],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'How you eat matters as much as what' } },
    {
      type: 'list',
      items: [
        { en: '**Keep breakfast light,** or skip it if you are truly not hungry: Kapha can wait.' },
        { en: '**Make lunch the main meal,** and dinner light and early.' },
        { en: '**Fill half the plate with vegetables,** especially leafy greens and bitter ones.' },
        { en: '**Spice generously:** ginger, black pepper, mustard seeds, turmeric, hing.' },
        { en: '**Cook with little fat:** dry roast, steam, grill or stir-fry with a spoon of mustard oil.' },
        { en: '**Drink warm:** warm water, ginger tea; go easy on cold drinks, milkshakes and fizzy drinks.' },
        { en: '**Go easy on heavy, oily, sweet and cold food:** fried snacks, rich sweets, cheese, ice cream and second helpings.' },
      ],
    },
    {
      type: 'callout', tone: 'note', title: { en: 'A Kapha day, in brief' },
      text: { en: '**Breakfast,** if hungry: spiced poha with peas, or a baked apple with cinnamon. **Lunch,** the main meal: jowar or bajra roti, masoor dal, a big portion of cooked greens, and buttermilk with roasted cumin. **Afternoon:** ginger tea with a teaspoon of raw honey stirred in once it has cooled a little. **Dinner,** light and early: a vegetable and mung soup with black pepper.' },
    },
  ],
  interactives: [
    { id: 'food-explorer', props: { view: 'kapha' }, prompt: { en: 'Explore about 180 foods for Kapha. Switch between favour, moderate and go easy on, filter by food group, or search; tap a food to see why.' } },
    { id: 'sample-menus', props: { dosha: 'kapha' }, prompt: { en: 'A Kapha-calming day: switch the diet style and the cuisine, and tap for another option at any meal.' } },
  ],
  forYou: {
    vata: { en: 'Kapha food is light and dry, which can unsettle you. Borrow the warmth and the spices, but keep your meals moist and oily enough, and don’t skip breakfast.' },
    pitta: { en: 'Kapha food is heavily spiced, which can heat you. Borrow the greens, the pulses and the light dinner; keep chilli, mustard and pepper mild.' },
    kapha: { en: 'This is your lesson. Start with breakfast: make it light, or wait until you are truly hungry. Then make one swap a day, such as a sweet snack for an apple, or a milky tea for ginger tea.' },
    dual: {
      PK: { en: 'Bitter and astringent foods calm both your doshas. Take this plate, but keep the hot spices modest, especially in summer.' },
      VK: { en: 'Warm, cooked, spiced food helps both your doshas. Take the warmth and spices here, but don’t let meals get too dry: a little ghee or oil keeps Vata content.' },
    },
    tridoshic: { en: 'Use this plate when Kapha is the one stirred: in late winter and spring, or when you feel heavy, slow and congested.' },
    unassessed: { en: 'Use this plate when you notice Kapha signs: heaviness, sluggish mornings, congestion, cravings for sweets. The assessment in Module 4 shows whether Kapha is yours.' },
  },
  tryToday: {
    text: { en: 'Make tomorrow’s breakfast light: a piece of fruit, or a small bowl of spiced poha or upma, with ginger tea. Notice your energy at eleven in the morning.' },
    minutes: 3,
    habit: { id: 'light-breakfast', label: { en: 'Keep breakfast light and warm' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does a Kapha diet help with weight?' },
        tradition: {
          text: { en: 'Light, warm, dry, well-spiced food with pungent, bitter and astringent tastes calms Kapha and reduces heaviness.' },
          tags: ['classical', 'modern'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
        },
        research: {
          text: { en: 'One small pilot programme combined Ayurvedic diet advice, herbs and yoga for weight loss. Of 17 adults who started, 12 finished the three months and lost about 3.5 kg on average, but there was no comparison group, so the diet’s own effect cannot be told apart from the rest.[^rioux-2014]' },
          evidence: 'limited',
          refs: ['rioux-2014'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Kapha calms with food that is light, warm, dry and well spiced, in modest portions, leaning on pungent, bitter and astringent.' },
    { en: 'Go easy on heavy, oily, sweet and cold food, and most dairy except buttermilk.' },
    { en: 'Keep breakfast light and dinner light and early; make lunch the main meal.' },
    { en: 'Honey is the sweet that does not raise Kapha, but it is never heated (Charaka Samhita, Sutrasthana ch. 26).' },
    { en: 'Half the plate vegetables, generous spices and little cooking fat make the Kapha plate.' },
  ],
  quiz: [
    {
      id: '9.3-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Which three tastes does a Kapha-calming diet lean on?' },
      options: [
        { text: { en: 'Pungent, bitter and astringent' }, correct: true, why: { en: 'Right: light, dry tastes that counter heavy, moist Kapha.' } },
        { text: { en: 'Sweet, sour and salty' }, correct: false, why: { en: 'Those calm Vata; all three are heavy or moist and raise Kapha.' } },
        { text: { en: 'Sweet, bitter and astringent' }, correct: false, why: { en: 'Those calm Pitta. Sweet is the taste that raises Kapha most.' } },
        { text: { en: 'Only sweet' }, correct: false, why: { en: 'Sweet is earth and water, just like Kapha.' } },
      ],
    },
    {
      id: '9.3-q2', kind: 'true-false', examEligible: true,
      prompt: { en: 'Honey is a good sweetener for Kapha, and it can be used in baking.' },
      answer: false,
      whyTrue: { en: 'Half right. Honey suits Kapha, but Charaka counts heated honey as harmful, so it is never cooked or baked.' },
      whyFalse: { en: 'Right. Honey suits Kapha, but it is used raw: Charaka counts heated honey as harmful.' },
    },
    {
      id: '9.3-q3', kind: 'single',
      prompt: { en: 'Which breakfast best suits Kapha on a damp spring morning?' },
      options: [
        { text: { en: 'A small bowl of spiced poha with peas and ginger tea' }, correct: true, why: { en: 'Right: light, warm, dry and spiced.' } },
        { text: { en: 'Buttered toast and sweet milky tea' }, correct: false, why: { en: 'Heavy, sweet and dairy-rich: all Kapha-raising.' } },
        { text: { en: 'A banana milkshake' }, correct: false, why: { en: 'Sweet, cold and heavy, and a pairing modern teachers advise against.' } },
        { text: { en: 'Luchi and aloor dom' }, correct: false, why: { en: 'Fried bread and a rich potato curry: heavy and oily.' } },
      ],
    },
    {
      id: '9.3-q4', kind: 'multi',
      prompt: { en: 'Which habits help Kapha? Choose all that apply.' },
      options: [
        { text: { en: 'A light, early dinner' }, correct: true, why: { en: 'Yes. Kapha digestion is slow, especially at night.' } },
        { text: { en: 'Half the plate vegetables' }, correct: true, why: { en: 'Yes. Vegetables, especially greens, are light and bitter or astringent.' } },
        { text: { en: 'Cooking with little fat' }, correct: true, why: { en: 'Yes. Dry roasting, steaming and grilling keep food light.' } },
        { text: { en: 'A long nap straight after a big lunch' }, correct: false, why: { en: 'No. Many teachers say this adds to Kapha’s heaviness.' } },
        { text: { en: 'Cold drinks with meals' }, correct: false, why: { en: 'No. Cold adds to Kapha’s cold and slows digestion.' } },
      ],
    },
    {
      id: '9.3-q5', kind: 'match',
      prompt: { en: 'Match each food to where it sits for Kapha.' },
      pairs: [
        { left: { en: 'Barley' }, right: { en: 'Favour' }, why: { en: 'Light and drying, and one of the grains Charaka says does not raise Kapha.' } },
        { left: { en: 'Rice' }, right: { en: 'In moderation' }, why: { en: 'Sweet and cooling, but light and easy to digest: fine in modest portions.' } },
        { left: { en: 'Paneer' }, right: { en: 'Go easy on' }, why: { en: 'Heavy, cool and oily: Kapha’s own qualities.' } },
      ],
    },
  ],
  introduces: [],
  safety: ['food-first-aid'],
};
