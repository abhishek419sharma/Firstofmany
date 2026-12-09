import { expect, test } from '@playwright/test';
import { BUILT_LESSONS, pageProblems, RESULTS, seed, watchErrors } from './helpers';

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

test('Today, once every lesson is done: the final exam first, then the certificate, and the plan', async ({ page, context }) => {
  const errors = watchErrors(page);
  await seed(context, { profile: { name: 'Asha' } });
  await page.goto('/');
  const finish = (extra: Record<string, unknown>) =>
    page.evaluate(({ ids, extra }) => {
      const lessons = Object.fromEntries(ids.map((id) => [id, { status: 'completed', attempts: [], mastered: false }]));
      localStorage.setItem('svastha:progress', JSON.stringify({ state: { lessons, ...extra }, version: 1 }));
    }, { ids: BUILT_LESSONS, extra });
  const card = page.locator('section.card', { has: page.getByRole('heading', { name: 'You have finished the course' }) });

  await finish({});
  await page.reload();
  await expect(card).toContainText('All 83 lessons are complete. Next comes the final exam: pass it, and you can make your certificate.');
  await expect(card.getByRole('link', { name: 'Take the final exam' })).toHaveAttribute('href', '/practice/final-exam');
  await expect(card.getByRole('link', { name: 'Your plan', exact: true })).toHaveAttribute('href', '/practice/plan-generator');
  expect(await pageProblems(page)).toEqual([]);

  const ids = Array.from({ length: 40 }, (_, i) => `q${i}`);
  const exam = { attempts: [{ at: '2026-12-09T08:00:00.000Z', questionIds: ids, answers: ids.map(() => '0'), score: 33, passed: true }] };
  await finish({ exam });
  await page.reload();
  await expect(card).toContainText('All 83 lessons are complete and the final exam is passed.');
  await expect(card.getByRole('link', { name: 'Make your certificate' })).toHaveAttribute('href', '/learn/19/4/interactive-2');

  await finish({ exam, certificate: { issuedAt: '2026-12-09T09:00:00.000Z', name: 'Asha Rao', serial: 'SV-2026-ABC-1234' } });
  await page.reload();
  await card.getByRole('link', { name: 'Your certificate' }).click();
  await expect(page).toHaveURL(/\/certificate$/);
  await expect(page.locator('svg.cert-svg')).toBeVisible();
  expect(errors).toEqual([]);
});
