import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createT, FALLBACK_UI } from '../../src/core/i18n.js';

test('looks up nested keys and fills in values', () => {
  const t = createT({ a: { b: 'Hi {name}', list: ['{n} of {total}', 'x'] } });
  assert.equal(t('a.b', { name: 'Asha' }), 'Hi Asha');
  assert.deepEqual(t('a.list', { n: 1, total: 20 }), ['1 of 20', 'x']);
  assert.equal(t('a.b'), 'Hi {name}', 'missing values stay visible');
  assert.equal(t('nope.key'), 'nope.key');
});

test('falls back to built-in help text when content is missing', () => {
  const t = createT(null);
  assert.equal(t('help.title'), FALLBACK_UI.help.title);
  assert.equal(t('help.call', { number: '14416' }), 'Call 14416');
});

test('plural forms pick by n', async () => {
  const { createT } = await import('../../src/core/i18n.js');
  const t = createT({ x: { one: '{n} day', other: '{n} days' } });
  assert.equal(t('x', { n: 1 }), '1 day');
  assert.equal(t('x', { n: 0 }), '0 days');
  assert.equal(t('x', { n: 5 }), '5 days');
});
