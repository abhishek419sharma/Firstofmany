/** One practice tool, full size. */
import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react';
import { Link, useParams } from 'react-router';
import { useTranslation } from 'react-i18next';
import { CLOCK_NOTES } from '@/content/time/clock';
import { CLOCK_TOOL_TEXT, TOOL_BY_ID } from '@/content/practice';
import { formatClock } from '@/engine/dates';
import { useL, useTitle } from '@/app/hooks';
import { lessonUrl, moduleUrl } from '@/app/urls';
import { useProfile } from '@/store/profile';
import { useSettings } from '@/store/settings';
import { ClockDial, useClock } from '@/ui/DoshaClock';
import { Icon } from '@/ui/Icon';
import { doshaClass, HindiNote, Segmented, Tags } from '@/ui/kit';
import { usePlaceLabel } from '@/ui/PlaceSettings';
import { Rich } from '@/ui/Rich';
import { withHindi, withStop } from '@/i18n/hindi';
import NotFound from './NotFound';

/** Tools that are interactives from a lesson, shown full size. */
const TOOL_VIEWS: Record<string, LazyExoticComponent<ComponentType>> = {
  'quick-dosha-quiz': lazy(() => withHindi('m1', import('@/interactives/m01/QuickDoshaQuiz'))),
  'dosha-simulator': lazy(() => withHindi('m3', import('@/interactives/m03/DoshaSimulator'))),
  assessment: lazy(() => withHindi('m4', import('@/interactives/m04/Assessment'))),
  'dosha-profile': lazy(() => withHindi('m4', import('@/interactives/m04/DoshaProfile'))),
  'agni-simulator': lazy(() => withHindi('m5', import('@/interactives/m05/AgniSimulator'))),
  'food-explorer': lazy(() => withHindi('m9', import('@/interactives/m09/FoodExplorer'))),
  'my-plate': lazy(() => withHindi('m9', import('@/interactives/m09/MyPlate'))),
  'combination-checker': lazy(() => withHindi('m10', import('@/interactives/m10/CombinationChecker'))),
  'routine-builder': lazy(() => withHindi('m11', import('@/interactives/m11/RoutineBuilder'))),
  'season-wheel': lazy(() => withHindi('m12', import('@/interactives/m12/SeasonWheel'))),
  'guna-mirror': lazy(() => withHindi('m13', import('@/interactives/m13/GunaMirror'))),
  'self-marma': lazy(() => withHindi('m14', import('@/interactives/m14/SelfMarma'))),
  'pose-player': lazy(() => withHindi('m16', import('@/interactives/m16/PosePlayer'))),
  'breath-pacer': lazy(() => withHindi('m16', import('@/interactives/m16/BreathPacer'))),
  'meditation-timer': lazy(() => withHindi('m16', import('@/interactives/m16/MeditationTimer'))),
  'herb-cards': lazy(() => withHindi('m17', import('@/interactives/m17/HerbCards'))),
  'kitchari-builder': lazy(() => withHindi('m18', import('@/interactives/m18/KitchariBuilder'))),
  'concept-map': lazy(() => withHindi('m19', import('@/interactives/m19/ConceptMap'))),
  'plan-generator': lazy(() => withHindi('m19', import('@/interactives/m19/PlanGenerator'))),
  'habit-tracker': lazy(() => withHindi('m19', import('@/interactives/m19/HabitTracker'))),
  'final-exam': lazy(() => withHindi('m19', import('@/interactives/m19/FinalExam'))),
};

export default function PracticeTool() {
  const { t } = useTranslation();
  const l = useL();
  const { tool: id } = useParams();
  const tool = id ? TOOL_BY_ID[id] : undefined;
  useTitle(tool ? `${l(tool.title)} · ${t('practice.title')}` : undefined);
  if (!tool) return <NotFound />;
  return (
    <div className="page page-narrow">
      <nav className="crumbs"><Link to="/practice"><Icon name="left" className="icon-sm" /> {t('practice.back')}</Link></nav>
      <header className="page-head">
        <h1>{l(tool.title)}</h1>
        <p className="lede">{l(tool.text)}</p>
        <HindiNote module={`m${tool.module}`} tool />
      </header>
      {!tool.built ? (
        <p className="note-box">
          {withStop(t('app.inPreparation'))} <Link to={moduleUrl(`m${tool.module}`)}>{t('practice.later', { n: tool.module })}</Link>
        </p>
      ) : (
        <>
          {tool.id === 'dosha-clock' ? (
            <ClockTool />
          ) : (
            <Suspense fallback={<p className="muted" role="status">{t('app.loading')}</p>}>
              <section className="interactive"><ToolView id={tool.id} /></section>
            </Suspense>
          )}
          {tool.lesson && <p className="hint" style={{ marginTop: 16 }}><Link to={lessonUrl(tool.lesson)}>{t('practice.from', { id: tool.lesson })}</Link></p>}
        </>
      )}
    </div>
  );
}

function ToolView({ id }: { id: string }) {
  const { t } = useTranslation();
  const View = TOOL_VIEWS[id];
  return View ? <View /> : <p className="muted">{t('app.inPreparation')}</p>;
}

function ClockTool() {
  const { t } = useTranslation();
  const l = useL();
  const mode = useSettings((s) => s.clockMode);
  const setSettings = useSettings((s) => s.set);
  const location = useProfile((s) => s.location);
  const placeLabel = usePlaceLabel();
  const { minute, sun, blocks, current } = useClock(mode);
  const sourceNote =
    sun.source === 'fixed' ? t('today.fixedSunrise')
    : sun.source === 'polar' ? t('today.polar')
    : sun.source === 'default' ? t('today.noPlace')
    : t('today.sunFor', { place: placeLabel(location) });
  return (
    <div className="clock-tool">
      <Segmented<'simple' | 'classical'>
        label={t('today.clockLabel')}
        value={mode}
        onChange={(v) => setSettings({ clockMode: v })}
        options={[{ value: 'simple', label: t('today.simpleClock') }, { value: 'classical', label: t('today.classicalClock') }]}
      />
      <p className="hint">{mode === 'simple' ? t('today.simpleClockNote') : t('today.classicalClockNote')}</p>
      <div className="clock-tool-dial">
        <ClockDial blocks={blocks} current={current} minute={minute} sun={sun} large />
      </div>
      <p className="muted center">
        {withStop(t('today.sunriseSunset', { sunrise: formatClock(sun.sunrise), sunset: formatClock(sun.sunset) }))} {sourceNote}
        {sun.source === 'default' && <> <Link to="/me#place">{t('today.setCity')}</Link></>}
      </p>
      <Tags tags={mode === 'simple' ? ['modern'] : ['classical']} />
      <h2>{t('practice.periods')}</h2>
      <ol className="period-list">
        {blocks.map((b) => {
          const note = CLOCK_NOTES[b.dosha];
          const now = b.index === current.index;
          return (
            <li key={b.index} className={`period ${doshaClass(b.dosha)}${now ? ' now' : ''}`} aria-current={now ? 'time' : undefined}>
              <p className="period-time">
                <strong>{formatClock(b.start)} – {formatClock(b.end)}</strong>
                {now && <span className="chip">{t('today.now')}</span>}
              </p>
              <h3 className="d-text"><Icon name={b.dosha} /> {t('dosha.time', { dosha: t(`dosha.${b.dosha}`) })} · <span className="muted">{l(note.quality)}</span></h3>
              <p>{l(b.part === 'day' ? note.day : note.night)}</p>
            </li>
          );
        })}
      </ol>
      <h2>{t('practice.aboutClock')}</h2>
      {CLOCK_TOOL_TEXT.map((x, i) => <p key={i}><Rich text={x} /></p>)}
    </div>
  );
}
