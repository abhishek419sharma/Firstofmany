import { test } from 'node:test';
import assert from 'node:assert/strict';
import { normalizeBase, hashToPath, pathToHash, matchRoute, Router } from '../../src/core/router.js';

test('base paths are normalised to a hash prefix', () => {
  assert.equal(normalizeBase(), '#');
  assert.equal(normalizeBase(''), '#');
  assert.equal(normalizeBase('#/'), '#');
  assert.equal(normalizeBase('#/mind/'), '#/mind');
  assert.equal(normalizeBase('mind'), '#/mind');
  assert.equal(normalizeBase('/mind'), '#/mind');
  assert.equal(normalizeBase('#mind'), '#/mind');
});

test('hashes map to module paths under the base', () => {
  assert.equal(hashToPath('', '#'), '/');
  assert.equal(hashToPath('#/today', '#'), '/today');
  assert.equal(hashToPath('#/today/', '#'), '/today');
  assert.equal(hashToPath('#/mind', '#/mind'), '/');
  assert.equal(hashToPath('#/mind/start/check/3', '#/mind'), '/start/check/3');
  assert.equal(hashToPath('#/home', '#/mind'), null, 'host routes are not ours');
  assert.equal(hashToPath('#/minder', '#/mind'), null, 'prefix must end at a slash');
});

test('paths map back to hashes', () => {
  assert.equal(pathToHash('/today', '#'), '#/today');
  assert.equal(pathToHash('/', '#'), '#/');
  assert.equal(pathToHash('/today', '#/mind'), '#/mind/today');
  assert.equal(pathToHash('/', '#/mind'), '#/mind');
});

test('routes match with params', () => {
  assert.deepEqual(matchRoute('/start/check/7'), { name: 'check', params: { n: '7' }, path: '/start/check/7' });
  assert.equal(matchRoute('/start/wellbeing').name, 'wellbeing');
  assert.equal(matchRoute('/start/wellbeing/2').name, 'wellbeingItem');
  assert.equal(matchRoute('/help').name, 'help');
  assert.equal(matchRoute('/nope').name, 'notFound');
  assert.equal(matchRoute('/').name, 'root');
});

test('memory routing keeps its own history', () => {
  const seen = [];
  const r = new Router({ mode: 'memory', onChange: (p) => seen.push(p) });
  r.start();
  r.navigate('/start');
  r.navigate('/help');
  assert.equal(r.canGoBack, true);
  r.back('/today');
  assert.equal(r.path, '/start');
  r.navigate('/start/consent', { replace: true });
  r.back('/today');
  assert.equal(r.path, '/');
  r.back('/today');
  assert.equal(r.path, '/today', 'falls back when there is nowhere to go back to');
  assert.deepEqual(seen, ['/', '/start', '/help', '/start', '/start/consent', '/', '/today']);
});

/** A minimal window with location.hash, history and events. */
function fakeWindow(hash = '') {
  const listeners = {};
  const entries = [{ hash, state: null }];
  let index = 0;
  const win = {
    location: {
      get hash() {
        return entries[index].hash;
      },
      set hash(h) {
        entries.splice(index + 1);
        entries.push({ hash: h, state: null });
        index++;
        fire('hashchange');
      },
    },
    history: {
      get state() {
        return entries[index].state;
      },
      pushState(state, _t, url) {
        entries.splice(index + 1);
        entries.push({ hash: url, state });
        index++;
      },
      replaceState(state, _t, url) {
        entries[index] = { hash: url, state };
      },
      back() {
        if (index > 0) {
          index--;
          fire('popstate');
          fire('hashchange');
        }
      },
    },
    addEventListener: (t, fn) => (listeners[t] ||= []).push(fn),
    removeEventListener: (t, fn) => (listeners[t] = (listeners[t] || []).filter((f) => f !== fn)),
  };
  function fire(t) {
    for (const fn of listeners[t] || []) fn();
  }
  return win;
}

test('hash routing pushes, replaces and goes back without duplicates', () => {
  const win = fakeWindow('#/mind');
  const seen = [];
  const r = new Router({ base: '#/mind', win, onChange: (p) => seen.push(p) });
  r.start();
  assert.equal(r.path, '/');
  r.navigate('/start', { replace: true });
  assert.equal(win.location.hash, '#/mind/start');
  assert.equal(r.canGoBack, false);
  r.navigate('/help');
  assert.equal(win.location.hash, '#/mind/help');
  assert.equal(r.canGoBack, true);
  r.back('/today');
  assert.equal(win.location.hash, '#/mind/start');
  assert.deepEqual(seen, ['/', '/start', '/help', '/start']);
  r.back('/today');
  assert.equal(win.location.hash, '#/mind/today', 'replaced with the fallback');
});

test('a host route keeps showing the last module path', () => {
  const win = fakeWindow('#/mind/today');
  const r = new Router({ base: '#/mind', win, onChange: () => {} });
  r.start();
  win.location.hash = '#/home';
  assert.equal(r.path, '/today');
});
