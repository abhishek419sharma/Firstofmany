/**
 * A lesson, one folio at a time. Every folio has its own URL, so back and forward work and any folio can be
 * shared. Progress (the last folio, the quiz result) is saved as the learner goes.
 */
import { useEffect, useMemo, useRef, type ReactNode } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { m } from 'motion/react';
import type { Lesson } from '@/content/schema';
import { TERMS } from '@/content/library';
import { LESSON_ORDER, LESSON_OUTLINE, MODULE_BY_ID } from '@/content/course';
import { SAFETY_BY_ID } from '@/content/safety';
import { useL, useLessonState, useModuleContent, useSanskrit, useTimeZone, useTitle } from '@/app/hooks';
import { idsFromParams, lessonUrl, moduleUrl, termUrl } from '@/app/urls';
import { useProgress } from '@/store/progress';
import { HookArt } from '@/art/HookArt';
import { InteractiveView, useInteractiveTitle } from '@/interactives/registry';
import { CiteScope, collectCites, RefList, Rich } from '@/ui/Rich';
import { HindiNote, Loading, Tags } from '@/ui/kit';
import { SafetyBanner, SafetyNoteView } from '@/ui/SafetyNote';
import { Corners, Icon, type IconName } from '@/ui/Icon';
import { toPlain } from '@/engine/richtext';
import { Blocks } from './Blocks';
import { folioPlan, type Folio } from './folios';
import { encodeAnswer, type Answer } from './quiz-logic';
import { QuizQuestionView } from './Quiz';
import { CompleteView, EvidenceView, ForYouBox, TakeawaysView, TryTodayBox } from './parts';
import { useQuizSession, type QuizSession } from './session';
import NotFound from '@/pages/NotFound';

const KICKER_ICON: Record<Folio['kind'], IconName> = {
  title: 'leaf', hook: 'diya', concept: 'book', interactive: 'tune', 'for-you': 'mirror', 'try-today': 'sprout',
  evidence: 'scale', takeaways: 'ribbon', quiz: 'question', complete: 'star',
};

export default function LessonPage() {
  const params = useParams();
  const ids = idsFromParams(params.module, params.lesson);
  const outline = ids?.lessonId ? LESSON_OUTLINE[ids.lessonId] : undefined;
  const load = useModuleContent(outline ? ids!.moduleId : undefined);
  if (!ids?.lessonId || !outline || outline.module !== ids.moduleId) return <NotFound />;
  if (load.status === 'preparing') return <LessonPreparing lessonId={ids.lessonId} />;
  if (load.status === 'loading') return <Loading />;
  if (load.status === 'error' || !load.module) throw new Error(`Could not load module ${ids.moduleId}`);
  const lesson = load.module.lessons.find((x) => x.id === ids.lessonId);
  if (!lesson) return <NotFound />;
  return <LessonView key={lesson.id} lesson={lesson} folioSlug={params.folio ?? ''} />;
}

function LessonPreparing({ lessonId }: { lessonId: string }) {
  const { t } = useTranslation();
  const l = useL();
  const o = LESSON_OUTLINE[lessonId]!;
  const mod = MODULE_BY_ID[o.module]!;
  useTitle(`${t('app.lesson', { id: lessonId })}: ${l(o.title)}`);
  return (
    <div className="page page-narrow">
      <p className="label">{t('app.module', { n: mod.number })} · {l(mod.title)}</p>
      <h1>{lessonId} {l(o.title)}</h1>
      <p className="lede">{t('lesson.preparing')}</p>
      <p><Rich text={o.summary} /></p>
      <Link className="btn btn-secondary" to={moduleUrl(o.module)}>{t('sheet.back')}</Link>
    </div>
  );
}

function LessonView({ lesson, folioSlug }: { lesson: Lesson; folioSlug: string }) {
  const { t } = useTranslation();
  const l = useL();
  const { sa } = useSanskrit();
  const navigate = useNavigate();
  const tz = useTimeZone();
  const plan = folioPlan(lesson);
  const folio = plan.find((f) => f.slug === folioSlug);
  const state = useLessonState()(lesson.id);
  const locked = state === 'locked';
  const progress = useProgress((s) => s.lessons[lesson.id]);
  const open = useProgress((s) => s.open);
  const setFolio = useProgress((s) => s.setFolio);
  const touchDay = useProgress((s) => s.touchDay);
  const recordQuiz = useProgress((s) => s.recordQuiz);
  const ensure = useQuizSession((s) => s.ensure);
  const attempts = progress?.attempts.length ?? 0;
  const stored = useQuizSession((s) => s.sessions[lesson.id]);
  // Until the session exists in the store (created in an effect, never during render), show an empty one.
  const blank = useMemo((): QuizSession => ({ attempt: attempts, answers: {}, correct: {}, recorded: false }), [attempts]);
  const session = stored ?? blank;
  const answer = useQuizSession((s) => s.answer);
  const markRecorded = useQuizSession((s) => s.markRecorded);
  const restart = useQuizSession((s) => s.restart);
  const interactiveTitle = useInteractiveTitle();
  const prevIndex = useRef<number | null>(null);
  const mod = MODULE_BY_ID[lesson.module]!;
  const n = mod.lessons.findIndex((x) => x.id === lesson.id) + 1;

  const index = folio?.index ?? 0;
  const dir = prevIndex.current === null ? 0 : index >= prevIndex.current ? 1 : -1;
  useEffect(() => {
    prevIndex.current = index;
  }, [index]);

  // A page chosen from the Lesson pages list opens below it: fold the list away so the page is in view.
  const toc = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (toc.current) toc.current.open = false;
  }, [index, lesson.id]);

  useEffect(() => {
    ensure(lesson.id, attempts);
  }, [ensure, lesson.id, attempts]);

  // Opening a lesson that is not locked marks it as started; the folio reached is remembered.
  useEffect(() => {
    if (locked || !folio) return;
    open(lesson.id);
    setFolio(lesson.id, folio.index);
    if (folio.index > 0) touchDay(tz);
  }, [locked, folio, lesson.id, open, setFolio, touchDay, tz]);

  const title = folio ? folioTitle(folio) : '';
  useTitle(folio ? `${toPlain(title)} · ${t('app.lesson', { id: lesson.id })}` : undefined);

  if (!folio) return <Navigate to={lessonUrl(lesson.id)} replace />;
  if (locked && folio.index > 0) return <Navigate to={lessonUrl(lesson.id)} replace />;

  function folioTitle(f: Folio): string {
    switch (f.kind) {
      case 'title': case 'hook': return l(lesson.title);
      case 'concept': return f.blocks?.[0]?.type === 'heading' ? l(f.blocks[0].text) : t('lesson.names.concept');
      case 'interactive': return interactiveTitle(f.interactive!);
      case 'quiz': return toPlain(l(lesson.quiz[f.q!]!.prompt), (id) => (TERMS[id] ? sa(TERMS[id].sa) : id));
      default: return t(`lesson.names.${f.kind}`);
    }
  }
  const kicker = (f: Folio) => (f.kind === 'quiz' ? t('quiz.question', { n: f.q! + 1, total: lesson.quiz.length }) : t(`lesson.names.${f.kind}`, { n: 0 }));
  const announceText = t('lesson.folio', { n: index + 1, total: plan.length });
  const h1Props = { id: 'folio-title', 'data-announce': announceText };
  const prev = plan[index - 1];
  const next = plan[index + 1];

  const onCheck = (q: number, a: Answer, correct: boolean) => {
    ensure(lesson.id, attempts);
    answer(lesson.id, q, a, correct);
    const s = useQuizSession.getState().sessions[lesson.id]!;
    if (!s.recorded && Object.keys(s.answers).length === lesson.quiz.length) {
      const score = Object.values(s.correct).filter(Boolean).length;
      recordQuiz(lesson.id, score, lesson.quiz.map((_, i) => encodeAnswer(s.answers[i]!)));
      markRecorded(lesson.id);
      touchDay(tz);
    }
  };
  const retake = () => {
    restart(lesson.id, (useProgress.getState().lessons[lesson.id]?.attempts.length ?? 0));
    navigate(lessonUrl(lesson.id, 'quiz-1'));
  };

  // Banner notes (such as "Illustration only") open every folio of the lesson; the others close its last concept folio.
  const banners = (lesson.safety ?? []).filter((id) => SAFETY_BY_ID[id]?.placement === 'banner');
  let content: ReactNode;
  switch (folio.kind) {
    case 'title':
      content = (
        <>
          <p className="label">{t('app.module', { n: mod.number })} · {t('app.lesson', { id: lesson.id })}</p>
          <h1 className="lesson-title" {...h1Props}>{l(lesson.title)}</h1>
          {lesson.sa && (
            <p className="lesson-sa"><span className="deva" lang="sa">{lesson.sa.deva}</span> · <i className="iast" lang="sa-Latn">{lesson.sa.iast}</i></p>
          )}
          <div className="folio-meta">
            <span><Icon name="clock" className="icon-sm" />{t('app.minutes', { count: lesson.minutes })}</span>
            <span>{t('lesson.ofModule', { n, total: mod.lessons.length })}</span>
          </div>
          <Tags tags={lesson.tags} />
          <div className="objectives" style={{ marginTop: 14 }}>
            <p className="label" style={{ margin: 0 }}>{t('lesson.objectives')}</p>
            <ul>{lesson.objectives.map((o, i) => <li key={i}><Rich text={o} /></li>)}</ul>
          </div>
          {locked ? <LockedGate lesson={lesson} onOpen={() => open(lesson.id)} /> : (
            <Link className="btn btn-primary" to={lessonUrl(lesson.id, next!.slug)}>
              {t('lesson.start')} <Icon name="right" />
            </Link>
          )}
          {!locked && (progress?.lastFolio ?? 0) > 1 && progress?.status !== 'completed' && (
            <Link className="btn btn-quiet" to={lessonUrl(lesson.id, plan[progress!.lastFolio!]?.slug)} style={{ marginLeft: 8 }}>
              {t('lesson.resume')}
            </Link>
          )}
        </>
      );
      break;
    case 'hook':
      content = (
        <>
          <h1 className="folio-h1" {...h1Props}>{l(lesson.title)}</h1>
          <div className="hook">
            <div className="hook-art-wrap"><HookArt id={lesson.hook.art} /></div>
            <p className="hook-text"><Rich text={lesson.hook.text} /></p>
          </div>
        </>
      );
      break;
    case 'concept': {
      const [head, ...rest] = folio.blocks!;
      const blocks = head?.type === 'heading' ? rest : folio.blocks!;
      const safety = folio.lastConcept ? (lesson.safety ?? []).filter((id) => SAFETY_BY_ID[id]?.placement !== 'banner') : [];
      const strings: string[] = [];
      const walk = (v: unknown) => {
        if (typeof v === 'string') strings.push(v);
        else if (Array.isArray(v)) v.forEach(walk);
        else if (v && typeof v === 'object') Object.values(v).forEach(walk);
      };
      walk(blocks.map((b) => ('text' in b ? b.text : 'items' in b ? b.items : b)));
      safety.forEach((id) => SAFETY_BY_ID[id] && strings.push(SAFETY_BY_ID[id]!.text.en));
      const cites = collectCites(strings);
      content = (
        <CiteScope ids={cites}>
          <h1 className="folio-h1 concept-h1" {...h1Props}>{title}</h1>
          <Blocks blocks={blocks} />
          {safety.length > 0 && (
            <section aria-label={t('lesson.safety')}>
              {safety.map((id) => <SafetyNoteView key={id} id={id} />)}
            </section>
          )}
          <RefList ids={cites} />
        </CiteScope>
      );
      break;
    }
    case 'interactive':
      content = (
        <>
          <h1 className="folio-h1" {...h1Props}>{title}</h1>
          <InteractiveView iref={folio.interactive!} />
        </>
      );
      break;
    case 'for-you':
      content = (
        <>
          <h1 className="folio-h1" {...h1Props}>{title}</h1>
          <ForYouBox lesson={lesson} />
        </>
      );
      break;
    case 'try-today':
      content = (
        <>
          <h1 className="folio-h1" {...h1Props}>{title}</h1>
          <TryTodayBox lesson={lesson} />
        </>
      );
      break;
    case 'evidence':
      content = (
        <>
          <h1 className="folio-h1" {...h1Props}>{title}</h1>
          <EvidenceView lesson={lesson} />
        </>
      );
      break;
    case 'takeaways':
      content = (
        <>
          <h1 className="folio-h1" {...h1Props}>{title}</h1>
          <TakeawaysView lesson={lesson} />
        </>
      );
      break;
    case 'quiz': {
      const qi = folio.q!;
      content = (
        <>
          <div className="quiz-top">
            <span className="qdots" aria-hidden="true">
              {lesson.quiz.map((q, i) => <span key={q.id} className={i === qi ? 'now' : session.answers[i] ? 'done' : undefined} />)}
            </span>
          </div>
          <QuizQuestionView
            key={`${lesson.quiz[qi]!.id}#${session.attempt}`}
            q={lesson.quiz[qi]!}
            attempt={session.attempt}
            saved={session.answers[qi]}
            onCheck={(a, c) => onCheck(qi, a, c)}
            headingProps={h1Props}
          />
          {session.answers[qi] && next && (
            <div className="btn-row" style={{ marginTop: 14 }}>
              <Link className="btn btn-primary" to={lessonUrl(lesson.id, next.slug)}>
                {next.kind === 'complete' ? t('quiz.seeResult') : t('quiz.nextQuestion')} <Icon name="right" />
              </Link>
            </div>
          )}
        </>
      );
      break;
    }
    case 'complete':
      content = (
        <>
          <h1 className="folio-h1" {...h1Props}>{t('complete.title')}</h1>
          <CompleteView lesson={lesson} session={session} onRetake={retake} />
        </>
      );
      break;
  }

  const introduced = lesson.introduces.map((id) => TERMS[id]).filter(Boolean);

  return (
    <div className={`page lesson-page${introduced.length > 0 ? ' has-notes' : ''}`}>
      <nav className="crumbs no-print" aria-label={t('lesson.breadcrumb')}>
        <Link to={moduleUrl(lesson.module)}>{t('app.module', { n: mod.number })}: {l(mod.title)}</Link>
        <span aria-hidden="true"> › </span>
        <span>{t('app.lesson', { id: lesson.id })}</span>
      </nav>
      <HindiNote module={lesson.module} />
      <div className="ribbon-wrap">
        <div className="ribbon" aria-hidden="true">
          {plan.map((f) => <span key={f.slug || 'title'} className={f.index < index ? 'done' : f.index === index ? 'now' : undefined} />)}
        </div>
      </div>
      <details ref={toc} className="folio-toc no-print">
        <summary><Icon name="menu" className="icon-md" /> {t('lesson.folios')}</summary>
        <ol>
          {plan.map((f) => (
            <li key={f.slug || 'title'}>
              {f.index === index ? (
                <span aria-current="page"><strong>{kicker(f)}</strong></span>
              ) : locked && f.index > 0 ? (
                <span className="muted">{kicker(f)}</span>
              ) : (
                <Link to={lessonUrl(lesson.id, f.slug || undefined)}>{kicker(f)}</Link>
              )}
            </li>
          ))}
        </ol>
      </details>
      <div className="lesson-layout">
        <m.article
          key={folio.slug}
          className="folio"
          aria-labelledby="folio-title"
          initial={dir === 0 ? false : { opacity: 0, x: dir * 18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <Corners />
          <div className="folio-inner">
            <p className="folio-kicker label">
              <Icon name={KICKER_ICON[folio.kind]} />
              {kicker(folio)}
            </p>
            {banners.map((id) => <SafetyBanner key={id} id={id} />)}
            {content}
          </div>
        </m.article>
        {introduced.length > 0 && (
          <aside className="margin-notes" aria-label={t('lesson.marginTitle')}>
            <h2>{t('lesson.marginTitle')}</h2>
            {introduced.map((term) => (
              <p key={term!.id} className="margin-note">
                <span className="deva" lang="sa">{term!.sa.deva}</span>
                <Link to={termUrl(term!.id)} className="iast" lang="sa-Latn">{term!.sa.iast}</Link>
                <span className="muted">{l(term!.meaning)}</span>
              </p>
            ))}
          </aside>
        )}
      </div>
      <nav className="folio-nav" aria-label={t('lesson.folios')}>
        {prev ? (
          <Link className="btn btn-secondary" to={lessonUrl(lesson.id, prev.slug || undefined)} rel="prev">
            <Icon name="left" /> <span className="nav-word">{t('lesson.previous')}</span>
          </Link>
        ) : <span />}
        <span className="folio-count">{announceText}</span>
        {next && !(locked && index === 0) ? (
          <Link className="btn btn-primary" to={lessonUrl(lesson.id, next.slug)} rel="next">
            <span className="nav-word">{t('lesson.next')}</span> <Icon name="right" />
          </Link>
        ) : !next && LESSON_ORDER.indexOf(lesson.id) >= 0 ? (
          <Link className="btn btn-primary" to={moduleUrl(lesson.module)}>
            <span className="nav-word">{t('complete.backToModule')}</span>
          </Link>
        ) : <span />}
      </nav>
    </div>
  );
}

function LockedGate({ lesson, onOpen }: { lesson: Lesson; onOpen: () => void }) {
  const { t } = useTranslation();
  const prevId = LESSON_ORDER[LESSON_ORDER.indexOf(lesson.id) - 1];
  return (
    <div className="locked-gate" role="note">
      <p><Icon name="lock" className="icon-md" /> <strong>{t('module.lockedTitle')}</strong></p>
      <p>{t('module.lockedText')}</p>
      <div className="btn-row">
        {prevId && <Link className="btn btn-primary" to={lessonUrl(prevId)}>{t('lesson.goPrevious', { id: prevId })}</Link>}
        <button type="button" className="btn btn-secondary" onClick={onOpen}>{t('module.openAnyway')}</button>
      </div>
    </div>
  );
}
