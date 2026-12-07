import type { Lesson } from '../../schema';

export const lesson: Lesson = {
  id: '6.3',
  module: 'm6',
  title: { en: 'Srotas, the Body\'s Channels' },
  sa: { deva: 'स्रोतस्', iast: 'srotas' },
  minutes: 10,
  tags: ['classical', 'modern'],
  objectives: [
    { en: 'Explain what a srotas is, and name Charaka’s thirteen channels in three groups' },
    { en: 'Describe the four ways a channel goes wrong, with an everyday example of each' },
    { en: 'Name some everyday habits that, according to Charaka, disturb the channels' },
  ],
  hook: {
    setting: 'india',
    art: 'lake-channels',
    text: { en: 'Bengaluru grew up around hundreds of man-made lakes, linked by channels so that when one lake filled, its overflow ran on to the next, all the way down the valley. As the city spread, many of those channels were built over or blocked. Now, in a heavy monsoon, water floods the streets, while some lakes further down choke with weeds. The rain is the same as it always was. What changed was the channels.' },
  },
  core: [
    { type: 'heading', text: { en: 'A body of channels' } },
    {
      type: 'p',
      text: { en: 'Everything in the body moves: breath, water, food, nourishment for each tissue, and wastes on their way out. Ayurveda says each moves through its own [[srotas|channels]]. Charaka goes as far as to say there are as many kinds of channels as there are kinds of things in the body, but he names thirteen main ones, in three groups.' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 5 }],
    },
    {
      type: 'diagram',
      id: 'channel-map',
      alt: { en: 'Charaka’s thirteen channels in three bands: three that bring things in (breath, water, food), seven that carry nourishment to the tissues, and three that take wastes out (urine, stool, sweat).' },
      longDesc: { en: 'Three bands, read from top to bottom. The first, what comes in, has three arrows pointing inward: the channels of breath, water and food, each with its Sanskrit name. The second, the seven tissues, shows seven upright channels side by side, labelled plasma, blood, muscle, fat, bone, marrow and reproductive tissue. The third, what goes out, has three arrows pointing outward: the channels of urine, stool and sweat. At the foot: 3 + 7 + 3 = 13 channels, and a note: and the mind’s own channels, {sa|manovaha}.' },
      caption: { en: 'Thirteen channels: three in, seven for the tissues, three out (Charaka Samhita, Vimana Sthana ch. 5).' },
    },
    {
      type: 'list',
      items: [
        { en: '**What comes in (3):** the channels of breath, water and food.' },
        { en: '**The seven tissues (7):** one channel for each tissue you met in Lesson 6.1, from plasma to reproductive tissue.' },
        { en: '**What goes out (3):** the channels of urine, stool and sweat, the three wastes of Lesson 6.2.' },
      ],
    },
    {
      type: 'p',
      text: { en: 'Elsewhere Charaka also speaks of the channels that carry the mind, and Sushruta counts the channels differently, in pairs. The idea is the same in both: health depends on things flowing freely along the right paths.' },
    },
    {
      type: 'callout', tone: 'note', title: { en: 'Channels and anatomy' }, tags: ['modern'],
      text: { en: 'Some channels match structures you could point to: the airways, the gut, the blood vessels, the urinary tract. Others, such as the channels of fat or bone, are better read as pathways of nourishment than as tubes. Like the tissues, the channels are defined by what they carry.' },
    },
    { type: 'folio-break' },
    { type: 'heading', text: { en: 'Four ways a channel goes wrong' } },
    {
      type: 'p',
      text: { en: 'Charaka names four kinds of [[srotodushti|disturbed channel]]. They work for any channel, from the airways to the bowel.' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 5 }],
    },
    {
      type: 'steps',
      steps: [
        { title: { en: 'Too much flow' }, text: { en: '{sa|Atipravṛtti}. More flows than should, or faster: diarrhoea, a heavy nosebleed, passing far more urine than usual.' } },
        { title: { en: 'Blockage' }, text: { en: '{sa|Saṅga}. The flow slows or stops and builds up behind the block: constipation, a blocked nose, difficulty passing urine.' } },
        { title: { en: 'Knots and swelling' }, text: { en: '{sa|Sirāgranthi}. The channel’s wall swells or forms knots: varicose veins, piles, a lump along a channel.' } },
        { title: { en: 'Flow out of its path' }, text: { en: '{sa|Vimārgagamana}. The contents leave their proper path: acid rising into the throat, a bruise, a sip of water going down the wrong way.' } },
      ],
    },
    {
      type: 'p',
      text: { en: 'The everyday examples are modern readings, and several of them, such as heavy bleeding, a lump or a big change in urine, need a doctor rather than home care. The four patterns are a way of seeing what has gone wrong, not a diagnosis.' },
    },
    { type: 'heading', text: { en: 'What disturbs the channels' } },
    {
      type: 'p',
      text: { en: 'In general, Charaka says, channels are disturbed by the same food and habits that disturb the doshas, and that run counter to the tissues. He also names causes for each channel. Eating too much, at the wrong time or food that does not suit you, with a weak digestive fire, disturbs the channel of food. Eating, drinking or sex while you need to pass urine, and holding back urine, disturb the channel of urine.' },
      cite: [{ text: 'charaka', sthana: 'vimana', chapter: 5 }],
    },
    {
      type: 'callout', tone: 'tip', title: { en: 'Keeping the channels open' }, tags: ['modern'],
      text: { en: 'Modern teachers suggest simple habits: sip warm water through the day, eat at regular times and only when hungry, move every day, breathe through your nose, and do not hold back the natural urges of Lesson 6.2.' },
    },
  ],
  interactives: [
    { id: 'channel-flow', prompt: { en: 'Pick a channel, then flood it, block it, knot it or divert it, and watch what happens to the flow. Each state comes with an everyday example.' } },
  ],
  forYou: {
    vata: { en: 'Vata’s dryness and movement tend towards blockage and flow in the wrong direction: constipation, wind rising, dry, tight airways. Warmth, oil and regular routines keep your channels supple.' },
    pitta: { en: 'Pitta’s heat tends towards too much flow and inflamed channels: loose stools, heavy periods, nosebleeds, acid reflux. Cool, not cold, food and drink, and less chilli and alcohol, keep your channels calm.' },
    kapha: { en: 'Kapha’s heaviness tends towards blockage and swelling: a blocked nose, sluggish bowels, puffiness. Daily movement, warm drinks and lighter food keep your channels clear.' },
    dual: {
      VP: { en: 'As a Vata-Pitta type, your channels can swing between dry and blocked and hot and flowing too fast. Regular, warm, moderately spiced meals steady both.' },
      PK: { en: 'As a Pitta-Kapha type, watch for inflamed channels in the heat and blocked ones in the damp. Fresh, light food and daily movement suit both.' },
      VK: { en: 'As a Vata-Kapha type, your channels lean towards blockage, from dryness or from heaviness. Warmth, movement and warm water help both.' },
    },
    tridoshic: { en: 'With all three doshas close, your channels are usually clear. Notice which kind of disturbance turns up when you are run down: that tells you which dosha is moving.' },
    unassessed: { en: 'Whatever your type, notice which channel complains first when you are tired or stressed: breath, food or bowels. That is your early-warning channel.' },
  },
  tryToday: {
    text: { en: 'Check one channel you can feel: your breath. Sit for two minutes and breathe through your nose. Is the flow easy, blocked, rushed or uneven? Then sip a cup of warm water slowly, and notice how your belly feels.' },
    minutes: 3,
    habit: { id: 'warm-water-morning', label: { en: 'A cup of warm water on waking' } },
  },
  takeaways: [
    { en: 'A srotas is a channel through which something flows: breath, water, food, a tissue’s nourishment or a waste.' },
    { en: 'Charaka names thirteen main channels: three that bring things in, seven for the tissues and three that take wastes out (Charaka Samhita, Vimana Sthana ch. 5).' },
    { en: 'Channels go wrong in four ways: too much flow, blockage, knots or swelling, and flow out of its path.' },
    { en: 'Overeating, eating at the wrong time and holding back urges are among the habits Charaka says disturb the channels.' },
  ],
  quiz: [
    {
      id: '6.3-q1', kind: 'single', examEligible: true,
      prompt: { en: 'What is a srotas?' },
      options: [
        { text: { en: 'A channel through which something flows, such as breath, food, a tissue’s nourishment or a waste' }, correct: true, why: { en: 'Right. Each thing that moves in the body has its own channels.' } },
        { text: { en: 'One of the seven tissues' }, correct: false, why: { en: 'The tissues are dhatus. Each tissue has its own channel, but a channel is not a tissue.' } },
        { text: { en: 'A waste product' }, correct: false, why: { en: 'Wastes are malas. They travel out through their own channels.' } },
        { text: { en: 'A point on the skin used in massage' }, correct: false, why: { en: 'That describes marma points, which come much later in the course.' } },
      ],
    },
    {
      id: '6.3-q2', kind: 'match', examEligible: true,
      prompt: { en: 'Match each disturbance to an everyday example.' },
      pairs: [
        { left: { en: 'Too much flow' }, right: { en: 'Diarrhoea' }, why: { en: 'More flows than should, and faster.' } },
        { left: { en: 'Blockage' }, right: { en: 'Constipation' }, why: { en: 'The flow slows or stops.' } },
        { left: { en: 'Knots and swelling' }, right: { en: 'Varicose veins' }, why: { en: 'The wall of the channel swells and forms knots.' } },
        { left: { en: 'Flow out of its path' }, right: { en: 'Acid rising into the throat' }, why: { en: 'The stomach’s contents leave their proper path and travel upward.' } },
      ],
    },
    {
      id: '6.3-q3', kind: 'single',
      prompt: { en: 'How does Charaka group his thirteen main channels?' },
      options: [
        { text: { en: 'Three that bring things in, seven for the tissues, three that take wastes out' }, correct: true, why: { en: 'Right: 3 + 7 + 3 = 13 (Charaka Samhita, Vimana Sthana ch. 5).' } },
        { text: { en: 'One for each dosha, plus ten for the senses' }, correct: false, why: { en: 'The channels are grouped by what they carry, not by dosha or sense.' } },
        { text: { en: 'Five for the elements and eight for the organs' }, correct: false, why: { en: 'The grouping is by what flows: what comes in, the tissues and the wastes.' } },
        { text: { en: 'Thirteen equal channels, with no grouping' }, correct: false, why: { en: 'They fall naturally into three groups: in, tissues and out.' } },
      ],
    },
    {
      id: '6.3-q4', kind: 'true-false',
      prompt: { en: 'Charaka says eating too much, at the wrong time, or food that does not suit you disturbs the channel of food.' },
      answer: true,
      whyTrue: { en: 'Right. He adds a weak digestive fire to the list (Charaka Samhita, Vimana Sthana ch. 5).' },
      whyFalse: { en: 'It is true. Overeating, eating at the wrong time and unsuitable food are the causes Charaka gives, along with a weak digestive fire.' },
    },
    {
      id: '6.3-q5', kind: 'multi',
      prompt: { en: 'Which of these are among the three channels that bring things into the body? Choose all that apply.' },
      options: [
        { text: { en: 'Breath' }, correct: true, why: { en: 'Yes. The channel of breath comes first in Charaka’s list.' } },
        { text: { en: 'Water' }, correct: true, why: { en: 'Yes. Water has its own channel.' } },
        { text: { en: 'Food' }, correct: true, why: { en: 'Yes. Food enters through its own channel.' } },
        { text: { en: 'Sweat' }, correct: false, why: { en: 'No. Sweat is one of the three channels that take wastes out.' } },
        { text: { en: 'Blood' }, correct: false, why: { en: 'No. Blood belongs to the seven tissue channels.' } },
      ],
    },
  ],
  introduces: ['srotas', 'srotodushti'],
};
