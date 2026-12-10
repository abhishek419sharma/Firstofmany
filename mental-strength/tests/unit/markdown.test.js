import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseMarkdown, parseInline, plainText } from '../../src/core/markdown.js';

test('paragraphs, bold and italic', () => {
  const blocks = parseMarkdown('One **two** *three*.\nStill one.\n\nTwo');
  assert.equal(blocks.length, 2);
  assert.deepEqual(blocks[0], {
    type: 'p',
    inline: [
      { t: 'text', v: 'One ' },
      { t: 'strong', c: [{ t: 'text', v: 'two' }] },
      { t: 'text', v: ' ' },
      { t: 'em', c: [{ t: 'text', v: 'three' }] },
      { t: 'text', v: '. Still one.' },
    ],
  });
});

test('a bold lead-in followed directly by a numbered list', () => {
  const blocks = parseMarkdown('**How to do it:**\n1. Pause.\n2. Name it.\n\n- a\n- b');
  assert.deepEqual(blocks.map((b) => b.type), ['p', 'ol', 'ul']);
  assert.equal(blocks[1].items.length, 2);
  assert.equal(blocks[1].start, 1);
  assert.deepEqual(blocks[2].items[1], [{ t: 'text', v: 'b' }]);
});

test('markup characters stay as text, never HTML', () => {
  const [p] = parseMarkdown('<img src=x onerror=alert(1)> & 2 * 3');
  assert.deepEqual(p.inline, [{ t: 'text', v: '<img src=x onerror=alert(1)> & 2 * 3' }]);
});

test('bold can contain italic', () => {
  assert.deepEqual(parseInline('**a *b* c**'), [
    { t: 'strong', c: [{ t: 'text', v: 'a ' }, { t: 'em', c: [{ t: 'text', v: 'b' }] }, { t: 'text', v: ' c' }] },
  ]);
});

test('plainText strips the markup for search', () => {
  assert.equal(plainText('**How:**\n1. Pause.\n- *Name* it'), 'How: Pause. Name it');
});
