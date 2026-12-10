import { LitElement, html } from '../vendor/lit.js';
import { styles } from './ui/styles.js';
import { icons } from './ui/icons.js';
import { progressBar, linkTo } from './ui/parts.js';
import { Controller } from './controller.js';
import { Router, matchRoute } from './core/router.js';
import { resumePath, isStepAllowed, previousStep, progressOf } from './core/onboarding.js';
import { VERSION } from './core/version.js';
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
import { todayScreen } from './screens/home.js';
import { helpScreen } from './screens/help.js';
import { settingsScreen } from './screens/settings.js';

/**
 * <mental-strength-app base-path="#/mind" region="IN">
 *
 * Attributes: base-path (hash prefix, default "#"), region (suggested country code),
 * routing ("hash" or "memory"), content-url (folder with the JSON content), theme ("light"/"dark"),
 * install-prompt (show install help; set by the standalone page), manage-title (update document.title).
 * Property: storage (an adapter object; see src/core/db.js).
 * Events (bubble, composed, never carry user text): ms:ready, ms:navigate.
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
      queueMicrotask(() => this._router.navigate(redirect, { replace: true }));
      return this._frame(ctx, html`<p class="muted" role="status">${ctx.t('app.loading')}</p>`);
    }
    return this._frame(ctx, this._screen(ctx));
  }

  _screen(ctx) {
    const { name, params } = this._route;
    const n = Number(params.n);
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
    let left;
    if (onboarding) {
      const prev = previousStep(route.path, c.assessment, c.state.draft);
      left = prev
        ? html`<button class="icon-btn" aria-label=${t('app.back')} @click=${() => ctx.nav(prev, { replace: true })}>
            ${icons.back()}
          </button>`
        : this._brand(ctx, false);
    } else if (['help', 'settings', 'results', 'notFound'].includes(route.name)) {
      left = html`<button class="icon-btn" aria-label=${t('app.back')} @click=${() => ctx.back(this.homePath())}>
        ${icons.back()}
      </button>`;
    } else {
      left = this._brand(ctx, ready && c.onboarded);
    }
    const showGear = ready && c.onboarded && route.name !== 'settings';
    const progress = onboarding && route.name !== 'welcome' ? progressOf(route.path, c.assessment, c.state.draft) : null;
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

  _brand(ctx, link) {
    const name = ctx.t('app.name');
    if (link) {
      return html`<a class="brand" href=${ctx.href('/today')} @click=${ctx.link('/today')}>${icons.mark()}<span>${name}</span></a>`;
    }
    return html`<span class="brand">${icons.mark()}<span>${name}</span></span>`;
  }

  _frame(ctx, body) {
    const c = this._controller;
    return html`<div class="app">
      ${this._topbar(ctx)}
      ${c.state.storageKind === 'memory' && c.state.status === 'ready'
        ? html`<p class="banner" role="note">${ctx.t('app.storageWarning')}</p>`
        : ''}
      <main>${body}</main>
    </div>`;
  }

  updated() {
    const focusSel = this._ui.focus;
    if (focusSel) {
      this._ui.focus = null;
      this.renderRoot.querySelector(focusSel)?.focus();
    }
    if (this._routeChanged) {
      this._routeChanged = false;
      this.renderRoot.querySelector('h1')?.focus({ preventScroll: true });
      const r = this.getBoundingClientRect();
      if (r.top < 0) this.scrollIntoView({ block: 'start' });
    }
    if (this.manageTitle && this._controller?.state.status !== 'loading') {
      const h1 = this.renderRoot.querySelector('h1')?.textContent?.trim();
      const name = this._controller.t('app.name');
      const title = h1 ? `${h1} · ${name}` : name;
      if (document.title !== title) document.title = title;
    }
  }
}
