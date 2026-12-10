# Embedding Mental Strength in another app

Mental Strength is a Web Component, `<mental-strength-app>`. The same code runs the installable app (`index.html`) and drops into a bigger web app. This guide is for the developer of that bigger app (the *host*).

- [1. Add it](#1-add-it)
- [2. Options](#2-options)
- [3. Routes](#3-routes)
- [4. Events](#4-events)
- [5. Locking from the host](#5-locking-from-the-host)
- [6. Storage](#6-storage)
- [7. Theming and display settings](#7-theming-and-display-settings)
- [8. Privacy and safety](#8-privacy-and-safety)
- [9. Offline, downloads and security headers](#9-offline-downloads-and-security-headers)
- [10. Versions and updates](#10-versions-and-updates)

A working host page with its own routes is in [examples/embed.html](../examples/embed.html), and `npm run e2e` tests it.

## 1. Add it

Copy the `mental-strength/` folder into your app's static files. The module needs:

- `ms.js`
- `src/`
- `vendor/` (Lit 3.3.3, about 9 KB gzipped, BSD-3-Clause)
- `content/` (or host the content elsewhere and set `content-url`)

`index.html`, `standalone.js`, `sw.js`, `manifest.webmanifest` and `icons/` are only for the standalone app. There's no build step and nothing to install.

Serve it over `http(s)`. Browsers block modules and data files opened from disk (`file://`). The app lock also needs a secure context (`https:`, or `localhost` while developing); anywhere else, Settings shows it as not available.

Then either add the element:

```html
<script type="module" src="/mental-strength/ms.js"></script>
<mental-strength-app base-path="#/mind" region="IN"></mental-strength-app>
```

or mount it from code:

```js
import { mount } from '/mental-strength/ms.js';

const app = mount(document.querySelector('#mind'), { basePath: '#/mind', region: 'IN' });
// Later, for example when the person leaves this part of your app:
app.unmount(); // the data stays on the device
```

`mount(target, options)` returns `{ element, unmount }`. It replaces a copy already inside `target`. `ms.js` also exports `unmount(target)`, `VERSION`, `TAG` (`'mental-strength-app'`) and the element class, `MentalStrengthApp`.

## 2. Options

| Attribute | `mount()` option | Default | What it does |
| --- | --- | --- | --- |
| `base-path` | `basePath` | `#` | The hash prefix the module owns. `#/mind` gives `#/mind/today`, `#/mind/journal` and so on. Other hashes are left to the host. |
| `routing` | `routing` | `hash` | `memory` keeps routes inside the module. See [Routes](#3-routes). |
| `region` | `region` | from the time zone | Suggested country for helplines: `IN`, `US`, `CA`, `GB`, `IE`, `AU`, `NZ` or `OTHER`. The person confirms or changes it during setup and in Settings. |
| `content-url` | `contentUrl` | `content/en/` next to `ms.js` | Where the JSON content files are. |
| `theme` | `theme` | follows the device | `light` or `dark`. The person's own choice in *Settings → Display* wins. |
| `testing-tools` | `testingTools` | off | Shows *Settings → Testing tools*, which move the app's clock so later days can be tried straight away. **For trying the journey only: leave it off in a release.** |
| `manage-title` | — | off | Updates `document.title` on each screen. Meant for the standalone page; a host normally manages its own title. |
| `install-prompt` | — | off | Shows help with installing the app. Standalone page only. |
| `storage` (property only) | `storage` | IndexedDB | Your own storage. See [Storage](#6-storage). |

The module reads `region`, `content-url`, `testing-tools` and `storage` once, when the element is first added to the page. It reads `base-path` and `routing` each time the element is added. Set them all before adding it. `theme` can change at any time.

## 3. Routes

With `routing="hash"`, the module owns every hash that starts with `base-path`, and follows the browser's Back and Forward buttons. Don't rewrite hashes under the base path. Paths below are relative to it: with `base-path="#/mind"`, `/sos` is `#/mind/sos`.

| Path | Screen |
| --- | --- |
| `/today` | Today: the day's lesson and steps. |
| `/sos` | The SOS menu: Breathe, Ground, Unhook and *Get help now*. |
| `/help` | *Get help now*: helplines for the person's country, the emergency number and their trusted contact. |
| `/support` | *Finding support*: a doctor, a counsellor or psychologist, or support through work or study. |
| `/journal`, `/tools`, `/progress`, `/library` | The other four tabs. |
| `/settings` | Settings. Each part has its own path: `/settings/reminders`, `/settings/journey`, `/settings/help`, `/settings/display`, `/settings/lock`, `/settings/data` and `/settings/about`. |

`/sos`, `/help` and `/support` open even before setup is finished; until then, every other path goes to the first-run flow. `/help` also opens while the app is locked, and even if the content files fail to load (it has a built-in copy of the helplines).

With `routing="memory"`, the address bar never changes and the module always starts on its first screen (Today, or the first-run flow). The module's own Back buttons still work, but the browser's Back button doesn't move between its screens. Use it when your app's router owns the whole URL.

## 4. Events

All events bubble and are composed, so they reach `document` from inside the Shadow DOM. **None carries anything the person wrote or answered.**

| Event | `detail` | When |
| --- | --- | --- |
| `ms:ready` | `{ version, ok, locked, onboarded }` | Once, after storage and content have loaded. If `ok` is `false`, the content didn't load: the module shows a *Try again* screen, and help still works. `locked` is `true` when the app lock is on and the person hasn't unlocked it yet; `onboarded` is then `null`, because it can't be read until they do. |
| `ms:navigate` | `{ path }` | After each screen change. `path` excludes the base path, e.g. `/today`. |
| `ms:day-complete` | `{ day, dayId }` | Once per day of the journey, the first time it's completed. For example, to add to the host's own streaks or rewards. |

```js
document.addEventListener('ms:day-complete', (e) => {
  console.log(`Day ${e.detail.day} done`);
});
```

## 5. Locking from the host

If the person turns on the app lock (*Settings → App lock*), the module locks itself after the time away they chose. A host can also lock it straight away, for example when the person signs out of the host app:

```js
document.querySelector('mental-strength-app').lockNow();
```

`lockNow()` saves any unsaved writing first. It does nothing when the lock is off or the app is already locked. While locked, the module shows only the unlock screen and *Get help now*, which the SOS button opens. The trusted contact is sealed with everything else, so *Get help now* shows the helplines and the emergency number until the app is unlocked.

## 6. Storage

By default everything is kept in the browser's IndexedDB database `mental-strength`, on the device. Where IndexedDB isn't available (some private-browsing modes), the module keeps data in memory only and logs a warning; nothing is kept after the page closes.

A host can supply its own storage, for example to keep this data with the rest of its own, or to sync it. Set the `storage` property (or the `mount()` option) **before** the element is added to the page:

```js
const el = document.createElement('mental-strength-app');
el.storage = myAdapter;
document.querySelector('#mind').append(el);
```

The adapter is an object with these async methods:

| Method | What it does |
| --- | --- |
| `get(store, key)` | Returns the record, or `undefined`. |
| `getAll(store)` | Returns every record in the store, as an array. |
| `put(store, value)` | Saves a record. Its key is a field of the record (see below). |
| `delete(store, key)` | Removes one record. |
| `clear(store)` | Removes every record in one store. |
| `destroy()` (optional) | Removes everything. *Delete all my data* calls it; without it, the module clears each store. |

The stores, with the field that holds each record's key:

| Store | Key | Holds |
| --- | --- | --- |
| `profile` | `id` | Settings and choices made during setup. |
| `assessments` | `id` | The 4C checks. |
| `dayProgress` | `dayId` | Progress through each day. |
| `checkIns` | `id` | Evening check-ins. |
| `journal` | `id` | Reflections, journal entries and the letter. |
| `thoughtRecords`, `decodes`, `asks`, `plans` | `id` | The tools and plan cards. |
| `streak` | `date` | Done, frozen and missed days. |
| `sos` | `id` | Which SOS exercise was used and for how long (never the words). |
| `safety` | `id` | That a support message was shown, and what the person chose (never the words). |
| `meta` | `key` | Everything else: drafts, display settings, the app lock and the date of the last backup. |

Records are plain, JSON-safe objects. Store copies, not the objects themselves (`structuredClone` works). Keep the store names and keys as they are: backups and future versions rely on them.

**With the app lock on**, the module seals every record before it reaches your adapter (AES-GCM with a 256-bit key that never leaves the device). Your adapter receives records shaped like `{ id: 'jr-…', sealed: { v, iv, data } }`. Only the key field is readable, so a host can store and sync the records but can't read them. The keys themselves are ids, day ids and dates, so they do show, for example, which days have progress saved. Two `meta` records stay readable, because the lock screen needs them:

- `lock`: the data key, sealed with the passphrase (PBKDF2, SHA-256, 600,000 iterations), plus the auto-lock time and the country code for the lock screen's helplines.
- `display`: colours, text size and motion.

The passphrase is never stored. If the person forgets it, nobody can recover the data, including the host.

## 7. Theming and display settings

The module uses Shadow DOM: your page's CSS doesn't reach inside, and its CSS doesn't leak out. To match your brand, set any of these CSS variables on the element or a parent:

| Variables | Used for |
| --- | --- |
| `--ms-bg`, `--ms-surface`, `--ms-text`, `--ms-muted`, `--ms-line` | Page, cards, text, secondary text, borders. |
| `--ms-accent`, `--ms-accent-strong`, `--ms-accent-soft`, `--ms-on-accent` | Buttons, links, selected choices, and text on the accent colour. |
| `--ms-sos`, `--ms-on-sos` | The SOS button and its text. |
| `--ms-meter`, `--ms-meter-track` | Score bars. |
| `--ms-chart-line`, `--ms-chart-dot` | The 7-day average line and each day's dot in the mood and confidence charts. |
| `--ms-warn-bg`, `--ms-warn-text` | Warnings, such as the one before turning on the app lock. |
| `--ms-font`, `--ms-font-display`, `--ms-radius` | Body font, heading font and corner radius. |

The module has its own light and dark colours. It follows the device's dark mode unless the `theme` attribute is set, and the person's choice in *Settings → Display* wins over both. A variable you set applies in both light and dark, so if you set colours, set dark ones too. The person's choice shows on the element as `data-theme="light"` or `data-theme="dark"` (no attribute means "match my device"):

```css
mental-strength-app {
  --ms-accent: #2456a6;
  --ms-accent-soft: #e6eefb;
}
@media (prefers-color-scheme: dark) {
  mental-strength-app:not([data-theme='light']) {
    --ms-accent: #9cbcf0;
    --ms-accent-soft: #1b2a44;
  }
}
mental-strength-app[data-theme='dark'] {
  --ms-accent: #9cbcf0;
  --ms-accent-soft: #1b2a44;
}
```

(If you set the `theme` attribute yourself, match `[theme='dark']:not([data-theme='light'])` instead of the media query.)

Keep text contrast at 4.5:1 or more in both modes. `--ms-chart-line` and `--ms-chart-dot` need 3:1 against `--ms-surface`, and should stay easy to tell apart, including for colour-blind readers.

*Settings → Display* also has **text size** (standard, large or larger) and **motion** (match my device, or reduce motion). They show on the element as `data-text="large"` or `"larger"` and `data-motion="reduce"`. The module sets these three attributes itself, so don't set them. Reduced motion also follows the device's own setting: it turns off animations, and the breathing exercise then shows the count only.

## 8. Privacy and safety

What the module does:

- Keeps everything on the device, or in your adapter. There's no account, server, analytics or advertising.
- Loads only its own files: the scripts, and the JSON content from `content-url`.
- Opens outside addresses only when the person taps them: helpline websites, findahelpline.com, and Google Calendar's *add a reminder* page. The Google Calendar links carry the reminder's name, description, times and time zone, and the address of the module's Today screen (the host page's address, without its query string).
- Makes backups, the readable copy and calendar files on the device. Nothing is uploaded.
- Never puts anything the person wrote into events, calendar reminders or links.

What it asks of a host:

- **Keep the SOS button reachable.** It's in the module's top bar on every screen. Don't cover it or hide that bar.
- **Keep the disclaimer.** The module is an educational tool, not therapy, medical advice or a crisis service. It says so during setup, on the help screens and in Settings.
- **Treat the data as sensitive.** If you supply storage, encrypt it at rest, don't log it, and don't use it for analytics or advertising. Tell people where it's kept. *Delete all my data* must really delete it (`destroy()`).
- **Keep the helplines current.** They're in `content/en/helplines.json`, with the date they were last checked. Check them against each service's own website before each release.
- **Leave `testing-tools` off** in a release.

## 9. Offline, downloads and security headers

**Offline.** The standalone app's service worker (`sw.js`) keeps the module's files for offline use. In a host, the module works offline only if your own service worker caches its files: everything listed in `PRECACHE` in `sw.js`, apart from the standalone files (`./`, `index.html`, `standalone.js`, `manifest.webmanifest` and `icons/`).

**Downloads.** Backups, the readable copy and calendar files are saved through an ordinary download link. Inside a sandboxed `<iframe>`, allow `allow-downloads`, plus `allow-popups` for the Google Calendar and helpline website links.

**Content Security Policy.** The module needs no inline scripts and no `eval`. The standalone page's policy, in `index.html`, works for the module too:

```
default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:;
font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'
```

If the content is on another origin, add it to `connect-src`.

## 10. Versions and updates

`VERSION` (exported by `ms.js`, and in `ms:ready`) is the module's version. To update, replace the whole folder. People's progress is saved against each lesson's `id`, which never changes once it has shipped, so it carries over.

Backups (*Settings → Your data*) record the app version that made them and the version of the backup format. The module restores any backup in a format it knows. It refuses one in a newer format, with a message asking the person to update the app first.

If you serve the module from your own service worker or CDN, make sure new versions reach people. The module fetches its content files with `cache: 'no-cache'`, so edited lessons show up straight away when online.
