import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compilePatterns, checkTexts, checkMood, higherLevel, supportCheck, normaliseText } from '../../src/core/safety.js';
import { loadJson } from './helpers.js';

const safety = await loadJson('safety.json');
const compiled = compilePatterns(safety.patterns);

test('every pattern in safety.json compiles', () => {
  assert.equal(compiled.length, safety.patterns.length);
  assert.ok(safety.patterns.every((p) => p.id && ['crisis', 'distress'].includes(p.level) && p.lang));
});

test('crisis phrases are found, including curly apostrophes, Hindi and Hinglish', () => {
  for (const s of [
    'I want to die',
    'I don’t want to be alive any more',
    'everyone would be better off without me',
    'I’ve been cutting myself again',
    'I can’t go on like this',
    'मैं मरना चाहता हूँ',
    'main marna chahti hoon',
    'khud ko khatam kar dunga',
  ]) {
    assert.equal(checkTexts([s], compiled), 'crisis', s);
  }
});

test('distress phrases get the gentler level', () => {
  for (const s of ['I feel hopeless', 'I can’t cope', 'I hate myself', 'koi umeed nahi hai']) {
    assert.equal(checkTexts([s], compiled), 'distress', s);
  }
});

test('ordinary sentences are not flagged', () => {
  for (const s of [
    'This deadline is killing me',
    'I don’t want to live in this city forever',
    'I can’t go on holiday this year',
    'He beats me at chess every time',
    'Felt nervous but did it anyway',
    '',
  ]) {
    assert.equal(checkTexts([s], compiled), null, s);
  }
});

test('the highest level across several texts wins', () => {
  assert.equal(checkTexts(['I feel hopeless', 'I want to die'], compiled), 'crisis');
  assert.equal(checkTexts([null, undefined, 'fine'], compiled), null);
});

test('an invalid pattern is skipped, not fatal', () => {
  const c = compilePatterns([{ id: 'bad', level: 'crisis', regex: '(' }, { id: 'ok', level: 'distress', regex: 'x' }]);
  assert.deepEqual(c.map((p) => p.id), ['ok']);
});

test('mood of 1 or 2 shows the support message', () => {
  assert.equal(checkMood(1), 'distress');
  assert.equal(checkMood(2), 'distress');
  assert.equal(checkMood(3), null);
  assert.equal(checkMood(undefined), null);
  assert.equal(higherLevel('distress', 'crisis'), 'crisis');
  assert.equal(higherLevel(null, 'distress'), 'distress');
});

test('normaliseText folds case, quotes and spaces', () => {
  assert.equal(normaliseText('I  Don’t\nKnow'), "i don't know");
});

test('supportCheck: low mood on 5 of the last 7 days', () => {
  const rules = safety.supportRules;
  const day = (d, mood) => ({ date: `2026-12-${String(d).padStart(2, '0')}`, mood });
  const low = [day(4, 2), day(5, 3), day(6, 3), day(7, 1), day(8, 3), day(9, 7)];
  assert.deepEqual(supportCheck({ checkIns: low, today: '2026-12-10', rules }).reasons, ['low-mood']);
  // The first low day falls outside the 7-day window a day later.
  const later = supportCheck({ checkIns: low.slice(0, 4), today: '2026-12-11', rules });
  assert.equal(later.show, false);
});

test('supportCheck: the crisis message twice within 14 days', () => {
  const rules = safety.supportRules;
  const events = [
    { level: 'crisis', at: '2026-11-30T10:00:00.000Z' },
    { level: 'crisis', at: '2026-12-09T10:00:00.000Z' },
  ];
  assert.deepEqual(supportCheck({ events, today: '2026-12-10', rules }).reasons, ['repeated-crisis']);
  assert.equal(supportCheck({ events, today: '2026-12-14', rules }).show, false);
  assert.deepEqual(supportCheck({ screeningFlagged: true, struggling: true, today: '2026-12-10', rules }).reasons, ['screening', 'struggling']);
});
