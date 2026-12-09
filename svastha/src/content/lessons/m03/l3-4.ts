import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '3.4',
  module: 'm3',
  title: { en: 'The Fifteen Sub-doshas' },
  sa: { deva: 'दोषभेद', iast: 'doṣabheda' },
  minutes: 12,
  tags: ['classical'],
  objectives: [
    { en: 'Explain why each dosha is described as working through five forms' },
    { en: 'Name the five forms of Vata, Pitta and Kapha, with the seat and job of each' },
    { en: 'Link everyday actions such as breathing, speaking, tasting and seeing to the form behind them' },
  ],
  hook: {
    setting: 'india',
    art: 'river-delta',
    text: { en: 'Before it reaches the sea, the Ganga splits into a great fan of channels. One river becomes many: one channel turns a mill, another floods the rice fields, another carries the boats down to the coast. It is the same water everywhere, doing different work in different places. Ayurveda describes each dosha in just this way.' },
  },
  core: [
    { type: 'heading', text: { en: 'One force, five forms' } },
    {
      type: 'p',
      text: { en: 'In Lessons 3.1 to 3.3 you met each dosha as a single force. Vagbhata goes further: each dosha works through five forms, each with its own seat in the body and its own job, fifteen in all. Picture each dosha as a family of specialists who share the same qualities but put them to different work.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 12 }],
    },
    {
      type: 'p',
      text: { en: 'The names help you remember them. Modern teachers read the five names of Vata as directions, from the prefixes they share with the word for breath: {sa|prāṇa} draws in, {sa|udāna} rises, {sa|vyāna} spreads through the whole body, {sa|samāna} gathers to the centre and {sa|apāna} moves down and out. The five forms of Pitta are named for their work: digester, colourer, achiever, seer and shiner. The five forms of Kapha are named for how they hold the body: supporter, moistener, taster, nourisher and binder.' },
    },
    {
      type: 'diagram',
      id: 'subdosha-rings',
      alt: { en: 'Three rings of five: the five forms of Vata in the outer ring, of Pitta in the middle ring and of Kapha in the inner ring.' },
      longDesc: { en: 'Three rings around a centre that reads “Three doshas, fifteen forms”. The outer ring holds the five forms of Vata: Prana, Udana, Vyana, Samana and Apana. The middle ring holds the five forms of Pitta: Pachaka, Ranjaka, Sadhaka, Alochaka and Bhrajaka. The inner ring holds the five forms of Kapha: Avalambaka, Kledaka, Bodhaka, Tarpaka and Shleshaka. Each name sits above its seat.' },
      caption: { en: 'The fifteen sub-doshas, after Ashtanga Hridayam, Sutrasthana ch. 12.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The five forms of Vata' } },
    {
      type: 'table',
      caption: { en: 'The five forms of Vata' },
      columns: [{ en: 'Form' }, { en: 'Where it works' }, { en: 'What it does' }],
      rows: [
        [{ en: '[[prana-vayu|Prana]]' }, { en: 'The head; it moves in the chest and throat' }, { en: 'Breathing in, swallowing, sneezing and spitting; it sustains the mind, the senses and the heart' }],
        [{ en: '[[udana-vayu|Udana]]' }, { en: 'The chest; it moves in the nose, navel and throat' }, { en: 'Speech, effort, energy, strength, complexion and memory' }],
        [{ en: '[[vyana-vayu|Vyana]]' }, { en: 'The heart; it moves swiftly through the whole body' }, { en: 'Walking, lifting and lowering the limbs, opening and closing the eyes: almost every movement' }],
        [{ en: '[[samana-vayu|Samana]]' }, { en: 'Beside the digestive fire, throughout the digestive tract' }, { en: 'Takes in food, helps digest it, separates nourishment from waste and moves both on' }],
        [{ en: '[[apana-vayu|Apana]]' }, { en: 'The lowest part of the gut; it moves in the pelvis, bladder, genitals and thighs' }, { en: 'Moves stool, urine, semen, menstrual blood and, in childbirth, the baby, down and out' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'You can feel three of them in a single minute. Breathe in, and Prana is at work. Say a sentence aloud, and Udana carries the breath up into words. Stand up and walk across the room, and Vyana moves you.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The five forms of Pitta' } },
    {
      type: 'table',
      caption: { en: 'The five forms of Pitta' },
      columns: [{ en: 'Form' }, { en: 'Where it works' }, { en: 'What it does' }],
      rows: [
        [{ en: '[[pachaka-pitta|Pachaka]]' }, { en: 'Between the stomach and the large intestine' }, { en: 'Digests food and separates nourishment from waste; it supports the other four' }],
        [{ en: '[[ranjaka-pitta|Ranjaka]]' }, { en: 'The stomach' }, { en: 'Colours the nourishing fluid red, turning it into blood' }],
        [{ en: '[[sadhaka-pitta|Sadhaka]]' }, { en: 'The heart' }, { en: 'Understanding, intelligence and self-respect: it helps you reach your goals' }],
        [{ en: '[[alochaka-pitta|Alochaka]]' }, { en: 'The eyes' }, { en: 'Vision' }],
        [{ en: '[[bhrajaka-pitta|Bhrajaka]]' }, { en: 'The skin' }, { en: 'Gives the skin its colour and lustre' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'Pachaka is the chief of the five: the digestive fire itself, the subject of Module 5. Sadhaka may look out of place in the heart, but Ayurveda treats the heart as a seat of the mind as well as a pump, so the heart is where understanding and ambition live.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The five forms of Kapha' } },
    {
      type: 'table',
      caption: { en: 'The five forms of Kapha' },
      columns: [{ en: 'Form' }, { en: 'Where it works' }, { en: 'What it does' }],
      rows: [
        [{ en: '[[avalambaka-kapha|Avalambaka]]' }, { en: 'The chest' }, { en: 'Supports the heart, and the other seats of Kapha' }],
        [{ en: '[[kledaka-kapha|Kledaka]]' }, { en: 'The stomach' }, { en: 'Moistens and softens food so that it can be digested' }],
        [{ en: '[[bodhaka-kapha|Bodhaka]]' }, { en: 'The tongue' }, { en: 'Perceives taste' }],
        [{ en: '[[tarpaka-kapha|Tarpaka]]' }, { en: 'The head' }, { en: 'Nourishes the senses' }],
        [{ en: '[[shleshaka-kapha|Shleshaka]]' }, { en: 'The joints' }, { en: 'Binds and lubricates the joints' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'Avalambaka plays the same part for Kapha that Pachaka plays for Pitta: from its seat in the chest, it supports the rest. Kledaka and Bodhaka meet you at every meal: one moistens the food in your stomach, the other tastes it on your tongue.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'The texts differ in the details' },
      text: { en: 'Sushruta places Ranjaka in the liver and spleen rather than the stomach, and the classical texts differ a little on where some forms of Vata work. This course follows Vagbhata’s list, the one most teachers use today.' },
      tags: ['classical'],
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Remember the pattern' },
      text: { en: 'If a name slips your mind, ask what the dosha does in that place. Wherever something moves, it is a form of Vata; wherever something is transformed, a form of Pitta; wherever something is held, moistened or protected, a form of Kapha.' },
    },
  ],
  interactives: [
    { id: 'body-map', prompt: { en: 'Explore the layered body map. Switch between the Doshas and Sub-doshas layers and choose a place to see what works there, then play Find it.' } },
  ],
  forYou: {
    vata: { en: 'With Vata leading, its five forms are the ones to look after. Regular meals help Samana, not holding back natural urges keeps Apana flowing, and slow breathing steadies Prana.' },
    pitta: { en: 'With Pitta leading, Pachaka is usually strong: you digest well and get hungry on time. Look after Alochaka with breaks from bright screens, and give Sadhaka’s ambition a rest now and then.' },
    kapha: { en: 'With Kapha leading, Shleshaka gives you well-cushioned joints and Avalambaka steady stamina. If meals sit heavily in your stomach, Kledaka may be overdoing it: warm, light, lightly spiced food helps.' },
    unassessed: { en: 'Whatever your constitution, all fifteen forms work in you every minute. Notice three of them today: breathing in, speaking and walking.' },
  },
  tryToday: {
    text: { en: 'Sit tall and take six slow breaths, in through the nose, breathing out a little longer than you breathe in: that is Prana at work. Then read one sentence aloud and feel the breath rise to carry the words: that is Udana.' },
    minutes: 2,
    habit: { id: 'six-slow-breaths', label: { en: 'Six slow breaths' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Breath and a steady mind' },
        tradition: {
          text: { en: 'Prana, seated in the head and moving in the chest and throat, governs breathing in and sustains the mind and the senses. Yoga’s breathing practices work with it.' },
          tags: ['classical', 'yoga-tantra'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 12 }],
        },
        research: {
          text: { en: 'Slow breathing has measurable effects. A systematic review of 15 studies in healthy people found that breathing at under ten breaths a minute was linked to greater heart rate variability, a sign of the calming branch of the nervous system at work, and to more relaxation and less anxiety. The studies were few and varied in method, and the reviewers note that how slow breathing produces these effects is still debated.[^zaccaro-2018] None of this measures Prana; it shows that how you breathe affects how you feel.' },
          evidence: 'limited',
          refs: ['zaccaro-2018'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'The fifteen sub-doshas: five forms of each dosha, each with its own seat and its own job.' },
    { en: 'The five forms of Vata: Prana, Udana, Vyana, Samana and Apana, named for the way they move.' },
    { en: 'The five forms of Pitta: Pachaka, Ranjaka, Sadhaka, Alochaka and Bhrajaka; Pachaka, the digestive fire, supports the rest.' },
    { en: 'The five forms of Kapha: Avalambaka, Kledaka, Bodhaka, Tarpaka and Shleshaka; Avalambaka, in the chest, supports the rest.' },
  ],
  quiz: [
    {
      id: '3.4-q1', kind: 'match', examEligible: true,
      prompt: { en: 'Match each sub-dosha to its seat.' },
      pairs: [
        { left: { en: 'Alochaka Pitta' }, right: { en: 'The eyes' }, why: { en: 'The seer: Alochaka gives sight.' } },
        { left: { en: 'Bodhaka Kapha' }, right: { en: 'The tongue' }, why: { en: 'The taster: Bodhaka perceives taste.' } },
        { left: { en: 'Shleshaka Kapha' }, right: { en: 'The joints' }, why: { en: 'The binder: Shleshaka lubricates and holds the joints.' } },
        { left: { en: 'Bhrajaka Pitta' }, right: { en: 'The skin' }, why: { en: 'The shiner: Bhrajaka gives the skin its colour and lustre.' } },
      ],
    },
    {
      id: '3.4-q2', kind: 'single',
      prompt: { en: 'Which form of Vata moves stool and urine down and out of the body?' },
      options: [
        { text: { en: 'Apana' }, correct: true, why: { en: 'Apana works in the lowest part of the gut and moves everything down and out.' } },
        { text: { en: 'Prana' }, correct: false, why: { en: 'Prana draws things in: breath and food.' } },
        { text: { en: 'Udana' }, correct: false, why: { en: 'Udana rises: it gives speech, effort and energy.' } },
        { text: { en: 'Samana' }, correct: false, why: { en: 'Samana works beside the digestive fire, helping to digest food and sort nourishment from waste.' } },
      ],
    },
    {
      id: '3.4-q3', kind: 'single',
      prompt: { en: 'Where does Pachaka Pitta, the digestive fire, work?' },
      options: [
        { text: { en: 'Between the stomach and the large intestine' }, correct: true, why: { en: 'Pachaka digests food there and, from that seat, supports the other forms of Pitta.' } },
        { text: { en: 'The eyes' }, correct: false, why: { en: 'The eyes are the seat of Alochaka Pitta.' } },
        { text: { en: 'The heart' }, correct: false, why: { en: 'The heart is the seat of Sadhaka Pitta.' } },
        { text: { en: 'The skin' }, correct: false, why: { en: 'The skin is the seat of Bhrajaka Pitta.' } },
      ],
    },
    {
      id: '3.4-q4', kind: 'multi',
      prompt: { en: 'Which of these are forms of Kapha? Choose all that apply.' },
      options: [
        { text: { en: 'Tarpaka' }, correct: true, why: { en: 'Tarpaka, in the head, nourishes the senses.' } },
        { text: { en: 'Kledaka' }, correct: true, why: { en: 'Kledaka, in the stomach, moistens food.' } },
        { text: { en: 'Avalambaka' }, correct: true, why: { en: 'Avalambaka, in the chest, supports the heart and the other seats of Kapha.' } },
        { text: { en: 'Ranjaka' }, correct: false, why: { en: 'Ranjaka is a form of Pitta: it turns the nourishing fluid into blood.' } },
        { text: { en: 'Vyana' }, correct: false, why: { en: 'Vyana is a form of Vata: it moves through the whole body.' } },
      ],
    },
    {
      id: '3.4-q5', kind: 'single', examEligible: true,
      prompt: { en: 'You stand up, walk to the window and blink at the bright light. Which form of Vata is moving you?' },
      options: [
        { text: { en: 'Vyana' }, correct: true, why: { en: 'Walking, moving the limbs, opening and closing the eyes: almost every movement belongs to Vyana.' } },
        { text: { en: 'Apana' }, correct: false, why: { en: 'Apana moves things down and out of the body.' } },
        { text: { en: 'Samana' }, correct: false, why: { en: 'Samana works in the digestive tract.' } },
        { text: { en: 'Prana' }, correct: false, why: { en: 'Prana draws in breath and food and sustains the mind and senses; walking belongs to Vyana.' } },
      ],
    },
  ],
  introduces: [
    'prana-vayu', 'udana-vayu', 'vyana-vayu', 'samana-vayu', 'apana-vayu',
    'pachaka-pitta', 'ranjaka-pitta', 'sadhaka-pitta', 'alochaka-pitta', 'bhrajaka-pitta',
    'avalambaka-kapha', 'kledaka-kapha', 'bodhaka-kapha', 'tarpaka-kapha', 'shleshaka-kapha',
  ],
};
