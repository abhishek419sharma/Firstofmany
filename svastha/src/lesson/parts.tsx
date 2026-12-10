/** The personal and closing folios of a lesson: For you, Try it today, Tradition and evidence, Takeaways, Complete. */
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { Lesson } from '@/content/schema';
import { BADGES } from '@/content/badges';
import { BUILT_LESSONS, LESSON_ORDER, LESSON_OUTLINE, MODULE_BY_ID } from '@/content/course';
import { lessonCards } from '@/content/flashcards';
import { pickForYou } from '@/engine/focus';
import { toPlain } from '@/engine/richtext';
import { TERMS } from '@/content/library';
import { typeName } from '@/engine/scoring';
import { MASTERY } from '@/engine/unlock';
import { useFocus, useL, useSanskrit } from '@/app/hooks';
import { toast } from '@/app/notify';
import { cheatSheetUrl, lessonUrl, moduleUrl } from '@/app/urls';
import { useHabits } from '@/store/habits';
import { useProgress } from '@/store/progress';
import { CiteScope, collectCites, RefList, Rich } from '@/ui/Rich';
import { ScoreRing, Tags } from '@/ui/kit';
import { Icon } from '@/ui/Icon';
import { Cites } from './Blocks';
import type { QuizSession } from './session';

export function ForYouBox({ lesson }: { lesson: Lesson }) {
  const { t } = useTranslation();
  const focus = useFocus();
  const picked = pickForYou(lesson.forYou, focus);
  const names = { vata: t('dosha.vata'), pitta: t('dosha.pitta'), kapha: t('dosha.kapha'), three: t('type.three') };
  // Every dosha's guidance stays one tap away: you also cook for, live with and look after other types.
  const rest = (['vata', 'pitta', 'kapha'] as const).filter((d) => !picked.texts.some((x) => x.dosha === d));
  return (
    <div className="foryou-stack">
      <p className="muted">
        {focus.basis === 'vikriti' && focus.focus
          ? t('lesson.forYouVikriti', { dosha: names[focus.focus] })
          : focus.basis && focus.type
            ? t('lesson.forYouBasis', { basis: t(`lesson.basis.${focus.basis}`), type: typeName(focus.type, focus.order, names) })
            : t('lesson.forYouUnassessed')}
      </p>
      {picked.texts.map((x, i) => (
        <div key={i} className={`foryou${x.dosha ? ` d-${x.dosha}` : ''}`}>
          {x.dosha && (
            <div className="foryou-head">
              <h2><Icon name={x.dosha} />{names[x.dosha]}</h2>
            </div>
          )}
          <div className="foryou-body"><p><Rich text={x.text} /></p></div>
        </div>
      ))}
      {rest.length > 0 && (
        <details className="foryou-more">
          <summary>{t(rest.length === 3 ? 'lesson.forYouEach' : 'lesson.forYouOthers')}</summary>
          <div className="foryou-stack">
            {rest.map((d) => (
              <div key={d} className={`foryou d-${d}`}>
                <div className="foryou-head">
                  <h3><Icon name={d} />{names[d]}</h3>
                </div>
                <div className="foryou-body"><p><Rich text={lesson.forYou[d]} /></p></div>
              </div>
            ))}
          </div>
        </details>
      )}
      {picked.mode === 'unassessed' && (
        <Link className="btn btn-secondary" to={lessonUrl('1.4', 'interactive-2')}>
          {t('lesson.takeQuiz')}
        </Link>
      )}
    </div>
  );
}

export function TryTodayBox({ lesson }: { lesson: Lesson }) {
  const { t } = useTranslation();
  const l = useL();
  const habits = useHabits((s) => s.list);
  const add = useHabits((s) => s.add);
  const h = lesson.tryToday.habit;
  const added = h ? habits.some((x) => x.id === h.id && !x.archived) : false;
  return (
    <div className="tryit">
      <Icon name="sprout" />
      <div>
        <p><Rich text={lesson.tryToday.text} /></p>
        <div className="tryit-actions">
          <span className="pill"><Icon name="clock" className="icon-sm" /> {t('app.minutes', { count: lesson.tryToday.minutes })}</span>
          {h && !added && (
            <button
              type="button"
              className="btn btn-neem"
              onClick={() => {
                add({ id: h.id, label: h.label, fromLesson: lesson.id });
                toast({ text: `${t('lesson.habitAdded')}: ${l(h.label)}`, icon: 'sprout' });
              }}
            >
              <Icon name="plus" /> {t('lesson.addHabit')}
            </button>
          )}
          {h && added && (
            <span className="added"><Icon name="check" className="icon-sm" /> {t('lesson.habitAdded')}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export function EvidenceView({ lesson }: { lesson: Lesson }) {
  const { t } = useTranslation();
  const l = useL();
  const rows = lesson.evidence?.rows ?? [];
  const ids = collectCites(rows.map((r) => l(r.research.text)), rows.flatMap((r) => r.research.refs));
  return (
    <CiteScope ids={ids}>
      <p className="muted">{t('lesson.evidenceNote')}</p>
      {rows.map((r, i) => (
        <section key={i} className="tve" aria-labelledby={`tve-${i}`}>
          <div className="tve-head">
            <Icon name="scale" style={{ ['--wash' as string]: 'var(--turmeric-tint)' }} />
            <h2 id={`tve-${i}`}>{l(r.topic)}</h2>
          </div>
          <div className="tve-col">
            <Tags tags={r.tradition.tags} />
            <h3>{t('lesson.tradition')}</h3>
            <p><Rich text={r.tradition.text} /><Cites cites={r.tradition.cite} /></p>
          </div>
          <div className="tve-col">
            <Tags tags={['research']} evidence={r.research.evidence} />
            <h3>{t('lesson.research')}</h3>
            <p><Rich text={r.research.text} /></p>
          </div>
        </section>
      ))}
      <RefList ids={ids} />
    </CiteScope>
  );
}

export function TakeawaysView({ lesson }: { lesson: Lesson }) {
  const { t } = useTranslation();
  return (
    <>
      <div className="takeaways">
        <ul>
          {lesson.takeaways.map((x, i) => <li key={i}><Rich text={x} /></li>)}
        </ul>
      </div>
      <p className="muted" style={{ marginTop: 10 }}>{t('lesson.takeawaysNote')}</p>
    </>
  );
}

export function CompleteView({ lesson, session, onRetake }: { lesson: Lesson; session: QuizSession; onRetake: () => void }) {
  const { t } = useTranslation();
  const l = useL();
  const { sa } = useSanskrit();
  const progress = useProgress((s) => s.lessons[lesson.id]);
  const lessons = useProgress((s) => s.lessons);
  const answered = Object.keys(session.answers).length;
  const sessionDone = answered === lesson.quiz.length;
  const last = progress?.attempts[progress.attempts.length - 1];

  if (!sessionDone && !last) {
    const missing = lesson.quiz.map((_, i) => i).filter((i) => !session.answers[i]);
    return (
      <div className="complete">
        <p>{t('complete.answerAll', { n: answered, total: lesson.quiz.length })}</p>
        <ul>
          {missing.map((i) => (
            <li key={i}><Link to={lessonUrl(lesson.id, `quiz-${i + 1}`)}>{t('lesson.names.quiz', { n: i + 1 })}</Link></li>
          ))}
        </ul>
      </div>
    );
  }

  const score = sessionDone ? Object.values(session.correct).filter(Boolean).length : last!.score;
  const mastered = score >= MASTERY;
  const firstTime = (progress?.attempts.length ?? 0) <= 1;
  const cards = lessonCards(lesson).length;
  const idx = LESSON_ORDER.indexOf(lesson.id);
  const nextId = LESSON_ORDER[idx + 1];
  const nextBuilt = nextId ? BUILT_LESSONS.includes(nextId) : false;
  const mod = MODULE_BY_ID[lesson.module]!;
  const moduleDone = mod.lessons.every((x) => lessons[x.id]?.status === 'completed');
  const lastInModule = mod.lessons[mod.lessons.length - 1]!.id === lesson.id;
  const badge = BADGES.find((b) => b.rule.kind === 'module-complete' && b.rule.module === lesson.module);
  const doneInModule = mod.lessons.filter((x) => lessons[x.id]?.status === 'completed').length;
  const courseDone = !nextId && LESSON_ORDER.every((id) => lessons[id]?.status === 'completed');

  return (
    <div className="complete">
      <div className="complete-score">
        <ScoreRing score={score} mastered={mastered} />
        <div>
          <p className="complete-big">{t('complete.score', { score })}</p>
          <p>{mastered ? t('complete.mastered') : t('complete.notMastered')}</p>
        </div>
      </div>
      <ul className="complete-list">
        {nextBuilt && nextId && <li><Icon name="check" className="icon-sm" /> {t('complete.unlocked')}</li>}
        {firstTime && <li><Icon name="cards" className="icon-sm" /> {t('complete.cards', { count: cards })}</li>}
        {badge && (
          <li>
            <Icon name="star" className="icon-sm" /> {t('module.badge', { name: l(badge.title) })}: {t('learn.progress', { done: doneInModule, total: mod.lessons.length })}
          </li>
        )}
      </ul>
      {sessionDone && (
        <details className="review">
          <summary>{t('complete.review')}</summary>
          <ol>
            {lesson.quiz.map((q, i) => (
              <li key={q.id}>
                <Link to={lessonUrl(lesson.id, `quiz-${i + 1}`)}>
                  {session.correct[i] ? t('quiz.correct') : t('quiz.incorrect')} <span className="muted">· {toPlain(l(q.prompt), (id) => (TERMS[id] ? sa(TERMS[id].sa) : id))}</span>
                </Link>
              </li>
            ))}
          </ol>
        </details>
      )}
      <div className="btn-row" style={{ marginTop: 16 }}>
        {nextBuilt && nextId && (
          <Link className="btn btn-primary" to={lessonUrl(nextId)}>
            {t('complete.nextLesson')}: {nextId} {l(LESSON_OUTLINE[nextId]?.title)} <Icon name="right" />
          </Link>
        )}
        {(moduleDone || lastInModule) && (
          <Link className={nextBuilt ? 'btn btn-secondary' : 'btn btn-primary'} to={cheatSheetUrl(lesson.module)}>
            <Icon name="print" /> {t('complete.openSheet')}
          </Link>
        )}
        <button type="button" className="btn btn-secondary" onClick={onRetake}>
          <Icon name="undo" /> {t('complete.retake')}
        </button>
        <Link className="btn btn-quiet" to={moduleUrl(lesson.module)}>{t('complete.backToModule')}</Link>
      </div>
      {lastInModule && moduleDone && <p style={{ marginTop: 12 }}>{t(courseDone ? 'complete.courseDone' : 'complete.moduleDone')}</p>}
      {nextId && !nextBuilt && (
        <p className="muted" style={{ marginTop: 12 }}>
          {t('complete.nextPreparing', { n: Number(LESSON_OUTLINE[nextId]!.module.slice(1)) })} <Link to="/learn">{t('learn.title')}</Link>
        </p>
      )}
    </div>
  );
}
