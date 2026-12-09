/** One glossary entry: Devanagari, IAST, how to say it (in English), meaning, the lesson that teaches it, related terms. */
import { Link, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { TERMS } from '@/content/library';
import { BUILT_LESSONS, LESSON_OUTLINE } from '@/content/course';
import { useL, useTitle } from '@/app/hooks';
import { lessonUrl, termUrl } from '@/app/urls';
import { Icon } from '@/ui/Icon';
import { ListenButton, Rich } from '@/ui/Rich';
import NotFound from './NotFound';

export default function GlossaryTerm() {
  const { t, i18n } = useTranslation();
  const l = useL();
  const { term: id } = useParams();
  const term = id ? TERMS[id] : undefined;
  useTitle(term ? `${term.sa.iast} · ${t('glossary.title')}` : undefined);
  if (!term) return <NotFound />;
  const lesson = LESSON_OUTLINE[term.introducedIn];
  const related = (term.seeAlso ?? []).map((x) => TERMS[x]).filter((x) => x !== undefined);
  return (
    <div className="page page-narrow">
      <nav className="crumbs"><Link to="/glossary"><Icon name="left" className="icon-sm" /> {t('glossary.backToGlossary')}</Link></nav>
      <article className="term-entry">
        <p className="label">{t(`glossary.categories.${term.category}`)}</p>
        <p className="te-deva deva" lang="sa">{term.sa.deva}</p>
        <h1 className="te-iast iast" lang="sa-Latn">{term.sa.iast}</h1>
        {/* The respelling is for English readers; Hindi readers have the Devanagari. */}
        {i18n.language !== 'hi' && <p className="te-say">{t('term.say', { say: term.say })}</p>}
        <ListenButton term={term} className="btn btn-secondary" />
        <p className="lede te-meaning">{l(term.meaning)}</p>
        {term.literal && <p>{t('term.literally', { literal: l(term.literal) })}</p>}
        {term.detail && <p><Rich text={term.detail} /></p>}
        <p className="te-lesson">
          <Icon name="book" className="icon-md" />
          {BUILT_LESSONS.includes(term.introducedIn) ? (
            <Link to={lessonUrl(term.introducedIn)}>
              {t('glossary.introducedIn', { id: term.introducedIn })}{lesson ? `: ${l(lesson.title)}` : ''}
            </Link>
          ) : (
            <span>{t('glossary.introducedInPreparing', { id: term.introducedIn })}</span>
          )}
        </p>
        {related.length > 0 && (
          <section aria-labelledby="see-also">
            <h2 id="see-also">{t('glossary.seeAlso')}</h2>
            <ul className="see-also">
              {related.map((x) => (
                <li key={x.id}>
                  <Link to={termUrl(x.id)}>
                    <span className="iast" lang="sa-Latn">{x.sa.iast}</span> <span className="deva" lang="sa">{x.sa.deva}</span>
                  </Link>
                  <span className="muted"> · {l(x.meaning)}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}
