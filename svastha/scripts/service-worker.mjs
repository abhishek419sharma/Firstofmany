// Writes dist/sw.js: the service worker that lets Svastha open offline and install as an app.
// It lists every file the app can load (the course, its Hindi, its fonts), so the whole course works offline once
// installed; its version is a hash of that list and this worker's code, so a new build replaces it.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const dist = new URL('../dist', import.meta.url).pathname;
const walk = (dir) => readdirSync(dir).flatMap((f) => (statSync(join(dir, f)).isDirectory() ? walk(join(dir, f)) : [join(dir, f)]));
// Leave out what the app never fetches: the page for unknown addresses, robots.txt, and the older .woff fonts
// (every browser that runs a service worker takes .woff2).
const skip = (p) => /(^|\/)(404\.html|robots\.txt|sw\.js)$/.test(p) || p.endsWith('.woff');
const files = walk(dist).map((p) => relative(dist, p).split(sep).join('/')).filter((p) => !skip(p)).sort();
const template = readFileSync(new URL('./sw-template.js', import.meta.url), 'utf8');
const hash = createHash('sha256').update(template);
for (const f of files) hash.update(f).update(readFileSync(join(dist, f)));
const version = hash.digest('hex').slice(0, 12);
const precache = ['./', ...files.filter((f) => f !== 'index.html')];
writeFileSync(join(dist, 'sw.js'), template.replace('__VERSION__', version).replace('__PRECACHE__', JSON.stringify(precache)));
console.log(`sw.js written: ${precache.length} files, version ${version}`);
