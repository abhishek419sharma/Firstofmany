import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { RESULTS, seed, watchErrors } from './helpers';

test.beforeEach(async ({ context }) => {
  await seed(context, { settings: { skipAhead: true } });
});

/** Changes the saved profile and reloads, as if the learner had set it up earlier. */
async function withProfile(page: Page, patch: Record<string, unknown>) {
  await page.evaluate((p) => {
    const saved = JSON.parse(localStorage.getItem('svastha:profile')!);
    Object.assign(saved.state, p);
    localStorage.setItem('svastha:profile', JSON.stringify(saved));
  }, patch);
  await page.reload();
}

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

test('nourishment cascade: every picture and every tissue can be chosen, by pointer or keyboard', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/6/1/interactive');
  for (const name of ['Irrigation channels', 'Pigeons at the threshing floor', 'Milk into curd']) {
    await page.getByRole('button', { name, exact: true }).click();
    await expect(page.locator('.cascade-picture-name')).toContainText(name);
  }
  for (const tissue of ['Plasma', 'Blood', 'Muscle', 'Fat', 'Bone', 'Marrow', 'Reproductive tissue']) {
    const bowl = page.getByRole('button', { name: new RegExp(`^${tissue},`) });
    await bowl.click();
    await expect(bowl).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('.fire-panel .fire-title')).toContainText(tissue);
  }
  await page.getByRole('button', { name: /^Fat,/ }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.fire-panel .fire-title')).toContainText('Fat');
  expect(errors).toEqual([]);
});

test('natural urges: thirteen answers end in a score and the full list, and it can start again', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/6/2/interactive');
  for (let i = 1; i <= 13; i++) {
    await expect(page.locator('.urge-card > .label')).toHaveText(`Urge ${i} of 13`);
    await page.locator('.urge-choice').first().click();
    await expect(page.locator('.urge-card .quiz-feedback')).toBeVisible();
    await page.getByRole('button', { name: i < 13 ? 'Next urge' : 'See all thirteen' }).click();
  }
  await expect(page.locator('.urges-summary')).toHaveText(/^You matched \d+ of 13\.$/);
  await expect(page.locator('.urges-list li')).toHaveCount(13);
  await page.getByRole('button', { name: 'Start again' }).click();
  await expect(page.locator('.urge-card > .label')).toHaveText('Urge 1 of 13');
  expect(errors).toEqual([]);
});

test('channel flow: every channel shows every disturbance, each with an everyday example', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/6/3/interactive');
  const channels = page.getByRole('group', { name: 'Channel', exact: true }).getByRole('button');
  const states = page.getByRole('group', { name: 'What happens to the flow', exact: true });
  const names: [string, string][] = [['Flood', 'Too much flow'], ['Block', 'Blockage'], ['Knot', 'Knots and swelling'], ['Divert', 'Flow out of its path'], ['Healthy', 'Healthy flow']];
  await expect(channels).toHaveCount(5);
  for (const channel of await channels.all()) {
    await channel.click();
    await expect(channel).toHaveAttribute('aria-pressed', 'true');
    for (const [verb, name] of names) {
      await states.getByRole('button', { name: verb, exact: true }).click();
      await expect(page.locator('.fire-panel .fire-title')).toContainText(name);
      await expect(page.locator('.fire-facts dd').first()).not.toBeEmpty();
    }
  }
  expect(errors).toEqual([]);
});

test('ojas meter: builders fill the jar, drainers empty it, with a reason for each', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/6/4/interactive');
  await expect(page.locator('.ojas-band')).toHaveText('Ojas meter: Steady');
  for (const b of ['Seven or more hours of sleep', 'Regular, warm meals', 'Milk or ghee with meals', 'Meditation or quiet time']) await page.getByLabel(b).check();
  await expect(page.locator('.ojas-band')).toHaveText('Ojas meter: Well stocked');
  await expect(page.locator('.ojas-reasons li')).toHaveCount(4);
  await page.getByRole('button', { name: 'Clear the day' }).click();
  await expect(page.locator('.ojas-reasons li')).toHaveCount(0);
  for (const d of ['A day of worry and stress', 'Overwork with no rest', 'Several alcoholic drinks']) await page.getByLabel(d).check();
  await expect(page.locator('.ojas-band')).toHaveText('Ojas meter: Running low');
  expect(errors).toEqual([]);
});

test('six-stage scrubber: the stages pass from self-care to professional care, with each dosha’s story', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/7/1/interactive');
  const slider = page.locator('#scrub-stage');
  const panel = page.locator('.scrub-panel');
  await expect(panel.locator('.fire-title')).toContainText('Stage 1 of 6: Accumulation');
  await expect(panel).toContainText('Signs Sushruta lists');
  await slider.fill('3');
  await expect(panel.locator('.fire-title')).toContainText('Stage 3 of 6: Spread');
  await expect(page.locator('.zone-badge')).toHaveText('Self-care window');
  await slider.fill('4');
  await expect(page.locator('.zone-badge')).toHaveText('Professional care');
  await expect(panel).not.toContainText('Signs Sushruta lists');
  await expect(slider).toHaveAttribute('aria-valuetext', 'Stage 4 of 6: Localisation');
  await page.getByRole('button', { name: 'Pitta', exact: true }).click();
  await expect(page.locator('.scrub-where')).toContainText('around the navel');
  await expect(panel).toContainText('It settles in the skin');
  await page.getByRole('button', { name: 'Kapha', exact: true }).click();
  await slider.fill('6');
  await expect(page.locator('.scrub-svg')).toHaveAttribute('aria-label', /^Kapha at stage 6, Differentiation\. /);
  expect(errors).toEqual([]);
});

test('early signals radar: ticks point to a dosha, a saved week comes back, and clearing can be undone', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/7/2/interactive');
  const result = page.locator('.radar-result .ix-panel-title');
  await expect(result).toHaveText('Nothing ticked yet. A steady week, or tick what you noticed.');
  for (const s of ['Dry skin or chapped lips', 'Wind or bloating', 'Worry or a racing mind', 'Acid or heartburn']) await page.getByLabel(s).check();
  await expect(result).toHaveText('Most of your signals point to Vata.');
  await expect(page.locator('.radar-svg')).toHaveAttribute('aria-label', 'Signals this week: Vata 3, Pitta 1 and Kapha 0, out of 6 each.');
  await page.getByLabel('Feeling hot or flushed').check();
  await page.getByLabel('Loose stools').check();
  await expect(result).toHaveText('Your signals are split between Vata and Pitta.');
  await expect(page.locator('.radar-fix')).toHaveCount(2);
  await page.getByRole('button', { name: 'Save this week' }).click();
  await expect(page.locator('.radar-history li')).toHaveCount(1);
  await expect(page.locator('.radar-history li')).toContainText('Vata 3, Pitta 3, Kapha 0');
  // A fresh visit brings this week's ticks back.
  await page.reload();
  await expect(page.getByLabel('Loose stools')).toBeChecked();
  await expect(page.getByRole('button', { name: 'Update this week' })).toBeDisabled();
  await page.getByLabel('Loose stools').uncheck();
  await page.getByRole('button', { name: 'Update this week' }).click();
  await expect(page.locator('.radar-history li')).toHaveCount(1);
  await expect(page.locator('.radar-history li')).toContainText('Vata 3, Pitta 2, Kapha 0');
  await page.getByRole('button', { name: 'Clear saved weeks' }).click();
  await expect(page.locator('.radar-history')).toHaveCount(0);
  await page.getByRole('button', { name: 'Undo' }).click();
  await expect(page.locator('.radar-history li')).toHaveCount(1);
  expect(errors).toEqual([]);
});

test('consultation walk-through: nine cards in order, and any card by its number', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/7/3/interactive');
  const next = page.getByRole('button', { name: 'Next', exact: true });
  for (const [i, name] of ['Pulse', 'Urine', 'Stool', 'Tongue', 'Voice', 'Touch', 'Eyes', 'Overall appearance'].entries()) {
    await expect(page.locator('.walk-head .label')).toHaveText(`Card ${i + 1} of 9`);
    await expect(page.locator('.walk-title')).toContainText(name);
    await next.click();
  }
  await expect(page.locator('.walk-title')).toHaveText('At a consultation today');
  await expect(page.locator('.walk-steps li')).toHaveCount(5);
  await expect(page.locator('.walk-questions li')).toHaveCount(3);
  // Next stays in place on the last card (Playwright will not click a button marked disabled, so force it).
  await expect(next).toHaveAttribute('aria-disabled', 'true');
  await next.click({ force: true });
  await expect(page.locator('.walk-head .label')).toHaveText('Card 9 of 9');
  await page.getByRole('button', { name: 'Card 3: Stool' }).click();
  await expect(page.locator('.walk-title')).toContainText('Stool');
  await expect(page.getByRole('button', { name: 'Card 3: Stool' })).toHaveAttribute('aria-current', 'step');
  expect(errors).toEqual([]);
});

test('pulse demo: each dosha has its finger and movement, and a 30-second count gives beats a minute', async ({ page }) => {
  await page.clock.install();
  const errors = watchErrors(page);
  await page.goto('/learn/7/4/interactive');
  for (const [dosha, finger, animal] of [['Vata', 'Index finger', 'Snake'], ['Pitta', 'Middle finger', 'Frog'], ['Kapha', 'Ring finger', 'Swan']]) {
    await page.getByRole('button', { name: dosha, exact: true }).click();
    await expect(page.locator('.pulse-panel')).toContainText(finger!);
    await expect(page.locator('.pulse-panel')).toContainText(animal!);
    await expect(page.locator('.pulse-finger')).toHaveText(finger!);
  }
  await page.getByRole('button', { name: 'Start 30 seconds' }).click();
  await expect(page.locator('.pulse-timer')).toHaveText('Counting: 30 seconds left');
  await page.clock.runFor(31_000);
  const beats = page.getByLabel('Beats in 30 seconds');
  await expect(beats).toBeFocused();
  await beats.fill('36');
  await expect(page.locator('.pulse-result')).toHaveText('That is 72 beats a minute.');
  await page.getByRole('button', { name: 'Count again' }).click();
  await expect(page.locator('.pulse-timer')).toHaveText('Counting: 30 seconds left');
  await page.getByRole('button', { name: 'Stop' }).click();
  await expect(page.getByRole('button', { name: 'Start 30 seconds' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('tongue map: each zone has its region and dosha, each coating its two readings, and when to see a doctor', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/7/4/interactive-2');
  const zones = [['Back', 'The colon and lower belly', 'Vata'], ['Middle', 'The stomach and small intestine', 'Pitta'], ['Front', 'The chest: heart and lungs', 'Kapha']];
  for (const [zone, region, dosha] of zones) {
    await page.getByRole('button', { name: zone, exact: true }).click();
    await expect(page.locator('.tongue-panel')).toContainText(region!);
    await expect(page.locator('.tongue-panel .dosha-word')).toHaveText(dosha!);
  }
  await expect(page.locator('.tongue-svg')).toHaveAttribute('aria-label', 'Front of the tongue highlighted. The chest: heart and lungs.');
  await page.getByRole('button', { name: 'Coatings', exact: true }).click();
  for (const coating of ['A thick white coating', 'A yellowish coating', 'Dry, rough or cracked', 'Pink, with a thin, clear coat']) {
    await page.getByLabel(coating).check();
    await expect(page.locator('.tongue-panel .fire-title')).toHaveText(coating);
  }
  await expect(page.locator('.tongue-doctor')).toContainText('three weeks');
  expect(errors).toEqual([]);
});

test('taste wheel: turning through all six opens each taste, with its two elements', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/8/1/interactive');
  await expect(page.locator('.wheel-ix [role="status"]')).toHaveText('Tastes explored: 1 of 6');
  for (const taste of ['Sour', 'Salty', 'Pungent', 'Bitter', 'Astringent']) {
    await page.getByRole('button', { name: 'Turn to the next taste' }).click();
    await expect(page.locator('.wheel-panel .ix-panel-title')).toContainText(taste);
  }
  await expect(page.locator('.wheel-ix [role="status"]')).toContainText('All six explored');
  await page.getByRole('button', { name: 'Sweet', exact: true }).click();
  await expect(page.locator('.wheel-facts')).toContainText('Earth and Water');
  await expect(page.locator('.wheel-svg')).toHaveAttribute('aria-label', 'The taste wheel, turned to Sweet, made of Earth and Water.');
  await page.getByRole('button', { name: 'Turn to the previous taste' }).click();
  await expect(page.locator('.wheel-panel .ix-panel-title')).toContainText('Astringent');
  expect(errors).toEqual([]);
});

test('taste balancer: the calming tastes calm the chosen dosha, raising ones undo it, and the bowl holds six', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/8/2/interactive');
  await expect(page.locator('.balancer-verdict')).toHaveText('The bowl is empty. Add a taste to see what it does.');
  await page.getByRole('group', { name: 'Dosha to calm' }).getByRole('button', { name: 'Pitta' }).click();
  for (const taste of ['sweet', 'bitter', 'astringent']) await page.getByRole('button', { name: `Add ${taste}` }).click();
  await expect(page.locator('.balancer-verdict')).toHaveText('Your bowl calms Pitta.');
  await expect(page.locator('.balancer-reasons li')).toHaveCount(3);
  for (let k = 0; k < 3; k++) await page.getByRole('button', { name: 'Add pungent' }).click();
  await expect(page.locator('.balancer-verdict')).toHaveText('Your bowl leaves Pitta where it was. Try more sweet, bitter or astringent.');
  await expect(page.getByText('The bowl holds six portions.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add sweet' })).toBeDisabled();
  await page.getByRole('button', { name: 'Take out pungent' }).first().click();
  await expect(page.locator('.balancer-verdict')).toHaveText('Your bowl calms Pitta.');
  await page.getByRole('group', { name: 'Dosha to calm' }).getByRole('button', { name: 'Kapha' }).click();
  await expect(page.locator('.balancer-verdict')).toHaveText('Your bowl calms Kapha.');
  await page.getByRole('button', { name: 'Empty the bowl' }).click();
  await expect(page.locator('.balancer-verdict')).toHaveText('The bowl is empty. Add a taste to see what it does.');
  expect(errors).toEqual([]);
});

test('thermometer sort: twenty foods, a reason for each, and a score that counts the heating ones', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/8/3/interactive');
  await expect(page.locator('.sort-card .label')).toHaveText('Food 1 of 20');
  await page.getByRole('button', { name: 'Heating' }).click();
  await expect(page.locator('.sort-feedback')).toContainText('Not quite: Coconut water is cooling.');
  await page.getByRole('button', { name: 'Next food' }).click();
  for (let k = 1; k < 20; k++) {
    await page.getByRole('button', { name: 'Heating' }).click();
    await page.getByRole('button', { name: k === 19 ? 'See how you did' : 'Next food' }).click();
  }
  await expect(page.locator('.ix-result')).toContainText('You sorted 10 of 20 correctly.');
  await expect(page.locator('.sort-col-heating li')).toHaveCount(10);
  await expect(page.locator('.sort-col-cooling li.missed')).toHaveCount(10);
  await page.getByRole('button', { name: 'Sort again' }).click();
  await expect(page.locator('.sort-card .label')).toHaveText('Food 1 of 20');
  expect(errors).toEqual([]);
});

test('journey of a food: amla breaks both rules, white rice keeps them, and the prabhava pair differs only in action', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/8/4/interactive');
  await page.getByRole('button', { name: 'Amla (Indian gooseberry)' }).click();
  await expect(page.locator('.journey-panel .label')).toHaveText('Stage 1 of 3: Taste');
  await page.getByRole('button', { name: 'Next stage' }).click();
  await expect(page.locator('.journey-rule')).toHaveText('Its potency breaks the rule.');
  await page.getByRole('button', { name: 'Next stage' }).click();
  await expect(page.locator('.journey-rule')).toHaveText('Its after-effect breaks the rule.');
  await page.getByRole('button', { name: 'White rice' }).click();
  await expect(page.locator('.journey-panel .label')).toHaveText('Stage 1 of 3: Taste');
  await page.getByRole('button', { name: 'Next stage' }).click();
  await expect(page.locator('.journey-rule')).toHaveText('This food follows the rule.');
  await page.getByRole('button', { name: 'Next stage' }).click();
  await expect(page.locator('.journey-rule')).toHaveText('This food follows the rule.');
  await page.getByRole('button', { name: 'Follow it again' }).click();
  await expect(page.locator('.journey-panel .label')).toHaveText('Stage 1 of 3: Taste');
  await page.getByRole('button', { name: 'Compare two plants' }).click();
  await expect(page.locator('.prabhava-diff')).toContainText('Does not purge');
  await expect(page.locator('.prabhava-diff')).toContainText('Purges');
  expect(errors).toEqual([]);
});

test('thali builder: presets, a dish at a time, the classic clash, and the diet filter', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/8/5/interactive');
  await expect(page.getByText('Your thali is empty.')).toBeVisible();
  await page.getByRole('button', { name: 'North Indian' }).click();
  await expect(page.locator('.thali-read').first()).toContainText('All six tastes are on the thali.');
  await expect(page.getByText('Nothing on this thali that the tradition keeps apart.')).toBeVisible();
  await page.getByRole('button', { name: 'Spot the clash' }).click();
  await expect(page.locator('.thali-hits li.avoid').first()).toContainText('Cow’s milk with Fish (freshwater)');
  await page.getByRole('button', { name: 'Clear the thali' }).click();
  await page.getByRole('button', { name: 'Rice or grain: empty' }).click();
  await expect(page.locator('.thali-dishes .ix-panel-title')).toHaveText('Dishes for: Rice or grain');
  await page.locator('.thali-dishes').getByRole('button', { name: 'Steamed rice' }).click();
  await expect(page.getByRole('button', { name: 'Rice or grain: Steamed rice' })).toBeVisible();
  await expect(page.locator('.thali-missing')).toHaveText('Missing: sour, salty, pungent, bitter and astringent');
  await page.getByRole('button', { name: 'Done' }).click();
  await expect(page.locator('.thali-dishes')).toHaveCount(0);
  await page.getByLabel('A pinch of rock salt').check();
  await expect(page.locator('.thali-missing')).not.toContainText('salty');

  // A vegetarian sees only vegetarian dishes unless they choose otherwise, and is told about any that are not.
  await page.evaluate(() => {
    const saved = JSON.parse(localStorage.getItem('svastha:profile')!);
    saved.state.diet = 'vegetarian';
    localStorage.setItem('svastha:profile', JSON.stringify(saved));
  });
  await page.reload();
  await page.getByRole('button', { name: 'Vegetable or curry: empty' }).click();
  const only = page.getByLabel('Only dishes that suit my diet (Vegetarian (with dairy))');
  await expect(only).toBeChecked();
  await expect(page.locator('.thali-dishes').getByRole('button', { name: 'Fish curry' })).toHaveCount(0);
  await only.uncheck();
  await expect(page.locator('.thali-dishes').getByRole('button', { name: 'Fish curry' })).toBeVisible();
  await page.getByRole('button', { name: 'Spot the clash' }).click();
  await expect(page.locator('.thali-offdiet')).toHaveText('Not suited to your diet: Fish curry');
  expect(errors).toEqual([]);
});

test('food explorer: foods sort for each dosha, filter by group, diet and name, and a food opens with its reasons', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/9/1/interactive');
  const forWho = page.getByRole('group', { name: 'Foods for' });
  const show = page.getByRole('group', { name: 'Show' });
  const chips = page.locator('.food-chips button');
  const search = page.getByLabel('Search foods');
  await expect(forWho.getByRole('button', { name: 'Vata' })).toHaveAttribute('aria-pressed', 'true');
  await expect(show.getByRole('button', { name: /^Favour \(\d+\)$/ })).toHaveAttribute('aria-pressed', 'true');

  await search.fill('ghee');
  await expect(chips).toHaveText(['Ghee']);
  await chips.first().click();
  const detail = page.locator('.food-detail');
  await expect(detail.locator('h3')).toBeFocused();
  await expect(detail).toContainText('For Vata:');
  await expect(detail.locator('.verdict-tag')).toHaveText('Favour');
  await expect(detail.locator('.food-effects li')).toHaveCount(3);
  await expect(detail.locator('.food-effects')).toContainText('Kapha: raises');
  await detail.getByRole('button', { name: 'Close' }).click();
  await expect(detail).toHaveCount(0);
  await expect(chips.first()).toBeFocused();

  // Romanised Hindi and Sanskrit names find foods too, accents or not.
  await search.fill('chawal');
  await expect(chips).toHaveText(['Red rice', 'White rice']);
  await search.fill('godhuma');
  await expect(chips).toHaveText(['Wheat (whole)']);

  // Chilli is no food to favour for Pitta, but it is on the go easy on list.
  await search.fill('chilli');
  await forWho.getByRole('button', { name: 'Pitta' }).click();
  await expect(page.getByText('No foods match. Try another group, or clear the search.')).toBeVisible();
  await show.getByRole('button', { name: /^Go easy on/ }).click();
  await expect(chips).toHaveText(['Chilli (green or red)']);

  await search.fill('');
  await page.getByLabel('Food group').selectOption('dairy');
  await expect(chips.filter({ hasText: 'Yogurt (curd)' })).toHaveCount(1);
  await expect(chips.filter({ hasText: 'Chilli' })).toHaveCount(0);
  await page.getByLabel('Diet style').selectOption('vegan');
  await expect(page.getByText('No foods match. Try another group, or clear the search.')).toBeVisible();

  await forWho.getByRole('button', { name: 'All three' }).click();
  await expect(page.getByText('You have not taken the assessment yet, so My type shows foods that suit all three doshas.')).toBeVisible();
  await withProfile(page, { results: { prakriti: RESULTS.prakriti } });
  await page.getByRole('group', { name: 'Foods for' }).getByRole('button', { name: 'My type' }).click();
  await expect(page.locator('.explorer > .hint').first()).toContainText('Sorted for Pitta and Kapha.');
  expect(errors).toEqual([]);
});

test('sample menus: four meals, another option at any meal, and the diet style and cuisine change the plates', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/9/2/interactive-2');
  const meal = (name: string) => page.locator('.menu-meal').filter({ has: page.getByRole('heading', { name, exact: true }) });
  await expect(page.locator('.menu-meal')).toHaveCount(4);
  await expect(page.getByLabel('Diet style')).toHaveValue('vegetarian');
  await expect(meal('Breakfast').locator('.menu-plate li')).toHaveText(['Poha']);
  await expect(meal('Breakfast')).toContainText('Option 1 of 3');
  const another = page.getByRole('button', { name: 'Another option for Breakfast' });
  await another.click();
  await expect(meal('Breakfast')).toContainText('Option 2 of 3');
  await expect(meal('Breakfast').locator('.menu-plate li')).toHaveText(['Moong dal chilla', 'Coconut chutney']);
  await another.click();
  await another.click();
  await expect(meal('Breakfast')).toContainText('Option 1 of 3');
  await expect(meal('Breakfast')).toContainText('Tastes: ');

  await page.getByLabel('Diet style').selectOption('vegan');
  await expect(meal('Lunch')).toContainText('The only option for this diet style');
  await expect(page.locator('.menu-day')).not.toContainText('Ghee');
  await expect(page.locator('.menu-day')).not.toContainText('buttermilk');
  await page.getByLabel('Diet style').selectOption('non-veg');
  await expect(meal('Lunch').locator('.menu-plate li').first()).toHaveText('Chicken stew (Kerala ishtu)');
  await page.getByRole('group', { name: 'Cuisine' }).getByRole('button', { name: 'Global' }).click();
  await expect(meal('Breakfast').locator('.menu-plate li').first()).toHaveText('Warm oat porridge');
  expect(errors).toEqual([]);
});

test('dual-type resolver: two doshas sort the foods, the season leads, and family pot gives each person a topping', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/9/4/interactive');
  const pairs = page.getByRole('group', { name: 'Two doshas' });
  const favour = page.getByRole('region', { name: 'Favour' });
  const moderate = page.getByRole('region', { name: 'Moderate' });
  const easy = page.getByRole('region', { name: 'Go easy on' });
  await expect(pairs.getByRole('button', { name: 'Vata-Pitta' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('Out of season, both doshas count equally.')).toBeVisible();
  await expect(favour).toContainText('Ghee');
  await pairs.getByRole('button', { name: 'Pitta-Kapha' }).click();
  await expect(moderate).toContainText('Ghee');
  await expect(favour).toContainText('Barley');
  await expect(easy).toContainText('Yogurt (curd)');
  await page.getByLabel('Season').selectOption('kapha');
  await expect(page.getByText('In Kapha season, Kapha leads: it counts double.')).toBeVisible();
  await page.getByLabel('Season').selectOption('vata');
  await expect(page.getByText(/^Vata season stirs neither of these two/)).toBeVisible();

  // A Pitta-Kapha learner who eats vegan starts on their own pair, and the pot leaves out what they do not eat.
  await withProfile(page, { results: { prakriti: RESULTS.prakriti }, diet: 'vegan' });
  await expect(page.getByRole('group', { name: 'Two doshas' }).getByRole('button', { name: 'Pitta-Kapha' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('This is your type.')).toBeVisible();
  await page.getByRole('group', { name: 'Mode' }).getByRole('button', { name: 'Family pot' }).click();
  await expect(page.locator('.pot-plate')).toHaveCount(3);
  await expect(page.locator('.pot-base')).toHaveText(/^Everyone shares: \S/);
  await expect(page.locator('.pot-plate.d-vata')).toContainText('Left out for your diet style: Ghee');
  await page.getByRole('button', { name: 'Remove a Vata person' }).click();
  await expect(page.locator('.pot-plate')).toHaveCount(2);
  await expect(page.getByRole('button', { name: 'Remove a Vata person' })).toBeDisabled();
  await page.getByRole('button', { name: 'Add a Kapha person' }).click();
  await expect(page.locator('.pot-plate.d-kapha h3')).toHaveText('For Kapha (2)');
  await page.getByRole('group', { name: 'Base dish' }).getByRole('button', { name: 'Dal and rice' }).click();
  await expect(page.locator('.pot-plate.d-kapha')).toContainText('Karela sabzi (bitter gourd)');
  await page.getByRole('button', { name: 'Remove a Pitta person' }).click();
  await page.getByRole('button', { name: 'Remove a Kapha person' }).click();
  await page.getByRole('button', { name: 'Remove a Kapha person' }).click();
  await expect(page.getByText('Add the people at your table to see a topping for each.')).toBeVisible();
  expect(errors).toEqual([]);
});

test('my plate: balanced before an assessment, any dosha on request, look-up with swaps, and the learner’s own sheet', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/9/5/interactive');
  const plate = page.locator('.my-plate-figure svg');
  const buildFor = page.getByRole('group', { name: 'Build it for' });
  await expect(page.getByText(/^You have not taken the assessment yet, so this plate is balanced for all three doshas/)).toBeVisible();
  await expect(plate).toHaveAttribute('aria-label', /Balanced for all three doshas/);
  await buildFor.getByRole('button', { name: 'Kapha' }).click();
  await expect(plate).toHaveAttribute('aria-label', /Built for Kapha/);

  const dairy = page.locator('details.plate-group').filter({ hasText: 'Dairy' });
  await dairy.locator('summary').click();
  await expect(dairy.locator('.verdict-tag')).toHaveText(['Favour', 'Go easy on']);
  await expect(dairy).toContainText('Everything else in this group: moderate amounts.');

  await page.getByRole('searchbox', { name: 'Look up a food' }).fill('chil');
  await page.locator('.plate-lookup').getByRole('button', { name: 'Chilli (green or red)' }).click();
  const panel = page.locator('.plate-lookup .ix-panel');
  await expect(panel.locator('.verdict-tag')).toHaveText('Favour');
  await expect(panel).toContainText('This one already suits you.');
  await buildFor.getByRole('button', { name: 'Pitta' }).click();
  await expect(panel.locator('.verdict-tag')).toHaveText('Go easy on');
  await expect(panel).toContainText(/Gentle swaps from the same group: \S/);
  await page.getByRole('searchbox', { name: 'Look up a food' }).fill('zzz');
  await expect(page.getByText('No food by that name in the guide.')).toBeVisible();

  // A Vikriti with Vata running high: the plate calms Vata for now, and says why. The sheet follows.
  await withProfile(page, { results: RESULTS });
  await expect(page.getByRole('group', { name: 'Build it for' }).getByRole('button', { name: 'Me' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('Your latest check shows Vata raised above your nature, so this plate calms Vata for now.')).toBeVisible();
  await expect(plate).toHaveAttribute('aria-label', /Built for Vata/);
  await page.getByRole('link', { name: 'Print or save your My Foods sheet' }).click();
  await expect(page).toHaveURL(/\/learn\/9\/cheat-sheet$/);
  await expect(page.locator('.sheet-foods').first()).toContainText('Built for Vata');
  expect(errors).toEqual([]);
});

test('dosha clock explorer: any hour on the slider, back to now, and the classical clock', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/10/1/interactive');
  const slider = page.getByRole('slider', { name: 'Time on the clock' });
  const panel = page.locator('.clock-ix-period');
  const now = page.getByRole('button', { name: 'Now', exact: true });
  await expect(now).toBeDisabled();
  await expect(page.getByText('Showing the time now.')).toBeVisible();
  await slider.fill('0');
  await expect(panel.locator('h3')).toHaveText('Pitta night');
  await expect(panel).toContainText(/At 12:00\s*am/);
  await expect(slider).toHaveAttribute('aria-valuetext', /^12:00\s*am, Pitta night$/);
  await expect(page.getByText('Drag the hand round the dial, or use the slider.')).toBeVisible();
  await slider.fill('480');
  await expect(panel.locator('h3')).toHaveText('Kapha morning');
  await expect(panel).toContainText('Waking before it begins');
  await slider.fill('900');
  await expect(panel.locator('h3')).toHaveText('Vata afternoon');
  await now.click();
  await expect(now).toBeDisabled();
  await page.getByRole('group', { name: 'Dosha clock' }).getByRole('button', { name: 'Classical clock' }).click();
  await expect(page.getByText('Day and night each divided into thirds')).toBeVisible();
  await slider.fill('720');
  await expect(panel.locator('h3')).toHaveText('Pitta midday');
  await expect(panel).toContainText('Classical');
  expect(errors).toEqual([]);
});

test('meal planner: times from the profile, a dosha tweak, warnings for a late night, and the cheat sheet', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/10/2/interactive');
  const times = page.locator('.planner-list .planner-time');
  const who = page.getByRole('group', { name: 'Timings for' });
  await expect(times).toHaveText([/^6:30\s*am$/, /^7:30\s*am$/, /^12:00\s*pm$/, /^7:30\s*pm$/, /^10:30\s*pm$/]);
  await expect(page.getByText('12 hours from dinner to breakfast.')).toBeVisible();
  await expect(page.locator('.planner-flags')).toHaveCount(0);
  await who.getByRole('button', { name: 'Vata' }).click();
  await expect(times).toHaveText([/^6:30\s*am$/, /^7:15\s*am$/, /^12:00\s*pm$/, /^3:00\s*pm$/, /^7:30\s*pm$/, /^10:30\s*pm$/]);
  await expect(page.locator('.planner-list li').nth(3)).toContainText('A warm drink or a small snack');
  await expect(page.locator('.planner-tip')).toContainText('never skip a meal');
  await who.getByRole('button', { name: 'General' }).click();
  await page.getByLabel('I wake up at').fill('10:00');
  await page.getByLabel('I go to sleep at').fill('03:00');
  await expect(times).toHaveText([/^10:00\s*am$/, /^11:00\s*am$/, /^2:30\s*pm$/, /^12:00\s*am$/, /^3:00\s*am$/]);
  await expect(page.locator('.planner-flags li')).toHaveCount(3);
  await expect(page.locator('.planner-flags')).toContainText('You go to sleep after 11 pm.');
  await expect(page.locator('.planner-bar')).toHaveAttribute('aria-label', /lunch 2:30\s*pm, dinner 12:00\s*am, sleep 3:00\s*am\.$/);
  await page.goto('/learn/10/cheat-sheet');
  const sheet = page.locator('.sheet-meals');
  await expect(sheet).toContainText(/Waking at 10:00\s*am and sleeping at 3:00\s*am, timed for anyone\./);
  await expect(sheet.locator('li')).toHaveCount(5);
  await expect(sheet.locator('li').nth(2)).toContainText('Lunch, the main meal');
  await sheet.getByRole('link', { name: 'Change them in the meal-timing planner' }).click();
  await expect(page).toHaveURL(/\/learn\/10\/2\/interactive$/);
  expect(errors).toEqual([]);
});

test('eight factors wheel: judge, see why, fix the meal, and start on another', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/10/3/interactive');
  const wheel = page.locator('.factors-wheel svg');
  const progress = page.locator('.factors-progress');
  const rows = page.locator('.factors-list li');
  await expect(wheel).toHaveAttribute('aria-label', 'The eight factors for Biryani at midnight: 0 strikes found so far, 8 factors still to judge.');
  await page.getByRole('group', { name: 'Nature' }).getByRole('button', { name: 'A strike' }).click();
  await expect(rows.nth(0).locator('.factors-why')).toContainText('Right. A strike: Rice, meat and ghee');
  await page.getByRole('group', { name: 'Processing' }).getByRole('button', { name: 'Fine' }).click();
  await expect(rows.nth(1).locator('.factors-why')).toContainText('Not quite. A strike:');
  await expect(progress).toHaveText('2 of 8 factors judged, 1 correctly. Strikes found: 2.');
  await expect(wheel).toHaveAttribute('aria-label', /2 strikes found so far, 6 factors still to judge\.$/);
  await page.getByRole('button', { name: 'Fix this meal' }).click();
  await expect(wheel).toHaveAttribute('aria-label', 'The eight factors for Biryani at midnight, all fixed.');
  await expect(page.locator('.factors-list li.fixed')).toHaveCount(8);
  await expect(rows.nth(5)).toContainText('Fix: Save the biryani for tomorrow’s lunch');
  await expect(page.locator('.factors-fixed')).toContainText('Leave the biryani for tomorrow’s lunch');
  await expect(page.getByRole('group', { name: 'Nature' })).toHaveCount(0);
  await page.getByRole('group', { name: 'Meal' }).getByRole('button', { name: 'Desk lunch' }).click();
  await expect(progress).toHaveText('0 of 8 factors judged, 0 correctly. Strikes found: 0.');
  await page.getByRole('group', { name: 'The eater' }).getByRole('button', { name: 'Fine' }).click();
  await expect(progress).toHaveText('1 of 8 factors judged, 1 correctly. Strikes found: 0.');
  await page.getByRole('button', { name: 'Fix this meal' }).click();
  await expect(page.locator('.factors-list li.fixed')).toHaveCount(4);
  await expect(page.locator('.factors-list li.fine')).toHaveCount(4);
  await page.getByRole('button', { name: 'Start again' }).click();
  await expect(page.getByRole('group', { name: 'Nature' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('combination checker: examples, meal time, heated honey, quick picks up to four, and the practice page', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/10/4/interactive');
  const status = page.locator('.checker-result [role="status"]');
  const hits = page.locator('.checker-result .thali-hits li');
  await expect(status).toHaveText('Pick two to four foods to check them.');
  await page.getByRole('button', { name: 'Priya’s smoothie' }).click();
  await expect(status).toHaveText('3 combinations to know about.');
  await expect(hits.filter({ hasText: 'Traditionally avoided' })).toHaveCount(1);
  await expect(hits.filter({ hasText: 'Go easy' })).toHaveCount(2);
  await page.getByRole('button', { name: 'Cucumber raita at dinner' }).click();
  await expect(status).toHaveText('One combination to know about.');
  await expect(hits).toContainText(['Yogurt (curd), at night']);
  await page.getByRole('group', { name: 'Eaten at' }).getByRole('button', { name: 'Lunch' }).click();
  await expect(status).toHaveText('Nothing here that the tradition keeps apart.');
  await page.getByRole('button', { name: 'Honey stirred into boiling tea' }).click();
  const heated = page.getByLabel('The honey is heated or cooked');
  await expect(heated).toBeChecked();
  await expect(hits).toContainText(['Honey (raw), when heated or cooked']);
  await heated.uncheck();
  await expect(hits).toHaveCount(0);
  await page.getByRole('button', { name: 'Clear', exact: true }).click();
  const quick = page.locator('.checker-quick');
  await quick.getByRole('button', { name: 'Cow’s milk' }).click();
  await quick.getByRole('button', { name: 'Sea fish' }).click();
  await expect(hits).toHaveCount(1);
  await expect(hits.first()).toContainText('Traditionally avoided');
  await expect(hits.first()).toContainText('Classical');
  await quick.getByRole('button', { name: 'Banana (ripe)' }).click();
  await quick.getByRole('button', { name: 'Ghee' }).click();
  await expect(page.getByText('Four foods at most: remove one to add another.')).toBeVisible();
  await expect(quick.getByRole('button', { name: 'Eggs', exact: true })).toBeDisabled();
  await expect(page.getByRole('searchbox', { name: 'Add a food' })).toBeDisabled();
  await page.getByRole('button', { name: 'Remove sea fish' }).click();
  await page.getByRole('searchbox', { name: 'Add a food' }).fill('egg');
  await page.locator('.checker-matches').getByRole('button', { name: 'Eggs', exact: true }).click();
  await expect(status).toHaveText('2 combinations to know about.');
  await expect(hits.filter({ hasText: 'Go easy' })).toHaveCount(2);
  await page.goto('/practice/combination-checker');
  await expect(page.getByRole('heading', { name: 'Food Combination Checker' })).toBeVisible();
  await page.getByRole('button', { name: 'Fish curry and a glass of milk' }).click();
  await expect(page.locator('.checker-result [role="status"]')).toHaveText('One combination to know about.');
  await expect(page.getByRole('link', { name: 'From lesson 10.4' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('fasting guide: a safety check first, a stop or a doctor for some, and the guide for the rest', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/10/5/interactive');
  const go = page.getByRole('button', { name: 'Show me the guide' });
  const illness = page.getByLabel('I have a long-term illness, or take medicines every day');
  await expect(go).toBeDisabled();
  await page.getByLabel('I am under 18').check();
  await go.click();
  await expect(page.getByRole('heading', { name: 'Please do not fast' })).toBeVisible();
  await page.getByRole('button', { name: 'Change my answers' }).click();
  await page.getByLabel('I am under 18').uncheck();
  await illness.check();
  await go.click();
  await expect(page.getByRole('heading', { name: 'Ask your doctor first' })).toBeVisible();
  await page.getByRole('button', { name: 'Change my answers' }).click();
  await page.getByLabel('None of these apply to me').check();
  await expect(illness).not.toBeChecked();
  await go.click();
  const guide = page.locator('.fasting-guide');
  await expect(guide.locator('h3')).toHaveText('Kapha usually gains most from lightening.');
  await page.getByRole('group', { name: 'Show the guide for' }).getByRole('button', { name: 'Vata' }).click();
  await expect(guide.locator('h3')).toHaveText('Fasting rarely suits Vata.');
  await expect(guide).toContainText('Break the fast with a warm, soupy meal with a little ghee.');
  expect(errors).toEqual([]);
});

test('mindful bite: start, step through, pause, finish and start again', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/10/5/interactive-2');
  const current = page.locator('.mindful-steps li[aria-current="step"]');
  const next = page.getByRole('button', { name: 'Next step' });
  await expect(page.getByText('Five minutes, seven steps.')).toBeVisible();
  await expect(current).toHaveCount(0);
  await page.getByRole('button', { name: 'Start', exact: true }).click();
  await expect(current).toContainText('Settle');
  await expect(page.locator('.mindful-now')).toContainText('Put the phone away');
  await next.click();
  await expect(current).toContainText('Look');
  await page.getByRole('button', { name: 'Pause' }).click();
  await expect(page.getByRole('button', { name: 'Resume' })).toBeVisible();
  for (const step of ['Smell', 'First taste', 'Chew slowly', 'Swallow', 'Check in']) {
    await next.click();
    await expect(current).toContainText(step);
  }
  await next.click();
  await expect(page.getByText(/^Done\. That is how slowly/)).toBeVisible();
  await expect(page.locator('.mindful-steps li.past')).toHaveCount(7);
  await expect(next).toHaveCount(0);
  await page.getByRole('button', { name: 'Start again' }).click();
  await expect(page.getByRole('button', { name: 'Start', exact: true })).toBeVisible();
  expect(errors).toEqual([]);
});

test('your day vs the clock: six verdicts, a better day, one change into the habits', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/11/1/interactive');
  const score = page.locator('.dvc-score');
  const tags = page.locator('.dvc-list .dvc-tag');
  // Up at 6:30, no exercise, lunch at 1, dinner at 8, screens until sleep at 10:30; the sun rises at 6:00.
  await expect(score).toHaveText('2 of 6 with the clock');
  await expect(tags).toHaveText(['Close', 'Against the clock', 'With the clock', 'Close', 'Against the clock', 'With the clock']);
  await expect(page.locator('.dvc-ring')).toHaveAttribute('aria-label', 'Your day on the dosha clock: 2 with it, 2 close, 2 against it.');
  await expect(page.getByLabel('I exercise at')).toBeDisabled();
  await page.getByLabel('I do not exercise on most days').uncheck();
  await page.getByLabel('I exercise at').fill('07:00');
  await page.getByLabel('I put screens away at').fill('21:00');
  await expect(score).toHaveText('4 of 6 with the clock');
  await page.getByLabel('Finish dinner three hours before bed').check();
  await page.getByRole('button', { name: 'Add it to my habits' }).click();
  await expect(page.locator('.dvc-choose .added')).toHaveText('Added to your habits.');
  await page.getByLabel('I wake up at').fill('05:45');
  await page.getByLabel('I finish dinner at').fill('19:00');
  await expect(score).toHaveText('6 of 6 with the clock');
  await expect(page.locator('.dvc-all')).toContainText('Your day already flows with the clock.');
  await page.goto('/me#habits');
  await expect(page.locator('#habits')).toContainText('Finish dinner three hours before bed');
  expect(errors).toEqual([]);
});

test('abhyanga guide: a safety check, the oil for each dosha, and a timed massage step by step', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/11/2/interactive');
  const go = page.getByRole('button', { name: 'Continue' });
  await expect(go).toBeDisabled();
  await page.getByLabel('I have a fever, flu or a heavy cold').check();
  await go.click();
  await expect(page.getByRole('heading', { name: 'Skip it today' })).toBeVisible();
  await page.getByRole('button', { name: 'Change my answers' }).click();
  await page.getByLabel('I have a fever, flu or a heavy cold').uncheck();
  await page.getByLabel('I am pregnant').check();
  await go.click();
  await expect(page.getByRole('heading', { name: 'Ask your doctor first' })).toBeVisible();
  await page.getByRole('button', { name: 'Change my answers' }).click();
  await page.getByLabel('None of these apply to me').check();
  await expect(page.getByLabel('I am pregnant')).not.toBeChecked();
  await go.click();
  const oil = page.locator('.abh-oil');
  await expect(oil.locator('h3')).toHaveText('Warm sesame oil, plenty of it');
  await page.getByRole('group', { name: 'Oil for' }).getByRole('button', { name: 'Kapha' }).click();
  await expect(oil.locator('h3')).toContainText('dry massage with chickpea flour');
  const current = page.locator('.mindful-steps li[aria-current="step"]');
  const next = page.getByRole('button', { name: 'Next step' });
  await expect(current).toHaveCount(0);
  await page.getByRole('button', { name: 'Start the timer' }).click();
  await expect(current).toContainText('Scalp');
  await expect(page.locator('.abh-figure')).toHaveAttribute('aria-label', /^Where to massage now: Scalp\./);
  await page.getByRole('button', { name: 'Pause' }).click();
  await next.click();
  await expect(current).toContainText('Ears and face');
  await page.getByRole('button', { name: 'Previous step' }).click();
  await expect(current).toContainText('Scalp');
  for (const step of ['Ears and face', 'Neck and shoulders', 'Arms and hands', 'Chest and belly', 'Back and hips', 'Legs', 'Feet']) {
    await next.click();
    await expect(current).toContainText(step);
  }
  await next.click();
  await expect(page.getByText(/^Done\. Rest for 10 to 15 minutes/)).toBeVisible();
  await expect(page.locator('.mindful-steps li.past')).toHaveCount(8);
  await page.getByRole('button', { name: 'Start again' }).click();
  await expect(page.getByRole('button', { name: 'Start the timer' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('wind-down planner: the suggested hour, flags, reordering, saving, and the cheat sheet', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/11/3/interactive');
  const cards = page.locator('.wd-list li');
  const flags = page.locator('.planner-flags li');
  await expect(cards).toHaveCount(5);
  await expect(cards.first()).toContainText(/9:30\s*pm\s*Screens off and out of the bedroom/);
  await expect(page.locator('.wd-total')).toHaveText(/^60 minutes, from 9:30\s*pm to sleep at 10:30\s*pm$/);
  await expect(page.locator('.wd-good')).toBeVisible();
  await page.getByRole('button', { name: 'Remove Screens off and out of the bedroom' }).click();
  await expect(flags).toHaveText(['No screens-off card. Bright screens late in the evening delay sleep: add it, at the start.']);
  await page.getByRole('button', { name: 'Add Gentle stretches' }).click();
  await expect(cards).toHaveCount(5);
  await page.getByRole('button', { name: 'Start from the suggestion' }).click();
  await expect(flags).toHaveCount(0);
  await page.getByRole('button', { name: 'Move Read a printed book earlier' }).click();
  await expect(cards.nth(3)).toContainText('Read a printed book');
  await page.getByRole('button', { name: 'Save as my wind-down' }).click();
  await expect(page.getByText('Saved. It is on your Module 11 cheat sheet and in My Ayurveda.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Save as my wind-down' })).toBeDisabled();
  await page.getByLabel('I want to be asleep at').fill('23:45');
  await expect(flags).toHaveText(['Sleep after 11 runs into Pitta’s night period. If you can, set an earlier time.']);
  await page.goto('/learn/11/cheat-sheet');
  await expect(page.locator('.sheet-wind-down')).toContainText(/Wind-down, 10:45\s*pm:/);
  await expect(page.locator('.sheet-wind-down')).toContainText('A warm drink, no caffeine · Read a printed book · Oil your feet');
  expect(errors).toEqual([]);
});

test('routine builder: the suggestion, practices on and off, times, three to start with, saved everywhere', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/11/4/interactive');
  const count = page.locator('.rb-count');
  const status = page.locator('.rb-ix > p.hint[role="status"]').last();
  await expect(count).toContainText('11 practices');
  await expect(count).toContainText('Chosen to start with: 3 of 3');
  await expect(status).toContainText('Not saved yet.');
  await expect(page.locator('.rb-ix svg[role="img"]')).toHaveAttribute('aria-label', /6:30\s*am Wake up \(one of your three\)/);
  await page.getByRole('checkbox', { name: 'Include Exercise' }).uncheck();
  await expect(count).toContainText('10 practices');
  await page.getByRole('checkbox', { name: 'Include Oil massage' }).check();
  const oil = page.getByRole('slider', { name: 'Time for Oil massage' });
  await expect(oil).toHaveAttribute('aria-valuetext', /^6:50\s*am$/);
  await oil.fill('420');
  await expect(oil).toHaveAttribute('aria-valuetext', /^7:00\s*am$/);
  await page.getByRole('button', { name: 'Start with this: Wake up' }).click();
  await expect(count).toContainText('Chosen to start with: 2 of 3');
  await page.getByRole('button', { name: 'Start with this: Oil massage' }).click();
  await expect(page.getByRole('button', { name: 'Start with this: Oil massage' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: 'Start with this: Toilet' })).toBeDisabled();
  await page.getByRole('button', { name: 'Save my routine' }).click();
  await expect(status).toContainText('Saved. It is on your Module 11 cheat sheet and in My Ayurveda.');
  await expect(page.getByRole('button', { name: 'Save my routine' })).toBeDisabled();
  await page.getByRole('button', { name: 'Add my three to habits' }).click();
  await expect(status).toContainText('Added to your habits: 3.');
  await page.getByRole('group', { name: 'Suggest a routine for' }).getByRole('button', { name: 'Vata' }).click();
  await page.getByRole('button', { name: 'Use this suggestion' }).click();
  await expect(count).toContainText('13 practices');
  await expect(status).toContainText('You have changes that are not saved.');
  await page.reload();
  await expect(count).toContainText('11 practices');
  await page.getByLabel('Wake at').fill('06:00');
  await expect(page.getByRole('slider', { name: 'Time for Oil massage' })).toHaveAttribute('aria-valuetext', /^6:30\s*am$/);
  await page.goto('/learn/11/cheat-sheet');
  const sheet = page.locator('.sheet-routine');
  await expect(sheet).toContainText(/Up at 6:30\s*am, asleep by 10:30\s*pm\./);
  await expect(sheet.locator('li')).toHaveCount(11);
  await expect(sheet.getByRole('img', { name: 'one of your three' })).toHaveCount(3);
  await page.goto('/me#day');
  const summary = page.locator('.routine-summary');
  await expect(summary).toContainText(/11 practices, from 6:30\s*am to 10:30\s*pm\./);
  await expect(summary).toContainText(/Oil massage \(7:00\s*am\)/);
  await expect(page.locator('#habits')).toContainText(/Oil massage at 7:00\s*am/);
  await page.goto('/practice/routine-builder');
  await expect(page.locator('.rb-ix')).toBeVisible();
  expect(errors).toEqual([]);
});

/** Module 12's tools read the date: pin it to 20 February 2027, in late winter by the classical north Indian calendar. */
async function lateWinter(page: Page) {
  await page.clock.setFixedTime(new Date('2027-02-20T10:00:00Z'));
}

test('season wheel: today’s season, the others by button, key and click, the cheat sheet and dates for the south', async ({ page }) => {
  const errors = watchErrors(page);
  await lateWinter(page);
  await page.goto('/learn/12/1/interactive');
  const chips = page.getByRole('group', { name: 'Choose a season' });
  const card = page.locator('.sw-card');
  await expect(chips.getByRole('button', { name: /śiśira/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(card).toContainText('Where you live: 15 January to 14 March. Dates from the classical calendar for north India.');
  await expect(card).toContainText('Today is day 37 of 59 of this season where you live.');
  await expect(card.locator('.cycle-chips')).toContainText('Kapha builds');
  await page.getByRole('button', { name: 'Next season' }).click();
  await expect(chips.getByRole('button', { name: /vasanta/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(card).toContainText('Where you live: 15 March to 14 May.');
  await expect(card.locator('.cycle-chips')).toContainText('Kapha flares');
  await chips.getByRole('button', { name: /vasanta/ }).press('End');
  await expect(chips.getByRole('button', { name: /hemanta/ })).toBeFocused();
  await expect(card).toContainText('Where you live: 15 November to 14 January.');
  await page.locator('.sw-wheel svg text', { hasText: 'varṣā' }).click();
  await expect(chips.getByRole('button', { name: /varṣā/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.sw-wheel > svg')).toHaveAttribute('aria-label', /Selected: varṣā, the rains\. Where you live: 15 July to 14 September\. Today’s season: śiśira, late winter\./);
  await page.goto('/learn/12/cheat-sheet');
  const sheet = page.locator('.sheet-seasons');
  await expect(sheet).toContainText('Next junction: late winter to spring, from 8 March to 21 March.');
  await expect(sheet).toContainText('Take the assessment in Module 4 to see your season to watch.');
  await expect(sheet.locator('li')).toHaveCount(6);
  await expect(sheet.locator('li.now')).toContainText('Late winter');
  await page.goto('/practice/season-wheel');
  await withProfile(page, { region: { seasonModel: 'indian-six', hemisphere: 'south' } });
  await expect(chips.getByRole('button', { name: /varṣā/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(card).toContainText('Where you live: 15 January to 14 March. South of the equator: the classical dates moved six months on.');
  expect(errors).toEqual([]);
});

test('dosha tides: the marker starts at today, the slider and play move it, and the learner’s own seasons', async ({ page }) => {
  const errors = watchErrors(page);
  await lateWinter(page);
  await page.goto('/learn/12/2/interactive');
  const slider = page.getByRole('slider', { name: 'Time of year' });
  const states = page.locator('.tides-states');
  await expect(slider).toHaveValue('2');
  await expect(slider).toHaveAttribute('aria-valuetext', 'Late winter, around 15 February');
  await expect(states).toContainText('Kapha builds');
  await expect(states).toContainText('Vata at rest');
  await expect(states).toContainText('Pitta at rest');
  await expect(page.locator('.tides-ix')).toContainText('Take the assessment in Module 4');
  await slider.fill('5');
  await expect(slider).toHaveAttribute('aria-valuetext', 'Spring, around 1 April');
  await expect(page.locator('.tides-ix > svg')).toHaveAttribute('aria-label', /Spring, around 1 April: Kapha flares, Vata at rest, Pitta at rest\./);
  await page.getByRole('button', { name: 'Play the year' }).click();
  await expect(page.getByRole('button', { name: 'Pause' })).toHaveAttribute('aria-pressed', 'true');
  await expect(slider).toHaveValue('6');
  await page.getByRole('button', { name: 'Pause' }).click();
  await expect(page.getByRole('button', { name: 'Play the year' })).toHaveAttribute('aria-pressed', 'false');
  await withProfile(page, { results: { prakriti: RESULTS.prakriti } });
  await expect(page.locator('.tides-mine')).toHaveText('Your dominant dosha is Pitta: act in the rains, watch out in autumn.');
  await slider.fill('12');
  await expect(states).toContainText('Pitta builds (yours)');
  await expect(page.locator('.tides-mine')).toContainText('This is your season to act');
  await slider.fill('16');
  await expect(page.locator('.tides-mine')).toContainText('This is your season to watch');
  expect(errors).toEqual([]);
});

test('seasonal menus: the season under way, filters for diet, dosha and cooking, and a dish to try', async ({ page }) => {
  const errors = watchErrors(page);
  await lateWinter(page);
  await page.goto('/learn/12/3/interactive');
  // A select inside its label takes the chosen option into its name: match the start.
  const season = page.getByRole('combobox', { name: /^Season/ });
  const status = page.locator('.season-menus > p.hint[role="status"]');
  await expect(season).toHaveValue('shishira');
  await expect(season.locator('option:checked')).toHaveText('Late winter (now)');
  await expect(status).toHaveText('8 dishes for late winter');
  await page.getByLabel('Diet').selectOption('vegetarian');
  await expect(status).toHaveText('7 dishes for late winter');
  await page.getByLabel('Suits').selectOption('kapha');
  await expect(status).toHaveText('5 dishes for late winter');
  await page.getByRole('group', { name: 'Cooking' }).getByRole('button', { name: 'Global' }).click();
  await expect(status).toHaveText('1 dish for late winter');
  const dish = page.locator('.season-dish');
  await expect(dish).toHaveCount(1);
  await dish.getByRole('button', { name: /^Try this week ?: .+$/ }).click();
  await expect(dish.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.season-pick')).toHaveText(/^Your pick for this week: .+\.$/);
  await season.selectOption('hemanta');
  await page.getByRole('group', { name: 'Cooking' }).getByRole('button', { name: 'All' }).click();
  await expect(status).toHaveText(/^\d+ dishes for early winter$/);
  expect(errors).toEqual([]);
});

test('junction planner: the next junction with dated steps, the ones around it, steps ticked and a habit', async ({ page }) => {
  const errors = watchErrors(page);
  await lateWinter(page);
  await page.goto('/learn/12/4/interactive');
  const card = page.locator('.jp-card');
  const progress = page.locator('.jp-progress');
  const steps = page.locator('.jp-steps > li');
  await expect(card).toContainText('Your next change of season');
  await expect(card.getByRole('heading')).toContainText('Late winter to Spring');
  await expect(card).toContainText('The junction runs from 8 March to 21 March. Spring begins on 15 March.');
  await expect(steps).toHaveCount(4);
  await expect(steps.nth(0)).toContainText('Step 1, from 8 March');
  await expect(steps.nth(3)).toContainText('Step 4, from 19 March');
  await steps.nth(0).getByRole('checkbox').check();
  await expect(progress).toHaveText('1 of 4 steps done');
  for (let i = 1; i < 4; i++) await steps.nth(i).getByRole('checkbox').check();
  await expect(progress).toHaveText('All four quarters done: the new season’s regimen is now yours.');
  await page.getByRole('button', { name: 'Later junction' }).click();
  await expect(card.getByRole('heading')).toContainText('Spring to Summer');
  await expect(card).toContainText('Another change of season');
  await expect(progress).toHaveText('0 of 4 steps done');
  await page.getByRole('button', { name: 'Earlier junction' }).click();
  await page.getByRole('button', { name: 'Earlier junction' }).click();
  await expect(card.getByRole('heading')).toContainText('Early winter to Late winter');
  await expect(card).toContainText('This junction has passed.');
  await page.getByRole('button', { name: 'Later junction' }).click();
  await expect(progress).toContainText('All four quarters done');
  await page.getByRole('button', { name: 'Add step 1 to my habits' }).click();
  await expect(page.locator('.jp-ix .added')).toHaveText('Added to your habits.');
  await page.goto('/me');
  await expect(page.locator('#habits')).toContainText('Lighten one meal');
  expect(errors).toEqual([]);
});

test('seasons of a life: each classic’s stage and the leading dosha by age, where they disagree, and energy use', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/12/4/interactive-2');
  const slider = page.getByRole('slider', { name: 'Age' });
  const facts = page.locator('.life-facts');
  const dosha = page.locator('.life-dosha');
  const energy = page.locator('.life-energy');
  await expect(slider).toHaveValue('35');
  await expect(facts).toContainText('the middle years (16 to 70)');
  await expect(facts).toContainText('the middle years (30 to 60)');
  await expect(dosha).toContainText('Leading dosha: Pitta');
  await expect(energy).toContainText('about 100% of the adult level');
  await slider.fill('10');
  await expect(slider).toHaveAttribute('aria-valuetext', '10 years');
  await expect(facts).toContainText('childhood (birth to 16)');
  await expect(facts).toContainText('the young years (birth to 30)');
  await expect(dosha).toContainText('Leading dosha: Kapha');
  await expect(energy).toContainText('about 125% of the adult level');
  await slider.fill('20');
  await expect(dosha).toContainText('Turning from Kapha to Pitta: the two classics draw the line in different places.');
  await slider.fill('65');
  await expect(dosha).toContainText('Turning from Pitta to Vata');
  await slider.fill('98');
  await expect(energy).toContainText('The study’s oldest people were 95');
  await slider.fill('0');
  await expect(slider).toHaveAttribute('aria-valuetext', 'Birth');
  await expect(page.locator('.life-ix > svg')).toHaveAttribute('aria-label', 'At Birth: Sushruta, childhood (birth to 16); Charaka, the young years (birth to 30)');
  expect(errors).toEqual([]);
});

test('guna dial: eight scenes by button and slider, each with its mix, the leading quality and what helps', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/13/1/interactive');
  const slider = page.getByRole('slider', { name: 'Scene' });
  const title = page.locator('.gd-title');
  const lead = page.locator('.gd-lead');
  const prev = page.getByRole('button', { name: 'Previous scene' });
  const next = page.getByRole('button', { name: 'Next scene' });
  await expect(slider).toHaveAttribute('aria-valuetext', 'A calm morning');
  await expect(prev).toBeDisabled();
  await expect(lead).toHaveText('Sattva leads');
  await next.click();
  await expect(title).toHaveText('The deadline rush');
  await expect(slider).toHaveAttribute('aria-valuetext', 'The deadline rush');
  await expect(lead).toHaveText('Rajas leads');
  await expect(page.locator('.guna-bars li.g-rajas')).toContainText('75%');
  await expect(page.locator('.gd-body > svg')).toHaveAttribute('aria-label', 'The triangle of the three qualities, with the dot for The deadline rush: sattva 15%, rajas 75%, tamas 10%.');
  await expect(page.locator('.gd-shows dt')).toHaveText(['Thought', 'Speech', 'Action']);
  await expect(page.locator('.gd-nudge')).toContainText('What helps:');
  await slider.fill('6');
  await expect(title).toHaveText('Scrolling at 1 a.m.');
  await expect(lead).toHaveText('Tamas leads');
  await slider.fill('7');
  await expect(page.locator('.gd-slider .label')).toHaveText('Scene 8 of 8');
  await expect(next).toBeDisabled();
  await prev.click();
  await expect(title).toHaveText('Scrolling at 1 a.m.');
  expect(errors).toEqual([]);
});

test('guna mirror: twelve answers, the point in the triangle with scores and prompts, care for heaviness, start again', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/13/2/interactive');
  const groups = page.locator('.mirror-list fieldset');
  const show = page.getByRole('button', { name: 'Show my mirror' });
  const status = page.locator('.mirror-actions .muted');
  const result = page.locator('.mirror-result');
  const answerAll = async (ratings: string[]) => {
    // The statements run sattva, rajas, tamas in turn.
    for (let i = 0; i < 12; i++) await groups.nth(i).getByRole('radio', { name: ratings[i % 3], exact: true }).check();
  };
  await expect(groups).toHaveCount(12);
  await expect(show).toBeDisabled();
  await expect(status).toHaveText('0 of 12 answered. Answer all twelve to see your mirror.');
  await answerAll(['Sometimes', 'Often', 'Rarely']);
  await expect(status).toHaveText('12 of 12 answered');
  await show.click();
  await expect(result.getByRole('heading', { name: 'Your two weeks in the triangle' })).toBeFocused();
  await expect(result.locator('.mirror-lead')).toContainText('Rajas has led these two weeks');
  await expect(result).toContainText('Sattva 4 of 8, rajas 8 of 8, tamas 0 of 8.');
  await expect(result.locator('.mirror-body > svg')).toHaveAttribute('aria-label', 'Your answers as a point in the triangle of the three qualities: sattva 33%, rajas 60%, tamas 7%.');
  await expect(result.locator('.mirror-prompts li')).toHaveCount(2);
  await expect(result).toContainText('Take the assessment in Module 4 to see your own row of the grid.');
  await expect(result.locator('.safety')).toHaveCount(0);
  // Loss of interest rated often hides the old result, and the new one brings the advice to see a doctor.
  await groups.nth(11).getByRole('radio', { name: 'Often', exact: true }).check();
  await expect(result).toHaveCount(0);
  await show.click();
  await expect(result.locator('.safety')).toContainText('Heaviness that lasts can be more than a mood');
  await result.getByRole('button', { name: 'Start again' }).click();
  await expect(result).toHaveCount(0);
  await expect(show).toBeDisabled();
  await expect(page.locator('.mirror-list input:checked')).toHaveCount(0);
  // With a saved constitution, the learner's own row of the grid.
  await withProfile(page, { results: RESULTS });
  await answerAll(['Often', 'Sometimes', 'Rarely']);
  await show.click();
  await expect(result).toContainText('In the Pitta row of the grid, Sattva looks like this: clear, focused, a fair and warm leader.');
  await page.goto('/practice/guna-mirror');
  await expect(groups).toHaveCount(12);
  expect(errors).toEqual([]);
});

test('three bowls: one at a time, every answer explained, garlic and onion either way, and the score at the end', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/13/3/interactive');
  const card = page.locator('.bowls-card');
  const bowl = (name: string) => card.getByRole('button', { name, exact: true });
  const next = () => card.getByRole('button', { name: 'Next', exact: true }).click();
  await expect(card.locator('.label')).toHaveText('1 of 20 · Food');
  await expect(card.getByRole('heading')).toHaveText('Freshly cooked mung dal and rice');
  await bowl('Sattvic').click();
  await expect(card.locator('.sort-feedback.right')).toContainText('Yes: Sattvic.');
  await expect(card.locator('.sort-feedback')).toContainText('a classic sattvic meal');
  await next();
  await expect(card.getByRole('heading')).toHaveText('A double espresso');
  await bowl('Tamasic').click();
  await expect(card.locator('.sort-feedback.wrong')).toContainText('Usually Rajasic.');
  await next();
  for (const name of ['Tamasic', 'Sattvic', 'Rajasic']) {
    await bowl(name).click();
    await next();
  }
  await expect(card.getByRole('heading')).toHaveText('Garlic');
  await bowl('Tamasic').click();
  await expect(card.locator('.sort-feedback.right')).toContainText('Yes: Rajasic and Tamasic both count, because the traditions disagree.');
  await next();
  const rest = ['Sattvic', 'Rajasic', 'Tamasic', 'Rajasic', 'Sattvic', 'Tamasic', 'Rajasic', 'Rajasic', 'Sattvic', 'Tamasic', 'Rajasic', 'Sattvic', 'Tamasic', 'Rajasic'];
  for (const [i, name] of rest.entries()) {
    await bowl(name).click();
    if (i < rest.length - 1) await next();
  }
  await card.getByRole('button', { name: 'See my bowls' }).click();
  await expect(page.locator('.bowls-ix .ix-result')).toContainText('19 of 20 in a bowl the teaching would choose.');
  const tamasic = page.locator('.bowl-col.g-tamas');
  await expect(tamasic.locator('li.missed')).toContainText('A double espresso');
  await expect(tamasic.locator('li', { hasText: 'Garlic' })).toContainText('Disputed');
  await page.getByRole('button', { name: 'Sort again' }).click();
  await expect(card.locator('.label')).toHaveText('1 of 20 · Food');
  await expect(page.locator('.bowl-col li')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('sattva planner: up to three practices, the learner’s dosha marked, the week into the habits and the cheat sheet', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/13/4/interactive');
  const count = page.locator('.sp-head [role="status"]');
  const week = page.locator('.sp-week');
  const chosen = ['Five quiet minutes before breakfast', 'Three breaths before answering in anger', 'One kind act a day'];
  await expect(count).toHaveText('0 of 3 chosen');
  await expect(week).toContainText('Nothing chosen yet.');
  await expect(page.locator('.sp-yours')).toHaveCount(0);
  await withProfile(page, { results: RESULTS });
  await expect(page.locator('.sp-yours')).toHaveCount(7);
  for (const name of ['Five quiet minutes before breakfast', 'Two hours a week outdoors', 'Three breaths before answering in anger']) await page.getByLabel(name).check();
  await expect(count).toHaveText('3 of 3 chosen');
  await expect(page.getByText('Three chosen. Untick one to choose another.')).toBeVisible();
  await expect(page.getByLabel('One kind act a day')).toBeDisabled();
  await page.getByLabel('Two hours a week outdoors').uncheck();
  await expect(page.getByLabel('One kind act a day')).toBeEnabled();
  await page.getByLabel('One kind act a day').check();
  await expect(week.locator('ol li')).toHaveText(chosen);
  await page.getByRole('button', { name: 'Add to my habits' }).click();
  await expect(week.locator('.added')).toHaveText('Added to your habits.');
  await page.goto('/me#habits');
  await expect(page.locator('#habits')).toContainText('Three breaths before answering in anger');
  await page.goto('/learn/13/cheat-sheet');
  await expect(page.locator('.sheet-mind')).toContainText('Your row of the grid, Pitta: at its best clear, focused, a fair and warm leader;');
  await expect(page.locator('.sheet-mind li')).toHaveText(chosen);
  await page.goto('/learn/13/4/interactive');
  await expect(count).toHaveText('3 of 3 chosen');
  await expect(week.locator('.added')).toHaveText('Already in your habits');
  expect(errors).toEqual([]);
});

test('vayu directions: five vayus by button and figure, each with its seat and direction, and four guided breaths', async ({ page }) => {
  await page.clock.install();
  const errors = watchErrors(page);
  await page.goto('/learn/14/1/interactive');
  const panel = page.locator('.vayu-panel');
  await expect(page.getByRole('button', { name: 'Prana', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(panel).toContainText('The head');
  for (const [name, seat, direction] of [['Udana', 'The chest', 'Upward'], ['Vyana', 'The heart', 'Outward, from the centre to the limbs'], ['Samana', 'Beside the digestive fire', 'Towards the centre'], ['Apana', 'The large intestine', 'Downward']]) {
    await page.getByRole('button', { name, exact: true }).click();
    await expect(panel).toContainText(seat!);
    await expect(panel).toContainText(direction!);
  }
  await expect(page.locator('.vayu-svg')).toHaveAttribute('aria-label', 'A seated figure with arrows showing apāna, the downward breath. Seat: The large intestine. Direction: Downward.');
  // The figure itself picks a vayu too.
  await page.locator('.vayu-svg').getByText('prāṇa').click();
  await expect(page.getByRole('button', { name: 'Prana', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Begin four breaths' }).click();
  const phase = page.locator('.vayu-phase');
  await expect(phase).toContainText('Breath 1 of 4');
  await expect(phase).toContainText('Breathe in');
  await page.clock.runFor(4_500);
  await expect(phase).toContainText('Breathe out');
  await page.clock.runFor(6_000);
  await expect(phase).toContainText('Breath 2 of 4');
  await page.clock.runFor(31_000);
  await expect(phase).toHaveText('Four breaths done. Notice how you feel.');
  await page.getByRole('button', { name: 'Again' }).click();
  await expect(phase).toContainText('Breath 1 of 4');
  await page.getByRole('button', { name: 'Stop' }).click();
  await expect(page.getByRole('button', { name: 'Begin four breaths' })).toBeVisible();
  // Choosing another vayu starts its own breaths afresh.
  await page.getByRole('button', { name: 'Samana', exact: true }).click();
  await expect(page.locator('.vayu-breath')).toContainText('Rest a hand on the navel.');
  expect(errors).toEqual([]);
});

test('nadi animation: the flow pauses and plays, and the nostril check reads each side and logs it for this visit only', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/14/2/interactive');
  await expect(page.locator('.nadi-svg')).toHaveAttribute('aria-label', /^Three channels run up the spine/);
  await page.getByRole('button', { name: 'Pause the flow' }).click();
  await page.getByRole('button', { name: 'Play the flow' }).click();
  await expect(page.getByRole('button', { name: 'Pause the flow' })).toBeVisible();
  await expect(page.locator('.nadi-steps li')).toHaveCount(4);
  const result = page.locator('.nadi-result');
  const log = page.locator('.nadi-log li');
  await page.getByRole('button', { name: 'Left', exact: true }).click();
  await expect(result).toContainText('a time of Ida');
  await expect(result).toContainText('nasal cycle');
  await expect(log).toHaveCount(1);
  await expect(log.first()).toContainText(': Left');
  await page.getByRole('button', { name: 'Check again' }).click();
  await page.getByRole('button', { name: 'About the same' }).click();
  await expect(result).toContainText('Sushumna');
  await page.getByRole('button', { name: 'Check again' }).click();
  await page.getByRole('button', { name: 'Right', exact: true }).click();
  await expect(result).toContainText('a time of Pingala');
  await expect(log).toHaveCount(3);
  await expect(page.locator('.nadi-ix .safety')).toContainText('blocked for weeks');
  await page.reload();
  await expect(page.locator('.nadi-log')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('marma layer: each region drawn with its points, a filter by structure, every point explained, and all 107 counted', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/14/3/interactive');
  const regions = page.getByRole('group', { name: 'Region' });
  const filters = page.getByRole('group', { name: 'Structure' });
  const list = page.locator('.marma-list li');
  const panel = page.locator('.marma-panel');
  for (const [name, n, kinds] of [['Arms', 22, 11], ['Legs', 22, 11], ['Chest and belly', 12, 8], ['Back', 14, 7], ['Head and neck', 37, 14]] as const) {
    await regions.getByRole('button', { name }).click();
    await expect(page.locator('.marma-sum')).toHaveText(`${n} points in ${kinds} places`);
    await expect(list).toHaveCount(kinds);
    await expect(page.locator('.marma-spot')).toHaveCount(kinds);
  }
  await page.getByRole('button', { name: /^\d+ Shankha/ }).click();
  await expect(panel.locator('h3')).toContainText('Shankha');
  await expect(panel).toContainText('The temples');
  await expect(panel).toContainText('Bone');
  await expect(panel).toContainText('Fatal soon after injury');
  await filters.getByRole('button', { name: 'Bone' }).click();
  await expect(list).toHaveCount(1);
  await regions.getByRole('button', { name: 'Arms' }).click();
  await expect(page.getByText('This region has no points of this kind.')).toBeVisible();
  await filters.getByRole('button', { name: 'Joint' }).click();
  await expect(list).toHaveCount(2);
  await expect(panel.locator('h3')).toContainText('Manibandha');
  // A point on the drawing opens too: the elbow is number 7 in the arm.
  await page.locator('.marma-spot').filter({ hasText: /^7$/ }).click();
  await expect(panel.locator('h3')).toContainText('Kurpara');
  await expect(panel).toContainText('Three finger-widths');
  await filters.getByRole('button', { name: 'All structures' }).click();
  await expect(list).toHaveCount(11);
  const bars = page.locator('.marma-bars li');
  const countBy = page.getByRole('group', { name: 'Count all 107 by' });
  await expect(bars).toHaveCount(5);
  await expect(bars.nth(4)).toContainText('Head and neck');
  await expect(bars.nth(4).locator('b')).toHaveText('37');
  await countBy.getByRole('button', { name: 'Structure' }).click();
  await expect(bars.nth(1).locator('b')).toHaveText('41');
  await countBy.getByRole('button', { name: 'Effect' }).click();
  await expect(bars.nth(3)).toContainText('Disabling');
  await expect(bars.nth(3).locator('b')).toHaveText('44');
  await expect(page.locator('.marma-total')).toHaveText('107 points');
  expect(errors).toEqual([]);
});

test('self-marma routine: a safety check with both outcomes, then six timed steps with the point lit', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/14/4/interactive');
  const go = page.getByRole('button', { name: 'Continue' });
  await expect(go).toBeDisabled();
  await page.getByLabel('I am pregnant').check();
  await go.click();
  await expect(page.getByRole('heading', { name: 'Please skip the routine for now' })).toBeVisible();
  await page.getByRole('button', { name: 'Change my answers' }).click();
  await page.getByLabel('I am pregnant').uncheck();
  await page.getByLabel(/bleeding disorder/).check();
  await go.click();
  await expect(page.getByRole('heading', { name: 'Ask your doctor first' })).toBeVisible();
  await page.getByRole('button', { name: 'Change my answers' }).click();
  await page.getByLabel('None of these apply to me').check();
  await expect(page.getByLabel(/bleeding disorder/)).not.toBeChecked();
  await go.click();
  const current = page.locator('.mindful-steps li[aria-current="step"]');
  const next = page.getByRole('button', { name: 'Next step' });
  await expect(page.getByText(/^Six minutes, six steps\./)).toBeVisible();
  await expect(current).toHaveCount(0);
  await page.getByRole('button', { name: 'Start the timer' }).click();
  await expect(current).toContainText('Centre of the palms');
  await expect(page.locator('.sm-figure')).toHaveAttribute('aria-label', 'Where to touch: Centre of the palms.');
  await expect(page.locator('.sm-pulse')).toHaveCount(1);
  await page.getByRole('button', { name: 'Pause' }).click();
  for (const step of ['Web of the thumb', 'Centre of the soles', 'Web of the big toe', 'Between the eyebrows']) {
    await next.click();
    await expect(current).toContainText(step);
  }
  await expect(page.locator('.mindful-now')).toContainText('Wipe the oil from one fingertip first.');
  await page.getByRole('button', { name: 'Previous step' }).click();
  await expect(current).toContainText('Web of the big toe');
  await next.click();
  await next.click();
  await expect(current).toContainText('Rest');
  await expect(page.locator('.sm-pulse')).toHaveCount(0);
  await next.click();
  await expect(page.getByText(/^Done\. Wash the oil from your hands/)).toBeVisible();
  await expect(page.locator('.mindful-steps li.past')).toHaveCount(6);
  await page.getByRole('button', { name: 'Start again' }).click();
  await expect(page.getByRole('button', { name: 'Start the timer' })).toBeVisible();
  // The same routine is a practice tool of its own.
  await page.goto('/practice/self-marma');
  await expect(page.getByRole('button', { name: 'Continue' })).toBeDisabled();
  expect(errors).toEqual([]);
});

test('chakra explorer: seven chakras by button and figure, the text\'s details beside the modern additions, each drawn large', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/15/1/interactive');
  const panel = page.locator('.chakra-panel');
  const figure = page.locator('.chakra-svg');
  await expect(page.getByRole('button', { name: '1 Muladhara' })).toHaveAttribute('aria-pressed', 'true');
  for (const text of ['Chakra 1 of 7', 'root support', 'Crimson', 'A yellow square, the shape of earth', 'laṃ', 'sounds like LUM', 'From the Shat-chakra-nirupana of 1577']) {
    await expect(panel).toContainText(text);
  }
  await expect(page.locator('.chakra-big')).toHaveAttribute('aria-label', 'The shape of Muladhara, drawn as a lotus of 4 petals.');
  await expect(page.locator('.chakra-big path[pathLength]')).toHaveCount(4);
  for (const [name, n, place, petals] of [['Svadhishthana', 2, 'The root of the genitals', '6'], ['Manipura', 3, 'The navel', '10'], ['Anahata', 4, 'The heart', '12'], ['Vishuddha', 5, 'The throat', '16'], ['Ajna', 6, 'Between the eyebrows', '2']] as const) {
    await page.getByRole('button', { name: `${n} ${name}` }).click();
    await expect(panel).toContainText(`Chakra ${n} of 7`);
    await expect(panel).toContainText(place);
    await expect(panel.locator('dd').nth(3)).toHaveText(petals);
  }
  await page.getByRole('button', { name: '7 Sahasrara' }).click();
  await expect(panel).toContainText('A thousand');
  await expect(panel).not.toContainText('Seed sound');
  await expect(figure).toHaveAttribute('aria-label', 'A seated figure with seven chakras along the spine, from the base to the crown. View: Traditional. Selected: Sahasrara, The crown of the head, or just above it.');
  // The modern view: name, rainbow colour and theme, marked as twentieth-century additions.
  await page.getByRole('button', { name: 'Modern', exact: true }).click();
  for (const text of ['Crown chakra', 'Violet, or white', 'Spiritual connection', 'Modern Western additions']) await expect(panel).toContainText(text);
  await expect(panel).not.toContainText('Petal colour');
  // The figure picks a chakra too.
  await figure.locator('.chakra-g').first().click();
  await expect(page.getByRole('button', { name: '1 Muladhara' })).toHaveAttribute('aria-pressed', 'true');
  await expect(panel).toContainText('Root chakra');
  await page.getByRole('button', { name: 'Draw it again' }).click();
  await expect(page.locator('.chakra-big path[pathLength]')).toHaveCount(4);
  expect(errors).toEqual([]);
});

test('chakra explorer in 15.2 and 15.3: only the lower three, then only the upper four, can be chosen', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/15/2/interactive');
  const chips = page.locator('.chakra-side .chip-btn');
  await expect(chips).toHaveText(['1 Muladhara', '2 Svadhishthana', '3 Manipura']);
  await expect(page.getByText(/^This lesson looks closely at the first three/)).toBeVisible();
  await page.goto('/learn/15/3/interactive');
  await expect(chips).toHaveText(['4 Anahata', '5 Vishuddha', '6 Ajna', '7 Sahasrara']);
  await expect(page.getByRole('button', { name: '4 Anahata' })).toHaveAttribute('aria-pressed', 'true');
  // A faded chakra outside the lesson's range does not take the selection.
  await page.locator('.chakra-svg .chakra-g').first().click({ force: true });
  await expect(page.getByRole('button', { name: '4 Anahata' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: '6 Ajna' }).click();
  await expect(page.locator('.chakra-panel')).toContainText('Two white petals, bearing the letters HA and KSHA');
  await expect(page.locator('.chakra-big')).toHaveAttribute('aria-label', 'The shape of Ajna, drawn as a lotus of 2 petals.');
  expect(errors).toEqual([]);
});

test('energy rising: eight stages by step or by play, ending at the crown, with the teacher note', async ({ page }) => {
  await page.clock.install();
  const errors = watchErrors(page);
  await page.goto('/learn/15/4/interactive');
  const ix = page.locator('.rising-ix');
  const label = ix.locator('.rising-side > .label');
  const text = ix.locator('.rising-text');
  const next = ix.getByRole('button', { name: 'Next', exact: true });
  const back = ix.getByRole('button', { name: 'Back', exact: true });
  await expect(label).toHaveText('Stage 1 of 8');
  await expect(text).toContainText('coiled three and a half times');
  await expect(back).toBeDisabled();
  await next.click();
  await expect(label).toHaveText('Stage 2 of 8');
  await expect(text).toContainText('wakes in Muladhara');
  await back.click();
  await expect(label).toHaveText('Stage 1 of 8');
  await ix.getByRole('button', { name: 'Play' }).click();
  await page.clock.runFor(2_700);
  await expect(label).toHaveText('Stage 2 of 8');
  await ix.getByRole('button', { name: 'Pause' }).click();
  await page.clock.runFor(10_000);
  await expect(label).toHaveText('Stage 2 of 8');
  await ix.getByRole('button', { name: 'Play' }).click();
  await page.clock.runFor(2_600 * 6 + 200);
  await expect(label).toHaveText('Stage 8 of 8');
  await expect(text).toContainText('unites with Shiva');
  await expect(ix.getByRole('button', { name: 'Play' })).toBeVisible();
  await expect(next).toBeDisabled();
  await expect(ix.locator('.rising-svg')).toHaveAttribute('aria-label', /^Kundalini rising along the central channel\. At the crown/);
  await ix.getByRole('button', { name: 'Start again' }).click();
  await expect(label).toHaveText('Stage 1 of 8');
  await expect(ix).toContainText('Forceful practices to raise Kundalini need a qualified teacher.');
  expect(errors).toEqual([]);
});

test('correspondences matrix: the two dosha maps agree only at the navel; rows and layers light the figure', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/15/4/interactive-2');
  const doshas = page.locator('.matrix-table tbody td:nth-child(3)');
  const byElement = ['Kapha', 'Kapha', 'Pitta', 'Vata', 'Vata', 'None', 'None'];
  const byZone = ['Vata', 'Vata', 'Pitta', 'Kapha', 'Kapha', 'Kapha', 'None'];
  await expect(doshas).toHaveText(byElement);
  await page.getByRole('button', { name: 'Body zone' }).click();
  await expect(doshas).toHaveText(byZone);
  expect(byElement.filter((d, i) => d !== 'None' && d === byZone[i])).toEqual(['Pitta']);
  await expect(page.getByText('Vata: below the navel')).toBeVisible();
  await page.getByRole('button', { name: '4 Anahata' }).click();
  await expect(page.locator('.matrix-table tr.on')).toContainText('vyāna, udāna');
  await expect(page.locator('.matrix-stage svg')).toHaveAttribute('aria-label', 'A seated figure showing the seven chakras, the seats of the five vayus and the doshas. Selected: Anahata.');
  const vayus = page.getByRole('button', { name: 'Vayus', exact: true });
  await vayus.click();
  await expect(vayus).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('.matrix-stage svg').getByText('prāṇa')).toHaveCount(0);
  await vayus.click();
  await expect(page.locator('.matrix-stage svg').getByText('prāṇa')).toHaveCount(1);
  await page.getByRole('button', { name: 'Doshas', exact: true }).click();
  await expect(page.locator('.matrix-legend')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('chakra meditation: a chosen length shared across ten steps, a centre lit at a time, pause, step and start again', async ({ page }) => {
  await page.clock.install();
  const errors = watchErrors(page);
  await page.goto('/learn/15/5/interactive');
  const steps = page.locator('.mindful-steps li');
  const current = page.locator('.mindful-steps li[aria-current="step"]');
  await expect(steps).toHaveCount(10);
  await expect(steps.nth(1)).toContainText('1:06');
  await expect(steps.nth(8)).toContainText('0:48');
  await page.getByRole('button', { name: '7 min' }).click();
  await expect(steps.nth(1)).toContainText('0:40');
  await expect(steps.nth(8)).toContainText('0:50');
  await page.getByRole('button', { name: 'Start', exact: true }).click();
  await expect(current).toContainText('Settle');
  await expect(page.getByRole('group', { name: 'Length' })).toHaveCount(0);
  await page.clock.runFor(60_500);
  await expect(current).toContainText('Base of the spine');
  await expect(page.locator('.cm-figure')).toHaveAttribute('aria-label', 'Where to rest your attention: Base of the spine.');
  await expect(page.locator('.mindful-now')).toContainText('LAM');
  await page.getByRole('button', { name: 'Pause' }).click();
  await page.getByRole('button', { name: 'Next step' }).click();
  await expect(current).toContainText('Low belly');
  await page.getByRole('button', { name: 'Previous step' }).click();
  await expect(current).toContainText('Base of the spine');
  for (let i = 0; i < 9; i++) await page.getByRole('button', { name: 'Next step' }).click();
  await expect(page.getByText('Done. Sit for a moment before you get up.')).toBeVisible();
  await expect(page.locator('.mindful-steps li.past')).toHaveCount(10);
  await page.getByRole('button', { name: 'Start again' }).click();
  await expect(page.getByRole('group', { name: 'Length' })).toBeVisible();
  await expect(page.getByText('Choose a length, sit comfortably and start when you are ready.')).toBeVisible();
  await expect(page.locator('.cm-care')).toContainText('Stop whenever you like.');
  expect(errors).toEqual([]);
});

/** A Kapha constitution, for the Module 16 tools that start from the learner's dosha. */
const KAPHA = {
  prakriti: { ...RESULTS.prakriti, percent: { vata: 20, pitta: 25, kapha: 55 }, type: 'K', order: ['kapha', 'pitta', 'vata'] },
};

test('same pose, three ways: Warrior II for each dosha with its cues, and the three stances side by side', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/16/1/interactive');
  const choose = page.getByRole('group', { name: 'Practise it the way of' });
  const now = page.locator('.pose-now');
  const figure = page.locator('.pose-top svg');
  await expect(choose.getByRole('button', { name: 'Vata', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(now.locator('h3')).toHaveText('Grounding and steady');
  await expect(now.locator('dt')).toHaveText(['Stance', 'Breath', 'Pace and hold', 'Focus', 'Watch for']);
  await expect(now).toContainText('A shorter stance, so you feel stable.');
  await expect(now.locator('.iast')).toHaveText('vīrabhadrāsana');
  for (const [name, aim, cue] of [['Pitta', 'Cool and unhurried', 'at about three quarters of your full effort'], ['Kapha', 'Energising and warming', '8 to 10 breaths on each side']] as const) {
    await choose.getByRole('button', { name, exact: true }).click();
    await expect(now.locator('h3')).toHaveText(aim);
    await expect(now).toContainText(cue);
    await expect(figure).toHaveAttribute('aria-label', `Warrior II the ${name} way: ${aim.toLowerCase()}.`);
  }
  const compare = page.getByRole('button', { name: 'Compare the three stances' });
  await expect(compare).toHaveAttribute('aria-expanded', 'false');
  await compare.click();
  await expect(compare).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('.ptw-compare .ptw-cap')).toHaveText(['Vata', 'Pitta', 'Kapha']);
  await expect(page.locator('.ptw-compare svg')).toHaveAttribute('aria-label', /^Warrior II three ways: vata with a shorter stance/);
  await compare.click();
  await expect(page.locator('.ptw-compare')).toHaveCount(0);
  await expect(page.getByText(/^Practising by dosha is modern teaching, not classical\./)).toBeVisible();
  expect(errors).toEqual([]);
});

test('sun salutation: twelve positions a half-round, played at a pace or step by step, each leg leading once', async ({ page }) => {
  await page.clock.install();
  const errors = watchErrors(page);
  await page.goto('/learn/16/2/interactive');
  const ix = page.locator('.sn-ix');
  const label = ix.locator('.pose-now > .label');
  const name = ix.locator('.pose-now h3');
  const pace = ix.getByRole('group', { name: 'Pace' });
  const mode = ix.getByRole('group', { name: 'Mode' });
  await expect(pace.getByRole('button', { name: 'Moderate' })).toHaveAttribute('aria-pressed', 'true');
  await expect(label).toHaveText('Position 1 of 12 · Half-round 1 of 2: the right leg leads');
  await expect(name).toHaveText('Prayer Pose');
  await expect(ix).toContainText('Choose a pace and press Start, or go through the positions step by step.');
  await expect(ix.getByRole('button', { name: 'Previous position' })).toBeDisabled();
  await expect(ix.locator('.sn-dots button')).toHaveCount(12);
  await ix.getByRole('button', { name: 'Start', exact: true }).click();
  await page.clock.runFor(4_000 * 3 + 300);
  await expect(label).toHaveText('Position 4 of 12 · Half-round 1 of 2: the right leg leads');
  await expect(name).toHaveText('Equestrian Pose');
  await expect(ix.locator('.pose-breath')).toContainText('Breathe in');
  await expect(ix).toContainText('step the right foot back');
  await ix.getByRole('button', { name: 'Pause', exact: true }).click();
  await page.clock.runFor(10_000);
  await expect(label).toContainText('Position 4 of 12');
  await expect(ix.getByRole('button', { name: 'Resume', exact: true })).toBeVisible();
  // The dots jump to a position; after the twelfth comes the second half-round, the left leg leading.
  await ix.getByRole('button', { name: 'Position 12: Prayer Pose.' }).click();
  await expect(label).toContainText('Position 12 of 12');
  await ix.getByRole('button', { name: 'Next position' }).click();
  await expect(label).toHaveText('Position 1 of 12 · Half-round 2 of 2: the left leg leads');
  // Step by step keeps the place, and ends the round at the twelfth position of the second half.
  await mode.getByRole('button', { name: 'Step by step' }).click();
  await expect(label).toHaveText('Position 1 of 12 · Half-round 2 of 2: the left leg leads');
  await expect(ix.getByRole('button', { name: /^(Start|Resume|Pause)$/ })).toHaveCount(0);
  await ix.getByRole('button', { name: 'Position 4: Equestrian Pose.' }).click();
  await expect(ix).toContainText('step the left foot back');
  await ix.getByRole('button', { name: 'Position 6: Eight-Point Salute.' }).click();
  await expect(ix.locator('.pose-breath')).toContainText('Pause, breath out');
  await ix.getByRole('button', { name: 'Position 12: Prayer Pose.' }).click();
  await expect(ix).toContainText('One full round: each leg has led once.');
  await expect(ix.getByRole('button', { name: 'Next position' })).toBeDisabled();
  await ix.getByRole('button', { name: 'Start again' }).click();
  await expect(label).toHaveText('Position 1 of 12 · Half-round 1 of 2: the right leg leads');
  // At the brisk pace the whole round takes a minute.
  await mode.getByRole('button', { name: 'Play' }).click();
  await pace.getByRole('button', { name: 'Brisk' }).click();
  await expect(ix).toContainText('For kapha: a quicker rhythm');
  await ix.getByRole('button', { name: 'Start', exact: true }).click();
  await page.clock.runFor(2_500 * 24 + 500);
  await expect(ix).toContainText('One full round: each leg has led once.');
  await expect(ix.getByRole('button', { name: /^(Start|Resume|Pause)$/ })).toHaveCount(0);
  await expect(ix.locator('.cm-care')).toContainText('Skip or soften any position that hurts.');
  expect(errors).toEqual([]);
});

test('pose player: a fifteen-minute sequence for each dosha, pose by pose, with flows that follow the breath', async ({ page }) => {
  await page.clock.install();
  const errors = watchErrors(page);
  await page.goto('/learn/16/3/interactive');
  const ix = page.locator('.pp-ix');
  const label = ix.locator('.pose-now > .label');
  const name = ix.locator('.pose-now h3');
  const steps = ix.locator('.mindful-steps li');
  const current = ix.locator('.mindful-steps li[aria-current="step"]');
  const sequence = ix.getByRole('group', { name: 'Sequence' });
  await expect(sequence.getByRole('button')).toHaveText(['Vata: Grounding', 'Pitta: Cooling', 'Kapha: Energising']);
  await expect(sequence.getByRole('button', { name: 'Vata: Grounding' })).toHaveAttribute('aria-pressed', 'true');
  await expect(steps).toHaveCount(13);
  await expect(steps.last()).toContainText('Corpse Pose');
  await expect(steps.last()).toContainText('3:00');
  await expect(label).toHaveText('Pose 1 of 13');
  await expect(name).toHaveText('Easy Pose');
  await expect(ix).toContainText('Read the cautions below, then press Start.');
  await expect(ix.locator('.pose-mod')).toContainText('Easier:');
  await expect(current).toHaveCount(0);
  await ix.getByRole('button', { name: 'Start', exact: true }).click();
  await expect(current).toContainText('Easy Pose');
  await page.clock.runFor(60_500);
  await expect(label).toHaveText('Pose 2 of 13');
  await expect(name).toHaveText('Cat and Cow');
  await ix.getByRole('button', { name: 'Pause', exact: true }).click();
  await expect(ix.locator('.pose-now')).toContainText(/\d:\d\d left in this pose · 1[34]:\d\d in all/);
  await ix.getByRole('button', { name: 'Next pose' }).click();
  await expect(name).toHaveText('Child’s Pose');
  // Just after a pose begins, Back goes to the one before.
  await ix.getByRole('button', { name: 'Previous pose' }).click();
  await expect(label).toHaveText('Pose 2 of 13');
  for (let i = 0; i < 3; i++) await ix.getByRole('button', { name: 'Next pose' }).click();
  await expect(name).toHaveText('Tree Pose, standing on the right leg');
  await expect(ix.locator('.pose-top svg')).toHaveAttribute('aria-label', 'Now: Tree Pose, standing on the right leg.');
  await expect(ix.locator('.pose-mod')).toContainText('Never press the foot into the side of the knee.');
  // Another sequence starts afresh; the kapha one brings six brisk half-rounds of the Sun Salutation.
  await sequence.getByRole('button', { name: 'Kapha: Energising' }).click();
  await expect(steps).toHaveCount(12);
  await expect(label).toHaveText('Pose 1 of 12');
  await expect(name).toHaveText('Arm Raises');
  await ix.getByRole('button', { name: 'Start', exact: true }).click();
  await ix.getByRole('button', { name: 'Next pose' }).click();
  await expect(name).toHaveText('Sun Salutation');
  await expect(ix.locator('.pose-now')).toContainText('6 half-rounds, position 1 of 12 · Breathe out');
  await page.clock.runFor(2_700);
  await expect(ix.locator('.pose-now')).toContainText('6 half-rounds, position 2 of 12 · Breathe in');
  for (let i = 0; i < 10; i++) await ix.getByRole('button', { name: 'Next pose' }).click();
  await expect(name).toHaveText('Corpse Pose');
  await ix.getByRole('button', { name: 'Next pose' }).click();
  await expect(ix).toContainText('Done. Lie or sit quietly for a moment before you get up.');
  await expect(ix.locator('.mindful-steps li.past')).toHaveCount(12);
  await expect(ix.getByRole('button', { name: /^(Start|Resume|Pause|Next pose)$/ })).toHaveCount(0);
  await ix.getByRole('button', { name: 'Start again' }).click();
  await expect(ix).toContainText('Read the cautions below, then press Start.');
  expect(errors).toEqual([]);
});

test('breath pacer: a circle paced by the counts, nostrils in turn, counts of your own, and a check before skull-shining breath', async ({ page }) => {
  await page.clock.install();
  const errors = watchErrors(page);
  await page.goto('/learn/16/4/interactive');
  const ix = page.locator('.bp-ix');
  const practice = ix.getByRole('group', { name: 'Practice' });
  const phase = ix.locator('.bp-phase');
  const circle = ix.locator('.bp-circle');
  const start = ix.getByRole('button', { name: 'Start', exact: true });
  await expect(practice.getByRole('button')).toContainText([
    'Even breathing', 'Slow breathing', 'Alternate-nostril breathing', 'Humming bee breath', 'Cooling breath', 'Ocean breath', 'Skull-shining breath',
  ]);
  await expect(practice.getByRole('button', { name: 'Even breathing' })).toHaveAttribute('aria-pressed', 'true');
  await expect(phase).toHaveText(/^Choose a practice and a length/);
  await expect(ix).toContainText('In 4, hold 0, out 4 seconds');
  await expect(ix.getByRole('group', { name: 'Length' }).getByRole('button', { name: '3 min' })).toHaveAttribute('aria-pressed', 'true');
  await start.click();
  await page.clock.runFor(1_500);
  await expect(phase).toHaveText('Breathe in');
  await expect(circle).toHaveAttribute('aria-label', /^Breathe in [1-4]$/);
  await page.clock.runFor(4_000);
  await expect(phase).toHaveText('Breathe out');
  await ix.getByRole('button', { name: 'Pause', exact: true }).click();
  const held = (await circle.getAttribute('aria-label'))!;
  await page.clock.runFor(10_000);
  await expect(circle).toHaveAttribute('aria-label', held);
  await expect(ix.locator('.bp-now')).toContainText(/\d:\d\d left/);
  // Alternate nostrils: in through the left, out through the right, in through the right.
  await practice.getByRole('button', { name: 'Alternate-nostril breathing' }).click();
  await expect(ix.locator('.bp-about h3')).toContainText('nāḍī śodhana');
  await expect(phase).toHaveText(/^Choose a practice/);
  await start.click();
  await page.clock.runFor(1_000);
  await expect(phase).toHaveText('Breathe in through the left nostril');
  await expect(ix.locator('.bp-nose')).toHaveAttribute('aria-label', 'Nose: left nostril open');
  await page.clock.runFor(4_000);
  await expect(phase).toHaveText('Breathe out through the right nostril');
  await page.clock.runFor(4_000);
  await expect(phase).toHaveText('Breathe in through the right nostril');
  await expect(ix.locator('.bp-nose')).toHaveAttribute('aria-label', 'Nose: right nostril open');
  await ix.getByRole('button', { name: 'Stop' }).click();
  await expect(phase).toHaveText(/^Choose a practice/);
  // Counts of your own, with a hold.
  await ix.getByText('Set your own counts').click();
  await ix.locator('.bp-count input').nth(1).fill('4');
  await expect(ix.locator('.bp-count output').nth(1)).toHaveText('4 s');
  await expect(ix).toContainText('In 4, hold 4, out 4 seconds');
  await start.click();
  await page.clock.runFor(5_000);
  await expect(phase).toHaveText('Hold');
  await ix.getByRole('button', { name: 'Stop' }).click();
  // Skull-shining breath asks first, and says no when any caution applies.
  await practice.getByRole('button', { name: 'Skull-shining breath' }).click();
  await expect(ix.locator('.bp-gate legend')).toHaveText('Before you try skull-shining breath');
  const go = ix.getByRole('button', { name: 'Continue' });
  await expect(go).toBeDisabled();
  await expect(start).toHaveCount(0);
  await ix.getByLabel('I have eaten in the past two hours').check();
  await go.click();
  await expect(ix).toContainText('Skull-shining breath is not for you today.');
  await expect(start).toHaveCount(0);
  await ix.getByRole('button', { name: 'Answer again' }).click();
  await ix.getByLabel('I have eaten in the past two hours').check();
  await ix.getByLabel('None of these applies to me').check();
  await expect(ix.getByLabel('I have eaten in the past two hours')).not.toBeChecked();
  await go.click();
  await expect(ix).toContainText('20 quick breaths out, then 30 seconds of normal breathing');
  await expect(ix.getByRole('group', { name: 'Length' })).toHaveCount(0);
  await start.click();
  await page.clock.runFor(2_500);
  await expect(phase).toHaveText('Out');
  await expect(ix.locator('.bp-now')).toContainText('Round 1 of 3');
  await page.clock.runFor(20_000);
  await expect(phase).toHaveText('Breathe normally');
  await page.clock.runFor(30_000);
  await expect(ix.locator('.bp-now')).toContainText('Round 2 of 3');
  await page.clock.runFor(100_000);
  await expect(phase).toHaveText('Done. Breathe normally for a moment and notice how you feel.');
  expect(errors).toEqual([]);
});

test('meditation timer: five styles, bells at the start, at intervals and at the end, and a streak that only finished sittings count', async ({ page }) => {
  await page.clock.install();
  const errors = watchErrors(page);
  await page.goto('/learn/16/5/interactive');
  const ix = page.locator('.mt-ix');
  const styles = ix.getByRole('group', { name: 'Style' });
  const length = ix.getByRole('group', { name: 'Length' });
  const bells = ix.getByRole('group', { name: 'Interval bell' });
  const time = ix.locator('.mt-time');
  const say = ix.locator('.pose-now p[aria-live]');
  await expect(styles.getByRole('button')).toContainText(['So’ham breath awareness', 'Mantra', 'Candle gazing', 'Body scan', 'Walking meditation']);
  await expect(styles.getByRole('button', { name: 'So’ham breath awareness' })).toHaveAttribute('aria-pressed', 'true');
  await expect(time).toHaveText('5:00 left');
  await expect(bells.getByRole('button')).toHaveText(['Off', 'Every 1 min', 'Every 2 min']);
  await styles.getByRole('button', { name: 'Candle gazing' }).click();
  await expect(ix.locator('.mt-candle')).toHaveCount(1);
  await expect(ix).toContainText('Ask a doctor first if you have epilepsy, glaucoma');
  await length.getByRole('button', { name: '10 min' }).click();
  await expect(bells.getByRole('button')).toHaveText(['Off', 'Every 1 min', 'Every 2 min', 'Every 5 min']);
  await bells.getByRole('button', { name: 'Every 5 min' }).click();
  // A bell as long as the sitting is switched off.
  await length.getByRole('button', { name: '5 min', exact: true }).click();
  await expect(bells.getByRole('button', { name: 'Off' })).toHaveAttribute('aria-pressed', 'true');
  await styles.getByRole('button', { name: 'So’ham breath awareness' }).click();
  await bells.getByRole('button', { name: 'Every 1 min' }).click();
  await expect(ix.locator('.mt-week li')).toHaveCount(7);
  await expect(ix.locator('.mt-week li.sat')).toHaveCount(0);
  await expect(ix).toContainText('Finish a sitting to start a streak.');
  await ix.getByRole('button', { name: 'Start', exact: true }).click();
  await expect(ix.locator('.mt-bell')).toBeVisible();
  await expect(styles).toHaveCount(0);
  await expect(say).toHaveText('Breathing in, so. Breathing out, ham.');
  await page.clock.runFor(3_000);
  await expect(ix.locator('.mt-bell')).toHaveCount(0);
  await page.clock.runFor(58_500);
  await expect(ix.locator('.mt-bell')).toBeVisible();
  await expect(time).toHaveText(/^3:5\d left$/);
  await ix.getByRole('button', { name: 'Pause', exact: true }).click();
  const shown = (await time.textContent())!;
  await page.clock.runFor(30_000);
  await expect(time).toHaveText(shown);
  await ix.getByRole('button', { name: 'Resume', exact: true }).click();
  await page.clock.runFor(240_000);
  await expect(say).toHaveText('Done. Sit for a moment before you get up.');
  await expect(time).toHaveText('0:00 left');
  await expect(ix).toContainText('Days in a row: 1');
  await expect(ix.locator('.mt-week li.sat')).toHaveCount(1);
  await expect(ix.locator('.mt-week li').last()).toHaveClass('sat');
  await ix.getByRole('button', { name: 'Sit again' }).click();
  await expect(styles).toBeVisible();
  // Ending early is fine, but it does not count.
  await ix.getByRole('button', { name: 'Start', exact: true }).click();
  await ix.getByRole('button', { name: 'End early' }).click();
  await expect(say).toHaveText(/^Ended early\./);
  await expect(ix).toContainText('Days in a row: 1');
  // The finished sitting ticked Meditate on the Today page.
  await page.goto('/');
  const meditate = page.locator('.habit-list label').filter({ hasText: 'Meditate' });
  await expect(meditate.locator('input')).toBeChecked();
  expect(errors).toEqual([]);
});

test('the Module 16 tools start from the learner\'s dosha, and open as practice tools of their own', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/16/1/interactive');
  await withProfile(page, { results: KAPHA });
  await expect(page.getByRole('button', { name: 'Kapha (yours)' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.pose-now h3')).toHaveText('Energising and warming');
  await page.goto('/learn/16/2/interactive');
  await expect(page.getByRole('group', { name: 'Pace' }).getByRole('button', { name: 'Brisk' })).toHaveAttribute('aria-pressed', 'true');
  await page.goto('/practice/pose-player');
  await expect(page.getByRole('group', { name: 'Sequence' }).getByRole('button')).toHaveText(['Kapha: Energising', 'Vata: Grounding', 'Pitta: Cooling']);
  await expect(page.locator('.pp-ix > .label')).toContainText('yours first');
  await expect(page.locator('.mindful-steps li')).toHaveCount(12);
  await page.goto('/practice/breath-pacer');
  const practice = page.getByRole('group', { name: 'Practice' });
  await expect(practice.getByRole('button').first()).toContainText('Ocean breath');
  await expect(practice.getByRole('button', { name: 'Ocean breath' })).toHaveAttribute('aria-pressed', 'true');
  await expect(practice.locator('.icon')).toHaveCount(4);
  await expect(page.getByText('Suggested for Kapha')).toBeVisible();
  await page.goto('/practice/meditation-timer');
  await expect(page.getByRole('group', { name: 'Style' }).getByRole('button', { name: 'Mantra' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.bp-about')).toContainText('Kapha: Good fit. Saying it aloud keeps the mind awake and bright.');
  await page.goto('/learn/16/cheat-sheet');
  const mine = page.locator('.sheet-practice');
  await expect(mine.locator('h2')).toHaveText('Your practice: Kapha');
  await expect(mine).toContainText('Sequence: Energising');
  await expect(mine).toContainText('Sun Salutation pace: Brisk, 2.5 s');
  expect(errors).toEqual([]);
});

test('read the label: nine parts, six of them red flags, each tap explained, every flag at once, and start again', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/17/1/interactive');
  const parts = page.locator('.product-part');
  await expect(parts).toHaveCount(9);
  await expect(page.locator('.product-made-up')).toHaveText('A made-up product, for practice only.');
  await expect(page.locator('.label-tally')).toHaveText('Red flags found: 0 of 6');
  const claim = parts.filter({ hasText: 'Reverses diabetes' });
  await claim.click();
  await expect(claim).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('li.is-flag .product-why')).toContainText('Red flag. No supplement can promise to reverse a disease.');
  await parts.filter({ hasText: 'Withania somnifera' }).click();
  await expect(page.locator('li.is-fine .product-why')).toHaveText('Fine. The plant’s Latin name, the part used and the amount are what a label should give.');
  await expect(page.locator('.label-tally')).toHaveText('Red flags found: 1 of 6');
  await page.getByRole('button', { name: 'Show every red flag' }).click();
  await expect(page.locator('.label-tally')).toHaveText('You found all six red flags.');
  await expect(page.locator('li.is-flag')).toHaveCount(6);
  await expect(page.locator('li.is-fine')).toHaveCount(1);
  await expect(page.getByRole('button', { name: 'Show every red flag' })).toHaveCount(0);
  await expect(page.locator('.label-checklist li')).toHaveCount(6);
  await page.getByRole('button', { name: 'Start again' }).click();
  await expect(page.locator('.product-why')).toHaveCount(0);
  await expect(page.locator('.label-tally')).toHaveText('Red flags found: 0 of 6');
  expect(errors).toEqual([]);
});

test('spice rack: seven spices in the tin and six on the shelf, a card for each, and a kitchen pharmacy kept for the cheat sheet', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/17/2/interactive');
  await expect(page.locator('.rack-group').first().locator('.chip-btn')).toHaveCount(7);
  await expect(page.locator('.rack-group').last().locator('.chip-btn')).toHaveCount(6);
  await expect(page.locator('.rack-mine')).toContainText('Nothing yet');
  const turmeric = page.getByRole('button', { name: 'Turmeric', exact: true });
  await turmeric.click();
  await expect(turmeric).toHaveAttribute('aria-pressed', 'true');
  const card = page.locator('.herb-detail');
  await expect(card.locator('h3')).toHaveText('Turmeric');
  await expect(card.locator('h3')).toBeFocused();
  await expect(card).toContainText('Curcuma longa');
  await expect(card.locator('.food-effects li')).toHaveText(['−1Vata: calms', '0Pitta: neutral', '−1Kapha: calms']);
  await card.getByRole('button', { name: 'Add to my kitchen pharmacy' }).click();
  await expect(card.locator('.herb-kept')).toHaveText('In your kitchen pharmacy');
  await page.getByRole('button', { name: 'Hing (asafoetida)' }).click();
  await expect(card.locator('h3')).toHaveText('Hing (asafoetida)');
  await expect(card.locator('.herb-cautions')).toContainText('babies');
  await card.getByRole('button', { name: 'Add to my kitchen pharmacy' }).click();
  await card.getByRole('button', { name: 'Remove from my pharmacy' }).click();
  await expect(card.locator('.herb-kept')).toHaveText('');
  await card.getByRole('button', { name: 'Close' }).click();
  await expect(page.locator('.herb-detail')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Hing (asafoetida)' })).toBeFocused();
  await expect(page.locator('.rack-mine h3')).toHaveText('My kitchen pharmacy (1)');
  await expect(page.locator('.rack-mine li')).toHaveText(['Turmeric']);
  await page.goto('/learn/17/cheat-sheet');
  await expect(page.locator('.sheet-pharmacy li')).toHaveText([/^Turmeric: Turmeric and curcumin supplements/]);
  expect(errors).toEqual([]);
});

test('herb cards: seven calmers that turn over, filters by dosha and by research, and the cleansers side by side', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/17/3/interactive');
  const names = page.locator('.herb-grid .herb-card-name');
  await expect(names).toHaveText(['Ashwagandha', 'Shatavari', 'Brahmi', 'Tulsi (holy basil)', 'Guduchi (giloy)', 'Amalaki (amla)', 'Yashtimadhu (licorice)']);
  await expect(page.getByRole('button', { name: 'Compare two' })).toHaveCount(0);
  await page.getByRole('group', { name: 'Calms' }).getByRole('button', { name: 'Pitta' }).click();
  await expect(names).toHaveText(['Shatavari', 'Brahmi', 'Guduchi (giloy)', 'Amalaki (amla)', 'Yashtimadhu (licorice)']);
  await expect(page.locator('.cards-ix > .hint[role="status"]')).toHaveText('5 of 7 cards');
  await page.getByRole('group', { name: 'Calms' }).getByRole('button', { name: 'Any', exact: true }).click();
  await page.getByRole('group', { name: 'Research' }).getByRole('button', { name: 'No good trials' }).click();
  await expect(names).toHaveText(['Guduchi (giloy)']);
  await page.getByRole('group', { name: 'Research' }).getByRole('button', { name: 'Any', exact: true }).click();
  const turn = page.getByRole('button', { name: /^Turn over\s*: Ashwagandha$/ });
  await turn.click();
  const back = page.getByRole('article', { name: 'Back of the card for Ashwagandha' });
  await expect(back).toContainText('Traditional actions');
  await expect(back.locator('.herb-meds li')).toHaveCount(4);
  await expect(back.locator('.herb-level').first()).toHaveText('Possible');
  await expect(page.getByRole('button', { name: /^Turn back\s*: Ashwagandha$/ })).toBeFocused();
  await expect(page.getByRole('button', { name: /^Turn back\s*: Ashwagandha$/ })).toHaveAttribute('aria-expanded', 'true');
  await back.getByRole('button', { name: 'Add to my kitchen pharmacy' }).click();
  await expect(back.getByRole('button', { name: 'Remove from my pharmacy' })).toBeVisible();
  await page.getByRole('button', { name: /^Turn back\s*: Ashwagandha$/ }).click();
  await expect(page.getByRole('article', { name: 'Front of the card for Ashwagandha' })).toBeVisible();

  await page.goto('/learn/17/4/interactive');
  await expect(names).toHaveText(['Haritaki', 'Bibhitaki', 'Neem', 'Manjishtha', 'Arjuna', 'Turmeric', 'Dry ginger']);
  await page.getByRole('button', { name: 'Compare two' }).click();
  const table = page.locator('.herb-compare-table');
  await expect(table.locator('thead th')).toHaveText(['Haritaki', 'Bibhitaki']);
  await page.getByLabel('Second herb').selectOption('neem');
  await expect(table.locator('thead th')).toHaveText(['Haritaki', 'Neem']);
  await expect(table.locator('tbody tr').filter({ hasText: 'Vata' }).locator('td')).toHaveText(['−2 (calms strongly)', '+1 (raises)']);
  await expect(table.locator('tbody tr').filter({ hasText: 'Main caution' }).locator('td').last()).toContainText('neem oil');

  await page.goto('/practice/herb-cards');
  await expect(names).toHaveCount(25);
  await expect(page.getByRole('button', { name: 'Compare two' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('formula builder: the classic ratio, a ratio of your own and back, the vehicle, and a recipe card for each formula', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/17/5/interactive');
  const formula = page.getByRole('group', { name: 'Formula' });
  await expect(formula.getByRole('button')).toHaveText(['Triphala', 'Trikatu', 'CCF tea', 'Golden milk', 'Chyawanprash']);
  await expect(page.locator('.builder-name')).toHaveText(['Haritaki', 'Bibhitaki', 'Amalaki (amla)']);
  await expect(page.locator('.builder-ratio')).toHaveText('Ratio: 1 : 1 : 1 The classic ratio');
  await expect(page.getByRole('button', { name: 'Back to the classic ratio' })).toHaveCount(0);
  await page.getByRole('button', { name: 'More of Haritaki' }).click();
  await page.getByRole('button', { name: 'More of Haritaki' }).click();
  await expect(page.locator('.builder-ratio')).toHaveText('Ratio: 3 : 1 : 1 Your own ratio');
  await expect(page.locator('.builder-taste-list li').first()).toContainText('Astringent');
  await page.getByRole('group', { name: 'Taken with' }).getByRole('button', { name: 'Honey' }).click();
  await expect(page.getByRole('group', { name: 'Taken with' }).getByRole('button', { name: 'Honey' })).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('button', { name: 'Back to the classic ratio' }).click();
  await expect(page.locator('.builder-ratio')).toHaveText('Ratio: 1 : 1 : 1 The classic ratio');
  await expect(page.getByRole('group', { name: 'Taken with' }).getByRole('button', { name: 'Warm water' })).toHaveAttribute('aria-pressed', 'true');
  // Nothing below zero, and never all at zero.
  for (const name of ['Haritaki', 'Bibhitaki']) await page.getByRole('button', { name: `Less of ${name}` }).click();
  await expect(page.getByRole('button', { name: 'Less of Haritaki' })).toBeDisabled();
  await expect(page.getByRole('button', { name: 'Less of Amalaki (amla)' })).toBeDisabled();
  await formula.getByRole('button', { name: 'Golden milk' }).click();
  await expect(page.locator('.builder-name')).toHaveText(['Turmeric', 'Dry ginger', 'Black pepper']);
  await expect(page.locator('.builder-ratio')).toHaveText('Ratio: 4 : 2 : 1 The classic ratio');
  await expect(page.locator('.recipe-card h3')).toContainText('Golden milk');
  await expect(page.locator('.recipe-card h3')).toContainText('haldi doodh');
  await expect(page.locator('.recipe-variations li')).toHaveCount(3);
  await formula.getByRole('button', { name: 'Chyawanprash' }).click();
  await expect(page.locator('.builder-parts')).toHaveCount(0);
  await expect(page.locator('.builder-result')).toContainText('Too many ingredients');
  await expect(page.locator('.recipe-card h3')).toContainText('Chyawanprash');
  expect(errors).toEqual([]);
});

test('the Module 17 tools mark the learner\'s dosha, and the cheat sheet lists the spices that calm it', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/17/3/interactive');
  await withProfile(page, { results: KAPHA });
  await expect(page.getByRole('group', { name: 'Calms' }).getByRole('button', { name: 'Kapha (my type)' })).toBeVisible();
  await expect(page.locator('.herb-card').filter({ hasText: 'Ashwagandha' }).locator('.herb-yours')).toHaveText('Calms your dosha');
  await expect(page.locator('.herb-card').filter({ hasText: 'Shatavari' }).locator('.herb-yours')).toHaveCount(0);
  await page.goto('/learn/17/2/interactive');
  await page.getByRole('button', { name: 'Black pepper' }).click();
  await expect(page.locator('.herb-detail .food-effects li.herb-mine')).toHaveText('−2Kapha (yours): calms strongly');
  await page.goto('/learn/17/5/interactive');
  await expect(page.locator('.recipe-variations li.d-kapha')).toContainText('Kapha (yours):');
  await expect(page.locator('.builder-result .food-effects li.herb-mine')).toContainText('Kapha (yours)');
  await page.goto('/learn/17/cheat-sheet');
  const mine = page.locator('.sheet-practice');
  await expect(mine).toContainText('Spices that calm Kapha');
  await expect(mine.locator('ul').last().locator('li')).toHaveCount(12);
  expect(errors).toEqual([]);
});

test('which path: twelve practices to sort, each explained at once, the first answer counts, and shown answers never do', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/18/1/interactive');
  const items = page.locator('.which-item');
  const tally = page.locator('.which-tally');
  await expect(items).toHaveCount(12);
  await expect(tally).toHaveText('12 practices to sort');
  await expect(page.getByRole('button', { name: 'Start again' })).toHaveCount(0);
  // Right first time: the other choice is closed.
  const meals = page.getByRole('group', { name: /^Warm, freshly cooked meals/ });
  await meals.getByRole('button', { name: 'Safe at home' }).click();
  await expect(meals.getByRole('button', { name: 'Safe at home' })).toHaveAttribute('aria-pressed', 'true');
  await expect(meals.getByRole('button', { name: 'Only with a doctor' })).toBeDisabled();
  await expect(items.first()).toHaveClass(/is-right/);
  await expect(items.first().locator('.which-why')).toHaveText(/^\s*Right\. Food is the first pacifying medicine/);
  // Wrong: told where it belongs and why, and the answer stands.
  const vomit = page.locator('.which-item', { hasText: 'Drinking salt water' });
  await vomit.getByRole('button', { name: 'Safe at home' }).click();
  await expect(vomit).toHaveClass(/is-wrong/);
  await expect(vomit.locator('.which-why')).toContainText('Not quite. It belongs to: Purifying: only with a qualified doctor.');
  await expect(vomit.getByRole('button', { name: 'Only with a doctor' })).toBeDisabled();
  await expect(tally).toHaveText('1 right of 2 sorted, 10 to go');
  // The rest shown with their answers: explained, never counted as the learner's.
  await page.getByRole('button', { name: 'Show every answer' }).click();
  await expect(page.locator('.which-item.is-shown')).toHaveCount(10);
  await expect(page.locator('.which-item.is-shown .which-why').first()).toHaveText(/^\s*It belongs to: Pacifying: safe at home/);
  await expect(tally).toHaveText('1 of 2 right first time; 10 shown with the answer.');
  await expect(page.locator('.which-rule')).toContainText('The rule of thumb');
  await expect(page.getByRole('button', { name: 'Show every answer' })).toHaveCount(0);
  // Start again, and sort all twelve.
  await page.getByRole('button', { name: 'Start again' }).click();
  await expect(tally).toHaveText('12 practices to sort');
  await expect(page.locator('.which-why')).toHaveCount(0);
  const clinic = ['Drinking salt water', 'Drinking a rising amount of ghee', 'A home enema kit', 'A senna', 'Leech therapy'];
  for (const item of await items.all()) {
    const text = (await item.locator('.which-text').textContent()) ?? '';
    await item.getByRole('button', { name: clinic.some((c) => text.startsWith(c)) ? 'Only with a doctor' : 'Safe at home' }).click();
  }
  await expect(tally).toHaveText('All 12 sorted: 12 right first time.');
  await expect(page.locator('.which-item.is-right')).toHaveCount(12);
  expect(errors).toEqual([]);
});

test('panchakarma flow: seven steps in three phases, the current one marked and focused, and the five actions at the main step', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/18/2/interactive');
  await expect(page.locator('.flow-banner')).toHaveText('An educational overview, not a guide: panchakarma only under a qualified doctor’s supervision.');
  const steps = page.getByRole('navigation', { name: 'Steps of a course' }).getByRole('button');
  await expect(steps).toHaveText(['1 Examination', '2 Kindling digestion', '3 Oleation', '4 Sweating', '5 The main therapy', '6 The graduated diet', '7 Rejuvenation']);
  await expect(steps.first()).toHaveAttribute('aria-current', 'step');
  const card = page.locator('.flow-card');
  await expect(card.locator('.flow-phase')).toHaveText('Preparation · pūrvakarma');
  await expect(card.locator('h3')).toHaveText('Examination · Step 1 of 7');
  await expect(card.locator('dt')).toHaveText(['Purpose', 'Typically', 'Cautions']);
  await expect(page.getByRole('button', { name: 'Back' })).toBeDisabled();
  await page.getByRole('button', { name: 'Next' }).click();
  await expect(card.locator('h3')).toHaveText('Kindling digestion · Step 2 of 7');
  await expect(card.locator('h3')).toBeFocused();
  await expect(steps.nth(1)).toHaveAttribute('aria-current', 'step');
  await expect(steps.first()).not.toHaveAttribute('aria-current');
  await expect(page.getByRole('group', { name: 'The five actions' })).toHaveCount(0);
  // The main step: one or two of the five actions, each with what it is chiefly for.
  await steps.nth(4).click();
  await expect(card.locator('.flow-phase')).toHaveText('The main therapy · pradhānakarma');
  const five = page.getByRole('group', { name: 'The five actions' }).getByRole('button');
  await expect(five).toHaveText(['Therapeutic vomiting', 'Purging', 'Medicated enemas', 'Nasal therapy', 'Bloodletting']);
  await expect(five.first()).toHaveAttribute('aria-pressed', 'true');
  await five.nth(2).click();
  await expect(five.nth(2)).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.flow-therapy-name')).toHaveText('Medicated enemas, basti बस्ति');
  await expect(page.locator('.flow-therapy dd').first()).toHaveText('Vata');
  // After-care, to the last step.
  await steps.last().click();
  await expect(card.locator('.flow-phase')).toHaveText('After-care · paścātkarma');
  await expect(card.locator('h3')).toHaveText('Rejuvenation · Step 7 of 7');
  await expect(page.getByRole('button', { name: 'Next' })).toBeDisabled();
  expect(errors).toEqual([]);
});

test('kitchari builder: a pot for each dosha, with ghee, vegan or Jain, a plan for one to three days, and the learner\'s own first', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/18/3/interactive');
  const dosha = page.getByRole('group', { name: 'Your dosha' });
  const diet = page.getByRole('group', { name: 'How you eat' });
  const card = page.locator('.kitchari-card');
  const fat = card.locator('.kitchari-list > div').nth(1).locator('dd');
  // No saved result: Vata, with ghee, and no cheat-sheet link yet.
  await expect(dosha.getByRole('button', { name: 'Vata', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(card.locator('h3')).toHaveText('Kitchari for Vata · With ghee');
  await expect(fat).toHaveText('A tablespoon of ghee, and a teaspoon more on top');
  await expect(card).toContainText('A pinch of hing');
  await expect(page.locator('.kitchari-ix a')).toHaveCount(0);
  // Vegan: oil in place of ghee.
  await diet.getByRole('button', { name: 'Vegan' }).click();
  await expect(fat).toHaveText('A tablespoon of sesame oil');
  // Jain: dry ginger for fresh, and no carrot.
  await diet.getByRole('button', { name: 'Jain' }).click();
  await expect(card.locator('h3')).toHaveText('Kitchari for Vata · Jain');
  await expect(card).toContainText('A quarter of a teaspoon of dry ginger powder');
  await expect(card).not.toContainText('fresh ginger');
  await expect(card).not.toContainText('carrot');
  await expect(fat).toHaveText('A tablespoon of ghee, and a teaspoon more on top');
  // Pitta: no hing, and CCF tea through the day.
  await dosha.getByRole('button', { name: 'Pitta' }).click();
  await expect(card.locator('.kitchari-list > div').nth(2)).not.toContainText('hing');
  await expect(card.locator('.kitchari-tip')).toContainText('leave out chilli and hing');
  const plan = page.locator('.kitchari-plan');
  await expect(plan.locator('h3')).toHaveText('Your day');
  await expect(plan.locator('tr').filter({ hasText: 'Mid-morning' }).locator('td')).toHaveText('CCF tea, warm or at room temperature');
  await expect(plan).not.toContainText('Make a fresh pot each morning');
  await page.getByRole('group', { name: 'How many days' }).getByRole('button', { name: '3 days' }).click();
  await expect(plan.locator('h3')).toHaveText('Each of your 3 days');
  await expect(plan).toContainText('Make a fresh pot each morning');
  await expect(page.locator('.kitchari-skip')).toContainText('Ask your doctor first');
  // With a saved Kapha result and a vegan profile: Kapha first, made vegan, and the cheat sheet named.
  await withProfile(page, { results: KAPHA, diet: 'vegan' });
  await expect(dosha.getByRole('button', { name: 'Kapha (yours)' })).toHaveAttribute('aria-pressed', 'true');
  await expect(card.locator('h3')).toHaveText('Kitchari for Kapha · Vegan');
  await expect(card).toContainText('A quarter of a cup of white basmati rice');
  await expect(fat).toHaveText('A teaspoon of sunflower oil');
  await page.getByRole('link', { name: 'The Module 18 cheat sheet carries the recipe for your own dosha, ready to print.' }).click();
  await expect(page).toHaveURL(/\/learn\/18\/cheat-sheet$/);
  await expect(page.locator('.sheet-reset').first().locator('.label').first()).toHaveText('Your kitchari for Kapha · Vegan');
  // The same tool, on its own in the practice section.
  await page.goto('/practice/kitchari-builder');
  await expect(page.locator('.kitchari-card h3')).toHaveText('Kitchari for Kapha · Vegan');
  expect(errors).toEqual([]);
});

test('rasayana wheel: a tick joins the habits and the Today page, fills the jar, and days to come wait their turn', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/18/4/interactive');
  const status = page.locator('.wheel-meter [role="status"]');
  await expect(status).toHaveText('Nothing ticked yet this week: the jar fills as you tick.');
  await expect(page.getByRole('list', { name: 'The six spokes' }).locator('li')).toHaveCount(6);
  await expect(page.locator('.wheel-habit')).toHaveCount(8);
  await expect(page.locator('.wheel-week')).toHaveText(/^This week, \d{1,2} \w{3} to \d{1,2} \w{3}$/);
  const sleep = page.getByRole('group', { name: 'In bed by about ten, for seven hours or more' });
  await expect(sleep.locator('input')).toHaveCount(7);
  for (const box of await sleep.locator('.is-today ~ label input').all()) await expect(box).toBeDisabled();
  const today = sleep.locator('.is-today input');
  await today.check();
  await expect(status).toHaveText(/One tick this week\.$/);
  await expect(status).toHaveClass(/ojas-low/);
  const card = page.locator('.wheel-habit', { hasText: 'In bed by about ten' });
  await expect(card.locator('.wheel-listed')).toContainText('In your habits');
  // Listed on the Today page, ticked for today; untick it there and the wheel follows.
  await page.goto('/');
  const habit = page.locator('.habit-list label').filter({ hasText: 'In bed by about ten' });
  await expect(habit.locator('input')).toBeChecked();
  await habit.locator('input').uncheck();
  await page.goto('/learn/18/4/interactive');
  await expect(status).toHaveText('Nothing ticked yet this week: the jar fills as you tick.');
  await expect(card.locator('.wheel-listed')).toContainText('In your habits');
  // Removed from the habits: gone from Today too.
  await page.getByRole('button', { name: 'Remove from my habits: In bed by about ten, for seven hours or more' }).click();
  await expect(page.locator('.wheel-listed')).toHaveCount(0);
  await page.goto('/');
  await expect(page.locator('.habit-list label').filter({ hasText: 'In bed by about ten' })).toHaveCount(0);
  expect(errors).toEqual([]);
});

/** Accessibility problems (axe, WCAG 2.1 AA) on the page as it stands, in light and then dark. */
async function axeBothWays(page: Page, label: string): Promise<string[]> {
  const found: string[] = [];
  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    // @axe-core/playwright types against its own copy of playwright-core; the page is the same object.
    const { violations } = await new AxeBuilder({ page: page as never }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    for (const v of violations) found.push(`${label} (${scheme}): ${v.id} (${v.impact}) ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' | ')}`);
  }
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference' });
  return found;
}

/** Answer the exam question on screen (the first choice, or the order as it stands), then move on. */
async function answerExamQuestion(page: Page, button: string) {
  const selects = page.locator('.match select');
  if (await selects.count()) {
    for (const s of await selects.all()) await s.selectOption({ index: 1 });
  } else if (!(await page.locator('.order-list').count())) {
    await page.locator('.opts button.opt').first().click();
  }
  await page.getByRole('button', { name: button }).click();
}

test('concept map: twenty-one topics in a chain, each with what it builds on and leads to, its lessons and its flashcards', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/19/1/interactive');
  const panel = page.locator('.map-panel');
  const name = panel.locator('.map-name');
  await expect(page.locator('.map-node')).toHaveCount(21);
  await expect(page.locator('.map-key li')).toHaveCount(7);
  await expect(page.locator('.map-progress')).toHaveText('Topics with every lesson complete: 0 of 21');
  // The chain starts at health: nothing before it.
  await expect(name).toHaveText('Health svastha');
  await expect(page.getByRole('button', { name: '1. Health' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: 'Previous topic' })).toBeDisabled();
  await expect(panel.locator('.map-lessons li')).toHaveCount(4);
  // A topic chosen on the map: its level, what it builds on and leads to, and a way along the chain.
  await page.getByRole('button', { name: '9. Imbalance to illness' }).click();
  await expect(page.getByRole('button', { name: '9. Imbalance to illness' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: '1. Health' })).toHaveAttribute('aria-pressed', 'false');
  await expect(panel.locator('> .label').first()).toHaveText('Topic 9 of 21 · Level 2: Inner Workings');
  await expect(panel.locator('.map-links dt')).toHaveText(['Builds on', 'Leads to']);
  await panel.locator('.map-links').getByRole('button', { name: 'Tissues and ojas' }).click();
  await expect(name).toHaveText('Tissues and ojas dhātu');
  await expect(panel.locator('.map-lessons a')).toHaveText([/^6\.1 /, /^6\.2 /, /^6\.3 /, /^6\.4 /]);
  // Its flashcards, made from the takeaways of those lessons.
  await panel.getByRole('button', { name: 'Flashcards from these lessons' }).click();
  const cards = panel.locator('.map-cards');
  await expect(cards.locator('.label')).toHaveText(/^Card 1 of \d+ · 6\.1$/);
  const front = await cards.locator('.fc-prompt').textContent();
  await cards.getByRole('button', { name: 'Show the answer' }).click();
  await expect(cards.locator('.fc-prompt')).not.toHaveText(front!);
  await cards.getByRole('button', { name: 'Next card' }).click();
  await expect(cards.locator('.label')).toHaveText(/^Card 2 of \d+ · 6\.\d$/);
  // The keyboard chooses a topic too, and Next topic walks the chain.
  await page.getByRole('button', { name: '12. When and how to eat' }).focus();
  await page.keyboard.press('Enter');
  await expect(name).toHaveText('When and how to eat');
  await page.getByRole('button', { name: '20. Cleansing and renewal' }).focus();
  await page.keyboard.press(' ');
  await expect(name).toHaveText('Cleansing and renewal rasāyana');
  await page.getByRole('button', { name: 'Next topic' }).click();
  await expect(name).toHaveText('Your plan svasthavṛtta');
  await expect(page.getByRole('button', { name: 'Next topic' })).toBeDisabled();
  expect(await axeBothWays(page, 'concept map')).toEqual([]);
  // Lessons 1.1 to 1.4 complete: the first topic is ticked and counted.
  await page.evaluate(() => {
    const done = { status: 'completed', attempts: [], mastered: false, completedAt: '2026-12-01T09:00:00.000Z' };
    localStorage.setItem('svastha:progress', JSON.stringify({ state: { lessons: { '1.1': done, '1.2': done, '1.3': done, '1.4': done } }, version: 1 }));
  });
  await page.goto('/practice/concept-map');
  await expect(page.locator('.map-progress')).toHaveText('Topics with every lesson complete: 1 of 21');
  await expect(page.getByRole('button', { name: '1. Health, All its lessons are complete' })).toBeVisible();
  await expect(page.locator('.map-tick')).toHaveCount(1);
  await expect(panel.locator('.map-done')).toHaveText('All its lessons are complete');
  expect(errors).toEqual([]);
});

test('plan generator: built from the profile, a swap kept through a new menu, sections hidden, an intention, and the plan on the cheat sheet', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/19/2/interactive');
  // No result yet: general guidance, with the quick quiz offered.
  await expect(page.locator('.plan-basis')).toHaveText(/^General guidance, in [a-z ]+\.$/);
  await expect(page.locator('.plan-ix > .note-box')).toContainText('Take the Quick Dosha Quiz');
  await expect(page.locator('.plan-sec h2')).toHaveText(['Daily routine', 'Seven days of meals', 'Practices', /This season: /, 'Habits']);
  // Today is chosen; another day can be.
  const days = page.getByRole('group', { name: 'Days of the week' });
  await expect(days.locator('button')).toHaveCount(7);
  await expect(days.locator('button.is-today')).toHaveAttribute('aria-pressed', 'true');
  await days.getByRole('button', { name: 'Friday' }).click();
  await expect(page.locator('.plan-day-name')).toHaveText('Friday');
  await expect(days.getByRole('button', { name: 'Friday' })).toHaveAttribute('aria-pressed', 'true');
  // Swap a dish: the menu says what came in, marks it, and offers to undo.
  const status = page.locator('.plan-status');
  const firstDish = page.locator('.plan-dishes li').first();
  const before = (await firstDish.locator('.plan-dish').textContent())!.trim();
  await page.getByRole('button', { name: `Swap ${before}` }).click();
  await expect(status).toHaveText(/^Breakfast: .+$/);
  const swappedIn = (await status.textContent())!.replace('Breakfast: ', '');
  expect(swappedIn).not.toBe(before);
  await expect(firstDish.locator('.plan-dish')).toHaveText(`${swappedIn} · your swap`);
  // A new menu keeps the swap; undo puts the menu's own choice back.
  await page.getByRole('button', { name: 'New menu' }).click();
  await expect(status).toHaveText('A new menu. Your swaps are kept.');
  await expect(firstDish.locator('.plan-dish')).toHaveText(`${swappedIn} · your swap`);
  await page.getByRole('button', { name: 'Undo my swaps' }).click();
  await expect(status).toHaveText('Your swaps are undone.');
  await expect(page.locator('.plan-swapped')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Undo my swaps' })).toHaveCount(0);
  // The global kitchen gives another menu.
  const indian = await page.locator('.plan-meals').textContent();
  await page.getByRole('group', { name: 'Kitchen' }).getByRole('button', { name: 'Global' }).click();
  await expect(page.locator('.plan-meals')).not.toHaveText(indian!);
  // Hide a section, add an intention: both are kept.
  await page.getByRole('checkbox', { name: 'Habits' }).uncheck();
  await expect(page.locator('.plan-sec h2')).toHaveText(['Daily routine', 'Seven days of meals', 'Practices', /This season: /]);
  await page.getByLabel('My intention').fill('To sleep by ten and wake rested');
  await expect(page.locator('.plan-intention')).toHaveText('My intention To sleep by ten and wake rested');
  await expect(page.locator('.plan-saved')).toHaveText('Saved on this device.');
  await page.reload();
  await expect(page.getByLabel('My intention')).toHaveValue('To sleep by ten and wake rested');
  await expect(page.getByRole('checkbox', { name: 'Habits' })).not.toBeChecked();
  await expect(page.getByRole('group', { name: 'Kitchen' }).getByRole('button', { name: 'Global' })).toHaveAttribute('aria-pressed', 'true');
  expect(await axeBothWays(page, 'plan generator')).toEqual([]);
  // With a result, the plan says what it is built for, and why.
  await withProfile(page, { results: RESULTS, diet: 'vegetarian' });
  await expect(page.locator('.plan-basis')).toHaveText(/^Built for Vata, in [a-z ]+\. Your current state shows Vata running high, so the plan calms it first\.$/);
  await expect(page.locator('.plan-ix > .note-box')).toHaveCount(0);
  await expect(page.locator('.plan-controls')).toContainText('Diet: Vegetarian (with dairy).');
  await expect(page.locator('.plan-pairs').first().locator('dd').first()).toHaveText('Slow breathing, alternate-nostril breathing');
  // The cheat sheet carries the same plan, without the hidden section.
  await page.getByRole('link', { name: 'Print or save as PDF' }).click();
  await expect(page).toHaveURL(/\/learn\/19\/cheat-sheet$/);
  const sheet = page.locator('.no-print .sheet-plan');
  await expect(sheet.locator('.plan-intention')).toHaveText('My intention To sleep by ten and wake rested');
  await expect(sheet.locator('h3')).toHaveText(['Daily routine', 'Seven days of meals', 'Practices', /This season: /]);
  await expect(sheet).not.toContainText('Your full plan prints here');
  // The same tool, on its own in the practice section.
  await page.goto('/practice/plan-generator');
  await expect(page.getByLabel('My intention')).toHaveValue('To sleep by ten and wake rested');
  expect(errors).toEqual([]);
});

test('habit tracker: starter habits, a tick today, an anchor, a pause, a habit of your own, and the same habits on Today', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/19/3/interactive');
  await expect(page.locator('.habit-ix > .note-box')).toHaveText('No habits yet. Choose one or two to start with: agni, sleep and routine first.');
  await expect(page.locator('.habit-starters li')).toHaveCount(8);
  await expect(page.locator('.habit-week')).toHaveText(/^Week of \d{1,2} \w{3} to \d{1,2} \w{3}$/);
  // A starter habit, added and ticked today; days to come wait.
  await page.getByRole('button', { name: 'Add: Six slow breaths' }).click();
  await expect(page.locator('.habit-starters li', { hasText: 'Six slow breaths' }).locator('.habit-in')).toHaveText('In your list');
  const card = page.locator('.habit-card', { hasText: 'Six slow breaths' });
  await expect(card.getByRole('link', { name: 'From Lesson 3.4' })).toBeVisible();
  await expect(card.locator('.habit-stats')).toHaveText('No streak yet · 0 of 7 this week');
  await expect(card.locator('.habit-nudge')).toHaveText('Start small: the smallest version of a habit still counts.');
  const week = card.getByRole('group', { name: 'Six slow breaths' });
  await expect(week.locator('input')).toHaveCount(7);
  for (const box of await week.locator('.is-today ~ label input').all()) await expect(box).toBeDisabled();
  await week.locator('.is-today input').check();
  await expect(card.locator('.habit-stats')).toHaveText('1 day · 1 of 7 this week');
  await expect(card.locator('.habit-nudge')).toHaveText('Done today.');
  // Tied to something already done every day.
  await card.locator('.habit-anchor summary').click();
  await card.getByLabel('After I…').fill('brush my teeth');
  await card.getByLabel('After I…').press('Enter');
  await expect(card.locator('.habit-anchor summary')).toHaveText('After I brush my teeth');
  // Last week, and back.
  const heading = await page.locator('.habit-week').textContent();
  await page.getByRole('button', { name: 'Previous week' }).click();
  await expect(page.locator('.habit-week')).not.toHaveText(heading!);
  await expect(card.locator('.habit-stats')).toHaveText('1 day');
  await page.getByRole('button', { name: 'Back to this week' }).click();
  await expect(page.locator('.habit-week')).toHaveText(heading!);
  await expect(page.getByRole('button', { name: 'Next week' })).toBeDisabled();
  // Paused and resumed, with its ticks kept.
  await page.getByRole('button', { name: 'Pause: Six slow breaths' }).click();
  await expect(page.locator('.habit-card')).toHaveCount(0);
  await expect(page.locator('.habit-paused li')).toHaveCount(1);
  await page.getByRole('button', { name: 'Resume: Six slow breaths' }).click();
  await expect(card.locator('.habit-stats')).toHaveText('1 day · 1 of 7 this week');
  // A habit of the learner's own, removed and brought back.
  await page.getByLabel('Your own habit').fill('A ten-minute walk after dinner');
  await page.getByRole('button', { name: 'Add my habit' }).click();
  await expect(page.locator('.habit-card .habit-name')).toHaveText(['Six slow breaths', 'A ten-minute walk after dinner']);
  await expect(page.getByLabel('Your own habit')).toHaveValue('');
  await page.getByRole('button', { name: 'Pause: A ten-minute walk after dinner' }).click();
  await page.getByRole('button', { name: 'Remove: A ten-minute walk after dinner' }).click();
  await expect(page.locator('.habit-paused')).toHaveCount(0);
  await page.locator('.toast').getByRole('button', { name: 'Undo' }).click();
  await expect(page.locator('.habit-paused li')).toHaveText(/^A ten-minute walk after dinner/);
  expect(await axeBothWays(page, 'habit tracker')).toEqual([]);
  // The same habits on the Today page, ticked for today.
  await page.goto('/');
  const habit = page.locator('.habit-list label').filter({ hasText: 'Six slow breaths' });
  await expect(habit.locator('input')).toBeChecked();
  await expect(page.locator('.habit-list label').filter({ hasText: 'A ten-minute walk after dinner' })).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('final exam: forty questions from every level, kept in the tab, marked at the end with every explanation, and recorded', async ({ page }) => {
  test.setTimeout(180_000);
  const errors = watchErrors(page);
  await page.goto('/learn/19/4/interactive');
  await page.getByRole('button', { name: 'Start the exam' }).click();
  const top = page.locator('.exam-top');
  await expect(top.locator('.label')).toHaveText('Question 1 of 40 · Level 1: Foundations');
  await expect(top).toBeFocused();
  expect(await axeBothWays(page, 'exam question')).toEqual([]);
  // An answer is kept: back to it, and after a reload in the same tab.
  await answerExamQuestion(page, 'Next question');
  await expect(top.locator('.label')).toHaveText('Question 2 of 40 · Level 1: Foundations');
  await expect(top).toBeFocused();
  await page.getByRole('button', { name: 'Previous question' }).click();
  await expect(top.locator('.label')).toHaveText('Question 1 of 40 · Level 1: Foundations');
  await expect(page.locator('.exam-q .opt[aria-pressed="true"], .exam-q .match select, .exam-q .order-list').first()).toBeVisible();
  await page.reload();
  await expect(page.locator('.exam-resume')).toContainText('You have an exam under way in this tab: 1 of 40 answered.');
  await page.getByRole('button', { name: 'Carry on with your exam' }).click();
  await expect(top.locator('.label')).toHaveText('Question 1 of 40 · Level 1: Foundations');
  // Every question, in course order, to the end.
  const levels: number[] = [];
  for (let i = 0; i < 40; i++) {
    const label = (await top.locator('.label').textContent())!;
    expect(label).toMatch(new RegExp(`^Question ${i + 1} of 40 · Level \\d: `));
    levels.push(Number(label.match(/Level (\d)/)![1]));
    await answerExamQuestion(page, i === 39 ? 'Finish and see my result' : 'Next question');
  }
  expect([...levels].sort((a, b) => a - b)).toEqual(levels);
  expect([1, 2, 3, 4, 5, 6, 7].map((n) => levels.filter((x) => x === n).length)).toEqual([8, 6, 7, 4, 6, 7, 2]);
  // The result: the verdict takes the focus, then the score by level and every question explained.
  const verdict = page.locator('.exam-verdict');
  await expect(verdict).toBeFocused();
  await expect(verdict).toHaveText(/^\s*(Passed: \d+ of 40, \d+%\.|Not this time: \d+ of 40, \d+%\. You need 28 to pass\.)$/);
  await expect(page.locator('.exam-levels li')).toHaveCount(7);
  await expect(page.locator('.exam-level-score')).toHaveText([/ of 8$/, / of 6$/, / of 7$/, / of 4$/, / of 6$/, / of 7$/, / of 2$/]);
  await page.locator('.exam-review summary').click();
  await expect(page.locator('.exam-review-list > li')).toHaveCount(40);
  const right = await page.locator('.exam-review-list > li.is-right').count();
  expect(right + (await page.locator('.exam-review-list > li.is-wrong').count())).toBe(40);
  await expect(verdict).toContainText(`${right} of 40`);
  expect(await axeBothWays(page, 'exam result')).toEqual([]);
  // Recorded: the attempt is listed, and a fresh draw starts from the first question.
  await expect(page.locator('.exam-attempts li')).toHaveText([new RegExp(`^\\d{1,2} \\w+ \\d{4}: ${right} of 40 · (passed|not passed)$`)]);
  await page.getByRole('button', { name: 'Take a fresh exam' }).click();
  await expect(top.locator('.label')).toHaveText('Question 1 of 40 · Level 1: Foundations');
  expect(errors).toEqual([]);
});

test('certificate: locked until the exam is passed, then made with the learner\'s name, saved as a PNG and printed landscape on one page', async ({ page }) => {
  const errors = watchErrors(page);
  await page.goto('/learn/19/4/interactive-2');
  await expect(page.locator('.cert-locked')).toHaveText('Pass the final exam to unlock your certificate. Final exam');
  await page.goto('/certificate');
  await expect(page.locator('.cert-page .note-box')).toHaveText('Pass the final exam to unlock your certificate. Final exam');
  // A passed attempt on record.
  await page.evaluate(() => {
    const ids = Array.from({ length: 40 }, (_, i) => `q${i}`);
    const attempt = { at: '2026-12-09T08:00:00.000Z', questionIds: ids, answers: ids.map(() => '0'), score: 33, passed: true };
    localStorage.setItem('svastha:progress', JSON.stringify({ state: { exam: { attempts: [attempt] } }, version: 1 }));
  });
  await page.goto('/learn/19/4/interactive-2');
  const field = page.getByLabel('Your name, as it should appear');
  await expect(page.getByRole('button', { name: 'Make my certificate' })).toBeDisabled();
  await field.fill('  Asha   Rao ');
  await page.getByRole('button', { name: 'Make my certificate' }).click();
  await expect(page.locator('.cert-ready')).toHaveText('Your certificate is ready.');
  const art = page.getByRole('img', { name: /^Certificate of completion for Asha Rao, dated / });
  const alt = (await art.getAttribute('aria-label'))!;
  expect(alt).toMatch(/^Certificate of completion for Asha Rao, dated \d{1,2} \w+ \d{4}, serial SV-\d{4}-[0-9A-Z]{3}-[0-9A-Z]{4}\.$/);
  await expect(art).toContainText('Asha Rao');
  await expect(art).toContainText('not a professional or medical qualification');
  expect(await axeBothWays(page, 'certificate')).toEqual([]);
  // A PNG at twice the size, drawn on this device.
  const [download] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Download as PNG' }).click()]);
  expect(download.suggestedFilename()).toBe('svastha-certificate.png');
  const png = await (await download.createReadStream()).toArray().then((chunks) => Buffer.concat(chunks as Buffer[]));
  expect(png.subarray(1, 4).toString('latin1')).toBe('PNG');
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([2246, 1588]);
  // Its own page prints landscape, on one page.
  await page.getByRole('link', { name: 'Open the printable certificate' }).click();
  await expect(page).toHaveURL(/\/certificate$/);
  await expect(page.getByRole('img', { name: alt })).toBeVisible();
  await page.emulateMedia({ media: 'print' });
  const pdf = (await page.pdf({ printBackground: true, preferCSSPageSize: true })).toString('latin1');
  expect((pdf.match(/\/Type\s*\/Page(?!s)/g) ?? []).length).toBe(1);
  const [, , w, h] = pdf.match(/\/MediaBox\s*\[([^\]]+)\]/)![1]!.trim().split(/\s+/).map(Number);
  expect(w).toBeGreaterThan(h!);
  await page.emulateMedia({ media: 'screen' });
  // The name can change; the date stays.
  await page.goto('/learn/19/4/interactive-2');
  await page.getByRole('button', { name: 'Change the name' }).click();
  await expect(field).toHaveValue('Asha Rao');
  await field.fill('Asha R. Rao');
  await page.getByRole('button', { name: 'Make my certificate' }).click();
  const date = alt.match(/dated (.+), serial/)![1]!;
  await expect(page.getByRole('img', { name: new RegExp(`^Certificate of completion for Asha R\\. Rao, dated ${date}, serial `) })).toBeVisible();
  expect(errors).toEqual([]);
});
