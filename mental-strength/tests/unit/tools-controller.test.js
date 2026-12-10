import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Controller } from '../../src/controller.js';
import { memoryAdapter } from '../../src/core/db.js';
import { addDays, localDate, setClockOffset } from '../../src/core/dates.js';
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

const WORRYING = 'I want to end my life';

test('criticism decoder: a draft across steps, then saved as an entry', async () => {
  const { c, storage } = await make();
  await onboard(c);
  await c.updateToolDraft('decoder', { data: { feedback: '  Your slides were a mess. ', stingBefore: '7' }, reached: 2 });
  await c.updateToolDraft('decoder', { data: { truePart: 'Two were crowded', stingAfter: 3 }, reached: 6 });
  assert.equal(c.toolDraft('decoder').reached, 6);
  // The draft survives a reload.
  const again = (await make(storage)).c;
  assert.equal(again.toolDraft('decoder').data.truePart, 'Two were crowded');

  const { record, level } = await c.completeDecode();
  assert.equal(level, null);
  assert.equal(record.feedback, 'Your slides were a mess.');
  assert.equal(record.stingBefore, 7);
  assert.equal(record.stingAfter, 3);
  assert.equal('useful' in record, false, 'empty answers are left out');
  assert.equal(c.toolDraft('decoder'), null);
  assert.equal(c.state.decodes.length, 1);

  await assert.rejects(() => c.completeDecode(), /feedback/);
  await c.deleteDecode(record.id);
  assert.equal((await make(storage)).c.state.decodes.length, 0);
});

test('thought record: needs the situation and the thought; unknown traps are dropped', async () => {
  const { c } = await make();
  await onboard(c);
  await c.updateToolDraft('thought', { data: { situation: 'Meeting' } });
  await assert.rejects(() => c.completeThoughtRecord(), /situation and the thought/);
  await c.updateToolDraft('thought', {
    data: {
      thought: 'They think I’m useless',
      beliefBefore: 80,
      beliefAfter: '40',
      trapIds: ['mind-reading', 'not-a-trap', 'mind-reading'],
      feelings: [{ word: 'anxious', before: 70, after: 40 }, { word: '', before: 10 }],
      balancedThought: 'One person frowned; others nodded.',
    },
  });
  const { record } = await c.completeThoughtRecord();
  assert.deepEqual(record.trapIds, ['mind-reading']);
  assert.deepEqual(record.feelings, [{ word: 'anxious', before: 70, after: 40 }]);
  assert.equal(record.beliefAfter, 40);
  assert.equal(c.state.thoughtRecords.length, 1);
});

test('worrying words in a tool show support and record only the fact', async () => {
  const { c } = await make();
  await onboard(c);
  await c.updateToolDraft('decoder', { data: { feedback: 'You are useless', action: WORRYING } });
  const { level, record } = await c.completeDecode();
  assert.equal(level, 'crisis');
  assert.equal(c.state.alert.source, 'decoder');
  const event = c.state.safetyEvents.at(-1);
  assert.deepEqual(Object.keys(event).sort(), ['at', 'id', 'level', 'source']);
  assert.equal(record.action, WORRYING, 'the entry itself is still saved');
  await c.dismissAlert();

  // SOS text is checked, but never stored.
  assert.equal(await c.checkSosText([WORRYING]), 'crisis');
  assert.equal(c.state.alert.source, 'sos');
  assert.equal(JSON.stringify(c.state.sosSessions).includes('life'), false);
});

test('rejection challenge: required answers, then an update once you know how it went', async () => {
  const { c } = await make();
  await onboard(c);
  const bad = await c.saveAsk({ ask: ' ', boldness: 9, outcome: 'maybe' });
  assert.deepEqual(bad.errors, ['ask', 'boldness', 'fearBefore', 'outcome']);
  const { record } = await c.saveAsk({ ask: 'Ask for a discount', area: 'shopping', boldness: '2', fearBefore: '6', outcome: 'pending' });
  assert.equal(record.feltAfter, undefined);
  const updated = await c.saveAsk({ ...record, id: record.id, outcome: 'no', feltAfter: 2, learned: 'They smiled.' });
  assert.equal(updated.record.id, record.id);
  assert.equal(updated.record.createdAt, record.createdAt);
  assert.equal(c.state.asks.length, 1);
  assert.equal(c.state.asks[0].outcome, 'no');
  const other = await c.saveAsk({ ask: 'Join a game', area: 'space', boldness: 4, fearBefore: 5, outcome: 'yes' });
  assert.equal(other.record.area, 'other');
});

test('plan cards: one card for single kinds, one per day otherwise', async () => {
  const { c, storage } = await make();
  await onboard(c);
  assert.deepEqual(await c.savePlan({ kind: 'if-then', day: 5, data: { title: ' ', plans: [{ a: '', b: '' }] } }), { error: 'empty' });
  const a = await c.savePlan({ kind: 'if-then', day: 5, data: { title: 'Daily practice', plans: [{ a: 'tea', b: 'lesson' }] } });
  const b = await c.savePlan({ kind: 'if-then', day: 14, data: { plans: [{ a: 'face hot', b: 'breathe out' }] } });
  assert.notEqual(a.plan.id, b.plan.id);
  assert.equal(c.planFor('if-then', 5).id, a.plan.id);
  assert.equal(c.planFor('if-then', 14).id, b.plan.id);
  assert.equal(c.planFor('if-then', 37), null);

  const s1 = await c.savePlan({ kind: 'sos', day: 20, data: { breathe: 'box' } });
  const s2 = await c.savePlan({ kind: 'sos', data: { breathe: 'sigh', ground: 'Feet on the floor' } });
  assert.equal(s1.plan.id, s2.plan.id, 'a single kind keeps one card');
  assert.equal(s2.plan.day, 20, 'and remembers the day it was made');
  assert.equal(c.plansOfKind('sos').length, 1);
  await assert.rejects(() => c.savePlan({ kind: 'ladder', data: {} }), /Unknown plan kind/);

  const p = await c.savePlan({ kind: 'promise', data: { promise: 'Walk after lunch' } });
  await c.setPlanDay(p.plan.id, 'days', '2026-12-10', true);
  await c.setPlanDay(p.plan.id, 'days', '2026-12-11', true);
  await c.setPlanDay(p.plan.id, 'days', '2026-12-10', false);
  assert.deepEqual(c.planById(p.plan.id).data.days, ['2026-12-11']);

  await c.deletePlan(a.plan.id);
  assert.equal((await make(storage)).c.plansOfKind('if-then').length, 1);
});

test('discomfort ladder: rungs, a climb with a prediction, then what happened', async () => {
  const { c, storage } = await make();
  await onboard(c);
  assert.deepEqual((await c.saveRung({ text: '', expected: 11 })).errors, ['text', 'expected']);
  const { rung } = await c.saveRung({ text: 'Ask a question in the meeting', expected: '4' });
  await c.saveRung({ text: 'Give a toast', expected: 9 });
  assert.equal(c.ladder().data.rungs.length, 2);
  assert.deepEqual((await c.finishClimb(rung.id, { outcome: 'Fine', actual: 2 })).errors, ['fear']);
  assert.deepEqual((await c.startClimb(rung.id, { fear: '  ' })).errors, ['fear']);
  await c.startClimb(rung.id, { fear: 'They’ll think it’s a silly question' });
  assert.equal(c.rung(rung.id).pending.fear, 'They’ll think it’s a silly question');
  // A climb in progress survives a reload.
  assert.ok((await make(storage)).c.rung(rung.id).pending);
  assert.deepEqual((await c.finishClimb(rung.id, { outcome: '', actual: '' })).errors, ['outcome', 'actual']);
  const { climb } = await c.finishClimb(rung.id, { outcome: 'Two people said it was a good point', actual: '3' });
  assert.equal(climb.actual, 3);
  assert.equal(climb.doneOn, localDate());
  assert.equal(c.rung(rung.id).pending, undefined);
  assert.equal(c.rung(rung.id).climbs.length, 1);
  await c.saveRung({ id: rung.id, text: 'Ask two questions', expected: 5 });
  assert.equal(c.rung(rung.id).climbs.length, 1, 'editing a rung keeps its climbs');
  await c.deleteRung(rung.id);
  assert.equal(c.ladder().data.rungs.length, 1);
  assert.equal(c.plansOfKind('ladder').length, 1);
});

test('SOS sessions keep the tool, the time and optional ratings', async () => {
  const { c } = await make();
  const s = await c.logSos({ tool: 'breathe', seconds: 63.4, before: '7' });
  assert.equal(s.seconds, 63);
  assert.equal(s.before, 7);
  await c.rateSosAfter(s.id, 4);
  assert.equal(c.state.sosSessions[0].after, 4);
  await assert.rejects(() => c.logSos({ tool: 'shout' }), /Unknown SOS tool/);
  await c.setSosPrefs({ pattern: 'box' });
  await c.setSosPrefs({ duration: 180 });
  assert.deepEqual(c.state.sosPrefs, { pattern: 'box', duration: 180 });
});

test('journal drafts are kept per place you were writing, and cleared when saved', async () => {
  const { c, storage } = await make();
  await onboard(c);
  await c.saveJournalDraft('new', { body: 'Half a thought', prompt: 'What’s on your mind right now?' });
  await c.saveJournalDraft('day-9', { body: 'Day nine', kind: 'expressive' });
  const again = (await make(storage)).c;
  assert.equal(again.journalDraft('new').body, 'Half a thought');
  assert.equal(again.journalDraft('day-9').kind, 'expressive');
  await c.saveJournalDraft('day-9', { body: '   ' });
  assert.equal(c.journalDraft('day-9'), null, 'an empty draft is removed');
  const { entry } = await c.saveJournalEntry({ body: 'A whole thought', kind: 'expressive', prompt: 'Write about it', draftKey: 'new' });
  assert.equal(entry.kind, 'expressive');
  assert.equal(c.journalDraft('new'), null);
  await c.deleteAll();
  assert.deepEqual(c.state.journalDrafts, {});
});

test('testing tool: fill in days up to Day n, so Day n opens today', async () => {
  const { c } = await make();
  try {
    await onboard(c);
    const today = c.today();
    assert.equal(await c.fillDaysUntil(1), false);
    assert.equal(await c.fillDaysUntil(30), true);
    const j = c.journey();
    assert.equal(j.currentDay, 30);
    assert.equal(j.status, 'available');
    assert.equal(c.today(), addDays(today, 29));
    assert.equal(c.streak().current, 29);
    assert.equal(c.away(), null, 'no welcome back for filled days');
    assert.equal(c.state.checkIns.length, 29);
    assert.ok(c.state.checkIns.every((ci) => ci.sample && ci.mood >= 4));
    assert.equal(c.support().show, false, 'sample moods never look like a low patch');
  } finally {
    setClockOffset(0);
  }
});

test('quick successive changes all count: ticks on a promise card, rungs on the ladder', async () => {
  const { c, storage } = await make();
  await onboard(c);
  const { plan } = await c.savePlan({ kind: 'promise', data: { promise: 'A walk after lunch' } });
  const [d0, d1, d2] = [0, 1, 2].map((i) => addDays(plan.createdOn, i));
  // Taps made before the earlier ones have finished saving.
  await Promise.all([
    c.setPlanDay(plan.id, 'days', d0, true),
    c.setPlanDay(plan.id, 'days', d1, true),
    c.setPlanDay(plan.id, 'days', d2, true),
    c.setPlanDay(plan.id, 'days', d1, false),
  ]);
  assert.deepEqual(c.planById(plan.id).data.days, [d0, d2]);
  await Promise.all([c.saveRung({ text: 'Make a phone call', expected: 5 }), c.saveRung({ text: 'Say hello', expected: 2 })]);
  assert.equal(c.ladder().data.rungs.length, 2);
  // Storage agrees after a reload.
  const again = (await make(storage)).c;
  assert.deepEqual(again.planById(plan.id).data.days, [d0, d2]);
  assert.deepEqual(again.ladder().data.rungs.map((r) => r.text).sort(), ['Make a phone call', 'Say hello']);
});

test('a tool draft keeps the furthest step when saves overlap', async () => {
  const { c } = await make();
  await onboard(c);
  // Leaving a field saves the answer; Next saves it again with the next step. Neither waits.
  await Promise.all([
    c.updateToolDraft('thought', { data: { situation: 'A quiet day' } }),
    c.updateToolDraft('thought', { data: { situation: 'A quiet day' }, reached: 2 }),
    c.updateToolDraft('thought', { data: { thought: 'Nobody noticed' } }),
  ]);
  assert.equal(c.toolDraft('thought').reached, 2);
  assert.deepEqual(c.toolDraft('thought').data, { situation: 'A quiet day', thought: 'Nobody noticed' });
});
