/**
 * A flame for Module 5's diagrams and interactives, drawn with its base centre at (0, 0): about 38 tall and 30 wide
 * at scale 1. `height` stretches it upwards and `width` sideways, so the four states of agni can share one shape.
 */
import type { AgniState } from '@/engine/agni';

export const FLAME_OUTER = 'M0 0C-11 0-15-8-13-16-11-24-4-27-3-36-1-31 2-29 4-26 6-30 6-34 5-38 13-31 16-21 13-12 11-4 7 0 0 0Z';
export const FLAME_INNER = 'M0 0C-5 0-7-4-6-9-5-13-2-15-1-20 1-17 3-15 4-12 5-8 4-3 0 0Z';

/** The flame for each state of agni: steady, flickering and leaning, tall and sharp, or low and broad. */
export const AGNI_FLAME: Record<AgniState, { height: number; width: number; outer: string; skew?: number }> = {
  sama: { height: 1.25, width: 1.1, outer: 'var(--turmeric)' },
  vishama: { height: 1.05, width: 0.9, outer: 'var(--vata-tint)', skew: -16 },
  tikshna: { height: 1.75, width: 0.85, outer: 'var(--pitta)' },
  manda: { height: 0.55, width: 1.15, outer: 'var(--kapha-tint)' },
};

export function Flame({
  x, y, height = 1, width = 1, outer = 'var(--turmeric)', inner = 'var(--kumkum-tint)', className, opacity,
}: { x: number; y: number; height?: number; width?: number; outer?: string; inner?: string; className?: string; opacity?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={opacity}>
      {/* The class (a flicker, say) animates this middle group: a CSS transform would replace a transform attribute. */}
      <g className={className}>
        <g transform={`scale(${width} ${height})`}>
          <path d={FLAME_OUTER} fill={outer} stroke="var(--ink)" strokeWidth={1.3 / Math.max(width, height)} strokeLinejoin="round" />
          <path d={FLAME_INNER} fill={inner} />
        </g>
      </g>
    </g>
  );
}
