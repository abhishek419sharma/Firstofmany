// Checks lesson files and lists every sentence with a number in it, so each one can be
// checked against its source.
//   node tests/check-lessons.js          all six phases
//   node tests/check-lessons.js 1 2      only phases 1 and 2
//   node tests/check-lessons.js --quiet  problems only
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { checkPhase, wordCount } from './lib/lessons.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const args = process.argv.slice(2);
const quiet = args.includes('--quiet');
const phases = args.filter((a) => /^[1-6]$/.test(a)).map(Number);
const which = phases.length ? phases : [1, 2, 3, 4, 5, 6];

const load = async (rel) => JSON.parse(await readFile(path.join(ROOT, rel), 'utf8'));
const sources = (await load('content/en/sources.json')).sources;
const frameworks = (await load('content/en/frameworks.json')).frameworks;
const seenIds = new Set();
let problems = [];
let notes = [];
let totalWords = 0;
for (const n of which) {
  let data;
  try {
    data = await load(`content/en/phases/phase-${n}.json`);
  } catch (e) {
    problems.push(`phase-${n}: can’t read file (${e.message})`);
    continue;
  }
  const r = checkPhase(data, n, { sources, frameworks, seenIds });
  problems = problems.concat(r.problems);
  notes = notes.concat(r.notes);
  for (const d of data.days || []) {
    const words = typeof d.learn?.body === 'string' ? wordCount(d.learn.body) : 0;
    totalWords += words;
    if (!quiet) console.log(`day ${String(d.day).padStart(2)} · ${String(words).padStart(3)} words · ${d.title}`);
  }
}
if (!quiet && notes.length) {
  console.log(`\nSentences with numbers (check each against its source):\n- ${notes.join('\n- ')}`);
}
console.log(`\n${totalWords} words of lessons in phase${which.length > 1 ? 's' : ''} ${which.join(', ')}.`);
if (problems.length) {
  console.error(`\nLesson check failed (${problems.length}):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('Lesson check passed.');
