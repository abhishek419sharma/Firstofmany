/**
 * Module 1 diagrams. Ink line work with pigment washes; every label comes from content (visuals/m01.ts),
 * so nothing is baked into the drawing. Sized for a 300 px wide frame on a phone.
 */
import { useL } from '@/app/hooks';
import { EIGHT_BRANCHES, FOUR_STRANDS, HEALTH_VERSE, SOURCE_TAG_PROMISES, TRIPOD } from '@/content/visuals/m01';
import type { SourceTag } from '@/content/schema';
import { SourceTagChip } from '@/ui/kit';
import { deg, MANDALA_LAYOUT, ringSegment } from '@/ui/geometry';
import type { DiagramProps } from './registry';

const INK = 'var(--ink)';
const label = { fontFamily: 'var(--f-body)', fontWeight: 600, fill: INK } as const;
const iast = { fontFamily: 'var(--f-display)', fontStyle: 'italic', fill: 'var(--ink-muted)' } as const;
const note = { fontFamily: 'var(--f-display)', fontStyle: 'italic', fill: 'var(--ink-muted)' } as const;

/** Splits a label into lines of at most `max` characters, at spaces. */
function wrap(text: string, max: number): string[] {
  const lines: string[] = [];
  let cur = '';
  for (const w of text.split(' ')) {
    if (cur && (cur + ' ' + w).length > max) {
      lines.push(cur);
      cur = w;
    } else cur = cur ? `${cur} ${w}` : w;
  }
  if (cur) lines.push(cur);
  return lines;
}

// ── 1.1 Four strands of life ──────────────────────────────────────────
const STRAND_COLOURS = ['var(--sandal-strong)', 'var(--turmeric-strong)', 'var(--indigo)', 'var(--kumkum)'];

export function FourStrands({ alt }: DiagramProps) {
  const l = useL();
  const X0 = 196, X1 = 300, Y = 112, A = 7, P = 34;
  const ys = [38, 88, 138, 188];
  const strand = (k: number) => {
    const phase = (k * Math.PI) / 2;
    const yAt = (x: number) => Y + A * Math.sin((2 * Math.PI * (x - X0)) / P + phase);
    let d = `M84 ${ys[k]}C140 ${ys[k]} 150 ${yAt(X0)} ${X0} ${yAt(X0)}`;
    for (let x = X0 + 2; x <= X1; x += 2) d += `L${x} ${yAt(x).toFixed(2)}`;
    return d;
  };
  return (
    <svg viewBox="0 0 340 236" role="img" aria-label={alt} style={{ maxWidth: 560, margin: '0 auto' }}>
      {FOUR_STRANDS.strands.map((s, k) => (
        <g key={s.id}>
          <text x="4" y={ys[k]! - 2} style={{ ...label, fontSize: 14 }}>{l(s.label)}</text>
          <text x="4" y={ys[k]! + 14} lang="sa-Latn" style={{ ...iast, fontSize: 12.5 }}>{s.sa}</text>
        </g>
      ))}
      {[0, 1, 2, 3].map((k) => (
        <g key={k}>
          <path d={strand(k)} fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" />
          <path d={strand(k)} fill="none" stroke={STRAND_COLOURS[k]} strokeWidth="4.4" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="306" cy={Y} r="7" fill="var(--sandal-tint)" stroke={INK} strokeWidth="1.5" />
      <path d={`M309 ${Y + 6}l6 18M304 ${Y + 7}l1 19M312 ${Y + 3}l11 15`} stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
      <text x="262" y="70" textAnchor="middle" style={{ ...label, fontSize: 15 }}>{l(FOUR_STRANDS.cord.label)}</text>
      <text x="262" y="87" textAnchor="middle" lang="sa-Latn" style={{ ...iast, fontSize: 13 }}>{FOUR_STRANDS.cord.sa}</text>
      <text x="170" y="228" textAnchor="middle" style={{ ...note, fontSize: 12.5 }}>{l(FOUR_STRANDS.note)}</text>
    </svg>
  );
}

// ── 1.2 The eight branches ────────────────────────────────────────────
type SpokeLayout = { x: number; y: number; anchor: 'start' | 'middle' | 'end'; max: number };
const SPOKES: SpokeLayout[] = [
  { x: 170, y: 52, anchor: 'middle', max: 22 }, // top
  { x: 232, y: 98, anchor: 'start', max: 15 },
  { x: 252, y: 168, anchor: 'start', max: 12 },
  { x: 232, y: 236, anchor: 'start', max: 15 },
  { x: 170, y: 270, anchor: 'middle', max: 22 }, // bottom
  { x: 108, y: 236, anchor: 'end', max: 13 },
  { x: 88, y: 168, anchor: 'end', max: 13 },
  { x: 108, y: 98, anchor: 'end', max: 13 },
];

export function EightBranches({ alt }: DiagramProps) {
  const l = useL();
  const cx = 170, cy = 165, R = 68, hub = 27;
  return (
    <svg viewBox="0 0 340 320" role="img" aria-label={alt} style={{ maxWidth: 560, margin: '0 auto' }}>
      <circle cx={cx} cy={cy} r={R + 6} fill="var(--sandal-tint)" stroke={INK} strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r={R - 4} fill="var(--surface)" stroke="var(--sandal-strong)" strokeWidth="1" />
      {EIGHT_BRANCHES.spokes.map((_, i) => {
        const a = -Math.PI / 2 + (i * Math.PI) / 4;
        const x1 = cx + hub * Math.cos(a), y1 = cy + hub * Math.sin(a);
        const x2 = cx + (R - 4) * Math.cos(a), y2 = cy + (R - 4) * Math.sin(a);
        const xd = cx + (R + 1) * Math.cos(a), yd = cy + (R + 1) * Math.sin(a);
        return (
          <g key={i}>
            <path d={`M${x1} ${y1}L${x2} ${y2}`} stroke={INK} strokeWidth="1.5" />
            <circle cx={xd} cy={yd} r="4.2" fill="var(--turmeric)" stroke={INK} strokeWidth="1.2" />
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={hub} fill="var(--turmeric-tint)" stroke={INK} strokeWidth="1.5" />
      <text x={cx} y={cy + 4} textAnchor="middle" style={{ ...label, fontSize: 11.5 }}>{l(EIGHT_BRANCHES.hub)}</text>
      {EIGHT_BRANCHES.spokes.map((s, i) => {
        const pos = SPOKES[i]!;
        const lines = wrap(l(s.label), pos.max);
        // Top labels grow upwards so that they never touch the wheel.
        const y0 = i === 0 ? pos.y - (lines.length - 1) * 14 : i === 1 || i === 7 ? pos.y - (lines.length - 1) * 7 : pos.y;
        return (
          <g key={i}>
            <text x={pos.x} y={y0} textAnchor={pos.anchor} style={{ ...label, fontSize: 12.5 }}>
              {lines.map((ln, j) => (
                <tspan key={j} x={pos.x} dy={j === 0 ? 0 : 14}>{ln}</tspan>
              ))}
            </text>
            <text x={pos.x} y={y0 + lines.length * 14 + 1} textAnchor={pos.anchor} lang="sa-Latn" style={{ ...iast, fontSize: 12 }}>{s.sa}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ── 1.3 Sushruta's verse mapped onto the Health Mandala ───────────────
export function HealthVerseMap({ alt }: DiagramProps) {
  const l = useL();
  const cx = 150, cy = 140;
  const seg = (centre: number, r0: number, r1: number) => ringSegment(cx, cy, r0, r1, deg(centre - 58), deg(centre + 58));
  const num = (centre: number, r: number, n: number) => {
    const x = cx + r * Math.cos(deg(centre)), y = cy + r * Math.sin(deg(centre));
    return (
      <g key={n}>
        <circle cx={x} cy={y} r="11" fill="var(--surface)" stroke={INK} strokeWidth="1.2" />
        <text x={x} y={y + 4.5} textAnchor="middle" style={{ ...label, fontSize: 13 }}>{n}</text>
      </g>
    );
  };
  return (
    <div className="verse-map">
      <svg viewBox="0 0 300 280" role="img" aria-label={alt} style={{ maxWidth: 380, margin: '0 auto' }}>
        <circle cx={cx} cy={cy} r="128" fill="none" stroke="var(--sandal-strong)" strokeWidth=".8" strokeDasharray="2 4" />
        {MANDALA_LAYOUT.outer.map((c) => <path key={c} d={seg(c, 80, 122)} fill="var(--sandal-tint)" stroke={INK} strokeWidth="1.4" />)}
        {MANDALA_LAYOUT.inner.map((c) => <path key={c} d={seg(c, 44, 76)} fill="var(--indigo-tint)" stroke={INK} strokeWidth="1.4" />)}
        <circle cx={cx} cy={cy} r="38" fill="var(--turmeric-tint)" stroke={INK} strokeWidth="1.5" />
        <text x={cx} y={cy - 1} textAnchor="middle" lang="sa-Latn" style={{ ...iast, fill: INK, fontSize: 15 }}>{HEALTH_VERSE.centre.iast}</text>
        <text x={cx} y={cy + 15} textAnchor="middle" style={{ ...label, fontWeight: 400, fontSize: 11.5 }}>{l(HEALTH_VERSE.centre.label)}</text>
        {MANDALA_LAYOUT.outer.map((c, i) => num(c, 101, i + 1))}
        {MANDALA_LAYOUT.inner.map((c, i) => num(c, 60, i + 4))}
      </svg>
      <div className="verse-map-legend">
        {(['body', 'inner'] as const).map((ring, r) => (
          <div key={ring}>
            <p className="label"><span className={`swatch swatch-${ring}`} aria-hidden="true" />{l(HEALTH_VERSE.rings[ring])}</p>
            <ol start={r * 3 + 1}>
              {HEALTH_VERSE.phrases.slice(r * 3, r * 3 + 3).map((p) => (
                <li key={p.iast}>
                  <i className="iast" lang="sa-Latn">{p.iast}</i> <span className="muted">· {l(p.label)}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── 1.4 The three pillars, as a stool ─────────────────────────────────
export function PillarsTripodDiagram({ alt }: DiagramProps) {
  const l = useL();
  const leg = (x1: number, x2: number, top: number, bottom: number, w = 9) =>
    `M${x1 - w / 2} ${top}L${x1 + w / 2} ${top}L${x2 + w / 2 - 2} ${bottom}L${x2 - w / 2 + 2} ${bottom}Z`;
  return (
    <svg viewBox="0 0 340 262" role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      {/* back leg first, so the seat and front legs sit in front of it */}
      <path d={leg(170, 170, 92, 186, 8)} fill="var(--sandal)" stroke={INK} strokeWidth="1.3" opacity=".85" />
      <path d="M86 150Q170 160 254 150" fill="none" stroke={INK} strokeWidth="1.3" />
      <path d={leg(98, 62, 86, 200)} fill="var(--sandal)" stroke={INK} strokeWidth="1.5" />
      <path d={leg(242, 278, 86, 200)} fill="var(--sandal)" stroke={INK} strokeWidth="1.5" />
      <path d="M58 70v12a112 22 0 0 0 224 0V70" fill="var(--sandal-strong)" stroke={INK} strokeWidth="1.5" />
      <ellipse cx="170" cy="70" rx="112" ry="22" fill="var(--sandal-tint)" stroke={INK} strokeWidth="1.5" />
      <ellipse cx="170" cy="70" rx="92" ry="15" fill="none" stroke="var(--sandal-strong)" strokeWidth=".8" />
      <text x="170" y="76" textAnchor="middle" style={{ ...label, fontSize: 17 }}>{l(TRIPOD.seat)}</text>
      {TRIPOD.legs.map((g, i) => {
        const x = [62, 170, 278][i]!;
        const y = [220, 206, 220][i]!;
        const lines = wrap(l(g.label), 12);
        return (
          <g key={i}>
            <text x={x} y={y} textAnchor="middle" style={{ ...label, fontSize: 13.5 }}>
              {lines.map((ln, j) => <tspan key={j} x={x} dy={j === 0 ? 0 : 15}>{ln}</tspan>)}
            </text>
            <text x={x} y={y + lines.length * 15 + 1} textAnchor="middle" lang="sa-Latn" style={{ ...iast, fontSize: 12.5 }}>{g.sa}</text>
          </g>
        );
      })}
      <text x="170" y="30" textAnchor="middle" style={{ ...note, fontSize: 12.5 }}>{l(TRIPOD.note)}</text>
    </svg>
  );
}

// ── 1.4 The four source tags ──────────────────────────────────────────
const TAG_ORDER: SourceTag[] = ['classical', 'yoga-tantra', 'modern', 'research'];

export function SourceTagsDiagram({ alt }: DiagramProps) {
  const l = useL();
  return (
    <ul className="tag-promises" aria-label={alt}>
      {TAG_ORDER.map((tag) => (
        <li key={tag}>
          <SourceTagChip tag={tag} evidence={tag === 'research' ? 'moderate' : undefined} />
          <span>{l(SOURCE_TAG_PROMISES[tag])}</span>
        </li>
      ))}
    </ul>
  );
}
