// Scoring for the 4C check and the optional wellbeing questions.
// Everything is driven by assessment.json, so items and labels can change without code changes.

function scaleRange(assessment) {
  const values = assessment.scale.map((s) => s.value);
  return { min: Math.min(...values), max: Math.max(...values) };
}

/** The value counted for an answer, with reverse-worded items flipped. */
export function itemValue(item, value, range) {
  return item.reverse ? range.min + range.max - value : value;
}

/**
 * Pillar scores (0–100) and an overall score.
 * Each pillar is the mean of its items, scaled so the lowest answer is 0 and the highest is 100.
 * Overall is the mean of the four pillars. A pillar with any unanswered item scores null.
 */
export function scoreAssessment(assessment, answers = {}) {
  const range = scaleRange(assessment);
  const raw = {};
  for (const pillar of assessment.pillarOrder) {
    const items = assessment.items.filter((i) => i.pillar === pillar);
    const values = items.map((i) => answers[i.id]);
    const complete = items.length > 0 && values.every((v) => Number.isFinite(v) && v >= range.min && v <= range.max);
    if (!complete) {
      raw[pillar] = null;
      continue;
    }
    const mean = items.reduce((sum, item) => sum + itemValue(item, answers[item.id], range), 0) / items.length;
    raw[pillar] = ((mean - range.min) / (range.max - range.min)) * 100;
  }
  const scores = {};
  for (const pillar of assessment.pillarOrder) scores[pillar] = raw[pillar] == null ? null : Math.round(raw[pillar]);
  const all = assessment.pillarOrder.map((p) => raw[p]);
  const overall = all.every((v) => v != null) ? Math.round(all.reduce((a, b) => a + b, 0) / all.length) : null;
  return { scores, overall };
}

/** The band ("Room to grow", "Building", "A strength") a score falls in. */
export function bandFor(score, bands) {
  if (score == null) return null;
  let found = null;
  for (const band of [...bands].sort((a, b) => a.min - b.min)) {
    if (score >= band.min) found = band;
  }
  return found;
}

/** Pillars with the highest and lowest scores. Ties are all included. */
export function extremes(scores, order) {
  const present = order.filter((p) => scores[p] != null);
  if (present.length === 0) return { strongest: [], growth: [], allEqual: false };
  const values = present.map((p) => scores[p]);
  const max = Math.max(...values);
  const min = Math.min(...values);
  if (max === min) return { strongest: [], growth: [], allEqual: true };
  return {
    strongest: present.filter((p) => scores[p] === max),
    growth: present.filter((p) => scores[p] === min),
    allEqual: false,
  };
}

/**
 * Sums for each wellbeing screen (PHQ-2, GAD-2), and whether any reached its cut-off.
 * Returns null for a screen with unanswered items.
 */
export function scoreWellbeing(assessment, answers = {}) {
  const sums = {};
  let flagged = false;
  for (const screen of assessment.wellbeing.screens) {
    const values = screen.items.map((i) => answers[i.id]);
    if (!values.every((v) => Number.isFinite(v))) {
      sums[screen.id] = null;
      continue;
    }
    const sum = values.reduce((a, b) => a + b, 0);
    sums[screen.id] = sum;
    if (sum >= screen.flagAt) flagged = true;
  }
  return { sums, flagged };
}

/** All wellbeing items in order, flattened across screens. */
export function wellbeingItems(assessment) {
  return assessment.wellbeing.screens.flatMap((s) => s.items);
}
