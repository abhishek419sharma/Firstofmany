import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '8.4',
  module: 'm8',
  title: { en: 'Vipaka and Prabhava' },
  sa: { deva: 'विपाक', iast: 'vipāka' },
  minutes: 11,
  tags: ['classical'],
  objectives: [
    { en: 'Describe the three post-digestive effects, and which tastes lead to each' },
    { en: 'Explain how vipaka shapes a food’s long-term effect on the tissues and elimination' },
    { en: 'Say what prabhava is, using Charaka’s own example' },
  ],
  hook: {
    setting: 'global',
    art: 'rice-chewing',
    text: { en: 'In a mindful-eating class in Kyoto, Hana is asked to chew one mouthful of plain rice for a full minute without swallowing. At first it tastes of almost nothing. By thirty seconds it is faintly sweet; by the end it is clearly sweet, as if someone had stirred in sugar. The teacher explains that her saliva is already digesting the rice, turning starch into sugar. Ayurveda takes the idea further: a food keeps changing all the way through digestion, and what it becomes at the end shapes what it does to you over the weeks that follow.' },
  },
  core: [
    { type: 'heading', text: { en: 'Three stages of a food' } },
    {
      type: 'p',
      text: { en: 'Ayurveda follows a food through three stages. On the tongue you meet its taste, rasa. During digestion it acts through its potency, virya, heating or cooling. After digestion it settles into its [[vipaka|post-digestive effect]], {sa|vipāka}: the taste it turns into once [[agni|agni]] has transformed it.' },
    },
    {
      type: 'diagram',
      id: 'digestion-timeline',
      alt: { en: 'A timeline of a food’s journey in three stages: taste on the tongue, potency during digestion, post-digestive effect afterwards.' },
      longDesc: { en: 'Three panels from left to right, joined by an arrow. First, the tongue, labelled “Rasa: taste, felt at once”. Second, the belly with a flame, labelled “Virya: potency, heating or cooling, acting during digestion”. Third, the body’s tissues, labelled “Vipaka: the effect after digestion, sweet, sour or pungent, acting over days and weeks”. Below the vipaka panel, three small arrows show sweet and salty leading to sweet; sour to sour; pungent, bitter and astringent to pungent. A small star at the end is labelled “Prabhava: a special action the rules cannot predict”.' },
      caption: { en: 'Taste, potency and post-digestive effect (Charaka Samhita, Sutrasthana ch. 26).' },
    },
    { type: 'term', term: 'vipaka' },
    { type: 'heading', text: { en: 'Three after-effects' } },
    {
      type: 'p',
      text: { en: 'Charaka gives three vipakas. Sweet and salty tastes end sweet; sour ends sour; pungent, bitter and astringent mostly end pungent. Sushruta counts only two, a heavy sweet and a light pungent.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 26 }, { text: 'sushruta' }],
    },
    {
      type: 'table',
      caption: { en: 'The three post-digestive effects' },
      columns: [{ en: 'Vipaka' }, { en: 'Usually from' }, { en: 'Long-term effect' }],
      rows: [
        [{ en: '**Sweet**' }, { en: 'sweet and salty tastes' }, { en: 'Builds the tissues and helps urine and stool pass easily; heavy, and raises Kapha.' }],
        [{ en: '**Sour**' }, { en: 'sour taste' }, { en: 'Warms and sharpens digestion; raises Pitta, with acidity and heat in excess.' }],
        [{ en: '**Pungent**' }, { en: 'pungent, bitter and astringent tastes' }, { en: 'Lightens and dries; raises Vata, and in excess can leave the bowels dry and the tissues underfed.' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'Taste and potency act within hours. Vipaka works over days and weeks, on the tissues and on elimination. That is why a food can feel one way when you eat it and act another way over time. Dry ginger, for example, is pungent and heating, yet modern tables give it a sweet vipaka, part of why it is gentle enough for daily use, while black pepper ends pungent.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Prabhava: the special action' } },
    {
      type: 'p',
      text: { en: 'Sometimes two substances match in taste, potency and after-effect, yet act differently. Charaka’s example is two plants, chitraka and danti. Both are pungent, both heating and both pungent after digestion, yet only danti purges. He puts the difference down to [[prabhava|prabhava]], {sa|prabhāva}: a special action that the rules cannot predict.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 26 }],
    },
    { type: 'term', term: 'prabhava' },
    {
      type: 'p',
      text: { en: 'Prabhava is the tradition admitting that its rules are not the whole story. It is used mostly to explain why particular herbs have particular effects. In everyday food it is rare: taste, potency, after-effect and qualities explain most of what you eat.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Which wins?' }, tags: ['modern'],
      text: { en: 'Modern teachers often sum it up like this: potency can override taste, the after-effect shapes the long run, and a special action overrides them all. Treat it as a rule of thumb, not a law.' },
    },
    { type: 'heading', text: { en: 'Reading a food in full' } },
    {
      type: 'p',
      text: { en: 'Put the pieces together and you can read any food. Take mung dal: astringent and sweet in taste, cooling in potency, pungent after digestion, light and dry in quality. That makes it kind to Pitta and Kapha. On its own it is slightly drying for Vata, which is why it is cooked soft with ghee, cumin and ginger, the way kitchari is made.' },
    },
  ],
  interactives: [
    { id: 'food-journey', prompt: { en: 'Follow a food from the tongue, through digestion, to its after-effect. Switch foods to compare them, and look for the exceptions.' } },
  ],
  forYou: {
    vata: { en: 'Sweet-vipaka foods build and moisten you: cooked grains, root vegetables, milk, ghee, ripe sweet fruit. Pungent-vipaka foods are drying for you; balance them with oil and warmth.' },
    pitta: { en: 'Sour-vipaka foods add heat over time: yogurt, tomato, vinegar, sour fruit. Sweet-vipaka foods steady you: rice, milk, ghee, coconut, sweet fruit.' },
    kapha: { en: 'Pungent-vipaka foods lighten you over time: pulses, leafy greens, spices, barley, millets. Sweet-vipaka foods are the ones to keep modest.' },
    dual: {
      VP: { en: 'Sweet-vipaka foods suit both your doshas; sour-vipaka foods suit Vata but heat Pitta, so save them for the cooler months.' },
      PK: { en: 'Pungent-vipaka foods that are also cooling, such as mung, greens and coriander, suit both your doshas.' },
      VK: { en: 'Sweet-vipaka foods steady your Vata and pungent-vipaka foods lighten your Kapha. Warm, cooked meals with spices give you a little of both.' },
    },
    tridoshic: { en: 'Notice the long-run pattern: a diet of mostly sweet-vipaka foods builds, mostly pungent-vipaka foods lighten. Balance them across the week.' },
    unassessed: { en: 'Think in weeks, not meals: what a food does over time matters as much as how it feels when you eat it.' },
  },
  tryToday: {
    text: { en: 'Choose one food you eat every day. Look it up in the Journey of a Food, or reason it out yourself: what is its taste, its potency and its after-effect? Decide whether it suits you as it is, or with a change to how you cook it.' },
    minutes: 4,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Do foods have lasting after-effects?' },
        tradition: {
          text: { en: 'After digestion each food settles into a sweet, sour or pungent effect that shapes its long-term action on the tissues and elimination.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 26 }],
        },
        research: {
          text: { en: 'Vipaka has not been studied, and there is no agreed way to measure it. Modern nutrition does describe foods whose long-term effects differ from their first taste, such as bland starches that are digested into sugar, but that is a separate idea, not a test of vipaka.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Ayurveda follows a food through taste on the tongue, potency during digestion and vipaka after digestion.' },
    { en: 'Sweet and salty end sweet; sour ends sour; pungent, bitter and astringent mostly end pungent (Charaka Samhita, Sutrasthana ch. 26).' },
    { en: 'Vipaka shapes the long-term effect: sweet builds, sour heats, pungent lightens and dries.' },
    { en: 'Prabhava is a special action that the rules cannot predict: of two plants alike in every other way, only danti purges.' },
  ],
  quiz: [
    {
      id: '8.4-q1', kind: 'multi', examEligible: true,
      prompt: { en: 'Which tastes usually end in a pungent vipaka? Choose all that apply.' },
      options: [
        { text: { en: 'Pungent' }, correct: true, why: { en: 'Yes. It stays pungent after digestion.' } },
        { text: { en: 'Bitter' }, correct: true, why: { en: 'Yes. Bitter mostly ends pungent.' } },
        { text: { en: 'Astringent' }, correct: true, why: { en: 'Yes. Astringent mostly ends pungent.' } },
        { text: { en: 'Salty' }, correct: false, why: { en: 'No. Salty ends sweet, like sweet itself.' } },
        { text: { en: 'Sour' }, correct: false, why: { en: 'No. Sour ends sour.' } },
      ],
    },
    {
      id: '8.4-q2', kind: 'single', examEligible: true,
      prompt: { en: 'What does vipaka describe?' },
      options: [
        { text: { en: 'What a food becomes after digestion, which shapes its long-term effect' }, correct: true, why: { en: 'Right. It is the post-digestive effect.' } },
        { text: { en: 'The first taste on the tongue' }, correct: false, why: { en: 'That is rasa, the taste.' } },
        { text: { en: 'Whether a food is heating or cooling' }, correct: false, why: { en: 'That is virya, the potency.' } },
        { text: { en: 'A special action that no rule can predict' }, correct: false, why: { en: 'That is prabhava.' } },
      ],
    },
    {
      id: '8.4-q3', kind: 'single',
      prompt: { en: 'Chitraka and danti share taste, potency and vipaka, yet only danti purges. What does Charaka call the difference?' },
      options: [
        { text: { en: 'Prabhava' }, correct: true, why: { en: 'Right. A special action beyond what taste, potency and after-effect predict.' } },
        { text: { en: 'Vipaka' }, correct: false, why: { en: 'Their vipaka is the same: both end pungent.' } },
        { text: { en: 'Virya' }, correct: false, why: { en: 'Their potency is the same: both are heating.' } },
        { text: { en: 'Rasa' }, correct: false, why: { en: 'Their taste is the same: both are pungent.' } },
      ],
    },
    {
      id: '8.4-q4', kind: 'order',
      prompt: { en: 'Put the stages in the order a food meets them.' },
      items: [
        { text: { en: 'Taste on the tongue (rasa)' }, why: { en: 'First, the moment it touches your tongue.' } },
        { text: { en: 'Potency during digestion (virya)' }, why: { en: 'Next, heating or cooling as it is digested.' } },
        { text: { en: 'Effect after digestion (vipaka)' }, why: { en: 'Last, the effect that unfolds over days and weeks.' } },
      ],
    },
    {
      id: '8.4-q5', kind: 'true-false',
      prompt: { en: 'Charaka and Sushruta agree on how many vipakas there are.' },
      answer: false,
      whyTrue: { en: 'It is false. Charaka gives three, sweet, sour and pungent; Sushruta counts two, sweet and pungent.' },
      whyFalse: { en: 'Right. Charaka gives three; Sushruta counts two, a heavy sweet and a light pungent.' },
    },
  ],
  introduces: ['vipaka', 'prabhava'],
};
