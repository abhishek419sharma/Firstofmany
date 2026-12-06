// Fails the build if the start-up chunk outgrows its budget. It holds the framework (React, React Router, Motion,
// i18next) and the course outline; content that grows with each module (lessons, the glossary, references) must
// load lazily instead. Raise the budget only for a deliberate change, such as a new library everyone needs.
import { readdirSync, readFileSync, statSync } from 'node:fs';

const BUDGET_KB = 620;
const dir = new URL(`../${process.argv[2] ?? 'dist'}/`, import.meta.url);
const html = readFileSync(new URL('index.html', dir), 'utf8');
const entry = html.match(/<script type="module"[^>]*src="\.?\/?([^"]+)"/)?.[1];
if (!entry) throw new Error('No module script found in index.html');
const kb = statSync(new URL(entry.replace(/^.*?assets\//, 'assets/'), dir)).size / 1000; // kB as Vite reports them
const lazy = readdirSync(new URL('assets/', dir)).filter((f) => f.endsWith('.js')).length - 1;
if (kb > BUDGET_KB) {
  console.error(`The start-up chunk is ${kb.toFixed(0)} kB, over its ${BUDGET_KB} kB budget. Load the new code lazily (see scripts/check-bundle.mjs).`);
  process.exit(1);
}
console.log(`Start-up chunk: ${kb.toFixed(0)} of ${BUDGET_KB} kB (plus ${lazy} chunks loaded on demand).`);
