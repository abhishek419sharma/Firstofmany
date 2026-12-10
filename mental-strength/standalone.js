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

// The Android app has its files built in, so it needs no service worker.
if ('serviceWorker' in navigator && !window.MSAndroid) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('./sw.js')
      .catch((err) => console.warn('[mental-strength] Offline support unavailable:', err?.message || err));
  });
}
