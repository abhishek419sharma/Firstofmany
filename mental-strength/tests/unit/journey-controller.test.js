import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Controller } from '../../src/controller.js';
import { memoryAdapter } from '../../src/core/db.js';
import { addDays, localDate } from '../../src/core/dates.js';
import { CONTENT_URL, stubFetch } from './helpers.js';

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

const checkIn = { didIt: 'yes', mood: 7, confidence: 6, whatHappened: 'Went fine', feelings: ['calm', 'calm', 'proud'] };

test('a full day: learn, reflect, act, check in', async () => {
  const { c, storage } = await make();
  await onboard(c);
  const day1 = c.dayByNumber(1);
  assert.equal(c.days.length, 60);
  assert.equal(c.journey().currentDay, 1);
  assert.equal(c.journey().status, 'available');

  await c.markLearned(day1);
  assert.equal(await c.saveReflection(day1, ['First answer', '  ']), null);
  assert.equal(c.reflectionsFor(day1).length, 1);
  assert.equal(c.reflectionsFor(day1)[0].prompt, 'First prompt?');
  await c.commitAct(day1, { level: 'hard', ifThen: ' If tired, then easy ' });
  assert.equal(c.progressFor(day1).level, 'hard');
  assert.equal(c.progressFor(day1).ifThen, 'If tired, then easy');

  let completed = null;
  c.addEventListener('day-complete', (e) => (completed = e.detail));
  const result = await c.saveCheckIn(day1, checkIn);
  assert.deepEqual(result, { first: true, level: null });
  assert.deepEqual(completed, { day: 1, dayId: 'day-1' });
  assert.deepEqual(c.checkInFor(day1).feelings, ['calm', 'proud']);
  assert.equal(c.progressFor(day1).completedOn, localDate());
  assert.equal(c.journey().status, 'waiting');
  assert.equal(c.journey().currentDay, 2);
  assert.equal(c.streak().current, 1);

  // Editing the check-in doesn't complete the day again.
  completed = null;
  const again = await c.saveCheckIn(day1, { ...checkIn, mood: 8 });
  assert.equal(again.first, false);
  assert.equal(completed, null);
  assert.equal(c.state.checkIns.length, 1);

  // Everything is saved.
  const reloaded = (await make(storage)).c;
  assert.equal(reloaded.journey().completedCount, 1);
  assert.equal(reloaded.checkInFor(reloaded.dayByNumber(1)).mood, 8);
});

test('clearing a reflection removes it from the journal', async () => {
  const { c } = await make();
  await onboard(c);
  const day1 = c.dayByNumber(1);
  await c.saveReflection(day1, ['One', 'Two']);
  assert.equal(c.reflectionsFor(day1).length, 2);
  await c.saveReflection(day1, ['One, edited', '']);
  assert.deepEqual(c.reflectionsFor(day1).map((e) => e.body), ['One, edited']);
});

test('the test switch moves to the next day and is remembered', async () => {
  const { c, storage } = await make();
  await onboard(c);
  await c.saveCheckIn(c.dayByNumber(1), checkIn);
  const today = localDate();
  await c.simulateNextDay();
  assert.equal(c.today(), addDays(today, 1));
  assert.equal(c.journey().status, 'available');
  assert.equal(c.journey().currentDay, 2);
  const reloaded = (await make(storage)).c;
  assert.equal(reloaded.today(), addDays(today, 1));
  await reloaded.resetClock();
  assert.equal(reloaded.today(), today);
});

test('missed days use freezes, and the welcome back is shown once', async () => {
  const { c } = await make();
  await onboard(c);
  await c.saveCheckIn(c.dayByNumber(1), checkIn);
  for (let i = 0; i < 3; i += 1) await c.simulateNextDay();
  assert.equal(c.journey().currentDay, 2, 'the journey waits for you');
  const away = c.away();
  assert.equal(away.days, 2);
  assert.equal(away.frozen, 2);
  assert.equal(away.restarted, false);
  assert.equal(c.streak().current, 1);
  await c.acknowledgeAway();
  assert.equal(c.away(), null);
  await c.resetClock();
});

test('a crisis phrase shows the support message and stores only that it was shown', async () => {
  const { c } = await make();
  await onboard(c);
  const { level } = await c.saveCheckIn(c.dayByNumber(1), { ...checkIn, whatHappened: 'Honestly I want to die' });
  assert.equal(level, 'crisis');
  assert.equal(c.state.alert.level, 'crisis');
  const [event] = await c.db.getAll('safety');
  assert.deepEqual(Object.keys(event).sort(), ['at', 'id', 'level', 'source']);
  assert.equal(event.source, 'check-in');
  await c.noteAlertResponse('called');
  await c.dismissAlert();
  assert.equal(c.state.alert, null);
  const [after] = await c.db.getAll('safety');
  assert.equal(after.response, 'called', 'calling is kept as the response');
  // The check-in itself is still saved: the check never blocks saving.
  assert.ok(c.progressFor(c.dayByNumber(1)).completedAt);
});

test('a mood of 1 or 2 shows the gentler message', async () => {
  const { c } = await make();
  await onboard(c);
  const { level } = await c.saveCheckIn(c.dayByNumber(1), { ...checkIn, mood: 2 });
  assert.equal(level, 'distress');
  assert.equal(c.state.alert.source, 'mood');
});

test('reflections and letters are checked too', async () => {
  const { c } = await make();
  await onboard(c);
  assert.equal(await c.saveReflection(c.dayByNumber(1), ['I feel hopeless']), 'distress');
  await c.dismissAlert();
  assert.equal(await c.saveLetter('Dear me, I hope things are better.'), null);
  assert.equal(c.letter().opensOnDay, 60);
  assert.equal(c.letterOpen(), false);
});

test('saving a check-in needs an answer, mood and confidence', async () => {
  const { c } = await make();
  await onboard(c);
  await assert.rejects(c.saveCheckIn(c.dayByNumber(1), { mood: 5, confidence: 5 }));
  await assert.rejects(c.saveCheckIn(c.dayByNumber(1), { didIt: 'yes', mood: 0, confidence: 5 }));
  assert.equal(c.state.checkIns.length, 0);
});

test('the Day 30 retest is saved alongside the baseline, and a redo replaces it', async () => {
  const { c } = await make();
  await onboard(c);
  await c.startRetest('day30');
  for (const item of c.assessment.items) await c.setRetestAnswer(item.id, item.reverse ? 1 : 5);
  await c.chooseRetestWellbeing('skip');
  const first = await c.completeRetest();
  assert.equal(first.kind, 'day30');
  assert.equal(first.overall, 100);
  assert.equal(c.state.assessments.length, 2);
  assert.equal(c.assessmentOfKind('baseline').overall, 50);
  await c.startRetest('day30');
  for (const item of c.assessment.items) await c.setRetestAnswer(item.id, 3);
  await c.chooseRetestWellbeing('skip');
  const second = await c.completeRetest();
  assert.equal(second.id, first.id);
  assert.equal(c.state.assessments.length, 2);
  assert.equal(c.state.retest, null);
});

test('delete everything also resets the journey and the test clock', async () => {
  const { c } = await make();
  await onboard(c);
  await c.saveCheckIn(c.dayByNumber(1), checkIn);
  await c.simulateNextDay();
  await c.deleteAll();
  assert.equal(c.state.clockOffset, 0);
  assert.deepEqual(c.state.progress, {});
  assert.equal(c.today(), localDate());
});

test('the level and plan chosen on the Act screen are kept before committing', async () => {
  const { c, storage } = await make();
  await onboard(c);
  const day1 = c.dayByNumber(1);
  await c.chooseAct(day1, { level: 'hard' });
  await c.chooseAct(day1, { ifThen: ' If it rains, then I’ll do it indoors ' });
  await c.chooseAct(day1, { level: 'extreme' });
  let rec = c.progressFor(day1);
  assert.equal(rec.level, 'hard');
  assert.equal(rec.ifThen, 'If it rains, then I’ll do it indoors');
  assert.equal(rec.committedAt, undefined, 'choosing is not committing');
  assert.equal(rec.completedAt, undefined);
  rec = (await make(storage)).c.progressFor(day1);
  assert.equal(rec.level, 'hard');
});
