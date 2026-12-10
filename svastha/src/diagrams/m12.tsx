/**
 * Module 12 diagrams: the year as a wheel of six seasons, the doshas' yearly tides, the six regimens as tiles, the
 * junction between two seasons, and the seasons of a life as an arc. The wheel, the tides and the arc are also the
 * pictures inside the Season Wheel, Dosha Tides and Seasons of a Life tools, which pass a selection or a marker.
 * Every label comes from content (visuals/m12.ts, time/seasons.ts) or the interface strings.
 */
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha, Season } from '@/content/schema';
import { SEASON_BY_ID } from '@/content/time/seasons';
import { TASTE_BY_ID } from '@/content/visuals/m08';
import {
  DOSHA_TIDE_CURVES, JUNCTION_BAND, LIFE_STAGE_ARC, SEASON_GRID, SEASON_HALF, SEASON_STRENGTH, SEASON_TASTE, TIDES_TEXT, YEAR_WHEEL,
  type Strength,
} from '@/content/visuals/m12';
import { DOSHA_CYCLE, SIX } from '@/engine/seasons';
import { HALF_MONTHS, LIFE_BOUNDS, QUARTER_STEPS, tideLevel } from '@/engine/year';
import { useL, useSanskrit } from '@/app/hooks';
import { deg, ringSegment } from '@/ui/geometry';
import { ink } from '@/art/ink';
import type { DiagramProps } from './registry';
import { head, INK, iast, label, note, wrap } from './kit';

const body = { fontFamily: 'var(--f-body)', fill: INK } as const;
const f = (n: number) => n.toFixed(1);
const DOSHAS: Dosha[] = ['kapha', 'vata', 'pitta'];
/** The half-year's wash: warm for the sun's half, cool for the moon's. */
export const halfWash = (s: Season) => (SEASON_HALF[s] === 'taking' ? 'var(--sandal-tint)' : 'var(--indigo-tint)');

function arcPath(cx: number, cy: number, r: number, a0: number, a1: number) {
  const large = a1 - a0 > Math.PI ? 1 : 0;
  return `M${f(cx + r * Math.cos(a0))} ${f(cy + r * Math.sin(a0))}A${r} ${r} 0 ${large} 1 ${f(cx + r * Math.cos(a1))} ${f(cy + r * Math.sin(a1))}`;
}

function SunMark({ cx, cy, r = 7 }: { cx: number; cy: number; r?: number }) {
  return (
    <g>
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return <path key={i} d={`M${f(cx + (r + 3) * Math.cos(a))} ${f(cy + (r + 3) * Math.sin(a))}L${f(cx + (r + 7) * Math.cos(a))} ${f(cy + (r + 7) * Math.sin(a))}`} stroke="var(--turmeric-strong)" strokeWidth="1.6" strokeLinecap="round" />;
      })}
      <circle cx={cx} cy={cy} r={r} fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1.2" />
    </g>
  );
}

function MoonMark({ cx, cy, r = 9 }: { cx: number; cy: number; r?: number }) {
  // A crescent: the outer arc runs round the left from 60° above to 60° below, the inner arc comes back a little to its right.
  const x = cx + r * 0.5, y0 = cy - r * 0.866, y1 = cy + r * 0.866;
  return <path d={`M${f(x)} ${f(y0)}A${r} ${r} 0 1 0 ${f(x)} ${f(y1)}A${f(r * 0.88)} ${f(r * 0.88)} 0 0 1 ${f(x)} ${f(y0)}Z`} fill="var(--indigo-tint)" stroke="var(--indigo)" strokeWidth="1.4" strokeLinejoin="round" />;
}

// ── 12.1 The year as a wheel ──────────────────────────────────────────
export const WHEEL = { cx: 180, cy: 172, r0: 84, r1: 144, arc: 161, band: 42 } as const;
const BAND_WIDTH: Record<Strength, number> = { high: 32, middling: 20, low: 9 };
/** Each season's segment, clockwise from the top: śiśira first. */
export const segmentAngles = (i: number) => [deg(-90 + i * 60), deg(-30 + i * 60)] as const;

/** The strength band's width at an angle in degrees, swelling and narrowing smoothly between the seasons. */
function bandWidth(a: number) {
  const u = ((((a + 60) / 60) % 6) + 6) % 6;
  const i = Math.floor(u), k = (1 - Math.cos((u - i) * Math.PI)) / 2;
  const w0 = BAND_WIDTH[SEASON_STRENGTH[SIX[i]!]], w1 = BAND_WIDTH[SEASON_STRENGTH[SIX[(i + 1) % 6]!]];
  return w0 + (w1 - w0) * k;
}

function bandPath(cx: number, cy: number) {
  const r0 = WHEEL.band;
  const outer = Array.from({ length: 120 }, (_, k) => {
    const a = -90 + k * 3, r = r0 + bandWidth(a);
    return `${k ? 'L' : 'M'}${f(cx + r * Math.cos(deg(a)))} ${f(cy + r * Math.sin(deg(a)))}`;
  }).join('') + 'Z';
  return `${outer}M${cx + r0} ${cy}A${r0} ${r0} 0 1 0 ${cx - r0} ${cy}A${r0} ${r0} 0 1 0 ${cx + r0} ${cy}Z`;
}

/**
 * The wheel itself: six segments with their names and tastes, the sun's and the moon's arcs, and the strength band.
 * `selected` darkens one segment; `today` marks the season under way with a dot on the rim; `onPick` makes the
 * segments clickable for a pointer (the tool's buttons do the same for the keyboard).
 */
export function YearWheelArt({ selected, today, onPick }: { selected?: Season; today?: Season; onPick?: (s: Season) => void }) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const { cx, cy, r0, r1 } = WHEEL;
  return (
    <g>
      <path d={arcPath(cx, cy, WHEEL.arc, deg(-86), deg(86))} fill="none" stroke="var(--turmeric)" strokeWidth="4" strokeLinecap="round" />
      <path d={arcPath(cx, cy, WHEEL.arc, deg(94), deg(266))} fill="none" stroke="var(--indigo)" strokeWidth="4" strokeLinecap="round" opacity=".75" />
      <SunMark cx={cx + WHEEL.arc} cy={cy} />
      <MoonMark cx={cx - WHEEL.arc} cy={cy} />
      <path d={bandPath(cx, cy)} fillRule="evenodd" fill="var(--sandal)" stroke="var(--sandal-strong)" strokeWidth="1" />
      {SIX.map((s, i) => {
        const [a0, a1] = segmentAngles(i);
        const mid = (a0 + a1) / 2, rm = (r0 + r1) / 2;
        const x = cx + rm * Math.cos(mid), y = cy + rm * Math.sin(mid);
        const info = SEASON_BY_ID[s];
        const on = selected === s;
        return (
          <g key={s} onClick={onPick && (() => onPick(s))} style={onPick ? { cursor: 'pointer' } : undefined}>
            <path
              d={ringSegment(cx, cy, r0, r1, a0, a1)}
              fill={on ? 'var(--turmeric)' : halfWash(s)}
              stroke={on ? INK : 'var(--surface)'}
              strokeWidth={on ? 2 : 2.5}
            />
            <text x={f(x)} y={f(y - 10)} textAnchor="middle" lang={lang} style={{ ...iast, fill: INK, fontSize: 13.5 }}>{sa(info.sa)}</text>
            <text x={f(x)} y={f(y + 5)} textAnchor="middle" style={{ ...label, fontSize: 10.5 }}>{sa(info.sa, l(info.english)) && l(info.english)}</text>
            <text x={f(x)} y={f(y + 19)} textAnchor="middle" style={{ ...note, fontSize: 11, fill: on ? INK : 'var(--ink-muted)' }}>{l(TASTE_BY_ID[SEASON_TASTE[s]].name).toLocaleLowerCase()}</text>
            {today === s && (
              <circle cx={f(cx + (r1 + 8) * Math.cos(mid))} cy={f(cy + (r1 + 8) * Math.sin(mid))} r="4.5" fill="var(--kumkum)" stroke="var(--surface)" strokeWidth="1.5" />
            )}
          </g>
        );
      })}
      <circle cx={cx} cy={cy} r={WHEEL.band - 3} fill="var(--surface)" stroke="var(--line)" />
      {wrap(l(YEAR_WHEEL.centre), 8).map((ln, i, a) => (
        <text key={i} x={cx} y={cy + 4 + (i - (a.length - 1) / 2) * 14} textAnchor="middle" style={{ ...label, fontSize: 12 }}>{ln}</text>
      ))}
    </g>
  );
}

/** The key under the wheel: the two half-years and the strength band. */
export function YearWheelKey({ y }: { y: number }) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const rows = [
    { mark: <SunMark cx={22} cy={y} r={6} />, sa: sa(YEAR_WHEEL.taking), text: l(YEAR_WHEEL.taking.text) },
    { mark: <MoonMark cx={22} cy={y + 30} r={8} />, sa: sa(YEAR_WHEEL.giving), text: l(YEAR_WHEEL.giving.text) },
  ];
  return (
    <g>
      {rows.map((r, i) => (
        <g key={i}>
          {r.mark}
          <text x="44" y={y + 4 + i * 30} style={{ ...body, fontSize: 12.5 }}>
            <tspan lang={lang} style={{ ...iast, fill: INK, fontSize: 13.5 }}>{r.sa}</tspan>
            <tspan dx="6">{r.text}</tspan>
          </text>
        </g>
      ))}
      <path d={`M12 ${y + 62}h20v-8c-8 0-14 3-20 8Z`} fill="var(--sandal)" stroke="var(--sandal-strong)" strokeWidth="1" />
      {wrap(l(YEAR_WHEEL.key), 48).map((ln, i) => (
        <text key={i} x="44" y={y + 62 + i * 15} style={{ ...note, fontSize: 12 }}>{ln}</text>
      ))}
    </g>
  );
}

export function YearWheel({ alt }: DiagramProps) {
  return (
    <svg viewBox="0 0 360 424" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      <YearWheelArt />
      <YearWheelKey y={346} />
    </svg>
  );
}

// ── 12.2 The doshas' tides ───────────────────────────────────────────
export const TIDES = { x0: 64, x1: 352, top: 52, strip: 84, h: 52 } as const;
export const tideX = (pos: number) => TIDES.x0 + (pos / HALF_MONTHS) * (TIDES.x1 - TIDES.x0);
const colW = (TIDES.x1 - TIDES.x0) / 6;

function tidePath(d: Dosha, base: number) {
  const pts = Array.from({ length: 97 }, (_, k) => {
    const pos = (k / 96) * HALF_MONTHS;
    return [tideX(pos), base - tideLevel(d, pos) * TIDES.h] as const;
  });
  const line = pts.map(([x, y], k) => `${k ? 'L' : 'M'}${f(x)} ${f(y)}`).join('');
  return { line, area: `${line}L${f(TIDES.x1)} ${base}L${f(TIDES.x0)} ${base}Z` };
}

/**
 * Three strips, one per dosha, over the six seasons: each curve builds, flares and settles. `pos` (half-months from
 * the start of śiśira) adds a marker; `focus` draws the learner's own dosha a little heavier.
 */
export function TideStripsArt({ pos, focus }: { pos?: number; focus?: Dosha | null }) {
  const { sa, lang } = useSanskrit();
  const { t } = useTranslation();
  const l = useL();
  const bottom = TIDES.top + DOSHAS.length * TIDES.strip;
  const phases = ['builds', 'flares', 'settles'] as const;
  return (
    <g>
      {SIX.map((s, i) => {
        const x = TIDES.x0 + i * colW;
        return (
          <g key={s}>
            <rect x={f(x)} y={TIDES.top - 8} width={f(colW)} height={bottom - TIDES.top + 8} fill={halfWash(s)} opacity=".55" />
            {i > 0 && <path d={`M${f(x)} ${TIDES.top - 8}V${bottom}`} stroke="var(--line)" strokeWidth="1" />}
            <text x={f(x + colW / 2)} y="14" textAnchor="middle" lang={lang} style={{ ...iast, fill: INK, fontSize: 11.5 }}>{sa(SEASON_BY_ID[s].sa)}</text>
            {wrap(sa(SEASON_BY_ID[s].sa, l(SEASON_BY_ID[s].english)) && l(SEASON_BY_ID[s].english), 7).map((ln, k) => (
              <text key={k} x={f(x + colW / 2)} y={27 + k * 10.5} textAnchor="middle" style={{ ...body, fontSize: 9.5, fill: 'var(--ink-muted)' }}>{ln}</text>
            ))}
          </g>
        );
      })}
      {DOSHAS.map((d, i) => {
        const base = TIDES.top + i * TIDES.strip + 56;
        const { line, area } = tidePath(d, base);
        const mine = focus === d;
        return (
          <g key={d} className={`d-${d}`}>
            <path d={`M${TIDES.x0} ${base}H${TIDES.x1}`} stroke="var(--line-strong)" strokeWidth="1" />
            <path d={area} fill="var(--d-tint)" opacity=".85" />
            <path d={line} fill="none" stroke="var(--d)" strokeWidth={mine ? 3.4 : 2.2} strokeLinejoin="round" />
            <text x="4" y={base - 22} style={{ ...label, fontSize: 12.5, fill: 'var(--d-text)' }}>{t(`dosha.${d}`)}</text>
            {mine && <text x="4" y={base - 8} style={{ ...note, fontSize: 11 }}>{l(TIDES_TEXT.yours)}</text>}
          </g>
        );
      })}
      {pos !== undefined && (
        <path d={`M${f(tideX(pos + 0.5))} ${TIDES.top - 8}V${bottom}`} stroke={INK} strokeWidth="1.4" strokeDasharray="4 3" />
      )}
      {DOSHAS.map((d, i) => {
        const base = TIDES.top + i * TIDES.strip + 56;
        return (
          <g key={d} className={`d-${d}`}>
            {phases.map((ph) => {
              const k = SIX.indexOf(DOSHA_CYCLE[d][ph]);
              const halo = { stroke: 'var(--surface)', strokeWidth: 3, paintOrder: 'stroke', strokeLinejoin: 'round' } as const;
              return (
                <text key={ph} x={f(TIDES.x0 + (k + 0.5) * colW)} y={base + 13} textAnchor="middle" style={ph === 'flares' ? { ...label, ...halo, fontSize: 10.5, fill: 'var(--d-text)' } : { ...note, ...halo, fontSize: 10.5 }}>
                  {l(DOSHA_TIDE_CURVES[ph])}
                </text>
              );
            })}
            {pos !== undefined && <circle cx={f(tideX(pos + 0.5))} cy={f(base - tideLevel(d, pos + 0.5) * TIDES.h)} r="4.5" fill="var(--d)" stroke="var(--surface)" strokeWidth="1.5" />}
          </g>
        );
      })}
      <text x={TIDES.x0} y={bottom + 16} style={{ ...note, fontSize: 11 }}>{l(DOSHA_TIDE_CURVES.start)}</text>
      <text x={TIDES.x1} y={bottom + 16} textAnchor="end" style={{ ...note, fontSize: 11 }}>{l(DOSHA_TIDE_CURVES.level)}</text>
    </g>
  );
}

export const TIDES_HEIGHT = TIDES.top + DOSHAS.length * TIDES.strip + 24;

export function DoshaTideCurves({ alt }: DiagramProps) {
  return (
    <svg viewBox={`0 0 360 ${TIDES_HEIGHT}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <TideStripsArt />
    </svg>
  );
}

// ── 12.3 The six regimens ────────────────────────────────────────────
export function SeasonGrid({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const W = 172, H = 168;
  const rows = [['favour', SEASON_GRID.favour], ['do', SEASON_GRID.do], ['ease', SEASON_GRID.ease]] as const;
  return (
    <svg viewBox={`0 0 360 ${3 * (H + 8) + 4}`} role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      {SIX.map((s, i) => {
        const x = 6 + (i % 2) * (W + 4), y = 6 + Math.floor(i / 2) * (H + 8);
        const info = SEASON_BY_ID[s];
        const tile = SEASON_GRID.tiles[s];
        let yy = y + 50;
        return (
          <g key={s}>
            <rect x={x} y={y} width={W} height={H} rx="12" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.1" />
            <path d={`M${x} ${y + 12}a12 12 0 0 1 12-12h${W - 24}a12 12 0 0 1 12 12v22h-${W}Z`} fill={halfWash(s)} />
            <text x={x + 10} y={y + 22} style={{ ...label, fontSize: 13.5 }}>
              {l(info.english)}
              {sa(info.sa, l(info.english)) && <tspan dx="6" lang={lang} style={{ ...iast, fontSize: 12.5 }}>{sa(info.sa, l(info.english))}</tspan>}
            </text>
            {rows.map(([k, name]) => {
              const lines = wrap(l(tile[k]), 26);
              const top = yy;
              yy += 14 + lines.length * 14 + 6;
              return (
                <g key={k}>
                  <text x={x + 10} y={top} style={{ ...head, fontSize: 9.5 }}>{l(name).toLocaleUpperCase()}</text>
                  {lines.map((ln, j) => (
                    <text key={j} x={x + 10} y={top + 15 + j * 14} style={{ ...body, fontSize: 11.5 }}>{ln}</text>
                  ))}
                </g>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
}

// ── 12.4 The junction ────────────────────────────────────────────────
export function JunctionBand({ alt }: DiagramProps) {
  const l = useL();
  const MID = 180, DAY = 10, TOP = 74, LOW = 150;
  const xs = QUARTER_STEPS.map((d) => MID + d * DAY);
  const levelY = (q: number) => LOW - (LOW - TOP) * q;
  // Old habits: full until the first step, then a quarter less at each; new habits the mirror image.
  const stairs = (old: boolean) => {
    let d = `M10 ${levelY(old ? 1 : 0)}`;
    xs.forEach((x, i) => { d += `H${x}V${levelY(old ? 1 - (i + 1) / 4 : (i + 1) / 4)}`; });
    return `${d}H350`;
  };
  return (
    <svg viewBox="0 0 360 236" role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <rect x="10" y="30" width={MID - 10} height="16" rx="4" fill="var(--sandal-tint)" stroke="var(--sandal-strong)" strokeWidth="1" />
      <rect x={MID} y="30" width={350 - MID} height="16" rx="4" fill="var(--neem-tint)" stroke="var(--neem)" strokeWidth="1" />
      <text x="12" y="20" style={{ ...label, fontSize: 13 }}>{l(JUNCTION_BAND.from)}</text>
      <text x="348" y="20" textAnchor="end" style={{ ...label, fontSize: 13 }}>{l(JUNCTION_BAND.to)}</text>
      <rect x={MID - 7 * DAY} y="52" width={14 * DAY} height="138" rx="6" fill="var(--turmeric)" opacity=".16" />
      <rect x={MID - 7 * DAY} y="52" width={14 * DAY} height="138" rx="6" fill="none" stroke="var(--turmeric-strong)" strokeWidth="1.2" strokeDasharray="5 4" />
      <path d={`M${MID} 26V196`} stroke={INK} strokeWidth="1.5" />
      <text x={MID} y="20" textAnchor="middle" style={{ ...note, fontSize: 11 }}>{l(JUNCTION_BAND.boundary)}</text>
      <path d={stairs(true)} fill="none" stroke="var(--sandal-strong)" strokeWidth="3" strokeLinejoin="round" />
      <path d={stairs(false)} fill="none" stroke="var(--neem)" strokeWidth="3" strokeLinejoin="round" />
      {wrap(l(JUNCTION_BAND.old), 14).map((ln, i) => (
        <text key={`o${i}`} x="12" y={TOP + 18 + i * 14} style={{ ...body, fontSize: 11.5, fontWeight: 600, fill: 'var(--sandal-text)' }}>{ln}</text>
      ))}
      {wrap(l(JUNCTION_BAND.new), 14).map((ln, i) => (
        <text key={`n${i}`} x="348" y={TOP + 18 + i * 14} textAnchor="end" style={{ ...body, fontSize: 11.5, fontWeight: 600, fill: 'var(--neem)' }}>{ln}</text>
      ))}
      {xs.map((x, i) => (
        <g key={i}>
          <circle cx={x} cy="170" r="8" fill="var(--surface)" stroke={INK} strokeWidth="1.2" />
          <text x={x} y="174" textAnchor="middle" style={{ ...label, fontSize: 10.5 }}>{i + 1}</text>
        </g>
      ))}
      <text x={MID} y="210" textAnchor="middle" style={{ ...label, fontSize: 12 }}>{l(JUNCTION_BAND.window)}</text>
      <text x={MID} y="228" textAnchor="middle" style={{ ...note, fontSize: 12 }}>{l(JUNCTION_BAND.quarter)}</text>
    </svg>
  );
}

// ── 12.4 The seasons of a life ───────────────────────────────────────
export const LIFE = { x0: 24, x1: 336, base: 176, rise: 112 } as const;
export const lifeX = (age: number) => LIFE.x0 + (age / 100) * (LIFE.x1 - LIFE.x0);
export const lifeY = (age: number) => LIFE.base - LIFE.rise * Math.sin((Math.PI * age) / 100) * 0.9 - 8;

/** A small figure standing at a point: a child, a working adult, or an older person with a stick. */
function Figure({ x, y, kind }: { x: number; y: number; kind: 'child' | 'adult' | 'elder' }) {
  const s = kind === 'child' ? 0.7 : 1;
  const lean = kind === 'elder' ? 3 : 0;
  return (
    <g transform={`translate(${f(x)} ${f(y)}) scale(${s})`}>
      <circle cx={lean} cy="-34" r="5" {...ink} fill="var(--surface)" strokeWidth="1.4" />
      <path d={`M${lean} -29L0 -14M0 -14L-5 0M0 -14L5 0M${lean * 0.6} -25L-7 -18M${lean * 0.6} -25L7 -18`} {...ink} strokeWidth="1.5" />
      {kind === 'elder' && <path d="M7 -18L10 0" {...ink} strokeWidth="1.5" stroke="var(--sandal-strong)" />}
      {kind === 'adult' && <rect x="5" y="-20" width="8" height="7" rx="1.5" {...ink} strokeWidth="1.2" fill="var(--sandal-tint)" />}
    </g>
  );
}

/** The arc of a life with both classics' scales underneath; `age` adds a marker that runs down through the scales. */
export function LifeArcArt({ age }: { age?: number }) {
  const l = useL();
  const gid = useId().replace(/:/g, '');
  const [s1, s2] = LIFE_BOUNDS.sushruta, [c1, c2] = LIFE_BOUNDS.charaka;
  const arc = Array.from({ length: 101 }, (_, a) => `${a ? 'L' : 'M'}${f(lifeX(a))} ${f(lifeY(a))}`).join('');
  const scale = (y: number, name: string, cuts: readonly [number, number], tints: [Dosha, Dosha, Dosha]) => {
    const edges = [0, cuts[0], cuts[1], 100];
    return (
      <g>
        <text x={LIFE.x0} y={y - 6} style={{ ...label, fontSize: 11.5 }}>{name}</text>
        {tints.map((d, i) => (
          <rect key={i} x={f(lifeX(edges[i]!))} y={y} width={f(lifeX(edges[i + 1]!) - lifeX(edges[i]!))} height="10" fill={`var(--${d}-tint)`} stroke={`var(--${d})`} strokeWidth="1" />
        ))}
        {cuts.map((c) => (
          <text key={c} x={f(lifeX(c))} y={y + 23} textAnchor="middle" style={{ ...body, fontSize: 11, fontWeight: 600 }}>{c}</text>
        ))}
      </g>
    );
  };
  return (
    <g>
      <defs>
        <linearGradient id={gid} x1={LIFE.x0} x2={LIFE.x1} y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset={s1 / 100} style={{ stopColor: 'var(--kapha)' }} />
          <stop offset={c1 / 100} style={{ stopColor: 'var(--pitta)' }} />
          <stop offset={c2 / 100} style={{ stopColor: 'var(--pitta)' }} />
          <stop offset={s2 / 100} style={{ stopColor: 'var(--vata)' }} />
        </linearGradient>
      </defs>
      <path d={arc} fill="none" stroke={`url(#${gid})`} strokeWidth="9" strokeLinecap="round" />
      <text x={f(lifeX(11))} y={LIFE.base - 10} style={{ ...label, fontSize: 11.5, fill: 'var(--kapha-text)' }}>{l(LIFE_STAGE_ARC.childhood)}</text>
      <text x={f(lifeX(45))} y={f(lifeY(45) - 46)} textAnchor="middle" style={{ ...label, fontSize: 11.5, fill: 'var(--pitta-text)' }}>{l(LIFE_STAGE_ARC.middle)}</text>
      <text x={f(lifeX(89))} y={LIFE.base - 10} textAnchor="end" style={{ ...label, fontSize: 11.5, fill: 'var(--vata-text)' }}>{l(LIFE_STAGE_ARC.old)}</text>
      <Figure x={lifeX(9)} y={lifeY(9) - 6} kind="child" />
      <Figure x={lifeX(45)} y={lifeY(45) - 6} kind="adult" />
      <Figure x={lifeX(80)} y={lifeY(80) - 6} kind="elder" />
      <path d={`M${LIFE.x0} ${LIFE.base}H${LIFE.x1}`} stroke="var(--line-strong)" strokeWidth="1" />
      {[0, 20, 40, 60, 80, 100].map((a) => (
        <g key={a}>
          <path d={`M${f(lifeX(a))} ${LIFE.base}v4`} stroke="var(--ink-muted)" strokeWidth="1" />
          <text x={f(lifeX(a))} y={LIFE.base + 15} textAnchor="middle" style={{ ...body, fontSize: 10.5, fill: 'var(--ink-muted)' }}>{a}</text>
        </g>
      ))}
      <text x={LIFE.x1 + 4} y={LIFE.base + 4} style={{ ...note, fontSize: 10.5 }}>{l(LIFE_STAGE_ARC.age)}</text>
      {scale(214, l(LIFE_STAGE_ARC.sushruta), [s1, s2], ['kapha', 'pitta', 'vata'])}
      {scale(258, l(LIFE_STAGE_ARC.charaka), [c1, c2], ['kapha', 'pitta', 'vata'])}
      {age !== undefined && (
        <g>
          <path d={`M${f(lifeX(age))} ${f(lifeY(age))}V${272}`} stroke={INK} strokeWidth="1.4" strokeDasharray="4 3" />
          <circle cx={f(lifeX(age))} cy={f(lifeY(age))} r="6.5" fill="var(--surface)" stroke={INK} strokeWidth="2" />
        </g>
      )}
    </g>
  );
}

export const LIFE_HEIGHT = 290;

export function LifeStageArc({ alt }: DiagramProps) {
  return (
    <svg viewBox={`0 0 360 ${LIFE_HEIGHT}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <LifeArcArt />
    </svg>
  );
}
