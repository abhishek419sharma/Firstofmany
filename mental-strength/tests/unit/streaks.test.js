import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeStreak, awaySummary } from '../../src/core/streaks.js';
import { addDays } from '../../src/core/dates.js';

const run = (start, n) => Array.from({ length: n }, (_, i) => addDays(start, i));

test('no completed days: no streak, two freezes', () => {
  const s = computeStreak({ completedOn: [], today: '2026-12-10' });
  assert.equal(s.current, 0);
  assert.equal(s.freezes, 2);
  assert.deepEqual(s.history, []);
});

test('consecutive days build the streak, including today', () => {
  const s = computeStreak({ completedOn: run('2026-12-10', 3), today: '2026-12-12' });
  assert.equal(s.current, 3);
  assert.equal(s.best, 3);
  assert.ok(s.doneToday);
});

test('today not done yet does not break the streak', () => {
  const s = computeStreak({ completedOn: run('2026-12-10', 3), today: '2026-12-13' });
  assert.equal(s.current, 3);
  assert.equal(s.doneToday, false);
  assert.equal(s.used, 0);
});

test('a missed day uses a freeze and keeps the streak', () => {
  const s = computeStreak({ completedOn: ['2026-12-10', '2026-12-11', '2026-12-13'], today: '2026-12-13' });
  assert.equal(s.current, 3);
  assert.equal(s.freezes, 1);
  assert.equal(s.used, 1);
  assert.deepEqual(s.history.map((h) => h.status), ['done', 'done', 'frozen']);
});

test('with no freezes left the streak restarts', () => {
  // Days 10 and 11 done, then 3 days missed: 2 freezes cover two, the third resets.
  const s = computeStreak({ completedOn: ['2026-12-10', '2026-12-11', '2026-12-15'], today: '2026-12-15' });
  assert.deepEqual(s.history.map((h) => h.status), ['done', 'done', 'frozen', 'frozen', 'missed']);
  assert.equal(s.current, 1);
  assert.equal(s.best, 2);
  assert.equal(s.freezes, 0);
});

test('freezes are not spent when there is no streak to protect', () => {
  const s = computeStreak({ completedOn: ['2026-12-10'], today: '2026-12-20' });
  assert.equal(s.current, 0);
  assert.equal(s.used, 2);
  assert.equal(s.freezes, 0);
  assert.equal(s.history.filter((h) => h.status === 'missed').length, 7);
});

test('every 7 completed days earns a freeze, up to 3', () => {
  const s = computeStreak({ completedOn: run('2026-12-01', 7), today: '2026-12-07' });
  assert.equal(s.freezes, 3);
  assert.equal(s.earned, 1);
  const s2 = computeStreak({ completedOn: run('2026-12-01', 14), today: '2026-12-14' });
  assert.equal(s2.freezes, 3, 'the bank holds at most 3');
  assert.equal(s2.earned, 1);
});

test('a used freeze can be earned back', () => {
  // Miss one day early (2 → 1 freeze), then 7 completed days earn one back.
  const dates = ['2026-12-01', ...run('2026-12-03', 6)];
  const s = computeStreak({ completedOn: dates, today: '2026-12-08' });
  assert.equal(s.used, 1);
  assert.equal(s.earned, 1);
  assert.equal(s.freezes, 2);
  assert.equal(s.current, 7);
});

test('nothing counts as missed after the journey is finished', () => {
  const s = computeStreak({ completedOn: run('2026-12-01', 3), today: '2026-12-30', finishedOn: '2026-12-03' });
  assert.equal(s.current, 3);
  assert.equal(s.used, 0);
  assert.equal(s.history.length, 3);
});

test('awaySummary reports unseen frozen and missed days', () => {
  const s = computeStreak({ completedOn: ['2026-12-10', '2026-12-11'], today: '2026-12-15' });
  const away = awaySummary(s, '2026-12-11');
  assert.deepEqual(away, { days: 3, frozen: 2, missed: 1, restarted: true, from: '2026-12-12', to: '2026-12-14' });
  assert.equal(awaySummary(s, '2026-12-14'), null);
  const kept = computeStreak({ completedOn: ['2026-12-10', '2026-12-11'], today: '2026-12-13' });
  assert.deepEqual(awaySummary(kept, null), { days: 1, frozen: 1, missed: 0, restarted: false, from: '2026-12-12', to: '2026-12-12' });
});
