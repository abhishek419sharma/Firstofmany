/** A module: its goal, lessons with their state, interactives, cheat sheet and badge. */
import { Link, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { BADGES } from '@/content/badges';
import { isBuilt, LEVELS, MODULE_BY_ID, MODULES } from '@/content/course';
import { formatDate } from '@/engine/dates';
import type { LessonState } from '@/engine/unlock';
import { useL, useLessonState, useTitle } from '@/app/hooks';
import { cheatSheetUrl, idsFromParams, lessonUrl, moduleUrl } from '@/app/urls';
import { useProgress } from '@/store/progress';
import { Icon, type IconName } from '@/ui/Icon';
import { BadgeEmblem, HindiNote, ProgressRing } from '@/ui/kit';
import { Rich } from '@/ui/Rich';
import NotFound from './NotFound';
import { localeTag } from '@/i18n/hindi';

const STATE_ICON: Record<LessonState, IconName> = { locked: 'lock', available: 'right', 'in-progress': 'right', completed: 'check', mastered: 'star' };

export default function ModulePage() {
  const { t } = useTranslation();
  const l = useL();
  const params = useParams();
  const ids = idsFromParams(params.module);
  const mod = ids ? MODULE_BY_ID[ids.moduleId] : undefined;
  const lessons = useProgress((s) => s.lessons);
  const badges = useProgress((s) => s.badges);
  const stateOf = useLessonState();
  useTitle(mod ? `${t('app.module', { n: mod.number })}: ${l(mod.title)}` : undefined);
  if (!mod || ids?.lessonId !== undefined) return <NotFound />;

  const built = isBuilt(mod.id);
  const level = LEVELS.find((x) => x.id === mod.level)!;
  const total = mod.lessons.length;
  const done = mod.lessons.filter((x) => lessons[x.id]?.status === 'completed').length;
  const mastered = mod.lessons.filter((x) => lessons[x.id]?.mastered).length;
  const badge = BADGES.find((b) => b.rule.kind === 'module-complete' && b.rule.module === mod.id);
  const idx = MODULES.indexOf(mod);
  const prev = MODULES[idx - 1];
  const next = MODULES[idx + 1];
  const goalText = l(mod.goal);
  const goal = goalText.charAt(0).toUpperCase() + goalText.slice(1);

  return (
    <div className="page page-narrow">
      <nav className="crumbs" aria-label={t('lesson.breadcrumb')}>
        <Link to="/learn">{t('learn.title')}</Link>
        <span aria-hidden="true"> › </span>
        <span>{t('app.level', { n: level.id })}: {l(level.title)}</span>
      </nav>
      <HindiNote module={mod.id} />
      <header className="page-head module-head">
        <ProgressRing value={done} max={total} center={mod.number} mastered={mastered === total} label={t('learn.ringLabel', { done, total, mastered })} />
        <div>
          <p className="label">{t('app.module', { n: mod.number })}</p>
          <h1>{l(mod.title)}</h1>
          <p className="module-sa">
            {mod.sa.map((s, i) => (
              <span key={s.iast}>
                {i > 0 && ' · '}
                <span className="deva" lang="sa">{s.deva}</span> <i className="iast" lang="sa-Latn">{s.iast}</i>
              </span>
            ))}
          </p>
        </div>
      </header>
      <p className="lede"><strong>{t('module.goal')}:</strong> <Rich text={goal} /></p>
      {built ? <p className="muted">{t('learn.progress', { done, total })}</p> : <p className="note-box">{t('module.preparing')}</p>}

      <h2>{t('module.lessons')}</h2>
      <ol className="lesson-list">
        {mod.lessons.map((o, i) => {
          const state = stateOf(o.id);
          const p = lessons[o.id];
          const status = built
            ? t(`module.status.${state}`, { best: p?.best ?? 0 })
            : t('app.inPreparation');
          const cls = `card lesson-item${built ? ' linked' : ' card-flat'}${state === 'completed' || state === 'mastered' ? ' done' : ''}${state === 'locked' ? ' locked' : ''}`;
          return (
            <li key={o.id} className={cls}>
              <span className="lesson-num" aria-hidden="true">{state === 'completed' || state === 'mastered' ? <Icon name="check" /> : i + 1}</span>
              <div>
                <h3>{built ? <Link to={lessonUrl(o.id)} className="stretched">{o.id} {l(o.title)}</Link> : <>{o.id} {l(o.title)}</>}</h3>
                <p>{t('app.minutes', { count: o.minutes })} · {status}</p>
                <p className="lesson-summary"><Rich text={o.summary} /></p>
              </div>
              {built && <Icon name={STATE_ICON[state]} className="icon-md" />}
            </li>
          );
        })}
      </ol>

      <div className="module-extras">
        <section className="card" aria-labelledby="mx-int">
          <h2 id="mx-int">{t('module.interactives')}</h2>
          <ul>{mod.interactives.map((x) => <li key={x}>{l(x)}</li>)}</ul>
        </section>
        <section className="card" aria-labelledby="mx-sheet">
          <h2 id="mx-sheet">{t('module.cheatSheet')}</h2>
          <p className="muted">{l(mod.cheatSheet).replace(/^"([^"]+)":\s*/, '$1: ')}</p>
          {built ? (
            <Link className="btn btn-secondary" to={cheatSheetUrl(mod.id)}><Icon name="print" /> {t('module.cheatSheetCta')}</Link>
          ) : (
            <p className="hint">{t('app.inPreparation')}</p>
          )}
        </section>
        <section className="card module-badge" aria-labelledby="mx-badge">
          <h2 id="mx-badge">{t('module.badge', { name: badge ? l(badge.title) : mod.badge })}</h2>
          {badge ? (
            <div className={`badge-row${badges[badge.id] ? '' : ' locked'}`}>
              <BadgeEmblem emblem={badge.emblem} />
              <p>
                {l(badge.description)}
                <br />
                <small className="muted">
                  {badges[badge.id] ? t('me.earned', { date: formatDate(badges[badge.id]!.earnedAt.slice(0, 10), localeTag(), { day: 'numeric', month: 'long', year: 'numeric' }) }) : t('me.notEarned')}
                </small>
              </p>
            </div>
          ) : (
            <p className="hint">{t('app.inPreparation')}</p>
          )}
        </section>
      </div>

      <nav className="module-pager" aria-label={t('module.pager')}>
        {prev ? (
          <Link to={moduleUrl(prev.id)} rel="prev"><Icon name="left" className="icon-sm" /> {t('app.module', { n: prev.number })}: {l(prev.title)}</Link>
        ) : <span />}
        {next ? (
          <Link to={moduleUrl(next.id)} rel="next">{t('app.module', { n: next.number })}: {l(next.title)} <Icon name="right" className="icon-sm" /></Link>
        ) : <span />}
      </nav>
    </div>
  );
}
