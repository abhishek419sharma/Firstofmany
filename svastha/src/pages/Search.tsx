/**
 * Site-wide search. The index (MiniSearch) is built in the browser on the first search and kept for the session.
 * Diacritics and common spellings fold together (engine/search.ts), so kashaya, kasaya and kaṣāya all match.
 */
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import type MiniSearch from 'minisearch';
import { loadAllBuilt } from '@/content/course';
import { searchDocs } from '@/content/search-docs';
import { needHindi } from '@/i18n/hindi';
import { normalizeTerm, snippet, type SearchDoc, type SearchKind } from '@/engine/search';
import { useL, useTitle } from '@/app/hooks';
import { PageHead } from '@/ui/kit';

type Index = { mini: MiniSearch<SearchDoc>; byId: Map<string, SearchDoc> };
let cached: { lang: string; p: Promise<Index> } | null = null;

const ORDER: SearchKind[] = ['lesson', 'term', 'module', 'page'];

export default function Search() {
  const { t, i18n } = useTranslation();
  const l = useL();
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const [input, setInput] = useState(q);
  const [index, setIndex] = useState<Index | null>(null);
  const [failed, setFailed] = useState(false);
  useTitle(q ? `${q} · ${t('search.title')}` : t('search.title'));

  useEffect(() => {
    let live = true;
    if (!cached || cached.lang !== i18n.language) {
      const labels = {
        module: (n: number) => t('app.module', { n }),
        preparing: t('app.inPreparation'),
        literally: (literal: string) => t('term.literally', { literal }),
        pages: {
          sources: t('pages.sources'), disclaimer: t('pages.disclaimer'), about: t('pages.about'), practice: t('practice.title'),
          glossary: t('glossary.title'), cards: t('cards.title'), me: t('me.title'),
        },
        deva: i18n.language === 'hi',
      };
      const p = (async () => {
        const [{ default: MiniSearchCtor }, built] = await Promise.all([import('minisearch'), loadAllBuilt(), needHindi('glossary')]);
        const docs = searchDocs(built, l, labels);
        const mini = new MiniSearchCtor<SearchDoc>({
          fields: ['title', 'names', 'text'],
          storeFields: ['id'],
          processTerm: (term) => normalizeTerm(term) || null,
          searchOptions: { boost: { title: 4, names: 3 }, prefix: true, fuzzy: (term) => (term.length > 4 ? 0.2 : false), combineWith: 'AND' },
        });
        mini.addAll(docs);
        return { mini, byId: new Map(docs.map((d) => [d.id, d])) };
      })();
      cached = { lang: i18n.language, p };
    }
    cached.p.then(
      (ix) => live && setIndex(ix),
      () => live && setFailed(true),
    );
    return () => {
      live = false;
    };
  }, [i18n.language, l, t]);

  // Keep the address in step with the box (so results can be shared and Back works), without a history entry per key.
  useEffect(() => {
    const h = setTimeout(() => {
      if (input.trim() !== q) setParams(input.trim() ? { q: input.trim() } : {}, { replace: true });
    }, 200);
    return () => clearTimeout(h);
  }, [input, q, setParams]);

  const results = useMemo(() => {
    if (!index || !q.trim()) return [];
    let found = index.mini.search(q);
    if (found.length === 0) found = index.mini.search(q, { combineWith: 'OR' });
    return found.slice(0, 80).map((r) => index.byId.get(r.id as string)!).filter(Boolean);
  }, [index, q]);

  // Groups appear in the order of their best match, so a search for a term shows the term first.
  const groups = ORDER.map((kind) => [kind, results.filter((r) => r.kind === kind)] as const)
    .filter(([, items]) => items.length > 0)
    .sort(([, a], [, b]) => results.indexOf(a[0]!) - results.indexOf(b[0]!));

  return (
    <div className="page page-narrow">
      <PageHead title={t('search.title')} />
      <form role="search" className="search-form" onSubmit={(e) => { e.preventDefault(); setParams(input.trim() ? { q: input.trim() } : {}, { replace: true }); }}>
        <div className="field">
          <label htmlFor="search-q">{t('search.label')}</label>
          <input
            id="search-q"
            className="input"
            type="search"
            enterKeyHint="search"
            autoComplete="off"
            spellCheck={false}
            placeholder={t('search.placeholder')}
            aria-describedby="search-hint"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <small id="search-hint">{t('search.hint')}</small>
        </div>
      </form>
      <p role="status" className="search-status">
        {failed ? t('pages.errorText') : !q.trim() ? '' : !index ? t('app.loading') : results.length === 0 ? t('search.noResults', { q }) : t('search.count', { count: results.length })}
      </p>
      {groups.map(([kind, items]) => (
        <section key={kind} className="result-group" aria-labelledby={`rg-${kind}`}>
          <h2 id={`rg-${kind}`}>{t(`search.groups.${kind}`)}</h2>
          <ul className="result-list">
            {items.map((r) => (
              <li key={r.id}>
                <Link to={r.url}>
                  <strong className={r.kind === 'term' ? 'iast' : undefined} lang={r.kind === 'term' ? 'sa-Latn' : undefined}>{r.title}</strong>
                  {r.hint && <span className="muted" lang={r.kind === 'term' ? 'sa' : undefined}> · {r.hint}</span>}
                  {r.text && <small>{snippet(r.text, q)}</small>}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
