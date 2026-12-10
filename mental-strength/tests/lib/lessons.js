// Shared checks for lesson content (content/en/phases/phase-N.json).
// Used by tests/check-content.js and tests/check-lessons.js.

export const PILLARS = ['control', 'commitment', 'challenge', 'confidence'];
export const LEVELS = ['easy', 'medium', 'hard'];
export const TOOLS = [
  'letter', 'journal', 'emotions', 'sos', 'thought-record', 'decoder', 'rejections',
  'ladder', 'plan', 'values', 'courage', 'retest', 'review', 'results',
];
export const PLAN_KINDS = [
  'if-then', 'sos', 'pattern-profile', 'coping', 'conversation', 'woop', 'resilience', 'opinions', 'code', 'routine', 'promise',
];
export const SOS_EXERCISES = ['breathe', 'ground', 'unhook'];
export const REVIEW_DAYS = [10, 20, 40, 50];
export const RETEST_DAYS = [30, 60];

const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const BANNED = /\b(man up|toughen up|get over it|grow a pair|stop whining|no excuses|cry ?baby|snowflake)\b/i;
const OVERCLAIM = /\b(proven|proves|guarantee[sd]?|cures?|always works|scientifically shown)\b/i;

export function wordCount(markdown) {
  return markdown
    .replace(/\*\*?|^\s*[-*]\s|^\s*\d+\.\s/gm, ' ')
    .split(/\s+/)
    .filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

/** Problems with the restricted Markdown used in lesson bodies. */
export function markdownProblems(md) {
  const out = [];
  if (/^\s*#/m.test(md)) out.push('headings (#) are not supported; use a bold lead-in instead');
  if (/\[[^\]]*\]\([^)]*\)/.test(md)) out.push('links are not supported');
  if (/[<>`|]/.test(md)) out.push('HTML, quotes (>), code (`) and tables (|) are not supported');
  if (/__|(^|\s)_\S/.test(md)) out.push('use * for emphasis, not _');
  for (const para of md.split(/\n{2,}/)) {
    const bold = (para.match(/\*\*/g) || []).length;
    if (bold % 2) out.push(`unbalanced ** in: ${para.slice(0, 60)}…`);
    const single = (para.replace(/\*\*/g, '').replace(/^\s*\* /gm, '').match(/\*/g) || []).length;
    if (single % 2) out.push(`unbalanced * in: ${para.slice(0, 60)}…`);
  }
  if (/^\s*\* /m.test(md)) out.push('start list items with "- ", not "* "');
  return out;
}

/** Every string in a value, with its path. */
function strings(value, path = '') {
  if (typeof value === 'string') return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => strings(v, `${path}[${i}]`));
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, v]) => strings(v, path ? `${path}.${k}` : k));
  return [];
}

export function surnameOf(source) {
  if (source.type === 'classic') return source.authors;
  return source.authors.split(',')[0].trim();
}

/**
 * Checks one phase file. Returns { problems, notes } where notes are sentences with digits,
 * listed so a person can check every number against its source.
 */
export function checkPhase(data, n, { sources, frameworks, seenIds = new Set() }) {
  const problems = [];
  const notes = [];
  const fail = (m) => problems.push(`phase-${n}: ${m}`);
  const sourceById = new Map(sources.map((s) => [s.id, s]));
  const frameworkIds = new Set(frameworks.map((f) => f.id));
  if (!data || typeof data !== 'object') return { problems: [`phase-${n}: missing or not an object`], notes };
  if (data.phase !== n) fail(`phase must be ${n}`);
  for (const k of ['title', 'goal', 'intro', 'outro']) if (typeof data[k] !== 'string' || !data[k].trim()) fail(`${k} is missing`);
  if (typeof data.intro === 'string' && (wordCount(data.intro) < 30 || wordCount(data.intro) > 140)) fail(`intro should be 30–140 words (has ${wordCount(data.intro)})`);
  if (typeof data.outro === 'string' && (wordCount(data.outro) < 20 || wordCount(data.outro) > 120)) fail(`outro should be 20–120 words (has ${wordCount(data.outro)})`);
  const days = Array.isArray(data.days) ? data.days : [];
  if (days.length !== 10) fail(`needs 10 days, has ${days.length}`);
  days.forEach((d, i) => {
    const num = (n - 1) * 10 + i + 1;
    const at = `day ${d?.day ?? `#${i + 1}`}`;
    const bad = (m) => fail(`${at}: ${m}`);
    if (d.day !== num) bad(`day number should be ${num}`);
    if (typeof d.id !== 'string' || !SLUG.test(d.id)) bad('id must be a lowercase slug like name-it-to-tame-it');
    else if (seenIds.has(d.id)) bad(`id ${d.id} is used twice`);
    else seenIds.add(d.id);
    if (typeof d.title !== 'string' || !d.title || d.title.length > 60) bad('title is missing or longer than 60 characters');
    if (!Array.isArray(d.pillars) || !d.pillars.length || !d.pillars.every((p) => PILLARS.includes(p))) bad('pillars must list control, commitment, challenge or confidence');
    if (!Array.isArray(d.topics) || d.topics.length < 2 || d.topics.length > 8) bad('topics needs 2–8 entries');
    else if (!d.topics.every((t) => typeof t === 'string' && t === t.toLowerCase() && t.trim())) bad('topics must be lowercase words');
    const kind = REVIEW_DAYS.includes(num) ? 'review' : RETEST_DAYS.includes(num) ? 'retest' : undefined;
    if (d.kind !== kind) bad(kind ? `kind must be "${kind}"` : 'kind should only be set on review and retest days');

    const l = d.learn || {};
    if (!Number.isInteger(l.minutes) || l.minutes < 2 || l.minutes > 4) bad('learn.minutes must be 2, 3 or 4');
    if (typeof l.keyIdea !== 'string' || !l.keyIdea || l.keyIdea.length > 120) bad('learn.keyIdea is missing or longer than 120 characters');
    if (typeof l.body !== 'string') bad('learn.body is missing');
    else {
      const words = wordCount(l.body);
      if (words < 250 || words > 450) bad(`learn.body should be 250–450 words (has ${words})`);
      for (const m of markdownProblems(l.body)) bad(`learn.body: ${m}`);
    }
    if (typeof l.strengthNote !== 'string' || !l.strengthNote || l.strengthNote.length > 220) bad('learn.strengthNote is missing or longer than 220 characters');
    if (l.researchNote !== undefined && (typeof l.researchNote !== 'string' || l.researchNote.length > 320)) bad('learn.researchNote must be text up to 320 characters');
    if (!Array.isArray(l.frameworkIds) || !l.frameworkIds.length) bad('learn.frameworkIds needs at least one id');
    for (const id of l.frameworkIds || []) if (!frameworkIds.has(id)) bad(`unknown framework id ${id}`);
    if (!Array.isArray(l.sourceIds) || !l.sourceIds.length) bad('learn.sourceIds needs at least one id');
    const cited = [];
    for (const id of l.sourceIds || []) {
      const s = sourceById.get(id);
      if (!s) { bad(`unknown source id ${id}`); continue; }
      cited.push(s);
      const text = `${l.body || ''} ${l.researchNote || ''}`;
      const name = surnameOf(s);
      if (!text.includes(name)) bad(`cites ${id} but "${name}" isn’t named in the body or research note`);
      if (s.year && !text.includes(String(s.year))) bad(`cites ${id} but its year ${s.year} isn’t in the body or research note`);
    }
    // Every year in the text must belong to a cited source, so nothing is cited that isn't listed.
    const text = `${l.body || ''} ${l.researchNote || ''}`;
    for (const m of text.matchAll(/\b(19[5-9]\d|20[0-3]\d)\b/g)) {
      if (!cited.some((s) => String(s.year) === m[1])) bad(`mentions ${m[1]}, but no source from ${m[1]} is in learn.sourceIds`);
    }
    if (cited.some((s) => s.type === 'classic') && !/paraphras/i.test(text)) bad('Stoic lines must be marked as paraphrased');

    if (!Array.isArray(d.reflect) || d.reflect.length < 1 || d.reflect.length > 2) bad('reflect needs 1 or 2 prompts');
    else if (!d.reflect.every((r) => typeof r === 'string' && /[?.]$/.test(r.trim()))) bad('each reflect prompt must end with ? or .');

    const a = d.act || {};
    if (!a.title || !a.why) bad('act needs a title and why');
    for (const lv of LEVELS) if (typeof a.levels?.[lv] !== 'string' || !a.levels[lv].trim()) bad(`act.levels.${lv} is missing`);
    if (a.levels && Object.keys(a.levels).some((k) => !LEVELS.includes(k))) bad('act.levels only takes easy, medium and hard');
    if (a.ifThenIdea !== undefined && !/^If /.test(a.ifThenIdea)) bad('act.ifThenIdea should start with "If "');
    if (a.tool !== undefined && !TOOLS.includes(a.tool)) bad(`act.tool must be one of ${TOOLS.join(', ')}`);
    if (a.tool === 'plan' && !PLAN_KINDS.includes(a.planKind)) bad(`act.planKind must be one of ${PLAN_KINDS.join(', ')}`);
    // A review day can also offer a plan card next to its look back (Day 10: the pattern profile).
    if (a.tool === 'review' && a.planKind !== undefined && !PLAN_KINDS.includes(a.planKind)) bad(`act.planKind must be one of ${PLAN_KINDS.join(', ')}`);
    if (!['plan', 'review'].includes(a.tool) && a.planKind !== undefined) bad('act.planKind is only for tool "plan" or "review"');
    if (a.exercise !== undefined && (a.tool !== 'sos' || !SOS_EXERCISES.includes(a.exercise))) {
      bad(`act.exercise goes with tool "sos" and is one of ${SOS_EXERCISES.join(', ')}`);
    }
    if (a.safety !== undefined && (typeof a.safety !== 'string' || !a.safety.trim())) bad('act.safety must be text');
    if (d.checkinQuestion !== undefined && !/\?$/.test(d.checkinQuestion)) bad('checkinQuestion should be a question');

    for (const [path, value] of strings(d)) {
      if (value.includes("'")) bad(`${path}: use ’ instead of '`);
      if (value.includes('"')) bad(`${path}: use “ ” instead of "`);
      if (/ - /.test(value)) bad(`${path}: use – or a comma instead of a spaced hyphen`);
      if (/!/.test(value)) bad(`${path}: avoid exclamation marks`);
      if (BANNED.test(value)) bad(`${path}: contains a banned phrase (${value.match(BANNED)[0]})`);
      if (OVERCLAIM.test(value)) bad(`${path}: overclaims (${value.match(OVERCLAIM)[0]}); evidence is never proof`);
      if (/ {2,}/.test(value)) bad(`${path}: double space`);
    }
    for (const [path, value] of strings({ learn: d.learn, act: d.act })) {
      for (const sentence of value.split(/(?<=[.?!])\s+|\n+/)) {
        const s = sentence.replace(/\((?:[^()]*?\d{4}[^()]*?)\)/g, '').replace(/\b(19|20)\d\d\b/g, '');
        if (/\d/.test(s)) notes.push(`day ${num} ${path}: ${sentence.trim()}`);
      }
    }
  });
  return { problems, notes };
}
