import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { answerQuestion, BUILT_LESSONS, internalLinks, LATER_ROUTES, lessonPath, pageProblems, RESULTS, ROUTES, seed, watchErrors } from './helpers';

/** The given pages, and every folio of the given lessons. */
async function allUrls(page: Page, lessons: string[], routes: string[]): Promise<string[]> {
  const urls = [...routes];
  for (const id of lessons) {
    await page.goto(lessonPath(id));
    await page.locator('.folio-toc a').first().waitFor({ state: 'attached' });
    const hrefs = await page.locator('.folio-toc a').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
    urls.push(lessonPath(id), ...hrefs.filter((h) => !urls.includes(h)));
  }
  return urls;
}

const moduleOf = (id: string) => Number(id.split('.')[0]);
/** The course in two halves, crawled side by side. */
const CRAWLS = [
  { name: 'Modules 1–11', lessons: BUILT_LESSONS.filter((id) => moduleOf(id) <= 11), routes: ROUTES, min: 340 },
  { name: 'Modules 12–19', lessons: BUILT_LESSONS.filter((id) => moduleOf(id) >= 12), routes: LATER_ROUTES, min: 340 },
];

// Light without a saved result, dark with one, so the pages that adapt to the learner are seen both ways.
// The light pass also follows every link on those pages, once, to see that each one opens a real page.
for (const crawl of CRAWLS) {
  for (const scheme of ['light', 'dark'] as const) {
    const links = scheme === 'light' ? ', every link opens a page' : '';
    test(`every page at 375 px, ${crawl.name} (${scheme}): no console errors, no sideways scroll, no raw markup, nothing unfinished${links}`, async ({ page, context }) => {
      test.setTimeout(1_800_000);
      await page.emulateMedia({ colorScheme: scheme });
      await seed(context, { profile: { name: 'Asha', ...(scheme === 'dark' ? { results: RESULTS } : {}) }, settings: { skipAhead: true } });
      const errors = watchErrors(page);
      const urls = await allUrls(page, crawl.lessons, crawl.routes);
      expect(urls.length).toBeGreaterThan(crawl.min);
      const problems: string[] = [];
      const linked = new Map<string, string>();
      const visit = async (url: string) => {
        await page.goto(url);
        await page.waitForLoadState('networkidle');
        for (const p of await pageProblems(page, { notFound: url === '/no-such-page' })) problems.push(`${url}: ${p}`);
      };
      for (const url of urls) {
        await visit(url);
        if (scheme === 'light') for (const href of await internalLinks(page)) if (!linked.has(href)) linked.set(href, url);
      }
      const unseen = [...linked.keys()].filter((href) => !urls.includes(href));
      for (const href of unseen) {
        const before = problems.length;
        await visit(href);
        for (let i = before; i < problems.length; i++) problems[i] += ` (linked from ${linked.get(href)})`;
      }
      if (scheme === 'light') expect(linked.size).toBeGreaterThan(100);
      expect([...problems, ...errors]).toEqual([]);
    });
  }
}

const AXE_PAGES = [
  '/', '/welcome', '/learn', '/learn/1', '/learn/1/cheat-sheet', '/learn/1/1', '/learn/1/1/hook', '/learn/1/1/concept',
  '/learn/1/1/interactive', '/learn/1/2/interactive', '/learn/1/3/interactive', '/learn/1/4/interactive', '/learn/1/4/interactive-2',
  '/learn/1/2/evidence', '/learn/1/1/for-you', '/learn/1/1/try-today', '/learn/1/1/takeaways', '/learn/1/1/quiz-1', '/learn/1/1/complete',
  '/practice', '/practice/dosha-clock', '/glossary', '/glossary/dosha', '/search?q=agni', '/cards', '/me', '/sources', '/disclaimer', '/about',
  '/learn/2', '/learn/3', '/learn/2/cheat-sheet', '/learn/3/cheat-sheet', '/learn/2/1/hook', '/learn/2/1/concept', '/learn/2/2/concept',
  '/learn/2/3/concept', '/learn/2/4/concept', '/learn/3/1/concept', '/learn/3/4/concept', '/learn/3/5/concept', '/learn/2/1/interactive',
  '/learn/2/2/interactive', '/learn/2/3/interactive', '/learn/2/4/interactive', '/learn/3/1/interactive', '/learn/3/2/interactive',
  '/learn/3/3/interactive', '/learn/3/4/interactive', '/learn/3/5/interactive', '/learn/3/3/evidence', '/practice/dosha-simulator',
  '/learn/4', '/learn/5', '/learn/4/cheat-sheet', '/learn/5/cheat-sheet', '/learn/4/1/hook', '/learn/4/1/concept', '/learn/4/2/concept',
  '/learn/4/3/concept', '/learn/4/4/concept', '/learn/5/1/hook', '/learn/5/1/concept', '/learn/5/2/concept', '/learn/5/3/concept',
  '/learn/5/4/concept', '/learn/5/4/concept-2', '/learn/4/1/interactive', '/learn/4/2/interactive', '/learn/4/3/interactive',
  '/learn/4/4/interactive', '/learn/5/1/interactive', '/learn/5/2/interactive', '/learn/5/3/interactive', '/learn/5/4/interactive',
  '/learn/5/3/evidence', '/learn/5/4/for-you', '/practice/assessment', '/practice/dosha-profile', '/practice/agni-simulator',
  '/learn/6', '/learn/7', '/learn/6/cheat-sheet', '/learn/7/cheat-sheet', '/learn/6/1/hook', '/learn/6/1/concept', '/learn/6/1/concept-2',
  '/learn/6/1/concept-3', '/learn/6/2/concept', '/learn/6/2/concept-2', '/learn/6/3/concept', '/learn/6/3/concept-2', '/learn/6/4/concept',
  '/learn/6/4/concept-2', '/learn/6/1/interactive', '/learn/6/2/interactive', '/learn/6/3/interactive', '/learn/6/4/interactive',
  '/learn/6/2/evidence', '/learn/6/4/evidence', '/learn/7/1/hook', '/learn/7/1/concept', '/learn/7/1/concept-2', '/learn/7/2/concept',
  '/learn/7/2/concept-2', '/learn/7/3/concept', '/learn/7/3/concept-2', '/learn/7/4/hook', '/learn/7/4/concept', '/learn/7/4/concept-2',
  '/learn/7/1/interactive', '/learn/7/2/interactive', '/learn/7/3/interactive', '/learn/7/4/interactive', '/learn/7/4/interactive-2',
  '/learn/7/1/evidence', '/learn/7/4/evidence', '/learn/7/4/quiz-1', '/learn/8', '/learn/8/1', '/glossary/kriyakala',
  '/learn/8/cheat-sheet', '/learn/8/1/hook', '/learn/8/1/concept', '/learn/8/2/concept', '/learn/8/3/concept', '/learn/8/4/concept',
  '/learn/8/5/concept', '/learn/8/1/interactive', '/learn/8/2/interactive', '/learn/8/3/interactive', '/learn/8/4/interactive',
  '/learn/8/5/interactive', '/learn/8/3/evidence', '/learn/8/5/evidence', '/glossary/rasa',
  '/learn/9', '/learn/9/1', '/learn/9/cheat-sheet', '/learn/9/1/hook', '/learn/9/1/concept', '/learn/9/2/concept', '/learn/9/3/concept',
  '/learn/9/4/concept', '/learn/9/5/concept', '/learn/9/1/interactive', '/learn/9/1/interactive-2', '/learn/9/4/interactive',
  '/learn/9/5/interactive', '/learn/9/5/evidence', '/practice/food-explorer', '/practice/my-plate', '/glossary/satmya',
  '/learn/10', '/learn/10/1', '/learn/10/cheat-sheet', '/learn/10/1/hook', '/learn/10/1/concept', '/learn/10/1/concept-2',
  '/learn/10/2/concept', '/learn/10/2/concept-2', '/learn/10/2/concept-3', '/learn/10/3/concept', '/learn/10/3/concept-2',
  '/learn/10/4/concept', '/learn/10/4/concept-2', '/learn/10/5/concept', '/learn/10/5/concept-2', '/learn/10/1/interactive',
  '/learn/10/2/interactive', '/learn/10/3/interactive', '/learn/10/4/interactive', '/learn/10/5/interactive',
  '/learn/10/5/interactive-2', '/learn/10/4/evidence', '/learn/10/5/evidence', '/practice/combination-checker', '/glossary/samyoga',
  '/learn/11', '/learn/11/1', '/learn/11/cheat-sheet', '/learn/11/1/hook', '/learn/11/1/concept', '/learn/11/1/concept-2',
  '/learn/11/2/concept', '/learn/11/2/concept-2', '/learn/11/3/concept', '/learn/11/3/concept-2', '/learn/11/4/concept',
  '/learn/11/1/interactive', '/learn/11/2/interactive', '/learn/11/3/interactive', '/learn/11/4/interactive',
  '/learn/11/1/evidence', '/learn/11/3/evidence', '/practice/routine-builder', '/glossary/dinacharya',
  '/learn/12', '/learn/12/1', '/learn/12/cheat-sheet', '/learn/12/1/hook', '/learn/12/1/concept', '/learn/12/1/concept-2',
  '/learn/12/2/concept', '/learn/12/2/concept-2', '/learn/12/3/concept', '/learn/12/3/concept-2', '/learn/12/4/concept',
  '/learn/12/4/concept-2', '/learn/12/1/interactive', '/learn/12/2/interactive', '/learn/12/3/interactive',
  '/learn/12/4/interactive', '/learn/12/4/interactive-2', '/learn/12/1/evidence', '/learn/12/3/evidence',
  '/practice/season-wheel', '/glossary/ritu',
  '/learn/13', '/learn/13/1', '/learn/13/cheat-sheet', '/learn/13/1/hook', '/learn/13/2/hook', '/learn/13/3/hook',
  '/learn/13/4/hook', '/learn/13/1/concept', '/learn/13/1/concept-2', '/learn/13/2/concept', '/learn/13/2/concept-2',
  '/learn/13/3/concept', '/learn/13/3/concept-2', '/learn/13/4/concept', '/learn/13/4/concept-2', '/learn/13/1/interactive',
  '/learn/13/2/interactive', '/learn/13/3/interactive', '/learn/13/4/interactive', '/learn/13/2/evidence',
  '/learn/13/4/evidence', '/learn/13/4/for-you', '/practice/guna-mirror', '/glossary/triguna',
  '/learn/14', '/learn/14/1', '/learn/14/cheat-sheet', '/learn/14/1/hook', '/learn/14/2/hook', '/learn/14/3/hook',
  '/learn/14/4/hook', '/learn/14/1/concept', '/learn/14/1/concept-2', '/learn/14/1/concept-3', '/learn/14/2/concept',
  '/learn/14/2/concept-2', '/learn/14/3/concept', '/learn/14/3/concept-2', '/learn/14/3/concept-3', '/learn/14/4/concept',
  '/learn/14/4/concept-2', '/learn/14/1/interactive', '/learn/14/2/interactive', '/learn/14/3/interactive',
  '/learn/14/4/interactive', '/learn/14/1/evidence', '/learn/14/2/evidence', '/learn/14/4/evidence', '/learn/14/4/for-you',
  '/practice/self-marma', '/glossary/marma',
  '/learn/15', '/learn/15/1', '/learn/15/cheat-sheet', '/learn/15/1/hook', '/learn/15/2/hook', '/learn/15/3/hook',
  '/learn/15/4/hook', '/learn/15/5/hook', '/learn/15/1/concept', '/learn/15/1/concept-2', '/learn/15/2/concept',
  '/learn/15/2/concept-2', '/learn/15/3/concept', '/learn/15/3/concept-2', '/learn/15/4/concept', '/learn/15/4/concept-2',
  '/learn/15/5/concept', '/learn/15/5/concept-2', '/learn/15/1/interactive', '/learn/15/2/interactive',
  '/learn/15/3/interactive', '/learn/15/4/interactive', '/learn/15/4/interactive-2', '/learn/15/5/interactive',
  '/learn/15/1/evidence', '/learn/15/4/evidence', '/learn/15/5/evidence', '/learn/15/5/for-you', '/glossary/chakra',
  '/learn/16', '/learn/16/1', '/learn/16/cheat-sheet', '/learn/16/1/hook', '/learn/16/2/hook', '/learn/16/3/hook',
  '/learn/16/4/hook', '/learn/16/5/hook', '/learn/16/1/concept', '/learn/16/1/concept-2', '/learn/16/2/concept',
  '/learn/16/2/concept-2', '/learn/16/3/concept', '/learn/16/3/concept-2', '/learn/16/4/concept', '/learn/16/4/concept-2',
  '/learn/16/5/concept', '/learn/16/5/concept-2', '/learn/16/1/interactive', '/learn/16/2/interactive',
  '/learn/16/3/interactive', '/learn/16/4/interactive', '/learn/16/5/interactive', '/learn/16/1/evidence',
  '/learn/16/2/evidence', '/learn/16/4/evidence', '/learn/16/4/for-you', '/practice/pose-player', '/practice/breath-pacer',
  '/practice/meditation-timer', '/glossary/pranayama',
  '/learn/17', '/learn/17/1', '/learn/17/cheat-sheet', '/learn/17/1/hook', '/learn/17/2/hook', '/learn/17/3/hook',
  '/learn/17/4/hook', '/learn/17/5/hook', '/learn/17/1/concept', '/learn/17/1/concept-2', '/learn/17/2/concept',
  '/learn/17/2/concept-2', '/learn/17/3/concept', '/learn/17/3/concept-2', '/learn/17/4/concept',
  '/learn/17/4/concept-2', '/learn/17/5/concept', '/learn/17/5/concept-2', '/learn/17/1/interactive',
  '/learn/17/2/interactive', '/learn/17/3/interactive', '/learn/17/4/interactive', '/learn/17/5/interactive',
  '/learn/17/1/evidence', '/learn/17/3/evidence', '/learn/17/5/evidence', '/learn/17/3/for-you',
  '/practice/herb-cards', '/glossary/triphala',
  '/learn/18', '/learn/18/1', '/learn/18/cheat-sheet', '/learn/18/1/hook', '/learn/18/2/hook', '/learn/18/3/hook',
  '/learn/18/4/hook', '/learn/18/1/concept', '/learn/18/1/concept-2', '/learn/18/2/concept', '/learn/18/2/concept-2',
  '/learn/18/3/concept', '/learn/18/3/concept-2', '/learn/18/4/concept', '/learn/18/4/concept-2', '/learn/18/1/interactive',
  '/learn/18/2/interactive', '/learn/18/3/interactive', '/learn/18/4/interactive', '/learn/18/1/evidence',
  '/learn/18/2/evidence', '/learn/18/3/evidence', '/learn/18/4/evidence', '/learn/18/3/for-you',
  '/practice/kitchari-builder', '/glossary/panchakarma',
  '/learn/19', '/learn/19/1', '/learn/19/cheat-sheet', '/learn/19/1/hook', '/learn/19/2/hook', '/learn/19/3/hook',
  '/learn/19/4/hook', '/learn/19/1/concept', '/learn/19/1/concept-2', '/learn/19/2/concept', '/learn/19/2/concept-2',
  '/learn/19/3/concept', '/learn/19/3/concept-2', '/learn/19/4/concept', '/learn/19/4/concept-2', '/learn/19/1/interactive',
  '/learn/19/2/interactive', '/learn/19/3/interactive', '/learn/19/4/interactive', '/learn/19/4/interactive-2',
  '/learn/19/1/evidence', '/learn/19/2/evidence', '/learn/19/3/evidence', '/learn/19/4/evidence', '/learn/19/2/for-you',
  '/certificate', '/glossary/svasthavritta',
];

for (const scheme of ['light', 'dark'] as const) {
  test(`accessibility (axe, WCAG 2.1 AA) on the main pages (${scheme})`, async ({ page, context }) => {
    test.setTimeout(600_000);
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    await seed(context, { settings: { skipAhead: true } });
    const found: string[] = [];
    for (const url of AXE_PAGES) {
      await page.goto(url);
      await page.waitForLoadState('networkidle');
      // @axe-core/playwright types against its own copy of playwright-core; the page is the same object.
      const { violations } = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      for (const v of violations) found.push(`${url}: ${v.id} (${v.impact}) ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
    }
    expect(found).toEqual([]);
  });
}

for (const module of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17]) {
  test(`the Module ${module} cheat sheet prints on one page (A4 and Letter)`, async ({ page, context }) => {
    await seed(context);
    await page.goto(`/learn/${module}/cheat-sheet`);
    await page.waitForLoadState('networkidle');
    await page.emulateMedia({ media: 'print' });
    for (const format of ['A4', 'Letter'] as const) {
      const pdf = await page.pdf({ format, printBackground: true });
      const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length;
      expect(pages, `${format} pages`).toBe(1);
    }
  });
}

test('the Module 4 cheat sheet with a saved result still prints on one page', async ({ page, context }) => {
  await seed(context, { profile: { results: RESULTS } });
  await page.goto('/learn/4/cheat-sheet');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('main')).toContainText('Pitta-Kapha');
  await page.emulateMedia({ media: 'print' });
  for (const format of ['A4', 'Letter'] as const) {
    const pdf = await page.pdf({ format, printBackground: true });
    const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length;
    expect(pages, `${format} pages`).toBe(1);
  }
});

test('the Module 9 cheat sheet with a saved result prints on one page, and My Foods on a page of its own', async ({ page, context }) => {
  await seed(context, { profile: { results: { prakriti: RESULTS.prakriti }, diet: 'vegetarian' } });
  await page.goto('/learn/9/cheat-sheet');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('.sheet-foods').first()).toContainText('Built for Pitta and Kapha');
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.sheet-own-page')).toBeVisible();
  for (const format of ['A4', 'Letter'] as const) {
    const pdf = await page.pdf({ format, printBackground: true });
    const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length;
    expect(pages, `${format} pages`).toBe(2);
  }
});

test('the Module 11 cheat sheet with a saved routine and wind-down still prints on one page', async ({ page, context }) => {
  const at = ['06:00', '06:05', '06:10', '06:20', '06:25', '06:35', '06:50', '07:15', '07:35', '08:00', '12:00', '12:30', '19:00', '19:30', '21:30', '22:10', '22:30'];
  const ids = ['wake', 'water', 'elimination', 'teeth', 'nasya', 'oil-pulling', 'abhyanga', 'exercise', 'bath', 'breakfast', 'lunch', 'walk-lunch', 'dinner', 'walk-dinner', 'wind-down', 'foot-massage', 'sleep'];
  const routine = { items: ids.map((id, i) => ({ id, at: at[i] })), focus: ['wake', 'abhyanga', 'wind-down'], savedAt: '2026-12-08' };
  await seed(context, { profile: { routine, windDown: ['screens-off', 'dim-lights', 'shower', 'warm-drink', 'foot-massage', 'read', 'breathe'] } });
  await page.goto('/learn/11/cheat-sheet');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('.sheet-routine-list li')).toHaveCount(17);
  await expect(page.locator('.sheet-wind-down')).toContainText('Slow breathing');
  await page.emulateMedia({ media: 'print' });
  for (const format of ['A4', 'Letter'] as const) {
    const pdf = await page.pdf({ format, printBackground: true });
    const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length;
    expect(pages, `${format} pages`).toBe(1);
  }
});

test('the Module 13 cheat sheet with a saved result and three practices still prints on one page', async ({ page, context }) => {
  await seed(context, { profile: { results: RESULTS }, settings: { skipAhead: true } });
  await page.goto('/learn/13/4/interactive');
  for (const name of ['Five quiet minutes before breakfast', 'Two hours a week outdoors', 'Three breaths before answering in anger']) {
    await page.getByLabel(name).check();
  }
  await page.getByRole('button', { name: 'Add to my habits' }).click();
  await page.goto('/learn/13/cheat-sheet');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('.sheet-mind li')).toHaveCount(3);
  await page.emulateMedia({ media: 'print' });
  for (const format of ['A4', 'Letter'] as const) {
    const pdf = await page.pdf({ format, printBackground: true });
    const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length;
    expect(pages, `${format} pages`).toBe(1);
  }
});

test('the Module 16 cheat sheet with a saved result lists the sequence and still prints on one page', async ({ page, context }) => {
  await seed(context, { profile: { results: RESULTS } });
  await page.goto('/learn/16/cheat-sheet');
  await page.waitForLoadState('networkidle');
  const mine = page.locator('.sheet-practice');
  await expect(mine.locator('h2')).toHaveText('Your practice: Pitta');
  await expect(mine).toContainText('Sequence: Cooling');
  await expect(mine.locator('ol li')).toHaveCount(13);
  await expect(mine).toContainText('Sun Salutation pace: Moderate, 4 s');
  await expect(mine.locator('ul').first().locator('li')).toHaveText(['Cooling breath', 'Alternate-nostril breathing', 'Humming bee breath', 'Slow breathing']);
  await page.emulateMedia({ media: 'print' });
  for (const format of ['A4', 'Letter'] as const) {
    const pdf = await page.pdf({ format, printBackground: true });
    const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length;
    expect(pages, `${format} pages`).toBe(1);
  }
});

test('the Module 17 cheat sheet prints one kept spice in place, and a longer kitchen pharmacy on a page of its own', async ({ page, context }) => {
  await seed(context, { profile: { results: RESULTS, pharmacy: ['turmeric'] } });
  await page.goto('/learn/17/cheat-sheet');
  await page.waitForLoadState('networkidle');
  const mine = page.locator('.sheet-practice').first();
  await expect(mine.locator('h2')).toHaveText('My kitchen pharmacy');
  await expect(mine.locator('.sheet-pharmacy li')).toHaveText([/^Turmeric: Turmeric and curcumin supplements have injured the liver/]);
  await expect(mine.locator('ul').last().locator('li')).toHaveText(['Cumin', 'Coriander seed', 'Fennel seed']);
  const pages = async () => {
    await page.emulateMedia({ media: 'print' });
    const counts: number[] = [];
    for (const format of ['A4', 'Letter'] as const) {
      const pdf = await page.pdf({ format, printBackground: true });
      counts.push((pdf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length);
    }
    await page.emulateMedia({ media: 'screen' });
    return counts;
  };
  expect(await pages()).toEqual([1, 1]);
  // Every spice and herb kept: the sheet still fits on its page, and the pharmacy prints on a second page.
  const all = ['ashwagandha', 'shatavari', 'brahmi', 'tulsi', 'guduchi', 'amalaki', 'yashtimadhu', 'haritaki', 'bibhitaki', 'neem', 'manjishtha',
    'arjuna', 'turmeric', 'cumin', 'coriander', 'fennel', 'fenugreek', 'ajwain', 'black-pepper', 'dry-ginger', 'cardamom', 'long-pepper', 'cinnamon',
    'clove', 'hing'];
  await page.evaluate((ids) => {
    const saved = JSON.parse(localStorage.getItem('svastha:profile')!);
    saved.state.pharmacy = ids;
    localStorage.setItem('svastha:profile', JSON.stringify(saved));
  }, all);
  await page.reload();
  await page.waitForLoadState('networkidle');
  await expect(page.locator('.sheet-pharmacy').first().locator('li')).toHaveCount(25);
  await expect(page.locator('.print-only .sheet-own-page .sheet-pharmacy li')).toHaveCount(25);
  expect(await pages()).toEqual([2, 2]);
});

test('the Module 18 cheat sheet prints on one page, and my reset and rejuvenation on a page of its own', async ({ page, context }) => {
  await seed(context, { profile: { diet: 'vegan' }, settings: { skipAhead: true } });
  const pages = async () => {
    await page.emulateMedia({ media: 'print' });
    const counts: number[] = [];
    for (const format of ['A4', 'Letter'] as const) {
      const pdf = await page.pdf({ format, printBackground: true });
      counts.push((pdf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length);
    }
    await page.emulateMedia({ media: 'screen' });
    return counts;
  };
  // Nothing of the learner's yet: the block asks for the assessment on screen, and prints nothing.
  await page.goto('/learn/18/cheat-sheet');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('.sheet-reset').first()).toContainText('Take the dosha assessment');
  await expect(page.locator('.print-only .sheet-reset')).toHaveCount(0);
  expect(await pages()).toEqual([1, 1]);
  // Two habits ticked today in the Rasayana Wheel, and a saved result.
  await page.goto('/learn/18/4/interactive');
  for (const name of ['In bed by about ten, for seven hours or more', 'Time with someone you love']) {
    await page.getByRole('group', { name }).locator('.is-today input').check();
  }
  await expect(page.locator('.wheel-meter [role="status"]')).toContainText('2 ticks this week');
  await page.evaluate((results) => {
    const saved = JSON.parse(localStorage.getItem('svastha:profile')!);
    saved.state.results = results;
    localStorage.setItem('svastha:profile', JSON.stringify(saved));
  }, RESULTS);
  await page.goto('/learn/18/cheat-sheet');
  await page.waitForLoadState('networkidle');
  const mine = page.locator('.sheet-reset').first();
  await expect(mine.locator('h2')).toHaveText('My reset and rejuvenation');
  await expect(mine.locator('.label').first()).toHaveText('Your kitchari for Pitta · Vegan');
  await expect(mine.locator('.sheet-kitchari li').first()).toHaveText(/^The pot: Half a cup of split yellow mung dal · /);
  await expect(mine.locator('.sheet-kitchari li').nth(1)).toHaveText('Fat: Two teaspoons of coconut oil');
  await expect(mine.locator('.sheet-kitchari li').last()).toHaveText('Through the day: CCF tea, warm or at room temperature');
  await expect(mine.locator('ul').last().locator('li')).toHaveText([
    'In bed by about ten, for seven hours or more: 1 of 7 days',
    'Time with someone you love: 1 of 7 days',
  ]);
  await expect(page.locator('.print-only .sheet-own-page .sheet-foot')).toHaveCount(1);
  expect(await pages()).toEqual([2, 2]);
});

test('the Module 19 cheat sheet prints on one page, and my plan on a page of its own', async ({ page, context }) => {
  test.setTimeout(120_000);
  await seed(context, { profile: { name: 'Asha', diet: 'vegetarian', results: RESULTS }, settings: { skipAhead: true } });
  const pages = async () => {
    await page.emulateMedia({ media: 'print' });
    const counts: number[] = [];
    for (const format of ['A4', 'Letter'] as const) {
      const pdf = await page.pdf({ format, printBackground: true });
      counts.push((pdf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length);
    }
    await page.emulateMedia({ media: 'screen' });
    return counts;
  };
  // Before the plan is saved, the general plan prints after the sheet, with a way to make it yours on screen.
  await page.goto('/learn/19/cheat-sheet');
  await page.waitForLoadState('networkidle');
  const mine = page.locator('.no-print .sheet-plan');
  await expect(mine.locator('h2')).toHaveText('My plan');
  await expect(mine).toContainText('Your full plan prints here');
  await expect(page.locator('.print-only .sheet-plan')).toHaveCount(1);
  expect(await pages()).toEqual([2, 2]);
  // As full as a plan gets: every starter habit and one of the learner's own, an anchor and a long intention.
  await page.goto('/learn/19/3/interactive');
  await page.locator('.habit-starters').waitFor();
  const adds = page.getByRole('button', { name: /^Add: / });
  while (await adds.count()) await adds.first().click();
  await page.getByLabel('Your own habit').fill('A ten-minute walk after dinner, every day of the week');
  await page.getByRole('button', { name: 'Add my habit' }).click();
  const first = page.locator('.habit-card').first();
  await first.locator('.habit-anchor summary').click();
  await first.getByLabel('After I…').fill('finish breakfast and wash my bowl');
  await first.getByLabel('After I…').press('Enter');
  await page.goto('/learn/19/2/interactive');
  await page.getByLabel('My intention').fill('To sleep by ten and wake rested, and to cook at home five days a week');
  await page.goto('/learn/19/cheat-sheet');
  await page.waitForLoadState('networkidle');
  const printed = page.locator('.print-only .sheet-plan');
  await expect(printed).toContainText('For Asha · Built for Vata, in');
  await expect(printed.locator('.plan-intention')).toHaveText('My intention To sleep by ten and wake rested, and to cook at home five days a week');
  await expect(printed.locator('.plan-menu-table tbody tr')).toHaveCount(7);
  await expect(printed.locator('.plan-habits li')).toHaveCount(9);
  await expect(printed.locator('.plan-habits li').first()).toContainText('After I finish breakfast and wash my bowl');
  await expect(printed.locator('.sheet-foot')).toHaveCount(2);
  expect(await pages()).toEqual([2, 2]);
  // A section hidden in the generator is left out of the printed plan too.
  await page.goto('/learn/19/2/interactive');
  await page.getByRole('checkbox', { name: 'Seven days of meals' }).uncheck();
  await page.goto('/learn/19/cheat-sheet');
  await page.waitForLoadState('networkidle');
  await expect(page.locator('.print-only .sheet-plan h3')).toHaveText(['Daily routine', 'Practices', /This season: /, 'Habits']);
  await expect(page.locator('.print-only .plan-menu-table')).toHaveCount(0);
  expect(await pages()).toEqual([2, 2]);
});

test('on a wide screen the top bar keeps its height on a short page', async ({ page, context }) => {
  await seed(context);
  await page.setViewportSize({ width: 1280, height: 900 });
  for (const url of ['/search', '/learn']) {
    await page.goto(url);
    await page.waitForLoadState('networkidle');
    const height = await page.locator('.topbar').evaluate((el) => el.getBoundingClientRect().height);
    expect(height, url).toBeLessThan(80);
  }
});

test('accessibility of interactive states: feedback, open panels, popover, dialog', async ({ page, context }) => {
  test.setTimeout(900_000);
  await seed(context, { settings: { skipAhead: true } });
  const found: string[] = [];
  const axe = async (label: string) => {
    const { violations } = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    for (const v of violations) found.push(`${label}: ${v.id} (${v.impact}) ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
  };
  const states: [string, string, () => Promise<void>][] = [
    ['quiz feedback', '/learn/1/1/quiz-1', async () => { await answerQuestion(page); await page.locator('.quiz-feedback').waitFor(); }],
    ['kitchen panel', '/learn/1/1/interactive', async () => { await page.locator('.kitchen-item').first().click(); await page.locator('.ix-panel').waitFor(); }],
    ['timeline leaf', '/learn/1/2/interactive', async () => { await page.locator('.leaf-head').first().click(); await page.locator('.leaf-body:visible').first().waitFor(); }],
    ['mandala part', '/learn/1/3/interactive', async () => { await page.locator('.mandala-parts button').first().click(); await page.locator('.ix-panel').waitFor(); }],
    ['tripod slider', '/learn/1/4/interactive', async () => { await page.locator('input[type=range]').first().fill('1'); }],
    ['term popover', '/learn/1/1/concept', async () => { await page.locator('button.term').first().click(); await page.locator('.term-pop').waitFor(); }],
    ['erase dialog', '/me', async () => { await page.getByRole('button', { name: 'Erase all my data' }).click(); await page.getByRole('dialog').waitFor(); }],
    ['chai step and senses', '/learn/2/1/interactive', async () => {
      await page.locator('.step-btn').first().click();
      await page.locator('.match-set select').first().selectOption({ index: 2 });
      await page.locator('.match-mark .icon').first().waitFor();
    }],
    ['guna sliders matched', '/learn/2/2/interactive', async () => { await page.getByRole('button', { name: /Try heavy/ }).click(); await page.locator('.gs-results').waitFor(); }],
    ['rebalance remedy', '/learn/2/3/interactive', async () => { await page.locator('.choice-btn').first().click(); await page.locator('.verdict').waitFor(); }],
    ['combiner dosha', '/learn/2/4/interactive', async () => {
      await page.locator('.element-btn').nth(0).click();
      await page.locator('.element-btn').nth(1).click();
      await page.locator('#combiner-result .dosha-word').waitFor();
    }],
    ['signs sort answer', '/learn/3/2/interactive', async () => { await page.getByRole('button', { name: 'Out of balance' }).click(); await page.locator('.sign-card .quiz-feedback').waitFor(); }],
    ['body map seat', '/learn/3/4/interactive', async () => {
      await page.getByRole('button', { name: 'Sub-doshas' }).click();
      await page.locator('.place-btn').nth(3).click();
      await page.locator('.bm-subs').waitFor();
    }],
    ['body map find', '/learn/3/4/interactive', async () => {
      await page.getByRole('button', { name: 'Find it' }).click();
      await page.locator('.place-btn').first().click();
      await page.locator('.bodymap-panel .quiz-feedback').waitFor();
    }],
    ['simulator preset', '/learn/3/5/interactive', async () => { await page.locator('.sim-presets .chip-btn').first().click(); await page.locator('.meter-pushes').first().waitFor(); }],
    ['type portrait', '/learn/4/1/interactive', async () => { await page.getByRole('button', { name: 'Pitta-Kapha type' }).click(); await page.locator('.portrait').waitFor(); }],
    ['nature to now', '/learn/4/2/interactive', async () => { await page.locator('#nature-when').fill('2'); await page.locator('.ix-panel-title').waitFor(); }],
    ['assessment page', '/learn/4/3/interactive', async () => {
      await page.getByRole('button', { name: 'Begin' }).first().click();
      await page.locator('.assess-q input[type=radio]').first().check();
    }],
    ['fires faltering', '/learn/5/1/interactive', async () => {
      await page.getByRole('button', { name: /Fire of blood/ }).click();
      await page.getByLabel('Let the digestive fire falter').check();
      await page.locator('.fire-panel dt').nth(2).waitFor();
    }],
    ['agni preset', '/learn/5/2/interactive', async () => { await page.getByRole('button', { name: 'Sunday feast' }).click(); await page.locator('.agni-moved li').first().waitFor(); }],
    ['ama day edited', '/learn/5/3/interactive', async () => { await page.locator('#ama-0-dinner').selectOption('heavy'); await page.locator('#ama-0-at').selectOption({ index: 3 }); }],
    ['toolkit habit added', '/learn/5/4/interactive', async () => {
      await page.getByRole('button', { name: 'Slow', exact: true }).click();
      await page.locator('.toolkit-habits button').first().click();
      await page.locator('.toolkit-habits .added').first().waitFor();
    }],
    ['cascade tissue', '/learn/6/1/interactive', async () => {
      await page.getByRole('button', { name: 'Pigeons at the threshing floor' }).click();
      await page.getByRole('button', { name: /^Bone/ }).click();
      await expect(page.locator('.fire-panel .fire-title')).toContainText('Bone');
    }],
    ['urge answered', '/learn/6/2/interactive', async () => { await page.locator('.urge-choice').first().click(); await page.locator('.urge-card .quiz-feedback').waitFor(); }],
    ['channel blocked', '/learn/6/3/interactive', async () => { await page.getByRole('button', { name: 'Block', exact: true }).click(); await expect(page.locator('.fire-panel .fire-title')).toContainText('Blockage'); }],
    ['ojas reasons', '/learn/6/4/interactive', async () => {
      await page.getByLabel('Seven or more hours of sleep').check();
      await page.getByLabel('An angry quarrel').check();
      await page.locator('.ojas-reasons li').nth(1).waitFor();
    }],
    ['scrubber stage 4', '/learn/7/1/interactive', async () => { await page.locator('#scrub-stage').fill('4'); await expect(page.locator('.zone-badge')).toHaveText('Professional care'); }],
    ['radar saved', '/learn/7/2/interactive', async () => {
      await page.getByLabel('Wind or bloating').check();
      await page.getByLabel('Acid or heartburn').check();
      // The second pass finds this week already saved.
      const save = page.getByRole('button', { name: /this week$/ });
      if (await save.isEnabled()) await save.click();
      await page.locator('.radar-history li').first().waitFor();
    }],
    ['walk-through visit', '/learn/7/3/interactive', async () => { await page.getByRole('button', { name: 'Card 9: The visit' }).click(); await page.locator('.walk-steps').waitFor(); }],
    ['pulse counting', '/learn/7/4/interactive', async () => {
      await page.getByRole('button', { name: 'Kapha' }).click();
      await page.getByRole('button', { name: 'Start 30 seconds' }).click();
      await page.locator('.pulse-timer').waitFor();
    }],
    ['tongue coating', '/learn/7/4/interactive-2', async () => {
      await page.getByRole('button', { name: 'Coatings' }).click();
      await page.getByLabel('A yellowish coating').check();
      await expect(page.locator('.tongue-panel .fire-title')).toHaveText('A yellowish coating');
    }],
    ['clock at midnight', '/learn/10/1/interactive', async () => {
      await page.getByRole('slider', { name: 'Time on the clock' }).fill('0');
      await expect(page.locator('.clock-ix-period h3')).toHaveText('Pitta night');
    }],
    ['planner with flags', '/learn/10/2/interactive', async () => {
      await page.getByLabel('I go to sleep at').fill('01:00');
      await page.locator('.planner-flags li').first().waitFor();
    }],
    ['factor wheel judged and fixed', '/learn/10/3/interactive', async () => {
      await page.getByRole('group', { name: 'Nature' }).getByRole('button', { name: 'A strike' }).click();
      await page.getByRole('group', { name: 'Processing' }).getByRole('button', { name: 'Fine' }).click();
      await axe('factor wheel judged');
      await page.getByRole('button', { name: 'Fix this meal' }).click();
      await page.locator('.factors-fixed').waitFor();
    }],
    ['checker smoothie', '/learn/10/4/interactive', async () => {
      await page.getByRole('button', { name: 'Priya’s smoothie' }).click();
      await expect(page.locator('.checker-result .thali-hits li')).toHaveCount(3);
    }],
    ['fasting stop', '/learn/10/5/interactive', async () => {
      await page.getByLabel('I am under 18').check();
      await page.getByRole('button', { name: 'Show me the guide' }).click();
      await page.getByRole('heading', { name: 'Please do not fast' }).waitFor();
    }],
    ['mindful bite running', '/learn/10/5/interactive-2', async () => {
      await page.getByRole('button', { name: 'Start' }).click();
      await page.getByRole('button', { name: 'Next step' }).click();
      await expect(page.locator('.mindful-steps li[aria-current="step"]')).toContainText('Look');
    }],
    ['day vs clock, a change chosen', '/learn/11/1/interactive', async () => {
      // The tool starts from the saved bedtime, which an earlier state set to 1 am: pin a late dinner first.
      await page.getByLabel('I fall asleep at').fill('22:30');
      await page.getByLabel('I finish dinner at').fill('21:00');
      await page.getByLabel('Finish dinner three hours before bed').check();
      await page.locator('.dvc-choose :is(.btn, .added)').first().waitFor();
    }],
    ['abhyanga timer', '/learn/11/2/interactive', async () => {
      await page.getByLabel('None of these apply to me').check();
      await page.getByRole('button', { name: 'Continue' }).click();
      await page.getByRole('button', { name: 'Start the timer' }).click();
      await page.getByRole('button', { name: 'Pause' }).click();
      await page.getByRole('button', { name: 'Next step' }).click();
      await expect(page.locator('.mindful-steps li[aria-current="step"]')).toContainText('Ears and face');
    }],
    ['wind-down flagged', '/learn/11/3/interactive', async () => {
      await page.getByRole('button', { name: 'Remove Screens off and out of the bedroom' }).click();
      await page.locator('.planner-flags li').first().waitFor();
    }],
    ['routine builder for Vata', '/learn/11/4/interactive', async () => {
      await page.getByRole('group', { name: 'Suggest a routine for' }).getByRole('button', { name: 'Vata' }).click();
      await page.getByRole('button', { name: 'Use this suggestion' }).click();
      await page.locator('.rb-dosha').first().waitFor();
    }],
    ['season wheel on another season', '/learn/12/1/interactive', async () => {
      await page.getByRole('button', { name: 'Next season' }).click();
      await page.getByRole('button', { name: 'Next season' }).click();
      await page.locator('.sw-card').waitFor();
    }],
    ['dosha tides in the rains', '/learn/12/2/interactive', async () => {
      await page.getByRole('slider', { name: 'Time of year' }).fill('13');
      await expect(page.locator('.tides-when')).toContainText('The rains');
    }],
    ['seasonal menus, a dish picked', '/learn/12/3/interactive', async () => {
      await page.getByLabel('Suits').selectOption('pitta');
      await page.getByRole('group', { name: 'Cooking' }).getByRole('button', { name: 'Global' }).click();
      await page.locator('.season-dish button').first().click();
      await page.locator('.season-dish.picked').waitFor();
    }],
    ['junction planner, all four done', '/learn/12/4/interactive', async () => {
      for (const box of await page.locator('.jp-steps input[type="checkbox"]').all()) await box.check();
      await expect(page.locator('.jp-progress')).toContainText('All four quarters done');
    }],
    ['seasons of a life at 65', '/learn/12/4/interactive-2', async () => {
      await page.getByRole('slider', { name: 'Age' }).fill('65');
      await expect(page.locator('.life-dosha')).toContainText('Turning from Pitta to Vata');
    }],
    ['guna dial on the last scene', '/learn/13/1/interactive', async () => {
      await page.getByRole('slider', { name: 'Scene' }).fill('7');
      await expect(page.locator('.gd-title')).toHaveText('Teaching a child to ride a bike');
    }],
    ['guna mirror with the result and the care note', '/learn/13/2/interactive', async () => {
      for (const group of await page.locator('.mirror-list fieldset').all()) await group.getByRole('radio', { name: 'Often', exact: true }).check();
      await page.getByRole('button', { name: 'Show my mirror' }).click();
      await page.locator('.mirror-result .safety').waitFor();
    }],
    ['three bowls, right then wrong', '/learn/13/3/interactive', async () => {
      const card = page.locator('.bowls-card');
      await card.getByRole('button', { name: 'Sattvic', exact: true }).click();
      await card.locator('.sort-feedback.right').waitFor();
      await axe('three bowls right');
      await card.getByRole('button', { name: 'Next', exact: true }).click();
      await card.getByRole('button', { name: 'Tamasic', exact: true }).click();
      await card.locator('.sort-feedback.wrong').waitFor();
    }],
    ['sattva planner, three chosen', '/learn/13/4/interactive', async () => {
      for (const name of ['Five quiet minutes before breakfast', 'Two hours a week outdoors', 'One kind act a day']) await page.getByLabel(name).check();
      await expect(page.locator('.sp-head [role=status]')).toHaveText('3 of 3 chosen');
    }],
    ['vayu directions on vyana, breathing', '/learn/14/1/interactive', async () => {
      await page.getByRole('button', { name: 'Vyana', exact: true }).click();
      await page.getByRole('button', { name: 'Begin four breaths' }).click();
      await expect(page.locator('.vayu-phase')).toContainText('Breath 1 of 4');
    }],
    ['nadi check answered and logged', '/learn/14/2/interactive', async () => {
      await page.getByRole('button', { name: 'Right', exact: true }).click();
      await page.locator('.nadi-result').waitFor();
      await expect(page.locator('.nadi-log li')).toHaveCount(1);
    }],
    ['marma layer: the head by vessel, counted by effect', '/learn/14/3/interactive', async () => {
      await page.getByRole('group', { name: 'Region' }).getByRole('button', { name: 'Head and neck' }).click();
      await page.getByRole('group', { name: 'Structure' }).getByRole('button', { name: 'Vessel' }).click();
      await page.getByRole('group', { name: 'Count all 107 by' }).getByRole('button', { name: 'Effect' }).click();
      await expect(page.locator('.marma-total')).toHaveText('107 points');
    }],
    ['self-marma: ask first', '/learn/14/4/interactive', async () => {
      await page.getByLabel(/bleeding disorder/).check();
      await page.getByRole('button', { name: 'Continue' }).click();
      await page.getByRole('heading', { name: 'Ask your doctor first' }).waitFor();
    }],
    ['self-marma routine under way', '/learn/14/4/interactive', async () => {
      await page.getByLabel('None of these apply to me').check();
      await page.getByRole('button', { name: 'Continue' }).click();
      await page.getByRole('button', { name: 'Start the timer' }).click();
      await page.getByRole('button', { name: 'Pause' }).click();
      await page.getByRole('button', { name: 'Next step' }).click();
      await expect(page.locator('.mindful-steps li[aria-current="step"]')).toContainText('Web of the thumb');
    }],
    ['chakra explorer: modern view on vishuddha', '/learn/15/1/interactive', async () => {
      await page.getByRole('button', { name: 'Modern', exact: true }).click();
      await page.getByRole('button', { name: '5 Vishuddha' }).click();
      await expect(page.locator('.chakra-panel')).toContainText('Throat chakra');
    }],
    ['chakra explorer: the crown, of the upper four', '/learn/15/3/interactive', async () => {
      await page.getByRole('button', { name: '7 Sahasrara' }).click();
      await expect(page.locator('.chakra-panel')).toContainText('A thousand');
    }],
    ['energy rising at the heart', '/learn/15/4/interactive', async () => {
      const ix = page.locator('.rising-ix');
      for (let i = 0; i < 4; i++) await ix.getByRole('button', { name: 'Next', exact: true }).click();
      await expect(ix.locator('.rising-text')).toContainText('Anahata');
    }],
    ['correspondences by body zone, at the heart', '/learn/15/4/interactive-2', async () => {
      await page.getByRole('button', { name: 'Body zone' }).click();
      await page.getByRole('button', { name: '4 Anahata' }).click();
      await expect(page.locator('.matrix-table tr.on')).toContainText('Kapha');
    }],
    ['chakra meditation under way', '/learn/15/5/interactive', async () => {
      await page.getByRole('button', { name: 'Start', exact: true }).click();
      await page.getByRole('button', { name: 'Pause' }).click();
      await page.getByRole('button', { name: 'Next step' }).click();
      await expect(page.locator('.mindful-steps li[aria-current="step"]')).toContainText('Base of the spine');
    }],
    ['warrior the kapha way, three stances compared', '/learn/16/1/interactive', async () => {
      await page.getByRole('group', { name: 'Practise it the way of' }).getByRole('button', { name: 'Kapha' }).click();
      await page.getByRole('button', { name: 'Compare the three stances' }).click();
      await page.locator('.ptw-compare').waitFor();
    }],
    ['sun salutation step by step, at the lunge', '/learn/16/2/interactive', async () => {
      await page.getByRole('group', { name: 'Mode' }).getByRole('button', { name: 'Step by step' }).click();
      await page.getByRole('button', { name: 'Position 4: Equestrian Pose.' }).click();
      await expect(page.locator('.sn-dots button[aria-current="step"]')).toHaveText('4');
    }],
    ['pose player under way', '/learn/16/3/interactive', async () => {
      await page.getByRole('button', { name: 'Start', exact: true }).click();
      await page.getByRole('button', { name: 'Pause' }).click();
      await page.getByRole('button', { name: 'Next pose' }).click();
      await expect(page.locator('.mindful-steps li[aria-current="step"]')).toContainText('Cat and Cow');
    }],
    ['breath pacer: alternate nostrils, paused', '/learn/16/4/interactive', async () => {
      await page.getByRole('button', { name: 'Alternate-nostril breathing' }).click();
      await page.getByRole('button', { name: 'Start', exact: true }).click();
      await page.getByRole('button', { name: 'Pause' }).click();
      await page.locator('.bp-nose').waitFor();
    }],
    ['breath pacer: skull-shining breath, not today', '/learn/16/4/interactive', async () => {
      await page.getByRole('button', { name: 'Skull-shining breath' }).click();
      await page.getByLabel('I have eaten in the past two hours').check();
      await page.getByRole('button', { name: 'Continue' }).click();
      await page.getByRole('button', { name: 'Answer again' }).waitFor();
    }],
    ['meditation timer, paused', '/learn/16/5/interactive', async () => {
      await page.getByRole('button', { name: 'Candle gazing' }).click();
      await page.getByLabel('Play the bells aloud').uncheck();
      await page.getByRole('button', { name: 'Start', exact: true }).click();
      await page.getByRole('button', { name: 'Pause' }).click();
      await page.getByRole('button', { name: 'Resume' }).waitFor();
    }],
    ['read the label, a part that is fine and every red flag shown', '/learn/17/1/interactive', async () => {
      await page.locator('.product-part', { hasText: 'Withania somnifera' }).click();
      await page.getByRole('button', { name: 'Show every red flag' }).click();
      await expect(page.locator('.label-tally')).toHaveText('You found all six red flags.');
    }],
    ['spice rack, turmeric open and kept', '/learn/17/2/interactive', async () => {
      await page.getByRole('button', { name: 'Turmeric', exact: true }).click();
      // Kept in the light pass already when the dark pass comes round: add it only if it is not in the pharmacy yet.
      const add = page.getByRole('button', { name: 'Add to my kitchen pharmacy' });
      await page.getByRole('button', { name: /^(Add to my kitchen pharmacy|Remove from my pharmacy)$/ }).waitFor();
      if (await add.isVisible()) await add.click();
      await expect(page.locator('.herb-kept')).toHaveText('In your kitchen pharmacy');
    }],
    ['herb cards, ashwagandha turned over', '/learn/17/3/interactive', async () => {
      await page.getByRole('button', { name: /^Turn over\s*: Ashwagandha$/ }).click();
      await page.getByRole('article', { name: 'Back of the card for Ashwagandha' }).waitFor();
    }],
    ['herb cards, two compared', '/learn/17/4/interactive', async () => {
      await page.getByRole('button', { name: 'Compare two' }).click();
      await page.locator('.herb-compare-table').waitFor();
    }],
    ['formula builder, a ratio of your own, taken with honey', '/learn/17/5/interactive', async () => {
      await page.getByRole('button', { name: 'More of Haritaki' }).click();
      await page.getByRole('group', { name: 'Taken with' }).getByRole('button', { name: 'Honey' }).click();
      await page.getByRole('button', { name: 'Back to the classic ratio' }).waitFor();
    }],
    ['which path, two sorted and one of them wrong', '/learn/18/1/interactive', async () => {
      const sort = (item: RegExp, path: string) =>
        page.getByRole('group', { name: item }).getByRole('button', { name: path }).click();
      await sort(/^Warm, freshly cooked meals/, 'Safe at home');
      await sort(/^Drinking salt water/, 'Safe at home');
      await expect(page.locator('.which-tally')).toHaveText('1 right of 2 sorted, 10 to go');
    }],
    ['which path, every answer shown', '/learn/18/1/interactive', async () => {
      await page.getByRole('button', { name: 'Show every answer' }).click();
      await page.locator('.which-rule').waitFor();
    }],
    ['panchakarma flow at the main therapy, purging chosen', '/learn/18/2/interactive', async () => {
      await page.getByRole('navigation', { name: 'Steps of a course' }).getByRole('button', { name: 'The main therapy' }).click();
      await page.getByRole('group', { name: 'The five actions' }).getByRole('button', { name: 'Purging' }).click();
      await expect(page.locator('.flow-therapy-name')).toContainText('Purging');
    }],
    ['kitchari for kapha, the jain way, for three days', '/learn/18/3/interactive', async () => {
      await page.getByRole('group', { name: 'Your dosha' }).getByRole('button', { name: /^Kapha/ }).click();
      await page.getByRole('group', { name: 'How you eat' }).getByRole('button', { name: 'Jain' }).click();
      await page.getByRole('group', { name: 'How many days' }).getByRole('button', { name: '3 days' }).click();
      await expect(page.locator('.kitchari-card h3')).toHaveText('Kitchari for Kapha · Jain');
    }],
    ['rasayana wheel, a habit ticked today', '/learn/18/4/interactive', async () => {
      // Ticked in the light pass already when the dark pass comes round: tick it only if it is not ticked yet.
      const today = page.getByRole('group', { name: 'Time with someone you love' }).locator('.is-today input');
      if (!(await today.isChecked())) await today.check();
      await expect(page.locator('.wheel-listed')).toHaveCount(1);
    }],
  ];
  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    for (const [label, url, act] of states) {
      await page.goto(url);
      await page.waitForLoadState('networkidle');
      await act();
      await axe(`${label} (${scheme})`);
    }
  }
  expect(found).toEqual([]);
});
