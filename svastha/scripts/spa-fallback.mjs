// Copies dist/index.html to dist/404.html so deep links work on GitHub Pages.
import { copyFileSync, existsSync } from 'node:fs';
const src = new URL('../dist/index.html', import.meta.url);
if (!existsSync(src)) throw new Error('dist/index.html not found: run vite build first');
copyFileSync(src, new URL('../dist/404.html', import.meta.url));
console.log('404.html written');
