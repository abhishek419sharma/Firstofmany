// End-to-end checks on a phone-sized screen, using the browser Playwright already has.
//   npm run e2e                 (from mental-strength/)
//   MS_SHOTS=/some/dir npm run e2e   also saves screenshots of each screen
const { chromium, devices } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createServer } = require('./serve.cjs');

const ROOT = path.resolve(__dirname, '../..');
const assessment = JSON.parse(fs.readFileSync(path.join(ROOT, 'content/en/assessment.json'), 'utf8'));
const SHOTS = process.env.MS_SHOTS || '';
const PHONE = devices['Pixel 7'];
const APP = '/mental-strength/';

// Answers chosen so the expected scores are known:
// Control 60, Commitment 75, Challenge 25, Confidence 50, overall 53.
const PLAN = {
  control: { normal: 5, reverse: 5 },
  commitment: { normal: 4, reverse: 2 },
  challenge: { normal: 2, reverse: 4 },
  confidence: { normal: 3, reverse: 3 },
};
const EXPECTED = { control: 60, commitment: 75, challenge: 25, confidence: 50, overall: 53 };
const label = (v) => assessment.scale.find((s) => s.value === v).label;

let base;
const results = [];

async function newPage(browser, opts = {}) {
  const context = await browser.newContext({ ...PHONE, timezoneId: 'Asia/Kolkata', ...opts });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text());
  });
  return { context, page, errors };
}

async function shot(page, name) {
  if (!SHOTS) return;
  fs.mkdirSync(SHOTS, { recursive: true });
  await page.screenshot({ path: path.join(SHOTS, `${name}.png`), fullPage: true });
}

const h1 = (page) => page.locator('h1');
const hashIs = (page, hash) => page.waitForURL((u) => u.hash === hash, { timeout: 5000 });

async function answerCheck(page, { from = 1, to = 20 } = {}) {
  for (let n = from; n <= to; n++) {
    await hashIs(page, `#/start/check/${n}`);
    const text = (await h1(page).textContent()).trim();
    const item = assessment.items.find((i) => i.text === text);
    assert.ok(item, `Unknown statement on screen ${n}: ${text}`);
    const value = PLAN[item.pillar][item.reverse ? 'reverse' : 'normal'];
    await page.getByRole('button', { name: label(value), exact: true }).click();
  }
}

async function onboard(page, { wellbeing = 'flag', shots = false } = {}) {
  await page.goto(base + APP);
  await hashIs(page, '#/start');
  if (shots) await shot(page, '01-welcome');
  await page.getByRole('button', { name: 'Begin' }).click();
  await hashIs(page, '#/start/consent');
  if (shots) await shot(page, '02-consent');
  await page.getByRole('button', { name: 'I understand' }).click();
  await hashIs(page, '#/start/how');
  if (shots) await shot(page, '03-how');
  await page.getByRole('button', { name: 'Start the check' }).click();
  await hashIs(page, '#/start/check/1');
  if (shots) await shot(page, '04-check');
  await answerCheck(page);
  await hashIs(page, '#/start/wellbeing');
  if (shots) await shot(page, '05-wellbeing');
  if (wellbeing === 'skip') {
    await page.getByRole('button', { name: 'Skip' }).click();
  } else {
    await page.getByRole('button', { name: 'Answer 4 questions' }).click();
    const value = wellbeing === 'flag' ? 'More than half the days' : 'Not at all';
    for (let n = 1; n <= 4; n++) {
      await hashIs(page, `#/start/wellbeing/${n}`);
      await page.getByRole('button', { name: value, exact: true }).click();
    }
    if (wellbeing === 'flag') {
      await hashIs(page, '#/start/note');
      if (shots) await shot(page, '06-note');
      await page.getByRole('button', { name: 'Continue' }).click();
    }
  }
  await hashIs(page, '#/start/results');
  if (shots) await shot(page, '07-results');
  await page.getByRole('button', { name: 'Continue' }).click();
  await hashIs(page, '#/start/rhythm');
  if (shots) await shot(page, '08-rhythm');
  await page.getByLabel('Morning: learn and choose an action').fill('07:30');
  await page.getByLabel('Link it to something you already do (optional)').fill('After I make my morning tea, I’ll open the app.');
  await page.getByRole('button', { name: 'Finish setup' }).click();
  await hashIs(page, '#/today');
}

function readStore(page, store) {
  return page.evaluate(
    (store) =>
      new Promise((resolve, reject) => {
        const r = indexedDB.open('mental-strength');
        r.onsuccess = () => {
          const db = r.result;
          if (!db.objectStoreNames.contains(store)) {
            db.close();
            resolve([]);
            return;
          }
          const q = db.transaction(store).objectStore(store).getAll();
          q.onsuccess = () => {
            db.close();
            resolve(q.result);
          };
          q.onerror = () => reject(q.error);
        };
        r.onerror = () => reject(r.error);
      }),
    store,
  );
}

async function meterFigures(page) {
  const out = {};
  for (const [id, p] of Object.entries(assessment.pillars)) {
    const row = page.locator('.meter', { has: page.locator('.name', { hasText: p.name }) });
    const fig = (await row.locator('.figure').innerText()).trim();
    out[id] = Number(fig.match(/^\d+/)[0]);
  }
  return out;
}

const tests = {
  async 'first run: full flow, scores, saved profile'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'flag', shots: true });
    assert.equal((await h1(page).textContent()).trim(), 'You’re all set');
    await shot(page, '09-today');
    const [profile] = await readStore(page, 'profile');
    assert.equal(profile.region, 'IN');
    assert.equal(profile.reminders.morning, '07:30');
    assert.equal(profile.reminders.evening, '21:00');
    assert.equal(profile.ifThen, 'After I make my morning tea, I’ll open the app.');
    const [record] = await readStore(page, 'assessments');
    assert.deepEqual({ ...record.scores, overall: record.overall }, EXPECTED);
    assert.deepEqual(record.wellbeing, { phq2: 4, gad2: 4 });
    assert.equal((await readStore(page, 'meta')).some((m) => m.key === 'onboarding'), false, 'draft cleared');
    // The support card shows because the wellbeing answers reached the cut-off.
    await page.getByText('Support is there if you need it').waitFor();
    await page.getByRole('link', { name: 'See details' }).click();
    await hashIs(page, '#/results');
    const figures = await meterFigures(page);
    const { overall, ...pillars } = EXPECTED;
    assert.deepEqual(figures, pillars);
    await page.getByText('Your strongest area today: Commitment.').waitFor();
    await page.getByText('Most room to grow: Challenge.').waitFor();
    await shot(page, '10-results-later');
    // Reload keeps everything.
    await page.reload();
    await hashIs(page, '#/results');
    assert.deepEqual(await meterFigures(page), pillars);
    await page.goto(base + APP);
    await hashIs(page, '#/today');
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'resume: half-way through the check comes back to the same question'(browser) {
    const { context, page, errors } = await newPage(browser);
    await page.goto(base + APP);
    await page.getByRole('button', { name: 'Begin' }).click();
    await page.getByRole('button', { name: 'I understand' }).click();
    await page.getByRole('button', { name: 'Start the check' }).click();
    await answerCheck(page, { from: 1, to: 5 });
    await hashIs(page, '#/start/check/6');
    await page.reload();
    await hashIs(page, '#/start/check/6');
    // Skipping ahead isn't allowed; going back is.
    await page.goto(`${base}${APP}#/start/check/15`);
    await hashIs(page, '#/start/check/6');
    await page.goto(`${base}${APP}#/today`);
    await hashIs(page, '#/start/check/6');
    await page.getByRole('button', { name: 'Back' }).click();
    await hashIs(page, '#/start/check/5');
    const pressed = page.locator('.option[aria-pressed="true"]');
    assert.equal(await pressed.count(), 1, 'previous answer is still selected');
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'help: tap-to-call links for India, the UK and elsewhere'(browser) {
    const { context, page, errors } = await newPage(browser);
    await page.goto(base + APP);
    await hashIs(page, '#/start');
    await page.getByRole('link', { name: 'SOS: get help now' }).click();
    await hashIs(page, '#/help');
    assert.equal((await h1(page).textContent()).trim(), 'Get help now');
    await page.locator('a[href="tel:112"]').waitFor();
    await page.locator('a[href="tel:14416"]').waitFor();
    await page.locator('a[href="tel:18008914416"]').waitFor();
    await shot(page, '11-help-in');
    await page.getByLabel('Helplines for').selectOption('GB');
    await page.locator('a[href="tel:999"]').waitFor();
    await page.locator('a[href="tel:116123"]').waitFor();
    await page.locator('a[href="sms:85258"]').waitFor();
    await page.getByLabel('Helplines for').selectOption('OTHER');
    await page.getByRole('link', { name: /findahelpline\.com/ }).first().waitFor();
    assert.equal(await page.locator('a[href^="tel:"]').count(), 0);
    await page.getByText('Call your local emergency number.', { exact: true }).waitFor();
    // "I'm safe for now" goes back to where the person was.
    await page.getByLabel('Helplines for').selectOption('IN');
    await page.getByRole('button', { name: 'I’m safe for now' }).click();
    await hashIs(page, '#/start');
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'help works even if the content files fail to load'(browser) {
    const server = createServer({ block: ['ui.json', 'helplines.json', 'assessment.json'] }).listen(0);
    const port = server.address().port;
    const { context, page } = await newPage(browser);
    await page.goto(`http://localhost:${port}${APP}`);
    await page.getByRole('button', { name: 'Try again' }).waitFor();
    await page.getByRole('link', { name: 'SOS: get help now' }).click();
    await page.locator('a[href="tel:14416"]').waitFor();
    await page.locator('a[href="tel:112"]').waitFor();
    await context.close();
    server.close();
  },

  async 'country is detected from the time zone'(browser) {
    for (const [tz, name] of [
      ['America/Chicago', 'United States'],
      ['Europe/London', 'United Kingdom'],
      ['Australia/Sydney', 'Australia'],
      ['Europe/Berlin', 'Somewhere else'],
    ]) {
      const { context, page } = await newPage(browser, { timezoneId: tz });
      await page.goto(base + APP);
      await page.getByRole('button', { name: 'Begin' }).click();
      await hashIs(page, '#/start/consent');
      const selected = await page.getByLabel('Your country, for helplines').evaluate((s) => s.selectedOptions[0].textContent);
      assert.equal(selected, name, tz);
      await context.close();
    }
  },

  async 'skipping the wellbeing questions goes straight to results'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'skip' });
    const [record] = await readStore(page, 'assessments');
    assert.equal(record.wellbeing, undefined);
    assert.equal(await page.getByText('Support is there if you need it').count(), 0);
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'settings: trusted contact, country, delete everything'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'low' });
    await page.getByRole('link', { name: 'Settings' }).click();
    await hashIs(page, '#/settings');
    await shot(page, '12-settings');
    await page.getByLabel('Name').fill('Asha');
    await page.getByLabel('Phone number').fill('12');
    await page.getByRole('button', { name: 'Save contact' }).click();
    await page.getByText('Enter a name and a phone number with at least 3 digits.').waitFor();
    await page.getByLabel('Phone number').fill('+91 98765 43210');
    await page.getByRole('button', { name: 'Save contact' }).click();
    await page.locator('#contact-status', { hasText: 'Saved' }).waitFor();
    await page.getByLabel('Your country', { exact: true }).selectOption('NZ');
    await page.getByRole('link', { name: 'SOS: get help now' }).click();
    await hashIs(page, '#/help');
    await page.locator('a[href="tel:+919876543210"]', { hasText: 'Call Asha' }).waitFor();
    await page.locator('a[href="tel:111"]').waitFor();
    await page.locator('a[href="tel:1737"]').waitFor();
    await page.getByRole('button', { name: 'Back' }).click();
    await hashIs(page, '#/settings');
    await page.getByRole('button', { name: 'Delete all my data' }).click();
    await page.getByRole('button', { name: 'Delete everything' }).click();
    await hashIs(page, '#/start');
    const left = await readStore(page, 'profile');
    assert.deepEqual(left, [], `profile left: ${JSON.stringify(left)}`);
    assert.deepEqual(await readStore(page, 'assessments'), []);
    await page.reload();
    await hashIs(page, '#/start');
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'works offline once loaded'(browser) {
    const { context, page } = await newPage(browser);
    await page.goto(base + APP);
    await hashIs(page, '#/start');
    await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
    await page.reload();
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    await context.setOffline(true);
    await page.reload();
    await hashIs(page, '#/start');
    assert.equal((await h1(page).textContent()).trim(), 'Strong doesn’t mean unfeeling');
    await page.getByRole('button', { name: 'Begin' }).click();
    await hashIs(page, '#/start/consent');
    await context.setOffline(false);
    await context.close();
  },

  async 'embeds in a host page under its own routes'(browser) {
    const { context, page, errors } = await newPage(browser);
    const events = [];
    page.on('console', (m) => events.push(m.text()));
    await page.goto(`${base}${APP}examples/embed.html#/home`);
    await page.getByRole('heading', { name: 'Host home' }).waitFor();
    await page.getByRole('navigation').getByRole('link', { name: 'Mind' }).click();
    await hashIs(page, '#/mind/start');
    await page.getByRole('button', { name: 'Begin' }).click();
    await hashIs(page, '#/mind/start/consent');
    // Console messages arrive asynchronously; wait briefly for both events.
    const seen = async (test) => {
      for (let i = 0; i < 40 && !events.some(test); i++) await page.waitForTimeout(50);
      return events.some(test);
    };
    assert.ok(await seen((e) => e.startsWith('ms:ready')), 'ms:ready fired');
    assert.ok(await seen((e) => e === 'ms:navigate /start/consent'), `ms:navigate fired: ${JSON.stringify(events)}`);
    await page.getByRole('navigation').getByRole('link', { name: 'Home' }).click();
    await page.getByRole('heading', { name: 'Host home' }).waitFor();
    assert.equal(await page.locator('mental-strength-app').count(), 0, 'unmounted');
    await shot(page, '13-embed-host');
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'dark mode screenshots'(browser) {
    if (!SHOTS) return;
    const { context, page } = await newPage(browser, { colorScheme: 'dark' });
    await onboard(page, { wellbeing: 'low' });
    await shot(page, '20-dark-today');
    await page.getByRole('link', { name: 'See details' }).click();
    await hashIs(page, '#/results');
    await shot(page, '21-dark-results');
    await page.getByRole('link', { name: 'SOS: get help now' }).click();
    await hashIs(page, '#/help');
    await shot(page, '22-dark-help');
    await context.close();
  },
};

(async () => {
  const server = createServer().listen(0);
  base = `http://localhost:${server.address().port}`;
  const browser = await chromium.launch();
  const only = process.argv[2];
  for (const [name, fn] of Object.entries(tests)) {
    if (only && !name.includes(only)) continue;
    const start = Date.now();
    try {
      await fn(browser);
      results.push([name, true]);
      console.log(`ok   ${name} (${Date.now() - start} ms)`);
    } catch (e) {
      results.push([name, false]);
      console.log(`FAIL ${name}\n     ${String(e?.stack || e).split('\n').slice(0, 14).join('\n     ')}`);
    }
  }
  await browser.close();
  server.close();
  const failed = results.filter(([, ok]) => !ok).length;
  console.log(`\n${results.length - failed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})();
