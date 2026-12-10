// The first-run flow as data: which steps apply, which are done, and where to resume.
// Pure functions, so they can be tested without a browser.
import { scoreWellbeing, wellbeingItems } from './scoring.js';

export function wellbeingComplete(assessment, draft) {
  if (draft?.wellbeingChoice !== 'answer') return false;
  const answers = draft.wellbeing || {};
  return wellbeingItems(assessment).every((i) => Number.isFinite(answers[i.id]));
}

/** True when the optional wellbeing answers reach a screening cut-off. */
export function wellbeingFlagged(assessment, draft) {
  if (!wellbeingComplete(assessment, draft)) return false;
  return scoreWellbeing(assessment, draft.wellbeing).flagged;
}

/** Every step that applies to this draft, in order. */
export function stepList(assessment, draft) {
  const steps = ['/start', '/start/consent', '/start/how'];
  assessment.items.forEach((_, i) => steps.push(`/start/check/${i + 1}`));
  steps.push('/start/wellbeing');
  if (draft?.wellbeingChoice !== 'skip') {
    wellbeingItems(assessment).forEach((_, i) => steps.push(`/start/wellbeing/${i + 1}`));
  }
  if (wellbeingFlagged(assessment, draft)) steps.push('/start/note');
  steps.push('/start/results', '/start/rhythm');
  return steps;
}

function stepDone(step, assessment, draft) {
  const d = draft || {};
  if (step === '/start') return !!d.welcomeSeen;
  if (step === '/start/consent') return !!d.consentAt;
  if (step === '/start/how') return !!d.howSeen;
  let m = step.match(/^\/start\/check\/(\d+)$/);
  if (m) {
    const item = assessment.items[Number(m[1]) - 1];
    return !!item && Number.isFinite(d.answers?.[item.id]);
  }
  if (step === '/start/wellbeing') return d.wellbeingChoice === 'answer' || d.wellbeingChoice === 'skip';
  m = step.match(/^\/start\/wellbeing\/(\d+)$/);
  if (m) {
    const item = wellbeingItems(assessment)[Number(m[1]) - 1];
    return !!item && Number.isFinite(d.wellbeing?.[item.id]);
  }
  if (step === '/start/note') return !!d.noteSeen;
  if (step === '/start/results') return !!d.resultsSeen;
  return false; // '/start/rhythm' finishes onboarding
}

/** The first step not yet done. */
export function resumePath(assessment, draft) {
  const steps = stepList(assessment, draft);
  return steps.find((s) => !stepDone(s, assessment, draft)) || '/start/rhythm';
}

/** Steps up to the resume point can be visited; later ones can't be skipped to. */
export function isStepAllowed(path, assessment, draft) {
  const steps = stepList(assessment, draft);
  const i = steps.indexOf(path);
  return i !== -1 && i <= steps.indexOf(resumePath(assessment, draft));
}

/** The step after this one, given the draft as it is now. */
export function nextStep(path, assessment, draft) {
  const steps = stepList(assessment, draft);
  const i = steps.indexOf(path);
  return i === -1 ? resumePath(assessment, draft) : steps[i + 1] || '/start/rhythm';
}

/** The step before this one, for the in-app Back button. */
export function previousStep(path, assessment, draft) {
  const steps = stepList(assessment, draft);
  const i = steps.indexOf(path);
  return i > 0 ? steps[i - 1] : null;
}

/** Fraction of the onboarding done, for the progress bar. */
export function progressOf(path, assessment, draft) {
  const steps = stepList(assessment, draft);
  const i = steps.indexOf(path);
  return i < 0 ? 0 : i / (steps.length - 1);
}

export function allAnswered(assessment, draft) {
  return assessment.items.every((i) => Number.isFinite(draft?.answers?.[i.id]));
}
