// Draws the Android launcher icons and the splash logo from public/favicon.svg (run once after changing the logo:
// node scripts/android-icons.mjs). Adaptive icons: the logo on a transparent 108 dp layer over the cream background
// colour; older Androids get a cream square and a cream circle with the logo.
import { readFileSync, writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';

const svg = readFileSync(new URL('../public/favicon.svg', import.meta.url), 'utf8');
const res = new URL('../android/app/src/main/res/', import.meta.url).pathname;
const DENSITIES = { mdpi: 1, hdpi: 1.5, xhdpi: 2, xxhdpi: 3, xxxhdpi: 4 };
const PAPER = '#FAF6EE';

const browser = await chromium.launch();
const page = await browser.newPage();
async function draw(file, size, { bg = 'transparent', logo, radius = '0' }) {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(`<html><body style="margin:0;background:transparent">
    <div style="width:${size}px;height:${size}px;display:grid;place-items:center;background:${bg};border-radius:${radius};overflow:hidden">
      <div style="width:${logo}px;height:${logo}px">${svg.replace('<svg', '<svg width="100%" height="100%"')}</div>
    </div></body></html>`);
  writeFileSync(file, await page.screenshot({ omitBackground: true }));
}
for (const [d, k] of Object.entries(DENSITIES)) {
  const fg = Math.round(108 * k);
  await draw(`${res}mipmap-${d}/ic_launcher_foreground.png`, fg, { logo: Math.round(fg * 0.5) });
  const legacy = Math.round(48 * k);
  await draw(`${res}mipmap-${d}/ic_launcher.png`, legacy, { bg: PAPER, logo: Math.round(legacy * 0.72), radius: '18%' });
  await draw(`${res}mipmap-${d}/ic_launcher_round.png`, legacy, { bg: PAPER, logo: Math.round(legacy * 0.68), radius: '50%' });
}
await draw(`${res}drawable-xxhdpi/splash_logo.png`, 288, { logo: 288 });
await browser.close();
console.log('Android icons written');
