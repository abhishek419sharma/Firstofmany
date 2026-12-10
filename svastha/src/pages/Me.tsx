/**
 * Me: constitution result, badges, habits, settings, place and seasons, your day, and your data
 * (export, import with confirmation and undo, erase with undo).
 */
import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useLocation, useNavigate } from 'react-router';
import { NATIVE, PREVIEW } from '@/app/target';
import { install, isIos, useInstall } from '@/app/install';
import { useTranslation } from 'react-i18next';
import { BADGES } from '@/content/badges';
import { liveStreak } from '@/engine/badges';
import { formatDate } from '@/engine/dates';
import { typeName } from '@/engine/scoring';
import { useL, useLanguage, useNow, useTitle } from '@/app/hooks';
import { announce, toast } from '@/app/notify';
import { lessonUrl } from '@/app/urls';
import { applyBackup, checkBackup, downloadBackup, resetAll, undoImport, type ImportCheck } from '@/store/backup';
import { useHabits } from '@/store/habits';
import { useProfile } from '@/store/profile';
import { useProgress } from '@/store/progress';
import { useSettings, type Settings } from '@/store/settings';
import { Icon } from '@/ui/Icon';
import { BadgeEmblem, Dialog, PageHead, Segmented } from '@/ui/kit';
import { PlacePicker, SeasonPicker, TimesPicker } from '@/ui/PlaceSettings';
import { localeTag, withHindi } from '@/i18n/hindi';

const QuickResult = lazy(() => withHindi('m1', import('@/interactives/m01/QuickDoshaQuiz')).then((m) => ({ default: m.QuickResult })));
const MyResults = lazy(() => withHindi('m4', import('@/interactives/m04/MyResults')));
const RoutineSummary = lazy(() => withHindi('m11', import('@/interactives/m11/RoutineSummary')));

const longDate = (iso: string) => formatDate(iso.slice(0, 10), localeTag(), { day: 'numeric', month: 'long', year: 'numeric' });

export default function Me() {
  const { t } = useTranslation();
  const { hash } = useLocation();
  useTitle(t('me.title'));
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash.slice(1));
    if (el) {
      el.scrollIntoView({ block: 'start' });
      el.querySelector<HTMLElement>('h2')?.focus({ preventScroll: true });
    }
  }, [hash]);
  return (
    <div className="page page-narrow me">
      <PageHead title={t('me.title')} />
      <nav className="me-toc" aria-label={t('me.sections')}>
        {(['constitution', 'badges', 'habits', 'settings', 'place', 'day', 'data', ...(PREVIEW || NATIVE ? [] : ['app' as const]), 'more'] as const).map((s) => (
          <a key={s} href={`#${s}`} className="chip">{t(`me.toc.${s}`)}</a>
        ))}
      </nav>
      <ConstitutionSection />
      <BadgesSection />
      <HabitsSection />
      <SettingsSection />
      <Section id="place" title={t('me.placeSeasons')}>
        <PlacePicker />
        <SeasonPicker legend={t('welcome.seasonsTitle')} />
      </Section>
      <Section id="day" title={t('me.yourDay')}>
        <TimesPicker />
        <Suspense fallback={null}><RoutineSummary /></Suspense>
      </Section>
      <DataSection />
      {!PREVIEW && !NATIVE && <AppSection />}
      <MoreSection />
    </div>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="card me-section" aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`} tabIndex={-1}>{title}</h2>
      {children}
    </section>
  );
}

function ConstitutionSection() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const results = useProfile((s) => s.results);
  const history = useProfile((s) => s.history);
  const names = { vata: t('dosha.vata'), pitta: t('dosha.pitta'), kapha: t('dosha.kapha'), three: t('type.three') };
  return (
    <Section id="constitution" title={t('me.constitution')}>
      {results.prakriti || results.vikriti ? (
        <Suspense fallback={<p className="muted">{t('app.loading')}</p>}>
          <MyResults />
        </Suspense>
      ) : results.quick ? (
        <Suspense fallback={<p className="muted">{t('app.loading')}</p>}>
          <QuickResult result={results.quick} onRetake={() => navigate('/practice/quick-dosha-quiz')} />
          <p style={{ marginTop: 12 }}>
            {t('me.fullNext')} <Link to="/practice/assessment">{t('me.takeFull')}</Link>
          </p>
        </Suspense>
      ) : (
        <>
          <p>{t('me.noResult')}</p>
          <div className="btn-row">
            <Link className="btn btn-primary" to="/practice/quick-dosha-quiz">{t('today.quizCta')}</Link>
            <Link className="btn btn-secondary" to="/practice/assessment">{t('me.takeFull')}</Link>
          </div>
        </>
      )}
      {history.length > 0 && (
        <details className="me-history">
          <summary>{t('me.history')}</summary>
          <ul>
            {history.map((r) => (
              <li key={`${r.set}-${r.takenAt}`}>
                {longDate(r.takenAt)}, {t(`me.sets.${r.set}`)}: {r.steady ? t('me.steady') : typeName(r.type, r.order, names)} ({r.percent.vata}/{r.percent.pitta}/{r.percent.kapha})
              </li>
            ))}
          </ul>
        </details>
      )}
    </Section>
  );
}

function BadgesSection() {
  const { t } = useTranslation();
  const l = useL();
  const earned = useProgress((s) => s.badges);
  const streak = useProgress((s) => s.streak);
  const { today } = useNow();
  const current = liveStreak(streak, today);
  return (
    <Section id="badges" title={t('me.badges')}>
      <p className="streak">
        <Icon name="sun" className="icon-md" />
        {current > 0 ? t('today.streak', { count: current }) : t('today.streakZero')}
        {streak.best > 0 && <span className="muted"> · {t('me.streakBest', { count: streak.best })}</span>}
      </p>
      <ul className="badges">
        {BADGES.map((b) => {
          const e = earned[b.id];
          return (
            <li key={b.id} className={`card-flat badge${e ? '' : ' locked'}`}>
              <BadgeEmblem emblem={b.emblem} />
              <strong>{l(b.title)}</strong>
              <small>{l(b.description)}</small>
              <small className="badge-when">{e ? t('me.earned', { date: longDate(e.earnedAt) }) : t('me.notEarned')}</small>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

function HabitsSection() {
  const { t } = useTranslation();
  const l = useL();
  const list = useHabits((s) => s.list);
  const archive = useHabits((s) => s.archive);
  const active = list.filter((h) => !h.archived);
  return (
    <Section id="habits" title={t('me.habits')}>
      {active.length === 0 ? (
        <p className="muted">{t('me.noHabitsYet')}</p>
      ) : (
        <ul className="me-habits">
          {active.map((h) => (
            <li key={h.id}>
              <span>
                {l(h.label)}
                {h.fromLesson && <> <Link to={lessonUrl(h.fromLesson, 'try-today')} className="hint">{t('practice.from', { id: h.fromLesson })}</Link></>}
              </span>
              <button
                type="button"
                className="btn btn-quiet"
                onClick={() => {
                  archive(h.id, true);
                  toast({ text: `${t('me.removed')}: ${l(h.label)}`, icon: 'trash', action: { label: t('me.undo'), run: () => archive(h.id, false) } });
                }}
              >
                <Icon name="trash" /> {t('me.archive')}<span className="sr-only">: {l(h.label)}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

function SettingsSection() {
  const { t } = useTranslation();
  const s = useSettings();
  const language = useLanguage();
  const name = useProfile((p) => p.name);
  const update = useProfile((p) => p.update);
  const set = <K extends keyof Settings>(k: K) => (v: Settings[K]) => s.set({ [k]: v } as Partial<Settings>);
  return (
    <Section id="settings" title={t('me.settings')}>
      <div className="setting">
        <span className="field-label">{t('lang.setting')}</span>
        <Segmented
          label={t('lang.setting')}
          value={language.lang}
          onChange={(v) => !language.busy && void language.change(v)}
          options={[{ value: 'en', label: 'English', lang: 'en' }, { value: 'hi', label: 'हिंदी', lang: 'hi' }]}
        />
        <small className="hint" style={{ display: 'block' }}>{t('lang.settingHint')}</small>
      </div>
      <div className="setting">
        <span className="field-label" id="set-theme">{t('me.theme')}</span>
        <Segmented label={t('me.theme')} value={s.theme} onChange={set('theme')} options={(['system', 'light', 'dark'] as const).map((v) => ({ value: v, label: t(`me.themes.${v}`) }))} />
      </div>
      <div className="setting">
        <span className="field-label">{t('me.motion')}</span>
        <Segmented label={t('me.motion')} value={s.motion} onChange={set('motion')} options={(['system', 'reduce'] as const).map((v) => ({ value: v, label: t(`me.motions.${v}`) }))} />
      </div>
      <div className="setting">
        <span className="field-label">{t('me.textSize')}</span>
        <Segmented label={t('me.textSize')} value={s.textSize} onChange={set('textSize')} options={(['default', 'large', 'larger'] as const).map((v) => ({ value: v, label: t(`me.textSizes.${v}`) }))} />
      </div>
      <div className="setting">
        <span className="field-label">{t('me.clockMode')}</span>
        <Segmented label={t('me.clockMode')} value={s.clockMode} onChange={set('clockMode')} options={[{ value: 'simple', label: t('today.simpleClock') }, { value: 'classical', label: t('today.classicalClock') }]} />
      </div>
      <label className="switch">
        <span>{t('me.speech')}</span>
        <input type="checkbox" checked={s.speech} onChange={(e) => s.set({ speech: e.target.checked })} />
      </label>
      <label className="switch">
        <span>
          {t('me.skipAhead')}
          <small className="hint" style={{ display: 'block' }}>{t('me.skipAheadHint')}</small>
        </span>
        <input type="checkbox" checked={s.skipAhead} onChange={(e) => s.set({ skipAhead: e.target.checked })} />
      </label>
      <div className="field" style={{ marginTop: 14 }}>
        <label htmlFor="me-name">{t('me.name')}</label>
        {/* Keyed on the stored name, so an import or an erase shows the new value instead of a stale draft. */}
        <input
          key={name ?? ''}
          id="me-name"
          className="input"
          type="text"
          autoComplete="name"
          maxLength={60}
          placeholder={t('me.namePlaceholder')}
          defaultValue={name ?? ''}
          onBlur={(e) => update({ name: e.target.value.trim() || undefined })}
        />
      </div>
    </Section>
  );
}

function DataSection() {
  const { t } = useTranslation();
  const { today } = useNow();
  const file = useRef<HTMLInputElement>(null);
  const [check, setCheck] = useState<Extract<ImportCheck, { ok: true }> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const names = { V: t('type.V'), P: t('type.P'), K: t('type.K') };

  const onFile = async (f: File | undefined) => {
    setError(null);
    if (!f) return;
    const res = await checkBackup(await f.text());
    if (file.current) file.current.value = '';
    if (!res.ok) {
      const reason = res.error === 'not-json' || res.error === 'newer-version' ? t(`me.importErrors.${res.error}`) : res.error;
      setError(t('me.importError', { error: reason }));
      announce(t('me.importError', { error: reason }));
      return;
    }
    setCheck(res);
  };
  const undo = { label: t('me.undo'), run: () => undoImport() && toast({ text: t('me.undone'), icon: 'undo' }) };

  return (
    <Section id="data" title={t('me.data')}>
      <p>{t('me.dataNote')}</p>
      {PREVIEW && <p className="hint">{t('me.previewExport')}</p>}
      <div className="btn-row">
        {!PREVIEW && (
          <button type="button" className="btn btn-primary" onClick={() => void downloadBackup(today)}>
            <Icon name="download" /> {t('me.export')}
          </button>
        )}
        <button type="button" className="btn btn-secondary" onClick={() => file.current?.click()}>
          <Icon name="upload" /> {t('me.import')}
        </button>
        <input ref={file} type="file" accept="application/json,.json" className="sr-only" tabIndex={-1} aria-label={t('me.importChoose')} onChange={(e) => onFile(e.target.files?.[0])} />
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      <hr />
      <button type="button" className="btn btn-danger" onClick={() => setConfirmReset(true)}>
        <Icon name="trash" /> {t('me.reset')}
      </button>

      <Dialog
        open={!!check}
        onClose={() => setCheck(null)}
        title={t('me.import')}
        actions={
          <>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                if (!check) return;
                applyBackup(check.file);
                setCheck(null);
                toast({ text: t('me.importDone'), icon: 'check', action: undo });
              }}
            >
              {t('me.importConfirm')}
            </button>
            <button type="button" className="btn btn-quiet" onClick={() => setCheck(null)}>{t('app.cancel')}</button>
          </>
        }
      >
        {check && (
          <>
            <p>{t('me.importSummary', { ...check.summary })}</p>
            {check.summary.type && <p>{t('me.importType', { type: check.summary.type === 'VPK' ? t('type.VPK') : check.summary.type.split('').map((c) => names[c as 'V'] ?? c).join('-') })}</p>}
            <p className="muted">{t('me.importReplaces')}</p>
          </>
        )}
      </Dialog>

      <Dialog
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        title={t('me.resetTitle')}
        actions={
          <>
            <button
              type="button"
              className="btn btn-danger"
              onClick={() => {
                resetAll();
                setConfirmReset(false);
                toast({ text: t('me.resetDone'), icon: 'trash', action: undo });
              }}
            >
              {t('me.resetConfirm')}
            </button>
            <button type="button" className="btn btn-quiet" onClick={() => setConfirmReset(false)}>{t('app.cancel')}</button>
          </>
        }
      >
        <p>{t('me.resetText')}</p>
      </Dialog>
    </Section>
  );
}

/** Install as an app: the browser's own prompt where there is one, the steps where there is not. */
function AppSection() {
  const { t } = useTranslation();
  const { prompt, installed } = useInstall();
  return (
    <Section id="app" title={t('me.app.title')}>
      {installed ? (
        <p>{t('me.app.installed')}</p>
      ) : (
        <>
          <p>{t('me.app.lede')}</p>
          {prompt ? (
            <button type="button" className="btn btn-primary" onClick={() => void install()}>
              <Icon name="leaf" /> {t('me.app.button')}
            </button>
          ) : (
            <p className="hint">{t(isIos() ? 'me.app.ios' : 'me.app.other')}</p>
          )}
        </>
      )}
    </Section>
  );
}

function MoreSection() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const update = useProfile((s) => s.update);
  return (
    <Section id="more" title={t('me.more')}>
      <ul className="more-links">
        <li><Link to="/sources"><Icon name="book" /> {t('pages.sources')}</Link></li>
        <li><Link to="/disclaimer"><Icon name="alert" /> {t('pages.disclaimer')}</Link></li>
        <li><Link to="/about"><Icon name="leaf" /> {t('pages.about')}</Link></li>
        <li><Link to="/glossary"><Icon name="book" /> {t('glossary.title')}</Link></li>
      </ul>
      <button
        type="button"
        className="btn btn-secondary"
        onClick={() => {
          update({ onboarded: false });
          navigate('/welcome');
        }}
      >
        {t('me.redoOnboarding')}
      </button>
    </Section>
  );
}
