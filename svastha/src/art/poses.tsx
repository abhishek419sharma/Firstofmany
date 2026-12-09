/**
 * Line figures for yoga poses (Module 16). Every pose is a set of joint angles on one skeleton, so any two poses can be
 * blended for animation and every figure keeps the same proportions. Angles are degrees on screen: 0 points right,
 * 90 down, -90 up. Side-view figures face right, so we see the figure's left side: its near limbs are drawn in ink and
 * its far limbs, behind, fainter. Front-view figures face us; their limbs are all near.
 *
 * A figure is drawn in a 120 × 120 box and set down on a mat at the bottom, centred across: the lowest point of the body
 * rests on the mat, whatever the pose.
 */
import { useEffect, useRef, useState } from 'react';

export type PoseView = 'side' | 'front';
/** Upper arm and forearm directions; `reach` shortens the forearm where it points towards or away from us. */
export type Arm = readonly [upper: number, fore: number, reach?: number];
/** Thigh, shin and foot directions; `reach` shortens the shin where it points towards or away from us. */
export type Leg = readonly [thigh: number, shin: number, foot: number, reach?: number];
export type Pose = {
  view: PoseView;
  /** Direction from the hip to the neck. */
  torso: number;
  /** Direction from the neck to the centre of the head. */
  head: number;
  /** Curve of the spine: positive bows the belly side out (a backbend), negative rounds the back. */
  bend?: number;
  armN: Arm;
  armF: Arm;
  legN: Leg;
  legF: Leg;
};

/** Bone lengths in the 120-unit box: about 86 units from heel to the top of the head, so raised arms still fit. */
const BONE = Object.fromEntries(
  Object.entries({ torso: 28, neck: 9, head: 7, upper: 16, fore: 17, thigh: 25, shin: 23, foot: 7, footFront: 4, shoulder: 7, hip: 5 })
    .map(([k, v]) => [k, v * 0.94]),
) as Record<'torso' | 'neck' | 'head' | 'upper' | 'fore' | 'thigh' | 'shin' | 'foot' | 'footFront' | 'shoulder' | 'hip', number>;
export const POSE_BOX = 120;
/** The top of the mat. */
const GROUND = 110;
/** Half the width of a limb's stroke. */
const HALF = 2.75;

type Pt = readonly [number, number];
const RAD = Math.PI / 180;
const go = (p: Pt, deg: number, len: number): Pt => [p[0] + len * Math.cos(deg * RAD), p[1] + len * Math.sin(deg * RAD)];
const quad = (a: Pt, c: Pt, b: Pt, t: number): Pt => {
  const u = 1 - t;
  return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
};

export type Joints = {
  /** Below 1 when the pose was shrunk to fit its box. */
  scale: number;
  head: Pt;
  neck: Pt;
  hip: Pt;
  /** Control point of the spine's curve. */
  ctrl: Pt;
  shoulders: readonly [Pt, Pt];
  hips: readonly [Pt, Pt];
  armN: readonly Pt[];
  armF: readonly Pt[];
  legN: readonly Pt[];
  legF: readonly Pt[];
};

/** Where every joint of a pose falls, with the hip at the origin. */
function solve(p: Pose): Joints {
  const hip: Pt = [0, 0];
  const neck = go(hip, p.torso, BONE.torso);
  const head = go(neck, p.head, BONE.neck);
  // The belly side in a side view; the figure's left, our right, in a front view.
  const across = p.torso + 90;
  const ctrl = go([(hip[0] + neck[0]) / 2, (hip[1] + neck[1]) / 2], across, p.bend ?? 0);
  const shoulder = quad(hip, ctrl, neck, 0.9);
  const front = p.view === 'front';
  const sN = front ? go(shoulder, across, BONE.shoulder) : shoulder;
  const sF = front ? go(shoulder, across, -BONE.shoulder) : shoulder;
  const hN = front ? go(hip, across, BONE.hip) : hip;
  const hF = front ? go(hip, across, -BONE.hip) : hip;
  const arm = (s: Pt, [a, b, r = 1]: Arm): Pt[] => {
    const elbow = go(s, a, BONE.upper);
    return [s, elbow, go(elbow, b, BONE.fore * r)];
  };
  const foot = front ? BONE.footFront : BONE.foot;
  const leg = (h: Pt, [a, b, c, r = 1]: Leg): Pt[] => {
    const knee = go(h, a, BONE.thigh);
    const ankle = go(knee, b, BONE.shin * r);
    return [h, knee, ankle, go(ankle, c, foot)];
  };
  return { scale: 1, head, neck, hip, ctrl, shoulders: [sN, sF], hips: [hN, hF], armN: arm(sN, p.armN), armF: arm(sF, p.armF), legN: leg(hN, p.legN), legF: leg(hF, p.legF) };
}

/** The joints of a pose placed in its box: the lowest point on the mat, the body centred across. */
export function placePose(p: Pose): Joints {
  const j = solve(p);
  const pts = [...j.armN, ...j.armF, ...j.legN, ...j.legF, j.neck, j.hip];
  // Joints lie on the stroke's centre line; the head's edge is set the same way, so one stroke's width frames them all.
  const xs = [...pts.map((q) => q[0]), j.head[0] - BONE.head + HALF, j.head[0] + BONE.head - HALF];
  const ys = [...pts.map((q) => q[1]), j.head[1] - BONE.head + HALF, j.head[1] + BONE.head - HALF];
  // Keep every pose inside the box, with room for the stroke: scale down any that would not fit.
  const k = Math.min(1, (GROUND - 4 - 2 * HALF) / (Math.max(...ys) - Math.min(...ys)), (POSE_BOX - 8 - 2 * HALF) / (Math.max(...xs) - Math.min(...xs)));
  const dx = POSE_BOX / 2 - (k * (Math.min(...xs) + Math.max(...xs))) / 2;
  const dy = GROUND - HALF - k * Math.max(...ys);
  const m = (q: Pt): Pt => [q[0] * k + dx, q[1] * k + dy];
  return {
    scale: k, head: m(j.head), neck: m(j.neck), hip: m(j.hip), ctrl: m(j.ctrl),
    shoulders: [m(j.shoulders[0]), m(j.shoulders[1])], hips: [m(j.hips[0]), m(j.hips[1])],
    armN: j.armN.map(m), armF: j.armF.map(m), legN: j.legN.map(m), legF: j.legF.map(m),
  };
}

const turn = (a: number, b: number, t: number) => a + ((((b - a) % 360) + 540) % 360 - 180) * t;
const mixArm = (a: Arm, b: Arm, t: number): Arm => [turn(a[0], b[0], t), turn(a[1], b[1], t), (a[2] ?? 1) + ((b[2] ?? 1) - (a[2] ?? 1)) * t];
const mixLeg = (a: Leg, b: Leg, t: number): Leg => [turn(a[0], b[0], t), turn(a[1], b[1], t), turn(a[2], b[2], t), (a[3] ?? 1) + ((b[3] ?? 1) - (a[3] ?? 1)) * t];

/** A pose part-way from `a` to `b` (t from 0 to 1), each joint turning the shorter way round. */
export function blendPoses(a: Pose, b: Pose, t: number): Pose {
  return {
    view: t < 0.5 ? a.view : b.view,
    torso: turn(a.torso, b.torso, t),
    head: turn(a.head, b.head, t),
    bend: (a.bend ?? 0) + ((b.bend ?? 0) - (a.bend ?? 0)) * t,
    armN: mixArm(a.armN, b.armN, t), armF: mixArm(a.armF, b.armF, t), legN: mixLeg(a.legN, b.legN, t), legF: mixLeg(a.legF, b.legF, t),
  };
}

const line = (pts: readonly Pt[]) => pts.map((q, i) => `${i ? 'L' : 'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('');

/**
 * A pose drawn in its 120 × 120 box, scaled to `size` and placed at (x, y). `tone` colours the body; side-view far limbs
 * use `far`; `halo`, the colour behind the figure, rings the head so that arms passing behind it stay readable. The mat
 * can be left out where the figure stands in a scene of its own; `mirror` shows the pose on the other side.
 */
export function PoseFigure({ pose, x = 0, y = 0, size = POSE_BOX, tone = 'var(--ink)', far = 'var(--ink-subtle)', halo = 'var(--paper)', mat = true, mirror = false }: {
  pose: Pose; x?: number; y?: number; size?: number; tone?: string; far?: string; halo?: string; mat?: boolean;
  /** Flip left for right, to show the other side of a one-sided pose. */
  mirror?: boolean;
}) {
  const j = placePose(pose);
  const front = pose.view === 'front';
  const s = size / POSE_BOX;
  return (
    <g transform={mirror ? `translate(${x + size} ${y}) scale(${-s} ${s})` : `translate(${x} ${y}) scale(${s})`} className="pose">
      {mat && <rect x="6" y={GROUND} width={POSE_BOX - 12} height="3.5" rx="1.75" fill="var(--line)" />}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth={HALF * 2}>
        <g stroke={front ? tone : far}>
          <path d={line(j.legF)} />
          <path d={line(j.armF)} />
        </g>
        <g stroke={tone}>
          <path d={`M${j.hip[0].toFixed(1)} ${j.hip[1].toFixed(1)}Q${j.ctrl[0].toFixed(1)} ${j.ctrl[1].toFixed(1)} ${j.neck[0].toFixed(1)} ${j.neck[1].toFixed(1)}`} />
          {front && <path d={line(j.shoulders)} strokeWidth={HALF * 1.6} />}
          {front && <path d={line(j.hips)} strokeWidth={HALF * 1.6} />}
          <path d={line(j.legN)} />
          <path d={line(j.armN)} />
        </g>
      </g>
      <circle cx={j.head[0].toFixed(1)} cy={j.head[1].toFixed(1)} r={(BONE.head * j.scale).toFixed(2)} fill={tone} stroke={halo} strokeWidth={3} paintOrder="stroke" />
    </g>
  );
}

/**
 * The pose to draw now while moving to `target` over `ms` milliseconds: each change of target starts a new glide from
 * wherever the figure is. With `still`, for reduced motion, the figure jumps straight to the target.
 */
export function usePoseGlide(target: Pose, ms: number, still = false): Pose {
  const [shown, setShown] = useState(target);
  const from = useRef(target);
  const latest = useRef(target);
  useEffect(() => {
    if (still || ms <= 0) {
      from.current = target;
      latest.current = target;
      setShown(target);
      return;
    }
    from.current = latest.current;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      // Ease in and out, so each movement starts and settles softly.
      const e = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      const p = blendPoses(from.current, target, e);
      latest.current = p;
      setShown(p);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms, still]);
  return shown;
}

/** The poses of Modules 16 and later, by id. */
export const POSES = {
  // ── Standing ──
  tadasana: { view: 'front', torso: -90, head: -90, armN: [82, 86], armF: [98, 94], legN: [88, 90, 10], legF: [92, 90, 170] },
  urdhvaHastasana: { view: 'front', torso: -90, head: -90, armN: [-80, -88], armF: [-100, -92], legN: [88, 90, 10], legF: [92, 90, 170] },
  pranamasana: { view: 'side', torso: -90, head: -90, armN: [72, -62, 0.5], armF: [72, -62, 0.5], legN: [90, 90, 0], legF: [90, 90, 0] },
  hastaUttanasana: { view: 'side', torso: -100, head: -98, bend: 4, armN: [-110, -113], armF: [-108, -111], legN: [86, 92, 0], legF: [86, 92, 0] },
  padahastasana: { view: 'side', torso: 58, head: 75, bend: -1, armN: [118, 50], armF: [116, 52], legN: [90, 90, 0], legF: [90, 90, 0] },
  utkatasana: { view: 'side', torso: -62, head: -70, bend: 1, armN: [-70, -74], armF: [-68, -72], legN: [30, 105, 0], legF: [30, 105, 0] },
  vrksasana: { view: 'front', torso: -90, head: -90, armN: [-78, -118], armF: [-102, -62], legN: [55, 166, 100], legF: [90, 90, 170] },
  virabhadrasana2: { view: 'front', torso: -90, head: -90, armN: [0, 0], armF: [180, 180], legN: [15, 90, 0], legF: [142.1, 142.1, 180] },
  trikonasana: { view: 'front', torso: -25, head: -25, armN: [92, 90], armF: [-90, -90], legN: [55, 55, 0], legF: [125, 125, 180] },
  walking: { view: 'side', torso: -88, head: -88, armN: [105, 95], armF: [75, 80], legN: [75, 85, 0], legF: [105, 115, 20] },
  // ── The Sun Salutation's floor positions ──
  lungeFarBack: { view: 'side', torso: -20, head: -35, bend: 2, armN: [95, 90], armF: [92, 90], legN: [0, 90, 0], legF: [113, 178, 180] },
  lungeNearBack: { view: 'side', torso: -20, head: -35, bend: 2, armN: [95, 90], armF: [92, 90], legN: [113, 178, 180], legF: [0, 90, 0] },
  parvatasana: { view: 'side', torso: 42.5, head: 62, armN: [42.5, 42.5], armF: [42.5, 42.5], legN: [125, 125, 0], legF: [125, 125, 0] },
  ashtangaNamaskara: { view: 'side', torso: 50, head: -40, armN: [-80, 85], armF: [-80, 85], legN: [120, 195, 115], legF: [120, 195, 115] },
  bhujangasana: { view: 'side', torso: -60, head: -75, bend: 5, armN: [118, 35], armF: [118, 35], legN: [178, 180, 180], legF: [178, 180, 180] },
  // ── Kneeling, seated and lying ──
  balasana: { view: 'side', torso: 14, head: 70, bend: -6, armN: [30, 20], armF: [30, 20], legN: [50, 180, 180], legF: [50, 180, 180] },
  cat: { view: 'side', torso: -15, head: 70, bend: -6, armN: [90, 90], armF: [90, 90], legN: [90, 180, 180], legF: [90, 180, 180] },
  cow: { view: 'side', torso: -15, head: -60, bend: 5, armN: [90, 90], armF: [90, 90], legN: [90, 180, 180], legF: [90, 180, 180] },
  sukhasana: { view: 'front', torso: -90, head: -90, armN: [60, 40], armF: [120, 140], legN: [10, 170, 0, 0.8], legF: [170, 10, 180, 0.8] },
  baddhaKonasana: { view: 'front', torso: -90, head: -90, armN: [92, 40], armF: [88, 140], legN: [0, 175, 0], legF: [180, 5, 180] },
  paschimottanasana: { view: 'side', torso: -25, head: -10, bend: -2, armN: [20, 15], armF: [20, 15], legN: [0, 0, -90], legF: [0, 0, -90] },
  navasana: { view: 'side', torso: -125, head: -112, armN: [0, 0], armF: [0, 0], legN: [-40, -40, -40], legF: [-40, -40, -40] },
  salabhasana: { view: 'side', torso: -16, head: -25, armN: [176, 172], armF: [176, 172], legN: [-166, -170, 180], legF: [-166, -170, 180] },
  setuBandhasana: { view: 'side', torso: 130, head: -170, bend: 3, armN: [20, 0], armF: [20, 0], legN: [5.5, 90, 0], legF: [5.5, 90, 0] },
  apanasana: { view: 'side', torso: 180, head: 180, armN: [-75, -29, 0.85], armF: [-75, -29, 0.85], legN: [-122, 8, 60], legF: [-122, 8, 60] },
  savasana: { view: 'side', torso: 180, head: 180, armN: [12, 4], armF: [12, 4], legN: [6, 0, -75], legF: [4, 0, -70] },
} as const satisfies Record<string, Pose>;

/**
 * Warrior II as each dosha might take it (lesson 16.1): a shorter, softer stance for vata, an easy middle for pitta and
 * a long, deep one for kapha. The back leg's angle keeps both feet on the mat for each depth of the front knee.
 */
export const WARRIOR_BY_DOSHA = {
  vata: { ...POSES.virabhadrasana2, armN: [6, 2], armF: [174, 178], legN: [30, 90, 0], legF: [132.3, 132.3, 180] },
  pitta: { ...POSES.virabhadrasana2, armN: [8, 5], armF: [172, 175] },
  kapha: { ...POSES.virabhadrasana2, armN: [-2, 0], armF: [182, 180], legN: [5, 90, 0], legF: [148.4, 148.4, 180] },
} as const satisfies Record<'vata' | 'pitta' | 'kapha', Pose>;
export type PoseId = keyof typeof POSES;
