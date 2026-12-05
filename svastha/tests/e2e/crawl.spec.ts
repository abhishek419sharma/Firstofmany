import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { answerQuestion, BUILT_LESSONS, lessonPath, layoutProblems, ROUTES, seed, watchErrors } from './helpers';

/** Every page and every folio of every built lesson. */
async function allUrls(page: Page): Promise<string[]> {
  const urls = [...ROUTES];
  for (const id of BUILT_LESSONS) {
    await page.goto(lessonPath(id));
    await page.locator('.folio-toc a').first().waitFor({ state: 'attached' });
    const hrefs = await page.locator('.folio-toc a').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
    urls.push(lessonPath(id), ...hrefs.filter((h) => !urls.includes(h)));
  }
  return urls;
}

for (const scheme of ['light', 'dark'] as const) {
  test(`every page at 375 px (${scheme}): no console errors, no sideways scroll, no raw markup`, async ({ page, context }) => {
    test.setTimeout(240_000);
    await page.emulateMedia({ colorScheme: scheme });
    await seed(context, { profile: { name: 'Asha' }, settings: { skipAhead: true } });
    const errors = watchErrors(page);
    const urls = await allUrls(page);
    expect(urls.length).toBeGreaterThan(80);
    const problems: string[] = [];
    for (const url of urls) {
      await page.goto(url);
      await page.waitForLoadState('networkidle');
      for (const p of await layoutProblems(page)) problems.push(`${url}: ${p}`);
    }
    expect([...problems, ...errors]).toEqual([]);
  });
}

const AXE_PAGES = [
  '/', '/welcome', '/learn', '/learn/1', '/learn/1/cheat-sheet', '/learn/1/1', '/learn/1/1/hook', '/learn/1/1/concept',
  '/learn/1/1/interactive', '/learn/1/2/interactive', '/learn/1/3/interactive', '/learn/1/4/interactive', '/learn/1/4/interactive-2',
  '/learn/1/2/evidence', '/learn/1/1/for-you', '/learn/1/1/try-today', '/learn/1/1/takeaways', '/learn/1/1/quiz-1', '/learn/1/1/complete',
  '/practice', '/practice/dosha-clock', '/glossary', '/glossary/dosha', '/search?q=agni', '/cards', '/me', '/sources', '/disclaimer', '/about',
];

for (const scheme of ['light', 'dark'] as const) {
  test(`accessibility (axe, WCAG 2.1 AA) on the main pages (${scheme})`, async ({ page, context }) => {
    test.setTimeout(180_000);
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

test('the Module 1 cheat sheet prints on one page (A4 and Letter)', async ({ page, context }) => {
  await seed(context);
  await page.goto('/learn/1/cheat-sheet');
  await page.waitForLoadState('networkidle');
  await page.emulateMedia({ media: 'print' });
  for (const format of ['A4', 'Letter'] as const) {
    const pdf = await page.pdf({ format, printBackground: true });
    const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g) ?? []).length;
    expect(pages, `${format} pages`).toBe(1);
  }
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
  test.setTimeout(120_000);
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
