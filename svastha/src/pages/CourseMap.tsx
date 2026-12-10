/** The course map: seven levels on a winding path, with a progress ring for every module. */
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { ModuleOutline } from '@/content/schema';
import { isBuilt, LESSON_ORDER, LEVELS, MODULE_BY_ID, MODULES, moduleOf } from '@/content/course';
import { nextLesson, type LessonProgress } from '@/engine/unlock';
import { useL, useList, useTitle } from '@/app/hooks';
import { HINDI_MODULES } from '@/i18n/hindi';
import { moduleUrl } from '@/app/urls';
import { useProgress } from '@/store/progress';
import { Icon } from '@/ui/Icon';
import { PageHead, ProgressRing } from '@/ui/kit';
import { Rich } from '@/ui/Rich';

const upperFirst = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export default function CourseMap() {
  const { t, i18n } = useTranslation();
  const l = useL();
  const list = useList();
  const lessons = useProgress((s) => s.lessons);
  useTitle(t('learn.title'));
  const nextId = nextLesson(LESSON_ORDER, lessons);
  const current = nextId ? moduleOf(nextId) : undefined;
  return (
    <div className="page page-narrow">
      <PageHead title={t('learn.title')} lede={t('learn.lede')} />
      {/* What is in Hindi so far, until every module is. */}
      {i18n.language === 'hi' && HINDI_MODULES.size < MODULES.length && (
        <p className="hindi-note" role="note">
          <Icon name="earth" className="icon-sm" />{' '}
          {t('lang.progress', { modules: list([...HINDI_MODULES].map((id) => t('app.module', { n: MODULE_BY_ID[id]?.number ?? 0 }))) })}
        </p>
      )}
      {LEVELS.map((level) => (
        <section key={level.id} className="level-block" aria-labelledby={`level-${level.id}`}>
          <div className="level-head">
            <h2 id={`level-${level.id}`}>{t('learn.levelHead', { n: level.id, title: l(level.title) })}</h2>
            <span>
              <span className="deva" lang="sa">{level.sa.deva}</span> <i className="iast" lang="sa-Latn">{level.sa.iast}</i>
              <span className="muted"> · {l(level.meaning)}</span>
            </span>
          </div>
          <ol className="path">
            {level.modules.map((m) => (
              <ModuleNode key={m.id} m={m} lessons={lessons} current={m.id === current} />
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}

function ModuleNode({ m, lessons, current }: { m: ModuleOutline; lessons: Record<string, LessonProgress>; current: boolean }) {
  const { t } = useTranslation();
  const l = useL();
  const built = isBuilt(m.id);
  const total = m.lessons.length;
  const done = m.lessons.filter((x) => lessons[x.id]?.status === 'completed').length;
  const mastered = m.lessons.filter((x) => lessons[x.id]?.mastered).length;
  return (
    <li className={`node${built ? '' : ' preparing'}${current ? ' current' : ''}`}>
      <Link className="node-row" to={moduleUrl(m.id)} aria-current={current ? 'step' : undefined}>
        <ProgressRing value={done} max={total} center={m.number} mastered={mastered === total} label={t('learn.ringLabel', { done, total, mastered })} />
        <span>
          <span className="node-title">{l(m.title)}</span>
          <span className="node-meta">
            {t('app.module', { n: m.number })} · {built ? t('learn.progress', { done, total }) : t('app.inPreparation')}
            {current && <strong className="here"> · {t('learn.current')}</strong>}
          </span>
        </span>
      </Link>
      {!built && (
        <details className="node-lessons">
          <summary>{t('learn.preparingNote')}</summary>
          <ol>
            {m.lessons.map((x) => (
              <li key={x.id}>{x.id} {l(x.title)}</li>
            ))}
          </ol>
        </details>
      )}
      {built && done < total && current && (
        <p className="node-lessons node-goal"><Rich text={upperFirst(l(m.goal))} /></p>
      )}
    </li>
  );
}
