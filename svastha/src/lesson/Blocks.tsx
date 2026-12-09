/** Renders a lesson's content blocks (docs/03-data-schemas.md § 4). */
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { Block, Citation, LText } from '@/content/schema';
import { formatCitation } from '@/content/texts';
import { useL } from '@/app/hooks';
import { DiagramView } from '@/diagrams/registry';
import { InteractiveView } from '@/interactives/registry';
import { Rich, TermCard } from '@/ui/Rich';
import { Callout } from '@/ui/kit';

export function Cites({ cites }: { cites?: Citation[] }) {
  const l = useL();
  if (!cites?.length) return null;
  return <span className="cite"> ({cites.map((c) => formatCitation(c, l)).join('; ')})</span>;
}

/** A wrapper that becomes keyboard-scrollable only when its content is wider than the screen. */
function ScrollRegion({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const check = () => setScrolls(el.scrollWidth > el.clientWidth + 1);
    check();
    const ro = new ResizeObserver(check);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="table-wrap" tabIndex={scrolls ? 0 : undefined} role={scrolls ? 'region' : undefined} aria-label={scrolls ? label : undefined}>
      {children}
    </div>
  );
}

export function Figure({ id, alt, longDesc, caption }: { id: string; alt: LText; longDesc: LText; caption?: LText }) {
  const { t } = useTranslation();
  const l = useL();
  return (
    <figure className="diagram">
      <div className="diagram-frame">
        <DiagramView id={id} alt={l(alt)} />
      </div>
      {caption && <figcaption><Rich text={caption} /></figcaption>}
      <details className="longdesc">
        <summary>{t('lesson.describe')}</summary>
        <p><Rich text={longDesc} /></p>
      </details>
    </figure>
  );
}

function BlockView({ block }: { block: Block }) {
  const l = useL();
  switch (block.type) {
    case 'p':
      return <p className="block-p"><Rich text={block.text} /><Cites cites={block.cite} /></p>;
    case 'heading':
      return <h2>{l(block.text)}</h2>;
    case 'list': {
      const items = block.items.map((it, i) => <li key={i}><Rich text={it} /></li>);
      return block.ordered ? <ol className="block-p">{items}</ol> : <ul className="block-p">{items}</ul>;
    }
    case 'diagram':
      return <Figure id={block.id} alt={block.alt} longDesc={block.longDesc} caption={block.caption} />;
    case 'interactive':
      return <InteractiveView iref={block.ref} />;
    case 'callout':
      return <Callout tone={block.tone} title={block.title} text={block.text} tags={block.tags} />;
    case 'verse':
      return (
        <figure className="verse">
          <p className="verse-deva" lang="sa">{block.deva}</p>
          <p className="verse-iast" lang="sa-Latn">{block.iast}</p>
          <p className="verse-tr"><Rich text={block.translation} /></p>
          <figcaption className="verse-src">{formatCitation(block.source, l)} · {l(block.translator)}</figcaption>
        </figure>
      );
    case 'term':
      return <TermCard id={block.term} />;
    case 'table':
      return (
        <ScrollRegion label={l(block.caption)}>
          <table className="table">
            <caption>{l(block.caption)}</caption>
            <thead>
              <tr>{block.columns.map((c, i) => <th key={i} scope="col">{l(c)}</th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r}>
                  {row.map((cell, c) => (c === 0 ? <th key={c} scope="row"><Rich text={cell} /></th> : <td key={c}><Rich text={cell} /></td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollRegion>
      );
    case 'compare':
      return (
        <div className="compare">
          {[block.left, block.right].map((side, i) => (
            <div key={i}>
              <h3>{l(side.title)}</h3>
              <ul>{side.items.map((it, j) => <li key={j}><Rich text={it} /></li>)}</ul>
            </div>
          ))}
        </div>
      );
    case 'steps':
      return (
        <ol className="steps">
          {block.steps.map((s, i) => (
            <li key={i}>
              <strong>{l(s.title)}</strong>
              <p style={{ margin: '.2em 0 0' }}><Rich text={s.text} /></p>
            </li>
          ))}
        </ol>
      );
    case 'folio-break':
      return null;
  }
}

export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <>
      {blocks.map((b, i) => (
        <BlockView key={i} block={b} />
      ))}
    </>
  );
}
