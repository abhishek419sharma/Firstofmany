import { expect, test } from '@playwright/test';
import { answerQuestion, seed, watchErrors } from './helpers';

test('setup, lesson 1.1 from title to quiz result, and lesson 1.2 opens', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/');
  await expect(page).toHaveURL(/\/welcome$/);

  // Setup: goals, diet (skipped), place, seasons, times, quiz (left for later).
  await page.getByRole('button', { name: 'Set up in a minute' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('What brings you here?');
  await page.getByRole('checkbox').first().check();
  await page.getByRole('button', { name: /^Next/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('How do you eat?');
  await page.getByRole('button', { name: 'Skip this step' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Where do you live?');
  await page.getByLabel('Search for a city').fill('Pune');
  await page.getByRole('button', { name: /^Pune/ }).click();
  await expect(page.getByText('Current: Pune')).toBeVisible();
  await page.getByRole('button', { name: /^Next/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Which seasons fit where you live?');
  await page.getByRole('button', { name: /^Next/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('When do you usually wake and sleep?');
  await page.getByRole('button', { name: /^Next/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('A first look at your constitution');
  await page.getByRole('button', { name: /^Finish/ }).click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('You are all set');
  await page.getByRole('link', { name: /Start lesson 1\.1/ }).click();

  // Page through the lesson with Next until the first question.
  await expect(page).toHaveURL(/\/learn\/1\/1$/);
  for (let i = 0; i < 20 && !/quiz-1$/.test(page.url()); i++) {
    await page.locator('.folio-nav').getByRole('link', { name: /Next/ }).click();
    await expect(page.locator('#folio-title')).toBeFocused();
  }
  await expect(page).toHaveURL(/quiz-1$/);

  // Five questions, then the result.
  for (let q = 1; q <= 5; q++) {
    await expect(page.locator('.folio')).toContainText(`Question ${q} of 5`);
    await answerQuestion(page);
    await page.getByRole('link', { name: q < 5 ? 'Next question' : 'See your result' }).click();
  }
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Lesson complete');
  await expect(page.getByText(/You scored \d out of 5\./)).toBeVisible();
  await expect(page.getByText('The next lesson is unlocked.')).toBeVisible();

  // The module page shows 1.1 done and 1.2 open; 1.2's inner pages no longer redirect.
  await page.goto('/learn/1');
  await expect(page.locator('.lesson-item').first()).toHaveClass(/done/);
  await expect(page.locator('.lesson-item').nth(1)).not.toHaveClass(/locked/);
  await page.goto('/learn/1/2/concept');
  await expect(page).toHaveURL(/\/learn\/1\/2\/concept$/);

  // Today now offers lesson 1.2, and flashcards from 1.1 are waiting.
  await page.goto('/');
  await expect(page.getByText('1.2 ', { exact: false }).first()).toBeVisible();
  await page.goto('/cards');
  await page.getByRole('button', { name: 'Show answer' }).click();
  await page.getByRole('button', { name: /Good/ }).click();
  expect(errors).toEqual([]);
});

test('a locked lesson sends its inner pages to the title, with a way in', async ({ page, context }) => {
  await seed(context);
  const errors = watchErrors(page);
  await page.goto('/learn/1/3/concept');
  await expect(page).toHaveURL(/\/learn\/1\/3$/);
  await expect(page.locator('.locked-gate')).toBeVisible();
  await page.getByRole('button', { name: 'Open anyway' }).click();
  await expect(page.locator('.locked-gate')).toHaveCount(0);
  await page.locator('.folio-nav').getByRole('link', { name: /Next/ }).click();
  await expect(page).toHaveURL(/\/learn\/1\/3\/hook$/);
  expect(errors).toEqual([]);
});

test('the quick dosha quiz saves a result that the For you box uses', async ({ page, context }) => {
  await seed(context);
  const errors = watchErrors(page);
  await page.goto('/practice/quick-dosha-quiz');
  for (let q = 0; q < 10; q++) {
    await page.locator('.quick-quiz input[type=radio]').nth(q % 3).check();
    await page.getByRole('button', { name: q < 9 ? /^Next/ : 'See your result' }).click();
  }
  await expect(page.locator('.quick-result')).toBeVisible();
  await page.goto('/learn/1/1/for-you');
  await expect(page.getByText(/Based on your/)).toBeVisible();
  expect(errors).toEqual([]);
});

test('a page chosen from the lesson contents list opens in view, with the list folded away', async ({ page, context }) => {
  await seed(context, { settings: { skipAhead: true } });
  const errors = watchErrors(page);
  await page.goto('/learn/3/4');
  const toc = page.locator('details.folio-toc');
  await toc.locator('summary').click();
  await expect(toc).toHaveJSProperty('open', true);
  await toc.getByRole('link', { name: 'Try it', exact: true }).click();
  await expect(page).toHaveURL(/\/learn\/3\/4\/interactive$/);
  await expect(toc).toHaveJSProperty('open', false);
  await expect(page.locator('#folio-title')).toBeInViewport();
  expect(errors).toEqual([]);
});

test('lesson 7.4 opens every page with its illustration-only note; inline notes close the last concept page', async ({ page, context }) => {
  await seed(context, { settings: { skipAhead: true } });
  const errors = watchErrors(page);
  for (const folio of ['', '/hook', '/concept', '/concept-2', '/interactive-2', '/quiz-1']) {
    await page.goto(`/learn/7/4${folio}`);
    await expect(page.locator('.safety-banner')).toHaveCount(1);
    await expect(page.locator('.safety-banner')).toContainText('Illustration only.');
    await expect(page.locator('.safety:not(.safety-banner)')).toHaveCount(0);
  }
  // Lesson 7.3's notes are inline: on its last concept page only.
  await page.goto('/learn/7/3/concept');
  await expect(page.locator('.safety')).toHaveCount(0);
  await page.goto('/learn/7/3/concept-2');
  await expect(page.locator('.safety-banner')).toHaveCount(0);
  await expect(page.locator('.safety')).toHaveCount(2);
  expect(errors).toEqual([]);
});
