// End-to-end checks on a phone-sized screen, using the browser Playwright already has.
//   npm run e2e                 (from mental-strength/)
//   MS_SHOTS=/some/dir npm run e2e   also saves screenshots of each screen
const { chromium, devices } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { createServer } = require('./serve.cjs');

const ROOT = path.resolve(__dirname, '../..');
const readJson = (rel) => JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8'));
const assessment = readJson('content/en/assessment.json');
const safety = readJson('content/en/safety.json');
const frameworks = readJson('content/en/frameworks.json').frameworks;
const PHASES = [1, 2, 3, 4, 5, 6].map((n) => readJson(`content/en/phases/phase-${n}.json`));
const DAYS = PHASES.flatMap((p) => p.days);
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
  await page.getByRole('button', { name: 'Start Day 1' }).click();
  await hashIs(page, '#/today');
}

const app = (page) => page.locator('mental-strength-app');
const primary = (page) => page.locator('main a.btn-primary, main button.btn-primary').first();

/** Moves the app's clock forward with the testing tools in Settings, then comes back. */
async function moveClock(page, days = 1) {
  await page.getByRole('link', { name: 'Settings' }).click();
  await hashIs(page, '#/settings');
  const details = page.locator('details.test-tools');
  if (!(await details.evaluate((d) => d.open))) await details.locator('summary').click();
  for (let i = 0; i < days; i++) await page.getByRole('button', { name: 'Move to the next day' }).click();
  await page.getByRole('button', { name: 'Back', exact: true }).click();
}

/** Does day n from the Today screen: every step, at the given level and check-in answers. */
async function completeDay(page, n, { level = 'medium', reflect = '', didIt = 'yes', mood = 7, confidence = 6 } = {}) {
  await hashIs(page, '#/today');
  await primary(page).click();
  if ((n - 1) % 10 === 0) {
    await hashIs(page, `#/day/${n}/intro`);
    await page.getByRole('button', { name: `Start Day ${n}` }).click();
  }
  await hashIs(page, `#/day/${n}/learn`);
  await page.getByRole('button', { name: 'Done' }).click();
  await hashIs(page, `#/day/${n}/reflect`);
  if (reflect) await page.locator('#reflect-0').fill(reflect);
  await page.getByRole('button', { name: reflect ? 'Save' : 'Skip for now' }).click();
  await hashIs(page, `#/day/${n}/act`);
  await page.locator(`input[name="level"][value="${level}"]`).check();
  await page.getByRole('button', { name: 'I’ll do it' }).click();
  await hashIs(page, '#/today');
  await primary(page).click();
  await hashIs(page, `#/day/${n}/check-in`);
  await page.locator(`#did-${didIt}`).check();
  await page.locator(`#mood-${mood}`).check({ force: true });
  await page.locator(`#confidence-${confidence}`).check({ force: true });
  await page.getByRole('button', { name: 'Save check-in' }).click();
  await hashIs(page, `#/day/${n}/done`);
  await page.getByRole('button', { name: 'Done' }).click();
  await hashIs(page, '#/today');
}

/** Marks the first `count` days complete, one a day ending yesterday, then reloads. */
async function seedCompleted(page, count) {
  const days = DAYS.slice(0, count).map((d) => ({ id: d.id, day: d.day }));
  await page.evaluate(
    (days) =>
      new Promise((resolve, reject) => {
        const pad = (n) => String(n).padStart(2, '0');
        const local = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
        const r = indexedDB.open('mental-strength');
        r.onsuccess = () => {
          const db = r.result;
          const tx = db.transaction('dayProgress', 'readwrite');
          days.forEach((d, i) => {
            const date = new Date(Date.now() - (days.length - i) * 86400000);
            const iso = date.toISOString();
            tx.objectStore('dayProgress').put({
              dayId: d.id, day: d.day, unlockedOn: local(date), learnedAt: iso, reflectedAt: iso, committedAt: iso,
              level: 'medium', completedAt: iso, completedOn: local(date), updatedAt: iso,
            });
          });
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onerror = () => reject(tx.error);
        };
        r.onerror = () => reject(r.error);
      }),
    days,
  );
  await page.reload();
}

/**
 * Marks the first days complete, one a day ending yesterday, each with a check-in, then reloads.
 * `days` gives each day's level and check-in answers. `extra` adds records to other stores.
 */
async function seedDays(page, days, extra = {}) {
  const list = days.map((d, i) => ({ ...d, id: DAYS[i].id, day: DAYS[i].day }));
  await page.evaluate(
    ({ list, extra }) =>
      new Promise((resolve, reject) => {
        const pad = (n) => String(n).padStart(2, '0');
        const local = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
        const r = indexedDB.open('mental-strength');
        r.onsuccess = () => {
          const db = r.result;
          const tx = db.transaction(['dayProgress', 'checkIns', ...Object.keys(extra)], 'readwrite');
          list.forEach((d, i) => {
            const date = new Date(Date.now() - (list.length - i) * 86400000);
            const iso = date.toISOString();
            const ci = { id: `ci${i}`, date: local(date), day: d.day, dayId: d.id, didIt: d.didIt, mood: d.mood, confidence: d.confidence,
              feelings: [], createdAt: iso, updatedAt: iso };
            tx.objectStore('checkIns').put(ci);
            tx.objectStore('dayProgress').put({
              dayId: d.id, day: d.day, unlockedOn: local(date), learnedAt: iso, reflectedAt: iso, committedAt: iso,
              level: d.level, checkInId: ci.id, completedAt: iso, completedOn: local(date), updatedAt: iso,
            });
          });
          for (const [store, records] of Object.entries(extra)) for (const rec of records) tx.objectStore(store).put(rec);
          tx.oncomplete = () => {
            db.close();
            resolve();
          };
          tx.onerror = () => reject(tx.error);
        };
        r.onerror = () => reject(r.error);
      }),
    { list, extra },
  );
  await page.reload();
}

const focusedId = (page) => app(page).evaluate((el) => el.shadowRoot.activeElement?.id || '');

/** Waits until a record in the store passes the test (saves happen just after the screen updates). */
async function storedSoon(page, store, test, timeoutMs = 5000) {
  const until = Date.now() + timeoutMs;
  for (;;) {
    if ((await readStore(page, store)).some(test)) return;
    if (Date.now() > until) throw new Error(`Nothing in ${store} matched in time`);
    await page.waitForTimeout(50);
  }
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
    assert.equal((await h1(page).textContent()).trim(), DAYS[0].title);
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
    await page.getByRole('link', { name: 'Your scores' }).click();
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

  async 'day 1: learn, reflect, act, letter, check-in, then day 2 opens the next day'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'skip' });
    await page.evaluate(() => {
      window.__dayComplete = [];
      document.addEventListener('ms:day-complete', (e) => window.__dayComplete.push(e.detail));
    });
    await page.getByRole('link', { name: 'Start', exact: true }).click();
    await hashIs(page, '#/day/1/intro');
    assert.equal((await h1(page).textContent()).trim(), PHASES[0].title);
    await shot(page, '30-phase-intro');
    await page.getByRole('button', { name: 'Start Day 1' }).click();
    await hashIs(page, '#/day/1/learn');
    assert.equal((await h1(page).textContent()).trim(), DAYS[0].title);
    await page.getByRole('heading', { name: 'The research' }).waitFor();
    await page.locator('.research .tag').first().waitFor();
    await shot(page, '31-learn');
    await page.getByRole('button', { name: 'Done' }).click();
    await hashIs(page, '#/day/1/reflect');
    await page.locator('#reflect-0').fill('Criticism stays with me for days.');
    await shot(page, '32-reflect');
    await page.getByRole('button', { name: 'Save' }).click();
    await hashIs(page, '#/day/1/act');
    await page.locator('input[name="level"][value="hard"]').check();
    await shot(page, '33-act');
    await page.getByRole('link', { name: 'Write your letter' }).click();
    await hashIs(page, '#/day/1/letter');
    await page.getByRole('button', { name: 'Seal the letter' }).click();
    await page.getByText('Write a few words first.').waitFor();
    await page.locator('#letter').fill('Dear Day 60 me,\nI hope criticism stings less now.');
    await page.getByRole('button', { name: 'Seal the letter' }).click();
    await hashIs(page, '#/day/1/act');
    await page.getByRole('link', { name: 'Your letter is sealed' }).waitFor();
    // The level chosen before writing the letter is still selected.
    assert.equal(await page.locator('input[name="level"][value="hard"]').isChecked(), true);
    await page.getByRole('button', { name: 'I’ll do it' }).click();
    await hashIs(page, '#/today');
    assert.equal(await page.locator('.step.done').count(), 3);
    await shot(page, '34-today-after-act');
    await primary(page).click();
    await hashIs(page, '#/day/1/check-in');
    // Missing answers are pointed out, and nothing is saved.
    await page.getByRole('button', { name: 'Save check-in' }).click();
    await page.getByText('Choose whether you did it, your mood and your confidence.').waitFor();
    assert.equal(await focusedId(page), 'did-yes');
    await page.locator('#did-partly').check();
    await page.locator('#mood-6').check({ force: true });
    await page.locator('#confidence-7').check({ force: true });
    await page.getByRole('checkbox', { name: 'hopeful' }).check({ force: true });
    await page.getByText('More words').click();
    await page.getByRole('checkbox', { name: 'determined' }).check({ force: true });
    await page.locator('#what-happened').fill('Wrote it on the bus.');
    await shot(page, '35-check-in');
    await page.getByRole('button', { name: 'Save check-in' }).click();
    await hashIs(page, '#/day/1/done');
    assert.equal((await h1(page).textContent()).trim(), 'Day 1 done');
    await page.getByText('Partly still counts.', { exact: false }).waitFor();
    await page.getByText(`Day 2: ${DAYS[1].title}`).waitFor();
    await shot(page, '36-day-done');
    await page.getByRole('button', { name: 'Done' }).click();
    await hashIs(page, '#/today');
    assert.equal((await h1(page).textContent()).trim(), 'Today’s done');
    await page.getByText(`Day 2, “${DAYS[1].title}”, opens tomorrow.`).waitFor();
    // What was saved: progress, check-in, reflection and the sealed letter. The event carries no text.
    const [progress] = await readStore(page, 'dayProgress');
    assert.equal(progress.level, 'hard');
    assert.ok(progress.completedOn && progress.learnedAt && progress.reflectedAt && progress.committedAt);
    const [checkIn] = await readStore(page, 'checkIns');
    assert.deepEqual(
      { didIt: checkIn.didIt, mood: checkIn.mood, confidence: checkIn.confidence, feelings: checkIn.feelings },
      { didIt: 'partly', mood: 6, confidence: 7, feelings: ['hopeful', 'determined'] },
    );
    const journal = await readStore(page, 'journal');
    assert.deepEqual(journal.map((e) => e.kind).sort(), ['letter', 'reflection']);
    assert.deepEqual(await page.evaluate(() => window.__dayComplete), [{ day: 1, dayId: DAYS[0].id }]);
    // Day 2 isn't open yet: its pages lead to the Library copy instead.
    await page.goto(`${base}${APP}#/day/2/learn`);
    await hashIs(page, '#/library/day/2');
    await page.getByText('Coming up on Day 2 of your journey. You can read it now.').waitFor();
    // The journal lists the reflection and the sealed letter.
    await page.getByRole('link', { name: 'Journal' }).click();
    await hashIs(page, '#/journal');
    await page.getByText('Sealed until Day 60').waitFor();
    await page.getByText('Criticism stays with me for days.').waitFor();
    await shot(page, '37-journal');
    // Tomorrow, Day 2 is open.
    await page.getByRole('link', { name: 'Today' }).click();
    await moveClock(page, 1);
    await hashIs(page, '#/today');
    assert.equal((await h1(page).textContent()).trim(), DAYS[1].title);
    await page.getByText('1', { exact: true }).first().waitFor();
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'missed days: freezes cover two, then the streak restarts, with a welcome back'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'skip' });
    await completeDay(page, 1);
    await moveClock(page, 1);
    await completeDay(page, 2);
    await moveClock(page, 4);
    await hashIs(page, '#/welcome-back');
    assert.equal((await h1(page).textContent()).trim(), 'Welcome back');
    await page.getByText('You’ve been away for 3 days. That’s fine.').waitFor();
    await page.getByText('Freezes covered 2 days, then your streak started again from zero.').waitFor();
    await page.getByText('You have no freezes left. You earn one for every 7 days you complete.').waitFor();
    await shot(page, '40-welcome-back');
    await page.getByRole('button', { name: 'Continue Day 3' }).click();
    await hashIs(page, '#/today');
    assert.equal((await h1(page).textContent()).trim(), DAYS[2].title);
    // Told once: a reload stays on Today.
    await page.reload();
    await hashIs(page, '#/today');
    // The journey map shows two done days and today.
    await page.getByRole('link', { name: 'Journey map' }).click();
    await hashIs(page, '#/journey');
    assert.equal(await page.locator('.daylist li.done').count(), 2);
    assert.equal(await page.locator('.daylist li.current').count(), 1);
    await shot(page, '41-journey');
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'worrying words or a very low mood show support, without storing the words'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'skip' });
    await page.getByRole('link', { name: 'Start', exact: true }).click();
    await page.getByRole('button', { name: 'Start Day 1' }).click();
    await page.getByRole('button', { name: 'Done' }).click();
    await hashIs(page, '#/day/1/reflect');
    await page.locator('#reflect-0').fill('Some days I want to die.');
    await page.getByRole('button', { name: 'Save' }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('heading', { name: safety.messages.crisisTitle }).waitFor();
    assert.equal(await focusedId(page), 'crisis-title');
    await dialog.locator('a[href="tel:112"]').waitFor();
    await dialog.locator('a[href="tel:14416"]').waitFor();
    await shot(page, '50-support-message');
    let events = await readStore(page, 'safety');
    assert.equal(events.length, 1);
    assert.deepEqual(Object.keys(events[0]).sort(), ['at', 'id', 'level', 'source']);
    assert.deepEqual([events[0].level, events[0].source], ['crisis', 'journal']);
    // The reflection was still saved.
    assert.equal((await readStore(page, 'journal'))[0].body, 'Some days I want to die.');
    await dialog.getByRole('button', { name: 'I’m safe for now. Continue' }).click();
    await page.getByRole('dialog').waitFor({ state: 'detached' });
    await hashIs(page, '#/day/1/act');
    events = await readStore(page, 'safety');
    assert.equal(events[0].response, 'continued');
    // A mood of 2 at check-in gets the gentler message.
    await page.getByRole('button', { name: 'I’ll do it' }).click();
    await primary(page).click();
    await hashIs(page, '#/day/1/check-in');
    await page.locator('#did-no').check();
    await page.locator('#mood-2').check({ force: true });
    await page.locator('#confidence-3').check({ force: true });
    await page.getByRole('button', { name: 'Save check-in' }).click();
    await page.getByRole('dialog').getByRole('heading', { name: safety.messages.distressTitle }).waitFor();
    await page.getByText(safety.messages.lowMoodBody).waitFor();
    await page.getByRole('button', { name: 'I’m safe for now. Continue' }).click();
    await hashIs(page, '#/day/1/done');
    events = await readStore(page, 'safety');
    assert.deepEqual(events.map((e) => e.source).sort(), ['journal', 'mood']);
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'day 30: the check again, compared with the start'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'skip' });
    await seedCompleted(page, 29);
    await hashIs(page, '#/today');
    assert.equal((await h1(page).textContent()).trim(), DAYS[29].title);
    await primary(page).click();
    await hashIs(page, '#/day/30/learn');
    await page.getByRole('button', { name: 'Done' }).click();
    await page.getByRole('button', { name: 'Skip for now' }).click();
    await hashIs(page, '#/day/30/act');
    await page.getByRole('link', { name: 'Take the check again' }).click();
    await hashIs(page, '#/retest');
    await shot(page, '60-retest');
    await page.getByRole('button', { name: 'Start the check' }).click();
    for (let n = 1; n <= 20; n++) {
      await hashIs(page, `#/retest/check/${n}`);
      await page.getByRole('button', { name: label(4), exact: true }).click();
    }
    await hashIs(page, '#/retest/wellbeing');
    await page.getByRole('button', { name: 'Skip' }).click();
    await hashIs(page, '#/retest/results');
    assert.equal((await h1(page).textContent()).trim(), 'What’s changed');
    assert.equal(await page.locator('.compare > li').count(), 5);
    const overall = await page.locator('.compare > li').first().locator('.row').innerText();
    assert.match(overall, new RegExp(`^Overall\\s+${EXPECTED.overall}\\b`));
    await page.getByText('Small shifts of a few points can be noise', { exact: false }).waitFor();
    await shot(page, '61-retest-results');
    const records = await readStore(page, 'assessments');
    assert.deepEqual(records.map((r) => r.kind).sort(), ['baseline', 'day30']);
    await page.getByRole('button', { name: 'Done' }).click();
    await hashIs(page, '#/day/30/act');
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'library: search, filters, research entries and words for feelings'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'skip' });
    await page.getByRole('link', { name: 'Library' }).click();
    await hashIs(page, '#/library');
    await page.getByText('60 lessons').waitFor();
    await page.getByRole('searchbox', { name: 'Search lessons' }).fill('criticism');
    const count = Number((await page.locator('main [role="status"]').innerText()).match(/\d+/)[0]);
    assert.ok(count > 0 && count < 60, `search found ${count}`);
    await page.getByRole('searchbox', { name: 'Search lessons' }).fill('');
    await page.getByLabel('Phase').selectOption('3');
    await page.getByText('10 lessons').waitFor();
    await shot(page, '70-library');
    await page.locator('.result-list a').first().click();
    await hashIs(page, '#/library/day/21');
    await page.getByText('Coming up on Day 21', { exact: false }).waitFor();
    await page.getByRole('heading', { name: /^The challenge:/ }).waitFor();
    await page.getByRole('button', { name: 'Back' }).click();
    await hashIs(page, '#/library');
    await page.getByRole('link', { name: 'Research' }).click();
    await hashIs(page, '#/library/research');
    await page.getByLabel('Evidence').selectOption('strong');
    const strong = frameworks.filter((f) => f.evidence === 'strong');
    await page.getByText(`${strong.length} entries`).waitFor();
    await shot(page, '71-research');
    await page.getByRole('link', { name: new RegExp(strong[0].name.replace(/[()]/g, '.')) }).click();
    await hashIs(page, `#/library/research/${strong[0].id}`);
    await page.getByRole('heading', { name: 'References' }).waitFor();
    await shot(page, '72-research-entry');
    await page.goto(`${base}${APP}#/library/feelings`);
    await page.getByRole('heading', { name: 'Words for feelings' }).waitFor();
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'journal: write, edit and delete an entry'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'skip' });
    await page.getByRole('link', { name: 'Journal' }).click();
    await hashIs(page, '#/journal');
    await page.getByText('Nothing here yet.', { exact: false }).waitFor();
    await page.getByRole('link', { name: 'New entry' }).click();
    await hashIs(page, '#/journal/new');
    await page.getByRole('button', { name: 'Save' }).click();
    await page.getByText('Write something first.').waitFor();
    await page.getByLabel('Your entry').fill('A rough meeting.\nI said what I thought anyway.');
    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForURL((u) => /^#\/journal\/jr/.test(u.hash));
    assert.equal((await h1(page).textContent()).trim(), 'A rough meeting.');
    await page.getByRole('link', { name: 'Edit' }).click();
    await page.getByLabel('Your entry').fill('A hard meeting.\nI said what I thought anyway.');
    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForURL((u) => /^#\/journal\/jr[^/]*$/.test(u.hash));
    assert.equal((await h1(page).textContent()).trim(), 'A hard meeting.');
    await page.getByRole('button', { name: 'Delete' }).click();
    await page.getByRole('button', { name: 'Delete entry' }).click();
    await hashIs(page, '#/journal');
    assert.deepEqual(await readStore(page, 'journal'), []);
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'SOS: breathing, grounding and unhooking, storing only which tool was used'(browser) {
    const { context, page, errors } = await newPage(browser);
    await page.clock.install();
    // SOS works before setup is finished.
    await page.goto(`${base}${APP}#/sos`);
    await hashIs(page, '#/sos');
    assert.equal((await h1(page).textContent()).trim(), 'SOS');
    await onboard(page, { wellbeing: 'skip' });
    await page.getByRole('link', { name: 'SOS: calming tools and help' }).click();
    await hashIs(page, '#/sos');
    await shot(page, '80-sos');
    await page.getByRole('link', { name: /^Breathe/ }).click();
    await hashIs(page, '#/sos/breathe');
    await page.getByRole('radio', { name: /^Box breathing/ }).check();
    await shot(page, '81-breathe-setup');
    await page.getByText('Rate how you feel first (optional)').click();
    await page.locator('#before-6').check({ force: true });
    await page.getByRole('button', { name: 'Start' }).click();
    await page.locator('.breath-cue', { hasText: 'Breathe in' }).waitFor();
    await page.getByText('Breath 1 of 4', { exact: false }).waitFor();
    // The circle is drawn small, then grows as you breathe in.
    const scale = () => app(page).evaluate((el) => getComputedStyle(el.shadowRoot.querySelector('.breath-circle')).getPropertyValue('--s').trim());
    await page.waitForFunction(
      () => getComputedStyle(document.querySelector('mental-strength-app').shadowRoot.querySelector('.breath-circle')).getPropertyValue('--s').trim() === '1',
    );
    assert.equal(await scale(), '1');
    await shot(page, '82-breathe-running');
    await page.clock.fastForward('01:10');
    await page.getByRole('heading', { name: 'Done' }).waitFor();
    await page.locator('#after-3').check({ force: true });
    await page.getByRole('button', { name: 'Finish' }).click();
    await hashIs(page, '#/sos');
    let sessions = await readStore(page, 'sos');
    assert.deepEqual(
      sessions.map((x) => [x.tool, x.seconds, x.before, x.after]),
      [['breathe', 64, 6, 3]],
    );
    assert.equal((await readStore(page, 'meta')).find((m) => m.key === 'sosPrefs').prefs.pattern, 'box');
    // Grounding: five steps, then done.
    await page.getByRole('link', { name: /^Ground yourself/ }).click();
    await hashIs(page, '#/sos/ground');
    await page.getByRole('heading', { name: '5 things you can see' }).waitFor();
    for (let i = 0; i < 5; i++) await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('heading', { name: 'Done' }).waitFor();
    await page.getByRole('button', { name: 'Finish' }).click();
    await hashIs(page, '#/sos');
    // Unhooking: the thought is framed, then forgotten.
    await page.getByRole('link', { name: /^Unhook from a thought/ }).click();
    await hashIs(page, '#/sos/unhook');
    await page.getByLabel('The thought').fill('I’m not good enough');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByText('I’m having the thought that I’m not good enough.').waitFor();
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByText('I notice I’m having the thought that I’m not good enough.').waitFor();
    await shot(page, '83-unhook');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByLabel('Your next step (optional)').fill('Reply to the email after a walk');
    await page.getByRole('button', { name: 'Done' }).click();
    await page.getByText('Reply to the email after a walk').waitFor();
    sessions = await readStore(page, 'sos');
    assert.deepEqual(sessions.map((x) => x.tool).sort(), ['breathe', 'ground', 'unhook']);
    assert.ok(!JSON.stringify(sessions).includes('good enough'), 'the thought is not stored');
    // Worrying words show support, and breathing is one tap away.
    await page.getByRole('button', { name: 'Finish' }).click();
    await hashIs(page, '#/sos');
    await page.getByRole('link', { name: /^Unhook from a thought/ }).click();
    await page.getByLabel('The thought').fill('I want to die');
    for (let i = 0; i < 3; i++) await page.getByRole('button', { name: 'Next' }).click();
    await page.getByRole('button', { name: 'Done' }).click();
    const dialog = page.getByRole('dialog');
    await dialog.getByRole('heading', { name: safety.messages.crisisTitle }).waitFor();
    await dialog.getByRole('link', { name: 'Try a breathing exercise' }).click();
    await hashIs(page, '#/sos/breathe');
    const [event] = await readStore(page, 'safety');
    assert.deepEqual([event.source, event.level, event.response], ['sos', 'crisis', 'opened-sos']);
    assert.ok(!JSON.stringify(await readStore(page, 'sos')).includes('die'));
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'tools: Criticism Decoder and Thought Record, step by step, with drafts'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'skip' });
    await page.getByRole('link', { name: 'Tools', exact: true }).click();
    await hashIs(page, '#/tools');
    await shot(page, '84-tools');
    await page.getByRole('link', { name: /^Criticism Decoder/ }).click();
    await hashIs(page, '#/tools/decoder');
    await page.getByRole('link', { name: 'Decode a comment' }).click();
    await hashIs(page, '#/tools/decoder/step/1');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByText('Write down what was said first.').waitFor();
    assert.equal(await focusedId(page), 'dc-feedback');
    await page.locator('#dc-feedback').fill('Your report was sloppy.');
    await page.locator('#dc-from').fill('my manager');
    await page.getByRole('button', { name: 'Next' }).click();
    await page.getByText('Choose a number from 0 to 10.').waitFor();
    await page.locator('#stingBefore-7').check({ force: true });
    await shot(page, '85-decoder-step');
    await page.getByRole('button', { name: 'Next' }).click();
    await hashIs(page, '#/tools/decoder/step/2');
    await page.locator('#dc-true').fill('Two tables had the wrong totals.');
    await page.getByRole('button', { name: 'Next' }).click();
    await hashIs(page, '#/tools/decoder/step/3');
    // A reload keeps the draft and the step.
    await page.reload();
    await hashIs(page, '#/tools/decoder/step/3');
    await page.getByRole('button', { name: 'Back', exact: true }).click();
    await hashIs(page, '#/tools/decoder/step/2');
    assert.equal(await page.locator('#dc-true').inputValue(), 'Two tables had the wrong totals.');
    // Later steps can't be skipped to.
    await page.goto(`${base}${APP}#/tools/decoder/step/6`);
    await hashIs(page, '#/tools/decoder/step/3');
    await page.locator('#dc-useful').fill('Check totals before sending.');
    for (const n of [3, 4]) {
      await page.getByRole('button', { name: 'Next' }).click();
      await hashIs(page, `#/tools/decoder/step/${n + 1}`);
    }
    await page.locator('#dc-action').fill('Add a checklist step.');
    await page.getByRole('button', { name: 'Next' }).click();
    await hashIs(page, '#/tools/decoder/step/6');
    await page.getByText('Before, it stung 7 out of 10.').waitFor();
    await page.locator('#stingAfter-3').check({ force: true });
    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForURL((u) => /^#\/tools\/decoder\/dc[^/]*$/.test(u.hash));
    assert.equal((await h1(page).textContent()).trim(), 'Decoded comment');
    await page.getByText('Sting 7 → 3 out of 10').waitFor();
    await shot(page, '86-decode');
    const [decode] = await readStore(page, 'decodes');
    assert.deepEqual(
      [decode.feedback, decode.from, decode.stingBefore, decode.stingAfter, decode.truePart, decode.action],
      ['Your report was sloppy.', 'my manager', 7, 3, 'Two tables had the wrong totals.', 'Add a checklist step.'],
    );
    assert.ok(!(await readStore(page, 'meta')).some((m) => m.key === 'draft-decoder'), 'draft cleared');
    // Thought Record.
    await page.getByRole('link', { name: 'Tools', exact: true }).click();
    await page.getByRole('link', { name: /^Thought Record/ }).click();
    await hashIs(page, '#/tools/thought-record');
    await page.getByRole('link', { name: 'Start a Thought Record' }).click();
    await hashIs(page, '#/tools/thought-record/step/1');
    await page.locator('#tr-situation').fill('My friend didn’t reply all day.');
    await page.getByRole('button', { name: 'Next' }).click();
    await hashIs(page, '#/tools/thought-record/step/2');
    await page.locator('#tr-feeling-0').fill('anxious');
    await page.locator('#tr-before-0').selectOption('80');
    await page.getByRole('button', { name: 'Next' }).click();
    await hashIs(page, '#/tools/thought-record/step/3');
    await page.locator('#tr-thought').fill('They’re annoyed with me.');
    await page.locator('#tr-belief').selectOption('90');
    await page.getByRole('button', { name: 'Next' }).click();
    await hashIs(page, '#/tools/thought-record/step/4');
    await page.getByRole('checkbox', { name: /^Mind-reading/ }).check();
    await shot(page, '87-thought-traps');
    await page.getByRole('button', { name: 'Next' }).click();
    await hashIs(page, '#/tools/thought-record/step/5');
    await page.locator('#tr-against').fill('They’re often busy on Mondays.');
    await page.getByRole('button', { name: 'Next' }).click();
    await hashIs(page, '#/tools/thought-record/step/6');
    await page.locator('#tr-balanced').fill('They’re probably busy. I can ask tomorrow.');
    await page.getByRole('button', { name: 'Next' }).click();
    await hashIs(page, '#/tools/thought-record/step/7');
    await page.getByLabel('anxious now (before: 80%)').selectOption('40');
    await page.locator('#tr-belief-after').selectOption('50');
    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForURL((u) => /^#\/tools\/thought-record\/tr[^/]*$/.test(u.hash));
    await page.getByText('anxious: 80% → 40%').waitFor();
    await page.getByText('Belief in the thought: 90% → 50%').waitFor();
    await page.getByText('Mind-reading', { exact: true }).waitFor();
    await shot(page, '88-thought-record');
    const [record] = await readStore(page, 'thoughtRecords');
    assert.deepEqual(record.trapIds, ['mind-reading']);
    assert.deepEqual(record.feelings, [{ word: 'anxious', before: 80, after: 40 }]);
    // Deleting asks first.
    await page.getByRole('button', { name: 'Delete' }).click();
    await page.getByRole('heading', { name: 'Delete this?' }).waitFor();
    await page.getByRole('button', { name: 'Delete' }).last().click();
    await hashIs(page, '#/tools/thought-record');
    assert.deepEqual(await readStore(page, 'thoughtRecords'), []);
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'tools: Rejection Challenge and the discomfort ladder'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'skip' });
    await page.goto(`${base}${APP}#/tools/rejections`);
    await hashIs(page, '#/tools/rejections');
    await page.getByRole('link', { name: 'Log an ask' }).click();
    await hashIs(page, '#/tools/rejections/new');
    await page.getByRole('button', { name: 'Save' }).click();
    await page.getByText('Write down the ask first.').waitFor();
    assert.equal(await focusedId(page), 'ask-text');
    await page.locator('#ask-text').fill('Ask for a discount on the jacket.');
    await page.locator('#boldness-2').check({ force: true });
    await page.locator('#fearBefore-6').check({ force: true });
    await page.locator('#outcome-pending').check({ force: true });
    await shot(page, '89-ask-form');
    await page.getByRole('button', { name: 'Save' }).click();
    await hashIs(page, '#/tools/rejections');
    await page.getByText('1 ask is waiting to be updated.').waitFor();
    await page.getByRole('link', { name: /Ask for a discount/ }).click();
    await page.getByRole('link', { name: 'Say how it went' }).click();
    await page.locator('#outcome-no').check({ force: true });
    await page.locator('#feltAfter-3').check({ force: true });
    await page.locator('#ask-learned').fill('The shop assistant was kind about it.');
    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForURL((u) => /^#\/tools\/rejections\/ak_[^/]*$/.test(u.hash));
    await page.getByText('No · A small stretch').waitFor();
    await page.getByRole('button', { name: 'Back', exact: true }).click();
    await hashIs(page, '#/tools/rejections');
    await page.getByText('On the 1 ask you’ve rated, you were 6 out of 10 nervous before, and it felt 3 out of 10 uncomfortable afterwards.').waitFor();
    await shot(page, '90-rejections');
    // An idea fills in the form.
    await page.getByRole('button', { name: /^3\s?: Brave$/ }).click();
    await page.getByRole('link', { name: /^Use this\s?: Ask a stranger to take a photo of you\.$/ }).click();
    assert.equal(await page.locator('#ask-text').inputValue(), 'Ask a stranger to take a photo of you.');
    assert.equal(await page.locator('#boldness-3').isChecked(), true);
    const [ask] = await readStore(page, 'asks');
    assert.deepEqual([ask.outcome, ask.fearBefore, ask.feltAfter, ask.boldness], ['no', 6, 3, 2]);
    // The ladder: rungs sorted by expected discomfort, a climb compares fear with what happened.
    await page.goto(`${base}${APP}#/tools/ladder`);
    await hashIs(page, '#/tools/ladder');
    for (const [text, expected] of [['Ask a question in a meeting', 6], ['Say hello to a neighbour', 2]]) {
      await page.getByRole('link', { name: 'Add a rung' }).click();
      await hashIs(page, '#/tools/ladder/new');
      await page.locator('#rung-text').fill(text);
      await page.locator(`#expected-${expected}`).check({ force: true });
      await page.getByRole('button', { name: 'Save' }).click();
      await hashIs(page, '#/tools/ladder');
    }
    assert.deepEqual(await page.locator('.rungs .title').allTextContents(), ['Say hello to a neighbour', 'Ask a question in a meeting']);
    await page.getByText('There’s a big jump between some rungs.', { exact: false }).waitFor();
    await page.getByRole('link', { name: 'Climb your next rung' }).click();
    await page.waitForURL((u) => /^#\/tools\/ladder\/rg[^/]*\/climb$/.test(u.hash));
    assert.equal((await h1(page).textContent()).trim(), 'Say hello to a neighbour');
    await page.getByRole('button', { name: 'Save, then go and do it' }).click();
    await page.getByText('Write what you fear will happen.').waitFor();
    await page.locator('#climb-fear').fill('They’ll ignore me and I’ll feel stupid.');
    await page.getByRole('button', { name: 'Save, then go and do it' }).click();
    await page.getByLabel('What actually happened?').fill('They smiled and said hi back.');
    await page.locator('#actual-1').check({ force: true });
    await page.getByRole('button', { name: 'Save' }).click();
    await page.getByRole('heading', { name: 'Climb saved' }).waitFor();
    await page.getByText('It was less uncomfortable than you expected.', { exact: false }).waitFor();
    await shot(page, '91-climb-saved');
    await page.getByRole('button', { name: 'Done' }).click();
    await hashIs(page, '#/tools/ladder');
    await page.getByRole('heading', { name: 'What you feared, and what happened' }).waitFor();
    await page.locator('.compare-pair', { hasText: 'They smiled and said hi back.' }).waitFor();
    await shot(page, '92-ladder');
    const [ladder] = (await readStore(page, 'plans')).filter((p) => p.kind === 'ladder');
    const climbed = ladder.data.rungs.find((r) => r.text === 'Say hello to a neighbour');
    assert.equal(climbed.climbs.length, 1);
    assert.equal(climbed.climbs[0].actual, 1);
    assert.equal(climbed.pending, undefined);
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'plan cards: made from a day, and from the Tools tab'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'skip' });
    await seedCompleted(page, 4);
    await page.goto(`${base}${APP}#/day/5/act`);
    await hashIs(page, '#/day/5/act');
    await page.getByRole('link', { name: 'Fill in: If-then plan' }).click();
    await hashIs(page, '#/tools/plans/new/if-then/5');
    await page.getByRole('button', { name: 'Save' }).click();
    await page.getByText('Fill in at least one part of the card first.').waitFor();
    await page.getByLabel('What’s it for?').fill('Speaking up in meetings');
    await page.locator('#pf-plans-0-a').fill('my manager asks for questions');
    await page.locator('#pf-plans-0-b').fill('ask the first one');
    await shot(page, '93-plan-form');
    await page.getByRole('button', { name: 'Save' }).click();
    await hashIs(page, '#/day/5/act');
    await page.getByRole('link', { name: 'Update: If-then plan' }).click();
    await page.waitForURL((u) => /^#\/tools\/plans\/pl[^/]*\/edit$/.test(u.hash));
    assert.equal(await page.locator('#pf-plans-0-b').inputValue(), 'ask the first one');
    let plans = await readStore(page, 'plans');
    assert.deepEqual(plans.map((p) => [p.kind, p.day, p.data.title]), [['if-then', 5, 'Speaking up in meetings']]);
    // Values, from the Tools tab: up to 3.
    await page.goto(`${base}${APP}#/tools/plans`);
    await page.getByRole('link', { name: 'New card' }).click();
    await hashIs(page, '#/tools/plans/new');
    await page.getByRole('link', { name: /^Your values/ }).click();
    await hashIs(page, '#/tools/plans/new/values');
    // Each chip's name is the value, then (for screen readers) what it means.
    for (const v of ['Achievement', 'Calm', 'Caring']) await page.getByRole('button', { name: new RegExp(`^${v}\\s?:`) }).click();
    assert.equal(await page.getByRole('button', { name: /^Community\s?:/ }).isDisabled(), true);
    await page.getByLabel('Why it matters to you').first().fill('I like to finish what I start.');
    await shot(page, '94-values');
    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForURL((u) => /^#\/tools\/plans\/pl[^/]*$/.test(u.hash));
    await page.getByText('I like to finish what I start.', { exact: false }).waitFor();
    await shot(page, '95-plan-card');
    // A single card can't be made twice: "new" opens the one you have.
    await page.goto(`${base}${APP}#/tools/plans/new/values`);
    await page.waitForURL((u) => /^#\/tools\/plans\/pl[^/]*\/edit$/.test(u.hash));
    plans = await readStore(page, 'plans');
    assert.deepEqual(plans.map((p) => p.kind).sort(), ['if-then', 'values']);
    // A promise card: tick the days you kept it, right on the card.
    await page.goto(`${base}${APP}#/tools/plans/new/promise`);
    await page.getByLabel('Your promise').fill('A short walk after lunch');
    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForURL((u) => /^#\/tools\/plans\/pl[^/]*$/.test(u.hash));
    const boxes = page.locator('.tracker input[type="checkbox"]');
    assert.equal(await boxes.count(), 7);
    await boxes.nth(0).check({ force: true });
    await boxes.nth(2).check({ force: true });
    await boxes.nth(2).uncheck({ force: true });
    let kept = [];
    for (let i = 0; i < 40 && kept.length !== 1; i++) {
      await page.waitForTimeout(50);
      kept = (await readStore(page, 'plans')).find((p) => p.kind === 'promise').data.days || [];
    }
    assert.equal(kept.length, 1);
    assert.equal(await boxes.nth(0).isChecked(), true);
    assert.equal(await boxes.nth(2).isChecked(), false);
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'journal: prompts, and unsaved writing comes back after a reload'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'skip' });
    await page.getByRole('link', { name: 'Journal' }).click();
    await page.getByRole('link', { name: 'New entry' }).click();
    await hashIs(page, '#/journal/new');
    const prompt = 'What went well today, and what was your part in it?';
    await page.getByRole('button', { name: prompt }).click();
    await page.locator('p.lead', { hasText: prompt }).waitFor();
    await page.getByLabel('Your entry').fill('I spoke up first in the meeting.');
    await page.getByText('Draft saved on this device.').waitFor();
    await page.reload();
    await hashIs(page, '#/journal/new');
    assert.equal(await page.getByLabel('Your entry').inputValue(), 'I spoke up first in the meeting.');
    await page.getByText('Your unsaved draft from', { exact: false }).waitFor();
    await page.locator('p.lead', { hasText: prompt }).waitFor();
    await shot(page, '96-journal-draft');
    await page.getByRole('button', { name: 'Save' }).click();
    await page.waitForURL((u) => /^#\/journal\/jr/.test(u.hash));
    const [entry] = await readStore(page, 'journal');
    assert.deepEqual([entry.prompt, entry.kind], [prompt, 'free']);
    assert.ok(!(await readStore(page, 'meta')).some((m) => m.key === 'journalDrafts'), 'draft cleared');
    // Expressive writing shows its note.
    await page.goto(`${base}${APP}#/journal/new`);
    await page.getByRole('button', { name: /^Write about your deepest thoughts/ }).click();
    await page.getByText('Set a timer for 15 to 20 minutes', { exact: false }).waitFor();
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'testing tools: fill in days to try later parts of the journey'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'skip' });
    await page.getByRole('link', { name: 'Settings' }).click();
    await page.locator('details.test-tools summary').click();
    await page.getByLabel('Fill in days up to Day…').fill('31');
    await page.getByRole('button', { name: 'Fill in days' }).click();
    await page.getByText('Done. Day 31 is open.').waitFor();
    await page.goto(`${base}${APP}#/today`);
    await hashIs(page, '#/today');
    assert.equal((await h1(page).textContent()).trim(), DAYS[30].title);
    // A month ahead in one tap (for the monthly check after Day 60). Skipped days count as missed.
    await page.goto(`${base}${APP}#/settings`);
    const tools = page.locator('details.test-tools');
    if (!(await tools.evaluate((d) => d.open))) await tools.locator('summary').click();
    const ahead = async () => Number((await page.getByText(/The app is \d+ days? ahead/).textContent()).match(/\d+/)[0]);
    const before = await ahead();
    await page.getByRole('button', { name: 'Move 30 days ahead' }).click();
    await page.getByText(`The app is ${before + 30} days ahead`, { exact: false }).waitFor();
    await page.getByRole('button', { name: 'Back to the real date' }).click();
    await page.getByText('The app is using the real date.').waitFor();
    const progress = await readStore(page, 'dayProgress');
    assert.equal(progress.filter((p) => p.completedOn).length, 30);
    assert.equal((await readStore(page, 'checkIns')).length, 30);
    // Review days open their look-back as well as their tool.
    await page.goto(`${base}${APP}#/day/10/act`);
    await page.getByRole('link', { name: 'Look back at this phase' }).waitFor();
    await page.getByRole('link', { name: 'Fill in: Your pattern profile' }).waitFor();
    await page.goto(`${base}${APP}#/day/13/act`);
    await page.getByRole('link', { name: 'Try the breathing exercise' }).click();
    await hashIs(page, '#/sos/breathe');
    await page.goto(`${base}${APP}#/day/22/act`);
    await page.getByRole('link', { name: 'Open the Criticism Decoder' }).click();
    await hashIs(page, '#/tools/decoder/step/1');
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'progress: journey, mood and confidence charts, table, challenges and areas'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'skip' });
    const days = [
      { level: 'easy', didIt: 'yes', mood: 4, confidence: 5 },
      { level: 'medium', didIt: 'partly', mood: 6, confidence: 5 },
      { level: 'hard', didIt: 'yes', mood: 8, confidence: 8 },
    ];
    await seedDays(page, days);
    await hashIs(page, '#/today');
    const tabs = page.locator('nav.tabbar a');
    await tabs.first().waitFor();
    assert.deepEqual(await tabs.allInnerTexts(), ['Today', 'Journal', 'Tools', 'Progress', 'Library']);
    await page.getByRole('link', { name: 'Progress', exact: true }).click();
    await hashIs(page, '#/progress');
    assert.equal((await h1(page).textContent()).trim(), 'Progress');
    assert.equal(await page.locator('nav.tabbar a[aria-current="page"]').innerText(), 'Progress');
    await page.getByText('of 60 days done').waitFor();
    assert.equal(await page.locator('.hero-value').innerText(), '3');
    await page.getByText('You’ll take it again on Day 30.', { exact: false }).waitFor();

    // Mood 4, 6, 8 and confidence 5, 5, 8: both 7-day averages end at 6.
    const readouts = page.locator('.trend-readout');
    const read = async () => (await readouts.allInnerTexts()).map((x) => x.replace(/\s+/g, ' ').trim());
    assert.deepEqual(await read(), ['7-day average 6', '7-day average 6']);
    // Only a few weeks of check-ins, so no range buttons yet.
    assert.equal(await page.getByRole('button', { name: 'Everything' }).count(), 0);
    // The keyboard moves through the days, and both charts follow.
    const moodSlider = page.getByRole('slider', { name: 'Mood by day, from 1 to 10' });
    await moodSlider.focus();
    await page.keyboard.press('ArrowLeft');
    let [m, k] = await read();
    assert.match(m, /: 6 · average 5$/);
    assert.match(k, /: 5 · average 5$/);
    assert.match(await moodSlider.getAttribute('aria-valuetext'), /: mood 6, 7-day average 5$/);
    await page.keyboard.press('End');
    [m] = await read();
    assert.match(m, /: no check-in$/, 'today has no check-in yet');
    await page.keyboard.press('Home');
    [m, k] = await read();
    assert.match(m, /: 4 · average 4$/);
    assert.match(k, /: 5 · average 5$/);
    await shot(page, '100-progress-chart');
    await page.keyboard.press('Escape');
    assert.deepEqual(await read(), ['7-day average 6', '7-day average 6']);
    // Pointing at a day works too.
    const plot = page.locator('.trend-plot').nth(1);
    await plot.scrollIntoViewIfNeeded();
    const box = await plot.boundingBox();
    await page.mouse.move(box.x + box.width - 12, box.y + box.height / 2);
    [, k] = await read();
    assert.match(k, /: no check-in$/);
    await page.mouse.move(box.x + box.width * 0.67, box.y + box.height / 2);
    [m, k] = await read();
    assert.match(m, /: 8 · average 6$/);
    assert.match(k, /: 8 · average 6$/);

    // The same numbers as a table, newest first.
    const toggle = page.getByRole('button', { name: 'Show as a table' });
    await toggle.click();
    assert.equal(await page.getByRole('button', { name: 'Hide the table' }).getAttribute('aria-expanded'), 'true');
    const rows = page.locator('#trend-table tbody tr');
    assert.equal(await rows.count(), 3);
    assert.deepEqual(await rows.first().locator('td').allInnerTexts(), ['8', '6', '8', '6']);
    assert.deepEqual(await rows.last().locator('td').allInnerTexts(), ['4', '4', '5', '5']);
    await page.getByRole('columnheader', { name: 'Confidence' }).waitFor();
    await page.getByRole('button', { name: 'Hide the table' }).click();
    assert.equal(await rows.count(), 0);

    // Challenges by level, with the partly-done one counted.
    const challenges = page.locator('section[aria-labelledby="progress-challenges"]');
    const stats = (await challenges.locator('.stat-row .stat').allInnerTexts()).map((x) => x.replace(/\s+/g, ' ').trim());
    assert.deepEqual(stats, ['1 Easy', '1 Medium', '1 Hard']);
    await challenges.getByText('3 challenges done so far.', { exact: false }).waitFor();
    await challenges.getByText('That includes 1 you partly did: honest attempts count.').waitFor();
    // Practice by area: days done out of the journey's days for each area.
    for (const [id, p] of Object.entries(assessment.pillars)) {
      const done = DAYS.slice(0, 3).filter((d) => d.pillars.includes(id)).length;
      const total = DAYS.filter((d) => d.pillars.includes(id)).length;
      const row = challenges.locator('.meter', { has: page.locator('.name', { hasText: p.name }) });
      assert.equal(await row.locator('.figure').innerText(), `${done} of ${total} days`);
    }
    await page.getByText('3 entries').waitFor();
    await shot(page, '101-progress');
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'courage log: filters, stars and notes, and the Day 54 link'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'skip' });
    const now = new Date().toISOString();
    const ask = { id: 'ak1', createdAt: now, updatedAt: now, date: now.slice(0, 10), ask: 'Ask my manager for a day off',
      area: 'work', boldness: 2, fearBefore: 6, outcome: 'no', feltAfter: 3 };
    await seedDays(page, [
      { level: 'easy', didIt: 'yes', mood: 6, confidence: 6 },
      { level: 'medium', didIt: 'no', mood: 5, confidence: 5 },
    ], { asks: [ask] });
    await page.goto(`${base}${APP}#/progress`);
    await page.getByRole('link', { name: 'Open your courage log' }).click();
    await hashIs(page, '#/progress/courage');
    assert.equal((await h1(page).textContent()).trim(), 'Your courage log');
    // "Not today" isn't in the log: one challenge and one ask.
    const filters = page.getByRole('group', { name: 'Show' }).getByRole('button');
    assert.deepEqual(await filters.allInnerTexts(), ['All (2)', 'Challenges (1)', 'Asks (1)']);
    const items = page.locator('.courage-item');
    assert.equal(await items.count(), 2);
    assert.match(await items.filter({ hasText: ask.ask }).locator('.meta').innerText(), /Ask · No$/);
    await page.getByRole('button', { name: 'Asks (1)' }).click();
    assert.equal(await page.getByRole('button', { name: 'Asks (1)' }).getAttribute('aria-pressed'), 'true');
    assert.equal(await items.count(), 1);
    await page.getByRole('button', { name: 'All (2)' }).click();

    // Star the ask: a Starred filter appears, and a note can be added.
    const star = page.getByRole('button', { name: `Star: ${ask.ask}` });
    assert.equal(await star.getAttribute('aria-pressed'), 'false');
    await star.click();
    assert.equal(await star.getAttribute('aria-pressed'), 'true');
    await page.getByRole('button', { name: 'Starred (1)' }).click();
    assert.equal(await items.count(), 1);
    await page.getByRole('link', { name: 'Add a note' }).click();
    await hashIs(page, '#/progress/courage/ask.ak1');
    assert.equal((await h1(page).textContent()).trim(), 'What does this say about who you’re becoming?');
    await page.getByLabel('Your note').fill('I can ask, even when the answer might be no.');
    await page.getByRole('button', { name: 'Save' }).click();
    await hashIs(page, '#/progress/courage');
    await page.getByText('I can ask, even when the answer might be no.').waitFor();
    await shot(page, '102-courage-log');
    // Kept after a reload; taking the star off keeps the note.
    await page.reload();
    await hashIs(page, '#/progress/courage');
    await page.getByText('I can ask, even when the answer might be no.').waitFor();
    await page.getByRole('button', { name: `Star: ${ask.ask}` }).click();
    assert.equal(await page.getByRole('button', { name: /^Starred/ }).count(), 0);
    await page.getByText('I can ask, even when the answer might be no.').waitFor();
    const [card] = (await readStore(page, 'plans')).filter((p) => p.kind === 'courage');
    assert.deepEqual(card.data.stars, {});
    assert.equal(card.data.notes['ask.ak1'].text, 'I can ask, even when the answer might be no.');
    // The card isn't listed with the plan cards.
    await page.goto(`${base}${APP}#/tools/plans`);
    await h1(page).waitFor();
    assert.equal(await page.getByText('I can ask, even when').count(), 0);

    // Day 54's challenge opens the log.
    await page.getByRole('link', { name: 'Settings' }).click();
    await page.locator('details.test-tools summary').click();
    await page.getByLabel('Fill in days up to Day…').fill('55');
    await page.getByRole('button', { name: 'Fill in days' }).click();
    await page.getByText('Done. Day 55 is open.').waitFor();
    await page.goto(`${base}${APP}#/day/54/act`);
    await page.getByRole('link', { name: 'Open your courage log' }).click();
    await hashIs(page, '#/progress/courage');
    assert.ok((await page.locator('.courage-month').count()) >= 2, 'grouped by month');
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'support: “I’ve been struggling” shows a card on Today until it’s removed'(browser) {
    const { context, page, errors } = await newPage(browser);
    // Finding support works before onboarding too.
    await page.goto(`${base}${APP}#/support`);
    await hashIs(page, '#/support');
    assert.equal((await h1(page).textContent()).trim(), 'Finding support');
    await page.locator('a[href="tel:14416"]').first().waitFor();
    await onboard(page, { wellbeing: 'skip' });
    await page.getByText('Support is there if you need it').waitFor({ state: 'detached' });
    await page.getByRole('link', { name: 'Progress', exact: true }).click();
    await hashIs(page, '#/progress');
    await page.getByRole('button', { name: 'I’ve been struggling' }).click();
    await hashIs(page, '#/support');
    await page.getByText('Thank you for being honest about how you’ve been feeling.').waitFor();
    await page.getByRole('heading', { name: 'A counsellor or psychologist' }).waitFor();
    await page.locator('a[href="tel:14416"]').first().waitFor();
    await page.getByRole('link', { name: 'Get help now' }).waitFor();
    await shot(page, '103-support');
    const [profile] = await readStore(page, 'profile');
    assert.match(profile.strugglingOn, /^\d{4}-\d{2}-\d{2}$/);
    // Today shows a support card that leads back here.
    await page.getByRole('button', { name: 'Back', exact: true }).click();
    await hashIs(page, '#/progress');
    await page.getByRole('link', { name: 'Today', exact: true }).click();
    await hashIs(page, '#/today');
    await page.getByText('You said you’ve been struggling.', { exact: false }).waitFor();
    await page.getByRole('link', { name: 'See where to get support' }).click();
    await hashIs(page, '#/support');
    await page.getByRole('button', { name: 'Remove the card now' }).click();
    await page.getByRole('status').getByText('Removed.', { exact: false }).waitFor();
    assert.equal((await readStore(page, 'profile'))[0].strugglingOn, undefined);
    await page.getByRole('button', { name: 'Back', exact: true }).click();
    await hashIs(page, '#/today');
    await h1(page).waitFor();
    assert.equal(await page.getByText('You said you’ve been struggling.', { exact: false }).count(), 0);
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'help: tap-to-call links for India, the UK and elsewhere'(browser) {
    const { context, page, errors } = await newPage(browser);
    await page.goto(base + APP);
    await hashIs(page, '#/start');
    await page.getByRole('link', { name: 'SOS: calming tools and help' }).click();
    await hashIs(page, '#/sos');
    await page.getByRole('link', { name: 'Get help now' }).click();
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
    await hashIs(page, '#/sos');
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
    // Each row says how it's set now.
    await page.getByRole('link', { name: /^Your journey Challenges start at Medium\./ }).waitFor();
    await page.getByRole('link', { name: /^App lock Off\./ }).waitFor();
    await page.getByRole('link', { name: /^Your data Back up, restore or delete\. No backup yet\./ }).waitFor();
    await page.getByRole('link', { name: /^Country and trusted contact/ }).click();
    await hashIs(page, '#/settings/help');
    await page.getByLabel('Name').fill('Asha');
    await page.getByLabel('Phone number').fill('12');
    await page.getByRole('button', { name: 'Save contact' }).click();
    await page.getByText('Enter a name and a phone number with at least 3 digits.').waitFor();
    await page.getByLabel('Phone number').fill('+91 98765 43210');
    await page.getByRole('button', { name: 'Save contact' }).click();
    await page.locator('#contact-status', { hasText: 'Saved' }).waitFor();
    await page.getByLabel('Your country', { exact: true }).selectOption('NZ');
    await page.getByRole('link', { name: 'SOS: calming tools and help' }).click();
    await hashIs(page, '#/sos');
    await page.getByRole('link', { name: 'Get help now' }).click();
    await hashIs(page, '#/help');
    await page.locator('a[href="tel:+919876543210"]', { hasText: 'Call Asha' }).waitFor();
    await page.locator('a[href="tel:111"]').waitFor();
    await page.locator('a[href="tel:1737"]').waitFor();
    await page.getByRole('button', { name: 'Back' }).click();
    await hashIs(page, '#/sos');
    await page.getByRole('button', { name: 'Back' }).click();
    await hashIs(page, '#/settings/help');
    await page.getByRole('button', { name: 'Back' }).click();
    await hashIs(page, '#/settings');
    await page.getByRole('link', { name: /^Country and trusted contact New Zealand\. Trusted contact: Asha\./ }).waitFor();
    // Sub-screens go back to the list, even after a reload.
    await page.getByRole('link', { name: /^About/ }).click();
    await hashIs(page, '#/settings/about');
    await page.reload();
    await hashIs(page, '#/settings/about');
    await page.getByRole('button', { name: 'Back' }).click();
    await hashIs(page, '#/settings');
    await page.getByRole('link', { name: /^Your data/ }).click();
    await hashIs(page, '#/settings/data');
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

  async 'reminders: calendar file, Google Calendar links and the evening nudge'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'low' });
    await page.getByRole('link', { name: 'Settings' }).click();
    await page.getByRole('link', { name: /^Reminders/ }).click();
    await hashIs(page, '#/settings/reminders');
    await page.getByLabel('Evening: check in').fill('21:15');
    await page.getByRole('button', { name: 'Save', exact: true }).click();
    await page.locator('.status-text', { hasText: 'Saved' }).waitFor();
    await page.getByText('Adds two daily reminders, each with an alert, for the next 67 days.').waitFor();
    await shot(page, '110-reminders');
    const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Add to my calendar' }).click()]);
    assert.equal(file.suggestedFilename(), 'mental-strength-reminders.ics');
    const ics = fs.readFileSync(await file.path(), 'utf8');
    assert.match(ics, /^BEGIN:VCALENDAR\r\n/);
    assert.equal((ics.match(/BEGIN:VEVENT/g) || []).length, 2);
    assert.match(ics, /DTSTART:\d{8}T073000\r\n/);
    assert.match(ics, /DTSTART:\d{8}T211500\r\n/);
    assert.equal((ics.match(/RRULE:FREQ=DAILY;COUNT=67\r\n/g) || []).length, 2);
    assert.match(ics, /SUMMARY:Mental Strength: today’s lesson\r\n/);
    assert.match(ics.replace(/\r\n /g, ''), /URL:http:\/\/localhost:\d+\/mental-strength\/#\/today\r\n/);
    assert.ok(!ics.includes('morning tea'), 'nothing the person wrote goes into the calendar');
    await page.getByText('Calendar file saved.').waitFor();
    const links = page.locator('main a[href^="https://calendar.google.com/calendar/render?"]');
    assert.equal(await links.count(), 2);
    for (const href of await links.evaluateAll((as) => as.map((a) => a.href))) {
      const u = new URL(href);
      assert.equal(u.searchParams.get('action'), 'TEMPLATE');
      // Chromium reports India's zone by its older name; Google Calendar accepts both.
      assert.match(u.searchParams.get('ctz'), /^Asia\/(Kolkata|Calcutta)$/);
      assert.equal(u.searchParams.get('recur'), 'RRULE:FREQ=DAILY;COUNT=67');
      assert.ok(!href.includes('tea'));
    }
    assert.deepEqual(await links.evaluateAll((as) => as.map((a) => [a.target, a.rel])), [
      ['_blank', 'noopener noreferrer'],
      ['_blank', 'noopener noreferrer'],
    ]);
    // Calendar reminders keep one id, which some calendar apps use to update rather than duplicate them.
    const [again] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Add to my calendar' }).click()]);
    const uid = (text) => text.match(/UID:(.+)\r\n/)[1];
    assert.equal(uid(fs.readFileSync(await again.path(), 'utf8')), uid(ics));
    await page.getByRole('button', { name: 'Back' }).click();
    await hashIs(page, '#/settings');
    await page.getByRole('button', { name: 'Back' }).click();
    await hashIs(page, '#/today');
    // Today, in the morning and then after the evening time, with the day not done yet.
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
    const timeIs = async (hhmm) => {
      await page.clock.setFixedTime(new Date(`${today}T${hhmm}:00+05:30`));
      await page.reload();
      await page.getByRole('link', { name: 'Start', exact: true }).waitFor();
    };
    await timeIs('09:00');
    assert.equal(await page.locator('.nudge').count(), 0, 'no nudge before the evening time');
    await timeIs('21:30');
    await page.locator('.nudge', { hasText: 'There’s still time today. Even the Easy challenge counts.' }).waitFor();
    await shot(page, '111-today-nudge');
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'backup: save a backup and a readable copy, then restore on a new phone'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'low' });
    const now = new Date().toISOString();
    await seedDays(page, [
      { level: 'easy', didIt: 'yes', mood: 5, confidence: 6 },
      { level: 'medium', didIt: 'partly', mood: 6, confidence: 6 },
    ], { journal: [{ id: 'jr-backup', kind: 'free', body: 'The meeting went better than I feared.', createdAt: now, updatedAt: now }] });
    await page.goto(`${base}${APP}#/settings/data`);
    await hashIs(page, '#/settings/data');
    await page.getByText('You haven’t saved a backup yet.').waitFor();
    await shot(page, '112-data');
    const [file] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save a backup' }).click()]);
    assert.match(file.suggestedFilename(), /^mental-strength-backup-\d{4}-\d{2}-\d{2}\.json$/);
    const backupPath = await file.path();
    const backup = JSON.parse(fs.readFileSync(backupPath, 'utf8'));
    assert.equal(backup.format, 'mental-strength-backup');
    assert.equal(backup.version, 1);
    assert.ok(backup.data.journal.some((e) => e.body === 'The meeting went better than I feared.'));
    assert.equal(backup.data.checkIns.length, 2);
    assert.ok(!backup.data.meta.some((m) => m.key === 'lock' || m.key === 'devClock'));
    await page.getByText('Backup saved.').waitFor();
    await page.getByText(/Last backup: /).waitFor();
    const [copy] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Save a readable copy' }).click()]);
    assert.match(copy.suggestedFilename(), /^mental-strength-entries-\d{4}-\d{2}-\d{2}\.md$/);
    const md = fs.readFileSync(await copy.path(), 'utf8');
    assert.match(md, /^# Mental Strength: your entries\n/);
    assert.match(md, /The meeting went better than I feared\./);
    assert.match(md, /## Check-ins/);
    assert.match(md, /Mood 6 out of 10 · Confidence 6 out of 10/);
    assert.deepEqual(errors, []);

    // A new phone: restore from the welcome screen, without setting anything up first.
    const fresh = await newPage(browser);
    await fresh.page.goto(base + APP);
    await hashIs(fresh.page, '#/start');
    await fresh.page.getByRole('link', { name: 'Moving from another phone? Restore a backup' }).click();
    await hashIs(fresh.page, '#/start/restore');
    const notBackup = path.join(path.dirname(backupPath), 'not-a-backup.json');
    fs.writeFileSync(notBackup, '{"hello": "world"}');
    await fresh.page.getByLabel('Choose a backup file').setInputFiles(notBackup);
    await fresh.page.getByText('That file isn’t a backup from this app.').waitFor();
    await fresh.page.getByLabel('Choose a backup file').setInputFiles(backupPath);
    await fresh.page.getByRole('heading', { name: 'Restore this backup?' }).waitFor();
    await fresh.page.getByText('2 days of the journey done').waitFor();
    await fresh.page.getByText('1 journal entry', { exact: true }).waitFor();
    await shot(fresh.page, '113-restore');
    await fresh.page.getByRole('button', { name: 'Replace with this backup' }).click();
    await hashIs(fresh.page, '#/today');
    await fresh.page.getByRole('link', { name: 'Journal', exact: true }).click();
    await fresh.page.getByText('The meeting went better than I feared.').waitFor();
    const profile = (await readStore(fresh.page, 'profile'))[0];
    assert.equal(profile.ifThen, 'After I make my morning tea, I’ll open the app.');
    await fresh.page.goto(`${base}${APP}#/settings/data`);
    await fresh.page.getByText(/Last backup: /).waitFor();
    assert.deepEqual(fresh.errors, []);
    await fresh.context.close();
    await context.close();
  },

  async 'app lock: sealed on the device, locks and unlocks, then turns off'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'low' });
    const now = new Date().toISOString();
    await seedDays(page, [{ level: 'easy', didIt: 'yes', mood: 5, confidence: 6 }], {
      journal: [{ id: 'jr-secret', kind: 'free', body: 'Words only I should read.', createdAt: now, updatedAt: now }],
    });
    await page.goto(`${base}${APP}#/settings/lock`);
    await hashIs(page, '#/settings/lock');
    await page.getByText('If you forget your passphrase, your data can’t be recovered').waitFor();
    await shot(page, '114-lock-setup');
    await page.getByRole('button', { name: 'Turn on app lock' }).click();
    await page.getByText('Use at least 8 characters.').waitFor();
    await page.getByLabel('Passphrase', { exact: true }).fill('a quiet river');
    await page.getByLabel('Type it again').fill('a quiet rivers');
    await page.getByRole('button', { name: 'Turn on app lock' }).click();
    await page.getByText('The two passphrases don’t match.').waitFor();
    await page.getByLabel('Type it again').fill('a quiet river');
    await page.getByRole('button', { name: 'Turn on app lock' }).click();
    await page.getByText('App lock is on.').waitFor();
    // Everything personal is stored sealed: the words can't be found in the database.
    for (const store of ['profile', 'journal', 'checkIns', 'dayProgress', 'assessments']) {
      const raw = JSON.stringify(await readStore(page, store));
      assert.ok(!raw.includes('Words only I should read') && !raw.includes('morning tea'), `${store} is sealed`);
      assert.ok((await readStore(page, store)).every((r) => r.sealed), `${store} records are sealed`);
    }
    await page.getByRole('button', { name: 'Lock now' }).click();
    await page.getByRole('heading', { name: 'Enter your passphrase' }).waitFor();
    await shot(page, '115-locked');
    assert.equal(await page.getByRole('link', { name: 'Settings' }).count(), 0, 'no settings while locked');
    await page.getByLabel('Passphrase', { exact: true }).fill('a loud river');
    await page.getByRole('button', { name: 'Unlock' }).click();
    await page.getByText('That passphrase didn’t work.').waitFor();
    await page.getByLabel('Passphrase', { exact: true }).fill('a quiet river');
    await page.getByRole('button', { name: 'Unlock' }).click();
    await page.getByRole('heading', { name: 'App lock', level: 1 }).waitFor();
    await hashIs(page, '#/settings/lock');
    // Locked again on the next visit, and Get help now still works while locked.
    await page.goto(`${base}${APP}#/journal`);
    await page.reload();
    await page.getByRole('heading', { name: 'Enter your passphrase' }).waitFor();
    await page.getByRole('link', { name: 'SOS: get help now' }).click();
    await hashIs(page, '#/help');
    await page.getByRole('heading', { name: 'Get help now' }).waitFor();
    await page.getByRole('button', { name: 'Back' }).click();
    await hashIs(page, '#/journal');
    await page.getByLabel('Passphrase', { exact: true }).fill('a quiet river');
    await page.getByRole('button', { name: 'Unlock' }).click();
    await page.getByText('Words only I should read.').waitFor();
    // Locks when you leave the app, if that's the choice.
    await page.goto(`${base}${APP}#/settings/lock`);
    await page.getByRole('radio', { name: 'Any time at all' }).check();
    await page.locator('.status-text', { hasText: 'Saved.' }).waitFor();
    const setVisibility = (state) =>
      page.evaluate((state) => {
        Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => state });
        document.dispatchEvent(new Event('visibilitychange'));
      }, state);
    await setVisibility('hidden');
    await setVisibility('visible');
    await page.getByRole('heading', { name: 'Enter your passphrase' }).waitFor();
    await page.getByLabel('Passphrase', { exact: true }).fill('a quiet river');
    await page.getByRole('button', { name: 'Unlock' }).click();
    await page.getByRole('heading', { name: 'App lock', level: 1 }).waitFor();
    // A new passphrase.
    await page.getByRole('button', { name: 'Change passphrase' }).click();
    await page.getByLabel('Current passphrase').fill('wrong one here');
    await page.getByLabel('New passphrase').fill('a calm lake today');
    await page.getByLabel('Type it again').fill('a calm lake today');
    await page.getByRole('button', { name: 'Change passphrase' }).click();
    await page.getByText('That passphrase didn’t work.').waitFor();
    await page.getByLabel('Current passphrase').fill('a quiet river');
    await page.getByRole('button', { name: 'Change passphrase' }).click();
    await page.getByText('Passphrase changed.').waitFor();
    // Off again: everything is stored readable.
    await page.getByRole('button', { name: 'Turn off app lock' }).click();
    await page.getByLabel('Current passphrase').fill('a quiet river');
    await page.locator('form').getByRole('button', { name: 'Turn off app lock' }).click();
    await page.getByText('That passphrase didn’t work.').waitFor();
    await page.getByLabel('Current passphrase').fill('a calm lake today');
    await page.locator('form').getByRole('button', { name: 'Turn off app lock' }).click();
    await page.getByText('App lock is off.').waitFor();
    const journal = await readStore(page, 'journal');
    assert.ok(journal.some((e) => e.body === 'Words only I should read.' && !e.sealed));
    assert.ok(!(await readStore(page, 'meta')).some((m) => m.key === 'lock'));
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'app lock: a forgotten passphrase means deleting everything and starting again'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'low' });
    await page.goto(`${base}${APP}#/settings/lock`);
    await page.getByLabel('Passphrase', { exact: true }).fill('remember this one');
    await page.getByLabel('Type it again').fill('remember this one');
    await page.getByRole('button', { name: 'Turn on app lock' }).click();
    await page.getByText('App lock is on.').waitFor();
    await page.getByRole('button', { name: 'Lock now' }).click();
    await page.getByRole('button', { name: 'Forgot your passphrase?' }).click();
    await page.getByRole('heading', { name: 'If you’ve forgotten your passphrase' }).waitFor();
    await shot(page, '116-forgot');
    await page.getByRole('button', { name: 'Delete everything and start again' }).click();
    await hashIs(page, '#/start');
    await page.getByRole('heading', { name: 'Strong doesn’t mean unfeeling' }).waitFor();
    assert.deepEqual(await readStore(page, 'profile'), []);
    assert.deepEqual(await readStore(page, 'meta'), []);
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'display: colours, text size and motion, kept after a reload'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'low' });
    await page.goto(`${base}${APP}#/settings/display`);
    await hashIs(page, '#/settings/display');
    const host = app(page);
    const bg = () => host.evaluate((el) => getComputedStyle(el).backgroundColor);
    const light = await bg();
    await page.getByRole('radio', { name: 'Dark', exact: true }).check();
    assert.equal(await host.getAttribute('data-theme'), 'dark');
    assert.notEqual(await bg(), light);
    await page.getByRole('radio', { name: 'Larger', exact: true }).check();
    assert.equal(await host.getAttribute('data-text'), 'larger');
    assert.equal(await host.evaluate((el) => getComputedStyle(el.shadowRoot.querySelector('main')).zoom), '1.3');
    await page.getByRole('radio', { name: 'Reduce motion', exact: true }).check();
    assert.equal(await host.getAttribute('data-motion'), 'reduce');
    await shot(page, '117-display');
    await storedSoon(page, 'meta', (r) => r.key === 'display' && r.prefs?.motion === 'reduce');
    await page.reload();
    await hashIs(page, '#/settings/display');
    await page.getByRole('heading', { name: 'Display' }).waitFor();
    assert.deepEqual(
      [await host.getAttribute('data-theme'), await host.getAttribute('data-text'), await host.getAttribute('data-motion')],
      ['dark', 'larger', 'reduce'],
    );
    await page.getByRole('radio', { name: 'Match my device', exact: true }).first().check();
    await page.getByRole('radio', { name: 'Standard', exact: true }).check();
    assert.equal(await host.getAttribute('data-theme'), null);
    assert.equal(await host.getAttribute('data-text'), null);
    assert.equal(await bg(), light);
    assert.deepEqual(errors, []);
    await context.close();
  },

  async 'after Day 60: the monthly check, then going again one level harder'(browser) {
    const { context, page, errors } = await newPage(browser);
    await onboard(page, { wellbeing: 'low' });
    const ago = (n) => new Date(Date.now() - n * 86400000);
    const local = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    const check = (id, kind, daysAgo, scores, overall) => ({
      id, kind, takenAt: ago(daysAgo).toISOString(), date: local(ago(daysAgo)), version: assessment.version, answers: {}, scores, overall,
    });
    const days = DAYS.map((d, i) => ({ level: 'medium', didIt: 'yes', mood: 6 + (i % 3), confidence: 6 }));
    // The first check, moved back to before Day 1.
    const baseline = (await readStore(page, 'assessments'))[0];
    await seedDays(page, days, {
      assessments: [
        { ...baseline, takenAt: ago(61).toISOString(), date: local(ago(61)) },
        check('as-d30', 'day30', 45, { control: 65, commitment: 75, challenge: 35, confidence: 55 }, 58),
        check('as-d60', 'day60', 31, { control: 70, commitment: 80, challenge: 45, confidence: 60 }, 64),
      ],
      journal: [{ id: 'jr-r1', kind: 'reflection', day: 5, prompt: 'A question', promptIndex: 0, body: 'From the first time through.',
        createdAt: ago(55).toISOString(), updatedAt: ago(55).toISOString() }],
    });
    await page.goto(`${base}${APP}#/today`);
    await page.getByRole('heading', { name: 'You’ve finished the 60 days' }).waitFor();
    await page.getByText('It’s been a month or more since your last check.').waitFor();
    await shot(page, '118-finished');
    await page.getByRole('link', { name: 'Take the check' }).click();
    await hashIs(page, '#/retest');
    await page.getByRole('heading', { name: 'Your monthly check' }).waitFor();
    await page.getByRole('button', { name: 'Back' }).click();
    await hashIs(page, '#/today');
    await page.getByRole('link', { name: 'Go again, one level harder' }).click();
    await hashIs(page, '#/journey/again');
    await page.getByText('Each day’s challenge starts at Hard.').waitFor();
    await shot(page, '119-again');
    await page.getByRole('button', { name: 'Start round 2' }).click();
    await hashIs(page, '#/today');
    await page.getByText('Round 2 · Day 1 of 60').waitFor();
    assert.equal(await page.locator('.steps .step.done').count(), 0, 'a fresh Day 1');
    // The first time through is all still there.
    await page.goto(`${base}${APP}#/progress/courage`);
    await page.getByText('Day 60 challenge · Medium').waitFor();
    await page.goto(`${base}${APP}#/journal`);
    await page.getByText(/Day 5/).first().waitFor();
    await page.goto(`${base}${APP}#/settings/journey`);
    await page.getByText('You’re on round 2 of the 60 days.').waitFor();
    assert.ok(await page.getByRole('radio', { name: 'Hard' }).isChecked());
    // Day 1's reflection is new for this round.
    await page.goto(`${base}${APP}#/day/1/reflect`);
    await hashIs(page, '#/day/1/reflect');
    assert.equal(await page.locator('main textarea').first().inputValue(), '');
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
    // Embedded without the testing-tools attribute, the clock can't be moved.
    assert.equal(await app(page).evaluate((el) => el.hasAttribute('testing-tools') || el._controller.testingTools), false);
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
    await page.getByRole('link', { name: 'Your scores' }).click();
    await hashIs(page, '#/results');
    await shot(page, '21-dark-results');
    await page.getByRole('link', { name: 'SOS: calming tools and help' }).click();
    await hashIs(page, '#/sos');
    await shot(page, '22-dark-sos');
    await page.getByRole('link', { name: /^Breathe/ }).click();
    await hashIs(page, '#/sos/breathe');
    await page.getByRole('button', { name: 'Start' }).click();
    await page.locator('.breath-cue').waitFor();
    await shot(page, '23-dark-breathe');
    await page.getByRole('button', { name: 'Stop' }).click();
    await page.getByRole('button', { name: 'Back' }).click();
    await hashIs(page, '#/sos');
    await page.getByRole('link', { name: 'Get help now' }).click();
    await hashIs(page, '#/help');
    await shot(page, '24-dark-help');
    await page.goto(`${base}${APP}#/tools`);
    await hashIs(page, '#/tools');
    await shot(page, '25-dark-tools');
    await seedDays(page, [
      { level: 'easy', didIt: 'yes', mood: 4, confidence: 5 },
      { level: 'medium', didIt: 'partly', mood: 6, confidence: 5 },
      { level: 'hard', didIt: 'yes', mood: 8, confidence: 8 },
    ]);
    await page.goto(`${base}${APP}#/progress`);
    await hashIs(page, '#/progress');
    await page.locator('.trend').first().waitFor();
    await shot(page, '26-dark-progress');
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
