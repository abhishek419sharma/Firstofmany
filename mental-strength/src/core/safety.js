// On-device safety checks. Nothing here leaves the device, and the app never stores what
// triggered a check: only that a message was shown.
// Phrase matching is a safety net. It misses some things and sometimes flags the wrong ones.
import { addDays } from './dates.js';

export const LEVELS = ['distress', 'crisis'];
const rank = (level) => LEVELS.indexOf(level);

/** Compiles the patterns from safety.json, skipping (and reporting) any that are invalid. */
export function compilePatterns(patterns = []) {
  const out = [];
  for (const p of patterns) {
    if (!p || !LEVELS.includes(p.level) || typeof p.regex !== 'string') continue;
    try {
      out.push({ id: p.id, level: p.level, lang: p.lang, re: new RegExp(p.regex, 'iu') });
    } catch (e) {
      console.warn(`[mental-strength] Skipping invalid safety pattern ${p.id}:`, e.message);
    }
  }
  return out;
}

export function normaliseText(text) {
  return String(text ?? '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[‘’‛`´]/g, "'")
    .replace(/\s+/g, ' ');
}

/** The highest level any pattern matches in any of the texts, or null. */
export function checkTexts(texts, compiled) {
  let found = null;
  for (const raw of [].concat(texts)) {
    if (!raw) continue;
    const text = normaliseText(raw);
    for (const p of compiled) {
      if ((found == null || rank(p.level) > rank(found)) && p.re.test(text)) found = p.level;
    }
    if (found === 'crisis') break;
  }
  return found;
}

/** A mood rating of 1 or 2 shows the gentler support message. */
export function checkMood(mood) {
  return Number.isFinite(mood) && mood <= 2 ? 'distress' : null;
}

export function higherLevel(a, b) {
  if (!a) return b || null;
  if (!b) return a;
  return rank(a) >= rank(b) ? a : b;
}

/**
 * Should the app gently suggest professional support? Uses the rules in safety.json:
 * - mood of `lowMood` or lower on at least `lowMoodDays` check-ins within the last `windowDays` days
 * - the crisis message shown `crisisRepeats` times within `crisisWindowDays` days
 * - a wellbeing screening score at its cut-off (worked out by the caller)
 * - the person saying they've been struggling
 * @returns {{ show: boolean, reasons: string[] }}
 */
export function supportCheck({ checkIns = [], events = [], today, rules, screeningFlagged = false, struggling = false }) {
  const reasons = [];
  if (screeningFlagged) reasons.push('screening');
  if (struggling) reasons.push('struggling');
  if (rules) {
    const from = addDays(today, -(rules.windowDays - 1));
    const low = checkIns.filter((c) => c.date >= from && c.date <= today && Number(c.mood) <= rules.lowMood).length;
    if (low >= rules.lowMoodDays) reasons.push('low-mood');
    const since = addDays(today, -(rules.crisisWindowDays - 1));
    const crises = events.filter((e) => e.level === 'crisis' && String(e.at).slice(0, 10) >= since).length;
    if (crises >= rules.crisisRepeats) reasons.push('repeated-crisis');
  }
  return { show: reasons.length > 0, reasons };
}
