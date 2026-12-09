import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '14.4',
  module: 'm14',
  title: { en: 'Gentle Self-Care Marma' },
  minutes: 9,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Find three gentle self-care points: sthapani, talahridaya and kshipra' },
    { en: 'Touch them the way modern teachers advise: light, slow circles with a little warm oil' },
    { en: 'Know when to skip marma work, and what research does and does not show' },
  ],
  hook: {
    setting: 'global',
    art: 'oil-palms',
    text: { en: 'After a twelve-hour night shift in Manchester, Grace, a nurse, sits on the edge of her bed with aching feet and a buzzing head. A colleague from Kerala has given her a small bottle of sesame oil and a tip: “Five minutes. Palms, soles, between the eyebrows. Light, like stroking a sleeping cat.” Grace is sceptical, but she tries it. She does not know their names yet, but she has just found three of Sushruta’s marmas.' },
  },
  core: [
    { type: 'heading', text: { en: 'Gentle hands on vital points' } },
    {
      type: 'p',
      text: { en: 'Sushruta mapped the marmas as places to protect (Lesson 14.3). Many Ayurvedic therapists today also use a few of them for gentle, soothing touch. This lesson keeps to three points that are easy to reach and safe to touch lightly, and to the way modern teachers advise touching them.' },
    },
    {
      type: 'p',
      text: { en: '[[sthapani|Sthapanī]] lies between the eyebrows. [[talahridaya|Talahṛdaya]], the heart of the palm, lies in the centre of each palm and each sole, in line with the middle finger or toe. [[kshipra|Kṣipra]], the quick one, lies in the web between the thumb and the index finger, and between the big toe and the second toe.' },
    },
    {
      type: 'diagram',
      id: 'self-marma-maps',
      alt: { en: 'Three small drawings: a hand marked at the centre of the palm and the web of the thumb, a foot marked at the centre of the sole and the web of the big toe, and a face marked between the eyebrows.' },
      longDesc: { en: 'Three drawings in a row. The first is an open hand, palm up, with one dot in the centre of the palm, labelled centre of the palm, {sa|talahṛdaya}, and one in the web between the thumb and the index finger, labelled web of the thumb, {sa|kṣipra}. The second is the sole of a foot, with a dot in the centre of the sole and one in the web between the big toe and the second toe. The third is a face with a dot between the eyebrows, labelled {sa|sthapanī}.' },
      caption: { en: 'Three easy points: palms and soles, the webs of the thumb and big toe, and between the eyebrows.' },
    },
    {
      type: 'p',
      text: { en: 'These are the same points Sushruta counts among the dangerous ones: a deep wound at the palm or web points is fatal in time, and sthapani is one of the three where pulling out an embedded weapon is fatal. That is a reason for a light touch, not for fear. The danger he described came from blades and arrows, not from a fingertip.' },
      cite: [{ text: 'sushruta', sthana: 'sharira', chapter: 6 }],
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'How to touch' } },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Warm a little oil' }, text: { en: 'A few drops between your palms is enough. Sesame is the traditional choice (Lesson 11.2); coconut is a cooler one for hot weather or a Pitta constitution. Dry fingers are fine too.' } },
        { title: { en: 'Touch lightly' }, text: { en: 'Use about the pressure you would use on your closed eyelid. The point is to soothe, not to press.' } },
        { title: { en: 'Circle slowly' }, text: { en: 'Small, slow circles for about a minute on each point, first one side, then the other. Breathe slowly as you go.' } },
        { title: { en: 'Wipe before the face' }, text: { en: 'Wipe the oil off your fingertip before you touch between the eyebrows, so none runs into your eyes.' } },
        { title: { en: 'Rest and wash' }, text: { en: 'Sit for a minute afterwards and notice how your hands, feet and face feel. Then wash your hands.' } },
      ],
    },
    {
      type: 'callout', tone: 'safety', title: { en: 'When to skip it' },
      text: { en: 'Skip marma work in pregnancy unless a qualified practitioner guides you. Leave out any area that is injured, swollen, inflamed or has broken skin. If you have a bleeding disorder, take blood thinners, or have numb hands or feet, for example from diabetes, ask your doctor first. Never press hard, and stop if anything hurts.' },
    },
    { type: 'heading', text: { en: 'What touch can and cannot do' } },
    {
      type: 'p',
      text: { en: 'Gentle massage reliably helps people relax, and a few quiet minutes with your own hands and feet are a good way to end a long day. Claims that particular points release energy, balance the doshas or heal organs go well beyond the evidence. Treat marma self-care as a calming routine, not as a treatment.' },
    },
  ],
  interactives: [
    { id: 'self-marma', prompt: { en: 'Answer three quick safety questions, then follow the six-minute routine: one minute on each point, with a timer and a drawing of where to touch.' } },
  ],
  forYou: {
    vata: { en: 'Warm sesame oil and slow, unhurried circles suit you best. Your soles are a good place to start before bed, to settle a busy mind.' },
    pitta: { en: 'A cooler oil such as coconut, and an even lighter touch, suit you. A few calm circles between the eyebrows can help you let go of an intense day.' },
    kapha: { en: 'A slightly brisker rhythm suits you better than a slow one, with the same light pressure and very little oil. Try the routine in the morning to help you get going.' },
    unassessed: { en: 'Start with the palms: they are easy to reach anywhere, and a minute of slow circles there is a good test of whether the routine suits you.' },
  },
  tryToday: {
    text: { en: 'Tonight, before bed, spend a minute on the centre of each palm and each sole: slow, light circles with a drop of warm oil. Notice how your hands and feet feel afterwards.' },
    minutes: 4,
    habit: { id: 'evening-marma', label: { en: 'Palm and sole circles before bed' } },
  },
  evidence: {
    rows: [
      {
        topic: { en: 'Does gentle massage help you relax?' },
        tradition: {
          text: { en: 'Gentle touch on marma points calms the mind and eases tension.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'Massage in general has good support here. A meta-analysis of 37 randomised studies found that a single session lowered anxiety, blood pressure and heart rate, and that a course of sessions eased lasting anxiety and depression.[^moyer-2004] Small trials of foot reflexology, a structured foot massage, also report better sleep and less anxiety.[^wang-2020-reflexology] None of these studies tested marma points as such.' },
          evidence: 'moderate',
          refs: ['moyer-2004', 'wang-2020-reflexology'],
        },
      },
      {
        topic: { en: 'Does marma therapy relieve pain?' },
        tradition: {
          text: { en: 'Pressure and touch on the right marma points relieve pain and restore the flow of prana.' },
          tags: ['modern'],
        },
        research: {
          text: { en: 'Good evidence is still missing. When a team in India planned a randomised trial of marma therapy for back pain with sciatica, published as a protocol in 2026, they noted that no such trial had yet been done for that condition.[^mundada-2026] Until results like theirs appear, claims that marma therapy treats pain rest on tradition and experience.' },
          evidence: 'limited',
          refs: ['mundada-2026'],
        },
      },
    ],
  },
  takeaways: [
    { en: 'Three gentle self-care points: sthapani between the eyebrows, talahridaya in the centre of the palms and soles, kshipra in the webs of the thumb and big toe.' },
    { en: 'Touch lightly, about the pressure you would use on a closed eyelid, in slow circles with a little warm oil.' },
    { en: 'Skip it in pregnancy unless a qualified practitioner guides you, leave out injured or inflamed areas, and never press hard.' },
    { en: 'Massage reliably helps people relax; claims that marma points treat disease are unproven.' },
  ],
  quiz: [
    {
      id: '14.4-q1', kind: 'single', examEligible: true,
      prompt: { en: 'Where is sthapani?' },
      options: [
        { text: { en: 'Between the eyebrows' }, correct: true, why: { en: 'Right. Touch it with a clean fingertip and almost no pressure.' } },
        { text: { en: 'In the centre of the palm' }, correct: false, why: { en: 'That is talahridaya, the heart of the palm.' } },
        { text: { en: 'In the web between the thumb and the index finger' }, correct: false, why: { en: 'That is kshipra.' } },
        { text: { en: 'On the crown of the head' }, correct: false, why: { en: 'The crown point is another marma, not one of the three in this routine.' } },
      ],
    },
    {
      id: '14.4-q2', kind: 'match',
      prompt: { en: 'Match each self-care point to where it lies.' },
      pairs: [
        { left: { en: 'Sthapani' }, right: { en: 'Between the eyebrows' }, why: { en: 'A single point, in the middle of the face.' } },
        { left: { en: 'Talahridaya' }, right: { en: 'The centre of the palm and the sole' }, why: { en: 'Its name means the heart of the palm.' } },
        { left: { en: 'Kshipra' }, right: { en: 'The web of the thumb and of the big toe' }, why: { en: 'Its name means quick.' } },
      ],
    },
    {
      id: '14.4-q3', kind: 'true-false', examEligible: true,
      prompt: { en: 'For self-care, firm pressure on marma points works better than a light touch.' },
      answer: false,
      whyTrue: { en: 'No: the advice is a light touch, about the pressure you would use on a closed eyelid. Never press hard.' },
      whyFalse: { en: 'Right. A light touch, about the pressure you would use on a closed eyelid, is the advice. Never press hard.' },
    },
    {
      id: '14.4-q4', kind: 'single',
      prompt: { en: 'Which of these is a reason to ask your doctor before trying the routine?' },
      options: [
        { text: { en: 'Taking blood thinners' }, correct: true, why: { en: 'Right: even light pressure can bruise more easily.' } },
        { text: { en: 'Having cold hands' }, correct: false, why: { en: 'Cold hands are no reason to skip it; warm the oil first.' } },
        { text: { en: 'Doing it in the evening' }, correct: false, why: { en: 'Evening is a good time for it.' } },
        { text: { en: 'Never having tried it before' }, correct: false, why: { en: 'The guided routine is made for beginners.' } },
      ],
    },
    {
      id: '14.4-q5', kind: 'multi',
      prompt: { en: 'Which statements match the evidence? Choose all that apply.' },
      options: [
        { text: { en: 'Massage in general helps many people relax' }, correct: true, why: { en: 'Yes: a meta-analysis of 37 studies found lower anxiety, blood pressure and heart rate after a session.' } },
        { text: { en: 'Good trials of marma therapy for pain are only beginning' }, correct: true, why: { en: 'Yes: a 2026 trial protocol noted that none had yet been done for back pain with sciatica.' } },
        { text: { en: 'Pressing marma points has been shown to heal organs' }, correct: false, why: { en: 'No study has shown that.' } },
        { text: { en: 'Marma self-care can replace medical treatment' }, correct: false, why: { en: 'It is a calming routine, not a treatment.' } },
      ],
    },
  ],
  introduces: ['sthapani', 'talahridaya', 'kshipra'],
  safety: ['marma-self-care'],
};
