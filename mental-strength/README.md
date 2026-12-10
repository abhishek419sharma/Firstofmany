# Mental Strength

A calm, research-based 60-day practice for becoming steadier under pressure: feeling emotions fully without being run by them, not taking criticism or rejection personally, recovering from setbacks, and acting on your values when it's uncomfortable.

It runs as an installable web app, and the same code drops into a bigger app as a Web Component (see [docs/EMBEDDING.md](docs/EMBEDDING.md)). Everything a person enters stays on their device. The full plan is in [docs/PLAN.md](docs/PLAN.md).

**Status: all 5 phases built.** What each phase added:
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
- **Phase 5:** reminders, backups, the app lock, display settings, what comes after Day 60, and the embedding guide.
  - **Settings** is a list of seven parts, each showing its current setting: *Reminders*, *Your journey*, *Country and trusted contact*, *Display*, *App lock*, *Your data* and *About*.
  - **Reminders:** *Add to my calendar* saves a calendar file with two daily reminders (morning lesson, evening check-in), each with an alert, for the rest of the journey plus a week. It opens in Apple Calendar, Outlook and most other calendar apps. If the times change, the app suggests deleting the old reminders and adding the file again. Google Calendar users get a link for each reminder instead. Today also shows a gentle line after the evening time if the day isn't finished.
  - **Your data:** *Save a backup* downloads everything as one file, and *Save a readable copy* downloads the journal, check-ins and tool entries as a text file. *Restore from a backup* shows what a backup holds before replacing anything, and also works from the welcome screen on a new phone. Settings shows when the last backup was saved. *Delete all my data* is here too.
  - **App lock:** a passphrase (8 characters or more) encrypts everything the app stores on the device. The app locks as soon as you leave it, or after 1, 5 or 15 minutes away. While locked, the SOS button still opens *Get help now*. A forgotten passphrase can't be recovered: the app says so before it's turned on, and the only way back in is to delete everything (and restore a backup).
  - **Display:** colours (match the device, light or dark), text size (standard, large or larger) and reduced motion. The choices also apply to the lock screen.
  - **After Day 60:** the tools, journal and Library stay. A monthly check is offered once a month has passed since the last check, with the results compared with where you started. *Go again, one level harder* starts round 2: Day 1 again, each challenge one level harder by default, and the Day 30 and Day 60 checks compared with the start of the round. Everything from the first time through stays in the journal, the courage log and Progress.
  - **Embedding:** [docs/EMBEDDING.md](docs/EMBEDDING.md) covers the options, routes, events, storage, theming, privacy and offline use. The testing tools are off unless the page asks for them.

> Mental Strength is an educational tool, not therapy, medical advice or a crisis service.

## Try it

It must be served over `http(s)`: opening `index.html` straight from disk (`file://`) won't work, because browsers block modules and data files there.

- **On GitHub Pages:** once this folder is on the branch Pages publishes, the app is at `https://<user>.github.io/Firstofmany/mental-strength/`, next to the Meal Planner.
- **On your computer:** from the repository root run `python3 -m http.server 8080` (or `node mental-strength/tests/e2e/serve.cjs 8080`), then open <http://localhost:8080/mental-strength/>.
- **Android app (APK):** [android/](android/) wraps the same files in a small Android app that works offline with no website. See [android/README.md](android/README.md) to build it.
- **Install on a phone:** on Android (Chrome), use the app's *Install* button or the browser menu's *Install app*. On iPhone, tap Share, then *Add to Home Screen*. This matters on iPhone, because Safari can clear data from websites that haven't been opened for a while; apps on the Home Screen keep theirs.

## Privacy

- No account, server, analytics, ads or third-party requests. Fonts are the device's own and the one library (Lit) is in `vendor/`.
- Data lives in the browser's IndexedDB database `mental-strength`, on this device only.
- **Backups** and the readable copy are made on the device and saved as files. Nothing is uploaded. Anyone who opens a backup file can read it, and the app says so.
- **App lock (optional):** everything the app stores is encrypted with AES-GCM, using a key sealed with the passphrase (PBKDF2, SHA-256, 600,000 iterations). Only each record's id (or date), the display settings, the auto-lock time and the country for the lock screen's helplines stay readable. The passphrase is never stored.
- *Settings → Your data → Delete all my data* removes the database and the app's cached files.
- The only outside addresses in the app are the helplines' own websites and the Google Calendar reminder links, opened only when tapped. The Google Calendar links share the reminder's name, times and the app's address, never anything the person wrote.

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

[docs/EMBEDDING.md](docs/EMBEDDING.md) covers every option, the routes, the events (`ms:ready`, `ms:navigate`, `ms:day-complete`, none of which carry anything the person wrote), `lockNow()`, supplying your own storage, theming with `--ms-*` CSS variables and dark mode, privacy and safety for hosts, and offline use. [examples/embed.html](examples/embed.html) is a working host page.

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

- `npm test`: logic tests (scores, routing, journey, streaks, the on-device check, storage, onboarding, tools and plan cards, progress figures, the courage log, the support card, calendar reminders, backups, the app lock, monthly checks and going again) and the content check.
- `npm run e2e`: the first-run flow and a full Day 1 in a phone-sized Chromium, plus missed days, the support message, the Day 30 check, the Library, the journal, every tool and SOS exercise, plan cards, the Progress tab (charts by pointer and keyboard, the table, challenge counts), the courage log, *Finding support*, tap-to-call links, reminders and the calendar file, backup and restore, the app lock, display settings, the monthly check and going again, delete everything, offline use and embedding. Needs Playwright (`npm install --no-save playwright && npx playwright install chromium`). Set `MS_SHOTS=some/folder` to save screenshots.

**Trying the journey without waiting a day:** open *Settings → Testing tools* and tap *Move to the next day* (or *Move 30 days ahead*, to reach the monthly check after Day 60). It moves the app's clock forward on this device only; days you skip over count as missed. *Fill in days* marks every day before the one you choose as done, with sample check-ins, and opens that day, so you can try later parts of the journey straight away. *Back to the real date* undoes the clock change, and *Delete all my data* starts fresh.

The testing tools show only because `index.html` has the `testing-tools` attribute. **Remove it before a release:** delete `testing-tools` from the `<mental-strength-app>` tag in `index.html`. Embedded copies never show them unless the host asks.

## Layout

```
index.html, standalone.js   the installable page
ms.js                       the module: <mental-strength-app>, mount(), unmount()
manifest.webmanifest, sw.js, icons/
src/app.js                  the component: routing rules, top bar, screens
src/controller.js           state and actions (no UI, tested in Node)
src/core/                   storage, routing, scoring, onboarding, journey, streaks, safety check,
                            tools and plan cards, progress figures, markdown, helplines, content, dates,
                            calendar reminders, backups, the app lock
src/screens/                onboarding, results, today, day, retest, journal, library, crisis, help,
                            settings, sos, tools, decoder, thought, rejections, ladder, plans, steps,
                            progress (with the courage log), support, data (backup and restore),
                            lock, again (going again after Day 60)
src/ui/                     styles, icons, charts, shared pieces
content/en/                 the JSON content
vendor/lit.js               Lit 3.3.3, bundled (BSD-3-Clause, see vendor/LICENSE-lit.txt)
android/                    the Android app (a WebView around these same files)
tests/                      unit tests, content check, end-to-end tests
docs/PLAN.md                the approved plan
docs/CONTENT-GUIDE.md       how to write and edit lessons
docs/EMBEDDING.md           how to put the module in another app
```

When you publish a change, bump `VERSION` in `src/core/version.js`, `sw.js` and `package.json` together (the content check makes sure they match), so installed copies refresh their offline files.
