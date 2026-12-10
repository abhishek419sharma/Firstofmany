/**
 * Module 11 diagrams: the ideal day as a ring over the dosha clock, the classical morning as a strip of pictures, the
 * evening as lamps being lowered, and the learner's own routine as a timeline. Every label comes from content
 * (visuals/m11.ts) or the interface strings.
 */
import type { JSX } from 'react';
import { useTranslation } from 'react-i18next';
import { useL } from '@/app/hooks';
import { EVENING_LAMPS, IDEAL_DAY_RING, MORNING_STRIP, PRACTICE_TEXT, ROUTINE_TEXT, ROUTINE_TIMELINE } from '@/content/visuals/m11';
import { clockBlocks, type ClockBlock } from '@/engine/clock';
import { formatClock } from '@/engine/dates';
import { practicePart, type PracticeId, type RoutineEntry } from '@/engine/routine';
import { useRoutine } from '@/interactives/m11/useRoutine';
import { deg, ringSegment } from '@/ui/geometry';
import { ink } from '@/art/ink';
import { fill } from '@/interactives/m08/shared';
import type { DiagramProps } from './registry';
import { head, INK, label, note, wrap } from './kit';

const body = { fontFamily: 'var(--f-body)', fill: INK } as const;
const f = (n: number) => n.toFixed(1);
/** Midnight at the bottom, noon at the top, time running clockwise, as on the live clock. */
const clockAngle = (min: number) => deg(90 + (min / 1440) * 360);
const span = (b: ClockBlock) => ((b.end - b.start + 1440) % 1440) || 1440;
const at = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;

/** A five-pointed star, for the practices to start with. */
export function starPath(cx: number, cy: number, r: number) {
  return Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r;
    return `${i ? 'L' : 'M'}${f(cx + rr * Math.cos(a))} ${f(cy + rr * Math.sin(a))}`;
  }).join('') + 'Z';
}

// ── 11.1 The ideal day ────────────────────────────────────────────────
export function IdealDayRing({ alt }: DiagramProps) {
  const { t } = useTranslation();
  const l = useL();
  const CX = 180, CY = 178, SUNRISE = 360, SUNSET = 1080;
  const blocks = clockBlocks('simple', SUNRISE, SUNSET);
  const marks = IDEAL_DAY_RING.marks;
  const keyTop = 372;
  const [dx0, dy0] = at(CX, CY, 96, clockAngle(SUNRISE));
  const [dx1, dy1] = at(CX, CY, 96, clockAngle(SUNSET));
  const [sx, sy] = at(CX, CY, 70, clockAngle(SUNRISE));
  const [mx, my] = at(CX, CY, 70, clockAngle(SUNSET));
  return (
    <svg viewBox={`0 0 360 ${keyTop + 22 + marks.length * 22}`} role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      <circle cx={CX} cy={CY} r="96" className="clock-night" />
      <path d={`M${CX} ${CY}L${f(dx0)} ${f(dy0)}A96 96 0 0 1 ${f(dx1)} ${f(dy1)}Z`} className="clock-day" />
      {blocks.map((b) => {
        const [x, y] = at(CX, CY, 117, clockAngle(b.start + span(b) / 2));
        return (
          <g key={b.index}>
            <path d={ringSegment(CX, CY, 100, 134, clockAngle(b.start), clockAngle(b.start + span(b)))} className={`clock-seg d-${b.dosha}`} />
            <text x={x} y={y} textAnchor="middle" dominantBaseline="central" style={{ ...label, fontSize: 12 }}>{t(`dosha.${b.dosha}`)}</text>
          </g>
        );
      })}
      {Array.from({ length: 24 }, (_, h) => {
        const [x0, y0] = at(CX, CY, 135, clockAngle(h * 60));
        const [x1, y1] = at(CX, CY, h % 6 ? 139 : 143, clockAngle(h * 60));
        return <path key={h} d={`M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}`} stroke={INK} strokeWidth={h % 6 ? 1 : 1.6} />;
      })}
      <text x={CX} y={CY - 66} textAnchor="middle" style={{ ...label, fontSize: 11.5, fill: 'var(--ink-muted)' }}>{l(IDEAL_DAY_RING.noon)}</text>
      <text x={CX} y={CY + 76} textAnchor="middle" style={{ ...label, fontSize: 11.5, fill: 'var(--ink-muted)' }}>{l(IDEAL_DAY_RING.midnight)}</text>
      <circle cx={sx} cy={sy - 6} r="7" className="clock-sun" />
      <text x={sx} y={sy + 14} textAnchor="middle" style={{ ...label, fontSize: 11 }}>{l(IDEAL_DAY_RING.sunrise)}</text>
      <path d={`M${f(mx + 2)} ${f(my - 14)}a8 8 0 1 0 6 13 6.5 6.5 0 0 1-6-13Z`} fill="var(--surface)" stroke={INK} strokeWidth="1.3" />
      <text x={mx} y={my + 14} textAnchor="middle" style={{ ...label, fontSize: 11 }}>{l(IDEAL_DAY_RING.sunset)}</text>
      <text x={CX} y={CY} textAnchor="middle" dominantBaseline="central" style={{ ...note, fontSize: 13 }}>{l(IDEAL_DAY_RING.centre)}</text>
      {marks.map((m, i) => {
        const a = clockAngle(m.at);
        const [lx0, ly0] = at(CX, CY, 134, a);
        const [lx1, ly1] = at(CX, CY, 145, a);
        const [x, y] = at(CX, CY, 155, a);
        return (
          <g key={m.id}>
            <path d={`M${f(lx0)} ${f(ly0)}L${f(lx1)} ${f(ly1)}`} stroke={INK} strokeWidth="1.4" />
            <circle cx={x} cy={y} r="10" fill="var(--indigo)" />
            <text x={x} y={y} textAnchor="middle" dominantBaseline="central" style={{ ...label, fontSize: 11, fill: 'var(--on-solid)' }}>{i + 1}</text>
          </g>
        );
      })}
      <text x="16" y={keyTop} style={head}>{l(IDEAL_DAY_RING.key).toUpperCase()}</text>
      {marks.map((m, i) => {
        const y = keyTop + 22 + i * 22;
        return (
          <g key={m.id}>
            <circle cx="25" cy={y - 4} r="9" fill="var(--indigo)" />
            <text x="25" y={y - 4} textAnchor="middle" dominantBaseline="central" style={{ ...label, fontSize: 10.5, fill: 'var(--on-solid)' }}>{i + 1}</text>
            <text x="42" y={y} style={{ ...body, fontSize: 12, fill: 'var(--ink-muted)' }}>{formatClock(m.at)}</text>
            <text x="108" y={y} style={{ ...body, fontSize: 13 }}>{l(m.text)}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ── 11.2 The morning strip ────────────────────────────────────────────
const line = { ...ink, strokeWidth: 1.5 } as const;

/** One small picture per step, drawn round (0, 0) in a box about 60 × 50. */
const MORNING_GLYPH: Record<string, () => JSX.Element> = {
  wake: () => (
    <>
      <path d="M8 -26h22v18H8Z" {...line} fill="var(--indigo-tint)" />
      <path d="M12 -8a7 7 0 0 1 14 0Z" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1" />
      <path d="M-30 -8v28M30 8v12M-30 14h60" {...line} />
      <rect x="-28" y="4" width="58" height="8" rx="2" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.3" />
      <circle cx="-17" cy="-13" r="5.5" {...line} fill="var(--surface)" />
      <path d="M-17 -7l4 11" {...line} />
      <path d="M-12 0h38v5h-38Z" fill="var(--sandal-tint)" stroke="var(--ink)" strokeWidth="1.2" />
    </>
  ),
  elimination: () => (
    <>
      <path d="M-30 22H30" {...line} />
      <path d="M-15 22V-24h30v46" {...line} fill="var(--sandal-tint)" />
      <path d="M-10 -18h20v16h-20ZM-10 4h20v12h-20Z" fill="none" stroke="var(--sandal-strong)" strokeWidth="1.1" />
      <circle cx="9" cy="1" r="2" fill="var(--ink)" />
    </>
  ),
  teeth: () => (
    <>
      <path d="M-28 -10L8 -10" stroke="var(--vata)" strokeWidth="5" strokeLinecap="round" />
      <path d="M8 -14h20v8H8Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.2" />
      <path d="M12 -14v-5M16 -14v-5M20 -14v-5M24 -14v-5" stroke="var(--ink)" strokeWidth="1.2" />
      <path d="M-22 6c0 18 44 18 44 0" fill="none" stroke="var(--turmeric-strong)" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M-22 6v-3M22 6v-3" stroke="var(--turmeric-strong)" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  nasya: () => (
    <>
      <path d="M-24 -26c4 10 6 18 2 26c8 4 14 6 14 10c0 3-6 4-12 3" {...line} />
      <path d="M-10 13c-4 4-4 8 0 11" {...line} />
      <ellipse cx="12" cy="-22" rx="6" ry="8" fill="var(--kumkum-tint)" stroke="var(--ink)" strokeWidth="1.3" />
      <path d="M12 -14V4" stroke="var(--ink)" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M8 12c0-4 4-6 4-8 0 2 4 4 4 8a4 4 0 0 1-8 0Z" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1" />
    </>
  ),
  'oil-pulling': () => (
    <>
      <path d="M-30 2h30a15 11 0 0 1-30 0Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.4" />
      <ellipse cx="-15" cy="2" rx="15" ry="3.5" fill="var(--turmeric)" stroke="var(--ink)" strokeWidth="1.2" />
      <path d="M-4 -2L8 -20" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M24 -14a10 10 0 1 1-12 4" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" />
      <path d="M8 -14l4 4 4-5" fill="none" stroke="var(--indigo)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  abhyanga: () => (
    <>
      <path d="M-30 6c0-6 4-8 10-8h40c6 0 10 4 10 8s-4 8-10 8h-40c-6 0-10-2-10-8Z" fill="var(--sandal-tint)" stroke="var(--ink)" strokeWidth="1.3" />
      <path d="M-8 -6c-2-8 2-14 10-14s12 6 10 14" fill="var(--sandal-tint)" stroke="var(--ink)" strokeWidth="1.3" />
      <path d="M-16 -16a18 9 0 0 1 32 0" fill="none" stroke="var(--indigo)" strokeWidth="1.6" strokeDasharray="3 3" />
      <path d="M13 -21l4 5-6 1" fill="none" stroke="var(--indigo)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 -26c0-4 4-6 4-8 0 2 4 4 4 8a4 4 0 0 1-8 0Z" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1" />
    </>
  ),
  exercise: () => (
    <>
      <circle cx="0" cy="-20" r="5.5" {...line} fill="var(--surface)" />
      <path d="M0 -14l-2 16M-1 -8l-11 8M-1 -8l11 4M-2 2l-11 18M-2 2l11 16" {...line} />
      <path d="M-28 22H28" stroke="var(--line-strong)" strokeWidth="1.2" />
      <path d="M10 -28c0-3 3-5 3-7 0 2 3 4 3 7a3 3 0 0 1-6 0Z" fill="var(--kapha-tint)" stroke="var(--kapha)" strokeWidth="1.1" />
    </>
  ),
  bath: () => (
    <>
      <path d="M-28 -6h32l-4 28h-24Z" fill="var(--indigo-tint)" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M-26 -6c2-12 26-12 28 0" fill="none" stroke="var(--ink)" strokeWidth="1.3" />
      <path d="M-24 2h24" stroke="var(--kapha)" strokeWidth="1.3" />
      <path d="M10 -2h16l-2 16h-12Z" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M26 2c5 0 6 7 0 8" fill="none" stroke="var(--ink)" strokeWidth="1.3" />
      <path d="M14 -10c-2-3 2-4 0-7M21 -10c-2-3 2-4 0-7" fill="none" stroke="var(--ink-muted)" strokeWidth="1.2" strokeLinecap="round" />
    </>
  ),
  breakfast: () => (
    <>
      <path d="M-26 0h52a26 18 0 0 1-52 0Z" fill="var(--sandal-tint)" stroke="var(--ink)" strokeWidth="1.4" />
      <ellipse cx="0" cy="0" rx="26" ry="4.5" fill="var(--turmeric-tint)" stroke="var(--ink)" strokeWidth="1.2" />
      <path d="M-10 -8c-3-4 3-6 0-11M0 -9c-3-4 3-6 0-11M10 -8c-3-4 3-6 0-11" fill="none" stroke="var(--ink-muted)" strokeWidth="1.3" strokeLinecap="round" />
    </>
  ),
};

export function MorningStrip({ alt }: DiagramProps) {
  const l = useL();
  const W = 112, H = 116, GAP = 8;
  const steps = MORNING_STRIP.steps;
  const bottom = 4 + 3 * H + 2 * GAP;
  return (
    <svg viewBox={`0 0 360 ${bottom + 26}`} role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      {steps.map((s, i) => {
        const x = 4 + (i % 3) * (W + GAP), y = 4 + Math.floor(i / 3) * (H + GAP);
        const lines = wrap(l(s.text), 16);
        const Glyph = MORNING_GLYPH[s.id];
        return (
          <g key={s.id} transform={`translate(${x} ${y})`}>
            <rect width={W} height={H} rx="10" fill="var(--surface)" stroke="var(--line-strong)" />
            <circle cx="16" cy="16" r="10" fill="var(--indigo)" />
            <text x="16" y="16" textAnchor="middle" dominantBaseline="central" style={{ ...label, fontSize: 11, fill: 'var(--on-solid)' }}>{i + 1}</text>
            {Glyph && <g transform={`translate(${W / 2} 48)`}><Glyph /></g>}
            <text x={W / 2} y={H - 11 - (lines.length - 1) * 13} textAnchor="middle" style={{ ...label, fontSize: 11.5 }}>
              {lines.map((ln, k) => <tspan key={k} x={W / 2} dy={k ? 13 : 0}>{ln}</tspan>)}
            </text>
          </g>
        );
      })}
      <text x="6" y={bottom + 18} style={{ ...note, fontSize: 12 }}>{l(MORNING_STRIP.source)}</text>
    </svg>
  );
}

// ── 11.3 Lowering the lamps ───────────────────────────────────────────
export function EveningLamps({ alt }: DiagramProps) {
  const l = useL();
  const stops = EVENING_LAMPS.stops;
  const TOP = 52, STEP = 48, LX = 150; // room above for a Devanagari label
  const last = TOP + (stops.length - 1) * STEP;
  return (
    <svg viewBox={`0 0 360 ${last + 50}`} role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      <defs>
        <linearGradient id="lamps-fade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--turmeric-tint)' }} />
          <stop offset="1" style={{ stopColor: 'var(--indigo-tint)' }} />
        </linearGradient>
      </defs>
      <rect x={LX - 26} y={TOP - 34} width="52" height={last - TOP + 52} rx="26" fill="url(#lamps-fade)" />
      <text x={LX} y={TOP - 38} textAnchor="middle" style={{ ...label, fontSize: 11, fill: 'var(--ink-muted)' }}>{l(EVENING_LAMPS.brighter)}</text>
      <text x={LX} y={last + 34} textAnchor="middle" style={{ ...label, fontSize: 11, fill: 'var(--ink-muted)' }}>{l(EVENING_LAMPS.dimmer)}</text>
      <path d={`M112 ${TOP}V${last}`} stroke={INK} strokeWidth="1.4" />
      {stops.map((s, i) => {
        const y = TOP + i * STEP;
        const k = 1 - i / (stops.length - 1);
        const h = 5 + 15 * k, w = 3 + 3 * k;
        return (
          <g key={s.id}>
            <text x="100" y={y + 4.5} textAnchor="end" style={{ ...body, fontSize: 12, fill: 'var(--ink-muted)' }}>{formatClock(s.at)}</text>
            <circle cx="112" cy={y} r="4" fill={INK} />
            {k > 0 && <circle cx={LX} cy={y - 6} r={6 + 14 * k} fill="var(--turmeric)" opacity={0.28 * k} />}
            {k > 0 ? (
              <path d={`M${LX} ${f(y - 3 - h)}q${f(w)} ${f(h * 0.6)} 0 ${f(h)}q${f(-w)} ${f(-h * 0.4)} 0 ${f(-h)}Z`} fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1" />
            ) : (
              <path d={`M${LX} ${y - 4}c-4-5 4-7 0-12s4-7 0-11`} fill="none" stroke="var(--ink-muted)" strokeWidth="1.2" strokeLinecap="round" />
            )}
            <path d={`M${LX - 15} ${y - 1}q15 13 30 0Z`} fill="var(--sandal)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
            <path d={`M${LX + 15} ${y - 1}l6-3`} stroke={INK} strokeWidth="1.3" strokeLinecap="round" />
            <text x="186" y={y + 4.5} style={{ ...body, fontSize: 13 }}>{l(s.text)}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ── 11.4 Your routine as a timeline ───────────────────────────────────
/**
 * The day from waking to sleep as a bar shaded morning, day and evening, with a dot for every practice and a star for
 * each of the three to start with; then, if asked, the practices listed in order with their times.
 */
export function RoutineTimelineView({ items, focus, label: aria, list = true }: { items: readonly RoutineEntry[]; focus: readonly PracticeId[]; label: string; list?: boolean }) {
  const l = useL();
  const wake = items.find((x) => x.id === 'wake')?.at ?? items[0]?.at ?? 390;
  const late = (m: number) => (m < wake ? m + 1440 : m);
  const sleep = late(items.find((x) => x.id === 'sleep')?.at ?? 1350);
  const len = Math.max(60, sleep - wake);
  const X0 = 16, W = 328, Y = 40, H = 16;
  const x = (m: number) => X0 + ((Math.min(sleep, Math.max(wake, late(m))) - wake) / len) * W;
  const clamp = (m: number) => Math.min(sleep, Math.max(wake, m));
  const cuts = [wake, clamp(Math.max(wake, 600)), clamp(Math.max(wake, 1080)), sleep];
  const parts = (['morning', 'day', 'evening'] as const).map((p, i) => ({ p, a: cuts[i]!, b: cuts[i + 1]! }));
  const tint = { morning: 'var(--turmeric-tint)', day: 'var(--sandal-tint)', evening: 'var(--indigo-tint)' } as const;
  const hours: number[] = [];
  for (let h = Math.ceil(wake / 60); h * 60 <= sleep; h++) hours.push(h);
  const focused = new Set(focus);
  const rows: ({ kind: 'part'; part: 'morning' | 'day' | 'evening' } | { kind: 'item'; e: RoutineEntry })[] = [];
  let part: string | null = null;
  for (const e of items) {
    const p = practicePart(e.id);
    if (p !== part) rows.push({ kind: 'part', part: p });
    part = p;
    rows.push({ kind: 'item', e });
  }
  const listTop = 108;
  const height = list ? listTop + rows.length * 20 + 6 : 100;
  const stars = items.filter((e) => focused.has(e.id));
  return (
    <svg viewBox={`0 0 360 ${height}`} role="img" aria-label={aria} style={{ maxWidth: 520, margin: '0 auto' }}>
      {parts.map(({ p, a, b }) => b - a > 0 && (
        <g key={p}>
          <rect x={x(a)} y={Y} width={Math.max(0, x(b) - x(a))} height={H} fill={tint[p]} />
          {x(b) - x(a) > 54 && <text x={(x(a) + x(b)) / 2} y={Y + H + 36} textAnchor="middle" style={{ ...label, fontSize: 11, fill: 'var(--ink-muted)' }}>{l(ROUTINE_TEXT.parts[p])}</text>}
        </g>
      ))}
      <rect x={X0} y={Y} width={W} height={H} fill="none" stroke={INK} strokeWidth="1.2" rx="3" />
      {hours.map((h) => {
        const hx = X0 + ((h * 60 - wake) / len) * W;
        const major = h % 3 === 0;
        return (
          <g key={h}>
            <path d={`M${f(hx)} ${Y + H}v${major ? 6 : 3}`} stroke={INK} strokeWidth="1" />
            {major && <text x={hx} y={Y + H + 18} textAnchor="middle" style={{ ...label, fontSize: 10.5, fill: 'var(--ink-muted)' }}>{h % 24}</text>}
          </g>
        );
      })}
      {items.map((e) => <circle key={e.id} cx={x(e.at)} cy={Y + H / 2} r="3" fill={INK} />)}
      {stars.map((e, i) => {
        // Stars close together alternate between two heights, so they never overlap.
        const lift = i > 0 && x(e.at) - x(stars[i - 1]!.at) < 16 && i % 2 ? 12 : 0;
        return <path key={e.id} d={starPath(x(e.at), Y - 20 - lift, 7)} fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1" />;
      })}
      {list && rows.map((r, i) => {
        const y = listTop + i * 20;
        if (r.kind === 'part') return <text key={`p-${r.part}`} x="16" y={y + 4} style={head}>{l(ROUTINE_TEXT.parts[r.part]).toUpperCase()}</text>;
        const star = focused.has(r.e.id);
        return (
          <g key={r.e.id}>
            {star ? <path d={starPath(24, y, 6.5)} fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1" /> : <circle cx="24" cy={y} r="3" fill={INK} />}
            <text x="38" y={y + 4.5} style={{ ...body, fontSize: 12, fill: 'var(--ink-muted)' }}>{formatClock(r.e.at)}</text>
            <text x="104" y={y + 4.5} style={{ ...body, fontSize: 13, fontWeight: star ? 600 : 400 }}>{l(PRACTICE_TEXT[r.e.id].name)}</text>
          </g>
        );
      })}
    </svg>
  );
}

/** The diagram in Lesson 11.4: the learner's saved routine, or the suggestion for them until they save one. */
export function RoutineTimeline({ alt }: DiagramProps) {
  const l = useL();
  const r = useRoutine();
  const wake = r.items.find((x) => x.id === 'wake')?.at ?? 390;
  const sleep = r.items.find((x) => x.id === 'sleep')?.at ?? 1350;
  const names = r.items.map((e) => `${formatClock(e.at)} ${l(PRACTICE_TEXT[e.id].name)}${r.focus.includes(e.id) ? ` (${l(ROUTINE_TIMELINE.focus)})` : ''}`).join(', ');
  return (
    <div>
      <RoutineTimelineView items={r.items} focus={r.focus} label={`${alt} ${fill(l(ROUTINE_TIMELINE.label), { wake: formatClock(wake), sleep: formatClock(sleep), items: names })}`} />
      <p className="hint center" style={{ margin: '6px 0 0' }}>{l(r.saved ? ROUTINE_TIMELINE.key : ROUTINE_TIMELINE.suggested)}</p>
    </div>
  );
}
