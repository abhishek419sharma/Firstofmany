/** A row of taste pills for the diagrams: each taste's name on its own colour. */
import { useL } from '@/app/hooks';
import type { Taste } from '@/content/foods/types';
import { TASTE_BY_ID } from '@/content/visuals/m08';
import { TASTE_TONE } from '@/art/tastes';
import { label } from './kit';

export function TastePills({ tastes, x, y }: { tastes: Taste[]; x: number; y: number }) {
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
