/**
 * 4.3 Prakriti and Vikriti assessment: 36 questions on your nature and 24 on the last 30 days, one area of
 * life per page. Answers are kept as a draft on the device until the part is finished; then the weighted result
 * (engine/scoring.ts) is saved to the profile and personalises the rest of the course. Also a practice tool.
 */
import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PRAKRITI_QUESTIONS, PRAKRITI_VERSION } from '@/content/assessment/prakriti';
import { STEADY_OPTION, VIKRITI_QUESTIONS, VIKRITI_VERSION } from '@/content/assessment/vikriti';
import type { AssessmentQuestion } from '@/content/schema';
import { ASSESSMENT_TEXT, DOMAIN_NAMES, PROFILE_TEXT } from '@/content/visuals/m04';
import { assess, typeName, type Domain } from '@/engine/scoring';
import { hashString, shuffle } from '@/engine/random';
import { useL } from '@/app/hooks';
import { announce } from '@/app/notify';
import { useDraft, type DraftSet } from '@/store/draft';
import { useProfile } from '@/store/profile';
import { Icon } from '@/ui/Icon';
import { fill } from './profile';
import { ResultSummary, ResultTriangle, takenOn, useDoshaNames, VikritiNote } from './ResultView';

const SETS: Record<DraftSet, { questions: AssessmentQuestion[]; version: number }> = {
  prakriti: { questions: PRAKRITI_QUESTIONS, version: PRAKRITI_VERSION },
  vikriti: { questions: VIKRITI_QUESTIONS, version: VIKRITI_VERSION },
};

/** The questions of a set, one page per domain, in the order the domains first appear. */
export function pagesOf(questions: AssessmentQuestion[]): { domain: Domain; questions: AssessmentQuestion[] }[] {
  const pages: { domain: Domain; questions: AssessmentQuestion[] }[] = [];
  for (const q of questions) {
    const page = pages.find((p) => p.domain === q.domain);
    if (page) page.questions.push(q);
    else pages.push({ domain: q.domain, questions: [q] });
  }
  return pages;
}

/** A stable, per-question order, so that the first option is not always the Vata one. "None of these" stays last. */
function optionOrder(q: AssessmentQuestion) {
  const scored = q.options.filter((o) => o.id !== STEADY_OPTION);
  const steady = q.options.filter((o) => o.id === STEADY_OPTION);
  return [...shuffle(scored, hashString(q.id)), ...steady];
}

type View = { kind: 'choose' } | { kind: 'answer'; set: DraftSet; page: number } | { kind: 'result'; set: DraftSet };

export default function Assessment() {
  const { t } = useTranslation();
  const l = useL();
  const names = useDoshaNames();
  const results = useProfile((s) => s.results);
  const saveResult = useProfile((s) => s.saveResult);
  const drafts = useDraft();
  const [view, setView] = useState<View>({ kind: 'choose' });
  const heading = useRef<HTMLHeadingElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const orders = useMemo(
    () => Object.fromEntries([...PRAKRITI_QUESTIONS, ...VIKRITI_QUESTIONS].map((q) => [q.id, optionOrder(q)])),
    [],
  );

  const go = (next: View) => {
    setView(next);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      top.current?.scrollIntoView({ block: 'start' });
    });
  };

  const finish = (set: DraftSet) => {
    const { questions, version } = SETS[set];
    const result = assess(set, questions, drafts[set], { version });
    saveResult(result);
    drafts.clear(set);
    announce(l(ASSESSMENT_TEXT.saved));
    go({ kind: 'result', set });
  };

  // ── Choose a part ──
  if (view.kind === 'choose') {
    return (
      <div className="assess" ref={top}>
        <h3 ref={heading} tabIndex={-1} className="label">{l(ASSESSMENT_TEXT.choose)}</h3>
        <div className="assess-parts">
          {(['prakriti', 'vikriti'] as DraftSet[]).map((set) => {
            const total = SETS[set].questions.length;
            const answered = SETS[set].questions.filter((q) => drafts[set][q.id]).length;
            const saved = results[set];
            const pages = pagesOf(SETS[set].questions);
            const firstOpen = Math.max(0, pages.findIndex((p) => p.questions.some((q) => !drafts[set][q.id])));
            return (
              <section key={set} className="card-flat assess-part" aria-labelledby={`part-${set}`}>
                <h4 id={`part-${set}`}>{l(set === 'prakriti' ? ASSESSMENT_TEXT.prakriti : ASSESSMENT_TEXT.vikriti)}</h4>
                <p className="muted">{l(set === 'prakriti' ? ASSESSMENT_TEXT.prakritiAbout : ASSESSMENT_TEXT.vikritiAbout)}</p>
                {saved && (
                  <p className="small">
                    <Icon name="check" className="icon-sm" /> {saved.set === 'vikriti' && saved.steady ? l(PROFILE_TEXT.steadyNow) : typeName(saved.type, saved.order, names)} · {takenOn(saved)}
                  </p>
                )}
                {answered > 0 && <p className="small">{fill(l(ASSESSMENT_TEXT.answered), { n: answered, total })}</p>}
                <div className="btn-row">
                  {answered > 0 ? (
                    <button type="button" className="btn btn-primary" onClick={() => go({ kind: 'answer', set, page: firstOpen })}>{l(ASSESSMENT_TEXT.resume)}</button>
                  ) : (
                    <button type="button" className={saved ? 'btn btn-secondary' : 'btn btn-primary'} onClick={() => go({ kind: 'answer', set, page: 0 })}>
                      {l(saved ? ASSESSMENT_TEXT.retake : ASSESSMENT_TEXT.begin)}
                    </button>
                  )}
                  {saved && (
                    <button type="button" className="btn btn-quiet" onClick={() => go({ kind: 'result', set })}>{l(set === 'prakriti' ? ASSESSMENT_TEXT.prakritiResult : ASSESSMENT_TEXT.vikritiResult)}</button>
                  )}
                </div>
              </section>
            );
          })}
        </div>
        <p className="hint">{l(ASSESSMENT_TEXT.orderTip)} {l(ASSESSMENT_TEXT.draftKept)}</p>
        <details className="assess-tips">
          <summary>{l(ASSESSMENT_TEXT.tipsTitle)}</summary>
          <ul>{ASSESSMENT_TEXT.tips.map((tip, i) => <li key={i}>{l(tip)}</li>)}</ul>
        </details>
      </div>
    );
  }

  // ── A result ──
  if (view.kind === 'result') {
    const r = results[view.set];
    const other: DraftSet = view.set === 'prakriti' ? 'vikriti' : 'prakriti';
    return (
      <div className="assess" ref={top} aria-live="polite">
        <h3 ref={heading} tabIndex={-1} className="label">{l(view.set === 'prakriti' ? ASSESSMENT_TEXT.prakritiResult : ASSESSMENT_TEXT.vikritiResult)}</h3>
        {r && <ResultSummary result={r} heading={l(view.set === 'prakriti' ? ASSESSMENT_TEXT.prakriti : ASSESSMENT_TEXT.vikriti)} />}
        <ResultTriangle results={results} title={l(ASSESSMENT_TEXT.chart)} />
        <VikritiNote results={results} />
        <p className="saved-note"><Icon name="check" className="icon-sm" /> {l(ASSESSMENT_TEXT.saved)}</p>
        <p className="hint">{l(ASSESSMENT_TEXT.caution)}</p>
        <p className="hint">{l(ASSESSMENT_TEXT.nextLesson)}</p>
        <div className="btn-row">
          {!results[other] && (
            <button type="button" className="btn btn-primary" onClick={() => go({ kind: 'answer', set: other, page: 0 })}>{l(ASSESSMENT_TEXT.doAnother)}</button>
          )}
          <button type="button" className="btn btn-quiet" onClick={() => go({ kind: 'choose' })}><Icon name="left" /> {l(ASSESSMENT_TEXT.backToChoice)}</button>
        </div>
      </div>
    );
  }

  // ── Answering ──
  const { set } = view;
  const answers = drafts[set];
  const pages = pagesOf(SETS[set].questions);
  const page = pages[view.page]!;
  const last = view.page === pages.length - 1;
  const total = SETS[set].questions.length;
  const answered = SETS[set].questions.filter((q) => answers[q.id]).length;
  const pageDone = page.questions.every((q) => answers[q.id]);
  return (
    <div className="assess" ref={top}>
      <p className="label">{l(set === 'prakriti' ? ASSESSMENT_TEXT.prakriti : ASSESSMENT_TEXT.vikriti)}</p>
      <h3 ref={heading} tabIndex={-1} className="assess-page-title">
        {fill(l(ASSESSMENT_TEXT.page), { domain: l(DOMAIN_NAMES[page.domain]), n: view.page + 1, total: pages.length })}
      </h3>
      <div className="assess-progress">
        <progress max={total} value={answered} aria-label={fill(l(ASSESSMENT_TEXT.answered), { n: answered, total })} />
        <span className="small muted">{fill(l(ASSESSMENT_TEXT.answered), { n: answered, total })}</span>
      </div>
      {page.questions.map((q) => (
        <fieldset key={q.id} className="quick-q assess-q">
          <legend className="quiz-q">{l(q.prompt)}</legend>
          <div className="choices">
            {orders[q.id]!.map((o) => (
              <label key={o.id} className="choice">
                <input type="radio" name={q.id} value={o.id} checked={answers[q.id] === o.id} onChange={() => drafts.answer(set, q.id, o.id)} />
                <span>{l(o.text)}</span>
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      {!pageDone && <p className="hint">{l(ASSESSMENT_TEXT.unanswered)}</p>}
      <div className="btn-row" style={{ marginTop: 14 }}>
        <button type="button" className="btn btn-quiet" onClick={() => go(view.page > 0 ? { kind: 'answer', set, page: view.page - 1 } : { kind: 'choose' })}>
          <Icon name="left" /> {t('app.back')}
        </button>
        {last ? (
          <button type="button" className="btn btn-primary" disabled={!pageDone || answered < total} onClick={() => finish(set)}>{l(ASSESSMENT_TEXT.finish)}</button>
        ) : (
          <button type="button" className="btn btn-primary" disabled={!pageDone} onClick={() => go({ kind: 'answer', set, page: view.page + 1 })}>
            {t('app.next')} <Icon name="right" />
          </button>
        )}
      </div>
      {answered > 0 && (
        <button type="button" className="btn btn-quiet assess-restart" onClick={() => { drafts.clear(set); go({ kind: 'answer', set, page: 0 }); }}>
          <Icon name="undo" className="icon-sm" /> {l(ASSESSMENT_TEXT.startOver)}
        </button>
      )}
    </div>
  );
}
