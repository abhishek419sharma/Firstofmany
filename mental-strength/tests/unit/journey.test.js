import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  flattenDays, journeyState, nextStep, dayStatus, phaseOf, dayInPhase, isFirstOfPhase, isLastOfPhase, phaseSummary,
} from '../../src/core/journey.js';

const phases = [1, 2, 3, 4, 5, 6].map((p) => ({
  phase: p,
  title: `Phase ${p}`,
  days: Array.from({ length: 10 }, (_, i) => ({ day: (p - 1) * 10 + i + 1, id: `d${(p - 1) * 10 + i + 1}` })),
}));
const days = flattenDays(phases);
const done = (date, extra = {}) => ({ completedAt: `${date}T20:00:00.000Z`, completedOn: date, ...extra });

test('flattenDays tags each day with its phase', () => {
  assert.equal(days.length, 60);
  assert.equal(days[0].phase, 1);
  assert.equal(days[59].phase, 6);
  assert.equal(days[10].day, 11);
});

test('phase helpers', () => {
  assert.equal(phaseOf(1), 1);
  assert.equal(phaseOf(10), 1);
  assert.equal(phaseOf(11), 2);
  assert.equal(dayInPhase(20), 10);
  assert.ok(isFirstOfPhase(31));
  assert.ok(isLastOfPhase(60));
  assert.ok(!isLastOfPhase(59));
});

test('Day 1 is open on the first day', () => {
  const s = journeyState({ days, progress: {}, today: '2026-12-10' });
  assert.equal(s.status, 'available');
  assert.equal(s.currentDay, 1);
  assert.equal(s.completedCount, 0);
});

test('the next day opens the calendar day after completing one', () => {
  const progress = { d1: done('2026-12-10') };
  const same = journeyState({ days, progress, today: '2026-12-10' });
  assert.equal(same.status, 'waiting');
  assert.equal(same.currentDay, 2);
  assert.equal(same.nextOpensOn, '2026-12-11');
  const next = journeyState({ days, progress, today: '2026-12-11' });
  assert.equal(next.status, 'available');
  assert.equal(next.currentDay, 2);
});

test('missed days never skip a lesson', () => {
  const progress = { d1: done('2026-12-10'), d2: done('2026-12-11') };
  const s = journeyState({ days, progress, today: '2026-12-20' });
  assert.equal(s.status, 'available');
  assert.equal(s.currentDay, 3);
});

test('the journey finishes after Day 60', () => {
  const progress = Object.fromEntries(days.map((d, i) => [d.id, done(`2027-01-${String((i % 28) + 1).padStart(2, '0')}`)]));
  const s = journeyState({ days, progress, today: '2027-03-01' });
  assert.equal(s.status, 'finished');
  assert.equal(s.current, null);
  assert.equal(s.completedCount, 60);
});

test('nextStep walks Learn, Reflect, Act, then the check-in', () => {
  assert.equal(nextStep(undefined), 'learn');
  assert.equal(nextStep({ learnedAt: 'x' }), 'reflect');
  assert.equal(nextStep({ learnedAt: 'x', reflectedAt: 'x' }), 'act');
  assert.equal(nextStep({ learnedAt: 'x', reflectedAt: 'x', committedAt: 'x' }), 'checkin');
  assert.equal(nextStep({ reflectedAt: 'x', committedAt: 'x' }), 'learn');
  assert.equal(nextStep({ completedAt: 'x' }), null);
});

test('dayStatus marks done, current and locked days', () => {
  const progress = { d1: done('2026-12-10') };
  const s = journeyState({ days, progress, today: '2026-12-11' });
  assert.equal(dayStatus(days[0], s, progress), 'done');
  assert.equal(dayStatus(days[1], s, progress), 'current');
  assert.equal(dayStatus(days[2], s, progress), 'locked');
  const waiting = journeyState({ days, progress, today: '2026-12-10' });
  assert.equal(dayStatus(days[1], waiting, progress), 'locked');
});

test('phaseSummary counts honest answers and levels', () => {
  const progress = {
    d1: done('2026-12-10', { checkInId: 'c1', level: 'easy' }),
    d2: done('2026-12-11', { checkInId: 'c2', level: 'hard' }),
    d3: done('2026-12-12', { checkInId: 'c3', level: 'medium' }),
  };
  const checkIns = [
    { id: 'c1', didIt: 'yes' },
    { id: 'c2', didIt: 'partly' },
    { id: 'c3', didIt: 'no' },
  ];
  const s = phaseSummary(1, { days, progress, checkIns });
  assert.deepEqual(s, { days: 10, completed: 3, yes: 1, partly: 1, no: 1, levels: { easy: 1, medium: 0, hard: 1 } });
});
