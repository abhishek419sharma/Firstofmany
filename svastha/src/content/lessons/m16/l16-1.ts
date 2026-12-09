import type { Lesson } from '../../schema';

/** Yoga Sutra 2.29 (the eight limbs) and 2.46 (steady and comfortable posture). */
const SUTRA = { text: 'yoga-sutra', chapter: 2, verse: '29, 46', checkedIn: 'wisdomlib.org, Bhoja’s commentary' } as const;

export const lesson: Lesson = {
  id: '16.1',
  module: 'm16',
  title: { en: 'Yoga and Ayurveda, Sister Sciences' },
  sa: { deva: 'स्थिरसुखमासनम्', iast: 'sthirasukham āsanam' },
  minutes: 9,
  tags: ['classical', 'yoga-tantra'],
  objectives: [
    { en: 'Explain how yoga and Ayurveda are related, and how they differ' },
    { en: 'Describe the modern principles of practising by dosha: slow and grounding for Vata, cool and easy for Pitta, brisk and warming for Kapha' },
    { en: 'Name the safety basics that apply to everyone, whatever their dosha' },
  ],
  hook: {
    setting: 'global',
    art: 'three-mats',
    text: { en: 'In Nairobi, three flatmates go to the same Saturday yoga class. Wanjiru loves the fast, flowing sequences but leaves feeling scattered. Achieng pushes to be the best in the room and comes home hot and irritable. Otieno finds the class too gentle and dozes off in the final rest. Same class, three different results. Is there a better way for each of them to practise?' },
  },
  core: [
    { type: 'heading', text: { en: 'Two sciences, one root' } },
    {
      type: 'p',
      text: { en: 'Ayurveda and [[yoga|yoga]] grew up side by side in India and share much of their philosophy: the three qualities of nature and mind, [[sattva|sattva]], [[rajas|rajas]] and [[tamas|tamas]] (Module 13); the idea of [[prana|prana]] as life-force (Module 14); and the aim of a body and mind that are steady and clear. Ayurveda looks after the body and daily life so that health lasts; yoga trains the mind so that it can become still. That is why they are often called sister sciences.' },
    },
    {
      type: 'p',
      text: { en: 'The classic text of yoga, Patanjali’s Yoga Sutra, says very little about the body. It defines yoga as stilling the movements of the mind, and it sets out a path of [[ashtanga-yoga|eight limbs]]: restraints, observances, posture, breath control, drawing in the senses, concentration, meditation and absorption. Posture, [[asana|asana]], is only the third limb, and the Sutra asks just one thing of it: that it be steady and comfortable, {sa|sthira-sukham āsanam}. It names no particular pose at all.' },
      cite: [SUTRA],
    },
    {
      type: 'p',
      text: { en: 'Ayurveda, for its part, counts daily exercise, [[vyayama|vyayama]], as part of the ideal day (Lesson 11.2), done to about half your strength. Yoga postures are one gentle, adaptable way to meet that need, and breathing and meditation, the subjects of Lessons 16.4 and 16.5, look after the mind.' },
    },
    { type: 'heading', text: { en: 'Practising by dosha' } },
    {
      type: 'p',
      text: { en: 'Neither the Yoga Sutra nor the classical Ayurvedic texts say how each dosha should practise yoga. The idea is modern, set out in books such as David Frawley and Sandra Summerfield Kozak’s Yoga for Your Type (2001).[^frawley-kozak-2001] It applies a principle that Ayurveda does teach, that like increases like and opposites balance (Lesson 2.3), to the way you move: the pace, the effort, the poses you favour and how long you rest.' },
    },
    {
      type: 'diagram',
      id: 'dosha-practice-dial',
      alt: { en: 'A half-circle dial of pace and effort, from slow for Vata through moderate for Pitta to brisk for Kapha, with the rule for everyone, steady and comfortable, at its centre.' },
      longDesc: { en: 'A half-circle dial, titled Pace and effort, is divided into three sectors, with a dotted arrow arching over them from left to right. On the left is Vata, marked slow; at the top Pitta, marked moderate; on the right Kapha, marked brisk. At the centre of the dial, under the words For everyone, is the rule that applies to all: steady and comfortable. Below the dial, three columns give each way of practising. Vata, slow and grounding: a steady pace in a warm room; feet and seat on the ground; a long out-breath and a long rest. Pitta, cool and easy: three quarters of full effort; forward bends and no competing; a soft face and a cooling breath. Kapha, brisk and warming: a quicker pace and longer holds; standing poses and backbends; a strong breath and a short rest. A note says that practising by dosha is modern teaching, and that the Yoga Sutra asks only that a posture be steady and comfortable.' },
      caption: { en: 'One rule for everyone at the centre; a pace for each dosha around it.' },
    },
    { type: 'heading', text: { en: 'Vata: slow and grounding' } },
    {
      type: 'p',
      text: { en: 'Vata is light, mobile and cold, so practice for Vata is slow, steady and warm. Hold each pose long enough to feel stable, stay close to the ground with plenty of standing and seated poses, breathe out a little longer than you breathe in, and end with a long, warm rest. Fast, jumping sequences and long sessions in a cold room are the quickest way to tip Vata over: that is Wanjiru’s scattered feeling.' },
    },
    { type: 'heading', text: { en: 'Pitta: cool and easy' } },
    {
      type: 'p',
      text: { en: 'Pitta is hot, sharp and intense, so practice for Pitta is cooling and non-competitive. Work at about three quarters of your full effort, favour forward bends, keep the face and jaw soft, and practise somewhere cool, away from the midday heat. The risk for Pitta is turning yoga into a contest with yourself or with the person on the next mat, as Achieng does.' },
    },
    { type: 'heading', text: { en: 'Kapha: brisk and warming' } },
    {
      type: 'p',
      text: { en: 'Kapha is heavy, slow and stable, so practice for Kapha is brisk and warming. Move at a quicker pace, link the poses with the breath, stay longer in strong standing poses and in backbends that open the chest, and keep the final rest short. Kapha has the stamina for it; the hard part, as Otieno finds, is staying awake and getting going.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The same for everyone' } },
    {
      type: 'list',
      items: [
        { en: '**Steady and comfortable.** Never force a pose or push into pain; move within an easy range.' },
        { en: '**Breathe through the nose**, without holding the breath, unless a practice asks for it.' },
        { en: '**Practise on an empty stomach**, a few hours after a main meal.' },
        { en: '**Warm up first, and rest at the end.**' },
        { en: '**Adapt to your body today.** An injury, your period, a bad night or a hot day matter more than your type.' },
      ],
    },
    {
      type: 'p',
      text: { en: 'Yoga is about as safe as other exercise. Across 94 trials with 8,430 people, unwanted effects were no more common with yoga than with usual care or other exercise, though most trials did not report safety at all.[^cramer-2015] Reports of real harm mostly involve forceful or extreme practices, such as headstands, shoulder stands, the lotus position and forceful breathing.[^cramer-2013] Steady and comfortable is good advice for safety too.' },
    },
  ],
  interactives: [
    { id: 'pose-three-ways', prompt: { en: 'Choose a dosha to see Warrior II practised its way, with cues for stance, breath, pace and focus. Then compare the three stances side by side.' } },
  ],
  forYou: {
    vata: { en: 'Choose a shorter stance and a slower pace than you think you need, stay still for a few slow breaths in each pose, and never skip the final rest. Practise somewhere warm.' },
    pitta: { en: 'Aim for three quarters of your full effort, not your best. Notice when you start competing, and soften your face and jaw. Practise in the cool of the morning or evening.' },
    kapha: { en: 'Move briskly and stay a little longer in the standing poses. Practise in the morning, Kapha’s time of day (Lesson 10.1), when getting going is hardest and helps most.' },
    tridoshic: { en: 'You can use all three ways as the year turns: slower and warmer in cold, windy weather, cooler and easier in summer, and brisker in late winter and spring.' },
    unassessed: { en: 'Practise the way that suits how you feel today: slow and grounding when you feel scattered, cool and easy when you feel hot or driven, brisk when you feel heavy. The dosha assessment (Lesson 4.3) will show the way that suits you.' },
  },
  tryToday: {
    text: { en: 'Try Warrior II the way of your dosha: three to five slow breaths on each side for Vata, about five easy breaths for Pitta, eight to ten for Kapha. Afterwards, notice how you feel.' },
    minutes: 5,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Is yoga safe?' },
        tradition: {
          text: { en: 'A posture should be steady and comfortable, and forceful practices need a teacher.' },
          tags: ['yoga-tantra'],
        },
        research: {
          text: { en: 'In 94 trials with 8,430 people, unwanted effects were no more common with yoga than with usual care or other exercise, though most trials did not report safety. Case reports of harm mostly involve forceful or extreme practices.' },
          evidence: 'moderate',
          refs: ['cramer-2015', 'cramer-2013'],
        },
      },
      {
        topic: { en: 'Should each dosha practise differently?' },
        tradition: {
          text: { en: 'Modern teachers apply the rule that opposites balance: slow and grounding for Vata, cool and easy for Pitta, brisk and warming for Kapha.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'No study has compared yoga matched to a person’s dosha with yoga that is not. The advice is sensible and safe, but untested.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Yoga and Ayurveda share a philosophy and are often called sister sciences: Ayurveda looks after the body and daily life, yoga trains the mind.' },
    { en: 'In the Yoga Sutra, posture is the third of eight limbs, and it should be steady and comfortable.' },
    { en: 'Practising by dosha is modern teaching: slow and grounding for Vata, cool and easy for Pitta, brisk and warming for Kapha.' },
    { en: 'For everyone: never push into pain, breathe through the nose, and adapt to your body today.' },
  ],
  quiz: [
    {
      id: '16.1-q1', kind: 'order',
      prompt: { en: 'Put these limbs of yoga in the order the Yoga Sutra gives them.' },
      items: [
        { text: { en: 'Restraints and observances' }, why: { en: 'The first two limbs: how you treat others and yourself.' } },
        { text: { en: 'Posture' }, why: { en: 'The third limb.' } },
        { text: { en: 'Breath control' }, why: { en: 'The fourth limb (Lesson 16.4).' } },
        { text: { en: 'Concentration' }, why: { en: 'The sixth limb, after drawing in the senses.' } },
        { text: { en: 'Meditation' }, why: { en: 'The seventh limb, before absorption (Lesson 16.5).' } },
      ],
    },
    {
      id: '16.1-q2', kind: 'single', examEligible: true,
      prompt: { en: 'What does the Yoga Sutra ask of a posture?' },
      options: [
        { text: { en: 'That it be steady and comfortable' }, correct: true, why: { en: 'Right: {sa|sthira-sukham āsanam}.' } },
        { text: { en: 'That it be held for at least a minute' }, correct: false, why: { en: 'The Sutra gives no times at all.' } },
        { text: { en: 'That it suit your dosha' }, correct: false, why: { en: 'Matching practice to dosha is modern teaching, not in the Sutra.' } },
        { text: { en: 'That it be one of twelve named poses' }, correct: false, why: { en: 'The Sutra names no particular pose.' } },
      ],
    },
    {
      id: '16.1-q3', kind: 'single', examEligible: true,
      prompt: { en: 'Wanjiru leaves fast, flowing classes feeling scattered and anxious. Which way of practising would suit her best?' },
      options: [
        { text: { en: 'Slow and grounding, with a long rest' }, correct: true, why: { en: 'Right: feeling scattered and anxious are signs of Vata, which slowness, warmth and grounding settle.' } },
        { text: { en: 'Brisk and warming, with a short rest' }, correct: false, why: { en: 'That suits heavy Kapha; for Vata it adds more movement.' } },
        { text: { en: 'Hot and competitive' }, correct: false, why: { en: 'Heat and competing push Pitta, and do nothing to ground Vata.' } },
        { text: { en: 'An even faster flow, to burn off the restlessness' }, correct: false, why: { en: 'Like increases like: more speed adds to Vata.' } },
      ],
    },
    {
      id: '16.1-q4', kind: 'true-false', examEligible: true,
      prompt: { en: 'Practising yoga according to your dosha is taught in the classical Ayurvedic texts.' },
      answer: false,
      whyTrue: { en: 'No: neither the classical Ayurvedic texts nor the Yoga Sutra say how each dosha should practise. It is modern teaching, built on the classical rule that opposites balance.' },
      whyFalse: { en: 'Right: it is modern teaching, built on the classical rule that opposites balance.' },
    },
    {
      id: '16.1-q5', kind: 'multi',
      prompt: { en: 'Which of these apply to everyone, whatever their dosha? Choose all that apply.' },
      options: [
        { text: { en: 'Never push into pain' }, correct: true, why: { en: 'Yes: steady and comfortable is the rule for all.' } },
        { text: { en: 'Breathe through the nose' }, correct: true, why: { en: 'Yes, unless a practice asks for something else.' } },
        { text: { en: 'Adapt to an injury or a bad night' }, correct: true, why: { en: 'Yes: your body today matters more than your type.' } },
        { text: { en: 'Always practise as fast as you can' }, correct: false, why: { en: 'No: the right pace depends on the person, and on the day.' } },
        { text: { en: 'Hold every pose for twenty breaths' }, correct: false, why: { en: 'No: long holds suit Kapha more than Vata, and never at the cost of comfort.' } },
      ],
    },
  ],
  safety: ['yoga-safety'],
  introduces: ['yoga', 'ashtanga-yoga', 'asana'],
};
