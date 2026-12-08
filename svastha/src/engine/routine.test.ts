import { describe, expect, it } from 'vitest';
import { judgeDay, practiceTimes, PRACTICES, sortRoutine, suggestRoutine, SUGGESTED, SUGGESTED_FOCUS, windDown } from './routine';

const hm = (h: number, m = 0) => h * 60 + m;

describe('routine times', () => {
  it('runs the morning in the classical order, one practice after another, and breakfast waits for it', () => {
    const t = practiceTimes(['elimination', 'teeth', 'abhyanga', 'exercise', 'bath', 'breakfast'], hm(6, 30), hm(22, 30), null);
    expect(t.wake).toBe(hm(6, 30));
    expect(t.elimination).toBe(hm(6, 35));
    expect(t.teeth).toBe(hm(6, 45));
    expect(t.abhyanga).toBe(hm(6, 50));
    expect(t.exercise).toBe(hm(7, 5));
    expect(t.bath).toBe(hm(7, 35));
    // The bath ends at 7:50, so breakfast moves from 7:30 to 8:00.
    expect(t.breakfast).toBe(hm(8));
    expect(t.sleep).toBe(hm(22, 30));
  });

  it('places the day and the evening from the meal plan and the sleep time', () => {
    const t = practiceTimes(['breakfast', 'lunch', 'walk-lunch', 'dinner', 'walk-dinner', 'wind-down', 'foot-massage'], hm(6, 30), hm(22, 30), null);
    expect(t.breakfast).toBe(hm(7, 30));
    expect(t.lunch).toBe(hm(12));
    expect(t['walk-lunch']).toBe(hm(12, 30));
    expect(t.dinner).toBe(hm(19, 30));
    expect(t['walk-dinner']).toBe(hm(20));
    expect(t['wind-down']).toBe(hm(21, 30));
    expect(t['foot-massage']).toBe(hm(22, 10));
  });

  it('keeps a late night on the same night', () => {
    const t = practiceTimes(['wind-down'], hm(8), hm(0, 30), null);
    expect(t.sleep).toBe(hm(24, 30));
    expect(t['wind-down']).toBe(hm(23, 30));
  });

  it('suggests a routine for each dosha, always with waking and sleep, and three practices to start with', () => {
    for (const key of ['general', 'vata', 'pitta', 'kapha'] as const) {
      expect(SUGGESTED[key]).toContain('wake');
      expect(SUGGESTED[key]).toContain('sleep');
      expect(SUGGESTED_FOCUS[key]).toHaveLength(3);
      for (const f of SUGGESTED_FOCUS[key]) expect(SUGGESTED[key], `${key} ${f}`).toContain(f);
      const r = suggestRoutine(hm(6, 30), hm(22, 30), key === 'general' ? null : key);
      expect(r.items[0]!.id).toBe('wake');
      expect(r.items.at(-1)!.id).toBe('sleep');
      const times = r.items.map((x) => x.at);
      expect(times, key).toEqual([...times].sort((a, b) => a - b));
    }
  });

  it('sorts by time from waking, with the classical order for ties', () => {
    const sorted = sortRoutine([
      { id: 'sleep', at: hm(0, 30) }, { id: 'teeth', at: hm(7) }, { id: 'wake', at: hm(7) }, { id: 'dinner', at: hm(20) },
    ]);
    expect(sorted.map((x) => x.id)).toEqual(['wake', 'teeth', 'dinner', 'sleep']);
  });

  it('lists every practice once', () => {
    expect(new Set(PRACTICES.map((p) => p.id)).size).toBe(PRACTICES.length);
  });
});

describe('your day against the dosha clock', () => {
  it('finds an early, regular day in step with the clock', () => {
    const v = judgeDay({ wake: hm(5, 45), exercise: hm(6, 15), mainMeal: hm(12, 30), dinner: hm(19), screensOff: hm(21), sleep: hm(22) });
    expect(v.map((x) => x.verdict)).toEqual(['with', 'with', 'with', 'with', 'with', 'with']);
  });

  it('flags a late day against it, item by item', () => {
    const v = judgeDay({ wake: hm(9), exercise: null, mainMeal: hm(21), dinner: hm(23, 30), screensOff: hm(0, 45), sleep: hm(1) });
    expect(v.map((x) => x.verdict)).toEqual(['against', 'against', 'against', 'against', 'against', 'against']);
  });

  it('calls the in-between cases close', () => {
    const v = judgeDay({ wake: hm(6, 45), exercise: hm(18), mainMeal: hm(15), dinner: hm(20, 30), screensOff: hm(22), sleep: hm(22, 45) });
    expect(v.map((x) => x.verdict)).toEqual(['close', 'close', 'close', 'close', 'close', 'close']);
  });
});

describe('the wind-down', () => {
  it('counts back from sleep, and checks the length and the screens', () => {
    const w = windDown([{ id: 'screens-off', minutes: 5 }, { id: 'shower', minutes: 15 }, { id: 'read', minutes: 20 }, { id: 'foot-massage', minutes: 10 }], hm(22, 30));
    expect(w.total).toBe(50);
    expect(w.start).toBe(hm(21, 40));
    expect(w.starts.map((s) => s.at)).toEqual([hm(21, 40), hm(21, 45), hm(22), hm(22, 20)]);
    expect(w.flags).toEqual(['screens-late']);
  });

  it('asks for screens off, an hour or so in all, and an earlier night', () => {
    expect(windDown([{ id: 'read', minutes: 20 }], hm(23, 30)).flags).toEqual(['short', 'no-screens-off', 'late-sleep']);
    expect(windDown([{ id: 'screens-off', minutes: 60 }, { id: 'read', minutes: 40 }], hm(22)).flags).toEqual(['long']);
    expect(windDown([], hm(22)).flags).toEqual([]);
  });
});
