import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '11.2',
  module: 'm11',
  title: { en: 'Morning Rituals' },
  minutes: 12,
  tags: ['classical', 'modern', 'research'],
  objectives: [
    { en: 'Follow the classical morning in order, from waking to the bath' },
    { en: 'Do each practice safely: tongue scraping, oil pulling, nasal drops, oil massage and exercise to half your capacity' },
    { en: 'Weigh what research shows, and does not show, for each one' },
  ],
  hook: {
    setting: 'india',
    art: 'grandmother-morning',
    text: { en: 'Neha, a software tester in Hyderabad, rolls out of bed at 8:15 and is on her first call by 8:30, phone in hand. When she stays with her grandmother in Warangal, the mornings are different: up before the sun, a copper tongue scraper, sesame oil rubbed into the scalp and feet, a slow walk round the colony and a bucket bath before breakfast. Her grandmother is eighty-one and still walks to the market every day. Neha wonders which parts of that morning really matter, and whether any of them would fit into hers.' },
  },
  core: [
    { type: 'heading', text: { en: 'The classical morning' } },
    {
      type: 'p',
      text: { en: 'The Ashtanga Hridayam sets out the morning in order. Wake in brahma muhurta; attend to the body and empty the bowels and bladder; clean the teeth. Then come eye salve, nasal drops, holding oil or another liquid in the mouth, herbal smoke and betel; then oil massage, exercise, a rub with powder, and the bath. Charaka’s chapter on daily care covers the same practices, with more on each.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 2 }, { text: 'charaka', sthana: 'sutra', chapter: 5 }],
    },
    {
      type: 'diagram',
      id: 'morning-strip',
      alt: { en: 'The morning routine as a strip of nine small pictures, numbered in order from waking to breakfast.' },
      longDesc: { en: 'Nine panels in three rows of three. 1: a figure sitting up in bed under a sky lightening before sunrise. 2: a door, for an unhurried visit to the toilet. 3: a toothbrush and a curved tongue scraper. 4: a dropper over a nose, marked optional. 5: a small bowl of oil and a swirl, for swishing oil in the mouth, marked optional. 6: a hand rubbing oil along an arm. 7: a figure walking briskly with a drop of sweat on the brow, for exercise at half effort. 8: a bucket and a mug of warm water, for the bath. 9: a steaming bowl, for breakfast, marked if hungry. Under the strip: in the order of the Ashtanga Hridayam, Sutrasthana chapter 2.' },
      caption: { en: 'The classical order of the morning, without the eye salve, herbal smoke and betel. Not every step is for every day: start with one or two.' },
    },
    {
      type: 'p',
      text: { en: 'This lesson leaves out three of those steps. Eye salve and medicated smoke need a practitioner, and the areca nut chewed with betel is now known to harm the mouth, so none of them belongs in a routine you start from a book.' },
    },
    { type: 'heading', text: { en: 'Teeth and tongue' } },
    {
      type: 'p',
      text: { en: 'The texts describe cleaning the teeth with a twig chewed into a soft brush, from trees with a bitter, astringent or pungent taste; neem twigs are still sold for this across India. Charaka adds a tongue scraper: curved, and made of metal. Scraping clears the coating that gathers on the tongue overnight, which the tradition reads as a sign of ama (Lesson 5.3).' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 5 }],
    },
    {
      type: 'steps',
      steps: [
        { title: { en: 'After brushing' }, text: { en: 'First thing in the morning, before you eat or drink.' } },
        { title: { en: 'Reach back gently' }, text: { en: 'Hold the scraper by both ends and set it as far back on the tongue as you can without gagging.' } },
        { title: { en: 'Draw it forward' }, text: { en: 'Pull it forward with light pressure, rinse it, and repeat five to ten times.' } },
        { title: { en: 'Look, then rinse' }, text: { en: 'Notice the coating, thick or thin, white or yellow, then rinse your mouth and the scraper.' } },
      ],
    },
    {
      type: 'p',
      text: { en: 'The evidence is thin. A Cochrane review found only two small trials of tongue cleaning for bad breath, and their result was very uncertain.[^cochrane-halitosis-2019] Done gently, it costs little and carries little risk.' },
    },
    { type: 'heading', text: { en: 'Oil in the mouth and the nose' } },
    {
      type: 'p',
      text: { en: '[[gandusha|Gaṇḍūṣa]] means filling the mouth with oil or another liquid and holding it there; a smaller amount swished round is {sa|kavala}. Modern oil pulling, a spoonful of sesame or coconut oil swished for 5 to 20 minutes, is closer to kavala.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 22 }],
    },
    { type: 'term', term: 'gandusha' },
    {
      type: 'p',
      text: { en: 'A meta-analysis of nine small trials found that oil pulling cut the bacteria in saliva but made no difference to plaque or gum inflammation, compared with rinsing with water or mouthwash.[^peng-2022] Treat it as an extra after brushing, never instead.' },
    },
    {
      type: 'p',
      text: { en: '[[nasya|Nasya]] is medicine given through the nose. In the daily routine it is gentle: a drop or two of warmed sesame oil, or a prepared nasal oil, in each nostril. Charaka also advises a course of a prepared nasal oil each year in the rains, the autumn and the spring. Nasya has a long list of times not to use it and little research behind it, so learn it from a practitioner.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 5 }],
    },
    { type: 'term', term: 'nasya' },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Oil massage' } },
    {
      type: 'p',
      text: { en: '[[abhyanga|Abhyaṅga]], oiling the whole body, is the practice the texts praise most. The Ashtanga Hridayam advises it daily and says it slows ageing, relieves fatigue and Vata, clears the eyes, nourishes the body, lengthens life and brings good sleep and firm, healthy skin. It singles out the head, the ears and the feet. It is not for someone with excess Kapha, just after a purification therapy, or with indigestion.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 2 }],
    },
    { type: 'term', term: 'abhyanga' },
    {
      type: 'p',
      text: { en: 'The guide below takes you through a 13-minute self-massage, area by area, with the oil for your dosha: warm sesame for Vata, coconut or sunflower for Pitta, and little oil or a dry rub with chickpea flour for Kapha. The dry rub has classical roots: the Ashtanga Hridayam says a massage with powder reduces Kapha and fat and firms the limbs. Charaka ranks sesame first among oils.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 2 }, { text: 'charaka', sthana: 'sutra', chapter: 13 }],
    },
    {
      type: 'p',
      text: { en: 'Research is at an early stage. In a pilot study, 20 adults reported much less stress after a single hour-long abhyanga, and their heart rate fell, but there was no comparison group.[^basler-2011]' },
    },
    { type: 'heading', text: { en: 'Exercise to half your capacity' } },
    {
      type: 'p',
      text: { en: '[[vyayama|Vyāyāma]], exercise, comes after the massage. The Ashtanga Hridayam says it brings lightness, the capacity for work, a stronger digestive fire, less fat and a firm, well-shaped body. Strong people who eat rich food should take it to half their strength in the cold season and spring, and only lightly at other times. Half strength is traditionally known by its signs: sweat on the forehead, in the armpits and at the joints, and a dry mouth.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 2 }],
    },
    { type: 'term', term: 'vyayama' },
    {
      type: 'p',
      text: { en: 'The same chapter warns against overdoing it: too much exercise brings thirst, wasting, breathlessness, exhaustion, cough, fever and vomiting. Whoever overdoes exercise, late nights, long journeys or talking, it says, perishes like a lion that drags down an elephant. It also tells children, the old and people with indigestion to avoid exercise. Modern guidance differs here: children and older adults need regular activity, suited to their age.[^bull-2020]' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 2 }],
    },
    {
      type: 'p',
      text: { en: 'The World Health Organization asks adults for 150 to 300 minutes of moderate activity a week, or 75 to 150 of vigorous, with muscle strengthening on two or more days.[^bull-2020] Exercise to about half your capacity on most mornings fits that well.' },
    },
    { type: 'heading', text: { en: 'The bath' } },
    {
      type: 'p',
      text: { en: 'Last comes the bath. The Ashtanga Hridayam says warm water poured over the body gives strength, but poured over the head it harms the hair and the eyes: keep it lukewarm above the neck.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 2 }],
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'A ten-minute version' },
      text: { en: 'Short on time? Scrape your tongue after brushing, rub a little oil into your feet and scalp, and take a brisk ten-minute walk before a warm shower. That keeps the shape of the classical morning in the time most people spend on their phones.' },
    },
  ],
  interactives: [
    { id: 'abhyanga-guide', prompt: { en: 'Answer the safety questions, pick the oil for your dosha, then follow the massage area by area. The timer moves on by itself; pause or skip whenever you like.' } },
  ],
  forYou: {
    vata: { en: 'Oil massage is your anchor practice: warm sesame oil, daily or as often as you can, even if only on the head and feet. Exercise gently and steadily, and keep the morning unhurried.' },
    pitta: { en: 'Use cooling coconut or sunflower oil and gentle strokes, exercise in the cool of the morning, and keep it friendly rather than competitive. Coconut oil suits you for oil pulling too.' },
    kapha: { en: 'Exercise is your anchor practice: get moving early and work up a light sweat. Use little oil, or a dry rub with chickpea flour, and keep breakfast small.' },
    dual: {
      VP: { en: 'Warm but not hot: sesame oil in the cold months and coconut in the hot ones, with steady, moderate exercise.' },
      PK: { en: 'Brisk exercise early for Kapha, done in the cool for Pitta. Little oil, and coconut if your skin runs hot.' },
      VK: { en: 'Warm sesame oil and a warm bath suit you both. Follow them with steady exercise that builds up week by week.' },
    },
    tridoshic: { en: 'Choose by season: more oil and warmth in the cold months, cooler oils and lighter exercise in the hot ones.' },
    unassessed: { en: 'Start with the two simplest: scrape your tongue after brushing, and rub oil into your feet before a warm shower. The assessment in Module 4 will show which oil and how much exercise suit you.' },
  },
  tryToday: {
    text: { en: 'Tomorrow morning, after brushing, scrape your tongue with five or six gentle strokes from back to front, and notice the coating. Do it every morning this week.' },
    minutes: 2,
    habit: { id: 'tongue-scraping', label: { en: 'Scrape the tongue after brushing' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does tongue scraping help?' },
        tradition: {
          text: { en: 'Scrape the tongue every morning with a curved metal scraper.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 5 }],
        },
        research: {
          text: { en: 'For bad breath, only two small trials compared tongue cleaning with none, and the result is very uncertain.' },
          evidence: 'limited',
          refs: ['cochrane-halitosis-2019'],
        },
      },
      {
        topic: { en: 'Does oil pulling keep the mouth healthy?' },
        tradition: {
          text: { en: 'Holding or swishing oil in the mouth is a classical practice; the tradition says it strengthens the teeth, gums and jaw.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 22 }],
        },
        research: {
          text: { en: 'Nine small trials: fewer bacteria in saliva, but no difference in plaque or gum inflammation compared with water or mouthwash.' },
          evidence: 'limited',
          refs: ['peng-2022'],
        },
      },
      {
        topic: { en: 'Does oil massage calm the body?' },
        tradition: {
          text: { en: 'Daily oil massage slows ageing, relieves fatigue and Vata, and brings good sleep.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 2 }],
        },
        research: {
          text: { en: 'One pilot study without a comparison group: less stress and a lower heart rate after a single hour-long massage.' },
          evidence: 'limited',
          refs: ['basler-2011'],
        },
      },
      {
        topic: { en: 'How much exercise?' },
        tradition: {
          text: { en: 'Exercise every day to half your strength, more in winter and spring and less at other times.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 2 }],
        },
        research: {
          text: { en: 'Adults need 150 to 300 minutes of moderate activity a week, or 75 to 150 of vigorous, with muscle strengthening twice a week.' },
          evidence: 'strong',
          refs: ['bull-2020'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'The classical morning runs: wake, toilet, teeth and tongue, nasal drops, oil in the mouth, oil massage, exercise, bath (Ashtanga Hridayam, Sutrasthana ch. 2).' },
    { en: 'Tongue scraping and oil pulling are cheap and low-risk, but research on them is thin: they add to brushing, never replace it.' },
    { en: 'Abhyanga is the practice the texts praise most, above all for the head, ears and feet. Choose the oil by dosha, and skip it when ill or with indigestion.' },
    { en: 'Exercise to about half your capacity, more in the cold months. Modern guidance asks for 150 to 300 minutes of moderate activity a week.' },
    { en: 'Nasal drops need a practitioner’s guidance before you start.' },
  ],
  quiz: [
    {
      id: '11.2-q1', kind: 'order', examEligible: true,
      prompt: { en: 'Put these morning practices in the classical order.' },
      items: [
        { text: { en: 'Wake before sunrise' }, why: { en: 'The routine starts in the last part of the night.' } },
        { text: { en: 'Clean the teeth and tongue' }, why: { en: 'After the toilet, the mouth comes first.' } },
        { text: { en: 'Oil massage' }, why: { en: 'After the practices for the face and mouth.' } },
        { text: { en: 'Exercise' }, why: { en: 'Exercise follows the massage.' } },
        { text: { en: 'Bath' }, why: { en: 'The bath comes last and washes off the oil and sweat.' } },
      ],
    },
    {
      id: '11.2-q2', kind: 'single', examEligible: true,
      prompt: { en: 'In the classical texts, how does gandusha differ from kavala?' },
      options: [
        { text: { en: 'Gandusha fills the mouth and is held still; kavala is a smaller amount swished round' }, correct: true, why: { en: 'Right. Modern oil pulling, swished round, is closer to kavala.' } },
        { text: { en: 'Gandusha uses oil; kavala uses water' }, correct: false, why: { en: 'Both can use oil or other liquids. The difference is the amount and the movement.' } },
        { text: { en: 'Gandusha is for the nose; kavala for the mouth' }, correct: false, why: { en: 'Both are for the mouth. Medicine through the nose is nasya.' } },
        { text: { en: 'They are two names for the same practice' }, correct: false, why: { en: 'The Ashtanga Hridayam distinguishes them by amount and movement.' } },
      ],
    },
    {
      id: '11.2-q3', kind: 'true-false',
      prompt: { en: 'Oil pulling can replace brushing your teeth.' },
      answer: false,
      whyTrue: { en: 'It cannot. Trials found no difference in plaque or gum inflammation, so it is an extra after brushing, never instead.' },
      whyFalse: { en: 'Right. At best it is an extra: trials found no effect on plaque or gum inflammation.' },
    },
    {
      id: '11.2-q4', kind: 'single', examEligible: true,
      prompt: { en: 'How does the Ashtanga Hridayam say a strong person should exercise?' },
      options: [
        { text: { en: 'To about half their strength, more in winter and spring' }, correct: true, why: { en: 'Right, and only lightly in the other seasons.' } },
        { text: { en: 'As hard as possible, every day' }, correct: false, why: { en: 'The text warns that overdoing it harms, like a lion exhausted by dragging down an elephant.' } },
        { text: { en: 'Only in the summer' }, correct: false, why: { en: 'The opposite: more in the cold seasons, less in the others.' } },
        { text: { en: 'Only after the bath' }, correct: false, why: { en: 'Exercise comes before the bath in the classical order.' } },
      ],
    },
    {
      id: '11.2-q5', kind: 'multi',
      prompt: { en: 'When should you skip oil massage? Choose all that apply.' },
      options: [
        { text: { en: 'With a fever or a heavy cold' }, correct: true, why: { en: 'Yes. Massage is for days when you are well.' } },
        { text: { en: 'With indigestion' }, correct: true, why: { en: 'Yes. The Ashtanga Hridayam names indigestion as a reason to skip it.' } },
        { text: { en: 'On a cold, dry winter morning' }, correct: false, why: { en: 'No. Cold, dry weather is when the tradition says oil helps most.' } },
        { text: { en: 'On broken or inflamed skin' }, correct: true, why: { en: 'Yes. Leave broken, infected or inflamed skin alone.' } },
        { text: { en: 'When you feel stiff after travelling' }, correct: false, why: { en: 'No. Travel and stiffness stir up Vata, which oil massage is said to calm.' } },
      ],
    },
  ],
  introduces: ['gandusha', 'nasya', 'abhyanga', 'vyayama'],
  safety: ['abhyanga-safety', 'nasya-safety', 'oil-pulling'],
};
