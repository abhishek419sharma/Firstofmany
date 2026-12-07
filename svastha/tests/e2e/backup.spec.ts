import { expect, test } from '@playwright/test';
import { seed, watchErrors } from './helpers';

test('export, erase everything, import the backup: the data comes back', async ({ page, context }) => {
  await seed(context, { profile: { name: 'Asha' }, settings: { theme: 'dark', skipAhead: true } });
  const errors = watchErrors(page);
  await page.goto('/me');
  const name = page.getByLabel('Your name, for the certificate');
  await expect(name).toHaveValue('Asha');

  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Export my data' }).click()]);
  expect(download.suggestedFilename()).toMatch(/^svastha-backup-\d{4}-\d{2}-\d{2}\.json$/);
  const file = await download.path();

  await page.getByRole('button', { name: 'Erase all my data' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Erase' }).click();
  await expect(name).toHaveValue('');
  await expect(page.locator('html')).not.toHaveAttribute('data-theme', 'dark');

  await page.locator('input[type=file]').setInputFiles(file);
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByRole('dialog').getByRole('button', { name: 'Replace my data' }).click();
  await expect(name).toHaveValue('Asha');
  await expect(page.getByRole('checkbox', { name: /Skip ahead/ })).toBeChecked();
  expect(errors).toEqual([]);
});

test('a file that is not a Svastha backup is refused with a message', async ({ page, context }) => {
  await seed(context);
  await page.goto('/me');
  await page.locator('input[type=file]').setInputFiles({ name: 'notes.json', mimeType: 'application/json', buffer: Buffer.from('{"hello": 1}') });
  await expect(page.locator('.form-error')).toBeVisible();
  await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('saved early-signal weeks go into the backup and come back from it', async ({ page, context }) => {
  await seed(context, { profile: { checkins: [{ week: '2026-11-30', signals: ['dry-skin', 'gas', 'heartburn'] }] }, settings: { skipAhead: true } });
  const errors = watchErrors(page);
  await page.goto('/me');
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Export my data' }).click()]);
  const file = await download.path();
  await page.getByRole('button', { name: 'Erase all my data' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Erase' }).click();
  await page.locator('input[type=file]').setInputFiles(file);
  await page.getByRole('dialog').getByRole('button', { name: 'Replace my data' }).click();
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.goto('/learn/7/2/interactive');
  await expect(page.locator('.radar-history li')).toHaveCount(1);
  await expect(page.locator('.radar-history li')).toContainText('Week of 30 Nov');
  await expect(page.locator('.radar-history li')).toContainText('Vata 2, Pitta 1, Kapha 0');
  expect(errors).toEqual([]);
});
