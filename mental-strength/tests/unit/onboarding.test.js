import { test } from 'node:test';
import assert from 'node:assert/strict';
import { stepList, resumePath, isStepAllowed, nextStep, previousStep, progressOf } from '../../src/core/onboarding.js';
import { loadJson } from './helpers.js';

const a = await loadJson('assessment.json');
const allAnswers = Object.fromEntries(a.items.map((i) => [i.id, 3]));
const intro = { welcomeSeen: true, consentAt: '2026-12-10T08:00:00Z', howSeen: true };

test('a new person starts at the welcome screen', () => {
  assert.equal(resumePath(a, null), '/start');
  assert.equal(isStepAllowed('/start/consent', a, null), false);
});

test('the check resumes at the first unanswered statement', () => {
  const draft = { ...intro, answers: { [a.items[0].id]: 4, [a.items[1].id]: 2 } };
  assert.equal(resumePath(a, draft), '/start/check/3');
  assert.equal(isStepAllowed('/start/check/2', a, draft), true, 'going back is fine');
  assert.equal(isStepAllowed('/start/check/4', a, draft), false, 'skipping ahead is not');
  assert.equal(isStepAllowed('/start/check/99', a, draft), false);
});

test('skipping wellbeing removes its questions and the note', () => {
  const draft = { ...intro, answers: allAnswers, wellbeingChoice: 'skip' };
  const steps = stepList(a, draft);
  assert.ok(!steps.some((s) => s.startsWith('/start/wellbeing/')));
  assert.ok(!steps.includes('/start/note'));
  assert.equal(resumePath(a, draft), '/start/results');
  assert.equal(nextStep('/start/wellbeing', a, draft), '/start/results');
});

test('high wellbeing answers add the support note before results', () => {
  const draft = {
    ...intro,
    answers: allAnswers,
    wellbeingChoice: 'answer',
    wellbeing: { 'phq-1': 2, 'phq-2': 2, 'gad-1': 0, 'gad-2': 0 },
  };
  assert.equal(nextStep('/start/wellbeing/4', a, draft), '/start/note');
  assert.equal(resumePath(a, draft), '/start/note');
  assert.equal(resumePath(a, { ...draft, noteSeen: true }), '/start/results');
  assert.equal(resumePath(a, { ...draft, noteSeen: true, resultsSeen: true }), '/start/rhythm');
});

test('low wellbeing answers go straight to results', () => {
  const draft = {
    ...intro,
    answers: allAnswers,
    wellbeingChoice: 'answer',
    wellbeing: { 'phq-1': 1, 'phq-2': 1, 'gad-1': 1, 'gad-2': 1 },
  };
  assert.equal(nextStep('/start/wellbeing/4', a, draft), '/start/results');
});

test('back goes to the previous step; the welcome screen has none', () => {
  assert.equal(previousStep('/start', a, null), null);
  assert.equal(previousStep('/start/check/1', a, intro), '/start/how');
  assert.equal(previousStep('/start/check/5', a, intro), '/start/check/4');
  assert.equal(progressOf('/start', a, null), 0);
  assert.equal(progressOf('/start/rhythm', a, null), 1);
});
