# Mental Strength

A calm, research-based 60-day practice for becoming steadier under pressure: feeling emotions fully without being run by them, not taking criticism or rejection personally, recovering from setbacks, and acting on your values when it's uncomfortable.

It runs as an installable web app, and the same code drops into a bigger app as a Web Component. Everything a person enters stays on their device. The full plan is in [docs/PLAN.md](docs/PLAN.md).

**Status: Phase 1 of 5.** Built so far: first-run flow, the 20-statement baseline check, optional wellbeing questions, results, daily rhythm, the SOS button and the *Get help now* screen, settings (country, rhythm, trusted contact, delete everything), offline support and install. The daily journey, journal, tools, dashboard and reminders come in later phases.

> Mental Strength is an educational tool, not therapy, medical advice or a crisis service.

## Try it

It must be served over `http(s)`: opening `index.html` straight from disk (`file://`) won't work, because browsers block modules and data files there.

- **On GitHub Pages:** once this folder is on the branch Pages publishes, the app is at `https://<user>.github.io/Firstofmany/mental-strength/`, next to the Meal Planner.
- **On your computer:** from the repository root run `python3 -m http.server 8080` (or `node mental-strength/tests/e2e/serve.cjs 8080`), then open <http://localhost:8080/mental-strength/>.
- **Install on a phone:** on Android (Chrome), use the app's *Install* button or the browser menu's *Install app*. On iPhone, tap Share, then *Add to Home Screen*. This matters on iPhone, because Safari can clear data from websites that haven't been opened for a while; apps on the Home Screen keep theirs.

## Privacy

- No account, server, analytics, ads or third-party requests. Fonts are the device's own and the one library (Lit) is in `vendor/`.
- Data lives in the browser's IndexedDB database `mental-strength`, on this device only.
- *Settings → Delete all my data* removes the database and the app's cached files.
- The only outside addresses in the app are the helplines' own websites, opened only when tapped.

## Safety

- The disclaimer must be accepted during onboarding, and is repeated at the bottom of the help and settings screens.
- **SOS** is in the top bar of every screen. *Get help now* shows tap-to-call helplines for the chosen country, the emergency number, the person's trusted contact, and a link to findahelpline.com for other countries. It works while the app is loading, offline, and even if the content files fail to load (a copy of the numbers is built in).
- Helplines are in [content/en/helplines.json](content/en/helplines.json), with the date they were last checked. **Check every number against the service's own website before each release**, then update `verifiedOn` in that file and in `src/core/helplines.js`.
- The optional wellbeing questions are PHQ-2 and GAD-2 (standard wording, free to use). A score of 3 or more on either shows a gentle note suggesting a professional; it never says it's a diagnosis.
- The on-device crisis check for free text arrives with the daily journey (Phase 2), when free-text entries do.

## Embed it in another app

```html
<script type="module" src="mental-strength/ms.js"></script>
<mental-strength-app base-path="#/mind" region="IN"></mental-strength-app>
```

Or from code:

```js
import { mount } from './mental-strength/ms.js';

const app = mount(document.querySelector('#mind'), { basePath: '#/mind', region: 'IN' });
// later
app.unmount(); // data stays on the device
```

| Option (attribute) | Default | What it does |
| --- | --- | --- |
| `basePath` (`base-path`) | `#` | Hash prefix the module owns, e.g. `#/mind` gives `#/mind/today`. Other hashes are left to the host. |
| `routing` (`routing`) | `hash` | `memory` keeps routes inside the module, for hosts that control the URL. |
| `region` (`region`) | detected | Suggested country for helplines (`IN`, `US`, `CA`, `GB`, `IE`, `AU`, `NZ`, `OTHER`). The person confirms or changes it. |
| `contentUrl` (`content-url`) | `content/en/` next to `ms.js` | Where the JSON content files are. |
| `theme` (`theme`) | follows the device | `light` or `dark`. |
| `storage` (property only) | IndexedDB | An object with async `get(store, key)`, `getAll(store)`, `put(store, value)`, `delete(store, key)`, `clear(store)` and optionally `destroy()`. Set it before the element is added to the page. |

**Events** (they bubble out of the component and never include anything the person wrote):

- `ms:ready`, with `{ version, ok, onboarded }`
- `ms:navigate`, with `{ path }`
- `ms:day-complete` arrives with the daily journey

**Theming:** the component uses Shadow DOM, so styles don't leak in or out. Set any of these CSS variables on the element or a parent: `--ms-bg`, `--ms-surface`, `--ms-text`, `--ms-muted`, `--ms-line`, `--ms-accent`, `--ms-accent-strong`, `--ms-accent-soft`, `--ms-on-accent`, `--ms-sos`, `--ms-on-sos`, `--ms-meter`, `--ms-meter-track`, `--ms-font`, `--ms-font-display`, `--ms-radius`. If you set colours, set dark-mode values too (for example under your own `prefers-color-scheme: dark` rule), and keep text contrast at 4.5:1 or more.

See [examples/embed.html](examples/embed.html) for a working host page.

## Edit the content

All text lives in JSON files in [content/en/](content/en/), so it can be changed without touching code (GitHub's web editor is fine):

- `assessment.json`: the 20 baseline statements (5 per pillar, some reverse-worded), the answer scale, the score bands, and the wellbeing questions.
- `helplines.json`: helplines and emergency numbers by country.
- `safety.json`: when to suggest professional support, and the support messages.
- `ui.json`: every other piece of interface text.

After editing, run `npm run check` (or `node tests/check-content.js`) from this folder. It checks that each file is valid and complete, that the built-in helpline copy matches, that every file is listed for offline use, and that app code loads nothing from other sites.

## Tests

From this folder (`mental-strength/`), with Node 20 or later:

- `npm test`: logic tests (scores, routing, country detection, storage, onboarding) and the content check.
- `npm run e2e`: the whole first-run flow in a phone-sized Chromium, plus reload, resume, tap-to-call links, country changes, delete everything, offline use and embedding. Needs Playwright (`npm install --no-save playwright && npx playwright install chromium`). Set `MS_SHOTS=some/folder` to save screenshots.

## Layout

```
index.html, standalone.js   the installable page
ms.js                       the module: <mental-strength-app>, mount(), unmount()
manifest.webmanifest, sw.js, icons/
src/app.js                  the component: routing rules, top bar, screens
src/controller.js           state and actions (no UI, tested in Node)
src/core/                   storage, routing, scoring, onboarding steps, helplines, content, dates
src/screens/                onboarding, results, today, help, settings
src/ui/                     styles, icons, shared pieces
content/en/                 the JSON content
vendor/lit.js               Lit 3.3.3, bundled (BSD-3-Clause, see vendor/LICENSE-lit.txt)
tests/                      unit tests, content check, end-to-end tests
docs/PLAN.md                the approved plan
```

When you publish a change, bump `VERSION` in `src/core/version.js`, `sw.js` and `package.json` together (the content check makes sure they match), so installed copies refresh their offline files.
