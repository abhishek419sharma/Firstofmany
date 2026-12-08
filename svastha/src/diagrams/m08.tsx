/**
 * Module 8 diagrams: the six tastes on a wheel of elements, the taste–dosha grid, the potency thermometer, a food's
 * journey from taste to after-effect, and the thali seen from above. Every label comes from content
 * (visuals/m08.ts); none of them loads the food database.
 */
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { useL } from '@/app/hooks';
import type { Dosha } from '@/content/schema';
import type { Taste } from '@/content/foods/types';
import { ELEMENT_BY_ID, type ElementId } from '@/content/visuals/m02';
import {
  DIGESTION_DIAGRAM, JOURNEY_STAGES, MATRIX_DIAGRAM, TASTE_BY_ID, TASTE_CARDS, THALI_DIAGRAM, THERMO_BANDS, THERMO_DIAGRAM,
  WHEEL_DIAGRAM, type ThaliBowl,
} from '@/content/visuals/m08';
import { TASTE_EFFECT } from '@/engine/food';
import { FLAME_INNER, FLAME_OUTER } from '@/art/flame';
import { Yantra } from '@/art/symbols';
import { TASTE_TONE, TasteGlyph } from '@/art/tastes';
import type { DiagramProps } from './registry';
import { iast, INK, label, note, wrap } from './kit';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
const ELEMENT_ORDER: ElementId[] = ['earth', 'water', 'fire', 'air', 'space'];
const body = { fontFamily: 'var(--f-body)', fill: 'var(--ink-muted)' } as const;
const f = (n: number) => n.toFixed(1);
const polar = (cx: number, cy: number, r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
};
/** An arc of radius r from angle a to angle b (degrees, clockwise), as a path. */
function arc(cx: number, cy: number, r: number, a: number, b: number) {
  const [x0, y0] = polar(cx, cy, r, a);
  const [x1, y1] = polar(cx, cy, r, b);
  return `M${f(x0)} ${f(y0)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${f(x1)} ${f(y1)}`;
}

// ── 8.1 The six tastes on a wheel of elements ─────────────────────────
export function TasteWheelElements({ alt }: DiagramProps) {
  const l = useL();
  const CX = 180, CY = 200, R = 128, R0 = 40;
  const wedge = (i: number) => {
    const a = -120 + i * 60, b = a + 60;
    const [x0, y0] = polar(CX, CY, R0, a);
    const [x1, y1] = polar(CX, CY, R, a);
    const [x2, y2] = polar(CX, CY, R, b);
    const [x3, y3] = polar(CX, CY, R0, b);
    return `M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}A${R} ${R} 0 0 1 ${f(x2)} ${f(y2)}L${f(x3)} ${f(y3)}A${R0} ${R0} 0 0 0 ${f(x0)} ${f(y0)}Z`;
  };
  return (
    <svg viewBox="0 0 360 456" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      <text x={CX} y="50" textAnchor="middle" style={{ ...note, fontSize: 12.5, fill: INK }}>{l(WHEEL_DIAGRAM.heaviest)}</text>
      <path d={`M${CX} 56V${CY - R - 3}`} stroke="var(--ink-muted)" strokeWidth="1" strokeDasharray="2 3" />
      {TASTE_CARDS.map((t, i) => {
        const tone = TASTE_TONE[t.id];
        const [px, py] = polar(CX, CY, 86, -90 + i * 60);
        return (
          <g key={t.id}>
            <path d={wedge(i)} fill={tone.fill} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
            <text x={px} y={py - 14} textAnchor="middle" style={{ ...label, fontSize: 14, fill: tone.text }}>{l(t.name)}</text>
            <text x={px} y={py + 1} textAnchor="middle" style={{ ...iast, fontSize: 12 }} lang="sa-Latn">{t.sa.iast}</text>
            <Yantra id={t.elements[0]} cx={px - 14} cy={py + 20} r={9} sw={1.2} />
            <text x={px} y={py + 24} textAnchor="middle" style={{ ...label, fontSize: 11, fill: 'var(--ink-muted)' }}>+</text>
            <Yantra id={t.elements[1]} cx={px + 14} cy={py + 20} r={9} sw={1.2} />
          </g>
        );
      })}
      <circle cx={CX} cy={CY} r={R0} fill="var(--surface)" stroke={INK} strokeWidth="1.3" />
      <text x={CX} y={CY - 2} textAnchor="middle" style={{ ...label, fontSize: 11.5 }}>{l(WHEEL_DIAGRAM.hub)}</text>
      <text x={CX} y={CY + 13} textAnchor="middle" style={{ ...iast, fontSize: 11 }} lang="sa-Latn">{WHEEL_DIAGRAM.hubSa.iast}</text>
      {/* Warming: sour, salty, pungent. Lightening and drying: pungent, bitter, astringent. */}
      <path d={arc(CX, CY, R + 9, -57, 117)} fill="none" stroke="var(--pitta)" strokeWidth="4" strokeLinecap="round" />
      <path d={arc(CX, CY, R + 18, 63, 237)} fill="none" stroke="var(--ink-muted)" strokeWidth="2.4" strokeDasharray="5 4" strokeLinecap="round" />
      <path d="M20 372H44" stroke="var(--pitta)" strokeWidth="4" strokeLinecap="round" />
      <text x="54" y="376" style={{ ...body, fill: INK, fontSize: 12.5 }}>{l(WHEEL_DIAGRAM.warming)}</text>
      <path d="M20 394H44" stroke="var(--ink-muted)" strokeWidth="2.4" strokeDasharray="5 4" strokeLinecap="round" />
      <text x="54" y="398" style={{ ...body, fill: INK, fontSize: 12.5 }}>{l(WHEEL_DIAGRAM.drying)}</text>
      {ELEMENT_ORDER.map((id, i) => {
        const x = 36 + i * 72;
        return (
          <g key={id}>
            <Yantra id={id} cx={x} cy={424} r={10} sw={1.2} />
            <text x={x} y="450" textAnchor="middle" style={{ ...label, fontWeight: 500, fontSize: 12 }}>{l(ELEMENT_BY_ID[id].name)}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ── 8.2 Which tastes calm and raise each dosha ────────────────────────
function Arrow({ x, y, up, colour }: { x: number; y: number; up: boolean; colour: string }) {
  const d = up ? `M${x} ${y + 9}V${y - 8}M${x - 6} ${y - 2}L${x} ${y - 8}L${x + 6} ${y - 2}` : `M${x} ${y - 9}V${y + 8}M${x - 6} ${y + 2}L${x} ${y + 8}L${x + 6} ${y + 2}`;
  return <path d={d} fill="none" stroke={colour} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />;
}

export function TasteDoshaMatrix({ alt }: DiagramProps) {
  const { t } = useTranslation();
  const l = useL();
  const COL = [196, 258, 320];
  const rowY = (i: number) => 64 + i * 44;
  return (
    <svg viewBox="0 0 360 372" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      {DOSHAS.map((d, j) => (
        <g key={d}>
          <rect x={COL[j]! - 29} y="6" width="58" height={rowY(5) + 30} rx="10" fill={`var(--${d}-tint)`} opacity=".55" />
          <text x={COL[j]} y="28" textAnchor="middle" style={{ ...label, fontSize: 14, fill: `var(--${d}-text)` }}>{t(`dosha.${d}`)}</text>
        </g>
      ))}
      {TASTE_CARDS.map((card, i) => {
        const y = rowY(i);
        const tone = TASTE_TONE[card.id];
        return (
          <g key={card.id}>
            {i > 0 && <path d={`M8 ${y - 22}H352`} stroke="var(--line)" strokeWidth="1" />}
            <TasteGlyph taste={card.id} cx={22} cy={y} r={10} />
            <text x="42" y={y - 2} style={{ ...label, fontSize: 14, fill: tone.text }}>{l(card.name)}</text>
            <text x="42" y={y + 14} style={{ ...iast, fontSize: 12 }} lang="sa-Latn">{card.sa.iast}</text>
            {DOSHAS.map((d, j) => {
              const up = TASTE_EFFECT[card.id][d] > 0;
              return (
                <g key={d}>
                  <rect x={COL[j]! - 22} y={y - 15} width="44" height="30" rx="8" fill={up ? 'var(--kumkum-tint)' : 'var(--neem-tint)'} stroke={up ? 'var(--kumkum)' : 'var(--neem)'} strokeWidth="1" />
                  <Arrow x={COL[j]!} y={y} up={up} colour={up ? 'var(--kumkum)' : 'var(--neem)'} />
                </g>
              );
            })}
          </g>
        );
      })}
      <g transform="translate(0 4)">
        <Arrow x={22} y={rowY(6) - 6} up={false} colour="var(--neem)" />
        <text x="34" y={rowY(6) - 2} style={{ ...label, fontSize: 12.5 }}>{l(MATRIX_DIAGRAM.calms)}</text>
        <Arrow x={108} y={rowY(6) - 6} up colour="var(--kumkum)" />
        <text x="120" y={rowY(6) - 2} style={{ ...label, fontSize: 12.5 }}>{l(MATRIX_DIAGRAM.raises)}</text>
        <text x="8" y={rowY(6) + 20} style={{ ...note, fontSize: 12.5 }}>
          {wrap(l(MATRIX_DIAGRAM.legend), 54).map((ln, k) => <tspan key={k} x="8" dy={k ? 15 : 0}>{ln}</tspan>)}
        </text>
      </g>
    </svg>
  );
}

// ── 8.3 The potency thermometer ───────────────────────────────────────
const BAND_WASH: Record<number, string> = { 2: 'var(--kumkum-tint)', 1: 'var(--pitta-tint)', 0: 'var(--paper-sunk)', [-1]: 'var(--kapha-tint)', [-2]: 'var(--indigo-tint)' };

/** A line of food names with each star drawn in turmeric. */
function Starred({ text, x, dy }: { text: string; x: number; dy: number }) {
  const parts = text.split('★');
  return (
    <tspan x={x} dy={dy}>
      {parts.map((p, i) => (
        <tspan key={i}>
          {p}
          {i < parts.length - 1 && <tspan style={{ fill: 'var(--turmeric-strong)', fontStyle: 'normal' }}>★</tspan>}
        </tspan>
      ))}
    </tspan>
  );
}

export function ViryaThermometer({ alt }: DiagramProps) {
  const l = useL();
  const grad = useId().replace(/:/g, '');
  const TOP = 34, BAND = 74;
  const stars = THERMO_BANDS.flatMap((b) => b.foods.filter((x) => x.star).map((x) => ({ name: l(x.name), star: l(x.star) })));
  // Foods that share a note are listed together: "Sesame, Fish: sweet, yet heating".
  const notes = [...new Set(stars.map((s) => s.star))].map((s) => `${stars.filter((x) => x.star === s).map((x) => x.name).join(', ')}: ${s}`);
  return (
    <svg viewBox="0 0 360 486" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      <defs>
        <linearGradient id={grad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--kumkum)' }} />
          <stop offset=".3" style={{ stopColor: 'var(--pitta)' }} />
          <stop offset=".5" style={{ stopColor: 'var(--sandal)' }} />
          <stop offset=".75" style={{ stopColor: 'var(--kapha)' }} />
          <stop offset="1" style={{ stopColor: 'var(--indigo)' }} />
        </linearGradient>
      </defs>
      <text x="52" y="22" textAnchor="middle" style={{ ...label, fontSize: 13, fill: 'var(--kumkum)' }}>{l(THERMO_DIAGRAM.hot)}</text>
      {THERMO_BANDS.map((b, k) => {
        const y = TOP + k * BAND;
        const lines = wrap(b.foods.map((x) => l(x.name) + (x.star ? '\u00a0★' : '')).join(', '), 38);
        return (
          <g key={b.level}>
            <rect x="80" y={y + 2} width="276" height={BAND - 4} rx="10" fill={BAND_WASH[b.level]} />
            <path d={`M66 ${y + BAND / 2}H78`} stroke={INK} strokeWidth="1.2" />
            <text x="92" y={y + 22} style={{ ...label, fontSize: 13.5 }}>{l(b.name)}</text>
            <text x="92" y={y + 40} style={{ ...body, fill: INK, fontSize: 12.5 }}>
              {lines.map((ln, i) => <Starred key={i} text={ln} x={92} dy={i ? 15 : 0} />)}
            </text>
          </g>
        );
      })}
      <rect x="40" y={TOP - 6} width="24" height={BAND * 5 + 14} rx="12" fill="var(--surface)" stroke={INK} strokeWidth="1.5" />
      <rect x="46" y={TOP} width="12" height={BAND * 5 + 14} rx="6" fill={`url(#${grad})`} />
      <circle cx="52" cy={TOP + BAND * 5 + 26} r="22" fill="var(--indigo)" stroke={INK} strokeWidth="1.5" />
      <circle cx="45" cy={TOP + BAND * 5 + 19} r="5" fill="var(--surface)" opacity=".35" />
      <text x="52" y={TOP + BAND * 5 + 66} textAnchor="middle" style={{ ...label, fontSize: 13, fill: 'var(--indigo)' }}>{l(THERMO_DIAGRAM.cold)}</text>
      <text x="92" y={TOP + BAND * 5 + 24} style={{ ...label, fontSize: 12.5 }}>
        <tspan style={{ fill: 'var(--turmeric-strong)' }}>★ </tspan>
        {l(THERMO_DIAGRAM.star)}
      </text>
      <text x="92" y={TOP + BAND * 5 + 42} style={{ ...note, fontSize: 12, fill: INK }}>
        {notes.map((n, i) => <tspan key={i} x="92" dy={i ? 15 : 0}>{n}</tspan>)}
      </text>
    </svg>
  );
}

// ── 8.4 From taste to after-effect ────────────────────────────────────
function StageIcon({ i, cx, cy }: { i: number; cx: number; cy: number }) {
  if (i === 0) {
    return (
      <g>
        <path d={`M${cx - 30} ${cy - 18}q30 -16 60 0`} fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        <path d={`M${cx - 20} ${cy - 16}h40v8c0 22-10 34-20 34s-20-12-20-34Z`} fill="var(--kumkum-tint)" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
        <path d={`M${cx} ${cy - 12}v20`} stroke="var(--kumkum)" strokeWidth="1.2" strokeLinecap="round" />
        <TasteGlyph taste="sweet" cx={cx + 26} cy={cy + 18} r={7} />
      </g>
    );
  }
  if (i === 1) {
    return (
      <g>
        <path d={`M${cx - 26} ${cy - 20}c-6 22 2 42 26 42s32-20 26-42Z`} fill="var(--sandal-tint)" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
        <g transform={`translate(${cx} ${cy + 16}) scale(.62)`}>
          <path d={FLAME_OUTER} fill="var(--pitta)" stroke="var(--kumkum)" strokeWidth="1.6" />
          <path d={FLAME_INNER} fill="var(--turmeric)" />
        </g>
      </g>
    );
  }
  return (
    <g>
      {[30, 23, 16, 9].map((r, k) => (
        <circle key={r} cx={cx} cy={cy} r={r} fill={['var(--sandal-tint)', 'var(--kumkum-tint)', 'var(--kapha-tint)', 'var(--turmeric-tint)'][k]} stroke={INK} strokeWidth="1.2" />
      ))}
    </g>
  );
}

export function DigestionTimeline({ alt }: DiagramProps) {
  const l = useL();
  const PX = [5, 130, 255];
  const prabhava = wrap(l(DIGESTION_DIAGRAM.prabhava), 44);
  /** The cards grow to fit the longest "when" line; everything below moves down with them. */
  const whenLines = Math.max(...JOURNEY_STAGES.map((s) => wrap(l(s.when), 15).length));
  const cardH = 142 + whenLines * 13;
  const dy = cardH - 168;
  return (
    <svg viewBox={`0 0 360 ${336 + dy + (prabhava.length - 1) * 15}`} role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      {JOURNEY_STAGES.map((s, i) => {
        const x = PX[i]!;
        const when = wrap(l(s.when), 15);
        return (
          <g key={s.id}>
            <rect x={x} y="6" width="100" height={cardH} rx="12" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.1" />
            <StageIcon i={i} cx={x + 50} cy={56} />
            <text x={x + 50} y="112" textAnchor="middle" style={{ ...label, fontSize: 14 }}>{l(s.name)}</text>
            <text x={x + 50} y="128" textAnchor="middle" style={{ ...iast, fontSize: 12.5 }} lang="sa-Latn">{s.sa.iast}</text>
            <text x={x + 50} y="146" textAnchor="middle" style={{ ...note, fontSize: 11.5, fill: INK }}>
              {when.map((ln, k) => <tspan key={k} x={x + 50} dy={k ? 13 : 0}>{ln}</tspan>)}
            </text>
            {i < 2 && <path d={`M${x + 104} 60H${x + 124}M${x + 118} 54L${x + 125} 60L${x + 118} 66`} fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />}
          </g>
        );
      })}
      <path d={`M305 ${6 + cardH}V${192 + dy}`} stroke="var(--ink-muted)" strokeWidth="1.2" strokeDasharray="3 3" />
      <g transform={`translate(0 ${dy})`}>
      <rect x="5" y="192" width="350" height="92" rx="12" fill="var(--paper-sunk)" />
      {DIGESTION_DIAGRAM.rules.map((r, k) => {
        const y = 216 + k * 26;
        const tone = TASTE_TONE[r.to as Taste];
        return (
          <g key={r.to}>
            <text x="214" y={y + 4} textAnchor="end" style={{ ...label, fontWeight: 500, fontSize: 12.5 }}>{l(r.from)}</text>
            <path d={`M222 ${y}H252M246 ${y - 5}L253 ${y}L246 ${y + 5}`} fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="262" y={y - 11} width="76" height="22" rx="11" fill={tone.fill} stroke={tone.edge} strokeWidth="1" />
            <text x="300" y={y + 4} textAnchor="middle" style={{ ...label, fontSize: 12.5, fill: tone.text }}>{l(DIGESTION_DIAGRAM.vipakaNames[r.to])}</text>
          </g>
        );
      })}
      <path d="M22 296l3.5 7 7.7 1.1-5.6 5.4 1.3 7.6-6.9-3.6-6.9 3.6 1.3-7.6-5.6-5.4 7.7-1.1Z" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1" strokeLinejoin="round" />
      <text x="42" y="309" style={{ ...label, fontWeight: 500, fontSize: 12.5 }}>
        {prabhava.map((ln, k) => <tspan key={k} x="42" dy={k ? 15 : 0}>{ln}</tspan>)}
      </text>
      <text x="42" y={326 + (prabhava.length - 1) * 15} style={{ ...iast, fontSize: 12 }} lang="sa-Latn">{DIGESTION_DIAGRAM.prabhavaSa.iast}</text>
      </g>
    </svg>
  );
}

// ── 8.5 The thali from above ──────────────────────────────────────────
const BOWL_FOOD = ['var(--turmeric)', 'var(--neem)', 'var(--surface)', 'var(--neem-tint)', 'var(--kumkum)', 'var(--sandal-tint)'];

function TastePills({ tastes, x, y }: { tastes: Taste[]; x: number; y: number }) {
  const l = useL();
  let cx = x;
  return (
    <g>
      {tastes.map((tt) => {
        const name = l(TASTE_BY_ID[tt].name).toLocaleLowerCase();
        const w = name.length * 6.4 + 14;
        const g = (
          <g key={tt}>
            <rect x={cx} y={y - 12} width={w} height="17" rx="8.5" fill={TASTE_TONE[tt].fill} stroke={TASTE_TONE[tt].edge} strokeWidth=".9" />
            <text x={cx + w / 2} y={y + 0.5} textAnchor="middle" style={{ ...label, fontSize: 11, fill: TASTE_TONE[tt].text }}>{name}</text>
          </g>
        );
        cx += w + 5;
        return g;
      })}
    </g>
  );
}

export function ThaliAnatomy({ alt }: DiagramProps) {
  const l = useL();
  const CX = 180, CY = 140, PLATE = 100;
  const items: ThaliBowl[] = [THALI_DIAGRAM.centre, ...THALI_DIAGRAM.bowls, THALI_DIAGRAM.drink];
  return (
    <svg viewBox="0 0 360 512" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      {/* The six tastes ringed round the plate, each ticked */}
      {TASTE_CARDS.map((t, i) => {
        const [x, y] = polar(CX, CY, PLATE + 20, -90 + i * 60 + 30);
        return (
          <g key={t.id}>
            <circle cx={x} cy={y} r="12" fill="var(--surface)" stroke={TASTE_TONE[t.id].edge} strokeWidth="1.2" />
            <TasteGlyph taste={t.id} cx={x} cy={y} r={7.5} />
            <path d={`M${f(x + 6)} ${f(y - 13)}l3 3 6-7`} fill="none" stroke="var(--neem)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        );
      })}
      {/* The plate */}
      <circle cx={CX} cy={CY} r={PLATE} fill="var(--paper-sunk)" stroke={INK} strokeWidth="1.6" />
      <circle cx={CX} cy={CY} r={PLATE - 9} fill="none" stroke="var(--line-strong)" strokeWidth="1" />
      {/* Centre: two chapatis and a mound of rice */}
      <circle cx={CX - 12} cy={CY + 2} r="20" fill="var(--sandal-tint)" stroke="var(--sandal-strong)" strokeWidth="1.2" />
      <circle cx={CX - 6} cy={CY - 4} r="20" fill="var(--sandal-tint)" stroke="var(--sandal-strong)" strokeWidth="1.2" />
      {[[-12, -10], [-2, 2], [-14, 6], [2, -14]].map(([dx, dy], k) => <circle key={k} cx={CX + dx!} cy={CY + dy!} r="1.8" fill="var(--sandal-strong)" opacity=".7" />)}
      <path d={`M${CX + 2} ${CY + 18}c2-22 34-22 36 0Z`} fill="var(--surface)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />
      {[[12, 10], [20, 6], [27, 11], [17, 14], [24, 15]].map(([dx, dy], k) => <path key={k} d={`M${CX + dx!} ${CY + dy!}l2.4 -1.2`} stroke="var(--line-strong)" strokeWidth="1.2" strokeLinecap="round" />)}
      <circle cx={CX - 10} cy={CY} r="9" fill="var(--surface)" stroke={INK} strokeWidth="1.1" />
      <text x={CX - 10} y={CY + 4} textAnchor="middle" style={{ ...label, fontSize: 11 }}>1</text>
      {/* Six katoris round the rim */}
      {THALI_DIAGRAM.bowls.map((_, i) => {
        const [x, y] = polar(CX, CY, 66, -90 + i * 60);
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="22" fill="var(--surface)" stroke={INK} strokeWidth="1.4" />
            <circle cx={x} cy={y} r="16" fill={BOWL_FOOD[i]} stroke="var(--line-strong)" strokeWidth=".8" opacity=".9" />
            <circle cx={x} cy={y} r="8" fill="var(--surface)" stroke={INK} strokeWidth="1" />
            <text x={x} y={y + 4} textAnchor="middle" style={{ ...label, fontSize: 11 }}>{i + 2}</text>
          </g>
        );
      })}
      {/* Buttermilk at the side */}
      <path d="M316 204h28l-4 44h-20Z" fill="var(--paper)" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M318.5 216h23l-2.7 30h-17.6Z" fill="var(--surface)" />
      <circle cx="330" cy="232" r="8" fill="var(--surface)" stroke={INK} strokeWidth="1" />
      <text x="330" y="236" textAnchor="middle" style={{ ...label, fontSize: 11 }}>8</text>
      <text x={CX} y="286" textAnchor="middle" style={{ ...note, fontSize: 12.5, fill: INK }}>{l(THALI_DIAGRAM.ring)}</text>
      {/* Key */}
      {items.map((b, i) => {
        const y = 314 + i * 22;
        return (
          <g key={i}>
            <circle cx="18" cy={y - 4} r="9" fill="var(--surface)" stroke={INK} strokeWidth="1" />
            <text x="18" y={y} textAnchor="middle" style={{ ...label, fontSize: 11 }}>{i + 1}</text>
            <text x="34" y={y} style={{ ...label, fontSize: 13 }}>{l(b.name)}</text>
            <TastePills tastes={b.tastes} x={170} y={y - 1} />
          </g>
        );
      })}
      <text x="8" y="502" style={{ ...note, fontSize: 12 }}>{l(THALI_DIAGRAM.katori)}</text>
    </svg>
  );
}
