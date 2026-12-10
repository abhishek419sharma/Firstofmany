import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  challengeTotals,
  pillarPractice,
  trendWindow,
  trendSeries,
  averageRuns,
  latestAverage,
  courageEntries,
  courageCounts,
} from '../../src/core/progress.js';
import { Controller } from '../../src/controller.js';
import { memoryAdapter } from '../../src/core/db.js';
import { addDays, localDate } from '../../src/core/dates.js';
import { CONTENT_URL, stubFetch } from './helpers.js';

// Four days: two Control, one Challenge, one review day that trains all four pillars.
const DAYS = [
  { day: 1, id: 'one', pillars: ['control'], act: { title: 'Name it' } },
  { day: 2, id: 'two', pillars: ['challenge'], act: { title: 'Ask for no' } },
  { day: 3, id: 'three', pillars: ['control'], act: { title: 'Breathe' } },
  { day: 4, id: 'four', pillars: ['control', 'commitment', 'challenge', 'confidence'], act: { title: 'Review' } },
];
const PILLARS = ['control', 'commitment', 'challenge', 'confidence'];
const done = (day, level, date, checkInId) => ({ dayId: day, level, completedAt: `${date}T20:00:00.000Z`, completedOn: date, checkInId });

test('challenges done are counted by level; "Not today" counts as completed but not as done', () => {
  const progress = {
    one: done('one', 'easy', '2026-12-01', 'c1'),
    two: done('two', 'hard', '2026-12-02', 'c2'),
    three: done('three', 'medium', '2026-12-03', 'c3'),
    four: { dayId: 'four', level: 'medium' }, // started, not finished
  };
  const checkIns = [
    { id: 'c1', didIt: 'yes' },
    { id: 'c2', didIt: 'partly' },
    { id: 'c3', didIt: 'no' },
  ];
  const totals = challengeTotals({ days: DAYS, progress, checkIns });
  assert.deepEqual(totals.levels, { easy: 1, medium: 0, hard: 1 });
  assert.equal(totals.total, 2);
  assert.equal(totals.partly, 1);
  assert.equal(totals.notToday, 1);
  assert.equal(totals.completed, 3);

  // Practice per pillar: days done out of the journey's days for that pillar.
  const practice = pillarPractice({ days: DAYS, progress, checkIns, pillarOrder: PILLARS });
  assert.deepEqual(practice, [
    { pillar: 'control', done: 1, total: 3 },
    { pillar: 'commitment', done: 0, total: 1 },
    { pillar: 'challenge', done: 1, total: 2 },
    { pillar: 'confidence', done: 0, total: 1 },
  ]);
});

test('trend window: the last 4 weeks, or everything; never before the first check-in', () => {
  const today = '2026-12-31';
  assert.equal(trendWindow([], { today }), null);
  const recent = [{ date: '2026-12-20' }, { date: '2026-12-25' }];
  assert.deepEqual(trendWindow(recent, { today }), { from: '2026-12-20', to: today, spanDays: 12 });
  const long = [{ date: '2026-11-01' }, { date: '2026-12-30' }];
  assert.deepEqual(trendWindow(long, { today }), { from: '2026-12-04', to: today, spanDays: 61 });
  assert.equal(trendWindow(long, { today, range: 'all' }).from, '2026-11-01');
});

test('trend series: a value per day with a check-in, and the average of the 7 days up to it', () => {
  const checkIns = [
    { date: '2026-12-01', mood: 4 },
    { date: '2026-12-02', mood: 6 },
    { date: '2026-12-02', mood: 8 }, // two on one day: the mean, 7
    { date: '2026-12-04', mood: 5, confidence: 9 },
    { date: '2026-12-08', mood: 9 }, // Dec 1 has dropped out of its 7 days
    { date: '2026-12-20', mood: 3 }, // more than 7 days later: the line breaks
    { date: '2026-12-21', mood: null },
  ];
  const points = trendSeries(checkIns, 'mood', { from: '2026-12-01', to: '2026-12-21' });
  assert.equal(points.length, 21);
  const at = (d) => points.find((p) => p.date === d);
  assert.deepEqual(at('2026-12-01'), { date: '2026-12-01', value: 4, avg: 4 });
  assert.deepEqual(at('2026-12-02'), { date: '2026-12-02', value: 7, avg: 5.5 });
  assert.deepEqual(at('2026-12-03'), { date: '2026-12-03', value: null, avg: null });
  assert.equal(at('2026-12-04').avg, 5.3); // (4 + 7 + 5) / 3
  assert.equal(at('2026-12-08').avg, 7); // (7 + 5 + 9) / 3
  assert.deepEqual(at('2026-12-21'), { date: '2026-12-21', value: null, avg: null }, 'a check-in without a mood is skipped');

  const runs = averageRuns(points);
  assert.equal(runs.length, 2);
  assert.deepEqual(runs[0].map((p) => p.date), ['2026-12-01', '2026-12-02', '2026-12-04', '2026-12-08']);
  assert.deepEqual(runs[1].map((p) => p.date), ['2026-12-20']);
  assert.equal(runs[0][2].index, 3, 'each point keeps its position in the window');
  assert.equal(latestAverage(points).date, '2026-12-20');
  assert.equal(latestAverage(trendSeries([], 'mood', { from: '2026-12-01', to: '2026-12-02' })), null);

  // Confidence is its own measure.
  const conf = trendSeries(checkIns, 'confidence', { from: '2026-12-01', to: '2026-12-08' });
  assert.deepEqual(conf.filter((p) => p.value != null).map((p) => p.value), [9]);
});

test('courage log: challenges done, asks, decoded criticism and ladder climbs, newest first', () => {
  const progress = {
    one: done('one', 'easy', '2026-12-01', 'c1'),
    two: done('two', 'hard', '2026-12-03', 'c2'),
    three: done('three', 'medium', '2026-12-05', 'c3'),
  };
  const checkIns = [
    { id: 'c1', didIt: 'yes' },
    { id: 'c2', didIt: 'partly' },
    { id: 'c3', didIt: 'no' },
  ];
  const asks = [{ id: 'ak1', date: '2026-12-02', createdAt: '2026-12-02T10:00:00Z', ask: 'A discount', outcome: 'no', boldness: 2 }];
  const decodes = [{ id: 'dc1', date: '2026-12-04', createdAt: '2026-12-04T10:00:00Z', feedback: 'Sloppy work', stingBefore: 7, stingAfter: 3 }];
  const ladder = {
    data: {
      rungs: [
        { id: 'rg1', text: 'Speak first in a meeting', expected: 6, climbs: [{ id: 'cl1', doneOn: '2026-12-06', doneAt: '2026-12-06T10:00:00Z', actual: 3 }] },
        { id: 'rg2', text: 'Not climbed yet', expected: 8, climbs: [] },
      ],
    },
  };
  const entries = courageEntries({ days: DAYS, progress, checkIns, asks, decodes, ladder });
  assert.deepEqual(
    entries.map((e) => e.key),
    ['climb.cl1', 'decode.dc1', 'day.two', 'ask.ak1', 'day.one'],
    '"Not today" days are left out',
  );
  const challenge = entries.find((e) => e.key === 'day.two');
  assert.deepEqual(
    { kind: challenge.kind, day: challenge.day, title: challenge.title, level: challenge.level, didIt: challenge.didIt },
    { kind: 'challenge', day: 2, title: 'Ask for no', level: 'hard', didIt: 'partly' },
  );
  const climb = entries[0];
  assert.deepEqual({ text: climb.text, expected: climb.expected, actual: climb.actual, rungId: climb.rungId }, { text: 'Speak first in a meeting', expected: 6, actual: 3, rungId: 'rg1' });
  assert.deepEqual(courageCounts(entries), { all: 5, challenge: 2, ask: 1, decode: 1, climb: 1 });
});

// ---------- through the controller ----------

async function make(storage = memoryAdapter()) {
  const c = new Controller({ storage, contentUrl: CONTENT_URL, fetchImpl: stubFetch, timeZone: 'Asia/Kolkata', languages: ['en-IN'] });
  await c.init();
  return { c, storage };
}

async function onboard(c) {
  await c.updateDraft({ welcomeSeen: true, howSeen: true });
  await c.acceptDisclaimer();
  for (const item of c.assessment.items) await c.setAnswer(item.id, 3);
  await c.chooseWellbeing('skip');
  await c.updateDraft({ resultsSeen: true });
  await c.completeOnboarding({});
}

test('courage log stars and notes are kept, and stay out of the plan cards list', async () => {
  const { c, storage } = await make();
  await onboard(c);
  await c.saveAsk({ ask: 'Ask for a better table', boldness: 1, fearBefore: 4, outcome: 'yes' });
  const [entry] = c.courageLog();
  assert.equal(entry.kind, 'ask');

  await c.setCourageStar(entry.key, true);
  assert.ok(c.courageStars()[entry.key].at);
  const { level } = await c.saveCourageNote(entry.key, '  I can ask for what I want.  ');
  assert.equal(level, null);
  assert.equal(c.courageNotes()[entry.key].text, 'I can ask for what I want.');

  // Kept on this device, and not shown as a plan card.
  const again = (await make(storage)).c;
  assert.ok(again.courageStars()[entry.key]);
  assert.equal(again.courageNotes()[entry.key].text, 'I can ask for what I want.');
  assert.equal(again.planKind('courage'), null);

  // Taking the star off keeps the note; an empty note removes it.
  await c.setCourageStar(entry.key, false);
  assert.deepEqual(c.courageStars(), {});
  assert.equal(c.courageNotes()[entry.key].text, 'I can ask for what I want.');
  await c.saveCourageNote(entry.key, '   ');
  assert.deepEqual(c.courageNotes(), {});

  // Notes go through the on-device check like any other writing.
  await c.setCourageStar(entry.key, true);
  const worrying = await c.saveCourageNote(entry.key, 'I want to end my life');
  assert.equal(worrying.level, 'crisis');
  assert.equal(c.state.safetyEvents.at(-1).source, 'courage');

  // Deleting the ask removes its star and note too, so no writing is left behind.
  await c.deleteAsk(entry.id);
  assert.deepEqual([c.courageStars(), c.courageNotes()], [{}, {}]);
  const stored = (await make(storage)).c;
  assert.deepEqual([stored.courageStars(), stored.courageNotes()], [{}, {}]);
});

test('deleting a decode or a ladder rung removes its courage-log star and note', async () => {
  const { c } = await make();
  await onboard(c);
  await c.updateToolDraft('decoder', { data: { feedback: 'Too slow.', stingBefore: 6, stingAfter: 3 }, reached: 6 });
  const { record: decode } = await c.completeDecode();
  const { rung } = await c.saveRung({ text: 'Ask a question in a meeting', expected: 5 });
  await c.startClimb(rung.id, { fear: 'I will sound silly.' });
  await c.finishClimb(rung.id, { outcome: 'It was fine.', actual: 2 });
  const keys = c.courageLog().map((e) => e.key).sort();
  assert.equal(keys.length, 2);
  for (const k of keys) {
    await c.setCourageStar(k, true);
    await c.saveCourageNote(k, 'Proof I can do it.');
  }
  await c.deleteDecode(decode.id);
  assert.deepEqual(Object.keys(c.courageNotes()), keys.filter((k) => k.startsWith('climb.')));
  await c.deleteRung(rung.id);
  assert.deepEqual([c.courageStars(), c.courageNotes()], [{}, {}]);
});

test('"I’ve been struggling" shows the support card for 14 days, and can be cleared', async () => {
  const { c, storage } = await make();
  await onboard(c);
  assert.equal(c.support().show, false);
  await c.markStruggling();
  assert.deepEqual(c.support().reasons, ['struggling']);
  assert.equal((await make(storage)).c.support().show, true, 'kept on this device');

  // Still showing 13 days later, gone on the 15th day.
  const today = localDate();
  c.today = () => addDays(today, 13);
  assert.equal(c.struggling(), true);
  c.today = () => addDays(today, 14);
  assert.equal(c.struggling(), false);

  c.today = () => today;
  await c.clearStruggling();
  assert.equal(c.support().show, false);
  assert.equal('strugglingOn' in c.state.profile, false);
});

test('trend through the controller: null before any check-in, then points for the window', async () => {
  const { c } = await make();
  await onboard(c);
  assert.equal(c.trend('mood'), null);
  const day1 = c.dayByNumber(1);
  await c.markLearned(day1);
  await c.saveReflection(day1, ['A thought']);
  await c.commitAct(day1, { level: 'easy' });
  await c.saveCheckIn(day1, { didIt: 'yes', mood: 6, confidence: 5 });
  const mood = c.trend('mood');
  assert.equal(mood.points.length, 1);
  assert.deepEqual(mood.latest, { date: c.today(), value: 6, avg: 6 });
  assert.deepEqual(c.challengeTotals().levels, { easy: 1, medium: 0, hard: 0 });
  assert.equal(c.pillarPractice().find((p) => p.pillar === 'control').done, 1);
  assert.equal(c.courageLog()[0].key, `day.${day1.id}`);
});
