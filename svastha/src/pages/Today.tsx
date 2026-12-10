/**
 * Today ("My Ayurveda"): the dosha clock, the season, where to continue, today's habits, flashcards and streak.
 * A first visit goes to onboarding instead.
 */
import { Link, Navigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { BUILT_LESSONS, LESSON_ORDER, LESSON_OUTLINE, MODULE_BY_ID } from '@/content/course';
import { CLOCK_NOTES } from '@/content/time/clock';
import { TEMPERATE_SEASONS } from '@/content/time/seasons';
import { formatCitation } from '@/content/texts';
import { liveStreak } from '@/engine/badges';
import { formatClock, formatDate } from '@/engine/dates';
import { typeName } from '@/engine/scoring';
import { cycleIn } from '@/engine/seasons';
import { nextLesson } from '@/engine/unlock';
import { useFocus, useL, useNow, useSanskrit, useSeason, useTitle } from '@/app/hooks';
import { useCardQueue } from '@/app/useCardPool';
import { lessonUrl } from '@/app/urls';
import { useHabits } from '@/store/habits';
import { useProfile } from '@/store/profile';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';
import { ClockDial, useClock } from '@/ui/DoshaClock';
import { SEASON_INFO, usePlaceLabel } from '@/ui/PlaceSettings';
import { Icon } from '@/ui/Icon';
import { DoshaBars, Segmented, Tags, doshaClass } from '@/ui/kit';
import { localeTag, withStop } from '@/i18n/hindi';

export default function Today() {
  const onboarded = useProfile((s) => s.onboarded);
  if (!onboarded) return <Navigate to="/welcome" replace />;
  return <TodayView />;
}

function greetingKey(minute: number) {
  if (minute >= 240 && minute < 720) return 'today.morning';
  if (minute >= 720 && minute < 1020) return 'today.afternoon';
  if (minute >= 1020 && minute < 1320) return 'today.evening';
  return 'today.night';
}

function TodayView() {
  const { t } = useTranslation();
  const { today, minute } = useNow();
  const name = useProfile((s) => s.name);
  useTitle(t('today.title'));
  const greeting = t(greetingKey(minute) as 'today.morning');
  return (
    <div className="page">
      <header className="page-head">
        <p className="label">{formatDate(today, localeTag(), { weekday: 'long', day: 'numeric', month: 'long' })}</p>
        <h1>{name ? `${greeting}, ${name}` : greeting}</h1>
      </header>
      <div className="dash">
        <NowCard />
        <SeasonCard today={today} />
        <ContinueCard />
        <ConstitutionCard />
        <PracticeCard today={today} />
        <CardsCard today={today} />
      </div>
      <p className="muted today-foot">
        <Icon name="alert" className="icon-sm" /> {t('today.foot')} <Link to="/disclaimer">{t('today.readDisclaimer')}</Link>
      </p>
    </div>
  );
}

function NowCard() {
  const { t } = useTranslation();
  const l = useL();
  const mode = useSettings((s) => s.clockMode);
  const setSettings = useSettings((s) => s.set);
  const location = useProfile((s) => s.location);
  const placeLabel = usePlaceLabel();
  const { minute, sun, blocks, current } = useClock(mode);
  const note = CLOCK_NOTES[current.dosha];
  const dosha = t(`dosha.${current.dosha}`);
  const sunLine = t('today.sunriseSunset', { sunrise: formatClock(sun.sunrise), sunset: formatClock(sun.sunset) });
  const sourceNote =
    sun.source === 'fixed' ? t('today.fixedSunrise')
    : sun.source === 'polar' ? t('today.polar')
    : sun.source === 'default' ? t('today.noPlace')
    : t('today.sunFor', { place: placeLabel(location) });
  return (
    <section className={`card span-2 now ${doshaClass(current.dosha)}`} aria-labelledby="now-h">
      <div className="now-card">
        <ClockDial blocks={blocks} current={current} minute={minute} sun={sun} />
        <div>
          <p className="label">{t('today.now')}</p>
          <h2 id="now-h" className="now-title d-text">
            <Icon name={current.dosha} /> {t('dosha.time', { dosha })}
          </h2>
          <p className="now-until">{t('today.until', { time: formatClock(current.end) })} · {l(note.quality)}</p>
        </div>
      </div>
      <p className="now-note">{l(current.part === 'day' ? note.day : note.night)}</p>
      <Tags tags={mode === 'simple' ? ['modern'] : ['classical']} />
      <div className="now-foot">
        <p className="muted small">
          {withStop(sunLine)} {sourceNote}
          {sun.source === 'default' && <> <Link to="/me#place">{t('today.setCity')}</Link></>}
        </p>
        <Segmented<'simple' | 'classical'>
          label={t('today.clockLabel')}
          value={mode}
          onChange={(v) => setSettings({ clockMode: v })}
          options={[{ value: 'simple', label: t('today.simpleClock') }, { value: 'classical', label: t('today.classicalClock') }]}
        />
        <p className="hint">{mode === 'simple' ? t('today.simpleClockNote') : t('today.classicalClockNote')}</p>
      </div>
    </section>
  );
}

function SeasonCard({ today }: { today: string }) {
  const { t } = useTranslation();
  const l = useL();
  const sanskrit = useSanskrit();
  const season = useSeason(today);
  const six = SEASON_INFO[season.six.key];
  const now = season.three ?? season.six;
  const cycle = cycleIn(season.six.key);
  const seasonName = (key: string) => {
    if (season.three) return l(TEMPERATE_SEASONS[key as Dosha].name);
    return seasonName6(SEASON_INFO[key as keyof typeof SEASON_INFO], l, sanskrit);
  };
  const info = season.three
    ? { title: l(TEMPERATE_SEASONS[season.three.key].name), sub: l(TEMPERATE_SEASONS[season.three.key].months), ...TEMPERATE_SEASONS[season.three.key] }
    : { title: six.sa.iast, sub: sanskrit.sa(six.sa, l(six.english)) && l(six.english), ...six }; // in Hindi the name may be its own gloss
  return (
    <section className="card season-card" aria-labelledby="season-h">
      <p className="label">{t('today.season')}</p>
      <h2 id="season-h">
        {season.three ? info.title : sanskrit.hi ? <span className="deva" lang="sa">{six.sa.deva}</span> : <><span className="iast" lang="sa-Latn">{info.title}</span> <span className="deva" lang="sa">{six.sa.deva}</span></>}
      </h2>
      <p className="muted">{info.sub && `${info.sub} · `}{t('today.seasonDay', { day: now.dayOfSeason, length: now.lengthDays })}</p>
      {now.junction && (
        <div className="junction">
          <strong>{t('today.junction', { day: now.junction.day })}</strong>
          <span> {t('today.junctionNote', { from: seasonName(now.junction.from), to: seasonName(now.junction.to) })}</span>
        </div>
      )}
      <p>{l(info.summary)}</p>
      {Object.keys(cycle).length > 0 && (
        <ul className="cycle-chips" aria-label={t('today.season')}>
          {(Object.entries(cycle) as [Dosha, 'builds' | 'flares' | 'settles'][]).map(([d, phase]) => (
            <li key={d} className={`chip ${doshaClass(d)}`}><Icon name={d} className="icon-sm" />{t(`dosha.${phase}`, { dosha: t(`dosha.${d}`) })}</li>
          ))}
        </ul>
      )}
      <details className="season-more">
        <summary>{t('today.favour')} · {t('today.reduce')} · {t('today.routine')}</summary>
        <h3>{t('today.favour')}</h3>
        <ul>{info.favour.map((x, i) => <li key={i}>{l(x)}</li>)}</ul>
        <h3>{t('today.reduce')}</h3>
        <ul>{info.reduce.map((x, i) => <li key={i}>{l(x)}</li>)}</ul>
        <h3>{t('today.routine')}</h3>
        <ul>{info.routine.map((x, i) => <li key={i}>{l(x)}</li>)}</ul>
      </details>
      <Tags tags={info.tags} />
      {season.three ? (
        <p className="hint">{t('today.temperateNote')} {t('today.sixSeasonRef', { season: seasonName6(six, l, sanskrit) })}</p>
      ) : (
        six.cite && <p className="hint">{six.cite.map((c) => formatCitation(c, l)).join('; ')}</p>
      )}
    </section>
  );
}

/** A classical season by name, with its meaning: "hemanta (early winter)"; in Hindi "हेमन्त (शुरुआती सर्दी)". */
function seasonName6(s: (typeof SEASON_INFO)[keyof typeof SEASON_INFO], l: ReturnType<typeof useL>, { hi, sa }: ReturnType<typeof useSanskrit>) {
  const gloss = l(s.english);
  if (!hi) return `${s.sa.iast} (${gloss.toLowerCase()})`;
  return sa(s.sa, gloss) ? `${s.sa.deva} (${gloss})` : s.sa.deva;
}

function ContinueCard() {
  const { t } = useTranslation();
  const l = useL();
  const lessons = useProgress((s) => s.lessons);
  const passed = useProgress((s) => !!s.exam?.attempts.some((a) => a.passed));
  const certificate = useProgress((s) => !!s.certificate);
  const id = nextLesson(LESSON_ORDER, lessons);
  const started = Object.keys(lessons).length > 0;
  if (!id || !BUILT_LESSONS.includes(id)) {
    // Every lesson is complete: the final exam, then the certificate, and the plan to keep going.
    return (
      <section className="card" aria-labelledby="cont-h">
        <h2 id="cont-h">{t('today.finished')}</h2>
        <p>{t(passed ? 'today.finishedPassed' : 'today.finishedExam', { n: LESSON_ORDER.length })}</p>
        <div className="btn-row">
          {!passed ? (
            <Link className="btn btn-primary" to="/practice/final-exam">{t('today.examCta')} <Icon name="right" /></Link>
          ) : (
            <Link className="btn btn-primary" to={certificate ? '/certificate' : lessonUrl('19.4', 'interactive-2')}>
              {t(certificate ? 'today.certificateCta' : 'today.makeCertificateCta')} <Icon name="right" />
            </Link>
          )}
          <Link className="btn btn-secondary" to="/practice/plan-generator">{t('today.planCta')}</Link>
        </div>
      </section>
    );
  }
  const o = LESSON_OUTLINE[id]!;
  const mod = MODULE_BY_ID[o.module]!;
  const p = lessons[id];
  return (
    <section className="card" aria-labelledby="cont-h">
      <p className="label">{t('app.module', { n: mod.number })} · {l(mod.title)}</p>
      <h2 id="cont-h">{started ? t('today.continue') : t('today.start')}</h2>
      <p className="continue-lesson"><strong>{id}</strong> {l(o.title)} <span className="muted">· {t('app.minutes', { count: o.minutes })}</span></p>
      <Link className="btn btn-primary" to={lessonUrl(id)}>
        {started && p ? t('today.continueCta') : id === '1.1' ? t('today.startCta') : t('lesson.start')} <Icon name="right" />
      </Link>
    </section>
  );
}

function ConstitutionCard() {
  const { t } = useTranslation();
  const focus = useFocus();
  const results = useProfile((s) => s.results);
  const base = results.prakriti ?? results.quick;
  const names = { vata: t('dosha.vata'), pitta: t('dosha.pitta'), kapha: t('dosha.kapha'), three: t('type.three') };
  if (!base) {
    return (
      <section className="card" aria-labelledby="const-h">
        <h2 id="const-h">{t('today.yourType')}</h2>
        <p>{t('today.quizPrompt')}</p>
        <Link className="btn btn-secondary" to="/practice/quick-dosha-quiz">{t('today.quizCta')}</Link>
      </section>
    );
  }
  return (
    <section className={`card ${doshaClass(base.order[0])}`} aria-labelledby="const-h">
      <p className="label">{t('today.yourType')}{!results.prakriti && <> · {t('app.provisional')}</>}</p>
      <h2 id="const-h" className="d-text">{typeName(base.type, base.order, names)}</h2>
      <DoshaBars percent={base.percent} />
      {focus.basis === 'vikriti' && focus.focus && <p className="muted">{t('today.focusVikriti', { dosha: names[focus.focus] })}</p>}
      <Link to="/me" className="card-more">{t('nav.me')} <Icon name="right" className="icon-sm" /></Link>
    </section>
  );
}

function PracticeCard({ today }: { today: string }) {
  const { t } = useTranslation();
  const l = useL();
  const list = useHabits((s) => s.list);
  const log = useHabits((s) => s.log);
  const toggle = useHabits((s) => s.toggle);
  const touchDay = useProgress((s) => s.touchDay);
  const streak = useProgress((s) => s.streak);
  const { tz } = useNow();
  const weekday = new Date(`${today}T12:00:00Z`).getUTCDay();
  const habits = list.filter((h) => !h.archived && h.days.includes(weekday));
  const done = log[today] ?? [];
  const current = liveStreak(streak, today);
  return (
    <section className="card" aria-labelledby="prac-h">
      <h2 id="prac-h">{t('today.practice')}</h2>
      {habits.length === 0 ? (
        <p className="muted">{t('today.noHabits')}</p>
      ) : (
        <ul className="habit-list">
          {habits.map((h) => (
            <li key={h.id}>
              <label className="habit">
                <input
                  type="checkbox"
                  checked={done.includes(h.id)}
                  onChange={() => {
                    if (!done.includes(h.id)) touchDay(tz);
                    toggle(today, h.id);
                  }}
                />
                <span>{l(h.label)}</span>
              </label>
            </li>
          ))}
        </ul>
      )}
      <p className="streak">
        <Icon name="sun" className="icon-md" />
        {current > 0 ? t('today.streak', { count: current }) : t('today.streakZero')}
      </p>
    </section>
  );
}

function CardsCard({ today }: { today: string }) {
  const { t } = useTranslation();
  const { ready, due, fresh, pool } = useCardQueue(today);
  const count = due.length + fresh.length;
  return (
    <section className="card" aria-labelledby="cards-h">
      <h2 id="cards-h">{t('today.cardsDue')}</h2>
      {!ready ? (
        <p className="muted">{t('app.loading')}</p>
      ) : count > 0 ? (
        <>
          <p className="stat">{count}</p>
          <p className="muted">{t('today.cardsDueCount', { count })}</p>
          <Link className="btn btn-primary" to="/cards"><Icon name="cards" /> {t('today.review')}</Link>
        </>
      ) : (
        <p className="muted">{pool.length > 0 ? t('cards.doneText') : t('today.cardsNone')}</p>
      )}
    </section>
  );
}
