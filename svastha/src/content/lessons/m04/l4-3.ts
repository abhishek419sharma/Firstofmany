import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '4.3',
  module: 'm4',
  title: { en: 'The Full Assessment' },
  sa: { deva: 'प्रश्न', iast: 'praśna' },
  minutes: 12,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Take the 36-question Prakriti assessment and the 24-question Vikriti check' },
    { en: 'Answer in a way that gives a useful result, not a flattering one' },
    { en: 'Explain how your score becomes percentages and a type' },
  ],
  hook: {
    setting: 'india',
    art: 'tailor-tape',
    text: { en: 'Before he cuts a single thread, the tailor in the old market measures you: shoulders, chest, waist, sleeve, the length from neck to knee. He writes every number in his notebook. A kurta cut from a guess hangs badly; one cut from careful measurements fits for years. Finding your constitution works the same way. The more honestly you measure, the better the fit.' },
  },
  core: [
    { type: 'heading', text: { en: 'Measuring yourself' } },
    {
      type: 'p',
      text: { en: 'Vagbhata names three ways to examine a patient: looking ({sa|darśana}), touching ({sa|sparśana}) and asking ({sa|praśna}). A [[vaidya|vaidya]] uses all three. [[prashna|Prashna]], the questioning, is the one you can do for yourself, and it is what this assessment does: it asks about your body, digestion, sleep, temperature, energy and mind.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
    },
    {
      type: 'p',
      text: { en: 'It comes in two parts, one for each idea in the last two lessons. Take the Prakriti part first: your state means most when it can be set beside your nature.' },
    },
    {
      type: 'compare',
      left: {
        title: { en: 'Prakriti: your nature' },
        items: [
          { en: '36 questions, about 8 minutes' },
          { en: 'How you have been for most of your life' },
          { en: 'The answers change little over the years' },
          { en: 'Gives your constitution type' },
        ],
      },
      right: {
        title: { en: 'Vikriti: your state now' },
        items: [
          { en: '24 questions, about 5 minutes' },
          { en: 'The last 30 days only' },
          { en: 'The answers change with the season and your life' },
          { en: 'Shows which dosha, if any, is running high' },
        ],
      },
    },
    { type: 'heading', text: { en: 'How to answer honestly' } },
    {
      type: 'list',
      items: [
        { en: '**For Prakriti,** think of how you have been for most of your life, or as a young adult. Not how you would like to be, and not how you have been this month.' },
        { en: '**For Vikriti,** think only of the last 30 days. If nothing has changed, choose the last option, which says so.' },
        { en: '**Go with your first answer.** If two seem to fit, choose the one that has been true more often.' },
        { en: '**Ask someone who knows you well** about the questions on looks and habits. We see ourselves less clearly than we think.' },
      ],
    },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Find a quiet quarter of an hour' }, text: { en: 'Not straight after a sleepless night or a big meal, when today’s state can colour your answers about your whole life.' } },
        { title: { en: 'Take the Prakriti part' }, text: { en: 'Ten short pages, one for each area. Your answers are saved as you go, so you can stop and come back.' } },
        { title: { en: 'Take the Vikriti check' }, text: { en: 'Straight after, or on another day. It compares the last 30 days with your nature.' } },
        { title: { en: 'Read your result' }, text: { en: 'Percentages, a triangle chart and a portrait. Lesson 4.4 turns them into a profile with three priorities.' } },
      ],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'How your score is calculated' } },
    {
      type: 'p',
      text: { en: 'Nothing about the scoring is hidden. Each answer points to one dosha (in the Vikriti check, the no-change option points to none), but not every area counts the same. This course counts your frame one and a half times, because your build changes least over a lifetime. The other body areas count once. Mind, emotions, speech and memory count three-quarters, because they shift most with mood and circumstance. The same weights apply to both parts.' },
    },
    {
      type: 'p',
      text: { en: 'Each dosha’s weighted total becomes its share, and the three shares add up to 100%. Then the type: if all three shares are within 10 points of each other, you are a three-dosha type; if the top two are within 10 points, a dual type; otherwise, a single type. When a result sits close to a boundary, it tells you so. Read both neighbouring portraits and see which fits better.' },
    },
    {
      type: 'diagram',
      id: 'score-weights',
      alt: { en: 'A chart of the ten areas the assessment asks about, showing each area’s weight and how many questions it has in each part.' },
      longDesc: { en: 'Bars for ten areas in two groups, each with its weight and its number of Prakriti and Vikriti questions. Body: frame, weight 1.5, 5 and 2 questions; skin and hair, weight 1, 5 and 3; appetite and digestion, 1, 4 and 3; elimination, 1, 3 and 3; sleep, 1, 3 and 2; temperature, 1, 3 and 2; energy and activity, 1, 4 and 3. Mind: mind, weight 0.75, 3 and 2; emotions, 0.75, 3 and 2; speech and memory, 0.75, 3 and 2. Below the bars: each answer adds its dosha times the weight, and the totals become shares that add up to 100%. Then the rules: all three within 10 points, a three-dosha type; the top two within 10 points, a dual type; otherwise, a single type.' },
      caption: { en: 'How your score is calculated: the weights, shown openly.' },
    },
    { type: 'heading', text: { en: 'Reading your Vikriti' } },
    {
      type: 'p',
      text: { en: 'The Vikriti check works a little differently. Each question offers a sign of each dosha running high, and a last option for no change. If fewer than six of your answers point to a dosha, the result reads “no clear imbalance right now”, and the course follows your nature. If one dosha’s share in your state is 10 or more points above its share in your nature, the course focuses on calming that dosha until it settles.' },
    },
    {
      type: 'callout', tone: 'safety', title: { en: 'A questionnaire cannot diagnose' },
      text: { en: 'The check leaves out signs that point to an illness rather than an imbalance, such as yellowing of the eyes or blood anywhere: those need a doctor. If any sign is strong, new or lasting, see a doctor, whatever your result says.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Your answers stay with you' },
      text: { en: 'Your answers and results are saved only in this browser, and nothing is sent anywhere. You can stop halfway and come back, retake either part, or erase everything on the My Ayurveda page.' },
    },
  ],
  interactives: [
    { id: 'assessment', prompt: { en: 'Take the Prakriti part first, then the Vikriti check. Your answers are saved as you go, so you can stop and come back at any point.' } },
  ],
  forYou: {
    vata: { en: 'A quick Vata mind can rush through a questionnaire and then second-guess it. Go with your first answer, take a break between the two parts, and do the Prakriti part on a calm day, not after a sleepless night.' },
    pitta: { en: 'A sharp Pitta mind likes to get things right, and may reach for the answer it admires. Choose the one that has been true most often, even when it is not the flattering one: there is no best type.' },
    kapha: { en: 'A steady Kapha mind can put off a long questionnaire. Set aside a quiet quarter of an hour, do the Prakriti part in one sitting, and you will have a result that guides the rest of the course.' },
    tridoshic: { en: 'With all three doshas close, a few answers can change your result. Answer slowly, and ask someone who knows you well about any question you are unsure of.' },
    unassessed: { en: 'This is the lesson where you find out. Set aside a quarter of an hour: about eight minutes for the Prakriti part and five for the Vikriti check.' },
  },
  tryToday: {
    text: { en: 'Before you start, ask someone who has known you for years three things: how they would describe your build, your appetite and how you react under stress. Where their answer differs from yours, think about which has been truer over the years.' },
    minutes: 5,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Can a questionnaire measure constitution?' },
        tradition: {
          text: { en: 'Questioning is one of the three classical ways of examining a patient, alongside looking and touching.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
        },
        research: {
          text: { en: 'Research teams have built questionnaires on dosha traits and tested how consistently they measure them.[^shilpa-2011] In one large study, a doctor’s assessment and a computer questionnaire agreed for about four people in five.[^rotti-2014] Overviews describe this research as still at an early stage.[^kurande-2013] The questionnaire in this course is a teaching tool: it follows the classical portraits but has not been tested in a study.' },
          evidence: 'limited',
          refs: ['shilpa-2011', 'rotti-2014', 'kurande-2013'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Prashna, questioning: one of the three classical ways of examining a patient, with looking and touching.' },
    { en: 'The assessment’s two parts: Prakriti (36 questions on most of your life) and Vikriti (24 on the last 30 days).' },
    { en: 'Weighted scoring: frame × 1.5, the other body areas × 1, mind, emotions, speech and memory × 0.75.' },
    { en: 'Which type you are: all three within 10 points, three-dosha; top two within 10, dual; otherwise, single.' },
    { en: 'Answering honestly: how you have been, not how you would like to be; go with your first answer; ask someone who knows you.' },
  ],
  quiz: [
    {
      id: '4.3-q1', kind: 'single',
      prompt: { en: 'Which of the three classical ways of examining a patient does this assessment use?' },
      options: [
        { text: { en: 'Questioning' }, correct: true, why: { en: 'Prashna, asking questions, is the one way you can use on yourself.' } },
        { text: { en: 'Looking' }, correct: false, why: { en: 'Looking at build, skin and eyes is the vaidya’s first way. A questionnaire can only ask about them.' } },
        { text: { en: 'Touching' }, correct: false, why: { en: 'Touching, such as feeling the pulse, needs a trained hand.' } },
        { text: { en: 'Blood tests' }, correct: false, why: { en: 'Blood tests belong to modern medicine, not to the three classical ways.' } },
      ],
    },
    {
      id: '4.3-q2', kind: 'single', examEligible: true,
      prompt: { en: 'A noisy neighbour has broken your sleep for two weeks, but for most of your life you have slept deeply. How should you answer the Prakriti question on sleep?' },
      options: [
        { text: { en: 'Deep, long sleep, as it has been for most of my life' }, correct: true, why: { en: 'Prakriti is about your whole life. The last two weeks belong in the Vikriti check.' } },
        { text: { en: 'Light, broken sleep, as it has been lately' }, correct: false, why: { en: 'That is your state now. Record it in the Vikriti part, which asks about the last 30 days.' } },
        { text: { en: 'Whichever answer gives the type I would like' }, correct: false, why: { en: 'No type is better, and only an honest answer gives a useful result.' } },
        { text: { en: 'Leave it out' }, correct: false, why: { en: 'The assessment needs every answer. Answer for most of your life.' } },
      ],
    },
    {
      id: '4.3-q3', kind: 'order',
      prompt: { en: 'Put the steps of the scoring in order.' },
      items: [
        { text: { en: 'Each answer points to one dosha' }, why: { en: 'Every Prakriti option, and every Vikriti option but the last, is linked to Vata, Pitta or Kapha.' } },
        { text: { en: 'The answer counts by its area’s weight' }, why: { en: 'Frame counts 1.5, mind and emotions 0.75, the rest 1.' } },
        { text: { en: 'The totals become three shares that add up to 100%' }, why: { en: 'Each dosha’s total is divided by the grand total.' } },
        { text: { en: 'The gaps between the shares give the type' }, why: { en: 'Within 10 points counts as close: a dual or three-dosha type.' } },
      ],
    },
    {
      id: '4.3-q4', kind: 'true-false',
      prompt: { en: 'The Vikriti check can find that no dosha is running high.' },
      answer: true,
      whyTrue: { en: 'Right. If fewer than six of your answers point to a dosha, the result reads “no clear imbalance right now”, and the course follows your nature.' },
      whyFalse: { en: 'It can. If fewer than six answers point to a dosha, the result reads “no clear imbalance right now”.' },
    },
    {
      id: '4.3-q5', kind: 'single', examEligible: true,
      prompt: { en: 'Your Prakriti shares are Vata 25%, Pitta 40% and Kapha 35%. Which type is that?' },
      options: [
        { text: { en: 'Pitta-Kapha type' }, correct: true, why: { en: 'Pitta and Kapha are 5 points apart, within 10, and Vata is 15 points behind Pitta.' } },
        { text: { en: 'Pitta type' }, correct: false, why: { en: 'Pitta leads, but by only 5 points. Within 10 makes it a dual type.' } },
        { text: { en: 'Three-dosha type' }, correct: false, why: { en: 'All three would need to be within 10 points. Vata is 15 points behind Pitta.' } },
        { text: { en: 'Vata-Kapha type' }, correct: false, why: { en: 'Vata has the smallest share of the three.' } },
      ],
    },
  ],
  introduces: ['prashna'],
  safety: ['see-a-doctor'],
};
