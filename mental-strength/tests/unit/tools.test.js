import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  cycleSeconds,
  cyclesFor,
  breathAt,
  askStats,
  cleanPlanData,
  planHasContent,
  planTexts,
  planTitle,
  sortedRungs,
  nextRung,
} from '../../src/core/tools.js';
import { loadJson } from './helpers.js';

const sos = await loadJson('sos.json');
const plans = await loadJson('plans.json');
const sigh = sos.breathe.patterns.find((p) => p.id === 'sigh');
const box = sos.breathe.patterns.find((p) => p.id === 'box');

test('breathing: cycles fill about the chosen time', () => {
  assert.equal(cycleSeconds(sigh), 9);
  assert.equal(cycleSeconds(box), 16);
  assert.equal(cyclesFor(sigh, 60), 7);
  assert.equal(cyclesFor(box, 60), 4);
  assert.equal(cyclesFor(sigh, 300), 33);
  assert.equal(cyclesFor(box, 5), 1);
});

test('breathing: the step at a moment in time', () => {
  assert.deepEqual(
    [0, 2.4, 2.5, 3.4, 3.5, 8.9, 9, 18.5].map((t) => breathAt(sigh, 7, t)).map((s) => [s.cycle, s.step.type]),
    [
      [1, 'in'],
      [1, 'in'],
      [1, 'top'],
      [1, 'top'],
      [1, 'out'],
      [1, 'out'],
      [2, 'in'],
      [3, 'in'],
    ],
  );
  const end = breathAt(sigh, 7, 63);
  assert.equal(end.done, true);
  assert.equal(end.total, 63);
  assert.equal(breathAt(box, 4, 10).step.type, 'out');
  assert.equal(Math.round(breathAt(box, 4, 10).left), 54);
});

test('rejection challenge numbers compare fear before with how it felt, on the same asks', () => {
  const s = askStats([
    { outcome: 'no', fearBefore: 8, feltAfter: 3 },
    { outcome: 'yes', fearBefore: 6, feltAfter: 2 },
    { outcome: 'pending', fearBefore: 9 },
    { outcome: 'no', fearBefore: 5, feltAfter: 4 },
  ]);
  assert.deepEqual(
    { total: s.total, no: s.no, yes: s.yes, pending: s.pending, rated: s.rated, fear: s.fearBefore, felt: s.feltAfter },
    { total: 4, no: 2, yes: 1, pending: 1, rated: 3, fear: 6.3, felt: 3 },
  );
  assert.equal(askStats([]).fearBefore, null);
});

test('plan cards keep only what the fields allow', () => {
  const kind = plans.kinds.sos;
  const opts = { patternIds: ['sigh', 'box'], valueIds: [] };
  const data = cleanPlanData(
    kind,
    {
      breathe: 'box',
      ground: '  5-4-3-2-1   with my senses ',
      unhook: '',
      plans: [
        { a: 'my heart races', b: 'breathe for a minute' },
        { a: '', b: '' },
        { a: 'I freeze', b: '' },
      ],
      extra: 'dropped',
    },
    opts,
  );
  assert.deepEqual(data, {
    breathe: 'box',
    ground: '5-4-3-2-1 with my senses',
    unhook: '',
    plans: [
      { a: 'my heart races', b: 'breathe for a minute' },
      { a: 'I freeze', b: '' },
    ],
  });
  assert.equal(cleanPlanData(kind, { breathe: 'hum' }, opts).breathe, '');
  assert.equal(planHasContent(kind, data), true);
  assert.equal(planHasContent(kind, cleanPlanData(kind, {}, opts)), false);
  assert.deepEqual(planTexts(kind, data), ['5-4-3-2-1 with my senses', 'my heart races breathe for a minute', 'I freeze ']);
});

test('values: at most three, known ones, each rated 1 to 10 if at all', () => {
  const kind = plans.kinds.values;
  const data = cleanPlanData(
    kind,
    {
      values: [
        { id: 'courage', why: 'It matters', lived: '7' },
        { id: 'courage', why: 'twice' },
        { id: 'made-up', why: 'no' },
        { id: 'family', lived: 11 },
        { id: 'honesty' },
        { id: 'humour' },
      ],
    },
    { valueIds: ['courage', 'family', 'honesty', 'humour'] },
  );
  assert.deepEqual(data.values, [
    { id: 'courage', why: 'It matters', lived: 7 },
    { id: 'family', why: '' },
    { id: 'honesty', why: '' },
  ]);
});

test('a promise tracker keeps dates only, and ticks alone are not content', () => {
  const kind = plans.kinds.promise;
  const data = cleanPlanData(kind, { days: ['2026-12-10', 'nope', '2026-12-09', '2026-12-10'] });
  assert.deepEqual(data.days, ['2026-12-09', '2026-12-10']);
  assert.equal(planHasContent(kind, data), false);
  assert.equal(planTitle(kind, { data: { promise: 'Walk after lunch' } }), 'Walk after lunch');
  assert.equal(planTitle(kind, { data: {} }), 'Promise to yourself');
});

test('ladder rungs go from least to most uncomfortable, and the next rung is the lowest not yet climbed', () => {
  const ladder = {
    data: {
      rungs: [
        { id: 'c', expected: 7, addedAt: '1', climbs: [] },
        { id: 'a', expected: 2, addedAt: '2', climbs: [{ actual: 1 }] },
        { id: 'b', expected: 4, addedAt: '3', climbs: [] },
        { id: 'd', expected: 4, addedAt: '0', climbs: [] },
      ],
    },
  };
  assert.deepEqual(
    sortedRungs(ladder).map((r) => r.id),
    ['a', 'd', 'b', 'c'],
  );
  assert.equal(nextRung(ladder).id, 'd');
  assert.equal(nextRung(null), null);
});
