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

// ── Module 4 ──────────────────────────────────────────────────────────
test('seven types: choosing a type from the list or the chart shows its portrait', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/4/1/interactive');
  await page.getByRole('button', { name: 'Pitta-Kapha type' }).click();
  await expect(page.locator('#portrait-name')).toHaveText('Pitta-Kapha type');
  await expect(page.getByRole('button', { name: 'Pitta-Kapha type' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Three-dosha type' }).click();
  await expect(page.locator('#portrait-name')).toHaveText('Three-dosha type');
  expect(errors).toEqual([]);
});

test('nature to now: the ring drifts in exam month and the panel says why', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/4/2/interactive');
  await expect(page.locator('.nature-now .ix-panel')).toContainText('Close to nature');
  await page.locator('#nature-when').fill('1');
  await expect(page.locator('.nature-now .ix-panel-title')).toContainText('March');
  await expect(page.locator('.nature-now .ix-panel')).toContainText('Well away from nature');
  expect(errors).toEqual([]);
});

// ── Module 5 ──────────────────────────────────────────────────────────
test('thirteen fires: every fire can be chosen, and a faltering digestive fire dims the rest', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/5/1/interactive');
  await expect(page.locator('.fire-btn')).toHaveCount(13);
  await expect(page.locator('.fire-title')).toContainText('Digestive fire');
  await page.getByRole('button', { name: /^Fire of blood/ }).click();
  await expect(page.locator('.fire-title')).toContainText('Fire of blood');
  await expect(page.locator('.fire-panel dt')).toHaveCount(2);
  // Keyboard: each fire is a button that Enter chooses.
  await page.getByRole('button', { name: /^Fire of earth/ }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.fire-title')).toContainText('Fire of earth');
  await page.getByLabel('Let the digestive fire falter').check();
  await expect(page.locator('.fires-svg')).toHaveClass(/is-faltering/);
  await expect(page.locator('.fire-panel dt')).toHaveCount(3);
  expect(errors).toEqual([]);
});

test('digestive fire simulator: each ready-made meal gives its own state, with reasons and tips', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/5/2/interactive');
  await expect(page.locator('.agni-state-name strong')).toHaveText('Balanced');
  const meals: [string, string][] = [['A calm, timely lunch', 'Balanced'], ['Exam night', 'Irregular'], ['Missed lunch, big dinner', 'Sharp'], ['Sunday feast', 'Slow']];
  for (const [meal, state] of meals) {
    await page.getByRole('button', { name: meal }).click();
    await expect(page.getByRole('button', { name: meal })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.agni-state-name strong')).toHaveText(state);
  }
  await expect(page.locator('.agni-moved li')).toHaveCount(4);
  await expect(page.locator('.agni-tips li')).toHaveCount(3);
  // Changing one choice leaves the ready-made meal behind.
  await page.getByLabel('When').selectOption('hungry');
  await expect(page.getByRole('button', { name: 'Sunday feast' })).toHaveAttribute('aria-pressed', 'false');
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(page.locator('.agni-state-name strong')).toHaveText('Balanced');
  expect(errors).toEqual([]);
});

test('ama through the day: a steady day wakes clear, a rushed one heavy, and a late heavy supper changes the morning', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/5/3/interactive');
  const [dayA, dayB] = [page.locator('.ama-day').nth(0), page.locator('.ama-day').nth(1)];
  await expect(dayA.locator('.ama-morning')).toContainText('Wakes clear');
  await expect(dayB.locator('.ama-morning')).toContainText('Wakes heavy');
  await page.locator('#ama-0-dinner').selectOption('heavy');
  await page.locator('#ama-0-at').selectOption({ index: 3 });
  await expect(dayA.locator('.ama-morning')).not.toContainText('Wakes clear');
  await expect(dayA.getByRole('button', { name: 'A steady day' })).toHaveAttribute('aria-pressed', 'false');
  await dayA.getByRole('button', { name: 'A steady day' }).click();
  await expect(dayA.locator('.ama-morning')).toContainText('Wakes clear');
  expect(errors).toEqual([]);
});
