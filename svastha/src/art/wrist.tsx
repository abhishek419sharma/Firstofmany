/**
 * An inner wrist seen from the palm side, thumb side at the top, with a practitioner's three fingertips resting on
 * the pulse: ring finger, middle finger and index finger from left to right, the index finger nearest the hand.
 * Drawn in a 360 × 190 box. Shared by the 7.4 diagram and the pulse demo; it carries no text of its own.
 */
import type { Dosha } from '@/content/schema';

/** Where each finger rests, left to right: Kapha (ring), Pitta (middle), Vata (index). */
export const FINGER_X: Record<Dosha, number> = { kapha: 134, pitta: 186, vata: 238 };
export const WRIST = { top: 74, bottom: 148, crease: 262, artery: 90, tip: 98 } as const;

const ink = { stroke: 'var(--ink)', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

export function Wrist({ active }: { active?: Dosha | null }) {
  const { top, bottom, crease, artery, tip } = WRIST;
  return (
    <g>
      {/* Forearm */}
      <path d={`M0 ${top}H${crease}V${bottom}H0`} fill="var(--sandal-tint)" {...ink} />
      {/* Base of the palm and the thumb */}
      <path d={`M${crease} ${top}C${crease + 16} ${top - 4} ${crease + 34} ${top - 14} ${crease + 50} ${top - 24}C${crease + 64} ${top - 34} ${crease + 80} ${top - 50} 360 ${top - 58}V${bottom + 22}C${crease + 60} ${bottom + 14} ${crease + 24} ${bottom + 6} ${crease} ${bottom}`} fill="var(--sandal-tint)" {...ink} />
      <path d={`M${crease + 50} ${top - 24}C${crease + 70} ${top - 6} ${crease + 84} ${top + 6} 360 ${top + 10}`} fill="none" stroke="var(--ink-muted)" strokeWidth="1.3" strokeLinecap="round" />
      {/* Wrist crease */}
      <path d={`M${crease} ${top + 2}C${crease - 4} ${top + 26} ${crease - 4} ${bottom - 26} ${crease} ${bottom - 2}`} fill="none" stroke="var(--ink-muted)" strokeWidth="1.3" />
      {/* The pulse, along the thumb side */}
      <path d={`M24 ${artery}H${crease - 8}`} stroke="var(--kumkum)" strokeWidth="1.6" strokeDasharray="5 4" strokeLinecap="round" opacity=".75" />
      {/* The practitioner's fingertips */}
      {(Object.keys(FINGER_X) as Dosha[]).map((d) => {
        const x = FINGER_X[d];
        const on = active === d;
        return (
          <g key={d}>
            {on && <ellipse cx={x} cy={artery} rx="24" ry="9" fill={`var(--${d}-tint)`} stroke={`var(--${d})`} strokeWidth="1.4" />}
            <path d={`M${x - 17} 0V${tip - 17}a17 17 0 0 0 34 0V0`} fill="var(--sandal)" {...ink} stroke={on ? `var(--${d})` : 'var(--ink)'} strokeWidth={on ? 3 : 1.6} />
            <rect x={x - 10} y={tip - 30} width="20" height="20" rx="8" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.2" opacity=".9" />
            <path d={`M${x - 17} ${tip - 52}h34`} stroke="var(--ink-muted)" strokeWidth="1" />
          </g>
        );
      })}
    </g>
  );
}
