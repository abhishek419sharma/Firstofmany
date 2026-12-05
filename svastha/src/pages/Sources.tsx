/** Sources and further reading, grouped, with how the source tags and evidence ratings work. */
import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { EvidenceLevel, SourceTag } from '@/content/schema';
import { REFERENCES } from '@/content/references';
import { SOURCE_GROUPS, SOURCES_INTRO } from '@/content/pages';
import { useL, useTitle } from '@/app/hooks';
import { Blocks } from '@/lesson/Blocks';
import { EvidenceDots, PageHead, SourceTagChip } from '@/ui/kit';
import { ReferenceText } from '@/ui/Rich';

const TAGS: SourceTag[] = ['classical', 'yoga-tantra', 'modern', 'research'];
const LEVELS: EvidenceLevel[] = ['strong', 'moderate', 'limited', 'none'];

export default function Sources() {
  const { t } = useTranslation();
  const l = useL();
  const { hash } = useLocation();
  useTitle(t('pages.sources'));
  // Links from a lesson's † marks land on the entry: scroll to it and move focus there.
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (el) {
      el.scrollIntoView({ block: 'center' });
      el.focus({ preventScroll: true });
    }
  }, [hash]);
  return (
    <div className="page page-narrow">
      <PageHead title={t('pages.sources')} />
      <div className="prose"><Blocks blocks={SOURCES_INTRO} /></div>
      {SOURCE_GROUPS.map((g) => {
        const refs = REFERENCES.filter((r) => g.kinds.includes(r.kind));
        if (refs.length === 0) return null;
        return (
          <section key={g.id} aria-labelledby={`src-${g.id}`}>
            <h2 id={`src-${g.id}`}>{l(g.title)}</h2>
            <ul className="ref-entries">
              {refs.map((r) => (
                <li key={r.id} id={`ref-${r.id}`} tabIndex={-1}>
                  <p className="ref-text"><ReferenceText id={r.id} /></p>
                  <p className="muted">{l(r.why)}{r.furtherReading && <strong className="further"> · {t('sources.further')}</strong>}</p>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
      <section aria-labelledby="src-tags" className="card tag-key">
        <h2 id="src-tags">{t('sources.tagsTitle')}</h2>
        <ul className="tag-key-list">
          {TAGS.map((tag) => (
            <li key={tag}><SourceTagChip tag={tag} /> <span>{t(`tags.${tag}Hint`)}</span></li>
          ))}
        </ul>
        <h3>{t('evidence.label')}</h3>
        <ul className="tag-key-list">
          {LEVELS.map((lv) => (
            <li key={lv}><span className="tag tag-research"><EvidenceDots level={lv} /></span> <span>{t(`evidence.${lv}`)}</span></li>
          ))}
        </ul>
      </section>
    </div>
  );
}
