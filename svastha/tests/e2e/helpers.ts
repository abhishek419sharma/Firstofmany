import type { BrowserContext, Page } from '@playwright/test';

/** Every console error, console warning and uncaught exception on the page, tagged with the URL it happened on. */
export function watchErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (m) => {
    // Playwright's own note when the config blocks the offline worker (see playwright.config.ts), not the app's.
    if (m.text() === 'Service Worker registration blocked by Playwright') return;
    if (m.type() === 'error' || m.type() === 'warning') errors.push(`${page.url()} console.${m.type()}: ${m.text()}`);
  });
  page.on('pageerror', (e) => errors.push(`${page.url()} uncaught: ${e.message}`));
  return errors;
}

/** Start with a learner who has finished setup. Extra settings (theme, skipAhead…) and profile fields can be given. */
export async function seed(context: BrowserContext, opts: { profile?: Record<string, unknown>; settings?: Record<string, unknown> } = {}) {
  await context.addInitScript((o) => {
    if (sessionStorage.getItem('seeded')) return;
    sessionStorage.setItem('seeded', '1');
    localStorage.setItem('svastha:profile', JSON.stringify({ state: { onboarded: true, ...o.profile }, version: 1 }));
    if (o.settings) localStorage.setItem('svastha:settings', JSON.stringify({ state: o.settings, version: 1 }));
  }, opts);
}

/** Answer the question on screen with its first option (any score opens the next lesson), then check it. */
export async function answerQuestion(page: Page) {
  const selects = page.locator('.match select');
  if (await selects.count()) {
    for (const s of await selects.all()) await s.selectOption({ index: 1 });
  } else if (!(await page.locator('.order-list').count())) {
    await page.locator('.opts button.opt').first().click();
  }
  await page.getByRole('button', { name: 'Check answer' }).click();
}

/**
 * Problems a reader would see: sideways scrolling, rich-text markup shown as raw symbols, a missing or broken page,
 * and text that is not finished. `notFound` marks the one page that should say it is not in the book.
 */
export async function pageProblems(page: Page, { notFound = false } = {}): Promise<string[]> {
  return page.evaluate((notFound) => {
    const out: string[] = [];
    const vw = document.documentElement.clientWidth;
    if (document.documentElement.scrollWidth > vw) {
      const culprits: string[] = [];
      for (const el of document.querySelectorAll<HTMLElement>('body *')) {
        const r = el.getBoundingClientRect();
        if (!r.width || r.right <= vw + 1 || getComputedStyle(el).position === 'fixed') continue;
        let p = el.parentElement;
        let clipped = false;
        while (p) {
          if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(p).overflowX)) { clipped = true; break; }
          p = p.parentElement;
        }
        if (!clipped) culprits.push(`${el.tagName.toLowerCase()}.${[...el.classList].join('.')}`);
      }
      out.push(`scrolls sideways (${document.documentElement.scrollWidth} > ${vw}): ${culprits.slice(0, 5).join(', ')}`);
    }
    const raw = (document.querySelector('main') ?? document.body).innerText.match(/\{(sa|deva|hi|hi-Latn)\||\[\[|\]\]|\*\*|\[\^|\{\{/g);
    if (raw) out.push(`raw markup on screen: ${[...new Set(raw)].join(' ')}`);
    // The not-found page, the 'no such module, lesson, entry or tool' notes, and the error screen.
    const text = document.body.innerText;
    const missing = text.match(
      /This page is not in the book|There is no (?:module|lesson|glossary entry|tool) with that (?:name|number)\.|Something went wrong/,
    );
    if (notFound && !missing) out.push('should say the page is not in the book, and does not');
    if (!notFound && missing) out.push(`missing or broken page: “${missing[0]}”`);
    const unfinished = text.match(/lorem ipsum|coming soon|in preparation/i) ?? text.match(/\bTODO\b|\bTBD\b/);
    if (unfinished) out.push(`unfinished text on screen: “${unfinished[0]}”`);
    return out;
  }, notFound);
}

/** Where the page's links lead inside the app, without #fragments: downloads and outside links are left out. */
export async function internalLinks(page: Page): Promise<string[]> {
  return page
    .locator('a[href^="/"]:not([download])')
    .evaluateAll((as) => as.map((a) => a.getAttribute('href')!.replace(/#.*$/, '')).filter((h) => h && !h.startsWith('//')));
}

export const ROUTES = [
  '/', '/learn', '/learn/1', '/learn/2', '/learn/3', '/learn/4', '/learn/5', '/learn/6', '/learn/7', '/learn/8', '/learn/1/cheat-sheet',
  '/learn/2/cheat-sheet', '/learn/3/cheat-sheet', '/learn/4/cheat-sheet', '/learn/5/cheat-sheet', '/learn/6/cheat-sheet', '/learn/7/cheat-sheet', '/practice', '/practice/dosha-clock', '/practice/quick-dosha-quiz',
  '/practice/dosha-simulator', '/practice/assessment', '/practice/dosha-profile', '/practice/agni-simulator', '/practice/food-explorer',
  '/glossary', '/glossary/dosha', '/glossary/trayopastambha', '/glossary/prana-vayu', '/glossary/agni', '/glossary/ama', '/search?q=dosha',
  '/search?q=prana', '/search?q=agni', '/search?q=zzzz', '/cards', '/me', '/sources', '/disclaimer', '/about', '/no-such-page', '/welcome',
  '/glossary/ojas', '/glossary/kriyakala', '/glossary/nadi-pariksha', '/search?q=ojas', '/search?q=pulse', '/learn/8/1',
  '/learn/8/cheat-sheet', '/glossary/rasa', '/glossary/virya', '/glossary/vipaka', '/glossary/prabhava', '/glossary/viruddha-ahara', '/search?q=rasa', '/search?q=thali',
  '/learn/9', '/learn/9/1', '/learn/9/cheat-sheet', '/practice/my-plate', '/glossary/pathya', '/glossary/apathya', '/glossary/satmya', '/search?q=pathya',
  '/search?q=satmya', '/learn/10', '/learn/10/1', '/learn/10/cheat-sheet', '/practice/combination-checker', '/glossary/samyoga',
  '/glossary/langhana', '/glossary/trividha-kukshi', '/search?q=fasting', '/search?q=samyoga',
  '/learn/11', '/learn/11/1', '/learn/11/cheat-sheet', '/practice/routine-builder', '/glossary/dinacharya', '/glossary/abhyanga',
  '/glossary/padabhyanga', '/glossary/brahma-muhurta', '/search?q=abhyanga', '/search?q=routine',
];
export const BUILT_LESSONS = [
  '1.1', '1.2', '1.3', '1.4', '2.1', '2.2', '2.3', '2.4', '3.1', '3.2', '3.3', '3.4', '3.5', '4.1', '4.2', '4.3', '4.4', '5.1', '5.2', '5.3', '5.4',
  '6.1', '6.2', '6.3', '6.4', '7.1', '7.2', '7.3', '7.4', '8.1', '8.2', '8.3', '8.4', '8.5', '9.1', '9.2', '9.3', '9.4', '9.5',
  '10.1', '10.2', '10.3', '10.4', '10.5', '11.1', '11.2', '11.3', '11.4', '12.1', '12.2', '12.3', '12.4', '13.1', '13.2', '13.3', '13.4',
  '14.1', '14.2', '14.3', '14.4', '15.1', '15.2', '15.3', '15.4', '15.5', '16.1', '16.2', '16.3', '16.4', '16.5',
  '17.1', '17.2', '17.3', '17.4', '17.5', '18.1', '18.2', '18.3', '18.4', '19.1', '19.2', '19.3', '19.4',
];
/** Module pages, cheat sheets, tools, terms and searches from Module 12 on, crawled with the later lessons. */
export const LATER_ROUTES = [
  '/learn/12', '/learn/12/cheat-sheet', '/practice/season-wheel', '/glossary/ritu', '/search?q=season',
  '/learn/13', '/learn/13/cheat-sheet', '/practice/guna-mirror', '/glossary/triguna', '/glossary/sattva', '/search?q=sattva',
  '/learn/14', '/learn/14/cheat-sheet', '/practice/self-marma', '/glossary/marma', '/glossary/nadi', '/search?q=marma',
  '/learn/15', '/learn/15/cheat-sheet', '/glossary/chakra', '/glossary/kundalini', '/search?q=chakra',
  '/learn/16', '/learn/16/cheat-sheet', '/practice/pose-player', '/practice/breath-pacer', '/practice/meditation-timer',
  '/glossary/yoga', '/glossary/pranayama', '/glossary/so-ham', '/glossary/surya-namaskar', '/search?q=yoga', '/search?q=pranayama',
  '/learn/17', '/learn/17/cheat-sheet', '/practice/herb-cards', '/glossary/dravyaguna', '/glossary/triphala', '/glossary/anupana',
  '/search?q=turmeric', '/search?q=triphala',
  '/learn/18', '/learn/18/cheat-sheet', '/practice/kitchari-builder', '/glossary/panchakarma', '/glossary/shodhana', '/glossary/mudga',
  '/glossary/vayahsthapana', '/search?q=panchakarma', '/search?q=kitchari',
  '/learn/19', '/learn/19/cheat-sheet', '/practice/concept-map', '/practice/plan-generator', '/practice/habit-tracker',
  '/practice/final-exam', '/certificate', '/glossary/svasthavritta', '/search?q=habit', '/search?q=plan',
];
export const lessonPath = (id: string, folio = '') => `/learn/${id.replace('.', '/')}${folio ? `/${folio}` : ''}`;

/** A saved Prakriti (Pitta-Kapha) and Vikriti (Vata running high) result, for pages that adapt to the learner. */
export const RESULTS = {
  prakriti: {
    set: 'prakriti', version: 1, takenAt: '2026-11-20T09:00:00.000Z', answers: {}, percent: { vata: 22, pitta: 41, kapha: 37 },
    type: 'PK', order: ['pitta', 'kapha', 'vata'], closeCall: false,
  },
  vikriti: {
    set: 'vikriti', version: 1, takenAt: '2026-12-01T09:00:00.000Z', answers: {}, percent: { vata: 48, pitta: 32, kapha: 20 },
    type: 'V', order: ['vata', 'pitta', 'kapha'], closeCall: false, steady: false,
  },
};
