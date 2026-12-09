/**
 * Text and data for Module 16's interactives and diagrams: yoga, breath and meditation practised by dosha. Pose names in
 * English, with the Sanskrit in iast and deva fields; Warrior II three ways; the twelve positions of the Sun Salutation
 * with their breath and three paces; three fifteen-minute sequences; the breathing practices with their counts and
 * cautions; and five meditation styles with a modern suggestion for each dosha. Practising by dosha is modern teaching
 * (set out in Frawley and Kozak's Yoga for Your Type, 2001), and the text says so where it matters. Plain text throughout
 * (checked in app-text.test.ts); Sanskrit only in iast and deva fields.
 */
import type { Dosha, LText } from '../schema';
import type { PoseId } from '../../art/poses';

export type PoseName = { name: LText; iast?: string; deva?: string };

/** Every pose the module draws. The cow pose and walking have no established Sanskrit name. */
export const POSE_NAMES: Record<PoseId, PoseName> = {
  tadasana: { name: { en: 'Mountain Pose' }, iast: 'tāḍāsana', deva: 'ताडासन' },
  urdhvaHastasana: { name: { en: 'Upward Salute' }, iast: 'ūrdhva hastāsana', deva: 'ऊर्ध्व हस्तासन' },
  pranamasana: { name: { en: 'Prayer Pose' }, iast: 'praṇāmāsana', deva: 'प्रणामासन' },
  hastaUttanasana: { name: { en: 'Raised Arms Pose' }, iast: 'hasta uttānāsana', deva: 'हस्त उत्तानासन' },
  padahastasana: { name: { en: 'Hand to Foot Pose' }, iast: 'pādahastāsana', deva: 'पादहस्तासन' },
  utkatasana: { name: { en: 'Chair Pose' }, iast: 'utkaṭāsana', deva: 'उत्कटासन' },
  vrksasana: { name: { en: 'Tree Pose' }, iast: 'vṛkṣāsana', deva: 'वृक्षासन' },
  virabhadrasana2: { name: { en: 'Warrior II' }, iast: 'vīrabhadrāsana', deva: 'वीरभद्रासन' },
  trikonasana: { name: { en: 'Triangle Pose' }, iast: 'trikoṇāsana', deva: 'त्रिकोणासन' },
  walking: { name: { en: 'Walking' } },
  lungeFarBack: { name: { en: 'Equestrian Pose' }, iast: 'aśva sañcalanāsana', deva: 'अश्व सञ्चलनासन' },
  lungeNearBack: { name: { en: 'Equestrian Pose' }, iast: 'aśva sañcalanāsana', deva: 'अश्व सञ्चलनासन' },
  parvatasana: { name: { en: 'Inverted V' }, iast: 'parvatāsana', deva: 'पर्वतासन' },
  ashtangaNamaskara: { name: { en: 'Eight-Point Salute' }, iast: 'aṣṭāṅga namaskāra', deva: 'अष्टाङ्ग नमस्कार' },
  bhujangasana: { name: { en: 'Cobra' }, iast: 'bhujaṅgāsana', deva: 'भुजङ्गासन' },
  balasana: { name: { en: 'Child’s Pose' }, iast: 'bālāsana', deva: 'बालासन' },
  cat: { name: { en: 'Cat' }, iast: 'mārjāryāsana', deva: 'मार्जार्यासन' },
  cow: { name: { en: 'Cow' } },
  sukhasana: { name: { en: 'Easy Pose' }, iast: 'sukhāsana', deva: 'सुखासन' },
  baddhaKonasana: { name: { en: 'Bound Angle' }, iast: 'baddha koṇāsana', deva: 'बद्ध कोणासन' },
  paschimottanasana: { name: { en: 'Seated Forward Bend' }, iast: 'paścimottānāsana', deva: 'पश्चिमोत्तानासन' },
  navasana: { name: { en: 'Boat Pose' }, iast: 'nāvāsana', deva: 'नावासन' },
  salabhasana: { name: { en: 'Locust' }, iast: 'śalabhāsana', deva: 'शलभासन' },
  setuBandhasana: { name: { en: 'Bridge' }, iast: 'setu bandhāsana', deva: 'सेतु बन्धासन' },
  apanasana: { name: { en: 'Knees to Chest' }, iast: 'apānāsana', deva: 'अपानासन' },
  savasana: { name: { en: 'Corpse Pose' }, iast: 'śavāsana', deva: 'शवासन' },
};

/** Short movements done with the breath rather than held. */
export type FlowId = 'cat-cow' | 'arm-raise' | 'sun';
export const FLOW_NAMES: Record<FlowId, PoseName> = {
  'cat-cow': { name: { en: 'Cat and Cow' } },
  'arm-raise': { name: { en: 'Arm Raises' } },
  sun: { name: { en: 'Sun Salutation' }, iast: 'sūrya namaskāra', deva: 'सूर्य नमस्कार' },
};

export type Side = 'right' | 'left';
/** How a side is named: balances by the standing leg, the wide standing poses by the front foot. */
export const SIDE_TEXT: Record<'stand' | 'front', Record<Side, LText>> = {
  stand: { right: { en: 'standing on the right leg' }, left: { en: 'standing on the left leg' } },
  front: { right: { en: 'right foot forward' }, left: { en: 'left foot forward' } },
};

// ── 16.1 Yoga and Ayurveda, sister sciences ──────────────────────────
/** The dosha practice dial: one shared rule at the centre, a way of practising for each dosha around it. */
export const PRACTICE_DIAL: Record<Dosha, { aim: LText; pace: LText; lines: LText[] }> = {
  vata: {
    aim: { en: 'Slow and grounding' },
    pace: { en: 'slow' },
    lines: [{ en: 'Steady pace, warm room' }, { en: 'Feet and seat on the ground' }, { en: 'Long out-breath, long rest' }],
  },
  pitta: {
    aim: { en: 'Cool and easy' },
    pace: { en: 'moderate' },
    lines: [{ en: 'Three quarters of full effort' }, { en: 'Forward bends, no competing' }, { en: 'Soft face, cooling breath' }],
  },
  kapha: {
    aim: { en: 'Brisk and warming' },
    pace: { en: 'brisk' },
    lines: [{ en: 'Quicker pace, longer holds' }, { en: 'Standing poses, backbends' }, { en: 'Strong breath, short rest' }],
  },
};
export const PRACTICE_DIAL_TEXT = {
  centre: { en: 'For everyone' } as LText,
  rule: { en: 'Steady and comfortable' } as LText,
  pace: { en: 'Pace and effort' } as LText,
  note: { en: 'Practising by dosha is modern teaching; the Yoga Sutra asks only that a posture be steady and comfortable.' } as LText,
};

/** Warrior II three ways (16.1): the cues for each dosha. */
export const WARRIOR_WAYS: Record<Dosha, { aim: LText; stance: LText; breath: LText; hold: LText; focus: LText; watch: LText }> = {
  vata: {
    aim: { en: 'Grounding and steady' },
    stance: { en: 'A shorter stance, so you feel stable. Press the whole front foot and the outer edge of the back foot into the floor.' },
    breath: { en: 'Slow and even through the nose, the out-breath a little longer than the in-breath.' },
    hold: { en: 'Come into the pose slowly and stay still for 3 to 5 slow breaths on each side.' },
    focus: { en: 'Your weight sinking through the legs into the ground; a soft gaze over the front hand.' },
    watch: { en: 'Wobbling, or holding your breath. Shorten the stance, or rest the back heel against a wall.' },
  },
  pitta: {
    aim: { en: 'Cool and unhurried' },
    stance: { en: 'A middle stance. Bend the front knee only as far as is easy, never to your limit.' },
    breath: { en: 'Easy breathing through the nose; let the face, jaw and shoulders soften.' },
    hold: { en: 'About 5 breaths on each side, at about three quarters of your full effort.' },
    focus: { en: 'How the breath feels, not how the pose looks.' },
    watch: { en: 'Gripping, competing or getting hot. Ease off and relax your face.' },
  },
  kapha: {
    aim: { en: 'Energising and warming' },
    stance: { en: 'A long, wide stance, the front thigh lowering towards level with the floor if your knee is happy there.' },
    breath: { en: 'Full, steady breaths through the nose, with the chest wide.' },
    hold: { en: 'Stay longer, 8 to 10 breaths on each side, or move in and out of the pose with the breath.' },
    focus: { en: 'Reach strongly through both arms and lift the chest; keep the gaze bright.' },
    watch: { en: 'Sinking into the hips, or a heavy, slumped chest. Lift and lengthen.' },
  },
};
export const THREE_WAYS_TITLE: LText = { en: 'Same Pose, Three Ways' };
export const THREE_WAYS_TEXT = {
  choose: { en: 'Practise it the way of' } as LText,
  yours: { en: 'yours' } as LText,
  figure: { en: 'Warrior II the {{dosha}} way: {{aim}}.' } as LText,
  stance: { en: 'Stance' } as LText,
  breath: { en: 'Breath' } as LText,
  hold: { en: 'Pace and hold' } as LText,
  focus: { en: 'Focus' } as LText,
  watch: { en: 'Watch for' } as LText,
  compare: { en: 'Compare the three stances' } as LText,
  compareFigure: { en: 'Warrior II three ways: vata with a shorter stance, pitta in the middle, kapha with a long, deep stance.' } as LText,
  same: { en: 'The same for everyone: the front knee over the ankle, never beyond it; relaxed shoulders; breathing through the nose.' } as LText,
  note: { en: 'Practising by dosha is modern teaching, not classical. Any pose can be adjusted to suit the person doing it.' } as LText,
};

// ── 16.2 Surya Namaskar ──────────────────────────────────────────────
export type SuryaBreath = 'in' | 'out' | 'pause';
/** The lunges change sides each half-round: `lungeLead` has the leading leg back, `lungeOther` the other leg. */
export type SuryaPose = PoseId | 'lungeLead' | 'lungeOther';
/** The twelve positions of one half-round. `{{lead}}` is the leg that leads: right in the first half-round, left in the second. */
export const SURYA_STEPS: { pose: SuryaPose; breath: SuryaBreath; cue: LText }[] = [
  { pose: 'pranamasana', breath: 'out', cue: { en: 'Stand tall with the feet together and the palms together in front of the chest. Breathe out.' } },
  { pose: 'hastaUttanasana', breath: 'in', cue: { en: 'Breathe in as you raise the arms overhead and arch back a little.' } },
  { pose: 'padahastasana', breath: 'out', cue: { en: 'Breathe out as you fold forward from the hips, hands beside the feet. Bend the knees as much as you need.' } },
  { pose: 'lungeLead', breath: 'in', cue: { en: 'Breathe in as you step the {{lead}} foot back, lower that knee to the floor and look forward.' } },
  { pose: 'parvatasana', breath: 'out', cue: { en: 'Breathe out as you step the other foot back and lift the hips into an inverted V.' } },
  { pose: 'ashtangaNamaskara', breath: 'pause', cue: { en: 'With the breath out, lower the knees, chest and chin to the floor, hips raised, so that eight points touch. Or simply keep breathing.' } },
  { pose: 'bhujangasana', breath: 'in', cue: { en: 'Breathe in as you slide forward and lift the chest into the Cobra, elbows bent, hips down.' } },
  { pose: 'parvatasana', breath: 'out', cue: { en: 'Breathe out as you push back into the inverted V.' } },
  { pose: 'lungeOther', breath: 'in', cue: { en: 'Breathe in as you step the {{lead}} foot forward between the hands, the other knee down.' } },
  { pose: 'padahastasana', breath: 'out', cue: { en: 'Breathe out as you bring the back foot forward and fold.' } },
  { pose: 'hastaUttanasana', breath: 'in', cue: { en: 'Breathe in as you come up with a long back and raise the arms.' } },
  { pose: 'pranamasana', breath: 'out', cue: { en: 'Breathe out as you bring the palms back to the chest, and rest for a breath.' } },
];

export type SuryaPaceId = 'slow' | 'moderate' | 'brisk';
export const SURYA_PACE_ORDER: SuryaPaceId[] = ['slow', 'moderate', 'brisk'];
/** Seconds for each position. */
export const SURYA_PACES: Record<SuryaPaceId, { seconds: number; dosha: Dosha; label: LText; text: LText }> = {
  slow: { seconds: 6, dosha: 'vata', label: { en: 'Slow' }, text: { en: 'For vata: one long, smooth breath for each position, about six seconds.' } },
  moderate: { seconds: 4, dosha: 'pitta', label: { en: 'Moderate' }, text: { en: 'For pitta: an easy rhythm, about four seconds a position, without pushing.' } },
  brisk: { seconds: 2.5, dosha: 'kapha', label: { en: 'Brisk' }, text: { en: 'For kapha: a quicker rhythm, about two and a half seconds a position, to warm up. Slow down if you get out of breath.' } },
};

export const SURYA_TITLE: LText = { en: 'Animated Surya Namaskar' };
export const SURYA_TEXT = {
  pace: { en: 'Pace' } as LText,
  mode: { en: 'Mode' } as LText,
  play: { en: 'Play' } as LText,
  step: { en: 'Step by step' } as LText,
  start: { en: 'Start' } as LText,
  pause: { en: 'Pause' } as LText,
  resume: { en: 'Resume' } as LText,
  prev: { en: 'Previous position' } as LText,
  next: { en: 'Next position' } as LText,
  restart: { en: 'Start again' } as LText,
  position: { en: 'Position {{n}} of 12' } as LText,
  half: { en: 'Half-round {{n}} of 2: the {{lead}} leg leads' } as LText,
  right: { en: 'right' } as LText,
  left: { en: 'left' } as LText,
  breath: { in: { en: 'Breathe in' }, out: { en: 'Breathe out' }, pause: { en: 'Pause, breath out' } } as Record<SuryaBreath, LText>,
  figure: { en: 'Position {{n}}: {{name}}.' } as LText,
  ready: { en: 'Choose a pace and press Start, or go through the positions step by step.' } as LText,
  done: { en: 'One full round: each leg has led once. Stand for a few breaths before you go on.' } as LText,
  care: { en: 'Skip or soften any position that hurts. With a back injury, high blood pressure, glaucoma or a heart condition, ask a doctor first; in pregnancy, practise only with a qualified teacher.' } as LText,
  note: { en: 'A widely taught twelve-position form, with the breathing rule most teachers give: in as you open or lift, out as you fold.' } as LText,
};

/** The twelve-position cycle diagram (16.2). */
export const SURYA_CYCLE = {
  centre: { en: 'One half-round' } as LText,
  again: { en: 'then again, the other leg leading' } as LText,
  breath: { in: { en: 'in' }, out: { en: 'out' }, pause: { en: 'pause' } } as Record<SuryaBreath, LText>,
  note: { en: 'Breathe in as you open or lift; breathe out as you fold.' } as LText,
};

// ── 16.3 Sequences for each dosha ────────────────────────────────────
export type SequenceStep = {
  pose: PoseId | FlowId;
  seconds: number;
  side?: Side;
  /** Sun Salutation half-rounds, and the seconds for each position. */
  rounds?: number;
  pace?: number;
  cue: LText;
  mod: LText;
};
export type Sequence = { aim: LText; title: LText; breath: number; steps: SequenceStep[] };

const TREE_MOD: LText = { en: 'Rest the heel on the ankle with the toes on the floor, and keep a hand on a wall. Never press the foot into the side of the knee.' };
const WARRIOR_MOD: LText = { en: 'Shorten the stance and bend the front knee less; rest the hands on the hips if the arms tire.' };
const TRIANGLE_MOD: LText = { en: 'Rest the lower hand on the shin or a block, not on the knee, and keep the top hand on the hip if the neck or shoulder complains.' };
const BOUND_MOD: LText = { en: 'Sit on a cushion and rest each knee on a folded blanket or block.' };
const BRIDGE_MOD: LText = { en: 'Lift only a little, and keep the head still. Skip it if your neck hurts.' };
const REST_MOD: LText = { en: 'Put a cushion under the knees, or lie on your side if lying flat is uncomfortable.' };
const FOLD_MOD: LText = { en: 'Sit on a folded blanket, keep the knees bent and hold the shins rather than reaching for the toes.' };
const COBRA_MOD: LText = { en: 'Keep it low, with the elbows bent and the weight on the hips. Skip it with a back injury.' };
const SUN_MOD: LText = { en: 'Lower the knee in each lunge and bend the knees in the folds. Lesson 16.2 lists who should leave it out.' };

/** Three sequences of about fifteen minutes (900 seconds each). `breath` is the seconds for one easy breath at that pace. */
export const SEQUENCES: Record<Dosha, Sequence> = {
  vata: {
    title: { en: 'Grounding' },
    aim: { en: 'Slow, steady and warm, close to the ground, with a long rest at the end.' },
    breath: 10,
    steps: [
      { pose: 'sukhasana', seconds: 60, cue: { en: 'Sit tall on a folded blanket. Let the breath slow down, the out-breath a little longer than the in-breath.' }, mod: { en: 'Sit on a chair with the feet flat if sitting on the floor is uncomfortable.' } },
      { pose: 'cat-cow', seconds: 90, cue: { en: 'On hands and knees, move slowly with the breath: lift the chest and tailbone as you breathe in, round the back as you breathe out.' }, mod: { en: 'Pad the knees with a folded blanket, or do it sitting, hands on the knees.' } },
      { pose: 'balasana', seconds: 60, cue: { en: 'Sit back towards the heels, forehead down, arms resting by your sides. Feel the breath widen your back.' }, mod: { en: 'Widen the knees, or rest the forehead on a cushion. Skip it if your knees hurt.' } },
      { pose: 'tadasana', seconds: 30, cue: { en: 'Stand with your weight even on both feet. Feel the ground under you.' }, mod: { en: 'Stand with the feet hip-width apart for more balance.' } },
      { pose: 'vrksasana', side: 'right', seconds: 45, cue: { en: 'Stand on the right leg and rest the left foot on the inside of the calf or thigh. Gaze at one still point.' }, mod: TREE_MOD },
      { pose: 'vrksasana', side: 'left', seconds: 45, cue: { en: 'Now stand on the left leg. Breathe slowly; a wobble is fine.' }, mod: TREE_MOD },
      { pose: 'virabhadrasana2', side: 'right', seconds: 60, cue: { en: 'Step the feet apart, right foot forward, and bend the right knee over the ankle. Keep the stance short and sink your weight into the legs.' }, mod: WARRIOR_MOD },
      { pose: 'virabhadrasana2', side: 'left', seconds: 60, cue: { en: 'Now the left foot forward. Slow breaths; feel both feet.' }, mod: WARRIOR_MOD },
      { pose: 'paschimottanasana', seconds: 90, cue: { en: 'Sit with the legs forward and the knees bent. Lengthen up as you breathe in; fold a little as you breathe out.' }, mod: FOLD_MOD },
      { pose: 'baddhaKonasana', seconds: 60, cue: { en: 'Bring the soles of the feet together and let the knees drop slowly. Sit tall.' }, mod: BOUND_MOD },
      { pose: 'setuBandhasana', seconds: 60, cue: { en: 'Lie on your back, knees bent. Breathe in to lift the hips slowly, out to lower them, five or six times.' }, mod: BRIDGE_MOD },
      { pose: 'apanasana', seconds: 60, cue: { en: 'Hug the knees to the chest and rock gently from side to side.' }, mod: { en: 'Hold behind the thighs instead of the shins.' } },
      { pose: 'savasana', seconds: 180, cue: { en: 'Lie down, warmly covered, and let the body be heavy. Let the breath be natural.' }, mod: REST_MOD },
    ],
  },
  pitta: {
    title: { en: 'Cooling' },
    aim: { en: 'Easy and unhurried, at about three quarters of your effort, with forward bends and a cool rest.' },
    breath: 8,
    steps: [
      { pose: 'sukhasana', seconds: 60, cue: { en: 'Sit comfortably. Breathe in over a curled tongue or through the teeth and out through the nose, the cooling breath of Lesson 16.4; or simply breathe slowly.' }, mod: { en: 'Sit on a chair if you prefer.' } },
      { pose: 'cat-cow', seconds: 60, cue: { en: 'Move easily with the breath, without pushing to the end of the movement. Keep the face soft.' }, mod: { en: 'Pad the knees with a folded blanket, or do it sitting, hands on the knees.' } },
      { pose: 'balasana', seconds: 60, cue: { en: 'Rest, with the arms by your sides. Let the shoulders melt towards the floor.' }, mod: { en: 'Widen the knees, or rest the forehead on a cushion.' } },
      { pose: 'sun', seconds: 96, rounds: 2, pace: 4, cue: { en: 'Two half-rounds at a moderate pace, about three quarters of your full effort; each leg leads once.' }, mod: SUN_MOD },
      { pose: 'tadasana', seconds: 24, cue: { en: 'Stand still and let the breath settle.' }, mod: { en: 'Stand with the feet hip-width apart.' } },
      { pose: 'trikonasana', side: 'right', seconds: 45, cue: { en: 'Feet wide, right foot turned out. Reach along over the right leg, then tip down, the left arm rising. Lengthen rather than reach down.' }, mod: TRIANGLE_MOD },
      { pose: 'trikonasana', side: 'left', seconds: 45, cue: { en: 'Now over the left leg. Keep the breath cool and even.' }, mod: TRIANGLE_MOD },
      { pose: 'vrksasana', side: 'right', seconds: 45, cue: { en: 'Balance on the right leg, lightly. If you wobble, smile and start again.' }, mod: TREE_MOD },
      { pose: 'vrksasana', side: 'left', seconds: 45, cue: { en: 'Now on the left leg. No need to get it right.' }, mod: TREE_MOD },
      { pose: 'paschimottanasana', seconds: 120, cue: { en: 'A long, cooling forward bend. Forget reaching the toes; let each out-breath soften you.' }, mod: FOLD_MOD },
      { pose: 'bhujangasana', seconds: 60, cue: { en: 'On your belly, hands under the shoulders. Lift the chest a little as you breathe in, lower it as you breathe out, three to five times.' }, mod: COBRA_MOD },
      { pose: 'baddhaKonasana', seconds: 60, cue: { en: 'Soles together, knees soft. Relax the belly and the jaw.' }, mod: BOUND_MOD },
      { pose: 'savasana', seconds: 180, cue: { en: 'Rest somewhere cool. Let each out-breath be long and easy.' }, mod: REST_MOD },
    ],
  },
  kapha: {
    title: { en: 'Energising' },
    aim: { en: 'Brisk and warming: sun salutations, strong standing poses and longer holds, with a shorter rest.' },
    breath: 6,
    steps: [
      { pose: 'arm-raise', seconds: 60, cue: { en: 'Stand tall. Raise the arms overhead as you breathe in and lower them as you breathe out, briskly, to warm up.' }, mod: { en: 'Raise the arms only to shoulder height if the shoulders are stiff.' } },
      { pose: 'sun', seconds: 180, rounds: 6, pace: 2.5, cue: { en: 'Six half-rounds at a brisk pace, the leading leg changing each time.' }, mod: SUN_MOD },
      { pose: 'utkatasana', seconds: 60, cue: { en: 'Feet together, sit back as if into a chair, arms up. Hold for five breaths, stand for one, and repeat.' }, mod: { en: 'Sit back only a little, with the hands on the hips.' } },
      { pose: 'virabhadrasana2', side: 'right', seconds: 60, cue: { en: 'A long, deep stance, right foot forward. Reach strongly through both arms.' }, mod: WARRIOR_MOD },
      { pose: 'virabhadrasana2', side: 'left', seconds: 60, cue: { en: 'Now the left foot forward. Keep the chest lifted.' }, mod: WARRIOR_MOD },
      { pose: 'trikonasana', side: 'right', seconds: 45, cue: { en: 'Feet wide, right foot turned out. Open the chest wide and stretch the top arm to the ceiling.' }, mod: TRIANGLE_MOD },
      { pose: 'trikonasana', side: 'left', seconds: 45, cue: { en: 'Now over the left leg, chest open.' }, mod: TRIANGLE_MOD },
      { pose: 'salabhasana', seconds: 60, cue: { en: 'On your belly, arms by your sides. Lift the chest and legs for three to five breaths, rest, and repeat.' }, mod: { en: 'Lift one leg at a time, with the chest down.' } },
      { pose: 'bhujangasana', seconds: 60, cue: { en: 'Lift the chest strongly as you breathe in and lower it as you breathe out, five times.' }, mod: COBRA_MOD },
      { pose: 'navasana', seconds: 60, cue: { en: 'Sit, lean back on the sitting bones and lift the feet, knees bent. Hold for five breaths, rest, and repeat.' }, mod: { en: 'Keep the toes on the floor and hold the backs of the thighs.' } },
      { pose: 'setuBandhasana', seconds: 60, cue: { en: 'Lift the hips high and hold for five breaths; lower, and repeat.' }, mod: BRIDGE_MOD },
      { pose: 'savasana', seconds: 150, cue: { en: 'Rest. Then roll onto one side and come up to sitting.' }, mod: REST_MOD },
    ],
  },
};

export const PLAYER_TITLE: LText = { en: 'Pose Sequence Player' };
export const PLAYER_TEXT = {
  sequence: { en: 'Sequence' } as LText,
  yours: { en: 'yours first' } as LText,
  step: { en: 'Pose {{n}} of {{total}}' } as LText,
  breaths: { en: 'About {{n}} breaths' } as LText,
  rounds: { en: '{{n}} half-rounds, position {{p}} of 12' } as LText,
  left: { en: '{{time}} left in this pose' } as LText,
  total: { en: '{{time}} in all' } as LText,
  start: { en: 'Start' } as LText,
  pause: { en: 'Pause' } as LText,
  resume: { en: 'Resume' } as LText,
  back: { en: 'Previous pose' } as LText,
  next: { en: 'Next pose' } as LText,
  restart: { en: 'Start again' } as LText,
  easier: { en: 'Easier:' } as LText,
  ready: { en: 'Read the cautions below, then press Start. You can pause or skip a pose at any time.' } as LText,
  done: { en: 'Done. Lie or sit quietly for a moment before you get up.' } as LText,
  figure: { en: 'Now: {{name}}.' } as LText,
  care: { en: 'Stop any pose that hurts and come out of it slowly. If you are pregnant, recovering from an injury or surgery, or have a heart, blood pressure, eye or back condition, ask your doctor or a qualified teacher first.' } as LText,
  note: { en: 'Modern sequences built on the dosha principles of Lesson 16.1; the breath counts assume about {{s}} seconds a breath.' } as LText,
};

/** The sequence strips diagram (16.3). */
export const SEQUENCE_STRIPS = {
  minutes: { en: '{{n}} min' } as LText,
  sides: { en: 'both sides' } as LText,
  rounds: { en: '×{{n}}' } as LText,
  note: { en: 'Each strip is about fifteen minutes. A pose done on both sides is drawn once.' } as LText,
};

// ── 16.4 Pranayama ───────────────────────────────────────────────────
export type BreathId = 'even' | 'slow' | 'nadi' | 'bhramari' | 'sheetali' | 'ujjayi' | 'kapalabhati';
export const BREATH_ORDER: BreathId[] = ['even', 'slow', 'nadi', 'bhramari', 'sheetali', 'ujjayi', 'kapalabhati'];
/** Seconds breathing in, holding, and breathing out; or, for the strokes of skull-shining breath, a count, a beat and a rest. */
export type BreathPattern =
  | { kind: 'paced'; in: number; hold: number; out: number }
  | { kind: 'strokes'; count: number; every: number; rest: number; rounds: number };
export type BreathPractice = {
  name: LText; iast?: string; deva?: string; what: LText; how: LText[]; pattern: BreathPattern;
  /** Names for the in- and out-breath where the practice changes them. */
  inLabel?: LText; outLabel?: LText;
  /** Alternate nostrils, starting in through the left. */
  nostrils?: boolean;
  suits: Dosha[]; care?: LText; gated?: boolean;
};

export const BREATHS: Record<BreathId, BreathPractice> = {
  even: {
    name: { en: 'Even breathing' },
    what: { en: 'Equal counts in and out: a simple start for anyone.' },
    how: [{ en: 'Sit upright and breathe through the nose.' }, { en: 'Breathe in for 4 and out for 4, smoothly and without straining.' }],
    pattern: { kind: 'paced', in: 4, hold: 0, out: 4 },
    suits: ['vata', 'pitta', 'kapha'],
  },
  slow: {
    name: { en: 'Slow breathing' },
    what: { en: 'A longer out-breath, about six breaths a minute: settling, for vata, and for anyone winding down.' },
    how: [{ en: 'Sit or lie comfortably and breathe through the nose.' }, { en: 'Breathe in for 4 and out for 6, letting the belly move.' }],
    pattern: { kind: 'paced', in: 4, hold: 0, out: 6 },
    suits: ['vata', 'pitta'],
  },
  nadi: {
    name: { en: 'Alternate-nostril breathing' }, iast: 'nāḍī śodhana', deva: 'नाडी शोधन',
    what: { en: 'Breathing through one nostril at a time, in turn: balancing, for everyone.' },
    how: [
      { en: 'Rest the right thumb beside the right nostril and the ring finger beside the left.' },
      { en: 'Close the right nostril and breathe in through the left.' },
      { en: 'Close the left, open the right and breathe out; then breathe in through the right.' },
      { en: 'Close the right, open the left and breathe out. That is one round.' },
    ],
    pattern: { kind: 'paced', in: 4, hold: 0, out: 4 },
    nostrils: true,
    suits: ['vata', 'pitta', 'kapha'],
    care: { en: 'Keep it gentle, with no holding of the breath, unless a teacher shows you how.' },
  },
  bhramari: {
    name: { en: 'Humming bee breath' }, iast: 'bhrāmarī', deva: 'भ्रामरी',
    what: { en: 'A long out-breath with a steady hum: calming, for vata and pitta.' },
    how: [
      { en: 'Sit upright with the lips closed and the jaw relaxed.' },
      { en: 'Breathe in through the nose.' },
      { en: 'Breathe out slowly while making a soft, steady hum, like a bee.' },
      { en: 'If you like, close the ears gently with the thumbs.' },
    ],
    pattern: { kind: 'paced', in: 4, hold: 0, out: 8 },
    outLabel: { en: 'Hum' },
    suits: ['vata', 'pitta'],
  },
  sheetali: {
    name: { en: 'Cooling breath' }, iast: 'śītalī', deva: 'शीतली',
    what: { en: 'Breathing in over a curled tongue, or through the teeth if you cannot curl it: cooling, for pitta.' },
    how: [
      { en: 'Curl the sides of the tongue into a tube and let it stick out a little.' },
      { en: 'Breathe in slowly through the tube and feel the cool air.' },
      { en: 'Close the mouth and breathe out through the nose.' },
      { en: 'If the tongue will not curl, breathe in through closed teeth with the lips apart: the hissing breath, sitkari.' },
    ],
    pattern: { kind: 'paced', in: 4, hold: 0, out: 6 },
    inLabel: { en: 'In through the mouth' },
    outLabel: { en: 'Out through the nose' },
    suits: ['pitta'],
    care: { en: 'Leave it out in cold weather, with a cold or cough, and, for the hissing breath, with sensitive teeth.' },
  },
  ujjayi: {
    name: { en: 'Ocean breath' }, iast: 'ujjāyī', deva: 'उज्जायी',
    what: { en: 'Slow breathing with a soft sound in the throat, like distant waves: steadying, for vata and kapha.' },
    how: [
      { en: 'Breathe through the nose with the mouth closed.' },
      { en: 'Narrow the back of the throat slightly, as if whispering, so the breath makes a soft sound.' },
      { en: 'Keep it gentle: you should hear the sound, but someone across the room should not.' },
    ],
    pattern: { kind: 'paced', in: 5, hold: 0, out: 5 },
    suits: ['vata', 'kapha'],
  },
  kapalabhati: {
    name: { en: 'Skull-shining breath' }, iast: 'kapālabhāti', deva: 'कपालभाति',
    what: { en: 'Short, sharp breaths out from the belly, each followed by a passive breath in: energising, for kapha. The Hatha Yoga Pradipika lists it among the cleansing practices.' },
    how: [
      { en: 'Sit upright with the hands on the knees.' },
      { en: 'Breathe out sharply through the nose by pulling the belly in quickly.' },
      { en: 'Let the belly go; the breath in happens by itself.' },
      { en: 'Start with 20 breaths out at about one a second, then breathe normally for half a minute. Two or three rounds at most.' },
    ],
    pattern: { kind: 'strokes', count: 20, every: 1, rest: 30, rounds: 3 },
    suits: ['kapha'],
    gated: true,
    care: { en: 'Not in pregnancy or soon after giving birth, nor with high blood pressure, heart disease, epilepsy, vertigo, a hernia, a stomach ulcer or recent surgery on the belly or chest. Stop if you feel dizzy or light-headed.' },
  },
};

/** The practices suggested first for each dosha (modern teaching). */
export const BREATH_BY_DOSHA: Record<Dosha, BreathId[]> = {
  vata: ['slow', 'nadi', 'bhramari', 'ujjayi'],
  pitta: ['sheetali', 'nadi', 'bhramari', 'slow'],
  kapha: ['ujjayi', 'kapalabhati', 'nadi', 'even'],
};

/** Things to tick before skull-shining breath: any of them means not today. */
export const KAPALABHATI_CHECKS: LText[] = [
  { en: 'I am pregnant, or had a baby in the past few months' },
  { en: 'I have high blood pressure or a heart condition' },
  { en: 'I have epilepsy or vertigo, or have had a stroke' },
  { en: 'I have a hernia or a stomach ulcer, or had surgery on my belly or chest in the past few months' },
  { en: 'I have eaten in the past two hours' },
  { en: 'I feel dizzy, anxious or unwell today' },
];

export const PACER_TITLE: LText = { en: 'Breath Pacer' };
/** Session lengths, in minutes. */
export const PACER_LENGTHS = [2, 3, 5, 10];
export const PACER_TEXT = {
  practice: { en: 'Practice' } as LText,
  suggested: { en: 'Suggested for {{dosha}}' } as LText,
  length: { en: 'Length' } as LText,
  minutes: { en: '{{n}} min' } as LText,
  phase: { in: { en: 'Breathe in' }, hold: { en: 'Hold' }, out: { en: 'Breathe out' }, rest: { en: 'Breathe normally' }, stroke: { en: 'Out' } } as Record<'in' | 'hold' | 'out' | 'rest' | 'stroke', LText>,
  nostril: { left: { en: 'left nostril' }, right: { en: 'right nostril' } } as Record<Side, LText>,
  through: { en: '{{phase}} through the {{nostril}}' } as LText,
  counts: { en: 'In {{in}}, hold {{hold}}, out {{out}} seconds' } as LText,
  strokes: { en: '{{n}} quick breaths out, then {{rest}} seconds of normal breathing' } as LText,
  stroke: { en: 'Breath out {{n}} of {{total}}' } as LText,
  round: { en: 'Round {{n}} of {{total}}' } as LText,
  start: { en: 'Start' } as LText,
  pause: { en: 'Pause' } as LText,
  resume: { en: 'Resume' } as LText,
  stop: { en: 'Stop' } as LText,
  left: { en: '{{time}} left' } as LText,
  ready: { en: 'Choose a practice and a length, sit upright, and press Start. Follow the circle: it grows as you breathe in and shrinks as you breathe out.' } as LText,
  done: { en: 'Done. Breathe normally for a moment and notice how you feel.' } as LText,
  custom: { en: 'Set your own counts' } as LText,
  inCount: { en: 'In' } as LText,
  holdCount: { en: 'Hold' } as LText,
  outCount: { en: 'Out' } as LText,
  seconds: { en: '{{n}} s' } as LText,
  holdNote: { en: 'Keep the hold at 0 if you are pregnant or have high blood pressure or a heart or lung condition, and whenever holding feels uncomfortable.' } as LText,
  gateTitle: { en: 'Before you try skull-shining breath' } as LText,
  gateText: { en: 'This is a forceful practice. Tick anything that applies to you today.' } as LText,
  none: { en: 'None of these applies to me' } as LText,
  proceed: { en: 'Continue' } as LText,
  again: { en: 'Answer again' } as LText,
  blocked: { en: 'Skull-shining breath is not for you today. Try slow breathing or the humming bee breath instead, and if you would like to learn it, ask a doctor or a qualified teacher first.' } as LText,
  care: { en: 'Breathe through the nose and never strain. If you feel dizzy, light-headed, tingly or anxious, stop and breathe normally.' } as LText,
  nostrilFigure: { en: 'Nose: {{state}}' } as LText,
  open: { en: '{{side}} open' } as LText,
};

/** The breath ratios diagram (16.4). */
export const BREATH_RATIOS = {
  in: { en: 'in' } as LText,
  hold: { en: 'hold' } as LText,
  out: { en: 'out' } as LText,
  hum: { en: 'hum' } as LText,
  rest: { en: 'rest' } as LText,
  seconds: { en: 'seconds' } as LText,
  strokes: { en: '20 quick breaths out, then rest' } as LText,
  note: { en: 'Starting counts. Lengthen them slowly over weeks, never by straining.' } as LText,
};

// ── 16.5 Meditation ──────────────────────────────────────────────────
export type MeditationStyleId = 'soham' | 'mantra' | 'trataka' | 'body-scan' | 'walking';
export const STYLE_ORDER: MeditationStyleId[] = ['soham', 'mantra', 'trataka', 'body-scan', 'walking'];
/** A modern suggestion, not a rule: a good fit, fine, or fine with care. */
export type Fit = 'good' | 'fine' | 'care';
export type MeditationStyle = {
  name: LText; iast?: string; deva?: string; from: LText; how: LText; prompts: LText[];
  posture: 'seated' | 'gazing' | 'lying' | 'walking';
  fit: Record<Dosha, Fit>; why: Record<Dosha, LText>; care?: LText;
};

export const MEDITATION_STYLES: Record<MeditationStyleId, MeditationStyle> = {
  soham: {
    name: { en: 'So’ham breath awareness' }, iast: 'so’ham', deva: 'सोऽहम्',
    from: { en: 'From the yoga tradition: so’ham means I am that, and its two syllables are matched to the breath.' },
    how: { en: 'Breathe naturally. As you breathe in, think so; as you breathe out, think ham. When the mind wanders, start again with the next breath.' },
    prompts: [
      { en: 'Breathing in, so. Breathing out, ham.' },
      { en: 'Let the breath set its own pace; simply listen to it.' },
      { en: 'If you are lost in thought, notice it kindly and begin again with the next breath.' },
      { en: 'Feel the cool air coming in and the warmer air going out.' },
    ],
    posture: 'seated',
    fit: { vata: 'good', pitta: 'good', kapha: 'fine' },
    why: {
      vata: { en: 'One simple anchor for a busy mind.' },
      pitta: { en: 'Watching rather than doing: there is nothing to achieve.' },
      kapha: { en: 'Fine; sit upright, with the eyes a little open if you feel drowsy.' },
    },
  },
  mantra: {
    name: { en: 'Mantra' }, iast: 'mantra', deva: 'मन्त्र',
    from: { en: 'Repeating a sacred sound or word, aloud, in a whisper or silently: an old practice in many traditions.' },
    how: { en: 'Choose a sound or word, such as OM or a word that feels calm to you. Repeat it slowly, aloud, softly or in your mind, and return to it whenever you drift.' },
    prompts: [
      { en: 'Repeat your sound slowly, in time with the breath.' },
      { en: 'If your mind wanders, return gently to the sound.' },
      { en: 'Let the sound grow softer, until you are saying it only in your mind.' },
      { en: 'Rest in the quiet after the sound.' },
    ],
    posture: 'seated',
    fit: { vata: 'fine', pitta: 'fine', kapha: 'good' },
    why: {
      vata: { en: 'Fine; a soft, steady sound can settle a scattered mind.' },
      pitta: { en: 'Fine; choose a soothing word, and resist counting or competing.' },
      kapha: { en: 'Saying it aloud keeps the mind awake and bright.' },
    },
  },
  trataka: {
    name: { en: 'Candle gazing' }, iast: 'trāṭaka', deva: 'त्राटक',
    from: { en: 'One of the cleansing practices of the Hatha Yoga Pradipika: gazing steadily at one small point.' },
    how: { en: 'Set a candle at arm’s length, level with your eyes. Gaze softly at the flame, blinking whenever you need to, for about a minute; then close your eyes and watch the after-image fade. Repeat a few times.' },
    prompts: [
      { en: 'Gaze softly at the flame. Blink whenever you need to.' },
      { en: 'Close your eyes and watch the after-image. Open them when it fades.' },
      { en: 'Keep the face and the eyes relaxed: a soft gaze, not a stare.' },
      { en: 'At the end, cup your palms over your closed eyes for a few breaths.' },
    ],
    posture: 'gazing',
    fit: { vata: 'fine', pitta: 'care', kapha: 'good' },
    why: {
      vata: { en: 'Fine in short spells; one steady point gathers a scattered mind.' },
      pitta: { en: 'Take care: a fixed gaze at a flame can feel intense. Gaze softly at a flower or a dark dot instead.' },
      kapha: { en: 'The steady gaze keeps you alert and clear.' },
    },
    care: { en: 'Ask a doctor first if you have epilepsy, glaucoma or another eye condition, or have had eye surgery. Keep the candle steady and clear of anything that can burn, and never leave it alone.' },
  },
  'body-scan': {
    name: { en: 'Body scan' },
    from: { en: 'A modern practice from mindfulness courses, close to the rotation of awareness in some schools’ yoga nidra.' },
    how: { en: 'Move your attention slowly through the body, from the toes to the head, noticing each part without trying to change it.' },
    prompts: [
      { en: 'Notice your feet and toes: warmth, coolness, contact.' },
      { en: 'Move up through the legs, the hips and the belly.' },
      { en: 'Notice the chest and back moving with the breath; then the hands, arms and shoulders.' },
      { en: 'Notice the neck, the face and the top of the head; then the whole body at once.' },
    ],
    posture: 'lying',
    fit: { vata: 'good', pitta: 'good', kapha: 'care' },
    why: {
      vata: { en: 'Feeling the body is grounding for an airy mind.' },
      pitta: { en: 'Softening each part in turn lets held tension go.' },
      kapha: { en: 'Take care: lying down invites sleep. Do it sitting up, with the eyes a little open.' },
    },
  },
  walking: {
    name: { en: 'Walking meditation' },
    from: { en: 'An old Buddhist practice: walking slowly, with attention on each step.' },
    how: { en: 'Walk slowly along a short path of ten to twenty steps, then turn. Feel each foot lift, move and touch the ground. When the mind wanders, come back to the feet.' },
    prompts: [
      { en: 'Feel the heel, then the sole, then the toes meet the ground.' },
      { en: 'Lift, move, place: let each step be slow and whole.' },
      { en: 'At the end of the path, stop, stand, and turn slowly.' },
      { en: 'If your mind wanders, pause, feel both feet, and walk on.' },
    ],
    posture: 'walking',
    fit: { vata: 'good', pitta: 'fine', kapha: 'good' },
    why: {
      vata: { en: 'Moving gives restlessness somewhere to go, and the feet ground it.' },
      pitta: { en: 'Fine, best outdoors in the shade or the cool of the evening, at an easy pace.' },
      kapha: { en: 'Movement keeps you awake; walk a little faster if you feel heavy.' },
    },
  },
};

export const FIT_TEXT: Record<Fit, LText> = {
  good: { en: 'Good fit' },
  fine: { en: 'Fine' },
  care: { en: 'Take care' },
};

/** The meditation styles diagram (16.5). */
export const STYLES_DIAGRAM = {
  note: { en: 'Modern suggestions, not classical rules: any style can suit anyone.' } as LText,
};

export const TIMER_TITLE: LText = { en: 'Meditation Timer' };
/** Lengths to choose from, in minutes. */
export const TIMER_LENGTHS = [5, 10, 15, 20];
/** Minutes between interval bells; 0 for none. */
export const TIMER_BELLS = [0, 1, 2, 5];
/** The habit a finished sitting ticks, for the streak. */
export const MEDITATION_HABIT = { id: 'meditation', label: { en: 'Meditate' } as LText };
export const TIMER_TEXT = {
  style: { en: 'Style' } as LText,
  length: { en: 'Length' } as LText,
  minutes: { en: '{{n}} min' } as LText,
  bells: { en: 'Interval bell' } as LText,
  off: { en: 'Off' } as LText,
  every: { en: 'Every {{n}} min' } as LText,
  sound: { en: 'Play the bells aloud' } as LText,
  suggested: { en: 'suggested for {{dosha}}' } as LText,
  start: { en: 'Start' } as LText,
  pause: { en: 'Pause' } as LText,
  resume: { en: 'Resume' } as LText,
  end: { en: 'End early' } as LText,
  again: { en: 'Sit again' } as LText,
  left: { en: '{{time}} left' } as LText,
  bell: { en: 'Bell' } as LText,
  ready: { en: 'Choose a style and a length, settle, and press Start. A bell marks the start and the end.' } as LText,
  done: { en: 'Done. Sit for a moment before you get up.' } as LText,
  ended: { en: 'Ended early. Any sitting is worth it; only sittings you finish count towards the streak.' } as LText,
  streak: { en: 'Days in a row: {{n}}' } as LText,
  streakNone: { en: 'Finish a sitting to start a streak.' } as LText,
  week: { en: 'The past seven days' } as LText,
  sat: { en: '{{day}}: sat' } as LText,
  missed: { en: '{{day}}: no sitting' } as LText,
  habit: { en: 'Each finished sitting ticks Meditate in your habits on the Today page.' } as LText,
  figure: { en: 'Posture for {{style}}' } as LText,
  care: { en: 'If strong emotions, panic or old memories come up, open your eyes, feel your feet on the floor and stop for today. Talk to someone you trust or a professional if it keeps happening.' } as LText,
  note: { en: 'The suggestions for each dosha are modern; any style can suit anyone.' } as LText,
};

// ── Cheat sheet ──────────────────────────────────────────────────────
export const SHEET_TEXT = {
  heading: { en: 'Your practice' } as LText,
  sequence: { en: 'Sequence: {{title}}' } as LText,
  breath: { en: 'Breathwork' } as LText,
  meditation: { en: 'Meditation' } as LText,
  sun: { en: 'Sun Salutation pace: {{pace}}' } as LText,
  none: { en: 'Take the dosha assessment to see your own practice here. Until then, these are the practices that suit everyone.' } as LText,
  everyone: { en: 'For everyone: even breathing, alternate-nostril breathing, and so’ham breath awareness.' } as LText,
};
