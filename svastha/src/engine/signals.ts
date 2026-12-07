/** Weekly early-signals check-ins (Lesson 7.2): which week a day falls in, and how the ticked signals add up by dosha. */
import type { Dosha } from '@/content/schema';
import { addDays, dayNumber, ymdFromISO } from './dates';

export type SignalCounts = Record<Dosha, number>;
const ORDER: Dosha[] = ['vata', 'pitta', 'kapha'];

/** The Monday that starts the week containing `iso` ("YYYY-MM-DD"). 1 January 1970 was a Thursday. */
export function weekStart(iso: string): string {
  const n = dayNumber(ymdFromISO(iso));
  return addDays(iso, -(((n + 3) % 7) + 7) % 7);
}

/** How many of the ticked signals belong to each dosha. Ids that are not in `signals` are ignored. */
export function signalCounts(ticked: readonly string[], signals: readonly { id: string; dosha: Dosha }[]): SignalCounts {
  const out: SignalCounts = { vata: 0, pitta: 0, kapha: 0 };
  const set = new Set(ticked);
  for (const s of signals) if (set.has(s.id)) out[s.dosha]++;
  return out;
}

/** The dosha or doshas with the most signals, in Vata–Pitta–Kapha order; empty when nothing is ticked. */
export function leadingDoshas(c: SignalCounts): Dosha[] {
  const max = Math.max(c.vata, c.pitta, c.kapha);
  return max === 0 ? [] : ORDER.filter((d) => c[d] === max);
}
