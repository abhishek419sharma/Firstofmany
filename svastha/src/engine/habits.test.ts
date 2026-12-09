import { describe, expect, it } from 'vitest';
import { bestStreak, currentStreak, habitNudge, ticksIn, weekday, type HabitLog } from './habits';
import { weekOf } from './dates';

const log = (days: string[], id = 'h'): HabitLog => Object.fromEntries(days.map((d) => [d, [id]]));

describe('habit tracker', () => {
  it('knows the weekday of a date', () => {
    expect(weekday('2026-12-06')).toBe(0); // a Sunday
    expect(weekday('2026-12-09')).toBe(3); // a Wednesday
    expect(weekday('1970-01-01')).toBe(4); // a Thursday
  });

  it('counts the current streak, and an unticked today does not break it', () => {
    const l = log(['2026-12-06', '2026-12-07', '2026-12-08']);
    expect(currentStreak(l, 'h', '2026-12-08')).toBe(3);
    expect(currentStreak(l, 'h', '2026-12-09')).toBe(3);
    expect(currentStreak(l, 'h', '2026-12-10')).toBe(0);
    expect(currentStreak({ ...l, '2026-12-09': ['h'] }, 'h', '2026-12-09')).toBe(4);
    expect(currentStreak(l, 'other', '2026-12-08')).toBe(0);
  });

  it('skips the days a habit is not set for', () => {
    // Weekdays only (Monday to Friday): Friday 4 December, then Monday 7 and Tuesday 8.
    const l = log(['2026-12-04', '2026-12-07', '2026-12-08']);
    const weekdays = [1, 2, 3, 4, 5];
    expect(currentStreak(l, 'h', '2026-12-08', weekdays)).toBe(3);
    expect(currentStreak(l, 'h', '2026-12-08')).toBe(2);
    expect(bestStreak(l, 'h', weekdays)).toBe(3);
    expect(bestStreak(l, 'h')).toBe(2);
  });

  it('finds the best streak anywhere in the log', () => {
    const l = log(['2026-11-01', '2026-11-02', '2026-11-03', '2026-11-04', '2026-11-10', '2026-12-01', '2026-12-02']);
    expect(bestStreak(l, 'h')).toBe(4);
    expect(bestStreak({}, 'h')).toBe(0);
  });

  it('counts the ticks in a week', () => {
    const week = weekOf('2026-12-09');
    expect(ticksIn(log(['2026-12-07', '2026-12-09', '2026-12-20']), 'h', week)).toBe(2);
  });

  it('gives a gentle nudge for each situation', () => {
    const today = '2026-12-09';
    expect(habitNudge({}, 'h', today, '2026-12-09')).toBe('start');
    expect(habitNudge(log([today]), 'h', today, '2026-12-09')).toBe('today');
    expect(habitNudge(log(['2026-12-08']), 'h', today, '2026-12-01')).toBe('keepGoing');
    expect(habitNudge(log(['2026-12-06', '2026-12-07', '2026-12-08']), 'h', today, '2026-12-01')).toBe('streak');
    expect(habitNudge(log(['2026-12-07', '2026-12-08', today]), 'h', today, '2026-12-01')).toBe('streak');
    expect(habitNudge(log(['2026-12-07']), 'h', today, '2026-12-01')).toBe('missedOne');
    expect(habitNudge(log(['2026-12-01']), 'h', today, '2026-12-01')).toBe('missedMore');
  });

  it('calls a long, steady habit settling in', () => {
    const today = '2026-12-09';
    const days = Array.from({ length: 40 }, (_, i) => {
      const d = new Date(Date.UTC(2026, 11, 9 - i));
      return d.toISOString().slice(0, 10);
    }).filter((_, i) => i % 5 !== 3); // four days in five
    expect(habitNudge(log(days), 'h', today, '2026-10-30')).toBe('settling');
    // Too new to be settling, however steady.
    expect(habitNudge(log(days), 'h', today, '2026-11-25')).toBe('streak');
  });
});
