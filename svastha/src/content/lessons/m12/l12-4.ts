import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '12.4',
  module: 'm12',
  title: { en: 'Seasonal Junctions and the Seasons of Life' },
  minutes: 10,
  tags: ['classical', 'research'],
  objectives: [
    { en: 'Explain the junction between two seasons, and why habits should change gradually' },
    { en: 'Use Charaka’s quarter-step rule to plan a change of season' },
    { en: 'Name the dosha linked with each stage of life, and the age bands of Sushruta and Charaka' },
  ],
  hook: {
    setting: 'global',
    art: 'first-hot-day',
    text: { en: 'On the first warm Saturday of May, Sam does what half of Manchester does: shorts on, iced coffee, salad for lunch, ice cream in the park and a late night outside. By Monday his throat is raw and his stomach unsettled. “It happens every year,” he tells his flatmate. “The first hot day always gets me.” His flatmate, who grew up in Kerala, asks why he changed everything at once.' },
  },
  core: [
    { type: 'heading', text: { en: 'The joint between seasons' } },
    {
      type: 'p',
      text: { en: 'Seasons do not change overnight, and the tradition says habits should not either. The fortnight where one season meets the next is called [[ritu-sandhi|ṛtusandhi]], the joint of the seasons, usually taught as the last seven days of the old season and the first seven of the new. It is the time to let go of the old season’s regimen and take up the new one bit by bit. The fourteen days are widely taught and often traced to the classics, but the verse itself could not be confirmed, so this course gives it as traditional teaching.' },
    },
    { type: 'term', term: 'ritu-sandhi' },
    {
      type: 'diagram',
      id: 'junction-band',
      alt: { en: 'A band across two seasons, with a fourteen-day junction where the old season’s habits fade out and the new season’s fade in, in four steps.' },
      longDesc: { en: 'A horizontal band shows late winter on the left and spring on the right, divided at the start of spring. A shaded window fourteen days wide sits across the divide: the last seven days of late winter and the first seven of spring. Inside it, two overlapping bars cross: the old season’s habits fall from full to nothing while the new season’s rise from nothing to full, in four equal steps of a quarter each. Labels read “a quarter at a time” under the steps and “fourteen days” under the window.' },
      caption: { en: 'The junction: let the old regimen go, and take up the new, a quarter at a time.' },
    },
    { type: 'heading', text: { en: 'A quarter at a time' } },
    {
      type: 'p',
      text: { en: 'The method comes from the Charaka Samhita, which gives it for any change of habit: give up the unsuitable habit and take up the suitable one gradually, a quarter at a time, with a pause of a day or more between steps. A sudden change, the text warns, can itself cause illness, even a change for the better. The method is called [[padamshika-krama|pādāṃśika krama]], the way of quarters.' },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 7 }],
    },
    { type: 'term', term: 'padamshika-krama' },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Late winter’s last week: lighten one meal' }, text: { en: 'Swap one rich meal a day for a lighter one, such as a mung or vegetable soup in place of a heavy stew.' } },
        { title: { en: 'A few days later: move more' }, text: { en: 'Add a brisk morning walk or a longer workout, and give up the afternoon nap.' } },
        { title: { en: 'Spring’s first days: change the tastes' }, text: { en: 'More bitter greens, barley, millet and pungent spices; fewer sweets and less fried food.' } },
        { title: { en: 'Spring’s first week: the last quarter' }, text: { en: 'Keep the lighter meals, and on some days use a dry powder rub before your shower in place of the oil massage.' } },
      ],
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Follow your own weather' }, tags: ['modern'],
      text: { en: 'Outside India, the junction falls wherever your weather turns: the first warm week of spring, the first cold, windy week of autumn. Sam’s trouble was not the summer habits but the switch, all in one day. Next year he can start swapping a week before the forecast turns warm, and keep a jumper and a warm drink handy for the cool evenings.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'The seasons of a life' } },
    {
      type: 'p',
      text: { en: 'The verse of the Ashtanga Hridayam that maps the doshas onto the day (Lesson 10.1) maps them onto a lifetime too: Kapha predominates in childhood, Pitta in the middle years and Vata in old age. Each stage of life, [[vayas|vayas]], has its own tilt.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
    },
    { type: 'term', term: 'vayas' },
    {
      type: 'list',
      items: [
        { en: '**Childhood, Kapha:** growth and building, soft tissues, deep sleep, and plenty of colds and congestion.' },
        { en: '**The middle years, Pitta:** drive, ambition and a strong appetite, with the risk of overwork and burning out.' },
        { en: '**Old age, Vata:** the body turns lighter, drier and stiffer; sleep grows lighter and digestion less steady.' },
      ],
    },
    {
      type: 'p',
      text: { en: 'The descriptions in this list are modern teachers’ readings of the verse, not the verse itself. The classics also disagree on where the stages begin. Sushruta counts childhood to 16, the middle years to 70 and old age after that. Charaka counts the middle years from 30 to 60, so for him old age begins ten years earlier.' },
      cite: [{ text: 'sushruta', sthana: 'sutra', chapter: 35 }, { text: 'charaka', sthana: 'vimana', chapter: 8 }],
    },
    {
      type: 'diagram',
      id: 'life-stage-arc',
      alt: { en: 'An arc across a lifetime from birth to 100, coloured for Kapha, Pitta and Vata, with the age bands of Sushruta and Charaka marked below.' },
      longDesc: { en: 'An arc rises from birth on the left and falls towards 100 on the right. Its first stretch, childhood, is coloured for Kapha; the long middle stretch for Pitta; the last stretch for Vata. Under the arc, two scales compare the classics. Sushruta’s scale marks childhood from birth to 16, the middle years from 16 to 70 and old age from 70. Charaka’s marks the middle years from 30 to 60 and old age from 60. Small figures along the arc show a child, a working adult and an older person with a walking stick.' },
      caption: { en: 'Three stages, two sets of ages: the classics agree on the pattern but not on the boundaries.' },
    },
    {
      type: 'p',
      text: { en: 'A large modern study gives the arc an unexpected echo, and an unexpected twist. Measuring the daily energy use of more than 6,000 people aged from eight days to 95 years, researchers found that, for their size, babies burn energy fastest, peaking around their first birthday. The rate falls to adult levels by about 20, holds steady from 20 to 60, and declines after 60.[^pontzer-2021] The body’s pace really does change across a life, but the peak comes in infancy, not in the Pitta years, and the slowing after 60 matches Charaka’s boundary better than Sushruta’s.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Not everything is your age' }, tags: ['modern'],
      text: { en: 'Stiff joints, poor sleep or a weak appetite in later life are often put down to Vata, or simply to age. They can also be signs of illness that is worth treating. New or worsening symptoms at any age deserve a doctor’s opinion.' },
    },
  ],
  interactives: [
    { id: 'junction-planner', prompt: { en: 'See when the next change of season falls where you live, and plan it a quarter at a time: four small swaps, a few days apart, from the old season’s habits to the new.' } },
    { id: 'life-stage-slider', prompt: { en: 'Slide through a life from birth to 100: see which dosha the classics give each stage, where Sushruta and Charaka draw their lines, and how energy use changes in the modern study.' } },
  ],
  forYou: {
    vata: { en: 'Take the junctions into the rains and into the cold, windy months slowest: start warm, cooked, regular meals a week early. In later life, when Vata rises for everyone, routine, warmth and oil matter more.' },
    pitta: { en: 'Take the junctions into summer and autumn slowly: cool your food a step at a time and cut back on the midday sun gradually. The middle years are Pitta’s stage of life, so watch for overwork and overheating then.' },
    kapha: { en: 'The junction into spring is yours: lighten your meals and step up exercise in late winter’s last week instead of waiting for the first warm day. Kapha leads in childhood, so children in your care may share your spring colds.' },
    dual: {
      VP: { en: 'Your two hardest junctions come close together, into the rains and into autumn. Change slowly through both, warming your food in the rains and cooling it as autumn arrives.' },
      PK: { en: 'Watch the junctions into spring and into autumn: lighten up in late winter for Kapha, and cool down as summer turns to autumn for Pitta.' },
      VK: { en: 'Watch the junctions into spring and into the rains. Both call for warm, light food; change by quarters, and keep moving.' },
    },
    tridoshic: { en: 'Every junction stirs a different dosha, so the quarter-step habit serves you all year: change a little at a time, whatever the season.' },
    unassessed: { en: 'Start with the next junction where you live: the Junction Planner gives its date. The assessment in Module 4 will show which junctions to watch most.' },
  },
  tryToday: {
    text: { en: 'Find the next change of season in the Junction Planner. Choose the first of your four quarter-step swaps and put it in your calendar for the week before the junction.' },
    minutes: 3,
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does illness cluster at the turn of the seasons?' },
        tradition: {
          text: { en: 'The fortnight between two seasons is a time of risk, so habits should change gradually.' },
          tags: ['classical'],
        },
        research: {
          text: { en: 'Some illnesses do follow the weather: flu peaks in the cold, dry months in temperate places and in the most humid, rainy months in places that stay warm all year. No study has looked at the junction weeks themselves.' },
          evidence: 'limited',
          refs: ['tamerius-2013'],
        },
      },
      {
        topic: { en: 'Changing habits a quarter at a time' },
        tradition: {
          text: { en: 'Give up an unsuitable habit and take up a suitable one a quarter at a time, because sudden change can itself cause illness.' },
          tags: ['classical'],
          cite: [{ text: 'charaka', sthana: 'sutra', chapter: 7 }],
        },
        research: {
          text: { en: 'No study has compared quarter steps with an overnight switch. Habit research does show that new habits take weeks to become automatic, a median of 66 days in one study, and that a missed day does not undo them.' },
          evidence: 'limited',
          refs: ['lally-2010'],
        },
      },
      {
        topic: { en: 'The doshas of a lifetime' },
        tradition: {
          text: { en: 'Kapha predominates in childhood, Pitta in the middle years and Vata in old age.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
        },
        research: {
          text: { en: 'The doshas have not been measured across a lifetime. Energy use does change with age: for body size it peaks in infancy, holds steady from 20 to 60 and declines after.' },
          evidence: 'limited',
          refs: ['pontzer-2021'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Tradition marks a fourteen-day junction between seasons: the last week of the old season and the first week of the new.' },
    { en: 'Charaka’s rule for any change: give up the old habit and take up the new a quarter at a time, because sudden change can itself make you ill.' },
    { en: 'Kapha predominates in childhood, Pitta in the middle years and Vata in old age (Ashtanga Hridayam, Sutrasthana ch. 1).' },
    { en: 'The classics differ on the ages: Sushruta starts old age at 70, Charaka at 60.' },
  ],
  quiz: [
    {
      id: '12.4-q1', kind: 'single', examEligible: true,
      prompt: { en: 'In traditional teaching, how long is the junction between two seasons?' },
      options: [
        { text: { en: 'About fourteen days: the last week of the old season and the first week of the new' }, correct: true, why: { en: 'Right. The junction straddles the change, a week on each side.' } },
        { text: { en: 'One day, when the new season begins' }, correct: false, why: { en: 'A single day is exactly the overnight switch the junction is meant to avoid.' } },
        { text: { en: 'The whole of the new season’s first month' }, correct: false, why: { en: 'The junction is shorter, about two weeks, and it starts before the new season does.' } },
        { text: { en: 'There is no junction; seasons change on a fixed date' }, correct: false, why: { en: 'The tradition says the opposite: seasons, and habits, change gradually.' } },
      ],
    },
    {
      id: '12.4-q2', kind: 'order',
      prompt: { en: 'Put the quarter-step change of habit in order.' },
      items: [
        { text: { en: 'Give up a quarter of the old habit and take up a quarter of the new' }, why: { en: 'The first step is small, so the body barely notices the change.' } },
        { text: { en: 'After a day or more, swap a second quarter' }, why: { en: 'Each step waits until the last one has settled.' } },
        { text: { en: 'After another pause, swap a third quarter' }, why: { en: 'By now the new habit is the larger part.' } },
        { text: { en: 'Swap the last quarter: the old habit is gone and the new one is in place' }, why: { en: 'The change is complete without a sudden jolt.' } },
      ],
    },
    {
      id: '12.4-q3', kind: 'match',
      prompt: { en: 'Match each stage of life to the dosha that predominates in it.' },
      pairs: [
        { left: { en: 'Childhood' }, right: { en: 'Kapha' }, why: { en: 'The stage of growth and building, and of colds and congestion.' } },
        { left: { en: 'The middle years' }, right: { en: 'Pitta' }, why: { en: 'The stage of drive, ambition and strong appetite.' } },
        { left: { en: 'Old age' }, right: { en: 'Vata' }, why: { en: 'The stage when the body grows lighter, drier and stiffer.' } },
      ],
    },
    {
      id: '12.4-q4', kind: 'true-false',
      prompt: { en: 'Sushruta and Charaka agree on the age at which old age begins.' },
      answer: false,
      whyTrue: { en: 'It is false. Sushruta counts the middle years to 70; Charaka starts old age at 60.' },
      whyFalse: { en: 'Right. Sushruta counts the middle years to 70, while Charaka starts old age at 60.' },
    },
    {
      id: '12.4-q5', kind: 'single', examEligible: true,
      prompt: { en: 'Sam falls ill every year after switching to summer habits on the first hot day. What does this lesson suggest?' },
      options: [
        { text: { en: 'Start swapping a week before the warm weather arrives, a quarter at a time' }, correct: true, why: { en: 'Right. A gradual change through the junction is the whole point of the quarter-step rule.' } },
        { text: { en: 'Switch even faster, on the first warm morning' }, correct: false, why: { en: 'Faster still would make the jolt worse, not better.' } },
        { text: { en: 'Keep winter habits all year round' }, correct: false, why: { en: 'Each season needs its own regimen; the aim is to change gradually, not to stop changing.' } },
        { text: { en: 'Wait until he feels ill, then go back to winter habits' }, correct: false, why: { en: 'That is another sudden switch, and it comes after the trouble has started.' } },
      ],
    },
  ],
  introduces: ['ritu-sandhi', 'padamshika-krama', 'vayas'],
  safety: ['see-a-doctor'],
};
