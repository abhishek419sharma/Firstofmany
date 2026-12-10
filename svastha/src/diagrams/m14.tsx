/**
 * Module 14 diagrams: the five vayus on a seated figure, the three nadis spiralling up the spine, the 107 marmas
 * counted by region and by structure, and the five easy self-care points on a hand, a foot and a face. The vayu
 * figure, the nadi spiral and the point drawings are also the pictures inside Vayu Directions, the Nadi Animation and
 * the Self-Marma Routine. Every label comes from content (visuals/m14.ts).
 */
import {
  FIVE_VAYUS, MARMA_COUNTS, MARMA_LABELS, MARMA_STRUCTURES, MARMA_TEXT, MARMAS, NADI_SPIRAL, NADIS, SELF_MARMA_MAPS, VAYU_ORDER, VAYUS,
  type Marma, type MarmaStructure, type NadiId, type SelfMarmaSpot, type VayuId,
} from '@/content/visuals/m14';
import { useL, useSanskrit } from '@/app/hooks';
import { ink } from '@/art/ink';
import type { DiagramProps } from './registry';
import { INK, head, iast, label, note, wrap } from './kit';

const body = { fontFamily: 'var(--f-body)', fill: INK } as const;
const f = (n: number) => n.toFixed(1);
const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => String(vars[k] ?? ''));
type Pt = [number, number];
const pathOf = (pts: Pt[]) => `M${pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')}`;

/** An arrowhead whose tip sits a little beyond `end`, pointing away from `from`, so it covers the end of the shaft. */
function arrowHead(end: Pt, from: Pt, size = 7.5) {
  const dx = end[0] - from[0];
  const dy = end[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const tip: Pt = [end[0] + ux * size * 0.75, end[1] + uy * size * 0.75];
  const bx = tip[0] - ux * size;
  const by = tip[1] - uy * size;
  const w = size * 0.55;
  return `M${f(tip[0])} ${f(tip[1])}L${f(bx - uy * w)} ${f(by + ux * w)}L${f(bx + uy * w)} ${f(by - ux * w)}Z`;
}

// ── 14.1 The five vayus ──────────────────────────────────────────────
/** Each vayu's colours: indigo for the breath drawn in, gold for the rising breath, green for the pervading one. */
export const VAYU_COLOUR: Record<VayuId, { c: string; text: string; tint: string }> = {
  prana: { c: 'var(--indigo)', text: 'var(--indigo)', tint: 'var(--indigo-tint)' },
  udana: { c: 'var(--turmeric-strong)', text: 'var(--turmeric-text)', tint: 'var(--turmeric-tint)' },
  vyana: { c: 'var(--neem)', text: 'var(--neem)', tint: 'var(--neem-tint)' },
  samana: { c: 'var(--kumkum)', text: 'var(--kumkum)', tint: 'var(--kumkum-tint)' },
  apana: { c: 'var(--sandal-strong)', text: 'var(--sandal-text)', tint: 'var(--sandal-tint)' },
};

/** A spiral winding in from radius r0 to r1, starting at the top and turning clockwise. */
function spiral(cx: number, cy: number, r0: number, r1: number, turns: number, n = 48): Pt[] {
  return Array.from({ length: n + 1 }, (_, i) => {
    const t = i / n;
    const a = -Math.PI / 2 + t * turns * 2 * Math.PI;
    const r = r0 + (r1 - r0) * t;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as Pt;
  });
}
const SAMANA = spiral(180, 174, 16, 6, 1.45);

type VayuArrow = { d: string; end: Pt; from: Pt; size?: number };
/** Where each vayu sits on the figure, its arrows, its label and the dotted line that leads to it. */
const VAYU_ART: Record<VayuId, { seat: Pt; arrows: VayuArrow[]; at: { x: number; y: number; anchor: 'start' | 'end' }; leader?: string }> = {
  prana: {
    seat: [180, 44],
    arrows: [
      { d: 'M126 28Q147 37 158 55', end: [158, 55], from: [147, 37] },
      { d: 'M234 28Q213 37 202 55', end: [202, 55], from: [213, 37] },
    ],
    at: { x: 242, y: 24, anchor: 'start' },
  },
  udana: {
    seat: [180, 122],
    arrows: [{ d: 'M180 116V90', end: [180, 90], from: [180, 116] }],
    at: { x: 128, y: 86, anchor: 'end' },
    leader: 'M132 90H170',
  },
  vyana: {
    seat: [180, 144],
    arrows: [
      { d: 'M172 146C152 152 132 180 118 210', end: [118, 210], from: [132, 180] },
      { d: 'M188 146C208 152 228 180 242 210', end: [242, 210], from: [228, 180] },
      { d: 'M166 230C146 233 122 237 100 242', end: [100, 242], from: [122, 237], size: 6.5 },
      { d: 'M194 230C214 233 238 237 260 242', end: [260, 242], from: [238, 237], size: 6.5 },
    ],
    at: { x: 268, y: 146, anchor: 'start' },
  },
  samana: {
    seat: [180, 174],
    arrows: [{ d: pathOf(SAMANA), end: SAMANA.at(-1)!, from: SAMANA.at(-3)!, size: 6.5 }],
    at: { x: 100, y: 160, anchor: 'end' },
    leader: 'M104 172H162',
  },
  apana: {
    seat: [180, 206],
    arrows: [{ d: 'M180 212V266', end: [180, 266], from: [180, 212] }],
    at: { x: 192, y: 282, anchor: 'start' },
  },
};
export const VAYU_VIEW = { w: 360, h: 342 } as const;

/** A figure sitting cross-legged on a mat, eyes closed, hands resting on the knees. */
function SeatedFigure() {
  return (
    <g>
      <ellipse cx="180" cy="254" rx="116" ry="9" fill="var(--paper-sunk)" stroke="var(--line-strong)" strokeWidth="1" />
      <path d="M150 198C118 198 88 208 82 228C78 242 94 250 114 250H246C266 250 282 242 278 228C272 208 242 198 210 198Z" {...ink} fill="var(--surface)" />
      <path d="M108 241C136 231 168 231 204 243M252 241C224 231 192 231 156 243" {...ink} strokeWidth="1.2" />
      <path d="M140 104C126 110 118 136 114 166C111 188 104 208 98 222L116 228C122 212 128 196 132 178C136 160 142 140 150 126Z" {...ink} fill="var(--surface)" />
      <path d="M220 104C234 110 242 136 246 166C249 188 256 208 262 222L244 228C238 212 232 196 228 178C224 160 218 140 210 126Z" {...ink} fill="var(--surface)" />
      <path d="M172 76V94C160 99 146 99 138 107C132 117 140 150 148 200H212C220 150 228 117 222 107C214 99 200 99 188 94V76Z" {...ink} fill="var(--surface)" />
      <ellipse cx="104" cy="229" rx="10" ry="6.5" {...ink} fill="var(--surface)" />
      <ellipse cx="256" cy="229" rx="10" ry="6.5" {...ink} fill="var(--surface)" />
      <ellipse cx="180" cy="58" rx="21" ry="24" {...ink} fill="var(--surface)" />
      <path d="M168 58q4 3 8 0M184 58q4 3 8 0M180 61v6" {...ink} strokeWidth="1.2" />
    </g>
  );
}

/**
 * The seated figure with the five vayus: an arrow or two for each, a dot on its seat and its name and direction.
 * `active` lights one and fades the rest; `onPick` makes each vayu clickable (the picture itself is hidden from
 * screen readers, so the interactive offers buttons as well). Vayu Directions draws it inside its own svg.
 */
export function VayuFigureArt({ active = null, onPick }: { active?: VayuId | null; onPick?: (v: VayuId) => void }) {
  const l = useL();
  const { sa, lang, hi } = useSanskrit();
  return (
    <g>
      <SeatedFigure />
      {VAYU_ORDER.map((v) => {
        const a = VAYU_ART[v];
        const c = VAYU_COLOUR[v];
        const on = active === v;
        return (
          <g
            key={v}
            className={`vayu-g${on ? ' vayu-on' : ''}`}
            opacity={active && !on ? 0.22 : 1}
            onClick={onPick ? () => onPick(v) : undefined}
            style={onPick ? { cursor: 'pointer' } : undefined}
          >
            {a.leader && <path d={a.leader} stroke="var(--ink-subtle)" strokeWidth="1" strokeDasharray="2 3" fill="none" />}
            {a.arrows.map((ar) => (
              <g key={ar.d}>
                <path d={ar.d} className="vayu-shaft" fill="none" stroke={c.c} strokeWidth={on ? 3.4 : 2.6} strokeLinecap="round" strokeLinejoin="round" />
                <path d={arrowHead(ar.end, ar.from, ar.size)} fill={c.c} />
              </g>
            ))}
            <circle cx={a.seat[0]} cy={a.seat[1]} r={on ? 5.5 : 4.5} fill={c.c} stroke="var(--surface)" strokeWidth="1.5" />
            {onPick && <circle cx={a.seat[0]} cy={a.seat[1]} r="16" fill="transparent" />}
            <text x={a.at.x} y={a.at.y} textAnchor={a.at.anchor} lang={lang} style={{ ...iast, fontWeight: 600, fontSize: 14, fill: c.text }}>{sa(VAYUS[v])}</text>
            {wrap(l(VAYUS[v].direction), 14).map((ln, i) => (
              <text key={i} x={a.at.x} y={a.at.y + 15 + i * (hi ? 15 : 13.5)} textAnchor={a.at.anchor} style={{ ...note, fontSize: 12 }}>{ln}</text>
            ))}
          </g>
        );
      })}
    </g>
  );
}

export function FiveVayus({ alt }: DiagramProps) {
  const l = useL();
  return (
    <svg viewBox={`0 0 ${VAYU_VIEW.w} ${VAYU_VIEW.h}`} role="img" aria-label={alt} style={{ maxWidth: 480, margin: '0 auto' }}>
      <VayuFigureArt />
      {wrap(l(FIVE_VAYUS.note), 54).map((ln, i) => (
        <text key={i} x="180" y={318 + i * 15} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{ln}</text>
      ))}
    </svg>
  );
}

// ── 14.2 The nadis ───────────────────────────────────────────────────
export const NADI_COLOUR: Record<NadiId, { c: string; text: string; tint: string }> = {
  ida: { c: 'var(--indigo)', text: 'var(--indigo)', tint: 'var(--indigo-tint)' },
  sushumna: { c: 'var(--turmeric-strong)', text: 'var(--turmeric-text)', tint: 'var(--turmeric-tint)' },
  pingala: { c: 'var(--kumkum)', text: 'var(--kumkum)', tint: 'var(--kumkum-tint)' },
};
/** The spine runs from the base (y 320) to the crown; the side channels cross at four centres and end at the nostrils. */
const SPINE = { x: 180, base: 320, crown: 46, step: 52, amp: 34, nostril: 85 } as const;
export const NADI_CROSSINGS = [1, 2, 3, 4].map((k) => SPINE.base - k * SPINE.step);

/** Points along Ida (side −1, bulging left first) or Pingala (side 1): four half-waves, then a hook into the nostril. */
function sideChannel(side: -1 | 1): Pt[] {
  const pts: Pt[] = [];
  for (let k = 0; k < 4; k++) {
    const s = k % 2 === 0 ? side : -side;
    const y0 = SPINE.base - k * SPINE.step;
    for (let i = k === 0 ? 0 : 1; i <= 14; i++) {
      const t = i / 14;
      pts.push([SPINE.x + s * SPINE.amp * Math.sin(Math.PI * t), y0 - t * SPINE.step]);
    }
  }
  const y0 = NADI_CROSSINGS.at(-1)!;
  for (let i = 1; i <= 8; i++) {
    const t = i / 8;
    pts.push([SPINE.x + side * (13 * Math.sin(Math.PI * t) + 5 * t), y0 - t * (y0 - SPINE.nostril)]);
  }
  return pts;
}
export const NADI_PATHS: Record<NadiId, Pt[]> = {
  ida: sideChannel(-1),
  pingala: sideChannel(1),
  sushumna: [[SPINE.x, SPINE.base], [SPINE.x, SPINE.crown]],
};
export const NADI_VIEW = { w: 360, h: 420 } as const;

/** The point a share `u` (0 to 1) of the way along a list of points. */
export function alongPath(pts: Pt[], u: number): Pt {
  const x = Math.max(0, Math.min(1, u)) * (pts.length - 1);
  const i = Math.min(pts.length - 2, Math.floor(x));
  const r = x - i;
  const [a, b] = [pts[i]!, pts[i + 1]!];
  return [a[0] + (b[0] - a[0]) * r, a[1] + (b[1] - a[1]) * r];
}

/**
 * A seated figure facing you, drawn like a reflection, with the three channels. `flow` adds dots moving up them, at
 * these shares of the way along; `lit` brings one channel forward and fades the other two.
 */
export function NadiSpiralArt({ flow, lit = null }: { flow?: Record<NadiId, number[]>; lit?: NadiId | null }) {
  const l = useL();
  const { sa, lang, hi } = useSanskrit();
  const fade = (id: NadiId) => (lit && lit !== id ? 0.25 : 1);
  const label3 = (id: NadiId, x: number, y: number, max = 14) => (
    <g key={id}>
      <text x={x} y={y} textAnchor="middle" lang={lang} style={{ ...iast, fontWeight: 600, fontSize: 15, fill: NADI_COLOUR[id].text }}>{sa(NADIS[id])}</text>
      {wrap(l(NADI_SPIRAL.labels[id]), max).map((ln, i) => (
        <text key={i} x={x} y={y + 15 + i * (hi ? 15 : 13.5)} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{ln}</text>
      ))}
    </g>
  );
  return (
    <g>
      {/* torso and head, quiet so the channels stand out */}
      <path d="M171 96V112C150 116 122 118 110 130C102 138 102 154 104 172L112 330H248L256 172C258 154 258 138 250 130C238 118 210 116 189 112V96Z" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.4" strokeLinejoin="round" />
      <ellipse cx="180" cy="70" rx="26" ry="30" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.4" />
      <path d="M167 68q4 3 8 0M185 68q4 3 8 0M180 69v11" fill="none" stroke="var(--ink-muted)" strokeWidth="1.2" strokeLinecap="round" />
      <ellipse cx="175.5" cy="84" rx="2.6" ry="1.8" fill="var(--ink-muted)" />
      <ellipse cx="184.5" cy="84" rx="2.6" ry="1.8" fill="var(--ink-muted)" />
      {/* the moon over the left, the sun over the right */}
      <path d="M90 40a12 12 0 1 0 6 20 10 10 0 1 1-6-20Z" fill={NADI_COLOUR.ida.tint} stroke={NADI_COLOUR.ida.c} strokeWidth="1.4" />
      <circle cx="270" cy="50" r="8" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1.3" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return <path key={i} d={`M${f(270 + 11 * Math.cos(a))} ${f(50 + 11 * Math.sin(a))}L${f(270 + 15 * Math.cos(a))} ${f(50 + 15 * Math.sin(a))}`} stroke="var(--turmeric-strong)" strokeWidth="1.5" strokeLinecap="round" />;
      })}
      {/* Sushumna, with a soft glow */}
      <g opacity={fade('sushumna')}>
        <path d={pathOf(NADI_PATHS.sushumna)} stroke={NADI_COLOUR.sushumna.tint} strokeWidth={lit === 'sushumna' ? 14 : 10} strokeLinecap="round" />
        <path d={pathOf(NADI_PATHS.sushumna)} stroke={NADI_COLOUR.sushumna.c} strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Ida and Pingala */}
      {(['ida', 'pingala'] as const).map((id) => (
        <path key={id} d={pathOf(NADI_PATHS[id])} fill="none" stroke={NADI_COLOUR[id].c} strokeWidth={lit === id ? 4 : 2.8} strokeLinecap="round" strokeLinejoin="round" opacity={fade(id)} />
      ))}
      {/* the base, the four crossings and the crown */}
      <circle cx={SPINE.x} cy={SPINE.base} r="6" fill="var(--surface)" stroke={INK} strokeWidth="1.4" />
      {NADI_CROSSINGS.map((y) => <circle key={y} cx={SPINE.x} cy={y} r="5" fill="var(--surface)" stroke={INK} strokeWidth="1.3" />)}
      <circle cx={SPINE.x} cy={SPINE.crown} r="3.5" fill={NADI_COLOUR.sushumna.c} />
      {flow && (['ida', 'pingala', 'sushumna'] as const).map((id) => flow[id].map((u, k) => {
        const [x, y] = alongPath(NADI_PATHS[id], u);
        return (
          <g key={`${id}-${k}`} opacity={fade(id)}>
            <circle cx={f(x)} cy={f(y)} r="7" fill={NADI_COLOUR[id].tint} opacity=".9" />
            <circle cx={f(x)} cy={f(y)} r="3.6" fill={NADI_COLOUR[id].c} />
          </g>
        );
      }))}
      {/* labels */}
      {label3('ida', 90, 84)}
      {label3('pingala', 270, 84)}
      {label3('sushumna', 180, 346, 30)}
      <path d={`M100 ${NADI_CROSSINGS[0]}H${SPINE.x - 7}`} stroke="var(--ink-subtle)" strokeWidth="1" strokeDasharray="2 3" />
      {wrap(l(NADI_SPIRAL.centres), 15).map((ln, i, all) => (
        <text key={i} x="96" y={NADI_CROSSINGS[0]! + 4 + (i - (all.length - 1) / 2) * 13.5} textAnchor="end" style={{ ...note, fontSize: 11.5 }}>{ln}</text>
      ))}
    </g>
  );
}

export function NadiSpiral({ alt }: DiagramProps) {
  const l = useL();
  const lines = [...wrap(l(NADI_SPIRAL.note), 58), ...wrap(l(NADI_SPIRAL.mirror), 58)];
  return (
    <svg viewBox={`0 0 ${NADI_VIEW.w} ${NADI_VIEW.h}`} role="img" aria-label={alt} style={{ maxWidth: 440, margin: '0 auto' }}>
      <NadiSpiralArt />
      {lines.map((ln, i) => (
        <text key={i} x="180" y={384 + i * 14.5} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{ln}</text>
      ))}
    </svg>
  );
}

// ── 14.3 The 107 marmas ──────────────────────────────────────────────
/** Each structure's colour, shared with the Marma Layer. */
export const STRUCTURE_COLOUR: Record<MarmaStructure, string> = {
  muscle: 'var(--kumkum)',
  vessel: 'var(--indigo)',
  ligament: 'var(--turmeric-strong)',
  bone: 'var(--sandal-strong)',
  joint: 'var(--neem)',
};

/** How many of the 107 points fall in each region, structure, effect or size. */
export function marmaCount<K extends 'region' | 'structure' | 'effect' | 'size'>(key: K): Record<Marma[K], number> {
  const out: Partial<Record<Marma[K], number>> = {};
  for (const m of MARMAS) out[m[key]] = (out[m[key]] ?? 0) + m.count;
  return out as Record<Marma[K], number>;
}

export function MarmaCounts({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const region = marmaCount('region');
  const structure = marmaCount('structure');
  const regionRows = [
    { name: l(MARMA_TEXT.limbs), n: region.arms + region.legs, sub: fill(l(MARMA_COUNTS.limbsNote), { n: region.arms / 2 }) },
    { name: l(MARMA_TEXT.trunk), n: region.chest + region.back, sub: fill(l(MARMA_COUNTS.trunkNote), { front: region.chest, back: region.back }) },
    { name: l(MARMA_TEXT.headNeck), n: region.head, sub: '' },
  ];
  const max = Math.max(...regionRows.map((r) => r.n), ...MARMA_STRUCTURES.map((s) => structure[s]));
  const w = (n: number) => (n / max) * 118;
  return (
    <svg viewBox="0 0 360 248" role="img" aria-label={alt} style={{ maxWidth: 560, margin: '0 auto' }}>
      <text x="180" y="22" textAnchor="middle" style={{ ...label, fontSize: 17 }}>{l(MARMA_COUNTS.total)}</text>
      <text x="0" y="52" style={head}>{l(MARMA_COUNTS.byRegion).toUpperCase()}</text>
      {regionRows.map((r, i) => {
        const y = 74 + i * 58;
        return (
          <g key={i}>
            <text x="0" y={y} style={{ ...label, fontSize: 12.5 }}>{r.name}</text>
            <rect x="0" y={y + 6} width={f(w(r.n))} height="16" rx="3" fill="var(--ink-muted)" />
            <text x={f(w(r.n) + 6)} y={y + 19} style={{ ...label, fontSize: 13 }}>{r.n}</text>
            {r.sub && <text x="0" y={y + 37} style={{ ...note, fontSize: 11.5 }}>{r.sub}</text>}
          </g>
        );
      })}
      <text x="190" y="52" style={head}>{l(MARMA_COUNTS.byStructure).toUpperCase()}</text>
      {MARMA_STRUCTURES.map((s, i) => {
        const y = 74 + i * 36;
        return (
          <g key={s}>
            <text x="190" y={y} style={{ ...label, fontSize: 12 }}>
              {l(MARMA_LABELS.structures[s].name)}
              {sa(MARMA_LABELS.structures[s], l(MARMA_LABELS.structures[s].name)) && <tspan lang={lang} style={{ ...iast, fontWeight: 400 }}> · {sa(MARMA_LABELS.structures[s], l(MARMA_LABELS.structures[s].name))}</tspan>}
            </text>
            <rect x="190" y={y + 5} width={f(w(structure[s]))} height="14" rx="3" fill={STRUCTURE_COLOUR[s]} />
            <text x={f(190 + w(structure[s]) + 6)} y={y + 17} style={{ ...label, fontSize: 13 }}>{structure[s]}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ── 14.4 Five easy points ────────────────────────────────────────────
export type SpotArt = 'hand' | 'foot' | 'face';
type Spot = Exclude<SelfMarmaSpot, 'rest'>;
/** Where each point sits on its drawing (each drawing is 120 × 150), and its number in the routine. */
export const SPOTS: Record<Spot, { art: SpotArt; x: number; y: number; n: number; name: keyof typeof SELF_MARMA_MAPS; marma: string }> = {
  palm: { art: 'hand', x: 63, y: 102, n: 1, name: 'palm', marma: 'talahridaya-arm' },
  'hand-web': { art: 'hand', x: 36, y: 75, n: 2, name: 'handWeb', marma: 'kshipra-arm' },
  sole: { art: 'foot', x: 68, y: 82, n: 3, name: 'sole', marma: 'talahridaya-leg' },
  'foot-web': { art: 'foot', x: 52, y: 40, n: 4, name: 'footWeb', marma: 'kshipra-leg' },
  brow: { art: 'face', x: 60, y: 61, n: 5, name: 'brow', marma: 'sthapani' },
};
const SPOT_IDS = Object.keys(SPOTS) as Spot[];
const SKIN = 'var(--sandal-tint)';

/** A left hand, palm up, fingers pointing away. */
function HandArt() {
  return (
    <g>
      <rect x="32.5" y="62" width="15" height="56" rx="7.5" transform="rotate(-35 40 116)" {...ink} fill={SKIN} />
      <rect x="38" y="22" width="14" height="56" rx="7" {...ink} fill={SKIN} />
      <rect x="54" y="12" width="14" height="66" rx="7" {...ink} fill={SKIN} />
      <rect x="70" y="18" width="14" height="60" rx="7" {...ink} fill={SKIN} />
      <rect x="86" y="32" width="12" height="48" rx="6" {...ink} fill={SKIN} />
      <path d="M38 66H98C101 66 102 72 102 80C102 106 98 126 92 146H46C42 128 38 112 36 94C35 82 35 72 38 66Z" {...ink} fill={SKIN} />
      <path d="M45 88C62 94 82 92 99 82M42 101C52 106 62 114 66 128" fill="none" stroke="var(--sandal-strong)" strokeWidth="1" strokeLinecap="round" />
    </g>
  );
}

/** The sole of a right foot, toes up, the big toe on the left. */
function FootArt() {
  return (
    <g>
      <ellipse cx="41" cy="30" rx="11" ry="13" {...ink} fill={SKIN} />
      <ellipse cx="60" cy="23" rx="7" ry="9" {...ink} fill={SKIN} />
      <ellipse cx="74" cy="26" rx="6.5" ry="8.5" {...ink} fill={SKIN} />
      <ellipse cx="86" cy="32" rx="6" ry="7.5" {...ink} fill={SKIN} />
      <ellipse cx="96" cy="41" rx="5" ry="6.5" {...ink} fill={SKIN} />
      <path d="M30 44C26 62 30 80 36 98C40 112 38 126 42 138C46 148 56 152 66 150C78 148 84 140 84 128C84 112 88 96 96 80C102 66 104 52 98 46C88 36 72 34 56 38C46 36 36 38 30 44Z" {...ink} fill={SKIN} />
      <path d="M40 104C47 92 50 80 52 64" fill="none" stroke="var(--sandal-strong)" strokeWidth="1" strokeLinecap="round" />
    </g>
  );
}

/** A face with closed eyes. */
function FaceArt() {
  return (
    <g>
      <path d="M48 116V146M72 116V146" {...ink} />
      <ellipse cx="24" cy="80" rx="5" ry="10" {...ink} fill={SKIN} />
      <ellipse cx="96" cy="80" rx="5" ry="10" {...ink} fill={SKIN} />
      <ellipse cx="60" cy="76" rx="36" ry="46" {...ink} fill={SKIN} />
      <path d="M24.5 68C22 40 38 28 60 28C82 28 98 40 95.5 68C90 50 76 42 60 42C44 42 30 50 24.5 68Z" {...ink} fill="var(--sandal)" />
      <path d="M38 61q9-6 17-1M65 60q8-5 17 1" {...ink} strokeWidth="1.6" />
      <path d="M40 73q7 4 14 0M66 73q7 4 14 0M60 68c-1 9-3 15-6 19 4 2 8 2 12 0M51 101q9 5 18 0" {...ink} strokeWidth="1.3" />
    </g>
  );
}

const ART = { hand: HandArt, foot: FootArt, face: FaceArt } as const;

/** One drawing with its numbered points; `on` lights one point and fades the others. */
export function SpotDrawing({ art, on = null }: { art: SpotArt; on?: SelfMarmaSpot | null }) {
  const Art = ART[art];
  return (
    <g>
      <Art />
      {SPOT_IDS.filter((s) => SPOTS[s].art === art).map((s) => {
        const p = SPOTS[s];
        const lit = on === s;
        return (
          <g key={s} opacity={on && !lit ? 0.35 : 1}>
            {lit && <circle cx={p.x} cy={p.y} r="12" className="sm-pulse" />}
            <circle cx={p.x} cy={p.y} r="7.5" fill="var(--kumkum)" stroke="var(--surface)" strokeWidth="1.5" />
            <text x={p.x} y={p.y + 3.5} textAnchor="middle" style={{ ...label, fontSize: 10, fill: 'var(--on-solid)' }}>{p.n}</text>
          </g>
        );
      })}
    </g>
  );
}

export function SelfMarmaMaps({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang, hi } = useSanskrit();
  const arts: SpotArt[] = ['hand', 'foot', 'face'];
  const titles = { hand: SELF_MARMA_MAPS.hand, foot: SELF_MARMA_MAPS.foot, face: SELF_MARMA_MAPS.face };
  const LH = hi ? 15 : 13; // Devanagari lines need more room
  // Each column's spot names, stacked under its drawing; the figure grows to the longest column.
  const cols = arts.map((a) => {
    let y = 192;
    return SPOT_IDS.filter((s) => SPOTS[s].art === a).map((s) => {
      const p = SPOTS[s];
      const name = wrap(`${p.n} ${l(SELF_MARMA_MAPS[p.name])}`, 19);
      const top = y;
      y += (name.length + 1) * LH + 4;
      return { s, name, top, m: MARMAS.find((x) => x.id === p.marma)! };
    });
  });
  const height = Math.max(252, ...cols.flat().map((r) => r.top + r.name.length * LH + 10));
  return (
    <svg viewBox={`0 0 360 ${height}`} role="img" aria-label={alt} style={{ maxWidth: 560, margin: '0 auto' }}>
      {arts.map((a, c) => {
        const x = c * 120;
        return (
          <g key={a}>
            <g transform={`translate(${x} 2)`}><SpotDrawing art={a} /></g>
            <text x={x + 60} y="174" textAnchor="middle" style={{ ...label, fontSize: 13.5 }}>{l(titles[a])}</text>
            {cols[c]!.map(({ s, name, top, m }) => (
              <g key={s}>
                {name.map((ln, i) => <text key={i} x={x + 60} y={top + i * LH} textAnchor="middle" style={{ ...body, fontSize: 11.5 }}>{ln}</text>)}
                <text x={x + 60} y={top + name.length * LH} textAnchor="middle" lang={lang} style={{ ...iast, fontSize: 11.5 }}>{sa(m, name.join(' '))}</text>
              </g>
            ))}
          </g>
        );
      })}
    </svg>
  );
}
