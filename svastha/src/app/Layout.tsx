/**
 * The app shell: skip link, top bar, one main navigation (bottom tabs on phones, a side rail on wide screens),
 * the page outlet, toasts and the polite live region. Also keeps the theme, focus and badges in step.
 */
import { Suspense, useEffect, useMemo, useRef, useSyncExternalStore } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useNavigation } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useShallow } from 'zustand/react/shallow';
import { BADGES } from '@/content/badges';
import { MODULES } from '@/content/course';
import { newlyEarned, type BadgeFacts } from '@/engine/badges';
import { useCards } from '@/store/cards';
import { useProfile } from '@/store/profile';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';
import { storageHealth } from '@/store/storage';
import { startTabSync } from '@/store/sync';
import { PREVIEW } from './target';
import { Emblem, Icon, IconSprite, type IconName } from '@/ui/Icon';
import { Loading } from '@/ui/kit';
import { useL, useLanguage } from './hooks';
import { announce, toast, useNotify } from './notify';

const NAV: { to: string; key: 'learn' | 'today' | 'practice' | 'glossary' | 'me'; icon: IconName; end?: boolean }[] = [
  { to: '/learn', key: 'learn', icon: 'path' },
  { to: '/', key: 'today', icon: 'sun', end: true },
  { to: '/practice', key: 'practice', icon: 'seated' },
  { to: '/glossary', key: 'glossary', icon: 'book' },
  { to: '/me', key: 'me', icon: 'person' },
];

const THEME_COLOR = { light: '#FAF6EE', dark: '#16130F' };

function useThemeSync() {
  const { theme, motion, textSize } = useSettings(useShallow((s) => ({ theme: s.theme, motion: s.motion, textSize: s.textSize })));
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = theme === 'dark' || (theme === 'system' && mq.matches);
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
      document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => {
        const media = m.getAttribute('media') ?? '';
        m.content = theme === 'system' ? (media.includes('dark') ? THEME_COLOR.dark : THEME_COLOR.light) : THEME_COLOR[dark ? 'dark' : 'light'];
      });
    };
    apply();
    if (theme !== 'system') return;
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [theme]);
  useEffect(() => {
    const d = document.documentElement;
    if (motion === 'reduce') d.dataset.motion = 'reduce';
    else delete d.dataset.motion;
  }, [motion]);
  useEffect(() => {
    const d = document.documentElement;
    if (textSize === 'default') delete d.dataset.textSize;
    else d.dataset.textSize = textSize;
  }, [textSize]);
}

// Whether the reader has clicked, tapped or pressed a key yet. A redirect on load (Today → Welcome, a lesson's
// canonical address) is not their navigation, so it must not move focus; sandboxed frames refuse it anyway.
let interacted = false;
if (typeof window !== 'undefined') {
  const mark = () => { interacted = true; };
  window.addEventListener('pointerdown', mark, { capture: true, once: true });
  window.addEventListener('keydown', mark, { capture: true, once: true });
}

/** After each navigation the reader makes, move focus to the page's main heading (not on load or redirects). */
function useRouteFocus() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current || !interacted) {
      first.current = false;
      return;
    }
    if (hash) return;
    let frames = 0;
    let raf = 0;
    const tryFocus = () => {
      const h = document.querySelector<HTMLElement>('main h1');
      if (h) {
        if (!h.hasAttribute('tabindex')) h.setAttribute('tabindex', '-1');
        h.focus({ preventScroll: true });
        const extra = h.dataset.announce;
        if (extra) announce(extra);
        return;
      }
      if (frames++ < 40) raf = requestAnimationFrame(tryFocus);
    };
    raf = requestAnimationFrame(tryFocus);
    return () => cancelAnimationFrame(raf);
  }, [pathname, hash]);
}

/** Awards badges as soon as their rule is met. Badges are pure functions of stored facts. */
function BadgeWatcher() {
  const { t } = useTranslation();
  const l = useL();
  const lessons = useProgress((s) => s.lessons);
  const earned = useProgress((s) => s.badges);
  const best = useProgress((s) => s.streak.best);
  const exam = useProgress((s) => s.exam);
  const results = useProfile((s) => s.results);
  const reviewed = useCards((s) => s.reviewed);
  const award = useProgress((s) => s.award);
  const moduleLessons = useMemo(() => Object.fromEntries(MODULES.map((m) => [m.id, m.lessons.map((x) => x.id)])), []);
  useEffect(() => {
    const done = Object.entries(lessons).filter(([, p]) => p.status === 'completed');
    const facts: BadgeFacts = {
      completedLessons: new Set(done.map(([id]) => id)),
      masteredCount: done.filter(([, p]) => p.mastered).length,
      moduleLessons,
      assessments: { quick: !!results.quick, full: !!results.prakriti },
      cardsReviewed: reviewed,
      bestStreak: best,
      examPassed: !!exam?.attempts.some((a) => a.passed),
    };
    for (const b of newlyEarned(BADGES, earned, facts)) {
      award(b.id);
      toast({ text: t('badge.earnedToast', { name: l(b.title) }), icon: 'star' });
    }
  }, [lessons, earned, best, exam, results, reviewed, award, moduleLessons, t, l]);
  return null;
}

function StorageBanner() {
  const { t } = useTranslation();
  const failed = useSyncExternalStore(storageHealth.subscribe, () => storageHealth.failed, () => false);
  if (!failed) return null;
  return (
    <div className="storage-banner no-print" role="status">
      <Icon name="alert" className="icon-md" />
      <span>{PREVIEW ? t('app.storagePreview') : t('app.storageFailed')}</span>
      {!PREVIEW && <Link to="/me#data">{t('app.exportNow')}</Link>}
    </div>
  );
}

function Toasts() {
  const { t } = useTranslation();
  const toasts = useNotify((s) => s.toasts);
  const dismiss = useNotify((s) => s.dismiss);
  return (
    <div className="toasts">
      {toasts.map((x) => (
        <div key={x.id} className="toast">
          <Icon name={(x.icon as IconName) ?? 'check'} className="icon-md" />
          <span style={{ flex: 1 }}>{x.text}</span>
          {x.action && (
            <button type="button" className="toast-action" onClick={() => { x.action!.run(); dismiss(x.id); }}>
              {x.action.label}
            </button>
          )}
          <button type="button" className="toast-close" aria-label={t('app.close')} onClick={() => dismiss(x.id)}>
            <Icon name="cross" className="icon-sm" />
          </button>
        </div>
      ))}
    </div>
  );
}

function LiveRegion() {
  const message = useNotify((s) => s.message);
  return (
    <div className="sr-only" aria-live="polite" aria-atomic="true">
      {message}
    </div>
  );
}

/**
 * The language switch: names the other language in its own script (हिंदी or English). Hindi files load before
 * the page changes, so the switch either changes everything at once or, offline, says why it could not.
 */
function LanguageSwitch() {
  const { t } = useTranslation();
  const { lang, busy, change } = useLanguage();
  const hi = lang === 'hi';
  return (
    <button type="button" className="lang-btn" lang={hi ? 'en' : 'hi'} aria-busy={busy || undefined} onClick={() => !busy && void change(hi ? 'en' : 'hi')}>
      {hi ? 'English' : 'हिंदी'}
      <span className="sr-only" lang={hi ? 'hi' : 'en'}>, {t('lang.switchHint')}</span>
    </button>
  );
}

function NavProgress() {
  const nav = useNavigation();
  return nav.state === 'loading' ? <div className="nav-progress" aria-hidden="true" /> : null;
}

export default function Layout() {
  const { t } = useTranslation();
  useThemeSync();
  useRouteFocus();
  useEffect(() => startTabSync(), []);
  return (
    <>
      <a className="skip-link" href="#main">{t('app.skip')}</a>
      <IconSprite />
      <NavProgress />
      <div className="shell">
        <header className="topbar">
          {/* Named by its words, so the spoken name starts with the visible one (WCAG 2.5.3). */}
          <Link to="/" className="brand-link">
            <Emblem />
            <span className="brand-words">
              <strong>Svastha</strong> <span className="deva" lang="sa" aria-hidden="true">स्वस्थ</span>
              <span className="sr-only">, {t('nav.today')}</span>
            </span>
          </Link>
          <LanguageSwitch />
          <Link to="/cards" className="icon-btn" aria-label={t('nav.cards')}>
            <Icon name="cards" />
          </Link>
          <Link to="/search" className="icon-btn" aria-label={t('nav.search')}>
            <Icon name="lens" />
          </Link>
        </header>
        <nav className="mainnav" aria-label={t('app.mainNav')}>
          <ul>
            {NAV.map((n) => (
              <li key={n.key}>
                <NavLink to={n.to} end={n.end} className={({ isActive }) => (isActive ? 'active' : undefined)}>
                  <Icon name={n.icon} />
                  <span>{t(`nav.${n.key}`)}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <main id="main" tabIndex={-1}>
          <StorageBanner />
          <Suspense fallback={<Loading />}>
            <Outlet />
          </Suspense>
        </main>
      </div>
      <Toasts />
      <LiveRegion />
      <BadgeWatcher />
      <ScrollRestoration />
    </>
  );
}
