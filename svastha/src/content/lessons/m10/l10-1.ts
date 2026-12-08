import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '10.1',
  module: 'm10',
  title: { en: 'The Dosha Clock' },
  minutes: 11,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Name the three dosha periods that run through every day and every night' },
    { en: 'Tell the classical clock, tied to sunrise and sunset, from the modern four-hour version' },
    { en: 'Use the clock to pick good times to wake, eat your main meal and sleep' },
  ],
  hook: {
    setting: 'india',
    art: 'night-owl',
    text: { en: 'Arjun, a game designer in Pune, does his best work after midnight. He sleeps from three until ten, eats breakfast at noon and lunch at four, and has a big dinner at eleven while he plays. His energy sags every afternoon, his stomach is often unsettled, and he wakes up groggy however long he sleeps. His grandmother, who is up before the sun, tells him he is living on the wrong side of the clock.' },
  },
  core: [
    { type: 'heading', text: { en: 'Two rounds a day' } },
    {
      type: 'p',
      text: { en: 'Ayurveda sees the doshas rising and falling through every day like a tide. The classical texts divide the day into three parts and the night into three, with **Kapha** strongest in the first part, **Pitta** in the middle and **Vata** in the last. The same order runs through a lifetime: Kapha in childhood, Pitta in the middle years and Vata in old age.' },
      cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
    },
    {
      type: 'diagram',
      id: 'clock-overlay',
      alt: { en: 'A 24-hour ring with midnight at the bottom and noon at the top. The outer ring shows the modern four-hour clock; an inner ring shows the classical thirds of day and night for a long summer day.' },
      longDesc: { en: 'The outer ring is the modern clock: Kapha from 6 to 10, Pitta from 10 to 2 and Vata from 2 to 6, once in the daytime and once at night, each period four hours long. Inside it, a second ring shows the classical clock for a long summer day, with sunrise at 5:00 and sunset at 19:30: the 14½ hours of daylight split into three equal parts of just under five hours, Kapha, Pitta and Vata, and the 9½ hours of night split into three parts of a little over three hours. A sun marks sunrise and a moon marks sunset. The classical periods start later in the morning and run longer in the day than the fixed ones.' },
      caption: { en: 'The modern clock (outside) keeps every period at four hours. The classical clock (inside) splits daylight and darkness into thirds, so on a long summer day its daytime periods stretch and its night periods shrink.' },
    },
    {
      type: 'p',
      text: { en: 'So the sequence comes round twice: Kapha, Pitta and Vata through the daylight, then Kapha, Pitta and Vata again through the night. Each dosha’s qualities colour its hours. Kapha’s heaviness makes early mornings slow and evenings sleepy; Pitta’s heat sharpens digestion at midday and keeps the body busy with repair around midnight; Vata’s lightness brings the restless late afternoon and the clear, quiet hours before dawn.' },
    },
    { type: 'heading', text: { en: 'Two ways to tell the time' } },
    {
      type: 'compare',
      left: {
        title: { en: 'Classical: thirds of day and night' },
        items: [
          { en: 'Counts from sunrise and from sunset' },
          { en: 'Splits the day, and the night, into three equal parts' },
          { en: 'Stretches and shrinks with the seasons and with how far you live from the equator' },
          { en: 'From the Ashtanga Hridayam' },
        ],
      },
      right: {
        title: { en: 'Modern: a fixed four-hour clock' },
        items: [
          { en: 'Kapha about 6–10, Pitta 10–2, Vata 2–6, morning and evening' },
          { en: 'Every period is four hours long, all year' },
          { en: 'Easy to remember and to plan around' },
          { en: 'A simplification found in most modern books' },
        ],
      },
    },
    {
      type: 'p',
      text: { en: 'Near the equator, where day and night are each about twelve hours, the two clocks almost agree. Further north or south they drift apart. On a June day in London the sun is up for more than sixteen hours, so each daytime third lasts about five and a half hours and each third of the night less than three; in December it is the other way round. The live clock below can show either version, worked out from your own sunrise.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'What each period is good for' } },
    {
      type: 'table',
      caption: { en: 'The day by the dosha clock (the modern four-hour version)' },
      columns: [{ en: 'Period' }, { en: 'Qualities' }, { en: 'Good for' }, { en: 'Go easy on' }],
      rows: [
        [{ en: '**Kapha** morning, about 6–10' }, { en: 'heavy, steady, cool' }, { en: 'waking before it begins, exercise, a light breakfast' }, { en: 'sleeping in, a heavy breakfast' }],
        [{ en: '**Pitta** midday, about 10–2' }, { en: 'hot, sharp, intense' }, { en: 'the main meal of the day, focused work' }, { en: 'skipping lunch' }],
        [{ en: '**Vata** afternoon, about 2–6' }, { en: 'light, quick, changeable' }, { en: 'creative work, talking things through, a short walk, a warm drink' }, { en: 'cold snacks, rushing, too much coffee' }],
        [{ en: '**Kapha** evening, about 6–10' }, { en: 'slowing, heavy, calm' }, { en: 'a light, early dinner, winding down, falling asleep' }, { en: 'heavy late meals, bright screens' }],
        [{ en: '**Pitta** night, about 10–2' }, { en: 'hot, busy inside' }, { en: 'being asleep while the body digests and repairs' }, { en: 'working, snacking, chasing a “second wind”' }],
        [{ en: '**Vata** before dawn, about 2–6' }, { en: 'light, clear, subtle' }, { en: 'deep rest, then waking in its last part' }, { en: 'staying up through it' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'The suggestions in the table are modern teaching built on the clock. The classical routine of the day, from waking before sunrise onward, is the subject of Module 11.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'The second wind' }, tags: ['modern'],
      text: { en: 'Stay up past about 10 pm and you may feel a fresh burst of energy, even hunger. Ayurvedic teachers put this down to Pitta’s fiery night period taking over from sleepy Kapha: a sign, they say, that the easy window for falling asleep has passed.' },
    },
    { type: 'heading', text: { en: 'What circadian science adds' } },
    {
      type: 'p',
      text: { en: 'Modern biology has a daily clock of its own. Body temperature, alertness and hormones such as melatonin and cortisol rise and fall on a cycle of about 24 hours, kept in time mainly by light.[^purves-2018] Bright light in the evening pushes that clock later: in one laboratory study, reading from a light-emitting tablet for four hours before bed suppressed melatonin, delayed sleep and left people less alert the next morning, compared with reading a printed book.[^chang-2015] That is a real parallel with the dosha clock, though no study has tested the dosha periods themselves.' },
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Your own sunrise' },
      text: { en: 'The live clock uses your sunrise. Set your town, or a fixed sunrise time, in Settings and the periods line up with your own sky; without one, the clock assumes the sun rises at 6.' },
    },
  ],
  interactives: [
    { id: 'dosha-clock', prompt: { en: 'Drag the hand round the clock, or use the slider, to explore any hour: which period it is, what it suits and what to go easy on. Switch between the modern and the classical clock, and tap Now to come back to the present.' } },
  ],
  forYou: {
    vata: { en: 'Vata’s own periods, the late afternoon and the hours before dawn, are when you are most likely to feel scattered or to wake too early. Protect them: a warm drink and a pause around 4 pm, and a calm, regular bedtime, so that you are deeply asleep when Vata’s night period begins.' },
    pitta: { en: 'Midday is your strongest time: make lunch the main meal and do your most demanding work in the late morning. Your risk is the night. Work past 10 pm and the second wind can keep you going until one.' },
    kapha: { en: 'The Kapha hours, about 6 to 10 morning and evening, are the ones to watch. Get up before 6 if you can, move early, and keep breakfast light; in the evening eat early, and go to bed before the heaviness turns into a long, groggy sleep.' },
    dual: {
      VP: { en: 'Watch the late evening: Pitta’s second wind and Vata’s restlessness together can keep you up long past 10. A wind-down that starts around 9 helps both.' },
      PK: { en: 'Midday is your strongest time: put the main meal and the hardest work there, and keep the early morning for movement, which stops Kapha settling in.' },
      VK: { en: 'You both feel cold, slow mornings. Wake a little before sunrise, warm up with a hot drink and some movement, and keep a steady rhythm through the day.' },
    },
    tridoshic: { en: 'You may feel every period in turn. Use the clock as a timetable rather than a fix for one dosha: up early, the main meal at midday, asleep by about 10.' },
    unassessed: { en: 'Whatever your type, the same rhythm suits most people: up early, the main meal at midday, a light dinner and sleep by about 10. The assessment in Module 4 shows which periods to watch most.' },
  },
  tryToday: {
    text: { en: 'Rate your energy from one to five at about 7 am, noon, 4 pm and 9 pm today, and write next to each which dosha period it fell in. Does your day follow the clock, or fight it?' },
    minutes: 3,
    habit: { id: 'energy-check-clock', label: { en: 'Note your energy at four times of day' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does the body keep a daily clock?' },
        tradition: {
          text: { en: 'The doshas rise and fall through every day and night, Kapha, Pitta and Vata in turn.' },
          tags: ['classical'],
          cite: [{ text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 1 }],
        },
        research: {
          text: { en: 'Yes, in its own terms. Body temperature, alertness and hormones such as melatonin follow a rhythm of about 24 hours set mainly by light, and bright evening light delays it.' },
          evidence: 'strong',
          refs: ['purves-2018', 'chang-2015'],
        },
      },
      {
        topic: { en: 'Do Kapha, Pitta and Vata hours exist?' },
        tradition: {
          text: { en: 'Each third of the day and of the night belongs to one dosha; the modern clock fixes them at four hours each.' },
          tags: ['classical', 'modern'],
        },
        research: {
          text: { en: 'Untested. No study has measured anything that matches the dosha periods, and the clock remains a traditional framework.' },
          evidence: 'none',
          refs: [],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Each day runs through Kapha, Pitta and Vata twice: once in daylight and once at night.' },
    { en: 'The classical clock splits day and night into thirds from sunrise and sunset (Ashtanga Hridayam, Sutrasthana ch. 1); the fixed 6–10, 10–2, 2–6 clock is a modern simplification.' },
    { en: 'Kapha mornings suit waking early and moving, Pitta’s midday suits the main meal, and Vata’s afternoon suits a short break.' },
    { en: 'Modern teachers advise being asleep by about 10 pm, before Pitta’s night period brings a second wind.' },
    { en: 'Circadian science confirms that the body keeps a daily clock set by light, though the dosha periods themselves are untested.' },
  ],
  quiz: [
    {
      id: '10.1-q1', kind: 'single', examEligible: true,
      prompt: { en: 'In the classical texts, which dosha predominates in the middle third of the day?' },
      options: [
        { text: { en: 'Pitta' }, correct: true, why: { en: 'Right: Kapha in the first third, Pitta in the middle, Vata in the last.' } },
        { text: { en: 'Kapha' }, correct: false, why: { en: 'Kapha rules the first third, the morning.' } },
        { text: { en: 'Vata' }, correct: false, why: { en: 'Vata rules the last third, towards sunset.' } },
        { text: { en: 'All three equally' }, correct: false, why: { en: 'The texts give each third to one dosha.' } },
      ],
    },
    {
      id: '10.1-q2', kind: 'true-false', examEligible: true,
      prompt: { en: 'The fixed clock of Kapha 6–10, Pitta 10–2 and Vata 2–6 comes straight from the Ashtanga Hridayam.' },
      answer: false,
      whyTrue: { en: 'It is false. The text divides day and night into thirds; the fixed four-hour clock is a modern simplification.' },
      whyFalse: { en: 'Right. The classical clock follows sunrise and sunset; the four-hour version is modern.' },
    },
    {
      id: '10.1-q3', kind: 'single',
      prompt: { en: 'Why do the classical periods change length through the year?' },
      options: [
        { text: { en: 'They divide the time between sunrise and sunset, which changes with the seasons' }, correct: true, why: { en: 'Right. Long summer days stretch the daytime thirds and shrink the night’s.' } },
        { text: { en: 'The doshas grow stronger in summer' }, correct: false, why: { en: 'The doshas do shift with the seasons, but that is not why the periods change length.' } },
        { text: { en: 'Each period is always exactly four hours' }, correct: false, why: { en: 'That is the modern fixed clock, which never changes.' } },
        { text: { en: 'The texts disagree about the times' }, correct: false, why: { en: 'The texts agree on the thirds; it is the length of day and night that changes.' } },
      ],
    },
    {
      id: '10.1-q4', kind: 'multi',
      prompt: { en: 'Which of these fit the dosha clock? Choose all that apply.' },
      options: [
        { text: { en: 'A light breakfast in the Kapha morning' }, correct: true, why: { en: 'Yes: Kapha’s heaviness makes a big breakfast sit badly.' } },
        { text: { en: 'The main meal at midday' }, correct: true, why: { en: 'Yes: Pitta’s period, when digestion is strongest.' } },
        { text: { en: 'A large dinner at 11 pm' }, correct: false, why: { en: 'No. Late at night the body is meant to rest and repair, not digest a big meal.' } },
        { text: { en: 'Falling asleep before about 10 pm' }, correct: true, why: { en: 'Yes: in the calm Kapha evening, before the second wind.' } },
        { text: { en: 'Sleeping until 10 am' }, correct: false, why: { en: 'No. Sleeping through the Kapha morning tends to leave you heavy and groggy, teachers say.' } },
      ],
    },
    {
      id: '10.1-q5', kind: 'order',
      prompt: { en: 'Put the periods of the night in order, from sunset to sunrise.' },
      items: [
        { text: { en: 'Kapha' }, why: { en: 'The first third of the night: slowing down and sleepy.' } },
        { text: { en: 'Pitta' }, why: { en: 'The middle of the night: digestion and repair.' } },
        { text: { en: 'Vata' }, why: { en: 'The last third: the light, clear hours before dawn.' } },
      ],
    },
  ],
  introduces: [],
};
