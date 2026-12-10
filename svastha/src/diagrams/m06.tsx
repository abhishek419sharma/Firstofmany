/**
 * Module 6 diagrams: the seven tissues in sequence with what each gives off, the three wastes by dosha, the map of
 * thirteen channels, and ojas as honey gathered from the tissues beside the modern prana–tejas–ojas triangle.
 * Every label comes from content (visuals/m06.ts).
 */
import { useTranslation } from 'react-i18next';
import { useL, useSanskrit } from '@/app/hooks';
import {
  CHANNEL_GROUPS, CHANNEL_MAP, CHANNELS, OJAS_HONEY, TISSUE_CASCADE, TISSUES, WASTE_CHART,
  type ChannelGroup, type TissueId, type WasteCol,
} from '@/content/visuals/m06';
import type { DiagramProps } from './registry';
import { head, iast, INK, label, note, wrap } from './kit';

/** A wash for each tissue, from watery plasma to the reproductive tissue. */
export const TISSUE_WASH: Record<TissueId, string> = {
  rasa: 'var(--kapha-tint)',
  rakta: 'var(--kumkum)',
  mamsa: 'var(--kumkum-tint)',
  meda: 'var(--turmeric-tint)',
  asthi: 'var(--paper-sunk)',
  majja: 'var(--sandal-tint)',
  shukra: 'var(--vata-tint)',
};

/** A small bowl whose rim is centred on (x, y). */
function Bowl({ x, y, fill, w = 16 }: { x: number; y: number; fill: string; w?: number }) {
  return (
    <g strokeLinejoin="round">
      <path d={`M${x - w} ${y}q0 ${w} ${w} ${w}q${w} 0 ${w}-${w}Z`} fill={fill} stroke={INK} strokeWidth="1.3" />
      <ellipse cx={x} cy={y} rx={w} ry={w / 4} fill="var(--surface)" stroke={INK} strokeWidth="1.2" />
      <ellipse cx={x} cy={y + 0.5} rx={w - 3} ry={w / 4 - 1.2} fill={fill} opacity=".85" />
    </g>
  );
}

/** A short downward arrow. */
function Down({ x, y1, y2, dashed }: { x: number; y1: number; y2: number; dashed?: boolean }) {
  return (
    <g stroke="var(--ink-muted)" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d={`M${x} ${y1}V${y2}`} strokeDasharray={dashed ? '3 3' : undefined} />
      <path d={`M${x - 4} ${y2 - 5}L${x} ${y2}L${x + 4} ${y2 - 5}`} />
    </g>
  );
}

/** Lines of text centred vertically on `y`. */
function Lines({ lines, x, y, size, style, anchor = 'start', gap }: { lines: string[]; x: number; y: number; size: number; style: object; anchor?: 'start' | 'middle'; gap?: number }) {
  const lh = gap ?? size + 2.5;
  const top = y - ((lines.length - 1) * lh) / 2;
  return (
    <text x={x} y={top} textAnchor={anchor} style={{ ...style, fontSize: size }}>
      {lines.map((ln, i) => <tspan key={i} x={x} dy={i === 0 ? 0 : lh}>{ln}</tspan>)}
    </text>
  );
}

// ── 6.1 The seven tissues in sequence ─────────────────────────────────
export function TissueCascade({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const rowY = (i: number) => 92 + i * 48;
  const last = rowY(TISSUES.length - 1);
  const by = wrap(l(TISSUE_CASCADE.byproducts).toUpperCase(), 11);
  const waste = wrap(l(TISSUE_CASCADE.waste).toUpperCase(), 11);
  const none = l(TISSUE_CASCADE.none);
  return (
    <svg viewBox={`0 0 360 ${last + 72}`} role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      <Bowl x={34} y={30} fill="var(--sandal)" w={17} />
      <text x="60" y="35" style={{ ...label, fontSize: 13.5 }}>{l(TISSUE_CASCADE.food)}</text>
      <Down x={34} y1={50} y2={70} />
      <text x="156" y="58" style={head}>{by.map((ln, i) => <tspan key={i} x="156" dy={i ? 12 : 0}>{ln}</tspan>)}</text>
      <text x="262" y="58" style={head}>{waste.map((ln, i) => <tspan key={i} x="262" dy={i ? 12 : 0}>{ln}</tspan>)}</text>
      <path d="M152 74H356" stroke="var(--line)" strokeWidth="1" />

      {TISSUES.map((t, i) => {
        const y = rowY(i);
        const short = TISSUE_CASCADE.short[t.id];
        const byLines = short.by ? wrap(l(short.by), 15) : null;
        const wasteLines = short.waste ? wrap(l(short.waste), 15) : null;
        return (
          <g key={t.id}>
            {i > 0 && <path d={`M60 ${y - 24}H356`} stroke="var(--line)" strokeWidth="1" opacity=".7" />}
            <Bowl x={34} y={y - 6} fill={TISSUE_WASH[t.id]} />
            {i < TISSUES.length - 1 && <Down x={34} y1={y + 13} y2={y + 30} />}
            <text x="60" y={y - 2} style={{ ...label, fontSize: 13.5 }}>{l(t.short)}</text>
            <text x="60" y={y + 13} lang={lang} style={{ ...iast, fontSize: 12.5 }}>{sa(t.sa, l(t.short))}</text>
            {byLines
              ? <Lines lines={byLines} x={156} y={y + 1} size={12} style={{ ...label, fontWeight: 400 }} />
              : <text x="156" y={y + 5} style={{ ...note, fontSize: 12 }}>{none}</text>}
            {wasteLines
              ? <Lines lines={wasteLines} x={262} y={y + 1} size={12} style={{ ...label, fontWeight: 400 }} />
              : <text x="262" y={y + 5} style={{ ...note, fontSize: 12 }}>{none}</text>}
          </g>
        );
      })}

      <Down x={34} y1={last + 13} y2={last + 30} dashed />
      <path
        d={`M34 ${last + 34}c6 8 9 13 9 17a9 9 0 0 1-18 0c0-4 3-9 9-17Z`}
        fill="var(--turmeric)" stroke={INK} strokeWidth="1.3" strokeLinejoin="round"
      />
      <text x="56" y={last + 56} style={{ ...label, fontSize: 13.5, fill: 'var(--turmeric-text)' }}>{l(TISSUE_CASCADE.ojas)}</text>
    </svg>
  );
}

// ── 6.2 The three wastes by dosha ─────────────────────────────────────
const COL_INK: Record<WasteCol, string> = { balanced: 'var(--neem)', vata: 'var(--vata-text)', pitta: 'var(--pitta-text)', kapha: 'var(--kapha-text)' };
const COL_BAR: Record<WasteCol, string> = { balanced: 'var(--neem)', vata: 'var(--vata)', pitta: 'var(--pitta)', kapha: 'var(--kapha)' };

export function WasteChart({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const cols: WasteCol[] = ['balanced', 'vata', 'pitta', 'kapha'];
  const colX = (j: number) => 80 + j * 70;
  const rowTop = (i: number) => 40 + i * 70;
  const bottom = rowTop(WASTE_CHART.wastes.length);
  return (
    <svg viewBox={`0 0 360 ${bottom + 26}`} role="img" aria-label={alt} style={{ maxWidth: 480, margin: '0 auto' }}>
      {cols.map((c, j) => (
        <g key={c}>
          <rect x={colX(j) + 4} y="6" width="62" height="4" rx="2" fill={COL_BAR[c]} />
          <text x={colX(j) + 35} y="27" textAnchor="middle" style={{ ...label, fontSize: 13, fill: COL_INK[c] }}>{l(WASTE_CHART.cols[c])}</text>
        </g>
      ))}
      {WASTE_CHART.wastes.map((w, i) => {
        const top = rowTop(i);
        return (
          <g key={w.id}>
            {i % 2 === 0 && <rect x="0" y={top} width="360" height="70" fill="var(--paper-sunk)" opacity=".7" />}
            <text x="6" y={top + 31} style={{ ...label, fontSize: 14 }}>{l(w.name)}</text>
            <text x="6" y={top + 47} lang={lang} style={{ ...iast, fontSize: 12.5 }}>{sa(w.sa, l(w.name))}</text>
            {cols.map((c, j) => (
              <Lines key={c} lines={wrap(l(WASTE_CHART.cells[w.id][c]), 12)} x={colX(j) + 35} y={top + 38} size={12} anchor="middle" style={{ ...label, fontWeight: 400 }} />
            ))}
          </g>
        );
      })}
      {cols.map((c, j) => <path key={c} d={`M${colX(j)} 34V${bottom}`} stroke="var(--line)" strokeWidth="1" />)}
      <path d={`M0 ${rowTop(0)}H360M0 ${bottom}H360`} stroke="var(--line-strong)" strokeWidth="1" />
      <text x="180" y={bottom + 19} textAnchor="middle" style={{ ...note, fontSize: 12.5 }}>{l(WASTE_CHART.note)}</text>
    </svg>
  );
}

// ── 6.3 The map of thirteen channels ──────────────────────────────────
const GROUP_WASH: Record<ChannelGroup, { fill: string; stroke: string }> = {
  intake: { fill: 'var(--kapha-tint)', stroke: 'var(--kapha)' },
  tissue: { fill: 'var(--kumkum-tint)', stroke: 'var(--kumkum)' },
  waste: { fill: 'var(--sandal-tint)', stroke: 'var(--sandal-strong)' },
};

/** A broad arrow pointing down, its tip at (x, y2). */
function Arrow({ x, y1, y2, g }: { x: number; y1: number; y2: number; g: ChannelGroup }) {
  const w = GROUP_WASH[g];
  return (
    <path
      d={`M${x - 9} ${y1}h18v${y2 - y1 - 12}h7l-16 12-16-12h7Z`}
      fill={w.fill} stroke={w.stroke} strokeWidth="1.4" strokeLinejoin="round"
    />
  );
}

export function ChannelMap({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const groupHead = (g: ChannelGroup) => `${l(CHANNEL_GROUPS[g].name)} · ${l(CHANNEL_GROUPS[g].count)}`.toUpperCase();
  const three = [70, 180, 290];
  const intake = CHANNELS.filter((c) => c.group === 'intake');
  const tissue = CHANNELS.filter((c) => c.group === 'tissue');
  const waste = CHANNELS.filter((c) => c.group === 'waste');
  const seven = tissue.map((_, i) => 40 + i * 46.67);
  return (
    <svg viewBox="0 0 360 392" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      <text x="180" y="16" textAnchor="middle" style={head}>{groupHead('intake')}</text>
      {intake.map((c, i) => (
        <g key={c.id}>
          <Arrow x={three[i]!} y1={28} y2={62} g="intake" />
          <text x={three[i]} y="80" textAnchor="middle" style={{ ...label, fontSize: 13.5 }}>{l(c.name)}</text>
          <text x={three[i]} y="95" textAnchor="middle" lang={lang} style={{ ...iast, fontSize: 12 }}>{sa(c.sa, l(c.name))}</text>
        </g>
      ))}

      <path d="M14 108H346" stroke="var(--line)" strokeWidth="1" />
      <text x="180" y="126" textAnchor="middle" style={head}>{groupHead('tissue')}</text>
      {tissue.map((c, i) => {
        const x = seven[i]!;
        return (
          <g key={c.id}>
            <rect x={x - 8} y="136" width="16" height="50" rx="8" fill={GROUP_WASH.tissue.fill} stroke={GROUP_WASH.tissue.stroke} strokeWidth="1.3" />
            <circle cx={x} cy={150} r="2.4" fill={GROUP_WASH.tissue.stroke} />
            <circle cx={x} cy={163} r="2.4" fill={GROUP_WASH.tissue.stroke} opacity=".7" />
            <circle cx={x} cy={176} r="2.4" fill={GROUP_WASH.tissue.stroke} opacity=".45" />
            <text x={x} y={i % 2 ? 219 : 204} textAnchor="middle" style={{ ...label, fontWeight: 500, fontSize: 12 }}>{l(c.name)}</text>
          </g>
        );
      })}

      <path d="M14 232H346" stroke="var(--line)" strokeWidth="1" />
      <text x="180" y="250" textAnchor="middle" style={head}>{groupHead('waste')}</text>
      {waste.map((c, i) => (
        <g key={c.id}>
          <Arrow x={three[i]!} y1={262} y2={296} g="waste" />
          <text x={three[i]} y="314" textAnchor="middle" style={{ ...label, fontSize: 13.5 }}>{l(c.name)}</text>
          <text x={three[i]} y="329" textAnchor="middle" lang={lang} style={{ ...iast, fontSize: 12 }}>{sa(c.sa, l(c.name))}</text>
        </g>
      ))}

      <path d="M60 344H300" stroke="var(--line-strong)" strokeWidth="1" />
      <text x="180" y="364" textAnchor="middle" style={{ ...label, fontSize: 15, fill: 'var(--turmeric-text)' }}>{l(CHANNEL_MAP.total)}</text>
      <text x="180" y="382" textAnchor="middle" style={{ ...note, fontSize: 12.5 }}>
        {l(CHANNEL_MAP.mind)}, <tspan lang={lang} style={iast}>{sa(CHANNEL_MAP.mindSa)}</tspan>
      </text>
    </svg>
  );
}

// ── 6.4 Ojas: honey from the tissues, and the modern trio ─────────────
/** A pointy-topped hexagon of radius r centred on (x, y). */
const hex = (x: number, y: number, r: number) =>
  Array.from({ length: 6 }, (_, i) => {
    const a = ((60 * i - 90) * Math.PI) / 180;
    return `${i ? 'L' : 'M'}${(x + r * Math.cos(a)).toFixed(1)} ${(y + r * Math.sin(a)).toFixed(1)}`;
  }).join('') + 'Z';

function Flower({ x, y, fill }: { x: number; y: number; fill: string }) {
  return (
    <g>
      <path d={`M${x} ${y + 6}V${y + 22}`} stroke="var(--neem)" strokeWidth="1.6" strokeLinecap="round" />
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx={x} cy={y - 6} rx="4" ry="6.5" transform={`rotate(${a} ${x} ${y})`} fill={fill} stroke={INK} strokeWidth="1" />
      ))}
      <circle cx={x} cy={y} r="3.2" fill="var(--turmeric)" stroke={INK} strokeWidth="1" />
    </g>
  );
}

function Bee({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <ellipse cx="-2" cy="-6" rx="4" ry="6" fill="var(--surface)" stroke={INK} strokeWidth=".9" opacity=".9" transform="rotate(-25)" />
      <ellipse cx="2" cy="-6" rx="4" ry="6" fill="var(--surface)" stroke={INK} strokeWidth=".9" opacity=".9" transform="rotate(25)" />
      <ellipse cx="0" cy="0" rx="7" ry="4.5" fill="var(--turmeric)" stroke={INK} strokeWidth="1.1" />
      <path d="M-2 -4.2V4.2M2 -4.2V4.2" stroke={INK} strokeWidth="1.3" />
    </g>
  );
}

export function OjasHoney({ alt }: DiagramProps) {
  const l = useL();
  const { sa, lang } = useSanskrit();
  const { t } = useTranslation();
  const flowers = TISSUES.map((_, i) => 40 + i * 46.67);
  const comb = { x: 180, y: 62, r: 12 };
  const cells: [number, number][] = [[0, 0], ...Array.from({ length: 6 }, (_, i): [number, number] => {
    const a = ((60 * i) * Math.PI) / 180;
    return [Math.sqrt(3) * comb.r * Math.cos(a), Math.sqrt(3) * comb.r * Math.sin(a)];
  })];
  const simile = wrap(l(OJAS_HONEY.simile), 46);
  // The trio: prana at the top, tejas bottom left, ojas bottom right.
  const corners = [{ x: 180, y: 318 }, { x: 92, y: 404 }, { x: 268, y: 404 }];
  return (
    <svg viewBox="0 0 360 470" role="img" aria-label={alt} style={{ maxWidth: 460, margin: '0 auto' }}>
      <text x="12" y="16" style={head}>{l(OJAS_HONEY.classical).toUpperCase()}</text>
      {[0, 3, 6].map((i) => (
        <path key={i} d={`M${flowers[i]} 138Q${(flowers[i]! + comb.x) / 2} 104 ${comb.x} ${comb.y + 30}`} fill="none" stroke="var(--ink-subtle)" strokeWidth="1.2" strokeDasharray="2 4" />
      ))}
      {cells.map(([dx, dy], i) => (
        <path key={i} d={hex(comb.x + dx, comb.y + dy, comb.r)} fill={i === 0 ? 'var(--turmeric)' : 'var(--turmeric-tint)'} stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      ))}
      <circle cx={comb.x} cy={comb.y} r="4" fill="var(--surface)" opacity=".55" />
      <text x={comb.x + 46} y={comb.y + 5} style={{ ...label, fontSize: 15, fill: 'var(--turmeric-text)' }}>{l(OJAS_HONEY.comb)}</text>
      <Bee x={92} y={112} rot={-30} />
      <Bee x={196} y={116} rot={-80} />
      <Bee x={262} y={104} rot={-150} />
      {TISSUES.map((tissue, i) => (
        <g key={tissue.id}>
          <Flower x={flowers[i]!} y={150} fill={TISSUE_WASH[tissue.id]} />
          <text x={flowers[i]} y={i % 2 ? 203 : 189} textAnchor="middle" style={{ ...label, fontWeight: 500, fontSize: 12 }}>{l(tissue.short)}</text>
        </g>
      ))}
      <Lines lines={simile} x={180} y={226} size={12.5} anchor="middle" style={note} />

      <path d="M14 254H346" stroke="var(--line-strong)" strokeWidth="1" strokeDasharray="5 4" />
      <text x="12" y="276" style={head}>{l(OJAS_HONEY.modern).toUpperCase()}</text>
      <path d={`M${corners[0]!.x} ${corners[0]!.y}L${corners[1]!.x} ${corners[1]!.y}L${corners[2]!.x} ${corners[2]!.y}Z`} fill="var(--paper-sunk)" stroke="var(--line-strong)" strokeWidth="1.2" strokeLinejoin="round" />
      {OJAS_HONEY.corners.map((c, i) => {
        const p = corners[i]!;
        const top = i === 0;
        const x = top ? p.x + 18 : p.x;
        const y0 = top ? p.y - 8 : p.y + 24;
        const anchor = top ? 'start' : 'middle';
        return (
          <g key={c.sa.iast}>
            <circle cx={p.x} cy={p.y} r="8" fill={`var(--${c.dosha}-tint)`} stroke={`var(--${c.dosha})`} strokeWidth="2" />
            <text x={x} y={y0} textAnchor={anchor} lang={lang} style={{ ...iast, fontSize: 14, fill: INK }}>{sa(c.sa, l(c.name))}</text>
            <text x={x} y={y0 + 16} textAnchor={anchor} style={{ ...label, fontSize: 13 }}>{l(c.name)}</text>
            <text x={x} y={y0 + 31} textAnchor={anchor} style={{ ...note, fontSize: 12, fill: `var(--${c.dosha}-text)` }}>{l(OJAS_HONEY.subtle)} {t(`dosha.${c.dosha}`)}</text>
          </g>
        );
      })}
    </svg>
  );
}
