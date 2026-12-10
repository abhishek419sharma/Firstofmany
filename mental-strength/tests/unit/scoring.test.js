import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scoreAssessment, bandFor, extremes, scoreWellbeing, itemValue } from '../../src/core/scoring.js';
import { loadJson } from './helpers.js';

const a = await loadJson('assessment.json');
const answerAll = (fn) => Object.fromEntries(a.items.map((i) => [i.id, fn(i)]));

test('reverse-worded items are flipped', () => {
  const range = { min: 1, max: 5 };
  assert.equal(itemValue({ reverse: true }, 5, range), 1);
  assert.equal(itemValue({ reverse: true }, 2, range), 4);
  assert.equal(itemValue({ reverse: false }, 2, range), 2);
});

test('best possible answers score 100 everywhere', () => {
  const { scores, overall } = scoreAssessment(a, answerAll((i) => (i.reverse ? 1 : 5)));
  assert.deepEqual(scores, { control: 100, commitment: 100, challenge: 100, confidence: 100 });
  assert.equal(overall, 100);
});

test('worst possible answers score 0 everywhere', () => {
  const { scores, overall } = scoreAssessment(a, answerAll((i) => (i.reverse ? 5 : 1)));
  assert.deepEqual(scores, { control: 0, commitment: 0, challenge: 0, confidence: 0 });
  assert.equal(overall, 0);
});

test('a mix gives the expected pillar scores and overall', () => {
  const plan = { control: [5, 5], commitment: [4, 2], challenge: [2, 4], confidence: [3, 3] };
  const { scores, overall } = scoreAssessment(a, answerAll((i) => plan[i.pillar][i.reverse ? 1 : 0]));
  // control: (5+5+5+1+1)/5 = 3.4 → 60; commitment: 4 → 75; challenge: 2 → 25; confidence: 3 → 50
  assert.deepEqual(scores, { control: 60, commitment: 75, challenge: 25, confidence: 50 });
  assert.equal(overall, 53); // 52.5 rounds up
});

test('an unanswered item leaves that pillar and the overall empty', () => {
  const answers = answerAll(() => 3);
  delete answers['ctl-2'];
  const { scores, overall } = scoreAssessment(a, answers);
  assert.equal(scores.control, null);
  assert.equal(scores.commitment, 50);
  assert.equal(overall, null);
});

test('answers outside the scale are ignored', () => {
  const answers = answerAll(() => 3);
  answers['con-1'] = 9;
  assert.equal(scoreAssessment(a, answers).scores.confidence, null);
});

test('bands follow their lower bounds', () => {
  assert.equal(bandFor(0, a.bands).id, 'growing');
  assert.equal(bandFor(44, a.bands).id, 'growing');
  assert.equal(bandFor(45, a.bands).id, 'building');
  assert.equal(bandFor(69, a.bands).id, 'building');
  assert.equal(bandFor(70, a.bands).id, 'strength');
  assert.equal(bandFor(100, a.bands).id, 'strength');
  assert.equal(bandFor(null, a.bands), null);
});

test('strongest and weakest pillars, including ties', () => {
  const order = a.pillarOrder;
  assert.deepEqual(extremes({ control: 60, commitment: 75, challenge: 25, confidence: 50 }, order), {
    strongest: ['commitment'],
    growth: ['challenge'],
    allEqual: false,
  });
  assert.deepEqual(extremes({ control: 70, commitment: 70, challenge: 20, confidence: 20 }, order), {
    strongest: ['control', 'commitment'],
    growth: ['challenge', 'confidence'],
    allEqual: false,
  });
  assert.equal(extremes({ control: 50, commitment: 50, challenge: 50, confidence: 50 }, order).allEqual, true);
});

test('wellbeing screens flag at 3 or more', () => {
  const two = { 'phq-1': 1, 'phq-2': 1, 'gad-1': 1, 'gad-2': 1 };
  assert.deepEqual(scoreWellbeing(a, two), { sums: { phq2: 2, gad2: 2 }, flagged: false });
  const phq = { 'phq-1': 2, 'phq-2': 1, 'gad-1': 0, 'gad-2': 0 };
  assert.deepEqual(scoreWellbeing(a, phq), { sums: { phq2: 3, gad2: 0 }, flagged: true });
  const gad = { 'phq-1': 0, 'phq-2': 0, 'gad-1': 3, 'gad-2': 0 };
  assert.equal(scoreWellbeing(a, gad).flagged, true);
});

test('unanswered wellbeing questions never flag', () => {
  assert.deepEqual(scoreWellbeing(a, { 'phq-1': 3 }), { sums: { phq2: null, gad2: null }, flagged: false });
});
