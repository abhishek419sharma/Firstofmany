// The installable standalone page: loads the module, registers the service worker,
// and hands the browser's install prompt to the app.
import './ms.js';

const app = document.querySelector('mental-strength-app');

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  if (app) app.installEvent = e;
});
window.addEventListener('appinstalled', () => {
  if (app) app.installEvent = null;
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .catch((err) => console.warn('[mental-strength] Offline support unavailable:', err?.message || err));
  });
}
