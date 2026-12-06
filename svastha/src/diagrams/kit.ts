/** Shared type styles and helpers for the hand-drawn diagrams: ink labels, italic IAST and notes. */
export const INK = 'var(--ink)';
export const label = { fontFamily: 'var(--f-body)', fontWeight: 600, fill: INK } as const;
export const iast = { fontFamily: 'var(--f-display)', fontStyle: 'italic', fill: 'var(--ink-muted)' } as const;
export const note = { fontFamily: 'var(--f-display)', fontStyle: 'italic', fill: 'var(--ink-muted)' } as const;
/** Small capitals for column heads, like the .label class. */
export const head = { fontFamily: 'var(--f-body)', fontWeight: 600, fontSize: 10.5, letterSpacing: '.08em', fill: 'var(--sandal-text)' } as const;

/** Splits a label into lines of at most `max` characters, at spaces. */
export function wrap(text: string, max: number): string[] {
  const lines: string[] = [];
  let cur = '';
  for (const w of text.split(' ')) {
    if (cur && (cur + ' ' + w).length > max) {
      lines.push(cur);
      cur = w;
    } else cur = cur ? `${cur} ${w}` : w;
  }
  if (cur) lines.push(cur);
  return lines;
}
