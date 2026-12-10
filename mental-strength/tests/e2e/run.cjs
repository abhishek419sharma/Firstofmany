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

const focusedId = (page) => app(page).evaluate((el) => el.shadowRoot.activeElement?.id || '');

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
    await page.getByRole('link', { name: 'Your scores' }).click();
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
