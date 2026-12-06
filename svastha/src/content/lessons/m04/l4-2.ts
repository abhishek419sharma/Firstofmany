import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '4.2',
  module: 'm4',
  title: { en: 'Vikriti, Your Current State' },
  sa: { deva: 'विकृति', iast: 'vikṛti' },
  minutes: 9,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Tell your nature (prakriti) apart from your current state (vikriti)' },
    { en: 'Explain the guiding idea: live by your prakriti, correct your vikriti' },
    { en: 'Recognise what pushes your state away from your nature, and what brings it back' },
  ],
  hook: {
    setting: 'india',
    art: 'river-flood',
    text: { en: 'Every monsoon, the river below the village rises. It spreads across the fields, reaches the red mark on the gauge post and races past the temple steps. By October it is back in its bed, slow and clear, the same river as before. The river’s nature never changed; only its state did. Ayurveda reads people in just the same way.' },
  },
  core: [
    { type: 'heading', text: { en: 'Nature and state' } },
    {
      type: 'p',
      text: { en: 'Your [[prakriti|prakriti]] is the river’s course: where it runs when nothing disturbs it. Your [[vikriti|vikriti]] ({sa|vikṛti}, “altered”) is the river today, higher after rain and lower in a drought. It is your present balance of the doshas, and it moves with the season, your food, your sleep, your work and your feelings.' },
    },
    {
      type: 'p',
      text: { en: 'In the classical texts the word has a stronger sense: a disorder, the change an illness makes. Charaka lists the patient’s nature and the disorder side by side among the things a physician must examine. Modern teachers use vikriti more gently, for any drift away from your nature, whether or not it has become an illness.' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 8 }],
    },
    { type: 'heading', text: { en: 'Live by your prakriti, correct your vikriti' } },
    {
      type: 'p',
      text: { en: 'This is the guiding idea of the whole course. Your nature tells you how to live from day to day: the food, rhythm and habits that suit you. Your state tells you what needs correcting now. When the two match, you simply follow your nature. When a dosha has risen above its usual share, you calm that dosha first, whatever your type.' },
    },
    {
      type: 'p',
      text: { en: 'In the diagram, the dot is a Pitta type’s nature: Vata 22%, Pitta 50%, Kapha 28%. After a hot, hard-working summer, the ring shows her state, with Pitta up to 63%. Her nature has not moved. For now she cools Pitta down; when it settles, she goes back to living by her nature.' },
    },
    {
      type: 'diagram',
      id: 'nature-and-now',
      alt: { en: 'A triangle chart with a dot for one person’s prakriti, Vata 22%, Pitta 50%, Kapha 28%, and a ring for her vikriti after a hot summer, Vata 20%, Pitta 63%, Kapha 17%. Below, a river in its course beside the same river in flood.' },
      longDesc: { en: 'Top: a triangle chart with Vata at the top corner, Kapha at the bottom left and Pitta at the bottom right. A solid dot marks her prakriti, Vata 22%, Pitta 50% and Kapha 28%. A ring, nearer the Pitta corner, marks her vikriti after a hot summer: Vata 20%, Pitta 63% and Kapha 17%. An arrow runs from the dot to the ring. A key reads: dot, prakriti; ring, vikriti. Bottom: two river scenes. On the left, the river in its course, between its banks, labelled “its nature”. On the right, the same river in flood, spilling over its banks, labelled “its state”.' },
      caption: { en: 'Prakriti stays put; vikriti moves. The ring is what you work with.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'What moves your state' } },
    {
      type: 'p',
      text: { en: 'Everything you met in Module 3 can move it. Like increases like, so whatever shares a dosha’s qualities makes it rise, the change the texts call [[vriddhi|vriddhi]], increase:' },
    },
    {
      type: 'list',
      items: [
        { en: '**Vata** rises with cold, dry, windy weather, travel, late nights, skipped meals and worry.' },
        { en: '**Pitta** rises with heat, chilli, sour and fried food, alcohol, deadlines and anger.' },
        { en: '**Kapha** rises with cold, damp weather, heavy and sweet food, long sleeps and sitting still.' },
      ],
    },
    {
      type: 'p',
      text: { en: 'Any dosha can rise in anyone. A Kapha person who flies across time zones feels Vata rise, and a Vata person in a heatwave can feel Pitta climb. Your nature only makes some drifts easier than others: modern teachers note that the dosha you have most of usually rises most easily.' },
    },
    {
      type: 'p',
      text: { en: 'The opposites bring you back. Warmth, rest and routine settle Vata; coolness and calm settle Pitta; movement and lighter food settle Kapha. Often the drift corrects itself once the push is gone, as the river returns to its bed when the rains end.' },
    },
    { type: 'heading', text: { en: 'Reading your state' } },
    {
      type: 'p',
      text: { en: 'To read your state, look for the signs of increase you met in Module 3: dryness and worry for Vata, heat and irritability for Pitta, heaviness and sluggishness for Kapha. That is why the check in Lesson 4.3 asks only about the last 30 days. Your state is recent; your nature is lifelong.' },
    },
    {
      type: 'callout', tone: 'safety', title: { en: 'A drift is not a diagnosis' },
      text: { en: 'The signs of a dosha running high are everyday shifts: a little dryness, a short temper, a heavy morning. Strong, new or lasting symptoms are different. They need a doctor, not a questionnaire.' },
    },
  ],
  interactives: [
    { id: 'nature-to-now', prompt: { en: 'Choose a learner, then move through their year. Watch the ring, their state, drift away from the dot, their nature, and come back again, and read why each move happened.' } },
  ],
  forYou: {
    vata: { en: 'Vata is the dosha most likely to drift in you, and it rises fastest with travel, late nights, cold wind and worry. When you notice dryness, restlessness or broken sleep, read them as Vata rising, and reach for warmth and routine.' },
    pitta: { en: 'Pitta is the dosha most likely to drift in you, rising with heat, deadlines, spicy food and anger. When you notice heartburn, rashes or a short fuse, read them as Pitta rising, and cool down.' },
    kapha: { en: 'Kapha is the dosha most likely to drift in you, building in cold, damp weather and with heavy food, long sleeps and sitting still. When you notice heaviness, congestion or low motivation, read them as Kapha rising, and get moving.' },
    dual: {
      VP: { en: 'As a Vata-Pitta type, either dosha can run ahead: Vata in cold, busy or travelling times, Pitta in the heat and under pressure. Notice which one this month’s signs point to, and calm that one.' },
      PK: { en: 'As a Pitta-Kapha type, watch Pitta in the summer and under pressure, and Kapha in winter, in spring and after heavy meals. Calm whichever one this month’s signs point to.' },
      VK: { en: 'As a Vata-Kapha type, cold, damp, windy weather can raise both of your doshas at once. Warmth is the shared answer; then calm whichever one the signs point to.' },
    },
    tridoshic: { en: 'With all three doshas close, any one can drift. The season is your best guide: watch Kapha in late winter and spring, Pitta in summer and early autumn, and Vata in the cold, dry, windy months.' },
    unassessed: { en: 'You do not need a result to start reading your state. This week, look for the signs of each dosha rising: dryness and worry, heat and irritability, heaviness and sluggishness. Which shows up most?' },
  },
  tryToday: {
    text: { en: 'Draw a small triangle in a notebook, with Vata at the top, Kapha at the bottom left and Pitta at the bottom right. Put a dot where you think your nature sits and a ring where this month has pushed you. Beside the ring, write the push: the season, your sleep, your food or your mood.' },
    minutes: 5,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does the body change with the seasons?' },
        tradition: {
          text: { en: 'The doshas rise and fall with the seasons, so your state shifts through the year while your nature stays the same.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 }, { text: 'charaka', sthana: 'sutra', chapter: 6 }],
        },
        research: {
          text: { en: 'In one large study, more than 4,000 genes in white blood cells and fat tissue changed their activity with the seasons, and the pattern was reversed in Oceania, where the seasons fall the other way round. In the European winter, the blood showed signs of more inflammation.[^dopico-2015] The body really does shift through the year, though nobody has measured that shift in terms of the doshas, and its causes, such as daylight and temperature, are still unclear.' },
          evidence: 'limited',
          refs: ['dopico-2015'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Vikriti: your present balance of the doshas, which moves with the season, food, sleep, work and feelings.' },
    { en: 'The river: prakriti is its course; vikriti is its level today, high in flood and low in drought.' },
    { en: 'The guiding idea: live by your prakriti, correct your vikriti.' },
    { en: 'Any dosha can rise in anyone: calm the one running high first, whatever your type.' },
    { en: 'In the classics, vikriti also means a disorder: strong, new or lasting symptoms need a doctor.' },
  ],
  quiz: [
    {
      id: '4.2-q1', kind: 'single', examEligible: true,
      prompt: { en: 'What is vikriti?' },
      options: [
        { text: { en: 'Your present balance of the doshas, which shifts with the season, food, sleep and stress' }, correct: true, why: { en: 'Vikriti is your state now: how far the doshas have moved from your nature.' } },
        { text: { en: 'Your nature from birth' }, correct: false, why: { en: 'That is prakriti, which stays the same for life.' } },
        { text: { en: 'A fourth dosha that appears in illness' }, correct: false, why: { en: 'There are only three doshas. Vikriti describes how far they have moved.' } },
        { text: { en: 'The dosha you have least of' }, correct: false, why: { en: 'Vikriti is about all three doshas now, compared with your nature.' } },
      ],
    },
    {
      id: '4.2-q2', kind: 'true-false',
      prompt: { en: 'A person’s prakriti changes when they move to a hot country.' },
      answer: false,
      whyTrue: { en: 'No. The heat can push their state, especially Pitta, but their nature stays the same for life.' },
      whyFalse: { en: 'Right. The heat can raise Pitta in their state; their prakriti stays the same.' },
    },
    {
      id: '4.2-q3', kind: 'single', examEligible: true,
      prompt: { en: 'A Kapha type has had a month of exams, late nights and skipped meals. Now she sleeps badly and feels anxious. What should she focus on first?' },
      options: [
        { text: { en: 'Calming Vata, which is running high' }, correct: true, why: { en: 'Late nights, skipped meals and worry have raised Vata. Correct the state first, then go back to living by her Kapha nature.' } },
        { text: { en: 'Calming Kapha, because she is a Kapha type' }, correct: false, why: { en: 'Her nature has not changed, but the dosha running high now is Vata.' } },
        { text: { en: 'Nothing, because a Kapha type cannot have too much Vata' }, correct: false, why: { en: 'Any dosha can rise in anyone.' } },
        { text: { en: 'Retaking the assessment until it says Vata' }, correct: false, why: { en: 'Her prakriti is still Kapha. The Vikriti check would show Vata running high in her state.' } },
      ],
    },
    {
      id: '4.2-q4', kind: 'match',
      prompt: { en: 'Match each push to the dosha it raises.' },
      pairs: [
        { left: { en: 'A cold, windy journey' }, right: { en: 'Vata' }, why: { en: 'Cold, dry and mobile: Vata’s qualities.' } },
        { left: { en: 'A heatwave and a deadline' }, right: { en: 'Pitta' }, why: { en: 'Hot and sharp: Pitta’s qualities.' } },
        { left: { en: 'Damp weather and long lie-ins' }, right: { en: 'Kapha' }, why: { en: 'Cold, wet, heavy and slow: Kapha’s qualities.' } },
      ],
    },
    {
      id: '4.2-q5', kind: 'multi',
      prompt: { en: 'Which of these could move your vikriti? Choose all that apply.' },
      options: [
        { text: { en: 'A change of season' }, correct: true, why: { en: 'Each season raises its own dosha.' } },
        { text: { en: 'A week of poor sleep' }, correct: true, why: { en: 'Late nights and broken sleep raise Vata.' } },
        { text: { en: 'A long-haul flight' }, correct: true, why: { en: 'Flying is light, dry and mobile, so it raises Vata.' } },
        { text: { en: 'A difficult conversation' }, correct: true, why: { en: 'Feelings move the doshas too: anger raises Pitta, worry raises Vata.' } },
        { text: { en: 'Your parents’ constitutions' }, correct: false, why: { en: 'Your parents helped shape your prakriti at conception. They do not move your state now.' } },
      ],
    },
  ],
  introduces: ['vikriti'],
  safety: ['see-a-doctor'],
};
