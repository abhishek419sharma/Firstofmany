import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '6.1',
  module: 'm6',
  title: { en: 'The Seven Tissues' },
  sa: { deva: 'सप्त धातु', iast: 'sapta dhātu' },
  minutes: 12,
  tags: ['classical', 'research'],
  objectives: [
    { en: 'Name the seven tissues in order, and the work each one does' },
    { en: 'Explain how each tissue is built from the one before, and what it gives off along the way' },
    { en: 'Compare the three classical pictures of how the tissues are fed' },
  ],
  hook: {
    setting: 'india',
    art: 'curd-pot',
    text: { en: 'In an Amritsar kitchen, Gurpreet’s grandmother warms the evening milk, stirs in a spoonful of yesterday’s curd and leaves the clay pot covered overnight. By morning it has set. She churns the curd into butter, and later melts the butter slowly until it turns into clear, golden ghee. Each step takes time, and each is made wholly from the one before: no milk, no curd; no curd, no butter; no butter, no ghee. Ayurveda’s commentators used this very picture to explain how a meal becomes you.' },
  },
  core: [
    { type: 'heading', text: { en: 'From food to you' } },
    {
      type: 'p',
      text: { en: 'In Module 5 the [[jatharagni|digestive fire]] split each meal into two: a nourishing essence and waste. This lesson follows the essence. Ayurveda says it builds seven tissues, the [[dhatu|dhatus]], one after another. They are called dhatus because they hold the body up and keep it together, and each one has a job to do.' },
    },
    {
      type: 'table',
      caption: { en: 'The seven tissues and their work' },
      columns: [{ en: 'Tissue' }, { en: 'Its main work' }],
      rows: [
        [{ en: '**1. Plasma**, [[rasa-dhatu|rasa]]' }, { en: '**Nourishing** ({sa|prīṇana}): it carries nourishment from digested food to every part of the body.' }],
        [{ en: '**2. Blood**, [[rakta|rakta]]' }, { en: '**Keeping alive** ({sa|jīvana}): it brings life and colour to the whole body.' }],
        [{ en: '**3. Muscle**, [[mamsa|mamsa]]' }, { en: '**Covering** ({sa|lepana}): it plasters the frame like plaster on a wall, and gives the body its shape.' }],
        [{ en: '**4. Fat**, [[meda|meda]]' }, { en: '**Oiling** ({sa|snehana}): it lubricates and cushions.' }],
        [{ en: '**5. Bone**, [[asthi|asthi]]' }, { en: '**Support** ({sa|dhāraṇa}): it holds the body up.' }],
        [{ en: '**6. Marrow**, [[majja|majja]]' }, { en: '**Filling** ({sa|pūraṇa}): it fills the hollows of the bones. Modern teachers include nerve tissue here.' }],
        [{ en: '**7. Reproductive tissue**, [[shukra|shukra]]' }, { en: '**Conception** ({sa|garbhotpāda}): it creates new life.' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'The list and the seven jobs come from Vagbhata. He adds where each dosha lives among the tissues: Vata in the bones, Pitta in the blood and sweat, and Kapha in the rest. That is one reason a dosha that runs high for a long time tends to show first in “its” tissues.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 11 }],
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Reproductive tissue in women' }, tags: ['classical', 'modern'],
      text: { en: 'The classical texts speak of the seventh tissue as {sa|śukra} in men and often as {sa|ārtava} in women, a word that also means menstrual blood. Modern teachers use “reproductive tissue” for both, and so does this course.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Each tissue feeds the next' } },
    {
      type: 'p',
      text: { en: 'The tissues are built in a chain. Each has its own [[dhatvagni|tissue fire]], which you met in Lesson 5.1. It takes what reaches it, builds its own tissue, and passes the rest along. Plasma feeds blood, blood feeds muscle, and so on, down to reproductive tissue, the most refined of the seven.' },
    },
    {
      type: 'diagram',
      id: 'tissue-cascade',
      alt: { en: 'Digested food flows down a column of seven bowls, from plasma to reproductive tissue. Beside each bowl are its secondary tissues and its waste. Below the last bowl, a single drop: ojas, the essence of all seven.' },
      longDesc: { en: 'At the top, a bowl of digested food. Below it, seven bowls in a column, each flowing into the one below: plasma, blood, muscle, fat, bone, marrow and reproductive tissue, each with its Sanskrit name. Two columns beside the bowls name what each gives off. The first names its secondary tissues: breast milk and menstrual blood for plasma; tendons and vessels for blood; muscle fat and skin for muscle; sinews for fat; none for the last three. The second names its wastes: mucus (Kapha) for plasma; bile (Pitta) for blood; ear wax and nasal mucus for muscle; sweat for fat; the hair of the head and body for bone; the oil of the eyes, skin and stool for marrow; and none for reproductive tissue. Under the last bowl a single golden drop is labelled “Ojas: the essence of all seven”.' },
      caption: { en: 'Seven tissues in sequence, with what each gives off (functions: Ashtanga Hridayam, Sutrasthana ch. 11; by-products: Charaka Samhita, Chikitsa Sthana ch. 15).' },
    },
    {
      type: 'p',
      text: { en: 'The chain takes time. Sushruta says nourishment stays about five days in each tissue, so it becomes reproductive tissue in about a month. What you eat today is still building you weeks from now.' },
      cite: [{ text: 'sushruta', sthana: 'sutra', chapter: 14 }],
    },
    { type: 'heading', text: { en: 'Secondary tissues and by-products' } },
    {
      type: 'p',
      text: { en: 'As each tissue is built, it gives off two other things. The first are [[upadhatu|secondary tissues]]: useful structures that serve the body but do not feed the next tissue in the chain. The second are by-products, each tissue’s own small [[mala|wastes]]. Charaka lists both.' },
      cite: [{ text: 'charaka', sthana: 'chikitsa', chapter: 15 }],
    },
    {
      type: 'table',
      caption: { en: 'What each tissue gives off (Charaka Samhita, Chikitsa Sthana ch. 15)' },
      columns: [{ en: 'Tissue' }, { en: 'Secondary tissues' }, { en: 'By-product' }],
      rows: [
        [{ en: 'Plasma' }, { en: 'Breast milk, menstrual blood' }, { en: 'Kapha, as mucus' }],
        [{ en: 'Blood' }, { en: 'Tendons, blood vessels' }, { en: 'Pitta, as bile' }],
        [{ en: 'Muscle' }, { en: 'Muscle fat, the six layers of the skin' }, { en: 'The wastes of the body’s openings, such as ear wax' }],
        [{ en: 'Fat' }, { en: 'Sinews' }, { en: 'Sweat' }],
        [{ en: 'Bone' }, { en: 'None named' }, { en: 'The hair of the head and body' }],
        [{ en: 'Marrow' }, { en: 'None named' }, { en: 'The oiliness of the eyes, skin and stool' }],
        [{ en: 'Reproductive tissue' }, { en: 'None named' }, { en: 'None named' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'Some of these surprise modern readers: hair as a by-product of bone, sweat as a by-product of fat. They are observations from a time before microscopes, and they show how the physicians thought: everything the body makes, it makes from food, through the tissues.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Three pictures of how the tissues are fed' } },
    {
      type: 'p',
      text: { en: 'Charaka and Sushruta say the tissues are fed in turn, but not exactly how. Later commentators on their works offered three pictures, each called a {sa|nyāya}, a principle shown by an example.' },
    },
    {
      type: 'list',
      items: [
        { en: '**Milk into curd** ({sa|kṣīra-dadhi nyāya}): milk sets into curd, curd is churned into butter, and butter becomes ghee. Each tissue is wholly transformed into the next, so the last is fed only after all the others.' },
        { en: '**Irrigation channels** ({sa|kedārī-kulyā nyāya}): water runs along a channel past a row of fields. The first field drinks first, and each takes its share as the water flows on.' },
        { en: '**Pigeons at the threshing floor** ({sa|khale-kapota nyāya}): pigeons fly down to the grain and carry it back to their own nests, near ones sooner, distant ones later. Each tissue picks out what it needs and takes it by its own path.' },
      ],
    },
    {
      type: 'p',
      text: { en: 'The pictures disagree on one point: is a tissue used up to make the next, or does each take its share from a passing stream? The commentators argued over which fits best, and some combined them. All three agree on the order, and on the idea that a tissue can only be as good as the nourishment that reaches it.' },
    },
    { type: 'heading', text: { en: 'A loose fit with modern physiology' } },
    {
      type: 'callout', tone: 'note', title: { en: 'Not quite the same tissues' }, tags: ['modern'],
      text: { en: 'The seven names sound like modern anatomy, and the match is close for blood, muscle, fat and bone. But the dhatus are defined by what they do, not by what a microscope shows. {sa|Rasa} covers plasma, lymph and the fluid between cells; {sa|majjā} covers both marrow and nerve tissue in modern teaching. Read the dhatus as a map of the body’s work, not as a list of cell types.' },
    },
  ],
  interactives: [
    { id: 'nourishment-cascade', prompt: { en: 'Tap each tissue to see its work, its secondary tissues and its waste. Then switch between the three pictures of how the tissues are fed, and watch the flow change.' } },
  ],
  forYou: {
    vata: { en: 'Vagbhata places Vata in the bones, and teachers link Vata that runs high for long with dryness and thinning: dry skin, cracking joints, brittle nails. Warm, regular meals with some good oil keep the whole chain fed.' },
    pitta: { en: 'Vagbhata places Pitta in the blood and sweat. Teachers link Pitta that runs high with heated blood: flushing, rashes, a tendency to bleed or bruise easily. Regular meals and cooling foods keep the chain calm.' },
    kapha: { en: 'Vagbhata places Kapha in most of the tissues: plasma, muscle, fat, marrow and reproductive tissue. When Kapha builds up, teachers say the heavier tissues, fat above all, tend to grow too much. Lighter meals and daily movement keep the chain in proportion.' },
    dual: {
      VP: { en: 'As a Vata-Pitta type, watch for dryness in the bones and joints and heat in the blood and skin. Regular, warm meals that are not too spicy suit both.' },
      PK: { en: 'As a Pitta-Kapha type, watch for heat in the blood and skin and for heaviness in the fat. Fresh, light meals that are not too oily suit both.' },
      VK: { en: 'As a Vata-Kapha type, your tissues can swing between dry and heavy. Warm, cooked, lightly spiced meals at regular times suit both.' },
    },
    tridoshic: { en: 'With all three doshas close, no tissue is especially at risk. Keep your fire steady, and the chain of seven stays well fed.' },
    unassessed: { en: 'Whatever your type, every tissue depends on the one before, and all of them on your digestive fire. Look after the fire, and the tissues follow.' },
  },
  tryToday: {
    text: { en: 'Take a tissue snapshot. In daylight, look at your skin, lips, nails and hair, and press a fingertip into the muscle of your calf. Write one word for each: dry or moist, pale or pink, brittle or strong, firm or soft. This is noticing, not diagnosing. Repeat it in a month, the time Sushruta gives for nourishment to reach the seventh tissue, and compare.' },
    minutes: 3,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Is the body rebuilt from food?' },
        tradition: {
          text: { en: 'The essence of digested food builds seven tissues in turn, from plasma to reproductive tissue, each from the one before.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'chikitsa', chapter: 15 }],
        },
        research: {
          text: { en: 'The body really does rebuild itself from food, all the time. One estimate puts the turnover at about 330 billion cells a day, most of them blood cells and cells lining the gut.[^sender-milo-2021] The building blocks for every new cell come from what you eat. The chain itself is not how physiology sees it, though: the blood carries nutrients to all the tissues at once, and one tissue does not turn into the next.' },
          evidence: 'strong',
          refs: ['sender-milo-2021'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Seven tissues, in order: plasma, blood, muscle, fat, bone, marrow and reproductive tissue.' },
    { en: 'Each has its work: nourishing, keeping alive, covering, oiling, support, filling and creating new life (Ashtanga Hridayam, Sutrasthana ch. 11).' },
    { en: 'Each tissue is built from the one before by its own fire, and gives off secondary tissues and by-products (Charaka Samhita, Chikitsa Sthana ch. 15).' },
    { en: 'Later commentators pictured the feeding as milk turning into curd, water flowing through irrigation channels, or pigeons carrying grain to their nests.' },
    { en: 'It takes time: about a month from plasma to reproductive tissue, according to Sushruta.' },
  ],
  quiz: [
    {
      id: '6.1-q1', kind: 'single', examEligible: true,
      prompt: { en: 'What is a dhatu?' },
      options: [
        { text: { en: 'One of the seven tissues that hold up and nourish the body, built in turn from digested food' }, correct: true, why: { en: 'Right. The dhatus are built one after another from the essence of food, and each has its own work.' } },
        { text: { en: 'A waste product the body must eliminate' }, correct: false, why: { en: 'Wastes are malas. Dhatus are the tissues that hold the body up.' } },
        { text: { en: 'One of the three doshas' }, correct: false, why: { en: 'The doshas are Vata, Pitta and Kapha. The dhatus are the tissues they act on.' } },
        { text: { en: 'A channel that carries food through the body' }, correct: false, why: { en: 'Channels come in Lesson 6.3. A dhatu is a tissue, not a channel.' } },
      ],
    },
    {
      id: '6.1-q2', kind: 'order',
      prompt: { en: 'Put the first six tissues in the order they are built.' },
      items: [
        { text: { en: 'Plasma' }, why: { en: 'Plasma comes first, made directly from the essence of digested food.' } },
        { text: { en: 'Blood' }, why: { en: 'Blood is built from plasma.' } },
        { text: { en: 'Muscle' }, why: { en: 'Muscle is built from blood.' } },
        { text: { en: 'Fat' }, why: { en: 'Fat is built from muscle.' } },
        { text: { en: 'Bone' }, why: { en: 'Bone is built from fat.' } },
        { text: { en: 'Marrow' }, why: { en: 'Marrow is built from bone, and reproductive tissue comes last of all.' } },
      ],
    },
    {
      id: '6.1-q3', kind: 'match', examEligible: true,
      prompt: { en: 'Match each tissue to its main work.' },
      pairs: [
        { left: { en: 'Plasma' }, right: { en: 'Nourishing' }, why: { en: 'Plasma carries nourishment from food to every part of the body.' } },
        { left: { en: 'Blood' }, right: { en: 'Keeping alive' }, why: { en: 'Blood brings life and colour to the body.' } },
        { left: { en: 'Muscle' }, right: { en: 'Covering' }, why: { en: 'Muscle plasters the frame and gives the body its shape.' } },
        { left: { en: 'Fat' }, right: { en: 'Oiling' }, why: { en: 'Fat lubricates and cushions.' } },
        { left: { en: 'Bone' }, right: { en: 'Support' }, why: { en: 'Bone holds the body up.' } },
      ],
    },
    {
      id: '6.1-q4', kind: 'single',
      prompt: { en: 'In the irrigation picture, how are the tissues fed?' },
      options: [
        { text: { en: 'Nourishment flows past each tissue in turn, and each takes its share as it passes' }, correct: true, why: { en: 'Right. Like fields along a channel, the first drinks first and the rest take what flows on.' } },
        { text: { en: 'Each tissue is wholly turned into the next, like milk into curd' }, correct: false, why: { en: 'That is the milk-into-curd picture, a different idea.' } },
        { text: { en: 'Each tissue picks out what it needs and carries it home by its own path' }, correct: false, why: { en: 'That is the picture of pigeons at the threshing floor.' } },
        { text: { en: 'All seven tissues are fed at the same moment, straight from the stomach' }, correct: false, why: { en: 'All three classical pictures keep the order: plasma first, reproductive tissue last.' } },
      ],
    },
    {
      id: '6.1-q5', kind: 'true-false',
      prompt: { en: 'Charaka names sweat as the by-product of the fat tissue.' },
      answer: true,
      whyTrue: { en: 'Right. In Charaka’s list, fat gives off sweat, and bone gives off the hair of the head and body.' },
      whyFalse: { en: 'It is true. Charaka names sweat as the by-product of fat (Charaka Samhita, Chikitsa Sthana ch. 15).' },
    },
  ],
  introduces: ['rasa-dhatu', 'rakta', 'mamsa', 'meda', 'asthi', 'majja', 'shukra', 'upadhatu'],
};
