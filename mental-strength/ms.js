// Mental Strength: drop-in module entry.
//
//   <script type="module" src="mental-strength/ms.js"></script>
//   <mental-strength-app base-path="#/mind" region="IN"></mental-strength-app>
//
// or from code:
//
//   import { mount } from './mental-strength/ms.js';
//   const app = mount(document.querySelector('#mind'), { basePath: '#/mind', region: 'IN' });
//   app.unmount();
//
// See docs/EMBEDDING.md for every option.
import { MentalStrengthApp } from './src/app.js';
import { VERSION } from './src/core/version.js';

export const TAG = 'mental-strength-app';

if (!customElements.get(TAG)) customElements.define(TAG, MentalStrengthApp);

/**
 * Add the app inside a host element.
 * @param {HTMLElement} target
 * @param {{ basePath?: string, region?: string, routing?: 'hash'|'memory', contentUrl?: string,
 *           theme?: 'light'|'dark', storage?: object, testingTools?: boolean }} [options]
 * @returns {{ element: HTMLElement, unmount: () => void }}
 */
export function mount(target, options = {}) {
  if (!target) throw new Error('mount() needs a target element');
  unmount(target);
  const el = document.createElement(TAG);
  const attrs = { 'base-path': options.basePath, region: options.region, routing: options.routing,
    'content-url': options.contentUrl, theme: options.theme };
  for (const [name, value] of Object.entries(attrs)) if (value) el.setAttribute(name, value);
  // For trying the journey without waiting a day between lessons. Leave it off in a release.
  if (options.testingTools) el.setAttribute('testing-tools', '');
  // Storage must be set before the element is added to the page.
  if (options.storage) el.storage = options.storage;
  target.appendChild(el);
  return { element: el, unmount: () => unmount(target) };
}

/** Remove the app from a host element. Data stays on the device. */
export function unmount(target) {
  target?.querySelectorAll(TAG).forEach((el) => el.remove());
}

export { VERSION, MentalStrengthApp };
