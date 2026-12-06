import { expect, test } from '@playwright/test';
import { RESULTS, seed, watchErrors } from './helpers';

// Pages that adapt to a saved Prakriti and Vikriti result. Each test seeds its own learner.

test('the full assessment: both parts saved, then the profile, the triangle dot and the For you box use them', async ({ page, context }) => {
  test.setTimeout(120_000);
  await seed(context, { settings: { skipAhead: true } });
  const errors = watchErrors(page);
  await page.goto('/practice/assessment');
  const answerPart = async () => {
    for (let i = 0; i < 20; i++) {
      for (const q of await page.locator('.assess-q').all()) await q.locator('input[type=radio]').first().check();
      const finish = page.getByRole('button', { name: 'See my result' });
      if (await finish.count()) {
        await finish.click();
        return;
      }
      await page.getByRole('button', { name: /^Next/ }).click();
    }
    throw new Error('the part never finished');
  };
  await page.getByRole('button', { name: 'Begin' }).first().click();
  await expect(page.locator('.assess-page-title')).toContainText('page 1 of');
  await answerPart();
  await expect(page.locator('.saved-note')).toBeVisible();
  await page.getByRole('button', { name: 'Take the other part' }).click();
  await answerPart();
  await expect(page.locator('.saved-note')).toBeVisible();

  await page.goto('/practice/dosha-profile');
  await expect(page.locator('.profile')).toContainText('Your constitution');
  await expect(page.locator('.profile')).toContainText('Your top three priorities');
  await page.goto('/learn/4/1/interactive');
  await expect(page.getByText('Your result is the dot.')).toBeVisible();
  await page.goto('/learn/5/1/for-you');
  await expect(page.getByText(/Based on your/)).toBeVisible();
  expect(errors).toEqual([]);
});

test('an unfinished part is kept, and Carry on returns to the first open page', async ({ page, context }) => {
  await seed(context, { settings: { skipAhead: true } });
  await page.goto('/practice/assessment');
  await page.getByRole('button', { name: 'Begin' }).first().click();
  for (const q of await page.locator('.assess-q').all()) await q.locator('input[type=radio]').first().check();
  await page.getByRole('button', { name: /^Next/ }).click();
  await expect(page.locator('.assess-page-title')).toContainText('page 2 of');
  await page.reload();
  await page.getByRole('button', { name: 'Carry on where you left off' }).click();
  await expect(page.locator('.assess-page-title')).toContainText('page 2 of');
});

test('digestive fire simulator: a saved constitution tilts the start, and can be switched off', async ({ page, context }) => {
  await seed(context, { profile: { results: RESULTS }, settings: { skipAhead: true } });
  await page.goto('/practice/agni-simulator');
  await expect(page.getByText(/Starting from your constitution \(Pitta-Kapha/)).toBeVisible();
  await page.getByLabel('Start from my constitution').uncheck();
  await expect(page.getByText(/All three tendencies start level/)).toBeVisible();
});

test('agni toolkit: the kit follows the saved state, and a habit goes to the tracker', async ({ page, context }) => {
  await seed(context, { profile: { results: RESULTS }, settings: { skipAhead: true } });
  const errors = watchErrors(page);
  await page.goto('/learn/5/4/interactive');
  // The Vikriti shows Vata running high, so the irregular fire's kit comes first.
  await expect(page.getByRole('button', { name: 'Irregular', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#toolkit-name')).toHaveText('Irregular fire');
  await page.getByRole('button', { name: 'Slow', exact: true }).click();
  await expect(page.locator('#toolkit-name')).toHaveText('Slow fire');
  const add = page.locator('.toolkit-habits button').first();
  const label = (await add.getAttribute('aria-label'))!.replace(/^Add: /, '');
  await add.click();
  await expect(page.locator('.toolkit-habits .added')).toHaveCount(1);
  await page.goto('/');
  await expect(page.getByText(label).first()).toBeVisible();
  expect(errors).toEqual([]);
});
