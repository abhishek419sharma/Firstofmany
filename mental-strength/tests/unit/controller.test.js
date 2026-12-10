import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Controller } from '../../src/controller.js';
import { memoryAdapter } from '../../src/core/db.js';
import { resumePath } from '../../src/core/onboarding.js';
import { CONTENT_URL, stubFetch as fileFetch } from './helpers.js';

async function make(opts = {}) {
  const storage = opts.storage || memoryAdapter();
  const c = new Controller({
    storage,
    contentUrl: CONTENT_URL,
    fetchImpl: fileFetch,
    timeZone: 'Asia/Kolkata',
    languages: ['en-IN'],
    ...opts,
  });
  await c.init();
  return { c, storage };
}

async function onboard(c, { wellbeing } = {}) {
  await c.updateDraft({ welcomeSeen: true });
  await c.acceptDisclaimer();
  await c.updateDraft({ howSeen: true });
  for (const item of c.assessment.items) await c.setAnswer(item.id, item.reverse ? 2 : 4);
  if (wellbeing) {
    await c.chooseWellbeing('answer');
    for (const [id, v] of Object.entries(wellbeing)) await c.setWellbeingAnswer(id, v);
  } else await c.chooseWellbeing('skip');
  await c.updateDraft({ noteSeen: true, resultsSeen: true });
  return c.completeOnboarding({ morning: '06:45', evening: '22:15', ifThen: '  After brushing my teeth  ' });
}

test('loads content and picks the country from the time zone', async () => {
  const { c } = await make();
  assert.equal(c.state.status, 'ready');
  assert.deepEqual(c.state.missing, []);
  assert.equal(c.state.region, 'IN');
  assert.equal(c.t('help.title'), 'Get help now');
});

test('missing content is reported, and help still has numbers', async () => {
  const { c } = await make({ fetchImpl: async () => ({ ok: false, status: 503 }) });
  assert.equal(c.state.status, 'error');
  assert.deepEqual(c.state.missing.sort(), [
    'asks', 'assessment', 'distortions', 'emotions', 'frameworks',
    'phases/phase-1', 'phases/phase-2', 'phases/phase-3', 'phases/phase-4', 'phases/phase-5', 'phases/phase-6',
    'plans', 'prompts', 'safety', 'sos', 'sources', 'ui', 'values',
  ]);
  assert.equal(c.regionInfo.lines[0].phone.dial, '14416');
});

test('onboarding saves the baseline and profile, then clears the draft', async () => {
  const { c, storage } = await make();
  const { profile, record } = await onboard(c);
  assert.equal(profile.region, 'IN');
  assert.deepEqual(profile.reminders, { morning: '06:45', evening: '22:15', via: 'in-app' });
  assert.equal(profile.ifThen, 'After brushing my teeth');
  assert.deepEqual(record.scores, { control: 75, commitment: 75, challenge: 75, confidence: 75 });
  assert.equal(record.overall, 75);
  assert.equal(record.wellbeing, undefined);
  assert.equal(await storage.get('meta', 'onboarding'), undefined);
  assert.equal((await storage.getAll('assessments')).length, 1);
  // A fresh start reads it all back.
  const again = await make({ storage });
  assert.equal(again.c.onboarded, true);
  assert.equal(again.c.latestAssessment.overall, 75);
});

test('wellbeing sums are stored and flag professional support', async () => {
  const { c } = await make();
  await onboard(c, { wellbeing: { 'phq-1': 0, 'phq-2': 0, 'gad-1': 2, 'gad-2': 1 } });
  assert.deepEqual(c.latestAssessment.wellbeing, { phq2: 0, gad2: 3 });
  assert.equal(c.latestFlagged(), true);
});

test('onboarding cannot finish before the check is complete', async () => {
  const { c } = await make();
  await c.setAnswer(c.assessment.items[0].id, 3);
  await assert.rejects(c.completeOnboarding({}), /not finished/);
});

test('a draft survives a restart, so the person resumes where they left off', async () => {
  const { c, storage } = await make();
  await c.updateDraft({ welcomeSeen: true });
  await c.acceptDisclaimer();
  await c.updateDraft({ howSeen: true });
  await c.setAnswer(c.assessment.items[0].id, 5);
  const again = await make({ storage });
  assert.equal(resumePath(again.c.assessment, again.c.state.draft), '/start/check/2');
});

test('the chosen country is kept, before and after onboarding', async () => {
  const { c, storage } = await make();
  await c.updateDraft({ welcomeSeen: true });
  await c.setRegion('AU');
  assert.equal((await make({ storage })).c.state.region, 'AU');
  await c.acceptDisclaimer();
  await c.updateDraft({ howSeen: true });
  for (const item of c.assessment.items) await c.setAnswer(item.id, 3);
  await c.chooseWellbeing('skip');
  await c.completeOnboarding({});
  assert.equal(c.state.profile.region, 'AU');
  await c.setRegion('NZ');
  await c.setRegion('XX');
  assert.equal((await make({ storage })).c.state.region, 'NZ');
});

test('trusted contact is validated', async () => {
  const { c } = await make();
  await onboard(c);
  assert.equal(await c.saveTrustedContact({ name: 'Asha', phone: '12' }), false);
  assert.equal(await c.saveTrustedContact({ name: '', phone: '+91 98765 43210' }), false);
  assert.equal(await c.saveTrustedContact({ name: ' Asha ', phone: '+91 98765 43210' }), true);
  assert.deepEqual(c.state.profile.trustedContact, { name: 'Asha', phone: '+91 98765 43210' });
  await c.removeTrustedContact();
  assert.equal(c.state.profile.trustedContact, undefined);
});

test('delete everything removes all records', async () => {
  const { c, storage } = await make();
  await onboard(c);
  await c.deleteAll();
  assert.equal(c.onboarded, false);
  assert.deepEqual(await storage.getAll('profile'), []);
  assert.deepEqual(await storage.getAll('assessments'), []);
  assert.deepEqual(await storage.getAll('meta'), []);
});
