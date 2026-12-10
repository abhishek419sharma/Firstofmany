/**
 * Module 10 diagrams: the modern and classical dosha clocks overlaid, the three-part stomach, Charaka's eight factors
 * as a wheel, incompatible combinations in two columns, and the rules of eating around a place setting. Every label
 * comes from content (visuals/m10.ts) or the interface strings.
 */
import { useTranslation } from 'react-i18next';
import { useL, useSanskrit } from '@/app/hooks';
import type { Dosha } from '@/content/schema';
import { CLOCK_OVERLAY, COMBO_CHART, FACTOR_WHEEL, FACTORS, PLACE_SETTING, STOMACH_DIAGRAM, type ComboGlyph } from '@/content/visuals/m10';
import { clockBlocks, type ClockBlock } from '@/engine/clock';
import { ComboFood, FactorGlyph } from '@/art/factors';
import { deg, ringSegment } from '@/ui/geometry';
import type { DiagramProps } from './registry';
import { head, iast, INK, label, note, wrap } from './kit';

const body = { fontFamily: 'var(--f-body)', fill: INK } as const;
const f = (n: number) => n.toFixed(1);

// ── 10.1 The modern clock and the classical thirds ───────────────────
/** Midnight at the bottom, noon at the top, time running clockwise, as on the live clock. */
const clockAngle = (min: number) => deg(90 + (min / 1440) * 360);
const span = (b: ClockBlock) => ((b.end - b.start + 1440) % 1440) || 1440;
const at = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;

export function ClockOverlay({ alt }: DiagramProps) {
  const { t } = useTranslation();
  const l = useL();
  const CX = 180, CY = 190;
  const SUNRISE = 300, SUNSET = 1170;
  const modern = clockBlocks('simple', 360, 1080);
  const classical = clockBlocks('classical', SUNRISE, SUNSET);
  const ring = (blocks: ClockBlock[], r0: number, r1: number, size: number) =>
    blocks.map((b) => {
      const mid = clockAngle(b.start + span(b) / 2);
      const [x, y] = at(CX, CY, (r0 + r1) / 2, mid);
      return (
        <g key={b.index}>
          <path d={ringSegment(CX, CY, r0, r1, clockAngle(b.start), clockAngle(b.start + span(b)))} className={`clock-seg d-${b.dosha}`} />
          <text x={x} y={y} textAnchor="middle" dominantBaseline="central" style={{ ...label, fontSize: size }}>{t(`dosha.${b.dosha}`)}</text>
        </g>
      );
    });
  const dayLen = SUNSET - SUNRISE;
  const [dx0, dy0] = at(CX, CY, 82, clockAngle(SUNRISE));
  const [dx1, dy1] = at(CX, CY, 82, clockAngle(SUNSET));
  const [sx, sy] = at(CX, CY, 70, clockAngle(SUNRISE));
  const [mx, my] = at(CX, CY, 70, clockAngle(SUNSET));
  return (
    <svg viewBox="0 0 360 452" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      <circle cx={CX} cy={CY} r="82" className="clock-night" />
      <path d={`M${CX} ${CY}L${f(dx0)} ${f(dy0)}A82 82 0 ${dayLen > 720 ? 1 : 0} 1 ${f(dx1)} ${f(dy1)}Z`} className="clock-day" />
      {ring(modern, 128, 164, 12.5)}
      {ring(classical, 88, 124, 11)}
      {Array.from({ length: 24 }, (_, h) => {
        const [x0, y0] = at(CX, CY, 166, clockAngle(h * 60));
        const [x1, y1] = at(CX, CY, h % 6 ? 170 : 174, clockAngle(h * 60));
        return <path key={h} d={`M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}`} stroke={INK} strokeWidth={h % 6 ? 1 : 1.6} />;
      })}
      {[0, 6, 12, 18].map((h) => {
        const [x, y] = at(CX, CY, 50, clockAngle(h * 60));
        return <text key={h} x={x} y={y} textAnchor="middle" dominantBaseline="central" style={{ ...label, fontSize: 12, fill: 'var(--ink-muted)' }}>{h}</text>;
      })}
      <circle cx={sx} cy={sy} r="6" className="clock-sun" />
      <path d={`M${f(mx + 2)} ${f(my - 7)}a7 7 0 1 0 5 12 5.5 5.5 0 0 1-5-12Z`} fill="var(--surface)" stroke={INK} strokeWidth="1.3" />
      <circle cx={CX} cy={CY} r="4" fill={INK} />
      {/* Key */}
      <g transform="translate(18 384)">
        <circle cx="10" cy="0" r="9" fill="none" stroke={INK} strokeWidth="3.2" />
        <circle cx="10" cy="0" r="4" fill="none" stroke="var(--line-strong)" strokeWidth="1" />
        <text x="30" y="4.5" style={{ ...body, fontSize: 12.5 }}>{l(CLOCK_OVERLAY.modern)}</text>
        <circle cx="10" cy="24" r="9" fill="none" stroke="var(--line-strong)" strokeWidth="1" />
        <circle cx="10" cy="24" r="5" fill="none" stroke={INK} strokeWidth="3.2" />
        <text x="30" y="28.5" style={{ ...body, fontSize: 12.5 }}>{l(CLOCK_OVERLAY.classical)}</text>
        <circle cx="10" cy="48" r="6" className="clock-sun" />
        <text x="30" y="52.5" style={{ ...body, fontSize: 12.5 }}>{l(CLOCK_OVERLAY.sunrise)}</text>
        <path d="M172 41a7 7 0 1 0 5 12 5.5 5.5 0 0 1-5-12Z" fill="var(--surface)" stroke={INK} strokeWidth="1.3" />
        <text x="188" y="52.5" style={{ ...body, fontSize: 12.5 }}>{l(CLOCK_OVERLAY.sunset)}</text>
      </g>
    </svg>
  );
}

// ── 10.2 The three-part stomach ───────────────────────────────────────
const STOMACH = 'M88 40C60 40 38 68 38 110C38 196 82 270 150 270C206 270 234 236 234 194C234 166 214 148 196 138C170 124 150 106 142 78C136 56 120 40 104 40Z';

export function ThreePartStomach({ alt }: DiagramProps) {
  const { t } = useTranslation();
  const l = useL();
  const Y1 = 117, Y2 = 194;
  const grains = [[70, 214], [92, 228], [118, 240], [144, 246], [170, 240], [196, 226], [84, 250], [128, 258], [160, 258], [110, 214], [150, 220], [186, 208], [212, 214]];
  const swirl = (x: number, y: number, d: Dosha) => (
    <g key={d}>
      <path d={`M${x - 8} ${y}c0-6 8-8 11-3s-1 9-5 7-2-6 1-5`} fill="none" stroke={`var(--${d})`} strokeWidth="1.8" strokeLinecap="round" />
      <text x={x} y={y + 18} textAnchor="middle" style={{ ...label, fontSize: 11, fill: `var(--${d}-text)` }}>{t(`dosha.${d}`)}</text>
    </g>
  );
  const sideLabel = (x0: number, y: number, title: string, sub?: string) => (
    <g>
      <path d={`M${x0} ${y}H252`} stroke={INK} strokeWidth="1" strokeDasharray="2 2" />
      <text x="258" y={y - (sub ? 8 : 0)} style={{ ...label, fontSize: 12.5 }}>
        {wrap(title, 14).map((ln, k) => <tspan key={k} x="258" dy={k ? 15 : 0}>{ln}</tspan>)}
      </text>
      {sub && (
        <text x="258" y={y - 8 + wrap(title, 14).length * 15} style={{ ...note, fontSize: 11.5 }}>
          {wrap(sub, 16).map((ln, k) => <tspan key={k} x="258" dy={k ? 14 : 0}>{ln}</tspan>)}
        </text>
      )}
    </g>
  );
  return (
    <svg viewBox="0 0 360 340" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      <defs>
        <clipPath id="stomach-clip"><path d={STOMACH} /></clipPath>
      </defs>
      {/* The gullet above, the outlet below right */}
      <path d="M84 6c2 12 2 24 4 34M108 6c-2 12-2 24-4 34" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M226 214c10 2 20-2 26-10M232 186c8 0 14-4 18-10" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
      <g clipPath="url(#stomach-clip)">
        <rect x="30" y="30" width="220" height={Y1 - 30} fill="var(--surface)" />
        <rect x="30" y={Y1} width="220" height={Y2 - Y1} fill="var(--indigo-tint)" />
        <path d={`M30 ${Y1 + 4}c14-6 28 6 42 0s28 6 42 0 28 6 42 0 28 6 42 0 28 6 42 0`} fill="none" stroke="var(--indigo)" strokeWidth="1.3" />
        <rect x="30" y={Y2} width="220" height={90} fill="var(--sandal-tint)" />
        {grains.map(([x, y], k) => <ellipse key={k} cx={x} cy={y} rx="5" ry="2.6" transform={`rotate(${(k * 37) % 70 - 35} ${x} ${y})`} fill="var(--surface)" stroke="var(--sandal-strong)" strokeWidth="1" />)}
        {[[102, 244], [178, 252], [136, 210]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="4" fill="var(--neem-tint)" stroke="var(--neem)" strokeWidth="1" />)}
        {[[80, 236], [154, 232], [200, 240]].map(([x, y], k) => <circle key={k} cx={x} cy={y} r="3.4" fill="var(--turmeric-tint)" stroke="var(--turmeric-strong)" strokeWidth="1" />)}
      </g>
      <path d={`M24 ${Y1}H250`} stroke="var(--kumkum)" strokeWidth="1.6" strokeDasharray="6 4" />
      <path d={`M36 ${Y2}H236`} stroke={INK} strokeWidth="1" strokeDasharray="2 3" />
      <path d={STOMACH} fill="none" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      {swirl(62, 66, 'vata')}{swirl(98, 56, 'pitta')}{swirl(124, 86, 'kapha')}
      {sideLabel(148, 70, l(STOMACH_DIAGRAM.space), l(STOMACH_DIAGRAM.spaceNote))}
      {sideLabel(222, 156, l(STOMACH_DIAGRAM.liquid))}
      {sideLabel(226, 236, l(STOMACH_DIAGRAM.food))}
      <path d="M16 298H44" stroke="var(--kumkum)" strokeWidth="1.6" strokeDasharray="6 4" />
      <text x="52" y="302" style={{ ...body, fontSize: 12.5 }}>{l(STOMACH_DIAGRAM.gauge)}</text>
      <text x="16" y="328" style={{ ...note, fontSize: 12 }}>{l(STOMACH_DIAGRAM.source)}</text>
    </svg>
  );
}

// ── 10.3 The eight factors as a wheel ─────────────────────────────────
export type FactorState = 'unknown' | 'strike' | 'fine' | 'fixed';
const STATE_FILL: Record<FactorState, string> = { unknown: 'var(--surface)', strike: 'var(--kumkum-tint)', fine: 'var(--neem-tint)', fixed: 'var(--neem-tint)' };
const STATE_STROKE: Record<FactorState, string> = { unknown: INK, strike: 'var(--kumkum)', fine: 'var(--neem)', fixed: 'var(--neem)' };

/** The wheel itself, shared with the Eight Factors Wheel interactive, which colours each spoke by its verdict. */
export function FactorWheelArt({ states, hub }: { states?: FactorState[]; hub: string }) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const CX = 180, CY = 200, R = 126;
  return (
    <>
      <circle cx={CX} cy={CY} r="98" fill="none" stroke="var(--line-strong)" strokeWidth="1.2" strokeDasharray="3 5" />
      {FACTORS.map((fc, i) => {
        const a = deg(-90 + i * 45);
        const st = states?.[i] ?? 'unknown';
        const [x0, y0] = at(CX, CY, 40, a);
        const [x1, y1] = at(CX, CY, R - 22, a);
        const [gx, gy] = at(CX, CY, R, a);
        const lines = wrap(l(fc.name), 11);
        // Labels go above the pictures in the top half and at the sides, below them in the bottom half.
        const above = Math.sin(a) < 0.3;
        const ty = above ? gy - 42 - (lines.length - 1) * 14 : gy + 36;
        return (
          <g key={fc.id}>
            <path d={`M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}`} stroke={STATE_STROKE[st]} strokeWidth={st === 'unknown' ? 1.4 : 2.6} strokeLinecap="round" />
            <circle cx={gx} cy={gy} r="22" fill={STATE_FILL[st]} stroke={STATE_STROKE[st]} strokeWidth={st === 'unknown' ? 1.3 : 2} />
            <FactorGlyph id={fc.id} cx={gx} cy={gy} s={12} />
            {st === 'fixed' && <path d={`M${f(gx + 10)} ${f(gy - 20)}l4 4 8-9`} fill="none" stroke="var(--neem)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}
            <text x={gx} y={ty} textAnchor="middle" style={{ ...label, fontSize: 12.5 }}>
              {lines.map((ln, k) => <tspan key={k} x={gx} dy={k ? 14 : 0}>{ln}</tspan>)}
            </text>
            <text x={gx} y={ty + lines.length * 14} textAnchor="middle" style={{ ...iast, fontSize: 11 }} lang={lang}>{sa(fc.sa, l(fc.name))}</text>
          </g>
        );
      })}
      <circle cx={CX} cy={CY} r="38" fill="var(--surface)" stroke={INK} strokeWidth="1.5" />
      <circle cx={CX} cy={CY} r="26" fill="var(--sandal-tint)" stroke={INK} strokeWidth="1" />
      <text x={CX} y={CY} textAnchor="middle" dominantBaseline="central" style={{ ...label, fontSize: 11 }}>{hub}</text>
    </>
  );
}

export function EightFactorWheel({ alt }: DiagramProps) {
  const l = useL();
  return (
    <svg viewBox="0 0 360 420" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      <FactorWheelArt hub={l(FACTOR_WHEEL.hub)} />
      <text x="180" y="410" textAnchor="middle" style={{ ...note, fontSize: 12.5 }}>{l(FACTOR_WHEEL.rim)}</text>
    </svg>
  );
}

// ── 10.4 Incompatible combinations, classical and modern ──────────────
export function CombinationChart({ alt }: DiagramProps) {
  const l = useL();
  const top = 44, rowH = 62, W = 172;
  const card = (x: number, y: number, a: ComboGlyph, b: ComboGlyph, name: string, kind: string | undefined, classical: boolean) => {
    const lines = wrap(name, 14);
    const y0 = y + (kind ? 20 : 31) - (lines.length - 1) * 7;
    return (
      <g>
        <rect x={x} y={y} width={W} height={rowH - 8} rx="10" fill={classical ? 'var(--kumkum-tint)' : 'var(--turmeric-tint)'} stroke={classical ? 'var(--kumkum)' : 'var(--turmeric-strong)'} strokeWidth="1" />
        <ComboFood id={a} cx={x + 17} cy={y + 27} s={11} />
        <text x={x + 32} y={y + 31} textAnchor="middle" style={{ ...label, fontSize: 13, fill: 'var(--ink-muted)' }}>+</text>
        <ComboFood id={b} cx={x + 47} cy={y + 27} s={11} />
        <text x={x + 64} y={y0} style={{ ...label, fontSize: 12.5 }}>
          {lines.map((ln, k) => <tspan key={k} x={x + 64} dy={k ? 14 : 0}>{ln}</tspan>)}
        </text>
        {kind && <text x={x + 64} y={y0 + lines.length * 14 + 1} style={{ ...note, fontSize: 11 }}>{kind}</text>}
      </g>
    );
  };
  const n = Math.max(COMBO_CHART.items.classical.length, COMBO_CHART.items.modern.length);
  const bottom = top + n * rowH + 4;
  return (
    <svg viewBox={`0 0 360 ${bottom + 46}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <rect x="4" y="6" width={W} height="26" rx="13" fill="var(--kumkum)" />
      <text x={4 + W / 2} y="23" textAnchor="middle" style={{ ...head, fill: 'var(--on-solid)', fontSize: 11 }}>{l(COMBO_CHART.classical).toUpperCase()}</text>
      <rect x={356 - W} y="6" width={W} height="26" rx="13" fill="var(--turmeric-text)" />
      <text x={356 - W / 2} y="23" textAnchor="middle" style={{ ...head, fill: 'var(--on-solid)', fontSize: 11 }}>{l(COMBO_CHART.modern).toUpperCase()}</text>
      {COMBO_CHART.items.classical.map((c, i) => <g key={i}>{card(4, top + i * rowH, c.a, c.b, l(c.name), l(c.kind), true)}</g>)}
      {COMBO_CHART.items.modern.map((c, i) => <g key={i}>{card(356 - W, top + i * rowH, c.a, c.b, l(c.name), undefined, false)}</g>)}
      <rect x="4" y={bottom} width="352" height="34" rx="10" fill="var(--paper-sunk)" stroke="var(--line-strong)" strokeWidth="1" />
      <text x="180" y={bottom + 22} textAnchor="middle" style={{ ...label, fontSize: 12.5 }}>{l(COMBO_CHART.research)}</text>
    </svg>
  );
}

// ── 10.5 The rules of eating around a place setting ───────────────────
export function PlaceSetting({ alt }: DiagramProps) {
  const l = useL();
  const CX = 180, CY = 150;
  const rules = PLACE_SETTING.rules;
  const legendTop = 310;
  return (
    <svg viewBox={`0 0 360 ${legendTop + rules.length * 22 + 26}`} role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      {/* The mat */}
      <rect x="34" y="36" width="292" height="242" rx="18" fill="var(--sandal-tint)" stroke={INK} strokeWidth="1.4" />
      {/* Steam: the food is warm */}
      <path d="M166 84c-4-5 4-7 0-12M180 82c-4-5 4-7 0-12M194 84c-4-5 4-7 0-12" fill="none" stroke="var(--ink-muted)" strokeWidth="1.5" strokeLinecap="round" />
      {/* The plate: rice, dal and greens, with room to spare */}
      <circle cx={CX} cy={CY} r="60" fill="var(--surface)" stroke={INK} strokeWidth="1.6" />
      <circle cx={CX} cy={CY} r="46" fill="none" stroke="var(--line-strong)" strokeWidth="1" />
      <path d="M150 152c0-18 32-22 38-2 2 10-8 16-20 16s-18-4-18-14Z" fill="var(--paper-sunk)" stroke={INK} strokeWidth="1.2" />
      <circle cx="202" cy="136" r="13" fill="var(--turmeric-tint)" stroke={INK} strokeWidth="1.2" />
      <path d="M190 176c6-6 16-6 22 0" fill="none" stroke="var(--neem)" strokeWidth="5" strokeLinecap="round" />
      {/* Spoon */}
      <path d="M256 160v40" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <ellipse cx="256" cy="152" rx="5" ry="8" fill="var(--surface)" stroke={INK} strokeWidth="1.3" />
      {/* A cup of warm water */}
      <path d="M284 58h22l-3 30h-16Z" fill="var(--surface)" stroke={INK} strokeWidth="1.3" />
      <path d="M290 52c-3-4 3-6 0-10M300 52c-3-4 3-6 0-10" fill="none" stroke="var(--ink-muted)" strokeWidth="1.2" strokeLinecap="round" />
      {/* A flower: a pleasant place */}
      <path d="M62 86V64" stroke="var(--neem)" strokeWidth="1.6" />
      <circle cx="62" cy="58" r="7" fill="var(--kumkum-tint)" stroke="var(--kumkum)" strokeWidth="1.2" />
      <path d="M54 86h16l-2 14h-12Z" fill="var(--surface)" stroke={INK} strokeWidth="1.2" />
      {/* A little ghee */}
      <path d="M50 226h24v4a12 9 0 0 1-24 0Z" fill="var(--turmeric-tint)" stroke={INK} strokeWidth="1.2" />
      {/* The phone, face down and crossed out */}
      <rect x="282" y="208" width="28" height="42" rx="5" fill="var(--paper-sunk)" stroke={INK} strokeWidth="1.3" transform="rotate(-10 296 229)" />
      <path d="M280 212l32 34M312 212l-32 34" stroke="var(--kumkum)" strokeWidth="2.2" strokeLinecap="round" />
      {/* Numbered rules round the plate */}
      {rules.map((_, i) => {
        const [x, y] = at(CX, CY, 98, deg(-90 + i * 36));
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="10" fill="var(--indigo)" />
            <text x={x} y={y} textAnchor="middle" dominantBaseline="central" style={{ ...label, fontSize: 11, fill: 'var(--on-solid)' }}>{i + 1}</text>
          </g>
        );
      })}
      {/* Key */}
      {rules.map((r, i) => {
        const y = legendTop + i * 22;
        return (
          <g key={i}>
            <circle cx="24" cy={y} r="9" fill="var(--indigo)" />
            <text x="24" y={y} textAnchor="middle" dominantBaseline="central" style={{ ...label, fontSize: 10.5, fill: 'var(--on-solid)' }}>{i + 1}</text>
            <text x="40" y={y + 4.5} style={{ ...body, fontSize: 13 }}>{l(r)}</text>
          </g>
        );
      })}
      <text x="16" y={legendTop + rules.length * 22 + 10} style={{ ...note, fontSize: 12 }}>{l(PLACE_SETTING.source)}</text>
    </svg>
  );
}
