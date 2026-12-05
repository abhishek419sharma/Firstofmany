/** The course map: seven levels on a winding path, with a progress ring for every module. */
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { ModuleOutline } from '@/content/schema';
import { isBuilt, LESSON_ORDER, LEVELS, moduleOf } from '@/content/course';
import { nextLesson, type LessonProgress } from '@/engine/unlock';
import { useTitle } from '@/app/hooks';
import { moduleUrl } from '@/app/urls';
import { useProgress } from '@/store/progress';
import { PageHead, ProgressRing } from '@/ui/kit';
import { Rich } from '@/ui/Rich';

export default function CourseMap() {
  const { t } = useTranslation();
  const lessons = useProgress((s) => s.lessons);
  useTitle(t('learn.title'));
  const nextId = nextLesson(LESSON_ORDER, lessons);
  const current = nextId ? moduleOf(nextId) : undefined;
  return (
    <div className="page page-narrow">
      <PageHead title={t('learn.title')} lede={t('learn.lede')} />
      {LEVELS.map((level) => (
        <section key={level.id} className="level-block" aria-labelledby={`level-${level.id}`}>
          <div className="level-head">
            <h2 id={`level-${level.id}`}>{t('learn.levelHead', { n: level.id, title: level.title })}</h2>
            <span>
              <span className="deva" lang="sa">{level.sa.deva}</span> <i className="iast" lang="sa-Latn">{level.sa.iast}</i>
              <span className="muted"> · {level.meaning}</span>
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
  const built = isBuilt(m.id);
  const total = m.lessons.length;
  const done = m.lessons.filter((x) => lessons[x.id]?.status === 'completed').length;
  const mastered = m.lessons.filter((x) => lessons[x.id]?.mastered).length;
  return (
    <li className={`node${built ? '' : ' preparing'}${current ? ' current' : ''}`}>
      <Link className="node-row" to={moduleUrl(m.id)} aria-current={current ? 'step' : undefined}>
        <ProgressRing value={done} max={total} center={m.number} mastered={mastered === total} label={t('learn.ringLabel', { done, total, mastered })} />
        <span>
          <span className="node-title">{m.title}</span>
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
              <li key={x.id}>{x.id} {x.title}</li>
            ))}
          </ol>
        </details>
      )}
      {built && done < total && current && (
        <p className="node-lessons node-goal"><Rich text={m.goal.charAt(0).toUpperCase() + m.goal.slice(1)} /></p>
      )}
    </li>
  );
}
