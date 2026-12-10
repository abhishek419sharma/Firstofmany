/**
 * The glossary: every Sanskrit term in the course, A–Z by its IAST (in Hindi, in the order of the Devanagari alphabet,
 * under its first letter), with a category filter and search in any script.
 */
import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { GlossaryTerm } from '@/content/schema';
import { GLOSSARY } from '@/content/library';
import { BUILT_LESSONS } from '@/content/course';
import { normalizeTerm } from '@/engine/search';
import { useL, useTitle } from '@/app/hooks';
import { lessonUrl, termUrl } from '@/app/urls';
import { PageHead } from '@/ui/kit';

type Category = GlossaryTerm['category'];

const sortKey = (term: GlossaryTerm) => normalizeTerm(term.sa.iast).replace(/[^a-z]/g, '');
const SORTED = [...GLOSSARY].sort((a, b) => sortKey(a).localeCompare(sortKey(b)));
const HI_COLLATOR = new Intl.Collator('hi');
const SORTED_DEVA = [...GLOSSARY].sort((a, b) => HI_COLLATOR.compare(a.sa.deva, b.sa.deva));
const CATEGORIES = [...new Set(GLOSSARY.map((x) => x.category))];

export default function Glossary() {
  const { t, i18n } = useTranslation();
  const hi = i18n.language === 'hi';
  const l = useL();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<Category | 'all'>('all');
  useTitle(t('glossary.title'));

  const shown = useMemo(() => {
    const n = normalizeTerm(q.trim());
    return (hi ? SORTED_DEVA : SORTED).filter((x) => {
      if (cat !== 'all' && x.category !== cat) return false;
      if (!n) return true;
      return [x.sa.iast, x.id, x.say, l(x.meaning), l(x.literal)].some((s) => normalizeTerm(s).includes(n)) || x.sa.deva.includes(q.trim());
    });
  }, [q, cat, l, hi]);

  const groups = useMemo(() => {
    const out = new Map<string, GlossaryTerm[]>();
    for (const x of shown) {
      const letter = hi ? x.sa.deva.charAt(0) : sortKey(x).charAt(0).toUpperCase();
      out.set(letter, [...(out.get(letter) ?? []), x]);
    }
    return [...out.entries()];
  }, [shown, hi]);

  return (
    <div className="page page-narrow">
      <PageHead title={t('glossary.title')} lede={t('glossary.lede', { count: GLOSSARY.length })} />
      <div className="field">
        <label htmlFor="gloss-q">{t('glossary.search')}</label>
        <input id="gloss-q" className="input" type="search" autoComplete="off" spellCheck={false} value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <div className="chip-row" role="group" aria-label={t('glossary.filter')}>
        <button type="button" className="chip chip-btn" aria-pressed={cat === 'all'} onClick={() => setCat('all')}>{t('glossary.all')}</button>
        {CATEGORIES.map((c) => (
          <button key={c} type="button" className="chip chip-btn" aria-pressed={cat === c} onClick={() => setCat(c)}>
            {t(`glossary.categories.${c}`)}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{t('glossary.count', { count: shown.length })}</p>
      {groups.length > 1 && (
        <nav className="az" aria-label={t('glossary.letters')}>
          {groups.map(([letter]) => <a key={letter} href={`#letter-${letter}`} lang={hi ? 'sa' : undefined}>{letter}</a>)}
        </nav>
      )}
      {shown.length === 0 && <p className="muted">{t('glossary.noResults')}</p>}
      {groups.map(([letter, items]) => (
        <section key={letter} aria-labelledby={`letter-${letter}`} className="gloss-group">
          <h2 id={`letter-${letter}`} className="gloss-letter" lang={hi ? 'sa' : undefined}>{letter}</h2>
          <ul className="gloss-list">
            {items.map((x) => (
              <li key={x.id} className="card gloss-item">
                <span className="deva" lang="sa">{x.sa.deva}</span>
                <div>
                  <h3 className="gloss-name"><Link to={termUrl(x.id)} className="iast stretched" lang="sa-Latn">{x.sa.iast}</Link></h3>
                  <p>{l(x.meaning)}</p>
                  <p className="hint">
                    {BUILT_LESSONS.includes(x.introducedIn) ? (
                      <Link to={lessonUrl(x.introducedIn)} className="above-stretch">{t('glossary.introducedIn', { id: x.introducedIn })}</Link>
                    ) : (
                      t('glossary.introducedInPreparing', { id: x.introducedIn })
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
