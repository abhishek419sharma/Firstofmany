/**
 * The six tastes in pictures: a colour family for each (shared by diagrams and interactives, with the matching
 * .t-<taste> classes in index.css) and a small glyph to place inside a larger <svg>. Decorative; a taste's name
 * always appears beside it.
 */
import type { Taste } from '@/content/foods/types';

/** Jaggery brown for sweet, lemon yellow for sour, sea blue for salty, chilli red for pungent, neem green for bitter, jamun purple for astringent. */
export const TASTE_TONE: Record<Taste, { fill: string; edge: string; text: string }> = {
  sweet: { fill: 'var(--sandal-tint)', edge: 'var(--sandal-strong)', text: 'var(--sandal-text)' },
  sour: { fill: 'var(--turmeric-tint)', edge: 'var(--turmeric-strong)', text: 'var(--turmeric-text)' },
  salty: { fill: 'var(--indigo-tint)', edge: 'var(--indigo)', text: 'var(--indigo)' },
  pungent: { fill: 'var(--kumkum-tint)', edge: 'var(--kumkum)', text: 'var(--kumkum)' },
  bitter: { fill: 'var(--neem-tint)', edge: 'var(--neem)', text: 'var(--neem)' },
  astringent: { fill: 'var(--vata-tint)', edge: 'var(--vata)', text: 'var(--vata-text)' },
};

const f = (n: number) => n.toFixed(1);

/** Sweet a drop of jaggery syrup, sour a lime slice, salty three crystals, pungent a chilli, bitter a neem leaf, astringent a jamun. */
export function TasteGlyph({ taste, cx, cy, r = 10 }: { taste: Taste; cx: number; cy: number; r?: number }) {
  const { fill, edge } = TASTE_TONE[taste];
  const line = { stroke: edge, strokeWidth: Math.max(1, r * 0.13), strokeLinejoin: 'round', strokeLinecap: 'round' } as const;
  switch (taste) {
    case 'sweet':
      return (
        <path
          d={`M${f(cx)} ${f(cy - r)}C${f(cx + r * 0.95)} ${f(cy - r * 0.05)} ${f(cx + r * 0.75)} ${f(cy + r)} ${f(cx)} ${f(cy + r)}C${f(cx - r * 0.75)} ${f(cy + r)} ${f(cx - r * 0.95)} ${f(cy - r * 0.05)} ${f(cx)} ${f(cy - r)}Z`}
          fill={fill}
          {...line}
        />
      );
    case 'sour':
      return (
        <g>
          <circle cx={cx} cy={cy} r={r} fill={fill} {...line} />
          <circle cx={cx} cy={cy} r={r * 0.72} fill="none" stroke={edge} strokeWidth={Math.max(0.8, r * 0.08)} />
          {Array.from({ length: 6 }, (_, k) => {
            const a = (k * Math.PI) / 3;
            return <path key={k} d={`M${f(cx)} ${f(cy)}L${f(cx + r * 0.72 * Math.cos(a))} ${f(cy + r * 0.72 * Math.sin(a))}`} stroke={edge} strokeWidth={Math.max(0.8, r * 0.08)} />;
          })}
        </g>
      );
    case 'salty': {
      const s = r * 0.48;
      return (
        <g fill={fill} {...line}>
          {[[-0.45, 0.35], [0.5, 0.4], [0.02, -0.45]].map(([dx, dy], k) => (
            <rect key={k} x={f(cx + dx! * r - s / 2)} y={f(cy + dy! * r - s / 2)} width={f(s)} height={f(s)} transform={`rotate(${15 + k * 25} ${f(cx + dx! * r)} ${f(cy + dy! * r)})`} />
          ))}
        </g>
      );
    }
    case 'pungent':
      return (
        <g strokeLinecap="round" fill="none">
          <path d={`M${f(cx - r * 0.5)} ${f(cy - r * 0.55)}C${f(cx + r * 0.35)} ${f(cy - r * 0.6)} ${f(cx + r * 0.7)} ${f(cy + r * 0.15)} ${f(cx + r * 0.25)} ${f(cy + r)}`} stroke={edge} strokeWidth={f(r * 0.55)} />
          <path d={`M${f(cx - r * 0.5)} ${f(cy - r * 0.55)}C${f(cx + r * 0.35)} ${f(cy - r * 0.6)} ${f(cx + r * 0.7)} ${f(cy + r * 0.15)} ${f(cx + r * 0.25)} ${f(cy + r)}`} stroke={fill} strokeWidth={f(r * 0.22)} opacity=".7" />
          <path d={`M${f(cx - r * 0.5)} ${f(cy - r * 0.55)}l${f(-r * 0.32)} ${f(-r * 0.38)}`} stroke="var(--neem)" strokeWidth={f(Math.max(1.2, r * 0.18))} />
        </g>
      );
    case 'bitter':
      return (
        <g>
          <path
            d={`M${f(cx - r * 0.2)} ${f(cy + r)}C${f(cx - r * 1.05)} ${f(cy + r * 0.1)} ${f(cx - r * 0.5)} ${f(cy - r * 0.85)} ${f(cx + r * 0.55)} ${f(cy - r)}C${f(cx + r * 0.75)} ${f(cy - r * 0.05)} ${f(cx + r * 0.3)} ${f(cy + r * 0.7)} ${f(cx - r * 0.2)} ${f(cy + r)}Z`}
            fill={fill}
            {...line}
          />
          <path d={`M${f(cx - r * 0.2)} ${f(cy + r)}Q${f(cx + r * 0.05)} ${f(cy)} ${f(cx + r * 0.55)} ${f(cy - r)}`} fill="none" stroke={edge} strokeWidth={Math.max(0.8, r * 0.08)} />
        </g>
      );
    case 'astringent':
      return (
        <g>
          <ellipse cx={cx} cy={cy + r * 0.1} rx={r * 0.72} ry={r * 0.9} fill={fill} {...line} />
          <path d={`M${f(cx)} ${f(cy - r * 0.8)}l${f(r * 0.05)} ${f(-r * 0.3)}`} stroke="var(--neem)" strokeWidth={Math.max(1, r * 0.14)} strokeLinecap="round" />
          <ellipse cx={cx - r * 0.25} cy={cy - r * 0.2} rx={r * 0.14} ry={r * 0.26} fill="var(--surface)" opacity=".7" />
        </g>
      );
  }
}
