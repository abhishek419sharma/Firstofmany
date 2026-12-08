import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '9.2',
  module: 'm9',
  title: { en: 'Eating for Pitta' },
  minutes: 12,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Describe a Pitta-calming diet: cooling, calming and moderate, leaning on sweet, bitter and astringent' },
    { en: 'Choose what to favour and what to go easy on in each food group, in your own diet style' },
    { en: 'Explain why skipping meals and eating in a rush unsettle Pitta in particular' },
  ],
  hook: {
    setting: 'global',
    art: 'chilli-espresso',
    text: { en: 'Lucía is a paramedic in Madrid. Her shifts are long and the summers are hot; she runs on espresso, spicy chorizo sandwiches and tomato salads sharp with vinegar, and often misses lunch altogether. By late July she has acid reflux most nights, an itchy rash on her neck and a temper her crew tiptoes around. Then she spends a week at her aunt’s house in the hills, eating rice, lentil stew, cucumbers and melon at regular hours, and is surprised how quickly the burning settles.' },
  },
  core: [
    { type: 'heading', text: { en: 'The Pitta plate: cooling, calming, moderate' } },
    {
      type: 'p',
      text: { en: 'Pitta is hot, sharp, slightly oily, liquid and intense. Its opposites calm it: food that is **cooling, mild, substantial and eaten in moderate amounts at regular times**. In taste terms that means leaning on **sweet, bitter and astringent**, the three tastes without fire, and keeping sour, salty and pungent for small touches.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
    },
    {
      type: 'diagram',
      id: 'pitta-plate',
      alt: { en: 'An illustrated Pitta plate: rice, mung dal, a green gourd vegetable, cucumber and coriander, with a glass of coconut water and slices of melon, surrounded by the qualities cooling, calming and moderate.' },
      longDesc: { en: 'The plate holds white rice, a bowl of mung dal, a green gourd vegetable, cucumber slices and fresh coriander, with melon slices and a glass of coconut water beside it. Around it are three words: cooling, calming, moderate. Below are the three tastes to favour, sweet, bitter and astringent, and the things to go easy on: very spicy, sour, salty, fried and fermented food.' },
      caption: { en: 'The Pitta plate: cooling, calming and moderate, leaning on sweet, bitter and astringent.' },
    },
    {
      type: 'p',
      text: { en: 'Pitta’s strength is a sharp digestion, and that is also its weak spot. When a Pitta type misses a meal, the digestive fire has nothing to work on, and the result is the familiar mix of burning, irritability and “hanger”. Regular meals, with lunch as the main one, matter as much as the foods.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Food group by food group' } },
    {
      type: 'table',
      caption: { en: 'Pitta: what to favour and what to go easy on' },
      columns: [{ en: 'Food group' }, { en: 'Favour' }, { en: 'Go easy on' }],
      rows: [
        [{ en: 'Grains' }, { en: 'white rice, red rice, wheat, barley, oats, ragi, jowar, semolina, poha, pasta' }, { en: 'brown rice, bajra, corn, buckwheat, bread (yeasted)' }],
        [{ en: 'Pulses' }, { en: 'mung dal, whole mung beans, masoor dal, chana dal, chickpeas, kidney beans, black-eyed peas, green peas, tofu' }, { en: 'urad dal, horse gram' }],
        [{ en: 'Vegetables' }, { en: 'bottle gourd, ash gourd, bitter gourd, pumpkin, cucumber, zucchini, sweet potato, okra, cauliflower, cabbage, broccoli, green beans, asparagus, lettuce and salad leaves' }, { en: 'tomato, eggplant, onion, garlic, radish, beetroot, spinach, fenugreek leaves, mustard greens' }],
        [{ en: 'Fruits' }, { en: 'pomegranate, amla, grapes, dates, figs, raisins, coconut, apple, pear, watermelon, muskmelon, guava, plums, avocado' }, { en: 'banana, papaya, pineapple, berries, lime and lemon, peaches, apricots, lychee' }],
        [{ en: 'Dairy' }, { en: 'cow’s milk, goat’s milk, ghee, butter, paneer' }, { en: 'yogurt, hard cheese' }],
        [{ en: 'Oils and fats' }, { en: 'coconut oil, sunflower oil' }, { en: 'sesame oil, mustard oil, groundnut oil' }],
        [{ en: 'Spices and herbs' }, { en: 'coriander seed, cumin, fennel seed, coriander leaves, mint, curry leaves' }, { en: 'chilli, black pepper, mustard seeds, hing, ajwain, clove, cinnamon, fenugreek seeds, ginger' }],
        [{ en: 'Nuts and seeds' }, { en: 'sunflower seeds, makhana' }, { en: 'cashews, peanuts, pistachios, walnuts, sesame seeds' }],
        [{ en: 'Sweeteners' }, { en: 'rock sugar, maple syrup' }, { en: 'jaggery' }],
        [{ en: 'Drinks' }, { en: 'coconut water, sugarcane juice, almond milk, oat milk, coconut milk, green tea' }, { en: 'coffee, black tea' }],
        [{ en: 'Meat and fish' }, { en: '—' }, { en: 'goat meat, fish, sea fish, prawns' }],
        [{ en: 'Eggs' }, { en: '—' }, { en: 'eggs' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'Anything not listed, such as carrot, mango, orange, chicken, turmeric, cardamom, almonds or honey, sits in the middle: fine in moderate amounts. A dash means nothing in that group is a particular favourite for Pitta.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Cooling is not the same as cold' },
      text: { en: 'Remember from Module 8 that potency is not temperature: warm milk is still cooling, and iced yogurt is still heating. Pitta does well with cooling foods served at room temperature or warm. Ice-cold drinks damp the digestive fire rather than calming Pitta.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'How you eat matters as much as what' } },
    {
      type: 'list',
      items: [
        { en: '**Don’t skip meals,** and make lunch, around midday, the main one.' },
        { en: '**Eat calmly,** away from screens and arguments; a meal eaten in anger sits badly.' },
        { en: '**Lean on cooling herbs and spices:** coriander, fennel, cumin and mint, instead of chilli and pepper.' },
        { en: '**Choose ghee or coconut oil** over sesame or mustard oil.' },
        { en: '**Go easy on very spicy, sour, salty, fried and fermented food:** pickles, vinegar, tomato-heavy sauces, deep-fried snacks and alcohol.' },
        { en: '**Have sweet, juicy fruit** between meals: pomegranate, grapes, melon, pears.' },
        { en: '**Keep cool drinks to hand:** coconut water, or water with mint or fennel, rather than coffee or iced cola.' },
      ],
    },
    {
      type: 'callout', tone: 'note', title: { en: 'A Pitta day, in brief' },
      text: { en: '**Breakfast:** oat porridge cooked with milk and chopped dates. **Lunch,** the main meal: rice, mung dal, a bottle gourd or cabbage sabzi, cucumber with fresh coriander. **Afternoon:** pomegranate or sweet grapes with coconut water. **Dinner:** chapati with a gourd sabzi and a little ghee.' },
    },
  ],
  interactives: [
    { id: 'food-explorer', props: { view: 'pitta' }, prompt: { en: 'Explore about 180 foods for Pitta. Switch between favour, moderate and go easy on, filter by food group, or search; tap a food to see why.' } },
    { id: 'sample-menus', props: { dosha: 'pitta' }, prompt: { en: 'A Pitta-calming day: switch the diet style and the cuisine, and tap for another option at any meal.' } },
  ],
  forYou: {
    vata: { en: 'Pitta food is cooling, which can chill you. Borrow the regular lunch and the calm eating, but keep your food warm and moist, and keep the sweet and sour tastes that suit you.' },
    pitta: { en: 'This is your lesson. Start with timing: never skip lunch, and make it your main meal. Then swap one hot, sour or salty habit a day, such as a chilli pickle or a second coffee, for something cooling.' },
    kapha: { en: 'Pitta foods like milk, ghee, coconut and sweet fruit are heavy for you. Borrow the bitter greens and the mung; leave the extra sweet and the coconut.' },
    dual: {
      VP: { en: 'Sweet, cooked food calms both your doshas. In hot weather follow this plate; in cold, dry weather move toward the Vata plate, with more warmth and moisture.' },
      PK: { en: 'Bitter and astringent foods calm both your doshas: leafy greens, mung, barley, pomegranate. Take this plate, but keep milk, coconut and sweets modest.' },
    },
    tridoshic: { en: 'Use this plate when Pitta is the one stirred: in the heat of summer and early autumn, or when work is intense and competitive.' },
    unassessed: { en: 'Use this plate when you notice Pitta signs: heartburn, rashes, irritability, feeling too hot. The assessment in Module 4 shows whether Pitta is yours.' },
  },
  tryToday: {
    text: { en: 'Eat lunch today at a regular hour, sitting down, and add one cooling food to it: cucumber, coriander, a gourd vegetable or a glass of coconut water. Notice how you feel at four in the afternoon.' },
    minutes: 3,
    habit: { id: 'regular-cool-lunch', label: { en: 'Eat a calm, regular lunch with one cooling food' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does a Pitta diet help?' },
        tradition: {
          text: { en: 'Cooling, mild, regular food with sweet, bitter and astringent tastes calms Pitta; hot, sour, salty, fried and fermented food raises it.' },
          tags: ['classical', 'modern'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
        },
        research: {
          text: { en: 'No trial has tested a Pitta diet as such. Spicy, sour and fried foods are among the triggers people with heartburn often report, and doctors suggest noticing your own triggers, but that is ordinary medical advice, not evidence for the dosha framework.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Pitta calms with food that is cooling, mild, substantial and moderate, leaning on sweet, bitter and astringent.' },
    { en: 'Go easy on very spicy, sour, salty, fried and fermented food, alcohol and too much coffee.' },
    { en: 'Don’t skip meals: Pitta’s sharp digestion turns into burning and irritability on an empty stomach.' },
    { en: 'Cooling herbs (coriander, fennel, cumin, mint), ghee and sweet fruit are everyday Pitta allies.' },
    { en: 'Cooling is about potency, not temperature: room-temperature cooling foods beat iced drinks.' },
  ],
  quiz: [
    {
      id: '9.2-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Which three tastes does a Pitta-calming diet lean on?' },
      options: [
        { text: { en: 'Sweet, bitter and astringent' }, correct: true, why: { en: 'Right: the three tastes without fire.' } },
        { text: { en: 'Sweet, sour and salty' }, correct: false, why: { en: 'Those calm Vata. Sour and salty contain fire and raise Pitta.' } },
        { text: { en: 'Pungent, bitter and astringent' }, correct: false, why: { en: 'Those calm Kapha. Pungent is the hottest taste and raises Pitta.' } },
        { text: { en: 'Pungent, sour and salty' }, correct: false, why: { en: 'These are the three heating tastes: exactly what Pitta needs less of.' } },
      ],
    },
    {
      id: '9.2-q2', kind: 'true-false', examEligible: true,
      prompt: { en: 'Skipping lunch is a good way for a Pitta type to cool down.' },
      answer: false,
      whyTrue: { en: 'It is false. An empty stomach leaves Pitta’s sharp digestion with nothing to work on, bringing burning and irritability.' },
      whyFalse: { en: 'Right. Pitta types do best with regular meals, and lunch as the main one.' },
    },
    {
      id: '9.2-q3', kind: 'multi',
      prompt: { en: 'Which of these would you go easy on for Pitta? Choose all that apply.' },
      options: [
        { text: { en: 'Chilli pickle' }, correct: true, why: { en: 'Yes: hot, sour and salty at once.' } },
        { text: { en: 'Tomato sauce with vinegar' }, correct: true, why: { en: 'Yes: both are sour and heating.' } },
        { text: { en: 'Coconut water' }, correct: false, why: { en: 'No. Coconut water is sweet and cooling: a Pitta favourite.' } },
        { text: { en: 'Mung dal' }, correct: false, why: { en: 'No. Mung is sweet, astringent and cooling: ideal for Pitta.' } },
        { text: { en: 'A second strong coffee' }, correct: true, why: { en: 'Yes: coffee is heating and sharp.' } },
      ],
    },
    {
      id: '9.2-q4', kind: 'single',
      prompt: { en: 'Which spice mix suits a Pitta type best?' },
      options: [
        { text: { en: 'Coriander, fennel and cumin' }, correct: true, why: { en: 'Right: a classic cooling, digestive combination.' } },
        { text: { en: 'Chilli, black pepper and mustard seeds' }, correct: false, why: { en: 'All three are strongly heating.' } },
        { text: { en: 'Clove, cinnamon and ajwain' }, correct: false, why: { en: 'These are warming spices, better for Vata and Kapha.' } },
        { text: { en: 'Hing and dry ginger' }, correct: false, why: { en: 'Both are heating and pungent.' } },
      ],
    },
    {
      id: '9.2-q5', kind: 'match',
      prompt: { en: 'Match each food to where it sits for Pitta.' },
      pairs: [
        { left: { en: 'Pomegranate' }, right: { en: 'Favour' }, why: { en: 'Sweet and astringent, and one of Charaka’s sour foods that do not raise Pitta.' } },
        { left: { en: 'Carrot' }, right: { en: 'In moderation' }, why: { en: 'Sweet but a little heating: fine in ordinary amounts.' } },
        { left: { en: 'Yogurt' }, right: { en: 'Go easy on' }, why: { en: 'Sour and heating, though it feels cool.' } },
      ],
    },
  ],
  introduces: [],
  safety: ['food-first-aid'],
};
