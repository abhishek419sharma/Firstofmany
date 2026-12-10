/**
 * 1.4 Quick Dosha Quiz: ten questions about lifelong tendencies, one at a time. The provisional result is saved
 * to the profile (profile.results.quick) and shapes every "For you" box until the full assessment in Module 4.
 */
import { useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { QUICK_QUIZ, QUICK_QUIZ_VERSION } from '@/content/assessment/quick';
import type { ConstitutionType } from '@/content/schema';
import { assess, typeName, type AssessmentResult } from '@/engine/scoring';
import { formatDate } from '@/engine/dates';
import { hashString, shuffle } from '@/engine/random';
import { useL } from '@/app/hooks';
import { announce } from '@/app/notify';
import { useProfile } from '@/store/profile';
import { DoshaBars, doshaClass } from '@/ui/kit';
import { Icon } from '@/ui/Icon';
import { localeTag } from '@/i18n/hindi';

export function QuickResult({ result, onRetake }: { result: AssessmentResult; onRetake?: () => void }) {
  const { t } = useTranslation();
  const names = { vata: t('dosha.vata'), pitta: t('dosha.pitta'), kapha: t('dosha.kapha'), three: t('type.three') };
  return (
    <div className={`quick-result ${doshaClass(result.order[0])}`}>
      <p className="label">{t('quickQuiz.result')}</p>
      <h2 className="quick-type">{typeName(result.type, result.order, names)}</h2>
      <DoshaBars percent={result.percent} />
      <p style={{ marginTop: 12 }}>{t(`quickQuiz.types.${result.type as ConstitutionType}`)}</p>
      {result.closeCall && <p className="muted">{t('quickQuiz.closeCall')}</p>}
      <p className="muted">
        {t('quickQuiz.resultNote')} {t('quickQuiz.notDiagnosis')} {t('me.takenOn', { date: formatDate(result.takenAt.slice(0, 10), localeTag(), { day: 'numeric', month: 'long', year: 'numeric' }) })}
      </p>
      {onRetake && (
        <button type="button" className="btn btn-secondary" onClick={onRetake}>
          {t('quickQuiz.retake')}
        </button>
      )}
    </div>
  );
}

export default function QuickDoshaQuiz() {
  const { t } = useTranslation();
  const l = useL();
  const saved = useProfile((s) => s.results.quick);
  const saveResult = useProfile((s) => s.saveResult);
  const [mode, setMode] = useState<'quiz' | 'result'>(saved ? 'result' : 'quiz');
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  // A stable, per-question order, so that the first option is not always the Vata one.
  const orders = useMemo(() => Object.fromEntries(QUICK_QUIZ.map((q) => [q.id, shuffle(q.options, hashString(q.id))])), []);

  if (mode === 'result' && saved) {
    return (
      <div className="quick-quiz" aria-live="polite">
        <QuickResult
          result={saved}
          onRetake={() => {
            setAnswers({});
            setStep(0);
            setMode('quiz');
          }}
        />
        <p className="saved-note"><Icon name="check" className="icon-sm" /> {t('quickQuiz.saved')}</p>
      </div>
    );
  }

  const q = QUICK_QUIZ[step]!;
  const chosen = answers[q.id];
  const last = step === QUICK_QUIZ.length - 1;

  const go = (next: number) => {
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus());
  };
  const finish = () => {
    const result = assess('quick', QUICK_QUIZ, answers, { version: QUICK_QUIZ_VERSION });
    saveResult(result);
    setMode('result');
    announce(t('quickQuiz.saved'));
  };

  return (
    <div className="quick-quiz">
      {step === 0 && <p className="muted">{t('quickQuiz.intro')}</p>}
      <div className="quiz-top">
        <span className="folio-count">{t('quickQuiz.progress', { n: step + 1, total: QUICK_QUIZ.length })}</span>
        <span className="qdots" aria-hidden="true">
          {QUICK_QUIZ.map((x, i) => <span key={x.id} className={i === step ? 'now' : answers[x.id] ? 'done' : undefined} />)}
        </span>
      </div>
      <fieldset className="quick-q">
        <legend>
          <h2 ref={heading} tabIndex={-1} className="quiz-q">{l(q.prompt)}</h2>
        </legend>
        <div className="choices">
          {orders[q.id]!.map((o) => (
            <label key={o.id} className="choice">
              <input type="radio" name={q.id} value={o.id} checked={chosen === o.id} onChange={() => setAnswers({ ...answers, [q.id]: o.id })} />
              <span>{l(o.text)}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="btn-row" style={{ marginTop: 14 }}>
        {step > 0 && (
          <button type="button" className="btn btn-quiet" onClick={() => go(step - 1)}>
            <Icon name="left" /> {t('app.back')}
          </button>
        )}
        {!last && (
          <button type="button" className="btn btn-primary" disabled={!chosen} onClick={() => go(step + 1)}>
            {t('app.next')} <Icon name="right" />
          </button>
        )}
        {last && (
          <button type="button" className="btn btn-primary" disabled={!chosen} onClick={finish}>
            {t('quiz.seeResult')}
          </button>
        )}
      </div>
    </div>
  );
}
