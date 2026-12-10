/**
 * Module 16 diagrams: the dosha practice dial, the twelve-position cycle of the Sun Salutation, the three fifteen-minute
 * sequences as strips of figures, the breath counts of each practice, and the meditation styles by dosha. The figures
 * come from the pose skeleton in art/poses.tsx, which also animates them in the interactives; the helpers here say which
 * figure each step shows. Every label comes from content (visuals/m16.ts).
 */
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import {
  BREATH_ORDER, BREATH_RATIOS, BREATHS, FIT_TEXT, MEDITATION_STYLES, PRACTICE_DIAL, PRACTICE_DIAL_TEXT, SEQUENCE_STRIPS,
  SEQUENCES, STYLE_ORDER, STYLES_DIAGRAM, SURYA_CYCLE, SURYA_STEPS,
  type BreathId, type Fit, type FlowId, type SequenceStep, type Side, type SuryaBreath, type SuryaPose,
} from '@/content/visuals/m16';
import { useL, useSanskrit } from '@/app/hooks';
import { POSES, PoseFigure, WARRIOR_BY_DOSHA, type Pose, type PoseId } from '@/art/poses';
import type { DiagramProps } from './registry';
import { INK, head, iast, label, note, wrap } from './kit';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
const body = { fontFamily: 'var(--f-body)', fill: INK } as const;
const f = (n: number) => n.toFixed(1);
const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => String(vars[k] ?? ''));
const RAD = Math.PI / 180;
const polar = (cx: number, cy: number, r: number, deg: number) => [cx + r * Math.cos(deg * RAD), cy + r * Math.sin(deg * RAD)] as const;
/** Minutes and seconds, as 1:30. */
export const mmss = (s: number) => {
  const n = Math.max(0, Math.round(s));
  return `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;
};

// ── Which figure each step shows ─────────────────────────────────────
/** The leg that leads each half-round of the Sun Salutation: the right first, then the left. */
export const LEADS: Side[] = ['right', 'left'];
/** A Sun Salutation position as drawn in a half-round: the lunges swap legs when the other leg leads. */
export function suryaPose(pose: SuryaPose, half: number): PoseId {
  const first = half % 2 === 0;
  if (pose === 'lungeLead') return first ? 'lungeFarBack' : 'lungeNearBack';
  if (pose === 'lungeOther') return first ? 'lungeNearBack' : 'lungeFarBack';
  return pose;
}
/** The side each one-sided figure shows when it is not mirrored. */
const BASE_SIDE: Partial<Record<PoseId | FlowId, Side>> = { vrksasana: 'right', virabhadrasana2: 'left', trikonasana: 'left' };
export const mirrorFor = (pose: PoseId | FlowId, side?: Side) => !!side && !!BASE_SIDE[pose] && BASE_SIDE[pose] !== side;
/** Balances are named by the standing leg, the wide standing poses by the front foot. */
export const sideKind = (pose: PoseId | FlowId): 'stand' | 'front' => (pose === 'vrksasana' ? 'stand' : 'front');

/**
 * The figure for a step of a sequence, practised the way of `dosha`. Flows move through their positions: `phase` counts
 * half-breaths in Cat and Cow and in the arm raises (in, out, in…), and positions in the Sun Salutation.
 */
export function stepPose(step: SequenceStep, dosha: Dosha, phase = 0): Pose {
  switch (step.pose) {
    case 'cat-cow':
      return phase % 2 === 0 ? POSES.cow : POSES.cat;
    case 'arm-raise':
      return phase % 2 === 0 ? POSES.urdhvaHastasana : POSES.tadasana;
    case 'sun':
      return POSES[suryaPose(SURYA_STEPS[phase % 12]!.pose, Math.floor(phase / 12))];
    case 'virabhadrasana2':
      return WARRIOR_BY_DOSHA[dosha];
    default:
      return POSES[step.pose];
  }
}

export const BREATH_TONE: Record<SuryaBreath, string> = { in: 'var(--indigo)', out: 'var(--neem)', pause: 'var(--sandal-text)' };

// ── 16.1 The dosha practice dial ─────────────────────────────────────
export function DoshaPracticeDial({ alt }: DiagramProps) {
  const l = useL();
  const { t } = useTranslation();
  const cx = 180;
  const cy = 164;
  const R = 122;
  const r = 72;
  const sector = (a0: number, a1: number) => {
    const [x0, y0] = polar(cx, cy, R, a0);
    const [x1, y1] = polar(cx, cy, R, a1);
    const [x2, y2] = polar(cx, cy, r, a1);
    const [x3, y3] = polar(cx, cy, r, a0);
    return `M${f(x0)} ${f(y0)}A${R} ${R} 0 0 1 ${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}A${r} ${r} 0 0 0 ${f(x3)} ${f(y3)}Z`;
  };
  const [ax0, ay0] = polar(cx, cy, R + 12, 186);
  const [ax1, ay1] = polar(cx, cy, R + 12, 354);
  const rule = wrap(l(PRACTICE_DIAL_TEXT.rule), 12);
  // The three columns under the dial.
  const top = cy + 30;
  const cols = DOSHAS.map((d) => {
    const aim = wrap(l(PRACTICE_DIAL[d].aim), 15);
    let y = top + aim.length * 15 + 6;
    const lines = PRACTICE_DIAL[d].lines.map((x) => {
      const ls = wrap(l(x), 16);
      const at = y;
      y += ls.length * 14 + 6;
      return { ls, at };
    });
    return { d, aim, lines, end: y };
  });
  const bottom = Math.max(...cols.map((c) => c.end)) + 6;
  const notes = wrap(l(PRACTICE_DIAL_TEXT.note), 56);
  return (
    <svg viewBox={`0 0 360 ${bottom + 8 + notes.length * 15}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <defs>
        <marker id="dial-arrow" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M1 1L8 5L1 9" fill="none" stroke="var(--sandal-text)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </marker>
      </defs>
      <text x={cx} y="16" textAnchor="middle" style={head}>{l(PRACTICE_DIAL_TEXT.pace).toLocaleUpperCase()}</text>
      <path
        d={`M${f(ax0)} ${f(ay0)}A${R + 12} ${R + 12} 0 0 1 ${f(ax1)} ${f(ay1)}`}
        fill="none" stroke="var(--sandal-text)" strokeWidth="1.4" strokeDasharray="1 4" strokeLinecap="round" markerEnd="url(#dial-arrow)"
      />
      {DOSHAS.map((d, i) => {
        const a0 = 180 + i * 60 + (i ? 1 : 0);
        const a1 = 240 + i * 60 - (i < 2 ? 1 : 0);
        const [mx, my] = polar(cx, cy, (R + r) / 2, (a0 + a1) / 2);
        return (
          <g key={d}>
            <path d={sector(a0, a1)} fill={`var(--${d}-tint)`} stroke={`var(--${d})`} strokeWidth="1.4" />
            <text x={f(mx)} y={f(my - 1)} textAnchor="middle" style={{ ...label, fontSize: 13.5, fill: `var(--${d}-text)` }}>{t(`dosha.${d}`)}</text>
            <text x={f(mx)} y={f(my + 14)} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{l(PRACTICE_DIAL[d].pace)}</text>
          </g>
        );
      })}
      <path d={`M${cx - R - 6} ${cy + 0.5}H${cx + R + 6}`} stroke="var(--line)" strokeWidth="1.5" />
      <text x={cx} y={cy - 40} textAnchor="middle" style={{ ...head, fontSize: 9.5 }}>{l(PRACTICE_DIAL_TEXT.centre).toLocaleUpperCase()}</text>
      {rule.map((ln, k) => (
        <text key={k} x={cx} y={cy - 22 + k * 15} textAnchor="middle" style={{ ...label, fontSize: 13 }}>{ln}</text>
      ))}
      {cols.map(({ d, aim, lines }, i) => {
        const x = 14 + i * 116;
        return (
          <g key={d}>
            <path d={`M${x - 4} ${top - 12}V${bottom - 8}`} stroke={`var(--${d})`} strokeWidth="2.5" strokeLinecap="round" />
            {aim.map((ln, k) => (
              <text key={k} x={x + 4} y={top + k * 15} style={{ ...label, fontSize: 12.5, fill: `var(--${d}-text)` }}>{ln}</text>
            ))}
            {lines.map(({ ls, at }, k) =>
              ls.map((ln, m) => (
                <text key={`${k}-${m}`} x={x + 4} y={at + m * 14} style={{ ...body, fontSize: 11.5 }}>{ln}</text>
              )),
            )}
          </g>
        );
      })}
      {notes.map((ln, i) => (
        <text key={i} x="180" y={bottom + 14 + i * 15} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{ln}</text>
      ))}
    </svg>
  );
}

// ── 16.2 The twelve-position cycle ───────────────────────────────────
export function SuryaCycle({ alt }: DiagramProps) {
  const l = useL();
  const cx = 180;
  const cy = 194;
  const R = 130;
  const S = 54;
  const again = wrap(l(SURYA_CYCLE.again), 20);
  const notes = wrap(l(SURYA_CYCLE.note), 56);
  const H = 376;
  return (
    <svg viewBox={`0 0 360 ${H + notes.length * 15}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="2 5" />
      {SURYA_STEPS.map((_, i) => {
        const a = -90 + (i + 0.5) * 30;
        const [x, y] = polar(cx, cy, R, a);
        return (
          <path key={i} d="M-3 -4.5L2.5 0L-3 4.5" transform={`translate(${f(x)} ${f(y)}) rotate(${a + 90})`}
            fill="none" stroke="var(--sandal-text)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        );
      })}
      {SURYA_STEPS.map((s, i) => {
        const a = -90 + i * 30;
        const [x, y] = polar(cx, cy, R, a);
        // The number sits inside the ring and the breath outside it, each in line with the figure.
        const [nx, ny] = polar(cx, cy, R - 37, a);
        // Beside the figure on the left and right of the ring; above it at the top, below it at the bottom.
        const c = Math.cos(a * RAD);
        const anchor = c > 0.3 ? 'start' : c < -0.3 ? 'end' : 'middle';
        const bx = c > 0.3 ? x + S / 2 + 2 : c < -0.3 ? x - S / 2 - 2 : x;
        const by = anchor !== 'middle' ? y - 2 : y < cy ? y - S / 2 - 10 : y + S / 2 + 6;
        return (
          <g key={i}>
            <circle cx={f(x)} cy={f(y)} r={S / 2 + 1} fill="var(--paper)" />
            <PoseFigure pose={POSES[suryaPose(s.pose, 0)]} x={x - S / 2} y={y - S / 2 - 6} size={S} />
            <circle cx={f(nx)} cy={f(ny)} r="8.5" fill="var(--sandal-tint)" />
            <text x={f(nx)} y={f(ny + 4)} textAnchor="middle" style={{ ...label, fontSize: 11, fill: 'var(--sandal-text)' }}>{i + 1}</text>
            <text x={f(bx)} y={f(by)} textAnchor={anchor} style={{ ...note, fontSize: 12.5, fill: BREATH_TONE[s.breath] }}>
              {l(SURYA_CYCLE.breath[s.breath])}
            </text>
          </g>
        );
      })}
      <text x={cx} y={cy - 8} textAnchor="middle" style={{ ...label, fontSize: 14 }}>{l(SURYA_CYCLE.centre)}</text>
      {again.map((ln, k) => (
        <text key={k} x={cx} y={cy + 10 + k * 15} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{ln}</text>
      ))}
      {notes.map((ln, i) => (
        <text key={i} x="180" y={H + 6 + i * 15} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{ln}</text>
      ))}
    </svg>
  );
}

// ── 16.3 The sequence strips ─────────────────────────────────────────
type Cell = { pose: Pose; mirror: boolean; text: string };
/** One cell for each pose: both sides of a pose share a cell, and the Sun Salutation shows its raised arms. */
export function stripCells(d: Dosha): Cell[] {
  const steps = SEQUENCES[d].steps;
  const cells: Cell[] = [];
  for (let i = 0; i < steps.length; i++) {
    const s = steps[i]!;
    const next = steps[i + 1];
    if (s.side && next && next.pose === s.pose && next.side && next.side !== s.side) {
      cells.push({ pose: stepPose(s, d), mirror: mirrorFor(s.pose, s.side), text: `2 × ${mmss(s.seconds)}` });
      i++;
    } else if (s.pose === 'sun' && s.rounds) {
      cells.push({ pose: stepPose(s, d, 1), mirror: false, text: `${s.rounds} × ${mmss(s.seconds / s.rounds)}` });
    } else {
      cells.push({ pose: stepPose(s, d, s.pose === 'cat-cow' ? 1 : 0), mirror: mirrorFor(s.pose, s.side), text: mmss(s.seconds) });
    }
  }
  return cells;
}

export function SequenceStrips({ alt }: DiagramProps) {
  const l = useL();
  const { t } = useTranslation();
  const PER_ROW = 6;
  const CW = 56;
  const S = 50;
  const RH = S + 18;
  let y = 6;
  const strips = DOSHAS.map((d) => {
    const cells = stripCells(d);
    const rows = Math.ceil(cells.length / PER_ROW);
    const top = y;
    y += 28 + rows * RH + 12;
    const minutes = Math.round(SEQUENCES[d].steps.reduce((a, s) => a + s.seconds, 0) / 60);
    return { d, cells, rows, top, minutes };
  });
  const notes = wrap(l(SEQUENCE_STRIPS.note), 56);
  return (
    <svg viewBox={`0 0 360 ${y + 6 + notes.length * 15}`} role="img" aria-label={alt} style={{ maxWidth: 560, margin: '0 auto' }}>
      {strips.map(({ d, cells, rows, top, minutes }) => (
        <g key={d}>
          <rect x="4" y={top} width="352" height={28 + rows * RH + 4} rx="10" fill={`var(--${d}-tint)`} />
          <text x="14" y={top + 19} style={{ ...label, fontSize: 13, fill: `var(--${d}-text)` }}>
            {t(`dosha.${d}`)}
            <tspan style={{ ...body, fontWeight: 400, fontSize: 12.5 }}> · {l(SEQUENCES[d].title)}</tspan>
          </text>
          <text x="346" y={top + 19} textAnchor="end" style={{ ...note, fontSize: 12 }}>{fill(l(SEQUENCE_STRIPS.minutes), { n: minutes })}</text>
          {cells.map((c, i) => {
            const col = i % PER_ROW;
            const row = Math.floor(i / PER_ROW);
            const x = 12 + col * CW;
            const cy = top + 26 + row * RH;
            return (
              <g key={i}>
                <PoseFigure pose={c.pose} mirror={c.mirror} x={x} y={cy} size={S} halo={`var(--${d}-tint)`} />
                <text x={x + S / 2} y={cy + S + 10} textAnchor="middle" style={{ ...body, fontSize: 10.5 }}>{c.text}</text>
              </g>
            );
          })}
        </g>
      ))}
      {notes.map((ln, i) => (
        <text key={i} x="180" y={y + 8 + i * 15} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{ln}</text>
      ))}
    </svg>
  );
}

// ── 16.4 Breath ratios ───────────────────────────────────────────────
export function BreathRatios({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const saOf = (id: BreathId) => sa(BREATHS[id], l(BREATHS[id].name));
  const X0 = 140;
  const PX = 15;
  const paced = BREATH_ORDER.filter((id) => BREATHS[id].pattern.kind === 'paced');
  const strokes = BREATH_ORDER.filter((id) => BREATHS[id].pattern.kind === 'strokes');
  let y = 10;
  const place = (id: BreathId, min = 34) => {
    const name = wrap(l(BREATHS[id].name), 18);
    const h = Math.max(min, name.length * 14 + (saOf(id) ? 14 : 0) + 8);
    const top = y;
    y += h;
    return { id, name, top, h };
  };
  const rows = paced.map((id) => place(id));
  const axisY = y + 4;
  y = axisY + 30;
  // A strokes row also holds its caption under the bars, so it is as tall as that caption needs.
  const strokeLines = wrap(l(BREATH_RATIOS.strokes), 34);
  const strokeRows = strokes.map((id) => place(id, 6 + 34 + (strokeLines.length - 1) * 14 + 10));
  const notes = wrap(l(BREATH_RATIOS.note), 56);
  const Name = ({ id, name, top }: { id: BreathId; name: string[]; top: number }) => (
    <>
      {name.map((ln, k) => (
        <text key={k} x="10" y={top + 15 + k * 14} style={{ ...label, fontSize: 12 }}>{ln}</text>
      ))}
      {saOf(id) && (
        <text x="10" y={top + 15 + name.length * 14} lang={lang} style={{ ...iast, fontSize: 11.5 }}>{saOf(id)}</text>
      )}
    </>
  );
  return (
    <svg viewBox={`0 0 360 ${y + 10 + notes.length * 15}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      {rows.map(({ id, name, top, h }) => {
        const p = BREATHS[id].pattern;
        if (p.kind !== 'paced') return null;
        const by = top + 4 + (h - 30) / 2;
        const segs = [
          { n: p.in, word: l(BREATH_RATIOS.in), tone: 'indigo' },
          ...(p.hold ? [{ n: p.hold, word: l(BREATH_RATIOS.hold), tone: 'sandal' }] : []),
          // The humming bee breath hums all the way out.
          { n: p.out, word: l(id === 'bhramari' ? BREATH_RATIOS.hum : BREATH_RATIOS.out), tone: 'neem' },
        ];
        let x = X0;
        return (
          <g key={id}>
            <path d={`M6 ${top}H354`} stroke="var(--line)" strokeWidth="1" />
            <Name id={id} name={name} top={top} />
            {segs.map((s, k) => {
              const x0 = x;
              x += s.n * PX;
              return (
                <g key={k}>
                  <rect x={x0 + 1} y={by} width={s.n * PX - 2} height="20" rx="5" fill={`var(--${s.tone}-tint)`} stroke={`var(--${s.tone === 'sandal' ? 'sandal-strong' : s.tone})`} strokeWidth="1.2" />
                  <text x={x0 + (s.n * PX) / 2} y={by + 14} textAnchor="middle" style={{ ...label, fontSize: 11, fill: s.tone === 'sandal' ? 'var(--sandal-text)' : `var(--${s.tone})` }}>
                    {s.word} {s.n}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}
      <path d={`M${X0} ${axisY}H${X0 + 12 * PX}`} stroke={INK} strokeWidth="1" />
      {[0, 2, 4, 6, 8, 10, 12].map((s) => (
        <g key={s}>
          <path d={`M${X0 + s * PX} ${axisY}v4`} stroke={INK} strokeWidth="1" />
          <text x={X0 + s * PX} y={axisY + 15} textAnchor="middle" style={{ ...body, fontSize: 10.5 }}>{s}</text>
        </g>
      ))}
      <text x={X0 - 8} y={axisY + 15} textAnchor="end" style={{ ...note, fontSize: 11 }}>{l(BREATH_RATIOS.seconds)}</text>
      {strokeRows.map(({ id, name, top, h }) => {
        const p = BREATHS[id].pattern;
        if (p.kind !== 'strokes') return null;
        const by = top + 6;
        const gap = 6;
        const restX = X0 + p.count * gap + 8;
        return (
          <g key={id}>
            <path d={`M6 ${top}H354`} stroke="var(--line)" strokeWidth="1" />
            <Name id={id} name={name} top={top} />
            {Array.from({ length: p.count }, (_, k) => (
              <rect key={k} x={X0 + k * gap} y={by} width="3" height="18" rx="1.5" fill="var(--neem)" />
            ))}
            <rect x={restX} y={by} width="60" height="18" rx="5" fill="var(--sandal-tint)" stroke="var(--sandal-strong)" strokeWidth="1.2" />
            <text x={restX + 30} y={by + 13} textAnchor="middle" style={{ ...label, fontSize: 11, fill: 'var(--sandal-text)' }}>{l(BREATH_RATIOS.rest)}</text>
            {strokeLines.map((ln, k) => (
              <text key={k} x={X0} y={by + 34 + k * 14} style={{ ...note, fontSize: 11.5 }}>{ln}</text>
            ))}
            <path d={`M6 ${top + h}H354`} stroke="var(--line)" strokeWidth="1" />
          </g>
        );
      })}
      {notes.map((ln, i) => (
        <text key={i} x="180" y={y + 16 + i * 15} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{ln}</text>
      ))}
    </svg>
  );
}

// ── 16.5 Meditation styles by dosha ──────────────────────────────────
/** The mark for a suggestion: a filled circle for a good fit, an open one for fine, a triangle for take care. */
export function FitMark({ fit, x, y, tone = INK }: { fit: Fit; x: number; y: number; tone?: string }) {
  if (fit === 'good') return <circle cx={x} cy={y} r="7" fill={tone} />;
  if (fit === 'fine') return <circle cx={x} cy={y} r="6.3" fill="none" stroke={tone} strokeWidth="1.8" />;
  return (
    <g>
      <path d={`M${x} ${y - 8}L${x + 8} ${y + 6}H${x - 8}Z`} fill="none" stroke="var(--kumkum)" strokeWidth="1.7" strokeLinejoin="round" />
      <text x={x} y={y + 4.5} textAnchor="middle" style={{ ...label, fontSize: 9, fill: 'var(--kumkum)' }}>!</text>
    </g>
  );
}

export function MeditationStyles({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const { t } = useTranslation();
  const COLX: Record<Dosha, number> = { vata: 216, pitta: 268, kapha: 320 };
  let y = 36;
  const rows = STYLE_ORDER.map((id) => {
    const s = MEDITATION_STYLES[id];
    const name = wrap(l(s.name), 22);
    const skt = sa(s, l(s.name));
    const h = Math.max(40, name.length * 15 + (skt ? 14 : 0) + 12);
    const top = y;
    y += h;
    return { id, s, name, skt, top, h };
  });
  const legendY = y + 24;
  const notes = wrap(l(STYLES_DIAGRAM.note), 56);
  const fits: Fit[] = ['good', 'fine', 'care'];
  return (
    <svg viewBox={`0 0 360 ${legendY + 22 + notes.length * 15}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      {DOSHAS.map((d) => (
        <text key={d} x={COLX[d]} y="24" textAnchor="middle" style={{ ...label, fontSize: 12.5, fill: `var(--${d}-text)` }}>{t(`dosha.${d}`)}</text>
      ))}
      {rows.map(({ id, s, name, skt, top, h }) => {
        const mid = top + h / 2;
        const textTop = mid - ((name.length - 1) * 15 + (skt ? 14 : 0)) / 2 + 4;
        return (
          <g key={id}>
            <path d={`M6 ${top}H354`} stroke="var(--line)" strokeWidth="1" />
            {name.map((ln, k) => (
              <text key={k} x="10" y={textTop + k * 15} style={{ ...label, fontSize: 12.5 }}>{ln}</text>
            ))}
            {skt && <text x="10" y={textTop + name.length * 15} lang={lang} style={{ ...iast, fontSize: 12 }}>{skt}</text>}
            {DOSHAS.map((d) => <FitMark key={d} fit={s.fit[d]} x={COLX[d]} y={mid} tone={`var(--${d})`} />)}
          </g>
        );
      })}
      <path d={`M6 ${y}H354`} stroke="var(--line)" strokeWidth="1" />
      {fits.map((fit, i) => {
        const x = 24 + i * 112;
        return (
          <g key={fit}>
            <FitMark fit={fit} x={x} y={legendY - 4} />
            <text x={x + 14} y={legendY} style={{ ...body, fontSize: 12 }}>{l(FIT_TEXT[fit])}</text>
          </g>
        );
      })}
      {notes.map((ln, i) => (
        <text key={i} x="180" y={legendY + 26 + i * 15} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{ln}</text>
      ))}
    </svg>
  );
}
