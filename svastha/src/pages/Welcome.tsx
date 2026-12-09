/**
 * Onboarding: goals → diet → place → seasons → wake and sleep → quick dosha quiz. Every step can be skipped,
 * and everything can be changed later on the Me page. Answers stay on the device.
 */
import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { DietPref } from '@/content/schema';
import { DIET_PREFS, GOALS, type Goal } from '@/content/vocab';
import { useTitle } from '@/app/hooks';
import { lessonUrl } from '@/app/urls';
import { useProfile } from '@/store/profile';
import { Emblem, Icon } from '@/ui/Icon';
import { SafetyNoteView } from '@/ui/SafetyNote';
import { PlacePicker, SeasonPicker, TimesPicker } from '@/ui/PlaceSettings';
import { withHindi } from '@/i18n/hindi';

const QuickDoshaQuiz = lazy(() => withHindi('m1', import('@/interactives/m01/QuickDoshaQuiz')));

const STEPS = ['intro', 'goals', 'diet', 'place', 'seasons', 'times', 'quiz', 'done'] as const;
type Step = (typeof STEPS)[number];
const COUNTED = STEPS.length - 2; // goals … quiz
type HeadingKey =
  | 'welcome.title' | 'welcome.goalTitle' | 'welcome.dietTitle' | 'welcome.placeTitle'
  | 'welcome.seasonsTitle' | 'welcome.timesTitle' | 'welcome.quizTitle' | 'welcome.doneTitle';

export default function Welcome() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const profile = useProfile();
  const [step, setStep] = useState<Step>('intro');
  const [goals, setGoals] = useState<Goal[]>(profile.goals);
  const [diet, setDiet] = useState<DietPref | null>(profile.diet);
  const [quizOpen, setQuizOpen] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const i = STEPS.indexOf(step);
  useTitle(t('welcome.title'));

  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo({ top: 0 });
    heading.current?.focus();
  }, [step]);

  useEffect(() => {
    if (step === 'done' && !useProfile.getState().onboarded) useProfile.getState().update({ onboarded: true });
  }, [step]);

  const go = (s: Step) => {
    moved.current = true;
    setStep(s);
  };
  const next = (commit = true) => {
    if (commit && step === 'goals') profile.update({ goals });
    if (commit && step === 'diet') profile.update({ diet });
    go(STEPS[i + 1]!);
  };
  const skipAll = () => {
    profile.update({ onboarded: true });
    navigate(lessonUrl('1.1'));
  };

  const h1 = (key: HeadingKey) => (
    <h1 ref={heading} tabIndex={-1}>{t(key)}</h1>
  );

  let body: ReactNode;
  switch (step) {
    case 'intro':
      body = (
        <>
          <div className="welcome-emblem"><Emblem /></div>
          {h1('welcome.title')}
          <p className="lede">{t('welcome.lede')}</p>
          <SafetyNoteView id="educational" />
          <p className="muted">{t('welcome.privacy')} <Link to="/disclaimer">{t('pages.disclaimer')}</Link> · <Link to="/about">{t('pages.about')}</Link></p>
          <div className="btn-row">
            <button type="button" className="btn btn-primary" onClick={() => go('goals')}>{t('welcome.begin')} <Icon name="right" /></button>
            <button type="button" className="btn btn-quiet" onClick={skipAll}>{t('welcome.skipAll')}</button>
          </div>
        </>
      );
      break;
    case 'goals':
      body = (
        <>
          {h1('welcome.goalTitle')}
          <fieldset className="plain-fieldset">
            <legend className="hint">{t('welcome.goalHint')}</legend>
            <div className="choices">
              {GOALS.map((g) => (
                <label key={g} className="choice">
                  <input type="checkbox" checked={goals.includes(g)} onChange={(e) => setGoals(e.target.checked ? [...goals, g] : goals.filter((x) => x !== g))} />
                  <span>{t(`welcome.goals.${g}`)}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </>
      );
      break;
    case 'diet':
      body = (
        <>
          {h1('welcome.dietTitle')}
          <fieldset className="plain-fieldset">
            <legend className="hint">{t('welcome.dietHint')}</legend>
            <div className="choices">
              {DIET_PREFS.map((d) => (
                <label key={d} className="choice">
                  <input type="radio" name="diet" checked={diet === d} onChange={() => setDiet(d)} />
                  <span>{t(`welcome.diets.${d}`)}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </>
      );
      break;
    case 'place':
      body = (
        <>
          {h1('welcome.placeTitle')}
          <p className="hint">{t('welcome.placeHint')}</p>
          <PlacePicker suggestSeasons />
        </>
      );
      break;
    case 'seasons':
      body = (
        <>
          {h1('welcome.seasonsTitle')}
          <SeasonPicker legend={t('welcome.seasonsTitle')} hideLegend />
        </>
      );
      break;
    case 'times':
      body = (
        <>
          {h1('welcome.timesTitle')}
          <p className="hint">{t('welcome.timesHint')}</p>
          <TimesPicker />
        </>
      );
      break;
    case 'quiz':
      body = (
        <>
          {h1('welcome.quizTitle')}
          <p className="hint">{t('welcome.quizHint')}</p>
          {quizOpen || profile.results.quick ? (
            <Suspense fallback={<p className="muted" role="status">{t('app.loading')}</p>}>
              <QuickDoshaQuiz />
            </Suspense>
          ) : (
            <button type="button" className="btn btn-secondary" onClick={() => setQuizOpen(true)}>{t('welcome.quizStart')}</button>
          )}
        </>
      );
      break;
    case 'done':
      body = (
        <>
          <div className="welcome-emblem"><Emblem /></div>
          {h1('welcome.doneTitle')}
          <p className="lede">{t('welcome.doneLede')}</p>
          <div className="btn-row">
            <Link className="btn btn-primary" to={lessonUrl('1.1')}>{t('today.startCta')} <Icon name="right" /></Link>
            <Link className="btn btn-secondary" to="/">{t('welcome.goToday')}</Link>
          </div>
        </>
      );
      break;
  }

  const counted = i >= 1 && i <= COUNTED;
  return (
    <div className="page page-narrow welcome">
      {counted && (
        <div className="welcome-progress">
          <p className="label">{t('welcome.step', { n: i, total: COUNTED })}</p>
          <span className="qdots" aria-hidden="true">
            {STEPS.slice(1, COUNTED + 1).map((s, k) => <span key={s} className={k + 1 === i ? 'now' : k + 1 < i ? 'done' : undefined} />)}
          </span>
        </div>
      )}
      <div className="card welcome-card">{body}</div>
      {counted && (
        <div className="btn-row welcome-nav">
          <button type="button" className="btn btn-quiet" onClick={() => go(STEPS[i - 1]!)}>
            <Icon name="left" /> {t('app.back')}
          </button>
          <span className="spacer" />
          {(step === 'goals' || step === 'diet') && (
            <button type="button" className="btn btn-quiet" onClick={() => next(false)}>{t('welcome.skip')}</button>
          )}
          <button type="button" className="btn btn-primary" onClick={() => next(true)}>
            {step === 'quiz' ? t('welcome.finish') : t('app.next')} <Icon name="right" />
          </button>
        </div>
      )}
    </div>
  );
}
