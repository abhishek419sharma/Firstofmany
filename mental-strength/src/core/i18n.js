// Interface text lookup: t('help.title'), t('help.call', { number: '14416' }).
// FALLBACK_UI covers the error and help screens, so they work even if ui.json can't load.

export const FALLBACK_UI = {
  app: {
    name: 'Mental Strength',
    loading: 'Loading…',
    sos: 'SOS',
    sosLabel: 'SOS: get help now',
    settings: 'Settings',
    back: 'Back',
    home: 'Today',
    loadError: "The app couldn’t load. Check your connection and try again.",
    retry: 'Try again',
  },
  disclaimer: {
    short: "An educational tool, not therapy or medical advice. If you’re in danger, call {emergency} or your local emergency number.",
    shortNoNumber: "An educational tool, not therapy or medical advice. If you’re in danger, call your local emergency number.",
  },
  help: {
    title: 'Get help now',
    lead: "You don’t have to handle this alone. Talking to someone can help, even if you’re not sure what to say.",
    emergencyTitle: 'In danger right now?',
    emergencyBody: 'If you might act on thoughts of harming yourself, or someone is in danger, call emergency services.',
    emergencyCall: 'Call {number}',
    emergencyNone: 'Call your local emergency number.',
    linesTitle: 'Talk to someone',
    call: 'Call {number}',
    callAlt: 'Or call {number}',
    text: 'Text {number}',
    website: 'Website',
    opensNewTab: '(opens in a new tab)',
    trustedTitle: 'Someone you trust',
    trustedCall: 'Call {name}',
    countryLabel: 'Helplines for',
    elsewhere: 'Somewhere else? Find a helpline in your country at',
    verified: 'Numbers checked on {date}.',
    safe: "I’m safe for now",
  },
};

function lookup(obj, key) {
  let v = obj;
  for (const part of key.split('.')) {
    if (v == null || typeof v !== 'object') return undefined;
    v = v[part];
  }
  return v;
}

function fill(s, vars) {
  if (!vars) return s;
  return s.replace(/\{(\w+)\}/g, (m, name) => (vars[name] != null ? String(vars[name]) : m));
}

const plural = new Intl.PluralRules('en');

/**
 * Text values can be plain strings, lists, or plural forms chosen by vars.n:
 * { "one": "{n} day", "other": "{n} days" }, with an optional "zero" form for n = 0.
 */
export function createT(ui) {
  return function t(key, vars) {
    let v = ui ? lookup(ui, key) : undefined;
    if (v === undefined) v = lookup(FALLBACK_UI, key);
    if (v === undefined) return key;
    if (v && typeof v === 'object' && !Array.isArray(v) && typeof v.other === 'string' && Number.isFinite(vars?.n)) {
      v = (vars.n === 0 && typeof v.zero === 'string' ? v.zero : v[plural.select(vars.n)]) ?? v.other;
    }
    if (typeof v === 'string') return fill(v, vars);
    if (Array.isArray(v)) return v.map((x) => (typeof x === 'string' ? fill(x, vars) : x));
    return v;
  };
}
