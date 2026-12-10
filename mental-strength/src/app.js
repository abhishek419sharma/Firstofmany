import { LitElement, html } from '../vendor/lit.js';
import { styles } from './ui/styles.js';
import { icons } from './ui/icons.js';
import { progressBar, linkTo, tabBar } from './ui/parts.js';
import { Controller } from './controller.js';
import { Router, matchRoute } from './core/router.js';
import { resumePath, isStepAllowed, previousStep, progressOf } from './core/onboarding.js';
import { VERSION } from './core/version.js';
import { dayStatus, isFirstOfPhase, isComplete } from './core/journey.js';
import {
  welcomeScreen,
  consentScreen,
  howScreen,
  checkScreen,
  wellbeingIntroScreen,
  wellbeingItemScreen,
  noteScreen,
  rhythmScreen,
} from './screens/onboarding.js';
import { resultsScreen } from './screens/results.js';
import { todayScreen, journeyScreen, awayScreen, continuePath } from './screens/today.js';
import {
  dayScreen,
  phaseIntroScreen,
  learnScreen,
  reflectScreen,
  actScreen,
  letterScreen,
  checkInScreen,
  doneScreen,
  lookBackScreen,
} from './screens/day.js';
import {
  retestKind,
  retestResume,
  retestStepAllowed,
  retestProgress,
  retestPrevious,
  retestIntroScreen,
  retestItemScreen,
  retestWellbeingIntroScreen,
  retestWellbeingItemScreen,
  retestResultsScreen,
} from './screens/retest.js';
import { journalScreen, journalEntryScreen, journalWriteScreen, isSealed } from './screens/journal.js';
import { libraryScreen, libraryDayScreen, researchListScreen, researchScreen, feelingsScreen } from './screens/library.js';
import { crisisOverlay } from './screens/crisis.js';
import { helpScreen } from './screens/help.js';
import { settingsScreen } from './screens/settings.js';

// Screens that belong to a day of the journey (/day/:n/...).
const DAY_ROUTES = new Set(['day', 'dayIntro', 'learn', 'reflect', 'act', 'letter', 'checkIn', 'dayDone', 'lookBack']);
const RETEST_STEPS = new Set(['retestItem', 'retestWellbeing', 'retestWellbeingItem']);
// Screens that show the bottom tabs, and which tab they belong to.
const TAB_OF = {
  today: 'today',
  journey: 'today',
  results: 'today',
  journal: 'journal',
  journalEntry: 'journal',
  library: 'library',
  research: 'library',
  researchEntry: 'library',
  libraryDay: 'library',
  feelings: 'library',
};
// Top-level screens show the app name instead of a Back button.
const TOP_LEVEL = new Set(['today', 'journal', 'library', 'research', 'feelings', 'away', 'dayDone']);

/**
 * <mental-strength-app base-path="#/mind" region="IN">
 *
 * Attributes: base-path (hash prefix, default "#"), region (suggested country code),
 * routing ("hash" or "memory"), content-url (folder with the JSON content), theme ("light"/"dark"),
 * install-prompt (show install help; set by the standalone page), manage-title (update document.title).
 * Property: storage (an adapter object; see src/core/db.js).
 * Events (bubble, composed, never carry user text): ms:ready, ms:navigate, ms:day-complete.
 */
export class MentalStrengthApp extends LitElement {
  static properties = {
    basePath: { type: String, attribute: 'base-path' },
    region: { type: String },
    routing: { type: String },
    contentUrl: { type: String, attribute: 'content-url' },
    theme: { type: String, reflect: true },
    installPrompt: { type: Boolean, attribute: 'install-prompt' },
    manageTitle: { type: Boolean, attribute: 'manage-title' },
  };

  static styles = styles;

  constructor() {
    super();
    this.basePath = '#';
    this.routing = 'hash';
    this.storage = null;
    this._ui = {};
    this._route = matchRoute('/');
    this._routeChanged = false;
    this._installEvent = null;
    this._ready = false;
  }

  // ---------- lifecycle ----------

  connectedCallback() {
    super.connectedCallback();
    if (!this._controller) {
      this._controller = new Controller({ storage: this.storage, contentUrl: this.contentUrl, region: this.region });
      this._controller.addEventListener('change', () => this.requestUpdate());
      // Hosts can react to progress (e.g. their own streaks) without seeing anything the person wrote.
      this._controller.addEventListener('day-complete', (e) => this._emit('ms:day-complete', e.detail));
      this.retry();
    }
    this._router = new Router({ mode: this.routing, base: this.basePath, onChange: (p) => this._onRoute(p) });
    this._router.start();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._router?.stop();
  }

  /** Load (or reload, after an error) storage and content, then apply routing rules. */
  retry() {
    return this._controller.init().then(() => this._afterInit());
  }

  _afterInit() {
    this._initializing = true;
    this._onRoute(this._router.path, true);
    this._initializing = false;
    if (!this._ready) {
      this._ready = true;
      const c = this._controller;
      this._emit('ms:ready', { version: VERSION, ok: c.state.status === 'ready', onboarded: c.onboarded });
    }
  }

  _emit(type, detail) {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }

  // ---------- routing ----------

  _guard(route) {
    const c = this._controller;
    if (route.name === 'help' || route.name === 'notFound') return null;
    const a = c.assessment;
    if (!c.onboarded) {
      const resume = resumePath(a, c.state.draft);
      if (!route.path.startsWith('/start')) return resume;
      return isStepAllowed(route.path, a, c.state.draft) ? null : resume;
    }
    if (route.path === '/' || route.path.startsWith('/start')) return '/today';
    return this._journeyGuard(route);
  }

  /** Which journey screens can be opened right now. Returns a path to go to instead, or null. */
  _journeyGuard(route) {
    const c = this._controller;
    const { name, params } = route;
    if (name === 'today' && c.away()) return '/welcome-back';
    if (name === 'away' && !c.away()) return '/today';
    if (DAY_ROUTES.has(name) || name === 'journalNewDay') {
      const day = c.dayByNumber(params.n);
      if (!day || String(day.day) !== params.n) return name === 'journalNewDay' ? '/journal/new' : '/today';
      const status = dayStatus(day, c.journey(), c.state.progress);
      if (status === 'locked') return name === 'journalNewDay' ? '/journal/new' : `/library/day/${day.day}`;
      const rec = c.progressFor(day);
      if (name === 'dayIntro' && !isFirstOfPhase(day.day)) return `/day/${day.day}/learn`;
      if (name === 'dayDone' && !isComplete(rec)) return continuePath(c, day);
      if (name === 'lookBack' && day.kind !== 'review') return `/day/${day.day}`;
      if (name === 'letter' && day.day !== 1 && !(day.day === c.days.length && c.letter())) return `/day/${day.day}`;
      return null;
    }
    if (name === 'journalEntry' || name === 'journalEdit') {
      const e = c.state.journal.find((x) => x.id === params.id);
      if (!e) return '/journal';
      if (name === 'journalEdit' && (isSealed(c, e) || (e.kind === 'letter' && !e.replyTo))) return `/journal/${e.id}`;
      return null;
    }
    if (name === 'libraryDay') {
      const day = c.dayByNumber(params.n);
      return day && String(day.day) === params.n ? null : '/library';
    }
    if (name === 'researchEntry') {
      return c.content.frameworks.frameworks.some((f) => f.id === params.id) ? null : '/library/research';
    }
    if (name === 'retestResults') {
      if (c.assessmentOfKind('day30') || c.assessmentOfKind('day60')) return null;
      return retestKind(c) ? '/retest' : '/today';
    }
    if (name === 'retest' || RETEST_STEPS.has(name)) {
      const kind = retestKind(c);
      if (!kind) return '/today';
      if (name === 'retest') return null;
      const r = c.state.retest;
      if (!r || r.kind !== kind) return '/retest';
      if (!retestStepAllowed(route.path, c.assessment, r)) return retestResume(c.assessment, r) || '/retest';
    }
    return null;
  }

  _onRoute(path, force = false) {
    const c = this._controller;
    const route = matchRoute(path);
    if (c?.state.status === 'ready') {
      const redirect = this._guard(route);
      if (redirect && redirect !== route.path) {
        this._router.navigate(redirect, { replace: true });
        return;
      }
    }
    const changed = this._route.path !== route.path;
    this._route = route;
    if (changed || force) {
      this._ui = {};
      // Move focus to the new heading after real navigation, not on first load (hosts keep their focus).
      this._routeChanged = this.hasUpdated && !this._initializing;
      if (changed) this._emit('ms:navigate', { path: route.path });
    }
    this.requestUpdate();
  }

  homePath() {
    const c = this._controller;
    if (c.onboarded) return '/today';
    return c.assessment ? resumePath(c.assessment, c.state.draft) : '/start';
  }

  // ---------- install ----------

  set installEvent(e) {
    this._installEvent = e;
    this.requestUpdate();
  }

  get installEvent() {
    return this._installEvent;
  }

  async promptInstall() {
    const e = this._installEvent;
    if (!e) return;
    this._installEvent = null;
    try {
      await e.prompt();
      await e.userChoice;
    } catch {
      /* the browser decides; nothing to do */
    }
    this.requestUpdate();
  }

  isStandalone() {
    return !!(globalThis.matchMedia?.('(display-mode: standalone)').matches || globalThis.navigator?.standalone);
  }

  isIos() {
    const n = globalThis.navigator || {};
    return /iphone|ipad|ipod/i.test(n.userAgent || '') || (n.platform === 'MacIntel' && n.maxTouchPoints > 1);
  }

  // ---------- helpers for screens ----------

  _context() {
    const c = this._controller;
    const ctx = {
      c,
      t: c.t,
      host: this,
      route: this._route,
      ui: this._ui,
      locale: globalThis.navigator?.language,
      setUi: (patch) => {
        Object.assign(this._ui, patch);
        this.requestUpdate();
      },
      nav: (path, opts) => this._router.navigate(path, opts),
      back: (fallback) => this._router.back(fallback),
      href: (path) => this._router.href(path),
      currentPath: () => this._route.path,
      homePath: () => this.homePath(),
      onOnboarded: () => {
        // Ask the browser not to clear this site's data under storage pressure.
        globalThis.navigator?.storage?.persist?.().catch(() => {});
      },
      clearCaches: async () => {
        // Cached copies hold only app files, but "delete everything" clears them too.
        try {
          const keys = (await globalThis.caches?.keys()) || [];
          await Promise.all(keys.filter((k) => k.startsWith('mental-strength')).map((k) => caches.delete(k)));
        } catch {
          /* caches unavailable (e.g. plain http) */
        }
      },
    };
    ctx.link = (path, opts) => linkTo(ctx, path, opts);
    return ctx;
  }

  // ---------- rendering ----------

  render() {
    const c = this._controller;
    if (!c) return html``;
    const ctx = this._context();
    // Get help now works while loading and even if content failed to load (built-in fallbacks).
    if (this._route.name === 'help') return this._frame(ctx, helpScreen(ctx));
    if (c.state.status === 'loading') {
      return this._frame(ctx, html`<p class="muted" role="status">${ctx.t('app.loading')}</p>`);
    }
    if (c.state.status === 'error') return this._frame(ctx, this._errorScreen(ctx));
    // State can change without a route change (e.g. after deleting everything): re-check access.
    const redirect = this._guard(this._route);
    if (redirect && redirect !== this._route.path) {
      // Check again just before moving: the screen may already be navigating somewhere valid
      // (e.g. to the results right after saving a check).
      queueMicrotask(() => {
        const again = this._guard(this._route);
        if (again && again !== this._route.path) this._router.navigate(again, { replace: true });
      });
      return this._frame(ctx, html`<p class="muted" role="status">${ctx.t('app.loading')}</p>`);
    }
    return this._frame(ctx, this._screen(ctx));
  }

  _entry(id) {
    return this._controller.state.journal.find((e) => e.id === id);
  }

  _dayScreen(ctx, name, day) {
    switch (name) {
      case 'day':
        return dayScreen(ctx, day);
      case 'dayIntro':
        return phaseIntroScreen(ctx, day);
      case 'learn':
        return learnScreen(ctx, day);
      case 'reflect':
        return reflectScreen(ctx, day);
      case 'act':
        return actScreen(ctx, day);
      case 'letter':
        return letterScreen(ctx, day);
      case 'checkIn':
        return checkInScreen(ctx, day);
      case 'dayDone':
        return doneScreen(ctx, day);
      case 'lookBack':
        return lookBackScreen(ctx, day);
      default:
        return '';
    }
  }

  _screen(ctx) {
    const { name, params } = this._route;
    const n = Number(params.n);
    if (DAY_ROUTES.has(name)) return this._dayScreen(ctx, name, ctx.c.dayByNumber(n));
    switch (name) {
      case 'welcome':
        return welcomeScreen(ctx);
      case 'consent':
        return consentScreen(ctx);
      case 'how':
        return howScreen(ctx);
      case 'check':
        return checkScreen(ctx, n);
      case 'wellbeing':
        return wellbeingIntroScreen(ctx);
      case 'wellbeingItem':
        return wellbeingItemScreen(ctx, n);
      case 'note':
        return noteScreen(ctx);
      case 'startResults':
        return resultsScreen(ctx, { onboarding: true });
      case 'rhythm':
        return rhythmScreen(ctx);
      case 'today':
        return todayScreen(ctx);
      case 'journey':
        return journeyScreen(ctx);
      case 'away':
        return awayScreen(ctx);
      case 'retest':
        return retestIntroScreen(ctx);
      case 'retestItem':
        return retestItemScreen(ctx, n);
      case 'retestWellbeing':
        return retestWellbeingIntroScreen(ctx);
      case 'retestWellbeingItem':
        return retestWellbeingItemScreen(ctx, n);
      case 'retestResults':
        return retestResultsScreen(ctx);
      case 'journal':
        return journalScreen(ctx);
      case 'journalNew':
        return journalWriteScreen(ctx);
      case 'journalNewDay':
        return journalWriteScreen(ctx, { day: ctx.c.dayByNumber(n) });
      case 'journalEntry':
        return journalEntryScreen(ctx, this._entry(params.id));
      case 'journalEdit':
        return journalWriteScreen(ctx, { entry: this._entry(params.id) });
      case 'library':
        return libraryScreen(ctx);
      case 'research':
        return researchListScreen(ctx);
      case 'researchEntry':
        return researchScreen(ctx, ctx.c.content.frameworks.frameworks.find((f) => f.id === params.id));
      case 'libraryDay':
        return libraryDayScreen(ctx, ctx.c.dayByNumber(n));
      case 'feelings':
        return feelingsScreen(ctx);
      case 'results':
        return resultsScreen(ctx, { onboarding: false });
      case 'help':
        return helpScreen(ctx);
      case 'settings':
        return settingsScreen(ctx);
      case 'notFound':
        return html`<h1 tabindex="-1">${ctx.t('app.notFound')}</h1>
          <div class="actions">
            <a class="btn btn-primary" href=${ctx.href(this.homePath())} @click=${ctx.link(this.homePath(), { replace: true })}
              >${ctx.t('app.goHome')}</a
            >
          </div>`;
      default:
        return html`<p class="muted" role="status">${ctx.t('app.loading')}</p>`;
    }
  }

  _errorScreen(ctx) {
    return html`<h1 tabindex="-1">${ctx.t('app.loadError')}</h1>
      <div class="actions">
        <button class="btn btn-primary" @click=${() => this.retry()}>${ctx.t('app.retry')}</button>
        <a class="btn btn-secondary" href=${ctx.href('/help')} @click=${ctx.link('/help')}>${ctx.t('help.title')}</a>
      </div>`;
  }

  _topbar(ctx) {
    const c = ctx.c;
    const t = ctx.t;
    const route = this._route;
    const ready = c.state.status === 'ready';
    const onboarding = ready && route.path.startsWith('/start');
    const retesting = ready && RETEST_STEPS.has(route.name) && c.state.retest;
    let left;
    if (onboarding) {
      const prev = previousStep(route.path, c.assessment, c.state.draft);
      left = prev ? this._backButton(ctx, () => ctx.nav(prev, { replace: true })) : this._brand(ctx, false);
    } else if (retesting) {
      const prev = retestPrevious(route.path, c.assessment, c.state.retest) || '/retest';
      left = this._backButton(ctx, () => ctx.nav(prev, { replace: true }));
    } else if (!ready || TOP_LEVEL.has(route.name) || route.name === 'root') {
      left = this._brand(ctx, ready && c.onboarded);
    } else {
      const fallback = this._backFallback(route);
      left = this._backButton(ctx, () => ctx.back(fallback));
    }
    const showGear = ready && c.onboarded && route.name !== 'settings';
    let progress = null;
    if (onboarding && route.name !== 'welcome') progress = progressOf(route.path, c.assessment, c.state.draft);
    else if (retesting) progress = retestProgress(route.path, c.assessment, c.state.retest);
    return html`<header class="topbar">
      <div class="topbar-row">
        ${left}
        <span class="spacer"></span>
        ${route.name !== 'help'
          ? html`<a class="sos" href=${ctx.href('/help')} @click=${ctx.link('/help')} aria-label=${t('app.sosLabel')}
              >${t('app.sos')}</a
            >`
          : ''}
        ${showGear
          ? html`<a class="icon-btn" href=${ctx.href('/settings')} @click=${ctx.link('/settings')} aria-label=${t('app.settings')}
              >${icons.settings()}</a
            >`
          : ''}
      </div>
      ${progress != null ? progressBar(progress, t('app.progress')) : ''}
    </header>`;
  }

  _backButton(ctx, onClick) {
    return html`<button class="icon-btn" aria-label=${ctx.t('app.back')} @click=${onClick}>${icons.back()}</button>`;
  }

  /** Where Back goes when there's no earlier screen of ours in the history (e.g. after a reload). */
  _backFallback(route) {
    const { name, params } = route;
    if (name === 'day') return '/journey';
    if (DAY_ROUTES.has(name)) return name === 'letter' ? `/day/${params.n}/act` : '/today';
    if (name === 'journalNewDay') return `/day/${params.n}/act`;
    if (name === 'journalEdit') return `/journal/${params.id}`;
    if (name.startsWith('journal')) return '/journal';
    if (name === 'researchEntry') return '/library/research';
    if (name === 'libraryDay') return '/library';
    if (name.startsWith('retest') || name === 'journey') return '/today';
    return this.homePath();
  }

  _brand(ctx, link) {
    const name = ctx.t('app.name');
    if (link) {
      return html`<a class="brand" href=${ctx.href('/today')} @click=${ctx.link('/today')}>${icons.mark()}<span>${name}</span></a>`;
    }
    return html`<span class="brand">${icons.mark()}<span>${name}</span></span>`;
  }

  _frame(ctx, body) {
    const c = this._controller;
    const ready = c.state.status === 'ready';
    const tab = ready && c.onboarded ? TAB_OF[this._route.name] : null;
    const alert = ready && c.state.alert;
    return html`<div class="app ${tab ? 'has-tabs' : ''}" ?inert=${!!alert}>
        ${this._topbar(ctx)}
        ${c.state.storageKind === 'memory' && ready ? html`<p class="banner" role="note">${ctx.t('app.storageWarning')}</p>` : ''}
        <main>${body}</main>
        ${tab ? tabBar(ctx, tab, icons) : ''}
      </div>
      ${alert ? crisisOverlay(ctx) : ''}`;
  }

  updated() {
    const alertId = this._controller?.state.alert?.eventId || null;
    if (alertId !== this._alertShown) {
      const opened = !!alertId;
      this._alertShown = alertId;
      if (opened) {
        this.renderRoot.querySelector('#crisis-title')?.focus();
        return;
      }
      this.renderRoot.querySelector('main h1')?.focus({ preventScroll: true });
    }
    const focusSel = this._ui.focus;
    if (focusSel) {
      this._ui.focus = null;
      this.renderRoot.querySelector(focusSel)?.focus();
    }
    if (this._routeChanged) {
      this._routeChanged = false;
      this.renderRoot.querySelector('main h1')?.focus({ preventScroll: true });
      const r = this.getBoundingClientRect();
      if (r.top < 0) this.scrollIntoView({ block: 'start' });
    }
    if (this.manageTitle && this._controller?.state.status !== 'loading') {
      const h1 = this.renderRoot.querySelector('main h1')?.textContent?.trim();
      const name = this._controller.t('app.name');
      const title = h1 ? `${h1} · ${name}` : name;
      if (document.title !== title) document.title = title;
    }
  }
}
