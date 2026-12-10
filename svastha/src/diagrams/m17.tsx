/**
 * Module 17 diagrams: the five steps from a plant to its effect, with two herbs read across them; thirteen kitchen
 * spices from strongly heating to cooling; a botanical plate of the seven rejuvenators and calmers; the three fruits of
 * Triphala; and what goes into each of the five formulas. The drawings come from art/herbs.tsx; the energetics from the
 * herb database (content/herbs), which loads with this module's chunk only. Every label comes from content.
 */
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { FORMULAS, HERB_BY_ID, SPICE_IDS, VEHICLE_BY_ID, type Herb, type HerbId } from '@/content/herbs';
import {
  BUILDER_TEXT, CARD_TEXT, HERB_COLOURS, HERB_SETS, PLANT_EXAMPLES, PLANT_STAGES, PLANT_TEXT, RATIO_DIAGRAM, SPICE_CHART,
  TRIPHALA_DIAGRAM,
} from '@/content/visuals/m17';
import { useL, useSanskrit } from '@/app/hooks';
import { HerbArt } from '@/art/herbs';
import type { DiagramProps } from './registry';
import { INK, head, iast, label, note, wrap } from './kit';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
const body = { fontFamily: 'var(--f-body)', fill: INK } as const;
const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');

/** Short dosha effects, as "V −1 · P +2 · K −2". */
export function useEffectLine() {
  const { t } = useTranslation();
  return (e: Record<Dosha, number>) => DOSHAS.map((d) => `${t(`dosha.${d}`).charAt(0)} ${signed(e[d])}`).join(' · ');
}

/** Lines of text, one under another, from (x, y). */
function Lines({ lines, x, y, dy, style, anchor = 'start', lang }: { lines: string[]; x: number; y: number; dy: number; style: object; anchor?: 'start' | 'middle' | 'end'; lang?: string }) {
  return (
    <text x={x} y={y} textAnchor={anchor} style={style} lang={lang}>
      {lines.map((ln, k) => (
        <tspan key={k} x={x} dy={k ? dy : 0}>{ln}</tspan>
      ))}
    </text>
  );
}

// ── 17.1 From plant to effect ─────────────────────────────────────────
export function PlantToEffect({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const COLS = [226, 312];
  const TOP = 100;
  const ROW = 56;
  const notes = wrap(l(PLANT_TEXT.note), 58);
  const end = TOP + PLANT_STAGES.length * ROW;
  return (
    <svg viewBox={`0 0 360 ${end + 16 + notes.length * 15}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <text x="10" y="20" style={{ ...label, fontSize: 14 }}>{l(PLANT_TEXT.title)}</text>
      <text x={(COLS[0]! + COLS[1]!) / 2} y="20" textAnchor="middle" style={head}>{l(PLANT_TEXT.example).toLocaleUpperCase()}</text>
      {PLANT_EXAMPLES.map((ex, k) => {
        const h = HERB_BY_ID[ex.herb];
        return (
          <g key={ex.herb}>
            <HerbArt id={ex.herb} x={COLS[k]! - 24} y={28} s={0.75} />
            <text x={COLS[k]} y={TOP - 10} textAnchor="middle" style={{ ...label, fontSize: 11.5 }}>{l(h.names.en)}</text>
          </g>
        );
      })}
      <path d={`M20 ${TOP + 18}V${end - ROW + 18}`} stroke="var(--line-strong)" strokeWidth="1.4" />
      {PLANT_STAGES.map((st, k) => {
        const y = TOP + k * ROW;
        return (
          <g key={st.id}>
            <path d={`M6 ${y}H354`} stroke="var(--line)" strokeWidth="1" />
            <circle cx="20" cy={y + 18} r="10" fill="var(--surface)" stroke="var(--sandal-strong)" strokeWidth="1.4" />
            <text x="20" y={y + 22} textAnchor="middle" style={{ ...label, fontSize: 11 }}>{k + 1}</text>
            <text x="38" y={y + 17} style={{ ...label, fontSize: 12.5 }}>{l(st.name)}</text>
            <text x="38" y={y + 32} lang={lang} style={{ ...iast, fontSize: 11.5 }}>{sa(st.iast, l(st.name))}</text>
            <text x="38" y={y + 46} style={{ ...note, fontSize: 10.5 }}>{l(st.when)}</text>
            {PLANT_EXAMPLES.map((ex, j) => {
              const lines = wrap(l(ex.steps[st.id]), 14);
              const h = Math.max(30, lines.length * 12 + 10);
              const top = y + (ROW - h) / 2;
              return (
                <g key={ex.herb}>
                  <rect x={COLS[j]! - 41} y={top} width="82" height={h} rx="7" fill={st.id === 'prabhava' ? 'var(--indigo-tint)' : 'var(--sandal-tint)'} />
                  <Lines lines={lines} x={COLS[j]!} y={top + h / 2 - ((lines.length - 1) * 12) / 2 + 4} dy={12} anchor="middle" style={{ ...body, fontSize: 10.5 }} />
                </g>
              );
            })}
          </g>
        );
      })}
      <path d={`M6 ${end}H354`} stroke="var(--line)" strokeWidth="1" />
      <Lines lines={notes} x={10} y={end + 20} dy={15} style={{ ...note, fontSize: 11.5 }} />
    </svg>
  );
}

// ── 17.2 Thirteen spices, from heating to cooling ─────────────────────
const BAND_WASH = { hot: 'var(--kumkum-tint)', warm: 'var(--pitta-tint)', cool: 'var(--kapha-tint)' } as const;
const BAND_INK = { hot: 'var(--kumkum)', warm: 'var(--pitta)', cool: 'var(--kapha)' } as const;
type Band = keyof typeof BAND_WASH;
export const bandOf = (h: Pick<Herb, 'virya' | 'strong'>): Band => (h.virya === 'cooling' ? 'cool' : h.strong ? 'hot' : 'warm');

export function SpiceEnergetics({ alt }: DiagramProps) {
  const l = useL();
  const effects = useEffectLine();
  const PER = 4;
  const CELL = 86;
  const ROWH = 98;
  const bands = (['hot', 'warm', 'cool'] as Band[]).map((b) => ({ b, ids: SPICE_IDS.filter((id) => bandOf(HERB_BY_ID[id]) === b) }));
  let y = 34;
  const placed = bands.map(({ b, ids }) => {
    const rows = Math.ceil(ids.length / PER);
    const top = y;
    y += 26 + rows * ROWH + 10;
    return { b, ids, top, rows };
  });
  const foot = [...wrap(l(SPICE_CHART.key), 58), ...wrap(l(SPICE_CHART.differ), 58)];
  return (
    <svg viewBox={`0 0 360 ${y + 8 + foot.length * 15}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <text x="10" y="20" style={{ ...label, fontSize: 14 }}>{l(SPICE_CHART.title)}</text>
      {placed.map(({ b, ids, top, rows }) => (
        <g key={b}>
          <rect x="4" y={top} width="352" height={26 + rows * ROWH} rx="12" fill={BAND_WASH[b]} />
          <text x="16" y={top + 19} style={{ ...label, fontSize: 12.5, fill: BAND_INK[b] }}>{l(SPICE_CHART.bands[b])}</text>
          {ids.map((id, k) => {
            const h = HERB_BY_ID[id];
            const cx = 8 + CELL / 2 + (k % PER) * CELL + (ids.length < PER ? ((PER - ids.length) * CELL) / 2 : 0);
            const cy = top + 26 + Math.floor(k / PER) * ROWH;
            const name = wrap(l(h.names.en), 13);
            return (
              <g key={id}>
                <circle cx={cx} cy={cy + 24} r="24" fill="var(--surface)" />
                <HerbArt id={id} x={cx - 20} y={cy + 4} s={0.625} />
                <Lines lines={name} x={cx} y={cy + 62} dy={12} anchor="middle" style={{ ...label, fontSize: 10.5 }} />
                <text x={cx} y={cy + 64 + name.length * 12} textAnchor="middle" style={{ ...body, fontSize: 9.5, fill: 'var(--ink-muted)' }}>{effects(h.effects)}</text>
              </g>
            );
          })}
        </g>
      ))}
      <Lines lines={foot} x={10} y={y + 10} dy={15} style={{ ...note, fontSize: 11 }} />
    </svg>
  );
}

// ── 17.3 A botanical plate of the rejuvenators and calmers ────────────
export function HerbPlate({ alt }: DiagramProps) {
  const l = useL();
  const ids = HERB_SETS.calmers;
  const PER = 4;
  const CELL = 88;
  const ROWH = 150;
  const rows = Math.ceil(ids.length / PER);
  return (
    <svg viewBox={`0 0 360 ${12 + rows * ROWH}`} role="img" aria-label={alt} style={{ maxWidth: 560, margin: '0 auto' }}>
      {ids.map((id, k) => {
        const h = HERB_BY_ID[id];
        const inRow = Math.min(PER, ids.length - Math.floor(k / PER) * PER);
        const cx = 4 + CELL / 2 + (k % PER) * CELL + ((PER - inRow) * CELL) / 2;
        const top = 6 + Math.floor(k / PER) * ROWH;
        const name = wrap(l(h.names.en), 14);
        const latin = wrap(h.names.latin, 13);
        const parts = l(CARD_TEXT.parts[h.parts[0]!]);
        return (
          <g key={id}>
            <rect x={cx - CELL / 2 + 3} y={top} width={CELL - 6} height={ROWH - 8} rx="8" fill="var(--surface)" stroke="var(--line)" />
            <HerbArt id={id} x={cx - 29} y={top + 4} s={0.9} />
            <Lines lines={name} x={cx} y={top + 76} dy={12} anchor="middle" style={{ ...label, fontSize: 11 }} />
            <Lines lines={latin} x={cx} y={top + 78 + name.length * 12} dy={11.5} anchor="middle" lang="la" style={{ ...iast, fontSize: 10 }} />
            <text x={cx} y={top + ROWH - 16} textAnchor="middle" style={{ ...note, fontSize: 9.5 }}>{parts}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ── 17.4 The three fruits ─────────────────────────────────────────────
const FRUITS: HerbId[] = ['haritaki', 'bibhitaki', 'amalaki'];

export function TriphalaFruits({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const roles = FRUITS.map((id) => wrap(l(TRIPHALA_DIAGRAM.roles[id]), 19));
  const deepest = Math.max(...roles.map((r) => r.length));
  const bowlY = 190 + deepest * 13;
  const whole = wrap(l(TRIPHALA_DIAGRAM.whole), 50);
  const notes = wrap(l(TRIPHALA_DIAGRAM.note), 56);
  const end = bowlY + 64 + whole.length * 15;
  return (
    <svg viewBox={`0 0 360 ${end + 8 + notes.length * 14}`} role="img" aria-label={alt} style={{ maxWidth: 520, margin: '0 auto' }}>
      <text x="180" y="20" textAnchor="middle" style={{ ...label, fontSize: 14 }}>{l(TRIPHALA_DIAGRAM.title)}</text>
      {FRUITS.map((id, k) => {
        const h = HERB_BY_ID[id];
        const cx = 60 + k * 120;
        return (
          <g key={id}>
            <circle cx={cx} cy="74" r="44" fill="var(--surface)" stroke="var(--line)" />
            <HerbArt id={id} x={cx - 38} y={36} s={1.2} />
            <text x={cx} y="138" textAnchor="middle" style={{ ...label, fontSize: 12 }}>{l(h.names.en)}</text>
            {h.names.sa && <text x={cx} y="153" textAnchor="middle" lang={lang} style={{ ...iast, fontSize: 11.5 }}>{sa(h.names.sa, l(h.names.en))}</text>}
            <Lines lines={roles[k]!} x={cx} y={172} dy={13} anchor="middle" style={{ ...body, fontSize: 10.5 }} />
            <path d={`M${cx} ${bowlY - 14}L${180 + (cx - 180) * 0.35} ${bowlY + 4}`} stroke="var(--sandal-strong)" strokeWidth="1.4" markerEnd="none" />
            {k < 2 && <text x={cx + 60} y="80" textAnchor="middle" style={{ ...label, fontSize: 18, fill: 'var(--sandal-text)' }}>+</text>}
          </g>
        );
      })}
      <path d={`M126 ${bowlY + 6}h108a54 30 0 0 1-108 0Z`} fill="var(--sandal-tint)" stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      <path d={`M128 ${bowlY + 6}h104`} stroke={INK} strokeWidth="1.5" />
      <text x="180" y={bowlY + 26} textAnchor="middle" style={{ ...label, fontSize: 13 }}>1 : 1 : 1</text>
      <Lines lines={whole} x={180} y={bowlY + 60} dy={15} anchor="middle" style={{ ...body, fontSize: 11.5 }} />
      <Lines lines={notes} x={180} y={end + 4} dy={14} anchor="middle" style={{ ...note, fontSize: 10.5 }} />
    </svg>
  );
}

// ── 17.5 What goes into each formula ──────────────────────────────────
export function FormulaRatios({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const X0 = 10;
  const W = 340;
  let y = 34;
  const rows = FORMULAS.map((f) => {
    const top = y;
    y += 98;
    return { f, top };
  });
  return (
    <svg viewBox={`0 0 360 ${y}`} role="img" aria-label={alt} style={{ maxWidth: 560, margin: '0 auto' }}>
      <text x="10" y="20" style={{ ...label, fontSize: 14 }}>{l(RATIO_DIAGRAM.title)}</text>
      {rows.map(({ f, top }) => {
        const total = f.items.reduce((s, it) => s + it.parts, 0);
        // A fixed formula shows its base, then the rest of its many ingredients.
        const baseW = f.fixed ? W * 0.45 : W;
        let x = X0;
        const vehicle = `${l(BUILDER_TEXT.vehicle)}: ${l(VEHICLE_BY_ID[f.vehicle].name).toLocaleLowerCase()}`;
        return (
          <g key={f.id}>
            <path d={`M6 ${top - 4}H354`} stroke="var(--line)" strokeWidth="1" />
            <text x={X0} y={top + 14} style={{ ...label, fontSize: 12.5 }}>
              {l(f.name)}
              {f.sa && sa(f.sa, l(f.name)) && <tspan lang={lang} style={{ ...iast, fontSize: 11.5 }} dx="6">{sa(f.sa, l(f.name))}</tspan>}
            </text>
            {!f.fixed && <text x={X0 + W} y={top + 14} textAnchor="end" style={{ ...label, fontSize: 12, fill: 'var(--sandal-text)' }}>{f.items.map((it) => it.parts).join(' : ')}</text>}
            {f.items.map((it) => {
              const w = (baseW * it.parts) / total;
              const x0 = x;
              x += w;
              const name = wrap(f.fixed ? l(RATIO_DIAGRAM.base) : l(HERB_BY_ID[it.herb].names.en).replace(/ \(.*\)$/, ''), Math.max(8, Math.floor(w / 6.2)));
              return (
                <g key={it.herb}>
                  <rect x={x0 + 1} y={top + 22} width={w - 2} height="20" rx="5" fill={HERB_COLOURS[it.herb] ?? 'var(--sandal)'} stroke={INK} strokeWidth="1" />
                  <Lines lines={name} x={x0 + w / 2} y={top + 56} dy={11.5} anchor="middle" style={{ ...body, fontSize: 10 }} />
                </g>
              );
            })}
            {f.fixed && (
              <g>
                <rect x={x + 1} y={top + 22} width={W - baseW - 2} height="20" rx="5" fill="var(--paper-sunk)" stroke={INK} strokeWidth="1" strokeDasharray="3 3" />
                <Lines lines={wrap(l(RATIO_DIAGRAM.plus), 26)} x={x + (W - baseW) / 2} y={top + 56} dy={11.5} anchor="middle" style={{ ...body, fontSize: 10 }} />
              </g>
            )}
            <text x={X0} y={top + 86} style={{ ...note, fontSize: 10.5 }}>{vehicle}</text>
          </g>
        );
      })}
    </svg>
  );
}
