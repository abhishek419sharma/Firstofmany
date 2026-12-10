// Routing under a prefix the host chooses, e.g. base "#/mind" gives "#/mind/today".
// Hash mode follows the address bar; memory mode keeps routes inside the module
// for hosts that own the URL.

export const ROUTES = [
  ['/', 'root'],
  ['/start', 'welcome'],
  ['/start/consent', 'consent'],
  ['/start/how', 'how'],
  ['/start/check/:n', 'check'],
  ['/start/wellbeing', 'wellbeing'],
  ['/start/wellbeing/:n', 'wellbeingItem'],
  ['/start/note', 'note'],
  ['/start/results', 'startResults'],
  ['/start/rhythm', 'rhythm'],
  ['/start/restore', 'startRestore'],
  ['/today', 'today'],
  ['/journey', 'journey'],
  ['/welcome-back', 'away'],
  ['/day/:n', 'day'],
  ['/day/:n/intro', 'dayIntro'],
  ['/day/:n/learn', 'learn'],
  ['/day/:n/reflect', 'reflect'],
  ['/day/:n/act', 'act'],
  ['/day/:n/letter', 'letter'],
  ['/day/:n/check-in', 'checkIn'],
  ['/day/:n/done', 'dayDone'],
  ['/day/:n/look-back', 'lookBack'],
  ['/retest', 'retest'],
  ['/retest/check/:n', 'retestItem'],
  ['/retest/wellbeing', 'retestWellbeing'],
  ['/retest/wellbeing/:n', 'retestWellbeingItem'],
  ['/retest/results', 'retestResults'],
  // Routes match in order: "new" must come before ":id".
  ['/journal', 'journal'],
  ['/journal/new', 'journalNew'],
  ['/journal/new/:n', 'journalNewDay'],
  ['/journal/:id', 'journalEntry'],
  ['/journal/:id/edit', 'journalEdit'],
  ['/library', 'library'],
  ['/library/research', 'research'],
  ['/library/research/:id', 'researchEntry'],
  ['/library/day/:n', 'libraryDay'],
  ['/library/feelings', 'feelings'],
  ['/tools', 'tools'],
  ['/tools/decoder', 'decoder'],
  ['/tools/decoder/step/:n', 'decoderStep'],
  ['/tools/decoder/:id', 'decodeEntry'],
  ['/tools/thought-record', 'thoughtList'],
  ['/tools/thought-record/step/:n', 'thoughtStep'],
  ['/tools/thought-record/:id', 'thoughtEntry'],
  ['/tools/rejections', 'rejections'],
  ['/tools/rejections/new', 'askNew'],
  ['/tools/rejections/new/:idea', 'askNewIdea'],
  ['/tools/rejections/:id', 'askEntry'],
  ['/tools/rejections/:id/edit', 'askEdit'],
  ['/tools/ladder', 'ladder'],
  ['/tools/ladder/new', 'rungNew'],
  ['/tools/ladder/:id', 'rung'],
  ['/tools/ladder/:id/edit', 'rungEdit'],
  ['/tools/ladder/:id/climb', 'climb'],
  ['/tools/plans', 'plans'],
  ['/tools/plans/new', 'planKinds'],
  ['/tools/plans/new/:kind', 'planNew'],
  ['/tools/plans/new/:kind/:n', 'planNewDay'],
  ['/tools/plans/:id', 'planEntry'],
  ['/tools/plans/:id/edit', 'planEdit'],
  ['/sos', 'sos'],
  ['/sos/breathe', 'sosBreathe'],
  ['/sos/ground', 'sosGround'],
  ['/sos/unhook', 'sosUnhook'],
  ['/progress', 'progress'],
  ['/progress/courage', 'courage'],
  ['/progress/courage/:key', 'courageNote'],
  ['/support', 'support'],
  ['/results', 'results'],
  ['/help', 'help'],
  ['/settings', 'settings'],
  ['/settings/reminders', 'settingsReminders'],
  ['/settings/journey', 'settingsJourney'],
  ['/settings/help', 'settingsHelp'],
  ['/settings/display', 'settingsDisplay'],
  ['/settings/lock', 'settingsLock'],
  ['/settings/data', 'settingsData'],
  ['/settings/about', 'settingsAbout'],
  ['/journey/again', 'again'],
];

/** "#", "#/mind", "mind" and "/mind/" all become a hash prefix without a trailing slash. */
export function normalizeBase(base) {
  let b = String(base ?? '#').trim();
  if (b === '' || b === '#' || b === '#/') return '#';
  if (!b.startsWith('#')) b = `#${b.startsWith('/') ? '' : '/'}${b}`;
  if (!b.startsWith('#/')) b = `#/${b.slice(1)}`;
  b = b.replace(/\/+$/, '');
  return b === '#' ? '#' : b;
}

/** The module path for a hash, or null if the hash belongs to the host. */
export function hashToPath(hash, base) {
  const b = normalizeBase(base);
  const h = String(hash || '').split('?')[0];
  if (b === '#') {
    if (h === '' || h === '#' || h === '#/') return '/';
    return h.startsWith('#/') ? cleanPath(h.slice(1)) : null;
  }
  if (h === b || h === `${b}/`) return '/';
  if (h.startsWith(`${b}/`)) return cleanPath(h.slice(b.length));
  return null;
}

export function pathToHash(path, base) {
  const b = normalizeBase(base);
  const p = cleanPath(path);
  return b === '#' ? `#${p}` : `${b}${p === '/' ? '' : p}`;
}

function cleanPath(p) {
  let s = `/${String(p || '').replace(/^\/+/, '')}`;
  s = s.replace(/\/{2,}/g, '/');
  if (s.length > 1) s = s.replace(/\/+$/, '');
  return s;
}

/** Match a path to a route name and its params, or { name: 'notFound' }. */
export function matchRoute(path) {
  const segs = cleanPath(path).split('/').filter(Boolean);
  for (const [pattern, name] of ROUTES) {
    const parts = pattern.split('/').filter(Boolean);
    if (parts.length !== segs.length) continue;
    const params = {};
    let ok = true;
    for (let i = 0; i < parts.length; i++) {
      if (parts[i].startsWith(':')) params[parts[i].slice(1)] = decodeURIComponent(segs[i]);
      else if (parts[i] !== segs[i]) {
        ok = false;
        break;
      }
    }
    if (ok) return { name, params, path: cleanPath(path) };
  }
  return { name: 'notFound', params: {}, path: cleanPath(path) };
}

export class Router {
  /**
   * @param {{ mode?: 'hash'|'memory', base?: string, onChange: (path: string) => void, win?: Window, initialPath?: string }} opts
   */
  constructor({ mode = 'hash', base = '#', onChange, win = globalThis.window, initialPath = '/' } = {}) {
    this.mode = mode === 'memory' ? 'memory' : 'hash';
    this.base = normalizeBase(base);
    this.onChange = onChange;
    this.win = win;
    this.stack = [cleanPath(initialPath)];
    this.lastPath = null;
    this._onPop = () => this._emit(false);
  }

  start() {
    if (this.mode === 'hash' && this.win) {
      this.win.addEventListener('hashchange', this._onPop);
      this.win.addEventListener('popstate', this._onPop);
    }
    this._emit(true);
  }

  stop() {
    if (this.mode === 'hash' && this.win) {
      this.win.removeEventListener('hashchange', this._onPop);
      this.win.removeEventListener('popstate', this._onPop);
    }
  }

  /** The current module path. A hash that isn't ours keeps the last path we showed. */
  get path() {
    if (this.mode === 'memory') return this.stack[this.stack.length - 1];
    const p = hashToPath(this.win?.location?.hash ?? '', this.base);
    return p ?? this.lastPath ?? '/';
  }

  href(path) {
    return this.mode === 'hash' ? pathToHash(path, this.base) : '#';
  }

  navigate(path, { replace = false } = {}) {
    const p = cleanPath(path);
    if (this.mode === 'memory') {
      if (replace) this.stack[this.stack.length - 1] = p;
      else this.stack.push(p);
      this._emit(true);
      return;
    }
    const h = this.win.history;
    const url = pathToHash(p, this.base);
    if (replace) {
      h.replaceState(h.state, '', url);
    } else if (this.win.location.hash !== url) {
      // Keep any state the host stored, and count how deep we are inside the module.
      const state = h.state && typeof h.state === 'object' ? h.state : {};
      h.pushState({ ...state, msDepth: (state.msDepth || 0) + 1 }, '', url);
    }
    this._emit(true);
  }

  /** Can back() return to an earlier screen of the module? */
  get canGoBack() {
    if (this.mode === 'memory') return this.stack.length > 1;
    return (this.win?.history?.state?.msDepth || 0) > 0;
  }

  /** Go back if we navigated here ourselves, otherwise replace with the fallback. */
  back(fallback = '/') {
    if (this.mode === 'memory') {
      if (this.stack.length > 1) {
        this.stack.pop();
        this._emit(true);
      } else this.navigate(fallback, { replace: true });
      return;
    }
    if (this.canGoBack) this.win.history.back();
    else this.navigate(fallback, { replace: true });
  }

  _emit(force) {
    const p = this.path;
    if (!force && p === this.lastPath) return;
    this.lastPath = p;
    this.onChange?.(p);
  }
}
