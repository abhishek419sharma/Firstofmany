import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '9.1',
  module: 'm9',
  title: { en: 'Eating for Vata' },
  minutes: 12,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Explain what pathya, wholesome, means, and why it depends on the person and the moment' },
    { en: 'Describe a Vata-calming diet: warm, moist, grounding and regular, leaning on sweet, sour and salty' },
    { en: 'Choose what to favour and what to go easy on in each food group, in your own diet style' },
  ],
  hook: {
    setting: 'india',
    art: 'desk-dinner',
    text: { en: 'Meera is a 29-year-old architect in Pune who runs on deadlines. Breakfast is a black coffee on her scooter; lunch is a cold sandwich at her desk at three; dinner is whatever is left when she gets home at ten. Every autumn the same things come back: a bloated stomach by evening, dry, cracking heels, and nights when her mind will not stop planning. Visiting a friend, she makes a dinner of crackers and black tea, and her friend’s grandmother says only: “Child, you eat like the wind.”' },
  },
  core: [
    { type: 'heading', text: { en: 'Wholesome for whom?' } },
    {
      type: 'p',
      text: { en: 'Charaka’s word for a wholesome food or habit is [[pathya|pathya]]: one that does no harm to the body’s channels and is pleasing to the mind. Its opposite is [[apathya|apathya]]. He adds a point that runs through this whole module: the same food can be wholesome or unwholesome depending on how much you eat, when, how it is prepared, where you live, your body and the state of your doshas.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 25 }],
    },
    { type: 'term', term: 'pathya' },
    {
      type: 'p',
      text: { en: 'So the lists in this lesson and the next two are not good foods and bad foods. They are what tends to be wholesome while a particular dosha is the one you need to calm: what to favour, what to have in moderation and what to go easy on.' },
    },
    { type: 'heading', text: { en: 'The Vata plate: warm, moist, grounding, regular' } },
    {
      type: 'p',
      text: { en: 'Vata is light, dry, cold, rough and always moving. Its opposites calm it: food that is **warm, moist and a little oily, soft, nourishing, and eaten at regular times**. In taste terms that means leaning on **sweet, sour and salty**, the three tastes that calm Vata, and keeping pungent, bitter and astringent as accents.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
    },
    {
      type: 'diagram',
      id: 'vata-plate',
      alt: { en: 'An illustrated Vata plate: a bowl of soupy dal with ghee, rice, cooked root vegetables and a few soaked almonds and dates, with steam rising, surrounded by the qualities warm, moist, grounding and regular.' },
      longDesc: { en: 'The plate holds warm rice, a bowl of soupy dal with a spoon of ghee, cooked pumpkin and carrot, and a small pile of soaked almonds and dates. Steam rises from the bowl. Around the plate are four words: warm, moist, grounding, regular. Below it are the three tastes to favour, sweet, sour and salty, and the things to go easy on: raw, cold, dry and light food.' },
      caption: { en: 'The Vata plate: warm, moist, grounding and regular, leaning on sweet, sour and salty.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Food group by food group' } },
    {
      type: 'table',
      caption: { en: 'Vata: what to favour and what to go easy on' },
      columns: [{ en: 'Food group' }, { en: 'Favour' }, { en: 'Go easy on' }],
      rows: [
        [{ en: 'Grains' }, { en: 'white rice, red rice, wheat, oats, quinoa, semolina, pasta' }, { en: 'barley, bajra, ragi, jowar, corn, buckwheat, puffed rice, bread (yeasted)' }],
        [{ en: 'Pulses' }, { en: 'urad dal, horse gram' }, { en: 'kidney beans, chickpeas, black chickpeas, chana dal, masoor dal, toor dal, sprouted mung, green peas, black-eyed peas' }],
        [{ en: 'Vegetables' }, { en: 'pumpkin, bottle gourd, ash gourd, sweet potato, carrot, beetroot, okra, asparagus, drumstick, fenugreek leaves, garlic' }, { en: 'lettuce and salad leaves, cabbage, cauliflower, broccoli, kale, celery, potato, eggplant, mushrooms, tomato, onion, bitter gourd' }],
        [{ en: 'Fruits' }, { en: 'mango, banana, dates, figs, raisins, grapes, coconut, papaya, orange, lime and lemon, plums, avocado, amla' }, { en: 'apple, pear, watermelon, jamun' }],
        [{ en: 'Dairy' }, { en: 'cow’s milk, ghee, butter, cream, yogurt, buttermilk, paneer' }, { en: 'ice cream' }],
        [{ en: 'Oils and fats' }, { en: 'sesame oil, mustard oil, olive oil, coconut oil, groundnut oil' }, { en: '—' }],
        [{ en: 'Spices and herbs' }, { en: 'ginger, cumin, cinnamon, green cardamom, fennel seed, turmeric, clove, hing, ajwain, mustard seeds, fenugreek seeds, nutmeg, tulsi' }, { en: '—' }],
        [{ en: 'Nuts and seeds' }, { en: 'almonds, walnuts, cashews, pistachios, sesame seeds, flaxseed, sunflower seeds, pumpkin seeds, makhana' }, { en: '—' }],
        [{ en: 'Sweeteners' }, { en: 'jaggery, rock sugar, maple syrup' }, { en: '—' }],
        [{ en: 'Drinks' }, { en: 'coconut water, almond milk, oat milk, coconut milk, sugarcane juice' }, { en: 'coffee, black tea, green tea, fizzy drinks' }],
        [{ en: 'Meat and fish' }, { en: 'chicken, goat meat, fish, sea fish, prawns' }, { en: '—' }],
        [{ en: 'Eggs' }, { en: 'eggs' }, { en: '—' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'Anything not listed, such as mung dal, peanuts, honey or chilli, sits in the middle: fine in moderate amounts. A dash means nothing in that group needs cutting back. The Food Explorer below shows all three lists for about 180 foods, and the menus show a full Vata day in your diet style.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Beans and Vata' },
      text: { en: 'Most beans are drying and windy, which is why so many sit on the right of the table. Cook them soft, with ghee, cumin, ginger and a pinch of hing. Mung dal, which Charaka calls the best of the pulses (Sutrasthana ch. 27), is the gentlest; urad dal, heavy and oily, is the dal that suits Vata best.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'How you eat matters as much as what' } },
    {
      type: 'list',
      items: [
        { en: '**Eat at regular times, and don’t skip meals.** Vata is the dosha most upset by irregularity.' },
        { en: '**Choose warm, cooked, soupy food:** dals, khichdi, stews, porridge and soups, over cold or dry food.' },
        { en: '**Add good fats:** a spoon of ghee, sesame oil for cooking, a few soaked almonds.' },
        { en: '**Use warming, digestive spices:** ginger, cumin, cinnamon, fennel and a pinch of hing.' },
        { en: '**Sip warm water or ginger tea** through the day, and go easy on iced drinks, coffee and fizzy drinks.' },
        { en: '**Sit down to eat,** somewhere calm, and give the meal your attention.' },
        { en: '**Go easy on raw, cold, dry and light food:** big raw salads, crackers, puffed snacks, and leftovers eaten cold from the fridge.' },
      ],
    },
    {
      type: 'callout', tone: 'note', title: { en: 'A Vata day, in brief' },
      text: { en: '**Breakfast:** warm porridge with soaked raisins and cardamom. **Lunch,** the main meal: rice, mung dal with ghee, cooked pumpkin or bottle gourd, a little lime pickle. **Afternoon:** a few soaked almonds and dates with ginger tea. **Dinner,** early and simple: khichdi with ghee.' },
    },
  ],
  interactives: [
    { id: 'food-explorer', props: { view: 'vata' }, prompt: { en: 'Explore about 180 foods for Vata. Switch between favour, moderate and go easy on, filter by food group, or search; tap a food to see why.' } },
    { id: 'sample-menus', props: { dosha: 'vata' }, prompt: { en: 'A Vata-calming day: switch the diet style and the cuisine, and tap for another option at any meal.' } },
  ],
  forYou: {
    vata: { en: 'This is your lesson. Start with timing: three warm meals at regular hours will do more than any single food. Then add ghee, soupy dals and warming spices, and swap one cold or dry snack a day for something warm and moist.' },
    pitta: { en: 'Vata foods are warm and oily, which can heat you. Borrow the regular meal times and the cooked food, but keep spices mild and lean on sweet rather than sour and salty.' },
    kapha: { en: 'Vata foods are heavy and oily, the opposite of what you need most of the time. Borrow the warmth and the spices; leave the extra ghee, nuts and sweet fruit for Vata types.' },
    dual: {
      VP: { en: 'Sweet, warm, cooked food calms both your doshas. Take the Vata plate but keep sour, salty and hot spices light, especially in summer.' },
      VK: { en: 'Warm, cooked, well-spiced food helps both your doshas. Take the warmth and spices of the Vata plate, and keep heavy, oily and sweet foods modest unless Vata is clearly the one raised.' },
    },
    tridoshic: { en: 'Use this plate when Vata is the one stirred: in the dry, windy, cold weeks of autumn and early winter, when travelling, or when life is irregular.' },
    unassessed: { en: 'Use this plate when you notice Vata signs: dryness, wind and bloating, cold hands, a racing mind. The assessment in Module 4 shows whether Vata is yours.' },
  },
  tryToday: {
    text: { en: 'Make one meal today warm, cooked and soupy, with a spoon of ghee and a pinch of cumin or ginger, and eat it sitting down at a regular time. Notice your digestion and your mood an hour later.' },
    minutes: 3,
    habit: { id: 'warm-regular-meal', label: { en: 'Eat one warm, cooked meal at a regular time' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does a Vata diet help?' },
        tradition: {
          text: { en: 'Warm, moist, oily, regular food with sweet, sour and salty tastes calms Vata; raw, cold, dry and light food raises it.' },
          tags: ['classical', 'modern'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
        },
        research: {
          text: { en: 'No trial has tested a Vata diet as such. Some of its advice, like regular meals, cooked vegetables, pulses and whole grains, overlaps with ordinary nutrition advice, but that overlap is not evidence for the dosha framework itself.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Pathya, wholesome, is what does no harm to the body’s channels and pleases the mind; apathya is its opposite (Charaka Samhita, Sutrasthana ch. 25).' },
    { en: 'The same food can be wholesome or not depending on the amount, time, preparation, place, body and doshas: the lists are guides, not verdicts on foods.' },
    { en: 'Vata calms with food that is warm, moist, a little oily, soft, nourishing and regular, leaning on sweet, sour and salty.' },
    { en: 'Go easy on raw, cold, dry and light food, most beans, and stimulants like coffee.' },
    { en: 'How you eat matters as much as what: regular times, sitting down, warm drinks.' },
  ],
  quiz: [
    {
      id: '9.1-q1', kind: 'single', examEligible: true,
      prompt: { en: 'What does Charaka mean by pathya?' },
      options: [
        { text: { en: 'Food or habit that does no harm to the body’s channels and pleases the mind' }, correct: true, why: { en: 'Right. That is his definition, with apathya as the opposite.' } },
        { text: { en: 'Food that is always good for everyone' }, correct: false, why: { en: 'No. He stresses that the same food can be wholesome or not depending on amount, time, preparation, place, body and doshas.' } },
        { text: { en: 'Food from the classical texts only' }, correct: false, why: { en: 'Pathya describes the effect on a person, not where the food is mentioned.' } },
        { text: { en: 'A fasting diet' }, correct: false, why: { en: 'Pathya simply means wholesome; it is not a kind of fast.' } },
      ],
    },
    {
      id: '9.1-q2', kind: 'multi', examEligible: true,
      prompt: { en: 'Which qualities does a Vata-calming meal aim for? Choose all that apply.' },
      options: [
        { text: { en: 'Warm' }, correct: true, why: { en: 'Yes. Warmth counters Vata’s cold.' } },
        { text: { en: 'Moist and a little oily' }, correct: true, why: { en: 'Yes. Moisture and oil counter Vata’s dryness.' } },
        { text: { en: 'Eaten at regular times' }, correct: true, why: { en: 'Yes. Regular meals steady a dosha that is always moving.' } },
        { text: { en: 'Light and dry' }, correct: false, why: { en: 'No. Light and dry are Vata’s own qualities, so they raise it.' } },
        { text: { en: 'Raw and cold' }, correct: false, why: { en: 'No. Raw, cold food adds to Vata’s cold and roughness.' } },
      ],
    },
    {
      id: '9.1-q3', kind: 'single',
      prompt: { en: 'Which breakfast best suits Vata on a cold, windy morning?' },
      options: [
        { text: { en: 'Warm porridge with soaked raisins, cardamom and a little ghee' }, correct: true, why: { en: 'Right: warm, moist, sweet and gently spiced.' } },
        { text: { en: 'An iced smoothie with raw greens' }, correct: false, why: { en: 'Cold and raw: both raise Vata.' } },
        { text: { en: 'Crackers and black coffee' }, correct: false, why: { en: 'Dry, light and stimulating: a classic Vata-raising breakfast.' } },
        { text: { en: 'Nothing: skip it and eat a big lunch' }, correct: false, why: { en: 'Skipping meals unsettles Vata, the dosha that most needs regularity.' } },
      ],
    },
    {
      id: '9.1-q4', kind: 'true-false',
      prompt: { en: 'For Vata, most beans are best cooked soft with ghee and warming spices such as cumin, ginger and hing.' },
      answer: true,
      whyTrue: { en: 'Right. Most beans are drying and windy; slow cooking, fat and digestive spices make them easier for Vata.' },
      whyFalse: { en: 'It is true. Beans are drying and windy, so they are cooked soft with ghee and digestive spices.' },
    },
    {
      id: '9.1-q5', kind: 'match',
      prompt: { en: 'Match each food to where it sits for Vata.' },
      pairs: [
        { left: { en: 'Ghee' }, right: { en: 'Favour' }, why: { en: 'Oily, warm in effect and nourishing: one of the best Vata foods.' } },
        { left: { en: 'Mung dal' }, right: { en: 'In moderation' }, why: { en: 'Gentle and easy to digest, but a little drying: best cooked soft with ghee.' } },
        { left: { en: 'Raw salad leaves' }, right: { en: 'Go easy on' }, why: { en: 'Raw, cold, light and rough: all Vata’s own qualities.' } },
      ],
    },
  ],
  introduces: ['pathya', 'apathya'],
  safety: ['food-first-aid'],
};
