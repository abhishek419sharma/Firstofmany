# Mental Strength

A calm, research-based 60-day practice for becoming steadier under pressure: feeling emotions fully without being run by them, not taking criticism or rejection personally, recovering from setbacks, and acting on your values when it's uncomfortable.

It runs as an installable web app, and the same code drops into a bigger app as a Web Component. Everything a person enters stays on their device. The full plan is in [docs/PLAN.md](docs/PLAN.md).

**Status: Phase 4 of 5.** Built so far:
- **Phase 1:** first-run flow, the 20-statement baseline check, optional wellbeing questions, results, daily rhythm, the SOS button and the *Get help now* screen, settings, offline support and install.
- **Phase 2:** the 60-day journey (6 phases, one lesson a day: Learn, Reflect, Act at Easy, Medium or Hard, and an evening check-in), streaks with freezes and a welcome back after missed days, the journey map, the Day 1 letter that opens on Day 60, the Day 30 and Day 60 checks with a before-and-after comparison, a basic journal, the Library (all lessons, 42 research entries, words for feelings), and the on-device check for worrying words or a very low mood.
- **Phase 3:** the **Tools** tab and the **SOS** exercises.
  - **SOS** opens a menu: *Breathe* (cyclic sighing or box breathing, for 1, 3 or 5 minutes, with a circle that grows and shrinks), *Ground* (5-4-3-2-1), *Unhook* (*I'm having the thought that…*) and *Get help now*. The support message also offers a breathing exercise.
  - **Criticism Decoder**, in 6 steps: what was said, whether any of it is true, whether any of it is useful, whose it is, what you'll do, and how it feels now.
  - **Thought Record**, in 7 steps: the situation, your feelings, the thought, thinking traps (11 to choose from), the evidence, a balanced thought, and rating the feeling again.
  - **Rejection Challenge:** log asks, rate how nervous you were before and how uncomfortable it felt after, see your totals, and pick from 25 ideas, from gentle to very bold.
  - **Discomfort ladder:** list what you avoid with how uncomfortable you expect each to be, write down what you fear before a climb, then compare it with what happened.
  - **Plan cards:** if-then plans, the SOS plan, coping statements, conversation plans, WOOP, the resilience plan, values, promises with a 7-day tracker, and more. Days that ask you to make one link straight to the right card.
  - The Decoder and Thought Record save a draft at every step and pick up where you stopped. The journal offers 10 prompts and keeps unsaved writing if the page closes.
  - Each day's Act step links to the tool it uses.
- **Phase 4:** the **Progress** tab, the courage log and *Finding support*.
  - **Progress** shows the journey so far (days done, current and longest run, streak freezes), the 4C scores (from the first check, then compared with the Day 30 or Day 60 check, with a link when a check is due), and mood and confidence over time.
  - **Mood and confidence** are two small charts on the same 1–10 scale: a grey dot for each day's check-in and a line for the 7-day average. Hover, drag, tap or use the arrow keys to read any day, and both charts follow. Once there's more than 4 weeks of check-ins, you can switch between the last 4 weeks and everything. The same numbers are available as a table.
  - **Challenges** done by level (fully or partly; partly counts), and **practice by area**: for each 4C area, the days you did the challenge out of the journey's days that train it. Rejection Challenge totals appear once you've logged an ask.
  - **Courage log:** every challenge done, ask made, criticism worked through and ladder rung climbed, newest first and grouped by month, with filters. Star the entries that matter most and add a note on what each says about who you're becoming (Day 54 opens it). Taking a star off keeps the note. Deleting an ask, a decoded criticism or a ladder rung deletes its star and note too.
  - **Finding support:** what a doctor, a counsellor or psychologist, or support through work or study can offer, with the helplines for the chosen country. *I've been struggling*, at the bottom of Progress, opens it and puts a support card on Today for 2 weeks; it can be removed sooner. Today's support card and the Day 30 and Day 60 results link here too. It works before setup is finished.

Reminders, export and import, the remaining settings and the embedding guide come in Phase 5.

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
- **SOS** is in the top bar of every screen. It opens the calming exercises and *Get help now*. Before setup is finished, it goes straight to *Get help now*. *Get help now* shows tap-to-call helplines for the chosen country, the emergency number, the person's trusted contact, and a link to findahelpline.com for other countries. It works while the app is loading, offline, and even if the content files fail to load (a copy of the numbers is built in).
- Helplines are in [content/en/helplines.json](content/en/helplines.json), with the date they were last checked. **Check every number against the service's own website before each release**, then update `verifiedOn` in that file and in `src/core/helplines.js`.
- The optional wellbeing questions are PHQ-2 and GAD-2 (standard wording, free to use). A score of 3 or more on either shows a gentle note suggesting a professional; it never says it's a diagnosis.
- **On-device check.** Reflections, journal entries, the letter, check-in notes, courage-log notes and the text in the tools and plan cards are checked on the device for phrases that suggest crisis or severe distress (English, plus a starter list in Hindi and Hinglish that needs review by a native speaker). A mood of 2 or less does the same. A support message then covers the screen, with tap-to-call helplines, the emergency number and the trusted contact. What the person wrote is always saved first and never blocked. Only the fact that the message was shown, and what the person chose, is recorded; never the words. SOS exercises record only which one was used and for how long. The phrase list is in `safety.json`. Phrase matching misses things and sometimes flags the wrong ones, so it's a safety net, not monitoring.
- **Suggesting support.** A gentle card on Today suggests talking to a professional when check-ins show a low mood on 5 of the last 7 days, when the support message has appeared twice in 14 days, when the wellbeing answers reached the cut-off, or for 2 weeks after the person taps *I've been struggling*. It opens *Finding support*.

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

**Theming:** the component uses Shadow DOM, so styles don't leak in or out. Set any of these CSS variables on the element or a parent: `--ms-bg`, `--ms-surface`, `--ms-text`, `--ms-muted`, `--ms-line`, `--ms-accent`, `--ms-accent-strong`, `--ms-accent-soft`, `--ms-on-accent`, `--ms-sos`, `--ms-on-sos`, `--ms-meter`, `--ms-meter-track`, `--ms-chart-line`, `--ms-chart-dot`, `--ms-font`, `--ms-font-display`, `--ms-radius`. If you set colours, set dark-mode values too (for example under your own `prefers-color-scheme: dark` rule), and keep text contrast at 4.5:1 or more. `--ms-chart-line` (the 7-day average) and `--ms-chart-dot` (each day) need 3:1 against `--ms-surface`, and should stay easy to tell apart, including for colour-blind readers.

See [examples/embed.html](examples/embed.html) for a working host page.

## Edit the content

All text lives in JSON files in [content/en/](content/en/), so it can be changed without touching code (GitHub's web editor is fine):

- `assessment.json`: the 20 baseline statements (5 per pillar, some reverse-worded), the answer scale, the score bands, and the wellbeing questions.
- `helplines.json`: helplines and emergency numbers by country.
- `safety.json`: when to suggest professional support (including how long the *I've been struggling* card stays, `strugglingDays`), the support messages, and the on-device phrase list.
- `phases/phase-1.json` … `phase-6.json`: the 60 lessons. **Read [docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md) before editing them**: it covers the rules on citing research, tone, safety and the simple Markdown lessons use.
- `sources.json`: every reference cited in the app. `frameworks.json`: the Library's research entries, each with an evidence tag (strong, moderate or emerging).
- `emotions.json`: the words for feelings used in check-ins and the Library.
- `sos.json`: the scripts for Breathe, Ground and Unhook, and the breathing patterns and lengths.
- `distortions.json`: the thinking traps in the Thought Record. `asks.json`: the Rejection Challenge's ground rules, areas, boldness levels and ideas. `values.json`: the values to choose from. `plans.json`: every kind of plan card and its questions. `prompts.json`: the journal prompts.
- `ui.json`: every other piece of interface text.

After editing, run `npm run check` (or `node tests/check-content.js`) from this folder. It checks that each file is valid and complete, that every citation in a lesson matches a source, that the built-in helpline copy matches, that every file is listed for offline use, and that app code loads nothing from other sites. `node tests/check-lessons.js` checks the lessons in more detail and lists every sentence with a number in it, so each one can be checked against its source.

**A lesson's `id` must never change once it has shipped:** people's progress is saved against it.

## Tests

From this folder (`mental-strength/`), with Node 20 or later:

- `npm test`: logic tests (scores, routing, journey, streaks, the on-device check, storage, onboarding, tools and plan cards, progress figures, the courage log and the support card) and the content check.
- `npm run e2e`: the first-run flow and a full Day 1 in a phone-sized Chromium, plus missed days, the support message, the Day 30 check, the Library, the journal, every tool and SOS exercise, plan cards, the Progress tab (charts by pointer and keyboard, the table, challenge counts), the courage log, *Finding support*, tap-to-call links, delete everything, offline use and embedding. Needs Playwright (`npm install --no-save playwright && npx playwright install chromium`). Set `MS_SHOTS=some/folder` to save screenshots.

**Trying the journey without waiting a day:** open *Settings → Testing tools* and tap *Move to the next day*. It moves the app's clock forward on this device only; days you skip over count as missed. *Fill in days* marks every day before the one you choose as done, with sample check-ins, and opens that day, so you can try later parts of the journey straight away. *Back to the real date* undoes the clock change, and *Delete all my data* starts fresh.

## Layout

```
index.html, standalone.js   the installable page
ms.js                       the module: <mental-strength-app>, mount(), unmount()
manifest.webmanifest, sw.js, icons/
src/app.js                  the component: routing rules, top bar, screens
src/controller.js           state and actions (no UI, tested in Node)
src/core/                   storage, routing, scoring, onboarding, journey, streaks, safety check,
                            tools and plan cards, progress figures, markdown, helplines, content, dates
src/screens/                onboarding, results, today, day, retest, journal, library, crisis, help,
                            settings, sos, tools, decoder, thought, rejections, ladder, plans, steps,
                            progress (with the courage log), support
src/ui/                     styles, icons, charts, shared pieces
content/en/                 the JSON content
vendor/lit.js               Lit 3.3.3, bundled (BSD-3-Clause, see vendor/LICENSE-lit.txt)
tests/                      unit tests, content check, end-to-end tests
docs/PLAN.md                the approved plan
docs/CONTENT-GUIDE.md       how to write and edit lessons
```

When you publish a change, bump `VERSION` in `src/core/version.js`, `sw.js` and `package.json` together (the content check makes sure they match), so installed copies refresh their offline files.
