/**
 * 19.4 Final Exam: 40 questions drawn from the exam questions of every lesson, each level in proportion to its
 * lessons, with questions the learner did not have last time first. One question at a time and no feedback until the
 * end; the answers are kept in this tab (sessionStorage), so a reload does not lose them. 28 of 40 (70%) passes. The
 * result shows the score by level and every question with all its explanations. Each attempt is saved in progress;
 * a pass unlocks the certificate and the Svastha badge.
 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import type { QuizQuestion } from '@/content/schema';
import { BUILT_MODULES, levelOf, LEVELS, loadModule } from '@/content/course';
import { EXAM_TEXT } from '@/content/visuals/m19';
import { drawExam, examResult, examSplit, passMark } from '@/engine/exam';
import { loadLibrary } from '@/app/library';
import { useL, useNow } from '@/app/hooks';
import { lessonUrl } from '@/app/urls';
import { decodeAnswer, encodeAnswer, isCorrect, type Answer } from '@/lesson/quiz-logic';
import { QuizQuestionView } from '@/lesson/Quiz';
import { useProgress, type ExamAttempt } from '@/store/progress';
import { Icon } from '@/ui/Icon';
import { fill } from '../m08/shared';
import { localeTag } from '@/i18n/hindi';

type BankItem = { id: string; level: number; lesson: string; q: QuizQuestion };
/** An exam under way: the questions drawn, the answers so far (encoded), the question on screen and the seed. */
type Draft = { ids: string[]; answers: Record<string, string>; index: number; seed: number };
type Result = { items: BankItem[]; answers: (Answer | null)[]; seed: number; correct: number };

const DRAFT_KEY = 'svastha:exam';
const NO_ATTEMPTS: ExamAttempt[] = [];

function readDraft(): Draft | null {
  try {
    const d = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? 'null') as Draft | null;
    return d && Array.isArray(d.ids) && d.ids.length && typeof d.index === 'number' && d.answers ? d : null;
  } catch {
    return null;
  }
}
function writeDraft(d: Draft | null) {
  try {
    if (d) sessionStorage.setItem(DRAFT_KEY, JSON.stringify(d));
    else sessionStorage.removeItem(DRAFT_KEY);
  } catch {
    // Without session storage the exam still works; it just does not survive a reload.
  }
}

/** Places per level: 8, 6, 7, 4, 6, 7 and 2 for the course's 17, 12, 15, 8, 13, 14 and 4 lessons. */
export const EXAM_SPLIT = examSplit(LEVELS.map((lv) => lv.modules.reduce((n, m) => n + m.lessons.length, 0)));
const MODULE_IDS = [...BUILT_MODULES].sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));

/** Every exam question in the course, in course order, once every module (and the glossary) has loaded. */
function useBank(enabled: boolean, tries: number) {
  const [bank, setBank] = useState<BankItem[] | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!enabled || bank) return;
    let live = true;
    setFailed(false);
    Promise.all([Promise.all(MODULE_IDS.map(loadModule)), loadLibrary()]).then(
      ([mods]) => {
        if (!live) return;
        setBank(
          mods.flatMap((m) => {
            const level = levelOf(m.id)?.id ?? 0;
            return m.lessons.flatMap((lesson) => lesson.quiz.filter((q) => q.examEligible).map((q) => ({ id: `${lesson.id}:${q.id}`, level, lesson: lesson.id, q })));
          }),
        );
      },
      () => live && setFailed(true),
    );
    return () => {
      live = false;
    };
  }, [enabled, bank, tries]);
  return { bank, failed };
}

const levelName = (l: ReturnType<typeof useL>, n: number) => fill(l(EXAM_TEXT.level), { n, name: l(LEVELS[n - 1]?.title) });

export default function FinalExam() {
  const l = useL();
  const { tz } = useNow();
  const when = (at: string) => new Intl.DateTimeFormat(localeTag(), { day: 'numeric', month: 'long', year: 'numeric', timeZone: tz }).format(new Date(at));
  const attempts = useProgress((s) => s.exam?.attempts ?? NO_ATTEMPTS);
  const recordExam = useProgress((s) => s.recordExam);
  const [draft, setDraft] = useState<Draft | null>(readDraft);
  const [mode, setMode] = useState<'idle' | 'drawing' | 'exam'>('idle');
  const [result, setResult] = useState<Result | null>(null);
  const [tries, setTries] = useState(0);
  const { bank, failed } = useBank(mode !== 'idle', tries);
  const byId = useMemo(() => new Map((bank ?? []).map((b) => [b.id, b])), [bank]);
  const top = useRef<HTMLDivElement>(null);

  const save = (d: Draft | null) => {
    setDraft(d);
    writeDraft(d);
  };

  // Draw once the bank is in.
  useEffect(() => {
    if (mode !== 'drawing' || !bank) return;
    const seed = Math.floor(Math.random() * 2 ** 31);
    const previous = attempts[attempts.length - 1]?.questionIds ?? [];
    save({ ids: drawExam(bank, EXAM_SPLIT, seed, previous), answers: {}, index: 0, seed });
    setMode('exam');
    // `attempts` is read once, when the draw happens.
  }, [mode, bank]);

  // Each new question takes the focus, so keyboard and screen-reader users start at its top.
  useEffect(() => {
    if (mode === 'exam' && bank) top.current?.focus();
  }, [mode, bank, draft?.index]);

  const start = () => {
    setResult(null);
    save(null);
    setMode('drawing');
  };

  const finish = (d: Draft, items: BankItem[]) => {
    const answers = items.map((it) => (d.answers[it.id] !== undefined ? decodeAnswer(it.q, d.answers[it.id]!) : null));
    const correct = items.filter((it, k) => answers[k] && isCorrect(it.q, answers[k]!)).length;
    const r = examResult(correct, items.length);
    recordExam({ at: new Date().toISOString(), questionIds: items.map((it) => it.id), answers: items.map((it) => d.answers[it.id] ?? ''), score: correct, passed: r.passed });
    save(null);
    setResult({ items, answers, seed: d.seed, correct });
    setMode('idle');
  };

  if (mode !== 'idle') {
    if (failed) {
      return (
        <div className="note-box" role="alert">
          <p>{l(EXAM_TEXT.loadFailed)}</p>
          <button type="button" className="btn btn-secondary" onClick={() => setTries(tries + 1)}>{l(EXAM_TEXT.retry)}</button>
        </div>
      );
    }
    if (!bank || !draft) return <p className="muted" role="status">{l(EXAM_TEXT.loading)}</p>;
    const items = draft.ids.flatMap((id) => (byId.has(id) ? [byId.get(id)!] : []));
    // A paper started before the course's questions changed may name none that are left: start again.
    if (!items.length) {
      return (
        <div className="note-box" role="alert">
          <p>{l(EXAM_TEXT.stale)}</p>
          <button type="button" className="btn btn-primary" onClick={start}>{l(EXAM_TEXT.start)}</button>
        </div>
      );
    }
    const k = Math.min(draft.index, items.length - 1);
    const item = items[k]!;
    const last = k === items.length - 1;
    const saved = draft.answers[item.id];
    const onAnswer = (a: Answer) => {
      const next = { ...draft, answers: { ...draft.answers, [item.id]: encodeAnswer(a) } };
      if (last) finish(next, items);
      else save({ ...next, index: k + 1 });
    };
    return (
      <div className="exam-ix">
        <div className="exam-top" ref={top} tabIndex={-1}>
          <p className="label">
            {fill(l(EXAM_TEXT.question), { i: k + 1, n: items.length })} · {levelName(l, item.level)}
          </p>
          <div className="exam-bar" aria-hidden="true"><span style={{ width: `${((k + 1) / items.length) * 100}%` }} /></div>
        </div>
        <div className="quiz exam-q">
          <QuizQuestionView
            key={item.id}
            q={item.q}
            attempt={draft.seed}
            initial={saved !== undefined ? (decodeAnswer(item.q, saved) ?? undefined) : undefined}
            onCheck={onAnswer}
            as="h2"
            submitLabel={l(last ? EXAM_TEXT.finish : EXAM_TEXT.next)}
          />
        </div>
        <div className="btn-row exam-nav">
          {k > 0 && (
            <button type="button" className="btn btn-quiet" onClick={() => save({ ...draft, index: k - 1 })}>
              <Icon name="left" /> {l(EXAM_TEXT.back)}
            </button>
          )}
        </div>
        <p className="hint">{l(EXAM_TEXT.saved)}</p>
      </div>
    );
  }

  return (
    <div className="exam-ix">
      {result ? (
        <ExamResultView result={result} onRetake={start} />
      ) : (
        <>
          <p className="hint">{l(EXAM_TEXT.intro)}</p>
          {draft ? (
            <div className="note-box exam-resume">
              <p>{fill(l(EXAM_TEXT.resumeHint), { done: Object.keys(draft.answers).length, n: draft.ids.length })}</p>
              <div className="btn-row">
                <button type="button" className="btn btn-primary" onClick={() => setMode('exam')}>{l(EXAM_TEXT.resume)}</button>
                <button type="button" className="btn btn-quiet" onClick={start}>{l(EXAM_TEXT.discard)}</button>
              </div>
            </div>
          ) : (
            <button type="button" className="btn btn-primary" onClick={start}>{l(EXAM_TEXT.start)}</button>
          )}
        </>
      )}
      {attempts.length > 0 && (
        <>
          <h2 className="label exam-attempts-title">{l(EXAM_TEXT.attempts)}</h2>
          <ul className="exam-attempts">
            {[...attempts].reverse().map((a) => (
              <li key={a.at}>
                {fill(l(EXAM_TEXT.attempt), { date: when(a.at), correct: a.score, total: a.questionIds.length })}
                {' · '}
                <span className={a.passed ? 'exam-pass' : 'exam-fail'}>{l(a.passed ? EXAM_TEXT.pass : EXAM_TEXT.fail)}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

function ExamResultView({ result, onRetake }: { result: Result; onRetake: () => void }) {
  const l = useL();
  const head = useRef<HTMLParagraphElement>(null);
  const { items, answers, correct } = result;
  const r = examResult(correct, items.length);
  useEffect(() => head.current?.focus(), []);
  const levels = LEVELS.map((lv) => {
    const mine = items.flatMap((it, k) => (it.level === lv.id ? [k] : []));
    return { id: lv.id, total: mine.length, correct: mine.filter((k) => answers[k] && isCorrect(items[k]!.q, answers[k]!)).length };
  }).filter((x) => x.total > 0);

  return (
    <div className="exam-result">
      <p ref={head} tabIndex={-1} className={`exam-verdict ${r.passed ? 'good' : 'bad'}`}>
        <Icon name={r.passed ? 'check' : 'cross'} className="icon-md" />{' '}
        {r.passed
          ? fill(l(EXAM_TEXT.passed), { correct, total: r.total, percent: r.percent })
          : fill(l(EXAM_TEXT.failed), { correct, total: r.total, percent: r.percent, need: passMark(r.total) })}
      </p>
      <p>{l(r.passed ? EXAM_TEXT.passedMore : EXAM_TEXT.failedMore)}</p>
      <div className="btn-row">
        {r.passed && (
          <Link className="btn btn-primary" to={lessonUrl('19.4', 'interactive-2')}>
            <Icon name="ribbon" /> {l(EXAM_TEXT.certificate)}
          </Link>
        )}
        <button type="button" className="btn btn-secondary" onClick={onRetake}>{l(EXAM_TEXT.retake)}</button>
      </div>
      <h2 className="label">{l(EXAM_TEXT.byLevel)}</h2>
      <ul className="exam-levels">
        {levels.map((x) => (
          <li key={x.id}>
            <span>{levelName(l, x.id)}</span>
            <span className="exam-level-score">{fill(l(EXAM_TEXT.levelScore), { correct: x.correct, total: x.total })}</span>
            <span className="exam-bar" aria-hidden="true"><span style={{ width: `${(x.correct / x.total) * 100}%` }} /></span>
          </li>
        ))}
      </ul>
      <details className="exam-review">
        <summary>{l(EXAM_TEXT.review)}</summary>
        <ol className="exam-review-list">
          {items.map((it, k) => {
            const a = answers[k];
            const ok = !!a && isCorrect(it.q, a);
            return (
              <li key={it.id} className={ok ? 'is-right' : 'is-wrong'}>
                <p className="label">
                  {fill(l(EXAM_TEXT.question), { i: k + 1, n: items.length })} · {l(ok ? EXAM_TEXT.right : EXAM_TEXT.wrong)} ·{' '}
                  <Link to={lessonUrl(it.lesson)}>{it.lesson}</Link>
                </p>
                {a ? (
                  <QuizQuestionView q={it.q} attempt={result.seed} saved={a} onCheck={() => undefined} as="h3" />
                ) : null}
              </li>
            );
          })}
        </ol>
      </details>
    </div>
  );
}
