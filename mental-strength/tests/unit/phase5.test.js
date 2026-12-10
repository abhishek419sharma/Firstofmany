import { test } from 'node:test';
import assert from 'node:assert/strict';
import { icsFile, reminderEvents, googleCalendarUrl, firstDate, eveningNudge } from '../../src/core/calendar.js';
import { makeBackup, readBackup, BACKUP_FORMAT } from '../../src/core/backup.js';
import { createLock, openLock, changeLock, sealingAdapter, lockedAdapter, sealRecord, isSealed } from '../../src/core/lock.js';
import { Controller } from '../../src/controller.js';
import { memoryAdapter, STORES } from '../../src/core/db.js';
import { CONTENT_URL, stubFetch } from './helpers.js';

const TEXTS = {
  morning: { title: 'Mental Strength: today’s lesson', body: 'Learn one idea, then choose today’s challenge.' },
  evening: { title: 'Mental Strength: evening check-in', body: 'How did today go? A minute to check in.' },
};

// ---------- calendar ----------

test('reminders start today if their time is still ahead, otherwise tomorrow', () => {
  const now = new Date(2026, 11, 10, 8, 15);
  assert.equal(firstDate('07:30', now), '2026-12-11');
  assert.equal(firstDate('21:00', now), '2026-12-10');
  assert.equal(firstDate('08:15', now), '2026-12-11', 'a reminder due this very minute starts tomorrow');
  const events = reminderEvents({ morning: '07:30', evening: '21:00' }, { count: 50, now, texts: TEXTS });
  assert.deepEqual(
    events.map((e) => [e.id, e.start, e.time, e.count]),
    [
      ['morning', '2026-12-11', '07:30', 50],
      ['evening', '2026-12-10', '21:00', 50],
    ],
  );
  assert.deepEqual(reminderEvents({ morning: 'soon' }, { count: 5, now, texts: TEXTS }), [], 'bad times are left out');
});

test('the .ics file: daily repeats at local time, an alert, escaped and folded lines', () => {
  const now = new Date(Date.UTC(2026, 11, 10, 3, 4, 5));
  const events = reminderEvents({ morning: '07:30', evening: '21:00' }, { count: 60, now: new Date(2026, 11, 10, 6, 0), texts: TEXTS });
  const url = 'https://example.org/mental-strength/#/today';
  const ics = icsFile(events, { url, now, uid: 'abc123' });
  assert.ok(ics.startsWith('BEGIN:VCALENDAR\r\nVERSION:2.0\r\n'));
  assert.ok(ics.endsWith('END:VCALENDAR\r\n'));
  assert.ok(!/[^\r]\n/.test(ics), 'every line ends with CRLF');
  const unfolded = ics.replace(/\r\n /g, '');
  assert.equal((unfolded.match(/BEGIN:VEVENT/g) || []).length, 2);
  assert.match(unfolded, /DTSTART:20261210T073000\r\n/, 'floating local time, no time zone');
  assert.match(unfolded, /DTSTART:20261210T210000\r\n/);
  assert.equal((unfolded.match(/RRULE:FREQ=DAILY;COUNT=60/g) || []).length, 2);
  assert.match(unfolded, /DTSTAMP:20261210T030405Z/);
  assert.match(unfolded, /UID:abc123-morning@mental-strength/);
  assert.equal((unfolded.match(/BEGIN:VALARM\r\nACTION:DISPLAY/g) || []).length, 2);
  assert.match(unfolded, /SUMMARY:Mental Strength: today’s lesson/);
  // Commas and new lines are escaped in text values.
  assert.match(unfolded, /DESCRIPTION:Learn one idea\\, then choose today’s challenge\.\\nhttps:\/\/example\.org/);
  // No line is longer than 75 octets.
  const enc = new TextEncoder();
  for (const line of ics.split('\r\n')) assert.ok(enc.encode(line).length <= 75, `too long: ${line}`);
});

test('Google Calendar link: one repeating reminder, in the person’s time zone', () => {
  const [morning] = reminderEvents({ morning: '23:55' }, { count: 30, now: new Date(2026, 11, 10, 6, 0), texts: TEXTS });
  const link = new URL(googleCalendarUrl(morning, { url: 'https://example.org/app/', timeZone: 'Asia/Kolkata' }));
  assert.equal(link.origin + link.pathname, 'https://calendar.google.com/calendar/render');
  const p = link.searchParams;
  assert.equal(p.get('action'), 'TEMPLATE');
  assert.equal(p.get('text'), TEXTS.morning.title);
  assert.equal(p.get('dates'), '20261210T235500/20261210T235900', 'ends the same day');
  assert.equal(p.get('recur'), 'RRULE:FREQ=DAILY;COUNT=30');
  assert.equal(p.get('ctz'), 'Asia/Kolkata');
  assert.ok(p.get('details').endsWith('https://example.org/app/'));
});

test('evening nudge: check-in time after the evening reminder, or a reminder there’s still time', () => {
  const at = (h, m) => new Date(2026, 11, 10, h, m);
  const times = { morning: '08:00', evening: '21:00' };
  assert.equal(eveningNudge({ times, now: at(20, 59), step: 'checkin' }), null);
  assert.equal(eveningNudge({ times, now: at(21, 0), step: 'checkin' }), 'checkin');
  assert.equal(eveningNudge({ times, now: at(22, 30), step: 'learn' }), 'late');
  assert.equal(eveningNudge({ times, now: at(22, 30), step: null }), null, 'nothing once the day is done');
  // A check-in time after midnight never nudges, rather than nudging all day.
  const late = { morning: '07:30', evening: '00:30' };
  assert.equal(eveningNudge({ times: late, now: at(0, 45), step: 'checkin' }), null);
  assert.equal(eveningNudge({ times: late, now: at(10, 0), step: 'learn' }), null);
  assert.equal(eveningNudge({ times: { evening: '21:00' }, now: at(21, 5), step: 'act' }), 'late', 'no morning time set');
});

// ---------- backups ----------

test('a backup leaves out device-only records, and reading one checks it carefully', () => {
  const dump = {
    profile: [{ id: 'me', region: 'IN' }],
    meta: [{ key: 'lock', salt: 'x' }, { key: 'devClock', offsetMs: 1 }, { key: 'display', prefs: { theme: 'dark' } }],
    dayProgress: [{ dayId: 'd1', completedAt: '2026-12-01T20:00:00Z' }, { dayId: 'd2' }],
    journal: [{ id: 'j1', body: 'Hello' }],
  };
  const backup = makeBackup(dump, { appVersion: '0.5.0', exportedAt: '2026-12-10T10:00:00Z' });
  assert.equal(backup.format, BACKUP_FORMAT);
  assert.deepEqual(Object.keys(backup.data).sort(), Object.keys(STORES).sort());
  assert.deepEqual(backup.data.meta.map((m) => m.key), ['display']);

  const read = readBackup(JSON.stringify(backup));
  assert.deepEqual(read.summary, { days: 1, checkIns: 0, journal: 1, tools: 0 });
  assert.equal(read.exportedAt, '2026-12-10T10:00:00Z');
  assert.deepEqual(readBackup('not json'), { error: 'notJson' });
  assert.deepEqual(readBackup('{"hello":1}'), { error: 'notBackup' });
  assert.deepEqual(readBackup({ ...backup, version: 99 }), { error: 'newer' });
  const sealed = { ...backup, data: { ...backup.data, journal: [{ id: 'j1', sealed: { v: 1, iv: 'a', data: 'b' } }] } };
  assert.deepEqual(readBackup(sealed), { error: 'sealed' });
  // Records without their key, and stores the app doesn't know, are left out.
  const odd = readBackup({ ...backup, data: { ...backup.data, journal: [{ body: 'no id' }, 'text', { id: 'ok' }], extra: [{ id: 1 }] } });
  assert.deepEqual(odd.data.journal, [{ id: 'ok' }]);
  assert.equal(odd.data.extra, undefined);
});

async function make(storage = memoryAdapter(), opts = {}) {
  const c = new Controller({
    storage,
    contentUrl: CONTENT_URL,
    fetchImpl: stubFetch,
    timeZone: 'Asia/Kolkata',
    languages: ['en-IN'],
    lockIterations: 1000,
    ...opts,
  });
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

/** A little of everything: a check-in, a journal entry, a decode, an ask and a plan card. */
async function fill(c) {
  await c.fillDaysUntil(4);
  await c.saveJournalEntry({ body: 'The meeting went better than I feared.' });
  await c.updateToolDraft('decoder', { data: { feedback: 'Your slides were confusing.', stingBefore: 6, stingAfter: 3, truePart: 'Slide 4 was busy.' }, reached: 6 });
  await c.completeDecode();
  await c.saveAsk({ ask: 'Ask for a window seat', boldness: 1, fearBefore: 3, outcome: 'yes', feltAfter: 1 });
  const res = await c.savePlan({ kind: 'if-then', data: { title: 'Mornings', plans: [{ a: 'I wake up', b: 'I stretch' }] } });
  assert.ok(res.plan || res.record || res.id || res, 'plan saved');
}

test('backup and restore: everything comes back on a fresh device, and the readable copy has the writing', async () => {
  const { c } = await make();
  await onboard(c);
  await fill(c);
  await c.saveLetter('Dear Day 60 me, I hope you kept going.');
  assert.ok(c.letter(), 'letter saved');
  const backup = await c.backupData();
  const text = JSON.stringify(backup);

  const { c: fresh } = await make();
  const read = fresh.checkBackup(text);
  assert.equal(read.error, undefined);
  assert.ok(read.summary.days >= 3 && read.summary.journal >= 1 && read.summary.tools === 2);
  await fresh.restoreBackup(read);
  assert.equal(fresh.state.status, 'ready');
  assert.equal(fresh.onboarded, true);
  const keep = (ctl) => ({
    profile: ctl.state.profile.region,
    days: Object.keys(ctl.state.progress).length,
    checkIns: ctl.state.checkIns.length,
    journal: ctl.state.journal.map((e) => e.body).sort(),
    decodes: ctl.state.decodes.map((d) => d.feedback),
    asks: ctl.state.asks.map((a) => a.ask),
    plans: ctl.state.plans.length,
  });
  assert.deepEqual(keep(fresh), keep(c));
  // The test clock doesn't travel with a backup.
  assert.equal(fresh.state.clockOffset, 0);

  const md = c.readableCopy('en-GB');
  assert.match(md, /^# /);
  assert.match(md, /The meeting went better than I feared\./);
  assert.match(md, /Your slides were confusing\./);
  assert.match(md, /Slide 4 was busy\./);
  assert.match(md, /Ask for a window seat/);
  assert.match(md, /I wake up/);
  assert.doesNotMatch(md, /Dear Day 60 me/, 'the sealed letter stays sealed');
  assert.match(md, /sealed until Day 60/);
});

// ---------- the app lock ----------

test('lock primitives: the right passphrase opens it, a wrong one doesn’t, and changing it keeps the key', async () => {
  const { record, key } = await createLock('correct horse battery', { iterations: 1000, at: 'now' });
  assert.equal(record.key, 'lock');
  assert.ok(!JSON.stringify(record).includes('correct horse'));
  assert.equal(await openLock(record, 'wrong passphrase'), null);
  const opened = await openLock(record, 'correct horse battery');
  assert.ok(opened);
  const sealed = await sealRecord(key, 'journal', { id: 'j1', body: 'secret words' });
  assert.deepEqual(Object.keys(sealed).sort(), ['id', 'sealed']);
  assert.ok(isSealed(sealed));
  const store = memoryAdapter();
  await store.put('journal', sealed);
  assert.equal((await sealingAdapter(store, opened).get('journal', 'j1')).body, 'secret words', 'opened key reads what the first one sealed');

  const changed = await changeLock(record, 'correct horse battery', 'a brand new phrase');
  assert.equal(await changeLock(record, 'nope', 'x'), null);
  assert.equal(await openLock(changed, 'correct horse battery'), null);
  const reopened = await openLock(changed, 'a brand new phrase');
  assert.equal((await sealingAdapter(store, reopened).get('journal', 'j1')).body, 'secret words');

  const locked = lockedAdapter(store);
  await assert.rejects(locked.getAll('journal'));
  await assert.rejects(locked.put('journal', { id: 'j2', body: 'late save' }));
  assert.equal(await store.get('journal', 'j2'), undefined, 'nothing written while locked');
});

test('app lock through the controller: sealed at rest, locked on restart, then unlocked, changed and turned off', async () => {
  const storage = memoryAdapter();
  const { c } = await make(storage);
  await onboard(c);
  await fill(c);
  await c.setRegion('GB');
  await c.setDisplay({ theme: 'dark' });
  assert.deepEqual(await c.enableLock('short'), { error: 'short' });
  assert.deepEqual(await c.enableLock('my long passphrase', { autoLockMinutes: 1 }), { ok: true });
  assert.deepEqual(c.state.lock.autoLockMinutes, 1);

  // Nothing personal is readable in storage.
  const everything = JSON.stringify(await Promise.all(Object.keys(STORES).map((s) => storage.getAll(s))));
  for (const words of ['The meeting went better', 'Your slides were confusing', 'Ask for a window seat', 'Mornings']) {
    assert.ok(!everything.includes(words), `"${words}" is sealed`);
  }
  for (const s of Object.keys(STORES)) {
    for (const r of await storage.getAll(s)) {
      if (s === 'meta' && (r.key === 'lock' || r.key === 'display')) continue;
      assert.ok(isSealed(r), `${s} record sealed`);
    }
  }
  // Writing still works, and new writing is sealed too.
  await c.saveJournalEntry({ body: 'Written after locking.' });
  assert.ok(!JSON.stringify(await storage.getAll('journal')).includes('Written after locking'));

  // A restart starts locked, with the country's helplines and the display settings ready.
  const { c: again } = await make(storage);
  assert.equal(again.state.status, 'locked');
  assert.equal(again.state.region, 'GB');
  assert.equal(again.state.display.theme, 'dark');
  assert.equal(again.state.profile, null);
  assert.deepEqual(again.state.journal, []);
  assert.deepEqual(await again.unlock('not it at all'), { error: 'wrong' });
  assert.equal(again.state.status, 'locked');
  assert.deepEqual(await again.unlock('my long passphrase'), { ok: true });
  assert.equal(again.state.status, 'ready');
  assert.ok(again.state.journal.some((e) => e.body === 'Written after locking.'));
  assert.equal(again.state.decodes[0].feedback, 'Your slides were confusing.');

  // Locking lets go of everything personal.
  await again.lock();
  assert.equal(again.state.status, 'locked');
  assert.deepEqual([again.state.profile, again.state.journal.length, again.state.asks.length], [null, 0, 0]);
  await again.unlock('my long passphrase');

  // A new passphrase; the old one stops working.
  assert.deepEqual(await again.changePassphrase('wrong', 'another long one'), { error: 'wrong' });
  assert.deepEqual(await again.changePassphrase('my long passphrase', 'another long one'), { ok: true });
  const { c: third } = await make(storage);
  assert.deepEqual(await third.unlock('my long passphrase'), { error: 'wrong' });
  assert.deepEqual(await third.unlock('another long one'), { ok: true });

  // Turning it off stores everything readable again.
  assert.deepEqual(await third.disableLock('nope'), { error: 'wrong' });
  assert.deepEqual(await third.disableLock('another long one'), { ok: true });
  assert.equal(third.state.lock, null);
  assert.ok(JSON.stringify(await storage.getAll('journal')).includes('The meeting went better'));
  const { c: fourth } = await make(storage);
  assert.equal(fourth.state.status, 'ready');
  assert.equal(fourth.state.asks[0].ask, 'Ask for a window seat');
});

test('a record left readable (sealing interrupted) is read, then sealed after unlocking', async () => {
  const storage = memoryAdapter();
  const { c } = await make(storage);
  await onboard(c);
  await c.enableLock('my long passphrase');
  // As if the app closed before this one was sealed.
  await storage.put('journal', { id: 'jr-plain', kind: 'free', body: 'Left readable', createdAt: '2026-12-01T10:00:00Z' });
  const { c: again } = await make(storage);
  await again.unlock('my long passphrase');
  assert.ok(again.state.journal.some((e) => e.body === 'Left readable'));
  await new Promise((r) => setTimeout(r, 50));
  assert.ok(isSealed(await storage.get('journal', 'jr-plain')));
});

test('forgotten passphrase: delete everything from the lock screen starts fresh', async () => {
  const storage = memoryAdapter();
  const { c } = await make(storage);
  await onboard(c);
  await c.enableLock('my long passphrase');
  const { c: again } = await make(storage);
  assert.equal(again.state.status, 'locked');
  await again.deleteAll();
  assert.equal(again.state.status, 'ready');
  assert.equal(again.state.lock, null);
  assert.equal(again.onboarded, false);
  assert.deepEqual(await storage.getAll('meta'), []);
});

test('restoring a backup while the lock is on keeps it on and seals what comes in', async () => {
  const { c: source } = await make();
  await onboard(source);
  await fill(source);
  const backup = await source.backupData();

  const storage = memoryAdapter();
  const { c } = await make(storage);
  await onboard(c);
  await c.enableLock('my long passphrase');
  await c.restoreBackup(c.checkBackup(JSON.stringify(backup)));
  assert.ok(c.state.lock, 'still locked');
  assert.equal(c.state.asks[0].ask, 'Ask for a window seat');
  assert.ok(!JSON.stringify(await storage.getAll('asks')).includes('window seat'));
  assert.ok(await storage.get('meta', 'lock'));
});

test('display settings: only known values are kept', async () => {
  const { c, storage } = await make();
  await c.setDisplay({ theme: 'dark', text: 'huge', motion: 'reduce' });
  assert.deepEqual(c.state.display, { theme: 'dark', text: 'standard', motion: 'reduce' });
  assert.deepEqual((await make(storage)).c.state.display, { theme: 'dark', text: 'standard', motion: 'reduce' });
});

test('with the testing tools off, the test clock is ignored and days can’t be filled in', async () => {
  const storage = memoryAdapter();
  const { c } = await make(storage);
  await onboard(c);
  await c.simulateNextDay();
  assert.equal(c.state.clockOffset, 86400000);
  await c.simulateNextDay(30);
  assert.equal(c.state.clockOffset, 31 * 86400000, 'a month ahead, for trying the monthly check');
  const { c: release } = await make(storage, { testingTools: false });
  assert.equal(release.state.clockOffset, 0);
  assert.equal(await release.fillDaysUntil(5), false);
  await release.simulateNextDay();
  assert.equal(release.state.clockOffset, 0);
});

// ---------- going again, and the monthly check ----------

async function takeCheck(c, kind, value = 4) {
  await c.startRetest(kind);
  for (const item of c.assessment.items) await c.setRetestAnswer(item.id, value);
  await c.chooseRetestWellbeing('skip');
  return c.completeRetest();
}

test('after Day 60: monthly checks add up, and going again starts a harder round that keeps the first', async () => {
  const storage = memoryAdapter();
  const { c } = await make(storage);
  await onboard(c);
  await c.saveLetter('Round one letter.');
  await c.saveReflection(c.dayByNumber(5), ['From the first time through.']);
  await c.fillDaysUntil(60);
  const day60 = c.dayByNumber(60);
  await c.saveCheckIn(day60, { didIt: 'yes', mood: 7, confidence: 7 });
  assert.equal(c.journey().status, 'finished');
  await takeCheck(c, 'day30', 3);
  const d60 = await takeCheck(c, 'day60', 4);
  assert.equal(d60.round, undefined, 'the first round needs no mark');

  // The monthly check: suggested once 30 days have passed, and each one is kept.
  assert.equal(c.monthlyCheckDue(), false);
  for (let i = 0; i < 30; i += 1) await c.simulateNextDay();
  assert.equal(c.monthlyCheckDue(), true);
  const m1 = await takeCheck(c, 'extra', 4);
  const m2 = await takeCheck(c, 'extra', 5);
  assert.notEqual(m1.id, m2.id, 'monthly checks never replace each other');
  assert.equal(c.monthlyCheckDue(), false);
  assert.equal(c.latestCheck().id, m2.id);
  assert.equal(c.startingPoint().kind, 'baseline');

  // Going again: harder challenges, a fresh Day 1, and nothing lost.
  assert.equal(c.canGoAgain(), true);
  assert.equal(c.state.profile.defaultLevel, 'medium');
  const stars = c.courageLog().filter((e) => e.kind === 'challenge');
  assert.equal(stars.length, 60);
  await c.setCourageStar(stars[0].key, true);
  assert.equal(await c.startNextRound(), true);
  assert.equal(c.round, 2);
  assert.equal(c.state.profile.defaultLevel, 'hard');
  assert.equal(c.canGoAgain(), false);
  assert.deepEqual(c.state.progress, {});
  assert.equal(Object.keys(c.state.pastProgress[1]).length, 60);
  assert.equal(c.journey().status, 'available');
  assert.equal(c.journey().currentDay, 1);
  assert.equal(c.reflectionsFor(c.dayByNumber(5)).length, 0, 'this round’s reflections start empty');
  assert.ok(c.state.journal.some((e) => e.body === 'From the first time through.'), 'the first round’s writing stays');
  assert.equal(c.letter(), null, 'a new letter for this round');
  const oldLetter = c.state.journal.find((e) => e.body === 'Round one letter.');
  assert.equal(c.letterSealed(oldLetter), false, 'the first letter stays open');
  assert.equal(c.assessmentOfKind('day30'), null);
  assert.equal(c.assessmentOfKind('baseline')?.kind, 'baseline');
  assert.equal(c.startingPoint().id, m2.id, 'this round compares with the last check before it');
  assert.equal(c.latestCheck(), null);
  assert.equal(c.challengeTotals().completed, 60);
  assert.ok(c.courageStars()[stars[0].key], 'stars from the first round stay put');

  // Day 1 again: its own records, marked with the round.
  const day1 = c.dayByNumber(1);
  await c.saveReflection(day1, ['Round two, day one.']);
  await c.saveCheckIn(day1, { didIt: 'yes', mood: 8, confidence: 7 });
  assert.equal(c.reflectionsFor(day1).length, 1);
  assert.equal(c.reflectionsFor(day1)[0].round, 2);
  assert.equal(c.checkInFor(day1).round, 2);
  const stored = await storage.getAll('dayProgress');
  assert.ok(stored.some((r) => r.dayId === `${day1.id}@2` && r.round === 2 && r.completedAt));
  assert.ok(stored.some((r) => r.dayId === day1.id && !r.round), 'the first round’s Day 1 is untouched');
  const log = c.courageLog().filter((e) => e.kind === 'challenge');
  assert.equal(log.length, 61);
  assert.equal(log[0].key, `day.${day1.id}@2`);
  assert.equal(log[0].round, 2);
  assert.equal(c.challengeTotals().completed, 61);
  assert.equal(c.streak().current, 1);
  const r2d30 = await takeCheck(c, 'day30', 5);
  assert.equal(r2d30.round, 2);
  assert.equal(c.assessmentOfKind('day30').id, r2d30.id);
  assert.equal(c.state.assessments.filter((a) => a.kind === 'day30').length, 2, 'the first round’s Day 30 check stays');
  assert.match(c.readableCopy('en-GB'), /Round 2, Day 1/);

  // All of it survives a restart.
  const { c: again } = await make(storage);
  assert.equal(again.round, 2);
  assert.deepEqual(Object.keys(again.state.progress), [day1.id]);
  assert.equal(Object.keys(again.state.pastProgress[1]).length, 60);
  assert.equal(again.reflectionsFor(day1)[0].body, 'Round two, day one.');
  assert.equal(again.startingPoint().id, m2.id);
});

test('going again isn’t offered before Day 60 is done', async () => {
  const { c } = await make();
  await onboard(c);
  await c.fillDaysUntil(10);
  assert.equal(c.canGoAgain(), false);
  assert.equal(await c.startNextRound(), false);
  assert.equal(c.round, 1);
  assert.equal(c.monthlyCheckDue(), false);
});

test('restoring a backup keeps this device’s test clock', async () => {
  const { c } = await make();
  await onboard(c);
  const backup = await c.backupData();
  await c.simulateNextDay();
  const offset = c.state.clockOffset;
  assert.ok(offset > 0);
  await c.restoreBackup(c.checkBackup(JSON.stringify(backup)));
  assert.equal(c.state.clockOffset, offset);
  await c.resetClock();
});

test('restoring a backup dates the last backup to when the file was saved', async () => {
  const { c } = await make();
  await onboard(c);
  const backup = await c.backupData();
  backup.exportedAt = '2026-11-02T09:00:00.000Z';
  const { c: fresh } = await make();
  await fresh.restoreBackup(fresh.checkBackup(JSON.stringify(backup)));
  assert.equal(fresh.state.lastBackup, '2026-11-02T09:00:00.000Z');
});
