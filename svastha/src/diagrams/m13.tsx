/**
 * Module 13 diagrams: the triangle of the three qualities of mind, the dosha and guna grid, three bowls of food, and
 * a ladder of small daily practices. The triangle is also the picture inside the Guna Dial and the Guna Mirror,
 * which pass their own mix. Every label comes from content (visuals/m13.ts) or the interface strings.
 */
import { useId, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { DOSHA_GUNA, DOSHA_GUNA_GRID, GUNA_INFO, GUNA_TRIANGLE, GUNAS, SATTVA_LADDER, THREE_BOWLS, type Guna, type GunaMix } from '@/content/visuals/m13';
import { useL, useSanskrit } from '@/app/hooks';
import { ink } from '@/art/ink';
import type { DiagramProps } from './registry';
import { INK, iast, label, note, wrap } from './kit';

const body = { fontFamily: 'var(--f-body)', fill: INK } as const;
const f = (n: number) => n.toFixed(1);

/** Each quality's colours: gold for clarity, red for activity, indigo for inertia. */
export const GUNA_COLOUR: Record<Guna, { c: string; text: string; tint: string }> = {
  sattva: { c: 'var(--turmeric-strong)', text: 'var(--turmeric-text)', tint: 'var(--turmeric-tint)' },
  rajas: { c: 'var(--kumkum)', text: 'var(--kumkum)', tint: 'var(--kumkum-tint)' },
  tamas: { c: 'var(--indigo)', text: 'var(--indigo)', tint: 'var(--indigo-tint)' },
};

// ── 13.1 The triangle of the three qualities ─────────────────────────
/** Corners of the triangle: sattva at the top, rajas lower left, tamas lower right. */
export const TRI: Record<Guna, { x: number; y: number }> = {
  sattva: { x: 180, y: 66 },
  rajas: { x: 70, y: 256.5 },
  tamas: { x: 290, y: 256.5 },
};
export const TRI_VIEW = { w: 360, h: 330 } as const;

/** Where a mix of the three qualities sits in the triangle. */
export function gunaPoint(mix: GunaMix) {
  const total = mix.sattva + mix.rajas + mix.tamas || 1;
  return {
    x: GUNAS.reduce((s, g) => s + (mix[g] / total) * TRI[g].x, 0),
    y: GUNAS.reduce((s, g) => s + (mix[g] / total) * TRI[g].y, 0),
  };
}

/** The quality with the largest share, or null when the top two are level. */
export function leadingGuna(mix: GunaMix): Guna | null {
  const [a, b] = [...GUNAS].sort((x, y) => mix[y] - mix[x]);
  return mix[a!] === mix[b!] ? null : a!;
}

/**
 * The triangle with its corner words and the base marked as the doshas of the mind. `mix` places the dot; `noted`
 * adds the diagram's note beside it. The Guna Dial and Guna Mirror draw it inside their own svg.
 */
export function GunaTriangleArt({ mix, noted = false }: { mix: GunaMix; noted?: boolean }) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const clip = useId().replace(/:/g, '');
  const path = `M${TRI.sattva.x} ${TRI.sattva.y}L${TRI.tamas.x} ${TRI.tamas.y}L${TRI.rajas.x} ${TRI.rajas.y}Z`;
  const p = gunaPoint(mix);
  const lead = leadingGuna(mix);
  const dot = lead ? GUNA_COLOUR[lead].c : INK;
  const corner = (g: Guna, x: number, y: number, anchor: 'start' | 'middle' | 'end') => (
    <g key={g}>
      <text x={x} y={y} textAnchor={anchor} style={{ ...label, fontSize: 14, fill: GUNA_COLOUR[g].text }}>
        <tspan lang={lang} style={{ ...iast, fontWeight: 600, fill: GUNA_COLOUR[g].text }}>{sa(GUNA_INFO[g])}</tspan>
        <tspan> · {l(GUNA_INFO[g].gist)}</tspan>
      </text>
      <text x={x} y={y + 17} textAnchor={anchor} style={{ ...note, fontSize: 12 }}>{l(GUNA_INFO[g].words)}</text>
    </g>
  );
  return (
    <g>
      <defs>
        <clipPath id={clip}><path d={path} /></clipPath>
      </defs>
      <path d={path} fill="var(--surface)" />
      <g clipPath={`url(#${clip})`}>
        {GUNAS.map((g) => <circle key={g} cx={TRI[g].x} cy={TRI[g].y} r="118" fill={GUNA_COLOUR[g].tint} opacity=".75" />)}
      </g>
      <path d={path} fill="none" stroke="var(--line-strong)" strokeWidth="1.4" strokeLinejoin="round" />
      {GUNAS.map((g) => <circle key={g} cx={TRI[g].x} cy={TRI[g].y} r="6" fill={GUNA_COLOUR[g].c} stroke="var(--surface)" strokeWidth="2" />)}
      {corner('sattva', TRI.sattva.x, 26, 'middle')}
      {corner('rajas', 12, 298, 'start')}
      {corner('tamas', 348, 298, 'end')}
      {/* The base: the two doshas of the mind */}
      <path d={`M${TRI.rajas.x + 12} ${TRI.rajas.y + 9}v5H${TRI.tamas.x - 12}v-5`} fill="none" stroke="var(--ink-muted)" strokeWidth="1.1" />
      <text x={(TRI.rajas.x + TRI.tamas.x) / 2} y={TRI.rajas.y + 29} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{l(GUNA_TRIANGLE.base)}</text>
      {noted && (
        <g>
          <path d={`M${f(p.x + 9)} ${f(p.y)}H248`} stroke="var(--ink-muted)" strokeWidth="1" strokeDasharray="3 3" />
          {wrap(l(GUNA_TRIANGLE.dot), 17).map((ln, i) => (
            <text key={i} x="252" y={f(p.y + 4 + (i - 1) * 14)} style={{ ...note, fontSize: 11.5 }}>{ln}</text>
          ))}
        </g>
      )}
      <circle cx={f(p.x)} cy={f(p.y)} r="8" fill={dot} stroke="var(--surface)" strokeWidth="2.5" />
    </g>
  );
}

export function GunaTriangle({ alt }: DiagramProps) {
  return (
    <svg viewBox={`0 0 ${TRI_VIEW.w} ${TRI_VIEW.h}`} role="img" aria-label={alt} style={{ maxWidth: 480, margin: '0 auto' }}>
      <GunaTriangleArt mix={GUNA_TRIANGLE.example} noted />
    </svg>
  );
}

// ── 13.2 One dosha, three faces ──────────────────────────────────────
const GRID = { x0: 64, y0: 34, w: 96, h: 84, gap: 3 } as const;
const GRID_ROWS: Dosha[] = ['vata', 'pitta', 'kapha'];
/** The sattvic column lightest, the tamasic darkest. */
const COLUMN_FILL: Record<Guna, string> = { sattva: 'var(--surface)', rajas: 'var(--paper-sunk)', tamas: 'var(--line)' };

export function DoshaGunaGrid({ alt }: DiagramProps) {
  const { sa, lang } = useSanskrit();
  const { t } = useTranslation();
  const l = useL();
  const bottom = GRID.y0 + 3 * (GRID.h + GRID.gap);
  return (
    <svg viewBox={`0 0 360 ${bottom + 24}`} role="img" aria-label={alt} style={{ maxWidth: 560, margin: '0 auto' }}>
      {GUNAS.map((g, c) => {
        const x = GRID.x0 + c * (GRID.w + GRID.gap);
        return (
          <g key={g}>
            <text x={x + GRID.w / 2} y="14" textAnchor="middle" lang={lang} style={{ ...iast, fontWeight: 600, fontSize: 13.5, fill: GUNA_COLOUR[g].text }}>{sa(GUNA_INFO[g])}</text>
            <path d={`M${x + 8} 24H${x + GRID.w - 8}`} stroke={GUNA_COLOUR[g].c} strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      })}
      {GRID_ROWS.map((d, r) => {
        const y = GRID.y0 + r * (GRID.h + GRID.gap);
        return (
          <g key={d} className={`d-${d}`}>
            <rect x="0" y={y} width={GRID.x0 - GRID.gap} height={GRID.h} rx="6" fill="var(--d-tint)" />
            <text x={(GRID.x0 - GRID.gap) / 2} y={y + GRID.h / 2 + 4.5} textAnchor="middle" style={{ ...label, fontSize: 13, fill: 'var(--d-text)' }}>{t(`dosha.${d}`)}</text>
            {GUNAS.map((g, c) => {
              const x = GRID.x0 + c * (GRID.w + GRID.gap);
              const lines = l(DOSHA_GUNA[d][g]).split(', ').flatMap((w) => wrap(w, 14));
              const top = y + GRID.h / 2 - ((lines.length - 1) * 14) / 2 + 4;
              return (
                <g key={g}>
                  <rect x={x} y={y} width={GRID.w} height={GRID.h} rx="6" fill={COLUMN_FILL[g]} stroke="var(--line-strong)" strokeWidth=".8" />
                  {lines.map((ln, i) => (
                    <text key={i} x={x + GRID.w / 2} y={f(top + i * 14)} textAnchor="middle" style={{ ...body, fontSize: 11.5 }}>{ln}</text>
                  ))}
                </g>
              );
            })}
          </g>
        );
      })}
      <text x="358" y={bottom + 16} textAnchor="end" style={{ ...note, fontSize: 11.5 }}>{l(DOSHA_GUNA_GRID.source)}</text>
    </svg>
  );
}

// ── 13.3 Three bowls ─────────────────────────────────────────────────
/** A bowl: a rim, a rounded body and a foot, centred at cx with its rim at y. */
function Bowl({ cx, y, tint }: { cx: number; y: number; tint: string }) {
  return (
    <g>
      <path d={`M${cx - 48} ${y}C${cx - 46} ${y + 34} ${cx - 24} ${y + 44} ${cx} ${y + 44}S${cx + 46} ${y + 34} ${cx + 48} ${y}Z`} {...ink} fill={tint} />
      <ellipse cx={cx} cy={y} rx="48" ry="7" {...ink} fill="var(--surface)" />
      <path d={`M${cx - 16} ${y + 44}l-3 7h38l-3-7`} {...ink} fill={tint} />
    </g>
  );
}

function SattvicFood({ cx, y }: { cx: number; y: number }) {
  return (
    <g>
      {/* rice and dal, mounded in the bowl */}
      <path d={`M${cx - 40} ${y}c6-14 24-20 40-20s34 6 40 20`} {...ink} fill="var(--sandal-tint)" />
      {/* an apple and a pear */}
      <circle cx={cx - 14} cy={y - 26} r="11" {...ink} fill="var(--neem-tint)" />
      <path d={`M${cx - 14} ${y - 37}v-6M${cx - 14} ${y - 41}c4-4 8-3 10-1-3 3-7 3-10 1Z`} {...ink} strokeWidth="1.3" />
      <path d={`M${cx + 14} ${y - 46}c-3 6-4 8-9 14-4 6 0 14 9 14s13-8 9-14c-5-6-6-8-9-14Z`} {...ink} fill="var(--turmeric-tint)" />
      {/* a cup of milk beside */}
      <path d={`M${cx + 38} ${y - 30}h16l-2 22h-12Z`} {...ink} fill="var(--surface)" />
      <path d={`M${cx + 42} ${y - 36}c-2-3 2-5 0-8M${cx + 48} ${y - 36}c-2-3 2-5 0-8`} stroke="var(--ink-muted)" strokeWidth="1.1" fill="none" strokeLinecap="round" />
    </g>
  );
}

function RajasicFood({ cx, y }: { cx: number; y: number }) {
  return (
    <g>
      {/* chillies */}
      <path d={`M${cx - 34} ${y - 4}c10-2 22-10 26-24 2 10-6 24-26 28Z`} {...ink} fill="var(--kumkum)" />
      <path d={`M${cx - 8} ${y - 28}c2-4 5-6 9-6`} {...ink} stroke="var(--neem)" strokeWidth="2" />
      <path d={`M${cx - 18} ${y - 2}c10-4 20-14 22-28 4 12-6 26-22 30Z`} {...ink} fill="var(--kumkum)" />
      <path d={`M${cx + 4} ${y - 30}c1-4 4-7 8-7`} {...ink} stroke="var(--neem)" strokeWidth="2" />
      {/* crisps */}
      <path d={`M${cx + 6} ${y - 6}c4-6 12-6 16 0-4 4-12 4-16 0Z`} {...ink} fill="var(--turmeric-tint)" strokeWidth="1.2" />
      <path d={`M${cx + 20} ${y - 12}c4-6 12-6 16 0-4 4-12 4-16 0Z`} {...ink} fill="var(--turmeric-tint)" strokeWidth="1.2" />
      {/* an espresso, steaming */}
      <path d={`M${cx + 32} ${y - 40}h18v10a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7Z`} {...ink} fill="var(--sandal)" />
      <path d={`M${cx + 50} ${y - 37}c5 0 5 7 0 7`} {...ink} strokeWidth="1.3" />
      <path d={`M${cx + 37} ${y - 46}c-2-3 2-5 0-8M${cx + 44} ${y - 46}c-2-3 2-5 0-8`} stroke="var(--ink-muted)" strokeWidth="1.1" fill="none" strokeLinecap="round" />
    </g>
  );
}

function TamasicFood({ cx, y }: { cx: number; y: number }) {
  return (
    <g>
      {/* a takeaway box, lid half open */}
      <path d={`M${cx - 34} ${y - 22}h40l-4 22h-32Z`} {...ink} fill="var(--surface)" />
      <path d={`M${cx - 34} ${y - 22}l-6-10h40l6 10`} {...ink} fill="var(--paper-sunk)" />
      <path d={`M${cx - 26} ${y - 12}h24`} stroke="var(--ink-muted)" strokeWidth="1.2" />
      {/* a bottle */}
      <path d={`M${cx + 24} ${y - 56}h8v12c6 3 8 7 8 12v32h-24v-32c0-5 2-9 8-12Z`} {...ink} fill="var(--indigo-tint)" />
      <path d={`M${cx + 18} ${y - 22}h20`} stroke="var(--indigo)" strokeWidth="1.2" />
      {/* the smell of last night */}
      <path d={`M${cx - 22} ${y - 38}c-3-4 3-6 0-10M${cx - 12} ${y - 38}c-3-4 3-6 0-10`} stroke="var(--ink-subtle)" strokeWidth="1.1" fill="none" strokeLinecap="round" strokeDasharray="2 2" />
    </g>
  );
}

export function ThreeBowls({ alt }: DiagramProps) {
  const l = useL();
  const xs: Record<Guna, number> = { sattva: 62, rajas: 180, tamas: 298 };
  const rim = 112;
  const art: Record<Guna, ReactNode> = {
    sattva: <SattvicFood cx={xs.sattva} y={rim} />,
    rajas: <RajasicFood cx={xs.rajas} y={rim} />,
    tamas: <TamasicFood cx={xs.tamas} y={rim} />,
  };
  return (
    <svg viewBox="0 0 360 262" role="img" aria-label={alt} style={{ maxWidth: 560, margin: '0 auto' }}>
      {GUNAS.map((g) => (
        <g key={g}>
          {art[g]}
          <Bowl cx={xs[g]} y={rim} tint={GUNA_COLOUR[g].tint} />
          <text x={xs[g]} y={rim + 76} textAnchor="middle" style={{ ...label, fontSize: 13.5, fill: GUNA_COLOUR[g].text }}>{l(THREE_BOWLS.bowls[g].name)}</text>
          {wrap(l(THREE_BOWLS.bowls[g].words), 15).map((ln, i) => (
            <text key={i} x={xs[g]} y={rim + 93 + i * 15} textAnchor="middle" style={{ ...note, fontSize: 12 }}>{ln}</text>
          ))}
        </g>
      ))}
      {wrap(l(THREE_BOWLS.note), 52).map((ln, i) => (
        <text key={i} x="180" y={238 + i * 15} textAnchor="middle" style={{ ...body, fontSize: 11.5, fill: 'var(--ink-muted)' }}>{ln}</text>
      ))}
    </svg>
  );
}

// ── 13.4 The sattva ladder ───────────────────────────────────────────
const LADDER = { foot: 334, top: 54, x0: 36, rail: 44, slope: 0.2, step: 40, first: 310 } as const;
const railX = (y: number) => LADDER.x0 + (LADDER.foot - y) * LADDER.slope;

export function SattvaLadder({ alt }: DiagramProps) {
  const l = useL();
  const rungs = SATTVA_LADDER.rungs;
  const lx = railX(LADDER.top);
  return (
    <svg viewBox="0 0 360 390" role="img" aria-label={alt} style={{ maxWidth: 480, margin: '0 auto' }}>
      {/* the clear sky at the top */}
      <circle cx={lx + 70} cy="34" r="34" fill="var(--turmeric-tint)" />
      <circle cx={lx + 70} cy="34" r="10" fill="var(--turmeric)" stroke="var(--turmeric-strong)" strokeWidth="1.3" />
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return <path key={i} d={`M${f(lx + 70 + 14 * Math.cos(a))} ${f(34 + 14 * Math.sin(a))}L${f(lx + 70 + 19 * Math.cos(a))} ${f(34 + 19 * Math.sin(a))}`} stroke="var(--turmeric-strong)" strokeWidth="1.6" strokeLinecap="round" />;
      })}
      <text x={lx + 112} y="40" style={{ ...label, fontSize: 16, fill: 'var(--turmeric-text)' }}>{l(SATTVA_LADDER.top)}</text>
      {/* the rails */}
      <path d={`M${railX(LADDER.foot)} ${LADDER.foot}L${f(lx)} ${LADDER.top}M${railX(LADDER.foot) + LADDER.rail} ${LADDER.foot}L${f(lx + LADDER.rail)} ${LADDER.top}`} stroke="var(--sandal-strong)" strokeWidth="4" strokeLinecap="round" />
      <path d={`M8 ${LADDER.foot + 2}H120`} stroke="var(--line-strong)" strokeWidth="1.2" />
      {rungs.map((r, i) => {
        const y = LADDER.first - i * LADDER.step;
        const x = railX(y);
        return (
          <g key={i}>
            <path d={`M${f(x)} ${y}H${f(x + LADDER.rail)}`} stroke="var(--sandal-strong)" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx={f(x + LADDER.rail + 16)} cy={y} r="9" fill="var(--surface)" stroke="var(--sandal-strong)" strokeWidth="1.2" />
            <text x={f(x + LADDER.rail + 16)} y={y + 4} textAnchor="middle" style={{ ...label, fontSize: 10.5 }}>{i + 1}</text>
            <text x={f(x + LADDER.rail + 32)} y={y + 4.5} style={{ ...label, fontWeight: 500, fontSize: 13 }}>{l(r)}</text>
          </g>
        );
      })}
      {wrap(l(SATTVA_LADDER.note), 46).map((ln, i) => (
        <text key={i} x="180" y={360 + i * 16} textAnchor="middle" style={{ ...note, fontSize: 12.5 }}>{ln}</text>
      ))}
    </svg>
  );
}
