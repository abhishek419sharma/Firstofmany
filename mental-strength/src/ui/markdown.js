// Renders lesson Markdown (see src/core/markdown.js) as Lit templates. Text is always
// inserted as text, never as HTML.
import { html } from '../../vendor/lit.js';
import { parseMarkdown } from '../core/markdown.js';

const cache = new Map();

function inline(nodes) {
  return nodes.map((n) => {
    if (n.t === 'text') return n.v;
    if (n.t === 'strong') return html`<strong>${inline(n.c)}</strong>`;
    return html`<em>${inline(n.c)}</em>`;
  });
}

export function markdown(md) {
  let blocks = cache.get(md);
  if (!blocks) {
    blocks = parseMarkdown(md);
    if (cache.size > 200) cache.clear();
    cache.set(md, blocks);
  }
  return blocks.map((b) => {
    if (b.type === 'p') return html`<p>${inline(b.inline)}</p>`;
    const items = b.items.map((i) => html`<li>${inline(i)}</li>`);
    return b.type === 'ul' ? html`<ul>${items}</ul>` : html`<ol start=${b.start}>${items}</ol>`;
  });
}
