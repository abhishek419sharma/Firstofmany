# Mental Strength

A calm, research-based 60-day practice for becoming steadier under pressure: feeling emotions fully without being run by them, not taking criticism or rejection personally, recovering from setbacks, and acting on your values when it's uncomfortable.

It runs as an installable web app, and the same code drops into a bigger app as a Web Component. Everything a person enters stays on their device. The full plan is in [docs/PLAN.md](docs/PLAN.md).

**Status: Phase 2 of 5.** Built so far:
- **Phase 1:** first-run flow, the 20-statement baseline check, optional wellbeing questions, results, daily rhythm, the SOS button and the *Get help now* screen, settings, offline support and install.
- **Phase 2:** the 60-day journey (6 phases, one lesson a day: Learn, Reflect, Act at Easy, Medium or Hard, and an evening check-in), streaks with freezes and a welcome back after missed days, the journey map, the Day 1 letter that opens on Day 60, the Day 30 and Day 60 checks with a before-and-after comparison, a basic journal, the Library (all lessons, 42 research entries, words for feelings), and the on-device check for worrying words or a very low mood.

The tools (Criticism Decoder, Rejection Challenge, Thought Record, Discomfort Ladder, plans), the SOS exercises, the dashboard and reminders come in Phases 3 to 5.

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
- **On-device check.** Reflections, journal entries, the letter and check-in notes are checked on the device for phrases that suggest crisis or severe distress (English, plus a starter list in Hindi and Hinglish that needs review by a native speaker). A mood of 2 or less does the same. A support message then covers the screen, with tap-to-call helplines, the emergency number and the trusted contact. What the person wrote is always saved first and never blocked. Only the fact that the message was shown, and what the person chose, is recorded; never the words. The phrase list is in `safety.json`. Phrase matching misses things and sometimes flags the wrong ones, so it's a safety net, not monitoring.
- **Suggesting support.** A gentle card on Today suggests talking to a professional when check-ins show a low mood on 5 of the last 7 days, when the support message has appeared twice in 14 days, or when the wellbeing answers reached the cut-off.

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
- `ms:day-complete`, with `{ day, dayId }`, once per completed day

**Theming:** the component uses Shadow DOM, so styles don't leak in or out. Set any of these CSS variables on the element or a parent: `--ms-bg`, `--ms-surface`, `--ms-text`, `--ms-muted`, `--ms-line`, `--ms-accent`, `--ms-accent-strong`, `--ms-accent-soft`, `--ms-on-accent`, `--ms-sos`, `--ms-on-sos`, `--ms-meter`, `--ms-meter-track`, `--ms-font`, `--ms-font-display`, `--ms-radius`. If you set colours, set dark-mode values too (for example under your own `prefers-color-scheme: dark` rule), and keep text contrast at 4.5:1 or more.

See [examples/embed.html](examples/embed.html) for a working host page.

## Edit the content

All text lives in JSON files in [content/en/](content/en/), so it can be changed without touching code (GitHub's web editor is fine):

- `assessment.json`: the 20 baseline statements (5 per pillar, some reverse-worded), the answer scale, the score bands, and the wellbeing questions.
- `helplines.json`: helplines and emergency numbers by country.
- `safety.json`: when to suggest professional support, the support messages, and the on-device phrase list.
- `phases/phase-1.json` … `phase-6.json`: the 60 lessons. **Read [docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md) before editing them**: it covers the rules on citing research, tone, safety and the simple Markdown lessons use.
- `sources.json`: every reference cited in the app. `frameworks.json`: the Library's research entries, each with an evidence tag (strong, moderate or emerging).
- `emotions.json`: the words for feelings used in check-ins and the Library.
- `ui.json`: every other piece of interface text.

After editing, run `npm run check` (or `node tests/check-content.js`) from this folder. It checks that each file is valid and complete, that every citation in a lesson matches a source, that the built-in helpline copy matches, that every file is listed for offline use, and that app code loads nothing from other sites. `node tests/check-lessons.js` checks the lessons in more detail and lists every sentence with a number in it, so each one can be checked against its source.

**A lesson's `id` must never change once it has shipped:** people's progress is saved against it.

## Tests

From this folder (`mental-strength/`), with Node 20 or later:

- `npm test`: logic tests (scores, routing, journey, streaks, the on-device check, storage, onboarding) and the content check.
- `npm run e2e`: the first-run flow and a full Day 1 in a phone-sized Chromium, plus missed days, the support message, the Day 30 check, the Library, the journal, tap-to-call links, delete everything, offline use and embedding. Needs Playwright (`npm install --no-save playwright && npx playwright install chromium`). Set `MS_SHOTS=some/folder` to save screenshots.

**Trying the journey without waiting a day:** open *Settings → Testing tools* and tap *Move to the next day*. It moves the app's clock forward on this device only; days you skip over count as missed. *Back to the real date* undoes it, and *Delete all my data* starts fresh.

## Layout

```
index.html, standalone.js   the installable page
ms.js                       the module: <mental-strength-app>, mount(), unmount()
manifest.webmanifest, sw.js, icons/
src/app.js                  the component: routing rules, top bar, screens
src/controller.js           state and actions (no UI, tested in Node)
src/core/                   storage, routing, scoring, onboarding, journey, streaks, safety check,
                            markdown, helplines, content, dates
src/screens/                onboarding, results, today, day, retest, journal, library, crisis, help, settings
src/ui/                     styles, icons, shared pieces
content/en/                 the JSON content
vendor/lit.js               Lit 3.3.3, bundled (BSD-3-Clause, see vendor/LICENSE-lit.txt)
tests/                      unit tests, content check, end-to-end tests
docs/PLAN.md                the approved plan
docs/CONTENT-GUIDE.md       how to write and edit lessons
```

When you publish a change, bump `VERSION` in `src/core/version.js`, `sw.js` and `package.json` together (the content check makes sure they match), so installed copies refresh their offline files.
