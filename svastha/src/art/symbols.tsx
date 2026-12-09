/**
 * Shared SVG marks: the five elements on their traditional yantra shapes, and a dosha badge built from the
 * icon set. Fragments to place inside a larger <svg>; colours come from the design tokens.
 */
import type { Dosha } from '@/content/schema';
import type { ElementId } from '@/content/visuals/m02';

export const ELEMENT_WASH: Record<ElementId, string> = {
  space: 'var(--indigo-tint)',
  air: 'var(--vata-tint)',
  fire: 'var(--kumkum-tint)',
  water: 'var(--kapha-tint)',
  earth: 'var(--turmeric-tint)',
};

type MarkProps = { cx: number; cy: number; r: number; sw?: number };

/** An element drawn on its yantra: space a circle with a centre point, air a six-pointed star, fire a triangle, water a crescent under a wave, earth a square. */
export function Yantra({ id, cx, cy, r, sw = 1.5, wash = ELEMENT_WASH[id] }: MarkProps & { id: ElementId; wash?: string }) {
  const line = { stroke: 'var(--ink)', strokeWidth: sw, strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
  switch (id) {
    case 'space':
      return (
        <g>
          <circle cx={cx} cy={cy} r={r} fill={wash} {...line} />
          <circle cx={cx} cy={cy} r={Math.max(1.6, r * 0.13)} fill="var(--ink)" />
        </g>
      );
    case 'air': {
      const h = r * 0.866;
      const up = `M${cx} ${cy - r}L${cx + h} ${cy + r / 2}L${cx - h} ${cy + r / 2}Z`;
      const down = `M${cx} ${cy + r}L${cx + h} ${cy - r / 2}L${cx - h} ${cy - r / 2}Z`;
      return (
        <g>
          <path d={up} fill={wash} />
          <path d={down} fill={wash} />
          <path d={up} fill="none" {...line} />
          <path d={down} fill="none" {...line} />
        </g>
      );
    }
    case 'fire':
      return <path d={`M${cx} ${cy - r}L${cx + r * 0.98} ${cy + r * 0.72}L${cx - r * 0.98} ${cy + r * 0.72}Z`} fill={wash} {...line} />;
    case 'water': {
      const y0 = cy - r * 0.05;
      const w = r * 0.5, wy = cy - r * 0.62;
      return (
        <g>
          <path d={`M${cx - r} ${y0}a${r} ${r} 0 0 0 ${2 * r} 0a${r} ${r * 0.62} 0 0 1 ${-2 * r} 0Z`} fill={wash} {...line} />
          <path d={`M${cx - w} ${wy}c${w * 0.33} ${-w * 0.25} ${w * 0.67} ${-w * 0.25} ${w} 0s${w * 0.67} ${w * 0.25} ${w} 0`} fill="none" {...line} />
        </g>
      );
    }
    case 'earth': {
      const s = r * 0.86;
      return <rect x={cx - s} y={cy - s} width={2 * s} height={2 * s} rx={r * 0.06} fill={wash} {...line} />;
    }
  }
}

/** A dosha's badge: its tinted disc with the dosha's icon (wind, flame or drop over earth) drawn in its colour. */
export function DoshaMark({ dosha, cx, cy, r }: MarkProps & { dosha: Dosha }) {
  const s = r * 1.3;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={`var(--${dosha}-tint)`} stroke={`var(--${dosha})`} strokeWidth="1.6" />
      <g fill="none" stroke={`var(--${dosha}-text)`} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <use href={`#i-${dosha}`} x={cx - s / 2} y={cy - s / 2} width={s} height={s} />
      </g>
    </g>
  );
}

/** An element's yantra as a small inline icon for HTML text and buttons. */
export function YantraIcon({ id, className }: { id: ElementId; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`yantra-icon${className ? ` ${className}` : ''}`} aria-hidden="true" focusable="false">
      <Yantra id={id} cx={12} cy={12} r={9.5} sw={1.4} />
    </svg>
  );
}
