// Checks the content files and the app shell before a release.
//   node tests/check-content.js      (or: npm run check)
// Exits with an error listing every problem found.
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { FALLBACK_HELPLINES } from '../src/core/helplines.js';
import { FALLBACK_UI } from '../src/core/i18n.js';
import { VERSION } from '../src/core/version.js';
import { checkPhase, PLAN_KINDS } from './lib/lessons.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const problems = [];
const fail = (msg) => problems.push(msg);
const read = (rel) => readFile(path.join(ROOT, rel), 'utf8');
const json = async (rel) => {
  try {
    return JSON.parse(await read(rel));
  } catch (e) {
    fail(`${rel}: not valid JSON (${e.message})`);
    return null;
  }
};

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(path.join(ROOT, dir), { withFileTypes: true })) {
    const rel = dir ? `${dir}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...(await walk(rel)));
    else out.push(rel);
  }
  return out;
}

const PILLARS = ['control', 'commitment', 'challenge', 'confidence'];
const isDate = (s) => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s));

// ---------- assessment.json ----------
const a = await json('content/en/assessment.json');
if (a) {
  if (!Number.isInteger(a.version)) fail('assessment: version must be a whole number');
  const values = (a.scale || []).map((s) => s.value);
  if (values.join() !== '1,2,3,4,5') fail('assessment: scale values must be 1 to 5 in order');
  if (!(a.scale || []).every((s) => typeof s.label === 'string' && s.label)) fail('assessment: every scale point needs a label');
  if (JSON.stringify(a.pillarOrder) !== JSON.stringify(PILLARS)) fail(`assessment: pillarOrder must be ${PILLARS.join(', ')}`);
  for (const p of PILLARS) {
    if (!a.pillars?.[p]?.name || !a.pillars?.[p]?.summary) fail(`assessment: pillar ${p} needs a name and summary`);
    const items = (a.items || []).filter((i) => i.pillar === p);
    if (items.length !== 5) fail(`assessment: ${p} has ${items.length} statements, expected 5`);
    if (!items.some((i) => i.reverse) || !items.some((i) => !i.reverse)) {
      fail(`assessment: ${p} should mix plain and reverse-worded statements`);
    }
  }
  const ids = new Set();
  for (const i of a.items || []) {
    if (!i.id || ids.has(i.id)) fail(`assessment: duplicate or missing id ${i.id}`);
    ids.add(i.id);
    if (!PILLARS.includes(i.pillar)) fail(`assessment: ${i.id} has unknown pillar ${i.pillar}`);
    if (typeof i.reverse !== 'boolean') fail(`assessment: ${i.id} needs reverse: true or false`);
    if (!i.text || i.text.length > 140) fail(`assessment: ${i.id} text is missing or too long`);
  }
  const bands = a.bands || [];
  if (bands[0]?.min !== 0 || !bands.every((b, k) => k === 0 || b.min > bands[k - 1].min)) {
    fail('assessment: bands must start at 0 and go up');
  }
  const w = a.wellbeing;
  if (!w?.stem || (w.scale || []).map((s) => s.value).join() !== '0,1,2,3') fail('assessment: wellbeing scale must be 0 to 3');
  for (const s of w?.screens || []) {
    if (!Number.isFinite(s.flagAt)) fail(`assessment: wellbeing ${s.id} needs flagAt`);
    for (const i of s.items || []) {
      if (ids.has(i.id)) fail(`assessment: duplicate id ${i.id}`);
      ids.add(i.id);
    }
  }
}

// ---------- helplines.json ----------
const h = await json('content/en/helplines.json');
if (h) {
  if (!isDate(h.verifiedOn)) fail('helplines: verifiedOn must be a date like 2026-12-10');
  else {
    const ageDays = (Date.now() - Date.parse(h.verifiedOn)) / 86400000;
    if (ageDays > 180) console.warn(`warning: helplines were last verified ${Math.round(ageDays)} days ago; check them again`);
  }
  const codes = (h.regions || []).map((r) => r.region);
  if (!codes.includes(h.defaultRegion)) fail('helplines: defaultRegion must be one of the regions');
  if (!codes.includes('OTHER')) fail('helplines: an OTHER region is required');
  if (new Set(codes).size !== codes.length) fail('helplines: duplicate region codes');
  const dialOk = (n) => n && /^\+?\d{3,15}$/.test(n.dial) && typeof n.label === 'string' && n.label;
  for (const r of h.regions || []) {
    if (!r.name) fail(`helplines: ${r.region} needs a name`);
    if (r.region !== 'OTHER' && !dialOk(r.emergency)) fail(`helplines: ${r.region} needs an emergency number`);
    if (!Array.isArray(r.lines) || r.lines.length === 0) fail(`helplines: ${r.region} needs at least one line`);
    for (const l of r.lines || []) {
      const where = `helplines: ${r.region} / ${l.name}`;
      if (!l.name) fail(`${where}: needs a name`);
      if (!l.phone && !l.sms && !l.url) fail(`${where}: needs a phone, sms or url`);
      for (const k of ['phone', 'altPhone', 'sms']) if (l[k] && !dialOk(l[k])) fail(`${where}: ${k} needs digits in dial and a label`);
      if (l.url && !/^https:\/\//.test(l.url)) fail(`${where}: url must start with https://`);
    }
  }
  // The built-in fallback must carry the same numbers.
  const numbers = (data) =>
    JSON.stringify(
      data.regions.map((r) => [
        r.region,
        r.emergency?.dial || null,
        r.lines.map((l) => [l.phone?.dial, l.altPhone?.dial, l.sms?.dial, l.url].map((x) => x || null)),
      ]),
    );
  if (numbers(h) !== numbers(FALLBACK_HELPLINES)) fail('helplines: numbers differ from FALLBACK_HELPLINES in src/core/helplines.js');
  if (h.verifiedOn !== FALLBACK_HELPLINES.verifiedOn) fail('helplines: verifiedOn differs from the fallback copy');
}

// ---------- safety.json ----------
const s = await json('content/en/safety.json');
if (s) {
  for (const k of ['lowMood', 'lowMoodDays', 'windowDays', 'crisisRepeats', 'crisisWindowDays', 'strugglingDays']) {
    if (!Number.isFinite(s.supportRules?.[k])) fail(`safety: supportRules.${k} must be a number`);
  }
  for (const k of ['supportQuote', 'crisisTitle', 'crisisBody', 'distressTitle', 'distressBody', 'lowMoodBody']) {
    if (!s.messages?.[k]) fail(`safety: messages.${k} is missing`);
  }
  const ids = new Set();
  for (const pat of s.patterns || []) {
    if (!pat.id || ids.has(pat.id)) fail(`safety: duplicate or missing pattern id ${pat.id}`);
    ids.add(pat.id);
    if (!['crisis', 'distress'].includes(pat.level)) fail(`safety: pattern ${pat.id} level must be crisis or distress`);
    try {
      new RegExp(pat.regex, 'u');
    } catch (e) {
      fail(`safety: pattern ${pat.id} is not a valid regular expression (${e.message})`);
    }
  }
  if (!(s.patterns || []).some((x) => x.level === 'crisis')) fail('safety: no crisis patterns');
}

// ---------- sources.json and frameworks.json ----------
const src = await json('content/en/sources.json');
const fw = await json('content/en/frameworks.json');
const sourceIds = new Set();
if (src) {
  for (const x of src.sources || []) {
    if (!/^[a-z0-9-]+$/.test(x.id || '') || sourceIds.has(x.id)) fail(`sources: duplicate or bad id ${x.id}`);
    sourceIds.add(x.id);
    if (!['article', 'book', 'chapter', 'classic'].includes(x.type)) fail(`sources: ${x.id} has unknown type ${x.type}`);
    if (!x.authors || !x.title) fail(`sources: ${x.id} needs authors and a title`);
    if (x.type === 'classic' ? x.year !== null : !Number.isInteger(x.year)) fail(`sources: ${x.id} year must be a number (null for classics)`);
  }
}
if (fw) {
  const ids = new Set();
  const used = new Set();
  for (const f of fw.frameworks || []) {
    if (!/^[a-z0-9-]+$/.test(f.id || '') || ids.has(f.id)) fail(`frameworks: duplicate or bad id ${f.id}`);
    ids.add(f.id);
    if (!['foundation', 'supporting'].includes(f.group)) fail(`frameworks: ${f.id} group must be foundation or supporting`);
    if (!['strong', 'moderate', 'emerging'].includes(f.evidence)) fail(`frameworks: ${f.id} evidence must be strong, moderate or emerging`);
    for (const k of ['name', 'summary', 'evidenceNote']) if (!f[k]) fail(`frameworks: ${f.id} needs ${k}`);
    if (!(f.sourceIds || []).length) fail(`frameworks: ${f.id} needs at least one source`);
    for (const id of f.sourceIds || []) {
      if (!sourceIds.has(id)) fail(`frameworks: ${f.id} cites unknown source ${id}`);
      used.add(id);
    }
  }
  for (const id of sourceIds) if (!used.has(id)) fail(`sources: ${id} isn't used by any framework`);
}

// ---------- emotions.json ----------
const em = await json('content/en/emotions.json');
if (em) {
  const words = new Set();
  for (const fam of em.families || []) {
    if (!fam.id || !fam.name || !(fam.words || []).length) fail(`emotions: family ${fam.id} needs an id, a name and words`);
    for (const w of fam.words || []) {
      if (words.has(w.word)) fail(`emotions: "${w.word}" appears twice`);
      words.add(w.word);
      if (![1, 2, 3].includes(w.intensity)) fail(`emotions: "${w.word}" intensity must be 1, 2 or 3`);
    }
  }
  for (const w of em.common || []) if (!words.has(w)) fail(`emotions: common word "${w}" isn't in any family`);
}

// ---------- tools: sos, asks, distortions, values, prompts and plans ----------
const frameworkIds = new Set((fw?.frameworks || []).map((f) => f.id));
const needFramework = (file, id) => {
  if (id !== undefined && !frameworkIds.has(id)) fail(`${file}: frameworkId ${id} isn't in frameworks.json`);
};
// The same house style as the lessons: typographic quotes, no exclamation marks.
const styleCheck = (file, data) => {
  const walkStrings = (v, p) =>
    typeof v === 'string'
      ? [[p, v]]
      : Array.isArray(v)
        ? v.flatMap((x, i) => walkStrings(x, `${p}[${i}]`))
        : v && typeof v === 'object'
          ? Object.entries(v).flatMap(([k, x]) => walkStrings(x, p ? `${p}.${k}` : k))
          : [];
  for (const [p, value] of walkStrings(data, '')) {
    if (p === 'note') continue;
    if (value.includes("'")) fail(`${file}: ${p}: use ’ instead of '`);
    if (value.includes('"')) fail(`${file}: ${p}: use “ ” instead of "`);
    if (value.includes('!')) fail(`${file}: ${p}: avoid exclamation marks`);
    if (/ - /.test(value)) fail(`${file}: ${p}: use – or a comma instead of a spaced hyphen`);
  }
};
const uniqueIds = (file, list) => {
  const seen = new Set();
  for (const x of list || []) {
    if (!x?.id) fail(`${file}: an entry has no id`);
    else if (seen.has(x.id)) fail(`${file}: id ${x.id} appears twice`);
    seen.add(x?.id);
  }
  return seen;
};

const sos = await json('content/en/sos.json');
if (sos) {
  styleCheck('sos', sos);
  const b = sos.breathe || {};
  needFramework('sos', b.frameworkId);
  needFramework('sos', sos.unhook?.frameworkId);
  if (!(b.patterns || []).length) fail('sos: breathe needs patterns');
  uniqueIds('sos breathe', b.patterns);
  for (const p of b.patterns || []) {
    if (!p.name || !p.about || !(p.steps || []).length) fail(`sos: pattern ${p.id} needs a name, about and steps`);
    for (const st of p.steps || []) {
      if (!['in', 'top', 'out', 'hold'].includes(st.type)) fail(`sos: pattern ${p.id} step type ${st.type} is unknown`);
      if (!(st.seconds > 0 && st.seconds <= 10) || !st.cue) fail(`sos: pattern ${p.id} steps need a cue and 0–10 seconds`);
    }
  }
  if (!(b.durations || []).includes(b.defaultDuration)) fail('sos: defaultDuration must be one of durations');
  if ((sos.ground?.steps || []).length !== 5) fail('sos: ground needs the 5 senses steps');
  const unhook = sos.unhook?.steps || [];
  if (unhook.length !== 4) fail('sos: unhook needs 4 steps');
  for (const st of unhook) if (st.frame && !st.frame.includes('{thought}')) fail(`sos: unhook step ${st.id} frame needs {thought}`);
}

const asks = await json('content/en/asks.json');
if (asks) {
  styleCheck('asks', asks);
  needFramework('asks', asks.frameworkId);
  const areas = uniqueIds('asks areas', asks.areas);
  const levels = (asks.boldness || []).map((x) => x.value);
  if (levels.join() !== '1,2,3,4,5') fail('asks: boldness must list 1 to 5');
  uniqueIds('asks ideas', asks.ideas);
  for (const i of asks.ideas || []) {
    if (!levels.includes(i.boldness) || !areas.has(i.area) || !i.text) fail(`asks: idea ${i.id} needs text, an area and boldness 1–5`);
  }
  for (const lv of levels) if (!(asks.ideas || []).some((i) => i.boldness === lv)) fail(`asks: no ideas at boldness ${lv}`);
}

const traps = await json('content/en/distortions.json');
if (traps) {
  styleCheck('distortions', traps);
  needFramework('distortions', traps.frameworkId);
  for (const id of traps.sourceIds || []) if (!sourceIds.has(id)) fail(`distortions: source ${id} isn't in sources.json`);
  uniqueIds('distortions', traps.traps);
  for (const x of traps.traps || []) if (!x.name || !x.about || !x.example) fail(`distortions: ${x.id} needs a name, about and example`);
}

const values = await json('content/en/values.json');
if (values) {
  styleCheck('values', values);
  uniqueIds('values', values.values);
  if ((values.values || []).length < 12) fail('values: offer at least 12 values to choose from');
  for (const v of values.values || []) if (!v.name || !v.about) fail(`values: ${v.id} needs a name and about`);
}

const prompts = await json('content/en/prompts.json');
if (prompts) {
  styleCheck('prompts', prompts);
  uniqueIds('prompts', prompts.prompts);
  for (const p of prompts.prompts || []) {
    if (!['free', 'expressive'].includes(p.kind) || !p.text) fail(`prompts: ${p.id} needs text and kind free or expressive`);
    if (p.kind === 'expressive' && !p.note) fail(`prompts: ${p.id} is expressive writing, so it needs its safety note`);
  }
}

const plans = await json('content/en/plans.json');
if (plans) {
  styleCheck('plans', plans);
  const kinds = plans.kinds || {};
  const FIELD_TYPES = ['text', 'textarea', 'list', 'pairs', 'pattern', 'values', 'tracker'];
  for (const k of PLAN_KINDS) if (!kinds[k]) fail(`plans: lessons use plan kind ${k}, which plans.json doesn't define`);
  if (JSON.stringify([...(plans.order || [])].sort()) !== JSON.stringify(Object.keys(kinds).sort())) {
    fail('plans: order must list every kind once');
  }
  for (const [id, k] of Object.entries(kinds)) {
    if (!k.name || !k.about || !(k.fields || []).length) fail(`plans: ${id} needs a name, about and fields`);
    needFramework(`plans ${id}`, k.frameworkId);
    const fieldIds = uniqueIds(`plans ${id} fields`, k.fields);
    if (k.titleField && !fieldIds.has(k.titleField)) fail(`plans: ${id} titleField ${k.titleField} isn't one of its fields`);
    if (!k.single && !k.titleField) fail(`plans: ${id} can have several cards, so it needs a titleField`);
    for (const f of k.fields || []) {
      if (!FIELD_TYPES.includes(f.type)) fail(`plans: ${id}.${f.id} has unknown type ${f.type}`);
      if (!f.label) fail(`plans: ${id}.${f.id} needs a label`);
      if (f.type === 'pairs' && (!f.a || !f.b)) fail(`plans: ${id}.${f.id} pairs need a and b labels`);
      if (['list', 'pairs'].includes(f.type) && !(f.min >= 1 && f.max >= f.min && f.max <= 10)) fail(`plans: ${id}.${f.id} needs 1 ≤ min ≤ max ≤ 10`);
    }
  }
}

// ---------- lessons (phases/phase-1.json … phase-6.json) ----------
if (src && fw) {
  const seenIds = new Set();
  for (let n = 1; n <= 6; n += 1) {
    const data = await json(`content/en/phases/phase-${n}.json`);
    if (!data) continue;
    const r = checkPhase(data, n, { sources: src.sources, frameworks: fw.frameworks, seenIds });
    r.problems.forEach(fail);
  }
}

// ---------- ui.json ----------
const ui = await json('content/en/ui.json');
const lookup = (obj, key) => key.split('.').reduce((v, k) => (v && typeof v === 'object' ? v[k] : undefined), obj);
if (ui) {
  // Every key the code asks for exists.
  const sources = (await walk('src')).filter((f) => f.endsWith('.js'));
  for (const f of sources) {
    const text = await read(f);
    for (const m of text.matchAll(/\bt\('([a-zA-Z0-9_.]+)'/g)) {
      if (lookup(ui, m[1]) === undefined) fail(`ui: ${f} uses missing key ${m[1]}`);
    }
  }
  // Keys the code builds from data, e.g. t(`levels.${level}`).
  const dynamic = {
    levels: ['easy', 'medium', 'hard'],
    'today.steps': ['learn', 'reflect', 'act', 'checkin'],
    'today.continue': ['reflect', 'act', 'checkin'],
    'checkin.didIt': ['yes', 'partly', 'no'],
    done: ['yes', 'partly', 'no'],
    evidence: ['strong', 'moderate', 'emerging'],
    'evidence.about': ['strong', 'moderate', 'emerging'],
    'journal.kinds': ['reflection', 'free', 'expressive', 'letter'],
    'journal.filters': ['all', 'reflection', 'free', 'letter'],
    'journey.status': ['done', 'current', 'locked'],
    'library.status': ['done', 'current', 'locked'],
    'library.seg': ['lessons', 'research', 'feelings'],
    'library.group': ['foundation', 'supporting'],
    tabs: ['today', 'journal', 'tools', 'progress', 'library'],
    'progress.ranges': ['month', 'all'],
    'courage.filters': ['all', 'starred', 'challenge', 'ask', 'decode', 'climb'],
    'courage.kinds': ['challenge', 'ask', 'decode', 'climb'],
    support: ['doctorTitle', 'doctorBody', 'therapyTitle', 'therapyBody', 'workTitle', 'workBody'],
    'act.tools.sos': ['menu', 'breathe', 'ground', 'unhook'],
    'tools.items': ['decoder', 'rejections', 'thought', 'ladder', 'plans'],
    'tools.errors': ['feedback', 'sting', 'situation', 'feelings', 'thought'],
    'asks.outcomes': ['yes', 'no', 'partly', 'no-reply', 'pending'],
    'asks.errors': ['ask', 'boldness', 'fearBefore', 'outcome'],
  };
  for (const [prefix, keys] of Object.entries(dynamic)) {
    for (const k of keys) if (lookup(ui, `${prefix}.${k}`) === undefined) fail(`ui: missing key ${prefix}.${k}`);
  }
  // The built-in fallback text matches ui.json.
  const flat = (obj, prefix = '') =>
    Object.entries(obj).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? flat(v, `${prefix}${k}.`) : [[`${prefix}${k}`, v]]));
  for (const [key, value] of flat(FALLBACK_UI)) {
    if (JSON.stringify(lookup(ui, key)) !== JSON.stringify(value)) fail(`ui: ${key} differs from FALLBACK_UI in src/core/i18n.js`);
  }
}

// ---------- app shell ----------
const sw = await read('sw.js');
const swVersion = sw.match(/const VERSION = '([^']+)'/)?.[1];
if (swVersion !== VERSION) fail(`sw.js VERSION ${swVersion} differs from src/core/version.js ${VERSION}`);
const pkg = await json('package.json');
if (pkg && pkg.version !== VERSION) fail(`package.json version ${pkg.version} differs from ${VERSION}`);
const precache = [...sw.matchAll(/^\s+'([^']+)',$/gm)].map((m) => m[1]).filter((p) => p !== './');
const shell = [
  'index.html',
  'standalone.js',
  'ms.js',
  'manifest.webmanifest',
  ...(await walk('src')),
  ...(await walk('vendor')).filter((f) => f.endsWith('.js')),
  ...(await walk('content')),
  ...(await walk('icons')),
];
for (const f of shell) if (!precache.includes(f)) fail(`sw.js: ${f} is missing from PRECACHE (offline would break)`);
for (const f of precache) if (!shell.includes(f)) fail(`sw.js: PRECACHE lists ${f}, which doesn't exist`);
const manifest = await json('manifest.webmanifest');
for (const icon of manifest?.icons || []) if (!shell.includes(icon.src)) fail(`manifest: icon ${icon.src} doesn't exist`);

// ---------- privacy: no third-party requests from app code ----------
// The only other sites named are links the person chooses to open: helplines, and the Google
// Calendar link that fills in a reminder (it carries only the reminder's name and time).
for (const f of ['index.html', 'standalone.js', 'ms.js', ...(await walk('src'))]) {
  const text = await read(f);
  for (const m of text.matchAll(/https?:\/\/[^\s'"`)<]+/g)) {
    const ok =
      f === 'src/core/helplines.js' ||
      m[0].startsWith('https://findahelpline.com') ||
      (f === 'src/core/calendar.js' && m[0].startsWith('https://calendar.google.com/calendar/render?'));
    if (!ok) fail(`privacy: ${f} mentions ${m[0]}; app code must not load anything from other sites`);
  }
}

if (problems.length) {
  console.error(`Content check failed (${problems.length}):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(
  'Content check passed: assessment, helplines, safety, sources, frameworks, emotions, sos, asks, distortions, values, prompts, plans, lessons, ui, service worker precache, privacy.',
);
