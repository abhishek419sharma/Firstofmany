/**
 * Installing as an app: the manifest and icons are served, and once the service worker has saved the course,
 * a lesson the reader never opened still loads with the network off.
 */
import { expect, test } from '@playwright/test';
import { lessonPath, seed, watchErrors } from './helpers';

test.use({ serviceWorkers: 'allow' });

test('the manifest and its icons are served', async ({ page, request }) => {
  await page.goto('/');
  const href = await page.locator('link[rel="manifest"]').getAttribute('href');
  const res = await request.get(href!);
  expect(res.ok()).toBe(true);
  const manifest = await res.json();
  expect(manifest.short_name).toBe('Svastha');
  expect(manifest.display).toBe('standalone');
  const base = new URL(href!, page.url());
  for (const icon of manifest.icons) {
    const r = await request.get(new URL(icon.src, base).href);
    expect(r.ok(), icon.src).toBe(true);
  }
});

test('after the first visit the course opens offline', async ({ page, context }) => {
  test.setTimeout(120_000);
  await seed(context);
  const errors = watchErrors(page);
  await page.goto('/');
  // The worker activates only after it has saved every file.
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => undefined));
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller), { timeout: 30_000 }).toBe(true);

  await context.setOffline(true);
  await page.goto(lessonPath('12.3'));
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('main')).not.toContainText('Something went wrong');
  await page.goto('/glossary');
  await expect(page.locator('h1')).toBeVisible();
  await context.setOffline(false);
  expect(errors.filter((e) => !/ERR_INTERNET_DISCONNECTED|Failed to fetch|net::/.test(e))).toEqual([]);
});
