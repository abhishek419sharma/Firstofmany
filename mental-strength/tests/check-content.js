// Checks the content files and the app shell before a release.
//   node tests/check-content.js      (or: npm run check)
// Exits with an error listing every problem found.
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { FALLBACK_HELPLINES } from '../src/core/helplines.js';
import { FALLBACK_UI } from '../src/core/i18n.js';
import { VERSION } from '../src/core/version.js';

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
  for (const k of ['lowMood', 'lowMoodDays', 'windowDays', 'crisisRepeats', 'crisisWindowDays']) {
    if (!Number.isFinite(s.supportRules?.[k])) fail(`safety: supportRules.${k} must be a number`);
  }
  for (const k of ['supportQuote', 'crisisTitle', 'crisisBody']) if (!s.messages?.[k]) fail(`safety: messages.${k} is missing`);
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
for (const f of ['index.html', 'standalone.js', 'ms.js', ...(await walk('src'))]) {
  const text = await read(f);
  for (const m of text.matchAll(/https?:\/\/[^\s'"`)<]+/g)) {
    const ok = f === 'src/core/helplines.js' || m[0].startsWith('https://findahelpline.com');
    if (!ok) fail(`privacy: ${f} mentions ${m[0]}; app code must not load anything from other sites`);
  }
}

if (problems.length) {
  console.error(`Content check failed (${problems.length}):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('Content check passed: assessment, helplines, safety, ui, service worker precache, privacy.');
