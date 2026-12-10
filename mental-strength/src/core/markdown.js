// A tiny parser for the Markdown used in lessons: paragraphs, **bold**, *italic*,
// "- " bullet lists and "1. " numbered lists. It returns plain data, never HTML,
// so content can't inject markup.

/** @returns {{ type: 'p'|'ul'|'ol', inline?: object[], items?: object[][], start?: number }[]} */
export function parseMarkdown(md) {
  const blocks = [];
  let para = [];
  let list = null;
  const flushPara = () => {
    if (para.length) blocks.push({ type: 'p', inline: parseInline(para.join(' ')) });
    para = [];
  };
  const flushList = () => {
    if (list) blocks.push(list);
    list = null;
  };
  for (const raw of String(md ?? '').replace(/\r\n?/g, '\n').split('\n')) {
    const line = raw.trim();
    const bullet = line.match(/^[-*]\s+(.*)$/);
    const numbered = line.match(/^(\d+)[.)]\s+(.*)$/);
    if (!line) {
      flushPara();
      flushList();
    } else if (bullet) {
      flushPara();
      if (list?.type !== 'ul') {
        flushList();
        list = { type: 'ul', items: [] };
      }
      list.items.push(parseInline(bullet[1]));
    } else if (numbered) {
      flushPara();
      if (list?.type !== 'ol') {
        flushList();
        list = { type: 'ol', items: [], start: Number(numbered[1]) };
      }
      list.items.push(parseInline(numbered[2]));
    } else if (list && /^\s{2,}/.test(raw)) {
      // An indented line continues the last list item.
      list.items[list.items.length - 1].push({ t: 'text', v: ' ' }, ...parseInline(line));
    } else {
      flushList();
      para.push(line);
    }
  }
  flushPara();
  flushList();
  return blocks;
}

/** @returns {({ t: 'text', v: string } | { t: 'strong'|'em', c: object[] })[]} */
export function parseInline(text) {
  const out = [];
  let rest = String(text ?? '');
  const re = /\*\*(.+?)\*\*|\*(\S(?:.*?\S)?)\*/;
  while (rest) {
    const m = rest.match(re);
    if (!m) {
      out.push({ t: 'text', v: rest });
      break;
    }
    if (m.index > 0) out.push({ t: 'text', v: rest.slice(0, m.index) });
    if (m[1] !== undefined) out.push({ t: 'strong', c: parseInline(m[1]) });
    else out.push({ t: 'em', c: [{ t: 'text', v: m[2] }] });
    rest = rest.slice(m.index + m[0].length);
  }
  return out;
}

/** Plain text, for search and previews. */
export function plainText(md) {
  return String(md ?? '')
    .replace(/\*\*?/g, '')
    .replace(/^\s*(?:[-*]|\d+[.)])\s+/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}
