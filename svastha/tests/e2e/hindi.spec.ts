/**
 * Hindi (docs/06-hindi-style.md): the switch changes the whole app and is remembered; the translated modules and
 * the pages every reader sees are in Hindi at phone width, with nothing left in English; a module not translated
 * yet says so and marks its text as English; Hindi pages pass axe.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { PRACTICE_TOOLS } from '../../src/content/practice';
import { BUILT_LESSONS, lessonPath, pageProblems, seed, watchErrors } from './helpers';

const DIR = resolve('src/i18n/hi');
const hiFile = (name: string): unknown => JSON.parse(readFileSync(`${DIR}/${name}`, 'utf8'));
const HI = JSON.parse(readFileSync(`${DIR}/ui.json`, 'utf8'));
/** The modules that have a Hindi dictionary (hi/m01.json …), by number, and the first one that has none yet. */
const TRANSLATED = readdirSync(DIR).flatMap((f) => (/^m\d+\.json$/.test(f) ? [Number(f.slice(1, -5))] : [])).sort((a, b) => a - b);
const UNTRANSLATED = Array.from({ length: 19 }, (_, i) => i + 1).find((n) => !TRANSLATED.includes(n));
const LESSONS = BUILT_LESSONS.filter((id) => TRANSLATED.includes(Number(id.split('.')[0])));
/** Latin words that the Hindi itself keeps on purpose (BAMS, Literata …): not English left behind. */
const strings = (x: unknown): string[] => (typeof x === 'string' ? [x] : x && typeof x === 'object' ? Object.values(x).flatMap(strings) : []);
const KEPT = [...new Set(readdirSync(DIR).flatMap((f) => strings(hiFile(f))).flatMap((s) => s.replace(/\{\{?\w+\}?\}|\[\[[^\]]*\]\]|\[\^[^\]]*\]|\]\([^)]*\)/g, '').match(/[A-Za-z][A-Za-z’'-]{2,}/g) ?? []))];

test.use({ viewport: { width: 375, height: 740 } });

/** Every folio of the given lessons. */
async function folios(page: Page, lessons: string[]): Promise<string[]> {
  const urls: string[] = [];
  for (const id of lessons) {
    await page.goto(lessonPath(id));
    await page.locator('.folio-toc a').first().waitFor({ state: 'attached' });
    const hrefs = await page.locator('.folio-toc a').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
    urls.push(lessonPath(id), ...hrefs.filter((h) => !urls.includes(h)));
  }
  return urls;
}

/**
 * English words still in the page's main text: Latin words of three letters or more, leaving out reference
 * entries (their titles stay English), IAST transliteration, the names of the two languages, the seeded learner's
 * name, and the Latin words that the Hindi translations themselves keep.
 */
async function leftoverEnglish(page: Page): Promise<string[]> {
  return page.evaluate((kept) => {
    const main = (document.querySelector('main') ?? document.body).cloneNode(true) as HTMLElement;
    main.querySelectorAll('.ref-text, .reflist, [lang="sa-Latn"], .iast, .verse-iast, .tp-iast, .tc-iast, .seg [lang="en"], script, style').forEach((el) => el.remove());
    // Web addresses (an edition a verse number was checked in, such as holy-bhagavad-gita.org) stay as written.
    const text = (main.textContent ?? '').replace(/\b[\w-]+(?:\.[\w-]+)*\.(?:org|com|net|edu|in)\b/g, ' ');
    const words = text.match(/[A-Za-z][A-Za-z’'-]{2,}/g) ?? [];
    return [...new Set(words.filter((w) => !/^(Svastha|English|Asha|doi|https?|www)$/i.test(w) && !kept.includes(w)))];
  }, KEPT);
}

test('the switch puts the whole app into Hindi and back, and remembers the choice', async ({ page, context }) => {
  await seed(context);
  const errors = watchErrors(page);
  await page.goto('/');
  const html = page.locator('html');
  const nav = page.locator('nav.mainnav');
  await expect(html).toHaveAttribute('lang', 'en');
  await page.locator('.lang-btn').click();
  await expect(html).toHaveAttribute('lang', 'hi');
  await expect(nav).toContainText(HI.nav.today);
  await expect(page.locator('.lang-btn')).toContainText('English');
  await page.reload();
  await expect(html).toHaveAttribute('lang', 'hi');
  await expect(nav).toContainText(HI.nav.learn);
  // The Language setting on Me agrees, and switching back there works too.
  await page.goto('/me');
  const group = page.getByRole('group', { name: HI.lang.setting });
  await expect(group.getByRole('button', { name: 'हिंदी', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await group.getByRole('button', { name: 'English', exact: true }).click();
  await expect(html).toHaveAttribute('lang', 'en');
  await expect(nav).toContainText('Today');
  await page.reload();
  await expect(html).toHaveAttribute('lang', 'en');
  expect(errors).toEqual([]);
});

test('the translated modules and the everyday pages read in Hindi at 375 px: nothing left in English, no errors, no sideways scroll', async ({ page, context }) => {
  // Every lesson page of every translated module: about a minute and a quarter a module at 375 px.
  test.setTimeout(120_000 + TRANSLATED.length * 75_000);
  await seed(context, { profile: { name: 'Asha' }, settings: { locale: 'hi', skipAhead: true } });
  const errors = watchErrors(page);
  const strict = [
    '/', '/learn', '/practice', '/glossary/ayurveda', '/glossary/trayopastambha', '/me', '/about', '/disclaimer', '/sources', '/cards',
    ...TRANSLATED.flatMap((n) => [`/learn/${n}`, `/learn/${n}/cheat-sheet`]),
    ...PRACTICE_TOOLS.filter((x) => x.built && TRANSLATED.includes(x.module)).map((x) => `/practice/${x.id}`),
    ...(await folios(page, LESSONS)),
  ];
  // Pages that also list text from modules not translated yet: checked for problems, not for English.
  const mixed = ['/glossary', '/search?q=आयुर्वेद', '/search?q=dosha'];
  const problems: string[] = [];
  for (const url of [...strict, ...mixed]) {
    await page.goto(url);
    await page.waitForLoadState('networkidle');
    await expect(page.locator('html'), url).toHaveAttribute('lang', 'hi');
    problems.push(...(await pageProblems(page)).map((p) => `${url}: ${p}`));
    const text = await page.locator('main').innerText();
    // The heading, not the whole page: a lesson's story may say "something has gone wrong" too.
    const headings = await page.locator('main h1').allInnerTexts();
    if (headings.some((h) => h === HI.pages.errorTitle || h === HI.pages.notFoundTitle)) problems.push(`${url}: error page`);
    if (!/[ऀ-ॿ]/.test(text)) problems.push(`${url}: no Hindi on the page`);
    if (strict.includes(url)) {
      const english = await leftoverEnglish(page);
      if (english.length) problems.push(`${url}: English left: ${english.slice(0, 12).join(' ')}`);
      if (await page.locator('.hindi-note').count()) {
        if (url !== '/learn') problems.push(`${url}: says it is not in Hindi`);
      }
    }
  }
  expect(problems).toEqual([]);
  expect(errors).toEqual([]);
});

test('glossary terms show in Devanagari in Hindi, and their popover leads with it', async ({ page, context }) => {
  await seed(context, { settings: { locale: 'hi', skipAhead: true } });
  await page.goto(lessonPath('1.1', 'concept'));
  const term = page.locator('main button.term').first();
  await expect(term).toHaveText(/[ऀ-ॿ]/);
  await term.click();
  const pop = page.locator('.term-pop');
  await expect(pop).toBeVisible();
  await expect(pop.locator('.tp-say')).toHaveCount(0);
  const label = await pop.getAttribute('aria-labelledby');
  await expect(page.locator(`[id="${label}"]`)).toHaveText(/[ऀ-ॿ]/);
});

test('a module not yet in Hindi says so, and marks its text as English for screen readers', async ({ page, context }) => {
  test.skip(UNTRANSLATED === undefined, 'every module is in Hindi');
  await seed(context, { settings: { locale: 'hi', skipAhead: true } });
  await page.goto(`/learn/${UNTRANSLATED}`);
  await expect(page.locator('.hindi-note')).toContainText(HI.lang.notTranslated);
  await page.goto(lessonPath(`${UNTRANSLATED}.1`));
  await expect(page.locator('.hindi-note')).toContainText(HI.lang.notTranslated);
  expect(await page.locator('main [lang="en"]').count()).toBeGreaterThan(0);
  await page.goto(`/learn/${TRANSLATED[0]}`);
  await expect(page.locator('.hindi-note')).toHaveCount(0);
});

test('Hindi pages pass axe (WCAG 2.1 A and AA)', async ({ page, context }) => {
  test.setTimeout(300_000);
  await seed(context, { profile: { name: 'Asha' }, settings: { locale: 'hi', skipAhead: true } });
  const found: string[] = [];
  for (const url of ['/', '/learn', '/learn/1', lessonPath('1.1'), lessonPath('1.1', 'concept'), lessonPath('1.3', 'interactive'), `/learn/${UNTRANSLATED ?? 1}`, '/me', '/practice/quick-dosha-quiz', '/glossary/ayurveda', '/disclaimer']) {
    await page.goto(url);
    await page.waitForLoadState('networkidle');
    const { violations } = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    for (const v of violations) found.push(`${url}: ${v.id} (${v.impact}) ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
  }
  expect(found).toEqual([]);
});
