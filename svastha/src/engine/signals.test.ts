import { describe, expect, it } from 'vitest';
import { SIGNALS } from '@/content/visuals/m07';
import { leadingDoshas, signalCounts, weekStart } from './signals';

describe('early signals check-ins', () => {
  it('finds the Monday that starts the week', () => {
    expect(weekStart('2026-12-07')).toBe('2026-12-07'); // a Monday
    expect(weekStart('2026-12-13')).toBe('2026-12-07'); // the Sunday after
    expect(weekStart('2026-12-06')).toBe('2026-11-30'); // the Sunday before
    expect(weekStart('2027-01-01')).toBe('2026-12-28'); // across the new year
  });

  it('has six signals for each dosha, with unique ids', () => {
    expect(new Set(SIGNALS.map((s) => s.id)).size).toBe(SIGNALS.length);
    for (const d of ['vata', 'pitta', 'kapha'] as const) expect(SIGNALS.filter((s) => s.dosha === d)).toHaveLength(6);
  });

  it('counts ticked signals by dosha and ignores unknown ids', () => {
    expect(signalCounts(['dry-skin', 'gas', 'hot', 'nonsense'], SIGNALS)).toEqual({ vata: 2, pitta: 1, kapha: 0 });
    expect(signalCounts([], SIGNALS)).toEqual({ vata: 0, pitta: 0, kapha: 0 });
  });

  it('names the leading dosha, every dosha in a tie, and none for an empty week', () => {
    expect(leadingDoshas({ vata: 2, pitta: 1, kapha: 0 })).toEqual(['vata']);
    expect(leadingDoshas({ vata: 1, pitta: 3, kapha: 3 })).toEqual(['pitta', 'kapha']);
    expect(leadingDoshas({ vata: 0, pitta: 0, kapha: 0 })).toEqual([]);
  });
});
