/**
 * A neutral, clothed figure seen from the front, in its own 200 × 400 box, with the positions of the seats the
 * doshas and sub-doshas work in. Shared by the Module 3 seat diagrams and the layered body map.
 */
import type { SeatId } from '@/content/visuals/m03';

export const FIGURE = { width: 200, height: 400 } as const;

/** Where each seat sits on the figure. Paired places (eyes, ears, hips, thighs, joints, bones, skin) are marked on one side. */
export const SEAT_POINTS: Record<SeatId, { x: number; y: number }> = {
  head: { x: 100, y: 30 },
  eyes: { x: 92, y: 45 },
  ears: { x: 79, y: 50 },
  nose: { x: 100, y: 53 },
  tongue: { x: 100, y: 64 },
  throat: { x: 100, y: 78 },
  chest: { x: 100, y: 112 },
  heart: { x: 111, y: 127 },
  stomach: { x: 111, y: 152 },
  navel: { x: 100, y: 178 },
  colon: { x: 88, y: 205 },
  pelvis: { x: 100, y: 230 },
  hips: { x: 67, y: 234 },
  thighs: { x: 84, y: 280 },
  joints: { x: 117, y: 320 },
  bones: { x: 114, y: 352 },
  skin: { x: 47, y: 182 },
};

/** Labels for these seats go on the left of the figure; all others on the right. */
export const SEAT_SIDE_LEFT: ReadonlySet<SeatId> = new Set<SeatId>(['head', 'eyes', 'ears', 'tongue', 'hips', 'thighs', 'skin']);

const outline = { stroke: 'var(--ink)', strokeWidth: 1.4, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
const mirror = (d: string) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x: string, y: string) => `${200 - Number(x)} ${y}`);

const ARM = 'M60 98 C50 102 46 112 44 126 L36 208 C35 216 38 224 44 226 C50 228 54 222 54 214 L61 134 Z';

/** The figure itself, drawn in its 200 × 400 box. Place it with a transform. */
export function BodyFigure() {
  return (
    <g>
      <path d="M64 246 H136 L130 312 L124 380 H104 L101 262 H99 L96 380 H76 L70 312 Z" fill="var(--paper-sunk)" {...outline} />
      <ellipse cx="86" cy="386" rx="13" ry="5" fill="var(--surface)" {...outline} />
      <ellipse cx="114" cy="386" rx="13" ry="5" fill="var(--surface)" {...outline} />
      <path d={ARM} fill="var(--sandal-tint)" {...outline} />
      <path d={mirror(ARM)} fill="var(--sandal-tint)" {...outline} />
      <ellipse cx="44" cy="234" rx="7" ry="9" fill="var(--surface)" {...outline} />
      <ellipse cx="156" cy="234" rx="7" ry="9" fill="var(--surface)" {...outline} />
      <path
        d="M86 84 L114 84 C126 87 138 90 142 100 L140 138 C138 162 134 182 134 200 L138 248 L62 248 L66 200 C66 182 62 162 60 138 L58 100 C62 90 74 87 86 84 Z"
        fill="var(--sandal-tint)" {...outline}
      />
      <rect x="91" y="62" width="18" height="26" fill="var(--surface)" />
      <path d="M91 64 V86 M109 64 V86" fill="none" {...outline} />
      <path d="M90 85 Q100 97 110 85" fill="var(--surface)" {...outline} />
      <ellipse cx="79" cy="48" rx="3.5" ry="7" fill="var(--surface)" {...outline} />
      <ellipse cx="121" cy="48" rx="3.5" ry="7" fill="var(--surface)" {...outline} />
      <ellipse cx="100" cy="46" rx="21" ry="25" fill="var(--surface)" {...outline} />
    </g>
  );
}
