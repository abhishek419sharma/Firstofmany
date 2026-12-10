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
import {
  settingsScreen,
  remindersScreen,
  journeySettingsScreen,
  helpSettingsScreen,
  displayScreen,
  aboutScreen,
} from './screens/settings.js';
import { dataScreen, restoreStartScreen } from './screens/data.js';
import { lockScreen, lockSettingsScreen } from './screens/lock.js';
import { againScreen } from './screens/again.js';
import { toolsScreen } from './screens/tools.js';
import { sosScreen, breatheScreen, groundScreen, unhookScreen } from './screens/sos.js';
import { WIZARDS, stepAllowed, resumeStep, previousStep as previousToolStep, stepProgress } from './screens/steps.js';
import { decoderScreen, decoderStepScreen, decodeScreen } from './screens/decoder.js';
import { thoughtListScreen, thoughtStepScreen, thoughtRecordScreen } from './screens/thought.js';
import { rejectionsScreen, askFormScreen, askScreen } from './screens/rejections.js';
import { ladderScreen, rungScreen, rungFormScreen, climbScreen } from './screens/ladder.js';
import { plansScreen, planKindsScreen, planFormScreen, planScreen } from './screens/plans.js';
import { progressScreen, courageScreen, courageNoteScreen } from './screens/progress.js';
import { supportScreen } from './screens/support.js';

// Screens that belong to a day of the journey (/day/:n/...).
const DAY_ROUTES = new Set(['day', 'dayIntro', 'learn', 'reflect', 'act', 'letter', 'checkIn', 'dayDone', 'lookBack']);
const RETEST_STEPS = new Set(['retestItem', 'retestWellbeing', 'retestWellbeingItem']);
// The step-by-step tools: one route per step.
const TOOL_STEPS = { decoderStep: WIZARDS.decoder, thoughtStep: WIZARDS.thought };
// SOS works from the very first screen, before setup is finished.
const SOS_ROUTES = new Set(['sos', 'sosBreathe', 'sosGround', 'sosUnhook']);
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
  tools: 'tools',
  decoder: 'tools',
  decodeEntry: 'tools',
  thoughtList: 'tools',
  thoughtEntry: 'tools',
  rejections: 'tools',
  askEntry: 'tools',
  ladder: 'tools',
  rung: 'tools',
  plans: 'tools',
  planEntry: 'tools',
  progress: 'progress',
  courage: 'progress',
};
// Top-level screens show the app name instead of a Back button.
const TOP_LEVEL = new Set(['today', 'journal', 'tools', 'progress', 'library', 'research', 'feelings', 'away', 'dayDone']);
// The screens inside Settings.
const SETTINGS_SCREENS = {
  settingsReminders: remindersScreen,
  settingsJourney: journeySettingsScreen,
  settingsHelp: helpSettingsScreen,
  settingsDisplay: displayScreen,
  settingsLock: lockSettingsScreen,
  settingsData: dataScreen,
  settingsAbout: aboutScreen,
};

/**
 * <mental-strength-app base-path="#/mind" region="IN">
 *
 * Attributes: base-path (hash prefix, default "#"), region (suggested country code),
 * routing ("hash" or "memory"), content-url (folder with the JSON content), theme ("light"/"dark"),
 * install-prompt (show install help; set by the standalone page), manage-title (update document.title),
 * testing-tools (show the tools that move the app's clock; for trying the journey, not for release).
 * Property: storage (an adapter object; see src/core/db.js). Method: lockNow() (when the app lock is on).
 * Events (bubble, composed, never carry user text): ms:ready, ms:navigate, ms:day-complete.
 * See docs/EMBEDDING.md.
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
    testingTools: { type: Boolean, attribute: 'testing-tools' },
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
    this.testingTools = false;
    this._status = null;
    this._hiddenAt = null;
    this._onVisibility = () => this._visibilityChanged();
  }

  // ---------- lifecycle ----------

  connectedCallback() {
    super.connectedCallback();
    if (!this._controller) {
      this._controller = new Controller({
        storage: this.storage,
        contentUrl: this.contentUrl,
        region: this.region,
        testingTools: !!this.testingTools,
      });
      this._controller.addEventListener('change', () => this.requestUpdate());
      // Hosts can react to progress (e.g. their own streaks) without seeing anything the person wrote.
      this._controller.addEventListener('day-complete', (e) => this._emit('ms:day-complete', e.detail));
      this.retry();
    }
    this._router = new Router({ mode: this.routing, base: this.basePath, onChange: (p) => this._onRoute(p) });
    this._router.start();
    globalThis.document?.addEventListener('visibilitychange', this._onVisibility);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._router?.stop();
    this._cleanup();
    globalThis.document?.removeEventListener('visibilitychange', this._onVisibility);
  }

  // ---------- app lock ----------

  /** Locks the app now, if the app lock is on: unsaved writing is saved first. */
  async lockNow() {
    const c = this._controller;
    if (!c?.state.lock || c.state.status !== 'ready') return;
    this._cleanup();
    this._ui = {};
    await c.lock();
  }

  /** Locks after the chosen time away from the app (or straight away, if that's the choice). */
  _visibilityChanged() {
    const c = this._controller;
    if (!c?.state.lock || c.state.status !== 'ready') {
      this._hiddenAt = null;
      return;
    }
    const minutes = c.state.lock.autoLockMinutes;
    if (document.visibilityState === 'hidden') {
      this._hiddenAt = Date.now();
      if (!minutes) this.lockNow();
      return;
    }
    const away = this._hiddenAt == null ? 0 : Date.now() - this._hiddenAt;
    this._hiddenAt = null;
    if (away >= minutes * 60000) this.lockNow();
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
      const locked = c.state.status === 'locked';
      this._emit('ms:ready', {
        version: VERSION,
        ok: c.state.status === 'ready' || locked,
        locked,
        onboarded: locked ? null : c.onboarded,
      });
    }
  }

  _emit(type, detail) {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }

  // ---------- routing ----------

  _guard(route) {
    const c = this._controller;
    // Help, in every form, never waits for setup.
    if (route.name === 'help' || route.name === 'support' || route.name === 'notFound' || SOS_ROUTES.has(route.name)) return null;
    const a = c.assessment;
    // A backup can be restored before setting anything up (on a new phone, say). Once restored, Today opens.
    if (route.name === 'startRestore' && !c.onboarded) return null;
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
      if (c.latestCheck()) return null;
      return retestKind(c) ? '/retest' : '/today';
    }
    if (name === 'again') return c.canGoAgain() ? null : '/settings/journey';
    if (name === 'retest' || RETEST_STEPS.has(name)) {
      const kind = retestKind(c);
      if (!kind) return '/today';
      if (name === 'retest') return null;
      const r = c.state.retest;
      if (!r || r.kind !== kind) return '/retest';
      if (!retestStepAllowed(route.path, c.assessment, r)) return retestResume(c.assessment, r) || '/retest';
    }
    return this._toolGuard(route);
  }

  /** Tool screens for records that exist, and steps you've reached. */
  _toolGuard(route) {
    const c = this._controller;
    const { name, params } = route;
    const wizard = TOOL_STEPS[name];
    if (wizard) {
      const n = Number(params.n);
      return String(n) === params.n && stepAllowed(c, wizard, n) ? null : resumeStep(c, wizard);
    }
    const has = (list) => list.some((x) => x.id === params.id);
    if (name === 'decodeEntry') return has(c.state.decodes) ? null : '/tools/decoder';
    if (name === 'thoughtEntry') return has(c.state.thoughtRecords) ? null : '/tools/thought-record';
    if (name === 'askEntry' || name === 'askEdit') return has(c.state.asks) ? null : '/tools/rejections';
    if (name === 'askNewIdea') return c.content.asks.ideas.some((i) => i.id === params.idea) ? null : '/tools/rejections/new';
    if (name === 'rung' || name === 'rungEdit' || name === 'climb') return c.rung(params.id) ? null : '/tools/ladder';
    if (name === 'planNew' || name === 'planNewDay') {
      const kind = params.kind !== 'ladder' && c.planKind(params.kind);
      if (!kind) return '/tools/plans/new';
      let dayNumber = null;
      if (name === 'planNewDay') {
        const day = c.dayByNumber(params.n);
        const reached = day && String(day.day) === params.n && dayStatus(day, c.journey(), c.state.progress) !== 'locked';
        if (!reached) return `/tools/plans/new/${params.kind}`;
        dayNumber = day.day;
      }
      // One card per day for most kinds; a single card overall for the rest. Open what's there.
      const existing = dayNumber ? c.planFor(params.kind, dayNumber) : kind.single ? c.plansOfKind(params.kind)[0] : null;
      return existing ? `/tools/plans/${existing.id}/edit` : null;
    }
    if (name === 'planEntry' || name === 'planEdit') {
      const p = c.planById(params.id);
      return p && p.kind !== 'ladder' && c.planKind(p.kind) ? null : '/tools/plans';
    }
    if (name === 'courageNote') return c.courageLog().some((e) => e.key === params.key) ? null : '/progress/courage';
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
      this._cleanup();
      this._ui = {};
      // Move focus to the new heading after real navigation, not on first load (hosts keep their focus).
      this._routeChanged = this.hasUpdated && !this._initializing;
      if (changed) this._emit('ms:navigate', { path: route.path });
    }
    this.requestUpdate();
  }

  /** Stops a screen's timers (and saves its unsaved writing) as you leave it. */
  _cleanup() {
    const done = this._ui.cleanup;
    this._ui.cleanup = null;
    try {
      done?.();
    } catch {
      /* leaving the screen must always work */
    }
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
    const ui = this._ui;
    const ctx = {
      c,
      t: c.t,
      host: this,
      route: this._route,
      ui,
      locale: globalThis.navigator?.language,
      // A screen's late callbacks (a save finishing after you've moved on) only touch its own state.
      setUi: (patch) => {
        Object.assign(ui, patch);
        if (ui === this._ui) this.requestUpdate();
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
    // Locked: everything personal stays sealed until the passphrase is entered.
    if (c.state.status === 'locked') return this._frame(ctx, lockScreen(ctx));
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

  _find(list, id) {
    return this._controller.state[list].find((x) => x.id === id);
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
    if (SETTINGS_SCREENS[name]) return SETTINGS_SCREENS[name](ctx);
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
      case 'startRestore':
        return restoreStartScreen(ctx);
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
      case 'tools':
        return toolsScreen(ctx);
      case 'decoder':
        return decoderScreen(ctx);
      case 'decoderStep':
        return decoderStepScreen(ctx, n);
      case 'decodeEntry':
        return decodeScreen(ctx, this._find('decodes', params.id));
      case 'thoughtList':
        return thoughtListScreen(ctx);
      case 'thoughtStep':
        return thoughtStepScreen(ctx, n);
      case 'thoughtEntry':
        return thoughtRecordScreen(ctx, this._find('thoughtRecords', params.id));
      case 'rejections':
        return rejectionsScreen(ctx);
      case 'askNew':
        return askFormScreen(ctx);
      case 'askNewIdea':
        return askFormScreen(ctx, { idea: ctx.c.content.asks.ideas.find((i) => i.id === params.idea) });
      case 'askEntry':
        return askScreen(ctx, this._find('asks', params.id));
      case 'askEdit':
        return askFormScreen(ctx, { ask: this._find('asks', params.id) });
      case 'ladder':
        return ladderScreen(ctx);
      case 'rungNew':
        return rungFormScreen(ctx);
      case 'rung':
        return rungScreen(ctx, ctx.c.rung(params.id));
      case 'rungEdit':
        return rungFormScreen(ctx, ctx.c.rung(params.id));
      case 'climb':
        return climbScreen(ctx, ctx.c.rung(params.id));
      case 'plans':
        return plansScreen(ctx);
      case 'planKinds':
        return planKindsScreen(ctx);
      case 'planNew':
        return planFormScreen(ctx, { kindId: params.kind });
      case 'planNewDay':
        return planFormScreen(ctx, { kindId: params.kind, day: ctx.c.dayByNumber(n) });
      case 'planEntry':
        return planScreen(ctx, ctx.c.planById(params.id));
      case 'planEdit': {
        const plan = ctx.c.planById(params.id);
        return planFormScreen(ctx, { kindId: plan.kind, plan });
      }
      case 'sos':
        return sosScreen(ctx);
      case 'sosBreathe':
        return breatheScreen(ctx);
      case 'sosGround':
        return groundScreen(ctx);
      case 'sosUnhook':
        return unhookScreen(ctx);
      case 'progress':
        return progressScreen(ctx);
      case 'courage':
        return courageScreen(ctx);
      case 'courageNote':
        return courageNoteScreen(ctx, params.key);
      case 'support':
        return supportScreen(ctx);
      case 'results':
        return resultsScreen(ctx, { onboarding: false });
      case 'help':
        return helpScreen(ctx);
      case 'settings':
        return settingsScreen(ctx);
      case 'again':
        return againScreen(ctx);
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
    const wizard = ready && c.onboarded ? TOOL_STEPS[route.name] : null;
    const step = Number(route.params.n);
    let left;
    if (wizard) {
      // Back goes to the previous step, or out of the tool from the first one.
      const prev = previousToolStep(wizard, step);
      left = this._backButton(ctx, () => (prev ? ctx.nav(prev, { replace: true }) : ctx.back(this._backFallback(route))));
    } else if (onboarding) {
      const prev = route.name === 'startRestore' ? '/start' : previousStep(route.path, c.assessment, c.state.draft);
      left = prev ? this._backButton(ctx, () => ctx.nav(prev, { replace: true })) : this._brand(ctx, false);
    } else if (retesting) {
      const prev = retestPrevious(route.path, c.assessment, c.state.retest) || '/retest';
      left = this._backButton(ctx, () => ctx.nav(prev, { replace: true }));
    } else if (c.state.status === 'locked' && route.name === 'help') {
      // Back to the lock screen (it shows on every other screen while locked).
      left = this._backButton(ctx, () => ctx.back('/today'));
    } else if (!ready || TOP_LEVEL.has(route.name) || route.name === 'root') {
      left = this._brand(ctx, ready && c.onboarded);
    } else {
      const fallback = this._backFallback(route);
      left = this._backButton(ctx, () => ctx.back(fallback));
    }
    const showGear = ready && c.onboarded && !route.name.startsWith('settings');
    let progress = null;
    let progressLabel = t('app.progress');
    if (onboarding && route.name !== 'welcome' && route.name !== 'startRestore') {
      progress = progressOf(route.path, c.assessment, c.state.draft);
    }
    else if (retesting) progress = retestProgress(route.path, c.assessment, c.state.retest);
    else if (wizard) {
      progress = stepProgress(wizard, step);
      progressLabel = t('tools.progress');
    }
    // SOS opens the calming tools (with Get help now among them); help itself works even if loading failed.
    const sosPath = ready ? '/sos' : '/help';
    const showSos = route.name !== 'help' && route.name !== 'sos';
    return html`<header class="topbar">
      <div class="topbar-row">
        ${left}
        <span class="spacer"></span>
        ${showSos
          ? html`<a class="sos" href=${ctx.href(sosPath)} @click=${ctx.link(sosPath)} aria-label=${ready ? t('app.sosToolsLabel') : t('app.sosLabel')}
              >${t('app.sos')}</a
            >`
          : ''}
        ${showGear
          ? html`<a class="icon-btn" href=${ctx.href('/settings')} @click=${ctx.link('/settings')} aria-label=${t('app.settings')}
              >${icons.settings()}</a
            >`
          : ''}
      </div>
      ${progress != null ? progressBar(progress, progressLabel) : ''}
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
    const id = params.id;
    const tools = {
      decoder: '/tools',
      decoderStep: '/tools/decoder',
      decodeEntry: '/tools/decoder',
      thoughtList: '/tools',
      thoughtStep: '/tools/thought-record',
      thoughtEntry: '/tools/thought-record',
      rejections: '/tools',
      askNew: '/tools/rejections',
      askNewIdea: '/tools/rejections',
      askEntry: '/tools/rejections',
      askEdit: `/tools/rejections/${id}`,
      ladder: '/tools',
      rungNew: '/tools/ladder',
      rung: '/tools/ladder',
      rungEdit: `/tools/ladder/${id}`,
      climb: `/tools/ladder/${id}`,
      plans: '/tools',
      planKinds: '/tools/plans',
      planNew: '/tools/plans/new',
      planNewDay: `/day/${params.n}/act`,
      planEntry: '/tools/plans',
      planEdit: `/tools/plans/${id}`,
      sosBreathe: '/sos',
      sosGround: '/sos',
      sosUnhook: '/sos',
      courage: '/progress',
      courageNote: '/progress/courage',
      support: this.homePath(),
      again: '/today',
    };
    if (SETTINGS_SCREENS[name]) return '/settings';
    return tools[name] || this.homePath();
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

  willUpdate() {
    const c = this._controller;
    if (!c) return;
    // Display settings, as attributes the styles follow. "system" leaves it to the device (or the host's theme).
    const d = c.state.display;
    const set = (name, value) => (value ? this.setAttribute(name, value) : this.removeAttribute(name));
    set('data-theme', d.theme === 'system' ? null : d.theme);
    set('data-text', d.text === 'standard' ? null : d.text);
    set('data-motion', d.motion === 'system' ? null : d.motion);
    // Locking or unlocking is like moving to a new screen: fresh screen state, focus on the heading.
    const status = c.state.status;
    if (this._status && status !== this._status && (status === 'locked' || this._status === 'locked')) {
      this._cleanup();
      this._ui = {};
      this._routeChanged = this.hasUpdated;
    }
    this._status = status;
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
