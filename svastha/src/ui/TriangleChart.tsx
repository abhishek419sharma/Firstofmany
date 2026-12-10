/**
 * The constitution triangle: Vata at the top, Kapha bottom left, Pitta bottom right. The seven regions come from
 * the scoring thresholds (engine/ternary.ts), so a point always sits in the region its type names. A Prakriti
 * result is a filled dot and a Vikriti result a ring, joined by an arrow.
 *
 * The chart is a picture: its words are in the `title` (and the page around it). Where the regions can be
 * chosen, the interactive also offers a button for each type, so it works without a pointer.
 */
import { useId } from 'react';
import type { ConstitutionType, Dosha, DoshaVector } from '@/content/schema';
import { REGIONS, REGION_LABEL_AT, regionPath, toPoint, TRI_HEIGHT, typeDoshas } from '@/engine/ternary';

export type Marker = { percent: DoshaVector; kind: 'dot' | 'ring'; label?: string };

const SIDE = 300;
const OX = 44;
const OY = 34;
const W = SIDE + OX * 2;
const H = Math.round(SIDE * TRI_HEIGHT + OY + 40);

const at = (p: DoshaVector) => {
  const q = toPoint(p);
  return { x: OX + q.x * SIDE, y: OY + q.y * SIDE };
};

export function regionFill(type: ConstitutionType, strong = false): string {
  if (type === 'VPK') return strong ? 'var(--sandal-tint)' : 'var(--paper-sunk)';
  const [a, b] = typeDoshas(type) as [Dosha, Dosha | undefined];
  const tint = (d: Dosha) => (strong ? `color-mix(in srgb, var(--${d}) 30%, var(--${d}-tint))` : `var(--${d}-tint)`);
  return b ? `color-mix(in srgb, ${tint(a)} 50%, ${tint(b)})` : tint(a);
}

/**
 * A region's short label, built from the dosha names: the first letter of each in English (V, VP, VPK), the
 * first syllable of each in Hindi (वा, वा-पि, वा-पि-क).
 */
function regionLetters(type: ConstitutionType, names: Record<Dosha, string>): string {
  const first = (s: string) => [...new Intl.Segmenter(undefined, { granularity: 'grapheme' }).segment(s)][0]?.segment ?? '';
  const parts = typeDoshas(type).map((d) => first(names[d]));
  return parts.join(parts.some((x) => /[^A-Za-z]/.test(x)) ? '-' : '');
}

/** Lines of equal share, every 20 points, to read a point's percentages from. */
function Grid() {
  const lines: string[] = [];
  for (const share of [20, 40, 60, 80]) {
    const r = 100 - share;
    for (const [a, b] of [
      [{ vata: share, pitta: r, kapha: 0 }, { vata: share, pitta: 0, kapha: r }],
      [{ vata: r, pitta: share, kapha: 0 }, { vata: 0, pitta: share, kapha: r }],
      [{ vata: r, pitta: 0, kapha: share }, { vata: 0, pitta: r, kapha: share }],
    ] as [DoshaVector, DoshaVector][]) {
      const p = at(a);
      const q = at(b);
      lines.push(`M${p.x.toFixed(1)} ${p.y.toFixed(1)} L${q.x.toFixed(1)} ${q.y.toFixed(1)}`);
    }
  }
  return <path d={lines.join(' ')} fill="none" stroke="var(--line-strong)" strokeWidth="0.6" strokeDasharray="2 3" opacity="0.7" />;
}

export function TriangleChart({
  title,
  names,
  markers = [],
  trail = [],
  selected = null,
  onSelect,
  regionLabels = true,
  grid = false,
  className,
}: {
  title: string;
  names: Record<Dosha, string>;
  markers?: Marker[];
  trail?: DoshaVector[];
  selected?: ConstitutionType | null;
  onSelect?: (t: ConstitutionType) => void;
  regionLabels?: boolean;
  grid?: boolean;
  className?: string;
}) {
  const id = useId().replace(/:/g, '');
  const [from, to] = markers;
  const a = from ? at(from.percent) : null;
  const b = to ? at(to.percent) : null;
  const gap = a && b ? Math.hypot(b.x - a.x, b.y - a.y) : 0;
  return (
    <svg className={`tri-chart ${className ?? ''}`} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title}>
      <defs>
        <marker id={`arrow-${id}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" fill="var(--ink)" />
        </marker>
      </defs>
      <g aria-hidden="true">
        {REGIONS.map((r) => (
          <path
            key={r.type}
            d={regionPath(r.corners, SIDE, OX, OY)}
            fill={regionFill(r.type, selected === r.type)}
            stroke={selected === r.type ? 'var(--ink)' : 'var(--line-strong)'}
            strokeWidth={selected === r.type ? 2 : 0.8}
            strokeLinejoin="round"
            className={onSelect ? 'tri-region tri-region-pick' : 'tri-region'}
            onClick={onSelect ? () => onSelect(r.type) : undefined}
          />
        ))}
        {/* The selected region's outline again, on top of its neighbours. */}
        {selected && (
          <path d={regionPath(REGIONS.find((r) => r.type === selected)!.corners, SIDE, OX, OY)} fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" pointerEvents="none" />
        )}
        {grid && <Grid />}
        {regionLabels &&
          REGIONS.map((r) => {
            const p = at(REGION_LABEL_AT[r.type]);
            return (
              <text key={r.type} x={p.x} y={p.y + 4} textAnchor="middle" pointerEvents="none" style={{ font: '700 12px var(--f-body)', letterSpacing: '.06em', fill: 'var(--ink-muted)' }}>
                {regionLetters(r.type, names)}
              </text>
            );
          })}
        <text x={OX + SIDE / 2} y={OY - 14} textAnchor="middle" style={{ font: '600 14px var(--f-body)', fill: 'var(--vata-text)' }}>{names.vata}</text>
        <text x={OX - 6} y={OY + SIDE * TRI_HEIGHT + 24} textAnchor="start" style={{ font: '600 14px var(--f-body)', fill: 'var(--kapha-text)' }}>{names.kapha}</text>
        <text x={OX + SIDE + 6} y={OY + SIDE * TRI_HEIGHT + 24} textAnchor="end" style={{ font: '600 14px var(--f-body)', fill: 'var(--pitta-text)' }}>{names.pitta}</text>
        {trail.map((t, i) => {
          const p = at(t);
          return <circle key={i} cx={p.x} cy={p.y} r="3.5" fill="var(--ink-subtle)" opacity={0.25 + (0.5 * (i + 1)) / (trail.length + 1)} />;
        })}
        {a && b && gap > 16 && (
          <line
            x1={a.x + ((b.x - a.x) * 8) / gap}
            y1={a.y + ((b.y - a.y) * 8) / gap}
            x2={b.x - ((b.x - a.x) * 11) / gap}
            y2={b.y - ((b.y - a.y) * 11) / gap}
            stroke="var(--ink)"
            strokeWidth="1.8"
            markerEnd={`url(#arrow-${id})`}
          />
        )}
        {markers.map((m, i) => {
          const p = at(m.percent);
          return m.kind === 'dot' ? (
            <circle key={i} cx={p.x} cy={p.y} r="7" fill="var(--ink)" stroke="var(--surface)" strokeWidth="2" />
          ) : (
            <circle key={i} cx={p.x} cy={p.y} r="8" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
          );
        })}
      </g>
    </svg>
  );
}

/** The key under a chart with markers: what the dot and the ring mean. */
export function TriangleKey({ items }: { items: { kind: 'dot' | 'ring'; text: string }[] }) {
  return (
    <ul className="tri-key">
      {items.map((it) => (
        <li key={it.kind}>
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
            {it.kind === 'dot' ? <circle cx="10" cy="10" r="6" fill="var(--ink)" /> : <circle cx="10" cy="10" r="6.5" fill="none" stroke="var(--ink)" strokeWidth="2.2" />}
          </svg>
          <span>{it.text}</span>
        </li>
      ))}
    </ul>
  );
}
