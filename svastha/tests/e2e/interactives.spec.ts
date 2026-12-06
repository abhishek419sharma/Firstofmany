import { expect, test } from '@playwright/test';
import { seed, watchErrors } from './helpers';

test.beforeEach(async ({ context }) => {
  await seed(context, { settings: { skipAhead: true } });
});

test('chai: every step names its element, and every sense can be matched', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/2/1/interactive');
  const steps = page.locator('.step-btn');
  await steps.first().waitFor();
  for (let i = 0; i < (await steps.count()); i++) await steps.nth(i).click();
  await expect(page.locator('.ix-count')).toHaveText('5 of 5 steps explored');
  await expect(page.locator('.match-set select')).toHaveCount(5);
  for (const select of await page.locator('.match-set select').all()) {
    const id = (await select.getAttribute('id'))!.replace('sense-', '');
    await select.selectOption(id);
  }
  await expect(page.locator('.ix-done')).toBeVisible();
  expect(errors).toEqual([]);
});

test('guna sliders: heavy, cold, oily and smooth finds ice cream', async ({ page }) => {
  await page.goto('/learn/2/2/interactive');
  await page.getByRole('button', { name: /Try heavy/ }).click();
  await expect(page.locator('.gs-results')).toContainText('Ice cream');
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(page.locator('.gs-results')).toHaveCount(0);
});

test('rebalance it: opposite remedies bring the scale level, and the next scenario follows', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/2/3/interactive');
  for (const name of ['Hot soup with a spoon of ghee', 'A warm oil massage before a bath', 'An early night under a heavy blanket']) {
    await page.getByRole('button', { name }).click();
  }
  await expect(page.locator('.rebalance-panel')).toHaveClass(/is-level/);
  await page.getByRole('button', { name: /Next scenario/ }).click();
  await expect(page.locator('#rb-scenario')).toHaveValue('1');
  await expect(page.locator('.choice-btn[aria-pressed="true"]')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('element combiner: the three dosha pairs are found', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/2/4/interactive');
  const pick = async (a: string, b: string) => {
    await page.getByRole('button', { name: a, exact: true }).click();
    await page.getByRole('button', { name: b, exact: true }).click();
  };
  // A third element starts a new pair; choosing one already in the bowl takes it out.
  await pick('Space', 'Air');
  await expect(page.locator('#combiner-result')).toContainText('Vata');
  await pick('Water', 'Earth');
  await expect(page.locator('#combiner-result')).toContainText('Kapha');
  await pick('Fire', 'Water');
  await expect(page.locator('#combiner-result')).toContainText('Pitta');
  await expect(page.locator('.ix-done')).toBeVisible();
  expect(errors).toEqual([]);
});

test('signs sort: nine signs end in two columns with a score, and it can start again', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/3/1/interactive');
  for (let i = 0; i < 9; i++) {
    await expect(page.locator('.sign-card > .label')).toHaveText(`Sign ${i + 1} of 9`);
    await page.getByRole('button', { name: 'In balance', exact: true }).click();
    if (i < 8) {
      await expect(page.getByRole('button', { name: /Next sign/ })).toBeFocused();
      await page.getByRole('button', { name: /Next sign/ }).click();
    }
  }
  await expect(page.locator('.signs-col li')).toHaveCount(9);
  await expect(page.locator('.ix-done')).toContainText('of 9 sorted correctly');
  await page.getByRole('button', { name: /Sort again/ }).click();
  await expect(page.locator('.signs-col li')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('body map: explore both layers, then find all fifteen sub-doshas', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/3/4/interactive');
  await page.getByRole('button', { name: /^Colon/ }).click();
  await expect(page.locator('#bodymap-panel')).toContainText('Vata');
  await page.getByRole('button', { name: 'Sub-doshas' }).click();
  await page.getByRole('button', { name: /^Stomach/ }).click();
  await expect(page.locator('#bodymap-panel .bm-subs li')).toHaveCount(3);
  await page.getByRole('button', { name: 'Find it' }).click();
  for (let i = 0; i < 15; i++) {
    await page.locator('.place-btn').first().click();
    await page.getByRole('button', { name: /^Next/ }).click();
  }
  await expect(page.locator('#bodymap-panel')).toContainText('You found all fifteen.');
  expect(errors).toEqual([]);
});

test('simulator: the monsoon journey sends Vata high, with a reason for each push', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/practice/dosha-simulator');
  await page.getByRole('button', { name: 'Monsoon + travel + cold salads' }).click();
  const vata = page.locator('.meter.d-vata');
  await expect(vata.locator('.meter-level')).toHaveText('High');
  await expect(vata.locator('.meter-pushes li')).toHaveCount(3);
  await page.getByLabel('Travel').selectOption('home');
  await expect(vata.locator('.meter-pushes li')).toHaveCount(2);
  await expect(page.locator('.sim-why')).toContainText('Staying put');
  expect(errors).toEqual([]);
});
