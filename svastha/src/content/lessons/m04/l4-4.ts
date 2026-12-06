import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '4.4',
  module: 'm4',
  title: { en: 'Living With Your Constitution' },
  minutes: 10,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Read your result: single, dual and three-dosha types, with their strengths and watch-outs' },
    { en: 'Turn your result into three balancing priorities' },
    { en: 'Explain what a qualified Ayurvedic doctor can do that a self-assessment cannot' },
  ],
  hook: {
    setting: 'global',
    art: 'sailboat',
    text: { en: 'A sailor cannot choose the wind, but she can trim the sail. In a gust she eases it out; in a light breeze she pulls it in to catch every breath. Her boat is the same boat in every weather. Her skill is knowing how it handles: where it heels, where it leaks, what it needs in a storm. Knowing your constitution is knowing your boat.' },
  },
  core: [
    { type: 'heading', text: { en: 'Reading your result' } },
    {
      type: 'p',
      text: { en: 'Your result has three parts. Your type says which doshas lead. Your shares say by how much: a Vata type at 60% leans further than one at 45%. And if you took the Vikriti check, your state says what needs attention now.' },
    },
    {
      type: 'list',
      items: [
        { en: '**A single type:** one dosha clearly leads. Its portrait fits you best, and its guidance comes first.' },
        { en: '**A dual type:** two doshas lead together. Follow the guidance for both, and in each season favour the one that season raises.' },
        { en: '**A three-dosha type:** all three are close. Balance comes easily while life is regular; follow the seasons, and steady whichever dosha rises.' },
      ],
    },
    {
      type: 'p',
      text: { en: 'Strengths and watch-outs come in pairs, because they are the same qualities seen from two sides. The lightness that makes a Vata person quick and creative leaves them anxious and sleepless when it runs too high. The sharpness that gives a Pitta person focus can turn into irritability. The steadiness that gives a Kapha person stamina can tip into sluggishness. Your watch-outs are not a verdict; they tell you where to look first.' },
    },
    { type: 'heading', text: { en: 'Three priorities' } },
    {
      type: 'p',
      text: { en: 'The profile in this lesson turns your result into three priorities: small, steady habits that work against the qualities you have most of. If your Vikriti shows a dosha running high, the priorities calm that dosha first, and return to your nature once it settles. They are a starting point: the later modules on food, daily routine and the seasons build on them.' },
    },
    {
      type: 'table',
      caption: { en: 'Where each single type starts' },
      columns: [{ en: 'Type' }, { en: 'First priority' }, { en: 'Why it helps' }],
      rows: [
        [{ en: 'Vata' }, { en: 'Keep a rhythm: meals, sleep and waking at the same times every day' }, { en: 'Routine steadies what is mobile and changeable' }],
        [{ en: 'Pitta' }, { en: 'Keep cool, and never skip a meal' }, { en: 'Coolness and regular food calm what is hot and sharp' }],
        [{ en: 'Kapha' }, { en: 'Move every day, enough to get warm and a little out of breath' }, { en: 'Movement lightens what is heavy and slow' }],
      ],
    },
    {
      type: 'diagram',
      id: 'your-triangle',
      alt: { en: 'Your own triangle chart, with your prakriti as a dot and your vikriti as a ring. Without a result, an example is shown.' },
      longDesc: { en: 'A triangle chart with Vata at the top corner, Kapha at the bottom left and Pitta at the bottom right. If you have taken the assessment, the region of your type is outlined, a solid dot marks your prakriti and a ring marks your vikriti. The ring is left out when your state shows no clear imbalance. If you have no result yet, an example is shown: a Vata-Pitta nature at Vata 40%, Pitta 42% and Kapha 18%, and a state that has drifted toward Vata, at Vata 56%, Pitta 34% and Kapha 10%.' },
      caption: { en: 'Your triangle: the dot is your nature, the ring your state now.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'How the course adapts' } },
    {
      type: 'p',
      text: { en: 'From now on, the For you box in every lesson speaks to your result. If you are a dual type, it speaks to both of your doshas. While your Vikriti shows a dosha running high, it speaks to calming that one. Nothing is hidden: the guidance for every dosha stays one tap away, because you also cook for, live with and care for people of every type.' },
    },
    {
      type: 'p',
      text: { en: 'Your Module 4 cheat sheet carries your result as well: your percentages, your triangle chart and your three priorities, on one printable page. Retake the Vikriti check every month or two, and whenever the season turns, and the course will follow your state as it changes.' },
    },
    { type: 'heading', text: { en: 'What a self-assessment cannot do' } },
    {
      type: 'p',
      text: { en: 'A questionnaire only knows what you tell it. A [[vaidya|vaidya]] examines you in person, looking at your build, skin, eyes and tongue, feeling your pulse and asking about your history. Charaka lists ten things a physician examines, the [[dashavidha-pariksha|tenfold examination]]. Constitution and the disorder are only two of them. The others are the quality of the tissues, build, body proportions, what suits the person, strength of mind, capacity for food, capacity for exercise and age.' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 8 }],
    },
    {
      type: 'p',
      text: { en: 'Some of these, such as the quality of the tissues, take a trained eye and hand. Above all, a doctor can tell an imbalance from an illness, which no questionnaire can do. So treat your result as a well-informed first guess. If you want to go further, see a qualified Ayurvedic doctor (in India, one with a BAMS degree), alongside your own doctor.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Hold your result lightly' },
      text: { en: 'Even trained practitioners do not always agree on a person’s constitution, and different questionnaires can give slightly different answers. If your result surprises you, read the neighbouring portraits, ask someone who knows you well, and keep what rings true.' },
    },
    {
      type: 'callout', tone: 'safety', title: { en: 'A type is not a diagnosis' },
      text: { en: 'No constitution explains away a symptom. If something is strong, new or lasting, see your doctor first, whatever your type.' },
    },
  ],
  interactives: [
    { id: 'dosha-profile', prompt: { en: 'Open your profile: your constitution and current state, your triangle chart, your top three priorities and how the course will adapt to you. Print it from the Module 4 cheat sheet.' } },
  ],
  forYou: {
    vata: { en: 'Your priorities start with rhythm: regular meals, sleep and waking times. For a Vata nature, steadiness is the ground everything else stands on, so begin there before adding anything new.' },
    pitta: { en: 'Your priorities start with keeping cool and eating on time. For a Pitta nature, the risk is pushing too hard, even at self-care: choose one priority, and enjoy it rather than perfecting it.' },
    kapha: { en: 'Your priorities start with daily movement. For a Kapha nature, the first step is the hardest, so make it small and make it daily: a brisk walk every morning beats a gym plan you never start.' },
    dual: {
      VP: { en: 'Your priorities balance Vata’s need for rhythm with Pitta’s need for cool: regular meals that are warm but not fiery, protected sleep, and rest before you burn out.' },
      PK: { en: 'Your priorities balance Pitta’s heat with Kapha’s heaviness: daily exercise for the fun of it, lighter and cooler food, and space in your day.' },
      VK: { en: 'Your priorities answer the cold that Vata and Kapha share: warmth first, light meals at regular times, and gentle movement every day.' },
    },
    tridoshic: { en: 'Your priorities follow the seasons, because any dosha can rise in you. Keep a regular routine, and in each season balance whichever dosha it raises.' },
    unassessed: { en: 'Without a result, the profile shows an example. Take the assessment in Lesson 4.3 to see your own triangle and priorities, or start with a habit that suits every type: meals at regular times.' },
  },
  tryToday: {
    text: { en: 'Choose one of your three priorities, the easiest one, and do it today. Add it to your habits so you can tick it off tomorrow as well.' },
    minutes: 5,
    habit: { id: 'first-priority', label: { en: 'My first balancing priority' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Self-assessment or examination?' },
        tradition: {
          text: { en: 'Charaka asks the physician to examine ten aspects of a person before treating: constitution and the disorder, but also strength, digestion, capacity for exercise, age and more.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'vimana', chapter: 8 }],
        },
        research: {
          text: { en: 'When researchers set a questionnaire beside a doctor’s assessment, the two often agree but not always: in one large study, about four times in five.[^rotti-2014] Agreement between practitioners themselves varies from study to study.[^kurande-2013] A self-assessment is a useful start, not a substitute for an examination.' },
          evidence: 'limited',
          refs: ['rotti-2014', 'kurande-2013'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Your result in three parts: your type, your shares and your current state.' },
    { en: 'Strengths and watch-outs: the same qualities, seen from two sides.' },
    { en: 'Your top three priorities: steady habits that work against the qualities you have most of; while a dosha runs high, they calm it first.' },
    { en: 'The tenfold examination: Charaka’s ten things a physician assesses, of which constitution and the disorder are only two.' },
    { en: 'A self-assessment is a first guess: a qualified Ayurvedic doctor examines you in person, and can tell an imbalance from an illness.' },
  ],
  quiz: [
    {
      id: '4.4-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Which of these results is a dual type?' },
      options: [
        { text: { en: 'Vata 42%, Pitta 38%, Kapha 20%' }, correct: true, why: { en: 'Vata and Pitta are 4 points apart, within 10, and Kapha is well behind: a Vata-Pitta type.' } },
        { text: { en: 'Vata 60%, Pitta 25%, Kapha 15%' }, correct: false, why: { en: 'Vata leads by 35 points: a single Vata type.' } },
        { text: { en: 'Vata 34%, Pitta 33%, Kapha 33%' }, correct: false, why: { en: 'All three are within 10 points: a three-dosha type.' } },
        { text: { en: 'Vata 15%, Pitta 30%, Kapha 55%' }, correct: false, why: { en: 'Kapha leads by 25 points: a single Kapha type.' } },
      ],
    },
    {
      id: '4.4-q2', kind: 'single', examEligible: true,
      prompt: { en: 'After weeks of travel, a Pitta type’s Vikriti shows Vata 12 points above its usual share. What do her priorities focus on?' },
      options: [
        { text: { en: 'Calming Vata first, then back to Pitta’s priorities once it settles' }, correct: true, why: { en: 'Live by your prakriti, correct your vikriti: the dosha running high comes first.' } },
        { text: { en: 'Pitta’s priorities, because she is a Pitta type' }, correct: false, why: { en: 'Her nature comes back into focus once Vata settles. For now, she corrects her state.' } },
        { text: { en: 'All three doshas equally' }, correct: false, why: { en: 'The priorities focus on the one dosha running high.' } },
        { text: { en: 'Nothing, until she retakes the Prakriti part' }, correct: false, why: { en: 'Her prakriti has not changed. It is her state that moved.' } },
      ],
    },
    {
      id: '4.4-q3', kind: 'multi',
      prompt: { en: 'Which of these are part of Charaka’s tenfold examination? Choose all that apply.' },
      options: [
        { text: { en: 'Constitution' }, correct: true, why: { en: 'Yes: prakriti is the first of the ten.' } },
        { text: { en: 'Capacity for exercise' }, correct: true, why: { en: 'Yes: how much exertion a person can take.' } },
        { text: { en: 'Age' }, correct: true, why: { en: 'Yes: age is the last of the ten.' } },
        { text: { en: 'Strength of mind' }, correct: true, why: { en: 'Yes: a steady mind helps a person bear illness and treatment.' } },
        { text: { en: 'Blood group' }, correct: false, why: { en: 'Blood groups were discovered in the twentieth century, long after Charaka wrote.' } },
      ],
    },
    {
      id: '4.4-q4', kind: 'true-false',
      prompt: { en: 'A strength and a watch-out can come from the same quality.' },
      answer: true,
      whyTrue: { en: 'Right. Vata’s lightness gives quickness and creativity and, when it runs too high, anxiety and broken sleep.' },
      whyFalse: { en: 'They can. Kapha’s steadiness gives stamina and, when it runs too high, sluggishness.' },
    },
    {
      id: '4.4-q5', kind: 'single',
      prompt: { en: 'What can a qualified Ayurvedic doctor do that this assessment cannot?' },
      options: [
        { text: { en: 'Examine you in person, and tell an imbalance from an illness' }, correct: true, why: { en: 'Looking, touching and medical judgement add what a questionnaire cannot know.' } },
        { text: { en: 'Give you a better type' }, correct: false, why: { en: 'No type is better. A doctor reads your type; they do not award one.' } },
        { text: { en: 'Change your prakriti' }, correct: false, why: { en: 'Nobody can change your prakriti: it is set at conception.' } },
        { text: { en: 'Nothing: the questionnaire is just as good' }, correct: false, why: { en: 'A questionnaire only knows what you tell it.' } },
      ],
    },
  ],
  introduces: ['dashavidha-pariksha'],
  safety: ['see-a-doctor'],
};
