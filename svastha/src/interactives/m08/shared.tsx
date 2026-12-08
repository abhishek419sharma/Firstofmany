/** Pieces shared by the Module 8 interactives: template filling, signed numbers, and a calm-or-raise meter. */
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';

export const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => String(vars[k] ?? ''));

/** +2, 0 or −2, with a true minus sign. */
export const signed = (n: number) => (n > 0 ? `+${n}` : n < 0 ? `−${-n}` : '0');

/**
 * A bar for one dosha that grows left from the centre when the total calms it (green) and right when it raises it
 * (red). `max` is the total that fills one side. `mine` marks the learner's own doshas.
 */
export function CalmMeter({ dosha, value, max, label, mine }: { dosha: Dosha; value: number; max: number; label: string; mine?: string }) {
  const { t } = useTranslation();
  const w = Math.min(1, Math.abs(value) / max) * 50;
  return (
    <div className={`calm-meter d-${dosha}${mine ? ' mine' : ''}`} role="img" aria-label={label}>
      <span className="calm-name" aria-hidden="true">
        {t(`dosha.${dosha}`)}
        {mine && <small>{mine}</small>}
      </span>
      <span className="calm-track" aria-hidden="true">
        <span className="calm-mid" />
        {value !== 0 && <span className={`calm-bar ${value < 0 ? 'calm-down' : 'calm-up'}`} style={{ width: `${w}%`, [value < 0 ? 'right' : 'left']: '50%' }} />}
      </span>
      <span className="calm-value" aria-hidden="true">{signed(value)}</span>
    </div>
  );
}
