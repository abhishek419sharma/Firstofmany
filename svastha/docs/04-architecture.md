# Svastha — Architecture

*Phase 1 plan · for review before any code is written*

A static single-page app: no server, no accounts, no analytics. Everything the learner does stays in their browser, and they can export it.

---

## 1. Stack

Versions are the current releases as of December 2026 and will be pinned in `package.json`.

| Package | Version | Role |
|---|---|---|
| React + React DOM | 19.3 | UI |
| TypeScript | 7.0 | Strict mode everywhere, including content files |
| Vite | 8.4 | Dev server and static build; one lazy chunk per module |
| Tailwind CSS | 4.3 | Utility styles generated from the design tokens (CSS-first `@theme`); dark mode keyed to `data-theme`. Classes are scanned from `src/` only, so words in docs and tests never become CSS |
| React Router | 8.5 | Client routing with lazy route modules; every folio has its own URL |
| Motion (formerly Framer Motion) | 15.0 | Animation through `motion/react`, loaded with `LazyMotion` to keep it small; follows reduced-motion settings |
| d3-shape, d3-scale | 3.2, 4.0 | Arcs, curves and scales for the ternary chart, wheels, clock and meters. React draws the SVG, so the DOM-manipulating parts of D3 are not used |
| Zustand | 5.1 | Small state stores with `persist` for `localStorage`, versioning and migrations |
| zod | 4.6 | Schemas for content (build time) and for imported backups (run time) |
| @dnd-kit | 6.3 | Drag and drop with keyboard and screen-reader support (Thali Builder, Element Combiner, sorting games) |
| MiniSearch | 7.2 | Site-wide search, indexed in the browser on the first search |
| Fontsource | 5.3 | Self-hosted Literata, Source Sans 3 and Noto Serif Devanagari |
| Own service worker | — | `scripts/service-worker.mjs` writes `dist/sw.js` from `scripts/sw-template.js` after each build: the whole course works offline after the first visit, and the app can be installed |
| i18next | 27.2 | Interface strings with plurals, in English and Hindi |
| Vitest | 5.1 | Unit, engine and content tests |
| Playwright + @axe-core/playwright | 1.65, 4.14 | End-to-end, mobile-width, print and accessibility tests |

---

## 2. Where it lives

Svastha is built in the `svastha/` folder of this repository. The meal planner at the repository root is not touched, and the two share no code.

```
svastha/
  README.md
  docs/                  01-curriculum · 02-design-system · 03-data-schemas · 04-architecture · design-specimen.html
  index.html             inline theme script (no flash of the wrong theme), font preloads
  package.json  tsconfig.json  vite.config.ts  playwright.config.ts
  public/                favicon.svg, manifest, robots.txt
  scripts/               check-fonts.mjs · spa-fallback.mjs · service-worker.mjs + sw-template.js · gen-course-outline.mjs  (the content check runs as vitest tests in src/content/)
  src/
    main.tsx  App.tsx  routes.tsx
    app/                 shell: layout, navigation, theme, folio navigator, error boundary, toasts
    pages/               Today · CourseMap · Module · Lesson · CheatSheet · Practice · Glossary · Search
                         Cards · Me · Assessment · Certificate · Sources · Disclaimer · Welcome · NotFound
    content/             all course data (see 03-data-schemas.md)
    engine/              pure logic, no React: gunas · simulator · agni · scoring · advice · sun · clock
                         seasons · meals · plan · srs · unlock · badges · exam · rich-text · search · random
    store/               profile (with the saved plan) · settings · progress (with exam attempts and the certificate)
                         · cards · habits · backup · migrations
    interactives/        one component per interactive, grouped by module (m01/, m02/…), pure rules in a logic
                         file beside them (unit-tested); ids.ts (built ids, allowed props) · registry.tsx
    diagrams/            SVG components grouped by module (m01.tsx…), shared drawing styles in kit.ts · registry.tsx
    art/                 icon sprite, element yantras and dosha marks (symbols.tsx), the body figure (body.tsx),
                         hook illustrations (hooks-mNN.tsx), food and herb drawings, ornaments
    ui/                  design-system components (Button, Card, Tag, EvidenceDots, Term, Popover, Tabs,
                         Dialog, Meter, Slider, Segmented, Toggle, Wheel, TernaryChart, Flame, ProgressRing, PhotoSlot…)
    i18n/                en.json, hi/ (Hindi interface and course dictionaries), setup and the language switch
    styles/              tokens.css (@theme) · base.css · print.css
  tests/                 e2e/ · a11y/ · print/ (unit tests sit next to the code they test)
```

---

## 3. Routes

| Path | Screen |
|---|---|
| `/` | **Today** ("My Ayurveda" dashboard). First visit redirects to `/welcome` |
| `/welcome` | Onboarding: goal → diet → region and seasons → wake and sleep times → quick dosha quiz (each step skippable) |
| `/learn` | Course map: 7 levels on a winding path, a progress ring per module |
| `/learn/:module` | Module overview: goal, lessons, interactives, cheat sheet, badge |
| `/learn/:module/:lesson/:folio?` | A lesson folio. Slugs: `hook`, `concept`, `concept-2`, `interactive`, `for-you`, `try-today`, `evidence`, `takeaways`, `quiz-1`…`quiz-5`, `complete` (no slug = title folio) |
| `/learn/:module/cheat-sheet` | Printable one-page cheat sheet |
| `/practice`, `/practice/:tool` | Tools outside lessons: Dosha Clock, Season Wheel, Breath Pacer, Meditation Timer, Pose Player, Food Explorer, Combination Checker, both simulators, My Plate, and from Module 19 the Concept Map, Plan Generator, Habit Tracker and Final Exam |
| `/glossary`, `/glossary/:term` | Glossary, with A–Z, category filter and Devanagari or IAST search |
| `/search?q=` | Site-wide search |
| `/cards` | Flashcard review |
| `/me` | Profile, results, badges, habits, settings, export and import |
| `/me/assessment` | Full Prakriti and Vikriti assessment |
| `/certificate` | The learner's certificate on a page of its own, to print landscape or save as a PDF. The plan generator (lesson 19.2), the final exam (19.4) and the certificate form (19.4) are lesson tools; the plan prints after the Module 19 cheat sheet |
| `/sources`, `/disclaimer`, `/about` | Sources and further reading, disclaimer, about |

Navigation is a bottom tab bar on phones (Learn · Today · Practice · Glossary · Me) and a side rail on wide screens, where Sanskrit glosses also sit in the margin. Moving between folios moves focus to the folio heading and announces "Folio 3 of 14". Back and forward work as expected because each folio is a URL.

---

## 4. State and storage

- **Stores.** One Zustand store per slice (`profile`, `settings`, `progress`, `cards`, `habits`); the saved plan lives in the profile, and exam attempts and the certificate in progress. Each persists to its own `localStorage` key with a `version` and a `migrate` function, so a schema change never loses data.
- **Derived state is never stored.** Whether a lesson is locked, the personal focus dosha, today's season and badge eligibility are computed from stored facts, so they cannot drift out of date.
- **Several tabs.** A `storage` event listener reloads a slice when another tab changes it.
- **When storage fails** (private browsing, a full disk): the app keeps working in memory and shows a quiet banner suggesting an export.
- **Export** writes the `BackupFile` described in 03. **Import** validates it with zod, migrates it, shows a summary, replaces data only after confirmation and keeps one-step undo. zod is loaded only when an import starts, so it never weighs on first load.

---

## 5. Content pipeline

1. Authors write typed TypeScript files in `src/content/` (one file per lesson).
2. The content check (`src/content/*.test.ts`, run by `npm run content:check`, `npm test` and every build) validates every file against its zod schema and runs the cross-checks listed in 03 § 12: placeholders, broken references, quiz shape, citations, safety gates, IAST, the accuracy anchors and more. Any failure stops the build.
3. Rich text is parsed by a small tokenizer into React elements; `innerHTML` is never used. The content check parses all of it, so malformed markup fails in CI, not in a learner's browser.
4. Derived fields (diet tags from `contains`, each food's incompatible list, flashcards from takeaways and terms) are computed when content loads, by pure, memoised functions. Authors never type them.
5. The search index is built in the browser on the first search (`src/content/search-docs.ts`) and kept for the session. With one module built it takes a few milliseconds; if it grows past the budget it will move to a build step.
6. Lessons load per module: `src/content/course.ts` maps each built module to a dynamic import, one chunk per module. The glossary and the reference list, which grow with every module, load as one more chunk (`src/content/library.ts`), fetched when the browser is idle after start-up; a page that needs them first waits for them once (`src/app/library.ts`).

---

## 6. Interactives

Every interactive is a lazy component in `src/interactives/<module>/` registered in `registry.tsx` (type `InteractiveDef` in 03). The rules behind it (matching, balancing, simulating) live in a plain logic file beside it, so they can be unit-tested without the UI. Each one must:

- **Work with keyboard alone.** Sliders and wheels use arrow keys (fine steps) and Page Up / Page Down (big steps), Home returns to "now", and drag and drop always has a tap-to-place alternative.
- **Announce changes** through a polite live region in words ("Vata rose to 7.3, Raised, because of cold, dry wind").
- **Have a text alternative** (`textAlternative`) that teaches the same point without the visual.
- **Respect reduced motion.** Animations become instant state changes or gentle crossfades; the breath pacer switches to a counting display.
- **Fit 375 px** with no horizontal scrolling, and use touch targets of at least 44 px.
- **Show its rules.** Every simulator has a "How this works" panel listing the rules below, with their source tags.

The shared interaction kit (`src/ui/`) provides the parts that recur: Slider, Segmented control, Toggle, Stepper, dosha Meter (wind, flame, water-earth), Flame, Wheel (the clock and season wheel, built on d3-shape arcs), TernaryChart, DnD board, FlipCard, Timeline, BodyMap (layered SVG groups), Pacer and Timer (on `requestAnimationFrame`), Term popover, Dialog (for safety gates) and ProgressRing.

---

## 7. Engines: the models behind the simulations

All engines are pure TypeScript functions in `src/engine/`, with no React, and are unit-tested. Their numbers live in content files (03 § 10) so a teacher can review them.

### 7.1 Qualities and tastes → doshas

The core of the course's "like increases like, opposites balance" logic. Each quality pushes each dosha by the amount below. The qualities listed for each dosha in Charaka Samhita, Sutrasthana ch. 1 and Ashtanga Hridayam, Sutrasthana ch. 1 push that dosha up, and their opposites push it down. The exact strengths (1 or ½) and the weaker secondary links are modelling choices, and the simulator's "How this works" panel labels them Modern interpretation.

| Quality | V | P | K | | Quality | V | P | K |
|---|---|---|---|---|---|---|---|---|
| heavy | −1 | −½ | +1 | | light | +1 | +½ | −1 |
| slow | 0 | −1 | +1 | | sharp | +½ | +1 | −1 |
| cold | +1 | −1 | +1 | | hot | −1 | +1 | −1 |
| oily | −1 | +½ | +1 | | dry | +1 | 0 | −1 |
| smooth | −1 | 0 | +1 | | rough | +1 | 0 | −1 |
| dense | −½ | 0 | +1 | | liquid | −½ | +1 | +½ |
| soft | −½ | 0 | +1 | | hard | +½ | 0 | −1 |
| stable | −1 | 0 | +1 | | mobile | +1 | +½ | −1 |
| subtle | +1 | +½ | −½ | | gross | −1 | 0 | +½ |
| clear | +1 | 0 | −1 | | sticky | −1 | 0 | +1 |

Tastes follow the accuracy anchors exactly: sweet (V−1 P−1 K+1), sour (V−1 P+1 K+1), salty (V−1 P+1 K+1), pungent (V+1 P+1 K−1), bitter (V+1 P−1 K−1), astringent (V+1 P−1 K−1). A test fails if this table changes.

### 7.2 Dosha Balance Simulator

**Inputs:** season (or "today" from the date), time of day, weather, the meal's tastes and temperature, sleep, stress, exercise and travel. Each option is an `Influence` record: a set of qualities with strengths from 0 to 1, optional tastes, and a one-line "why".

**Model.** For each dosha *d*:

```
Δd = Σ over chosen inputs of [ Σ quality strength × table value
                               + 0.6 × Σ taste effect
                               + direct effect (season and time of day only) ]

level d = 5 + 5 × tanh( s_d × Δd / 6 )          → 0 to 10, where 5 is "your own normal"
s_d    = 0.7 + 0.9 × (prakriti share of d)      → 1.0 for everyone until assessed
```

- **Season** (from the anchors): +1 where a dosha builds, +2 where it flares, −1 where it settles. One weather nudge is added and labelled Modern: Shishira's cold, dry wind (Vata +½). **Time of day:** +½ to the dosha whose period it is.
- **Susceptibility** means a Vata-dominant person moves further on Vata for the same input, which is the idea behind "like increases like" applied to a person.
- **States:** below 3.5 Low · 3.5–6.5 Balanced · 6.5–8 Raised · 8 and above High.
- **"Why" lines:** every input whose contribution to a dosha is at least ±0.5 shows its sentence with an arrow, largest first.
- **Presets** such as "Monsoon + travel + cold salads" (Vata about 9, High; Pitta about 4; Kapha about 5), "Summer noon + chilli + argument" and "Winter + oversleeping + sweets" set several inputs at once.

### 7.3 Digestive Fire Simulator

Code: `src/engine/agni.ts` (tested in `agni.test.ts`), words and tags in `src/content/visuals/m05.ts`.

**Inputs:** meal size (small, right, large), heaviness (light, medium, heavy), temperature (iced, room, warm), timing (hungry and on time, before the last meal is digested, late at night, skipped then feasted), mood (calm, anxious, angry, low) and four extras (fresh ginger before the meal, sipping warm water, screens while eating, a short walk after).

**Model.** Three tendency scores (irregular = *viṣama*, sharp = *tīkṣṇa*, slow = *manda*) start from the learner's saved constitution, 1.5 × each dosha's share (Vata feeds irregular, Pitta sharp, Kapha slow), or 0.5 each with no result or with "Start from my constitution" switched off. An ama score starts at 0. Every rule whose condition is met adds its numbers:

| Condition | Irregular | Sharp | Slow | Ama | Tag |
|---|---|---|---|---|---|
| Eating before the last meal is digested (*adhyaśana*) | +1.5 | | +1.5 | +3 | Classical |
| Large meal | | | +1 | +2 | Classical (the right quantity: Charaka Samhita, Vimana Sthana ch. 2) |
| Heavy and large together | | | +1 | +1 | Classical |
| Heavy, not large | | | +½ | +½ | Classical |
| Iced food or drink | | −½ | +1 | +1.5 | Classical (eat warm food: Charaka Samhita, Vimana Sthana ch. 1) |
| Warm food | | | | −½ | Classical (as above) |
| Late-night meal | | | +1 | +1.5 | Modern |
| Skipped, then feasted | +1.5 | +1 | | +1.5 | Modern |
| Hungry and on time | | | | −½ | Classical (eat once the last meal is digested) |
| Anxious while eating | +2 | | | +1 | Classical: anxiety, fear, grief and anger impair the digestion of even wholesome food in the right amount (Charaka Samhita, Vimana Sthana ch. 2) |
| Angry while eating | | +2 | | +½ | Classical (as above) |
| Low or grieving while eating | | | +1.5 | +1 | Classical and Modern |
| Screens while eating | +½ | | | +½ | Classical: eat with attention (Charaka Samhita, Vimana Sthana ch. 1) |
| Fresh ginger before the meal | | | −1 | −½ | Classical (ginger is among the appetisers of Charaka Samhita, Sutra Sthana ch. 4) and Modern (the slice before a meal) |
| Sipping warm water | | | −½ | −½ | Modern |
| A short walk after | | | −½ | −½ | Modern |

**Result:** balanced (*sama*) agni when every tendency is below 2 and ama is below 3; otherwise the highest tendency names the state (scores within 0.05 count as a tie, and both are shown). The flame follows the state: steady and golden when balanced, leaning and flickering when irregular, tall and fast when sharp, low and smoky when slow. Ama appears as a dull film on the pot, its opacity set by the ama score. Every rule that fired is listed with its numbers, its reason and its tag, and the three that pushed hardest away from balance show a tip. Four ready-made meals give one state each (tested): a calm, timely lunch → balanced; exam night → irregular; missed lunch, big dinner → sharp; Sunday feast → slow.

### 7.3.1 Ama Through the Day

Code: `src/engine/ama.ts` (tested in `ama.test.ts`). A teaching model of one day, 7 am to 7 am, in quarter-hour steps. It is not physiology.

- **Meals** add food to the stomach: light 2, regular 4, heavy 7 (breakfast at 8, lunch at 1, a snack at 4, supper at a time the learner chooses from 6 to 11 pm).
- **The fire digests** at a rate set by the clock: strongest from 10 to 2 (Pitta's time), lowest in the small hours, and a little slower asleep (bedtime is 11 pm). A rushed day slows it to 0.85 and an upset day to 0.7.
- **Ama builds** when a meal is eaten with more than 1.5 still undigested (0.4 × what is left), while the stomach holds more than 6, while asleep on a full stomach, and a little with every meal eaten rushed or upset.
- **Ama clears** slowly once the stomach is nearly empty, five times faster overnight.
- **The morning** is clear (ama below 0.5), a little ama (up to 2) or heavy. A steady day wakes clear and a rushed day heavy (tested), and the learner compares two days side by side on one scale.

### 7.3.2 Ojas Meter

Code: `src/engine/ojas.ts` (tested in `ojas.test.ts`). A teaching picture, not a measurement: nobody can measure ojas.

- **The jar starts half full** (50 of 100). Each habit the learner says the day held moves it by its effect times 8: sleep and regular warm meals +2; milk or ghee, quiet time and time with loved ones +1; late screens, a quarrel and skipped meals −1; a day of worry, overwork and several drinks −2. The level stays between 0 and 100.
- **Three bands:** below 30 is running low, above 70 is well stocked, and anything between is steady. Every move is listed with its reason; the drainers come from Charaka and Sushruta, and some builders are modern teaching (said on screen).

### 7.3.3 Early signals check-ins

Code: `src/engine/signals.ts` (tested in `signals.test.ts`). Lesson 7.2's radar: six early signals per dosha (eighteen, grouped by area of life rather than by dosha, so the list does not lead the answer).

- **The leading dosha** is the one with the most ticked signals. A tie names every tied dosha, in Vata–Pitta–Kapha order, each with its gentle correction; nothing ticked is "a steady week". It shows a pattern, not a cause, and says so.
- **Weeks** run Monday to Sunday by the device's date. Saving replaces this week's entry; the profile keeps the 26 newest (`checkins`), which go into the backup file (validated on import, up to 60). The radar draws this week's shape over faint outlines of the last three saved weeks, and lists up to eight.

### 7.4 Assessment scoring

- Each answer adds its option's dosha scores × the domain weight (frame 1.5; body and digestion 1.0; mind, emotions, speech and memory 0.75). The weights are shown openly in lesson 4.3.
- Percentages are the shares of the total, rounded so that they add up to exactly 100.
- **Type:** three-dosha (VPK) if the highest and lowest are within 10 points; otherwise dual if the top two are within 10 points; otherwise single. A result within 3 points of either threshold is flagged as a close call, and the profile says so in plain words.
- **Vikriti** options include "none of these / steady", which scores nothing. With fewer than 6 dosha-scoring answers the result reads "no clear imbalance right now".
- The quick quiz uses the same rules without weights and is always labelled provisional.
- **Ternary chart:** the point sits at the barycentric position of (V, P, K). Prakriti is a filled dot and Vikriti a ring, joined by an arrow. The seven regions are drawn from the same thresholds as the scoring, so the chart and the label always agree.

### 7.5 Personal focus and food advice

- **Focus dosha**: *live by your prakriti, correct your vikriti.* If a Vikriti dosha is at least 10 points above its Prakriti share, that dosha is the focus. Otherwise the focus follows the Prakriti result, then the quick quiz, and with no result there is no focus and the course shows general guidance.
- **Weights:** single types use their dosha alone; dual types use the two shares, normalised (for example Pitta 55 %, Kapha 45 %); three-dosha types follow the season's flaring dosha.
- **Food advice** (`engine/food.ts`, as built in Phase 6): every food has an effect from −2 to +2 on each dosha, and the verdict is *Favour*, *Moderate* or *Go easy on*. The target follows the focus (`foodTarget`): the raised dosha when a Vikriti leads, one dosha for a single type, the first two of a dual type, all three for a tridoshic type, and nothing before any result (the tools then show all three).
  - One dosha: favour what calms it (−1 or below), go easy on what raises it (+1 or above), the rest moderate.
  - Two doshas: favour only what calms on balance and raises neither; go easy on only what raises on balance and calms neither; anything that calms one and raises the other is moderate. In a season whose dosha is one of the two, that dosha counts double: 2 × its effect + the other's, favour at −2 or below, go easy on at +2 or above.
  - All three: favour what calms on balance (sum −1 or below) and raises none; go easy on what raises on balance (sum +2 or above) or raises any dosha strongly. With a season, the season's dosha leads, and a food that strongly raises another dosha drops from favour to moderate.
  - Outside the target, a food that strongly raises the season's dosha drops from favour to moderate.
  - The Dual-Type Resolver (lesson 9.4) shows these rules at work, and a content test checks that the per-dosha tables in lessons 9.1–9.3 agree with the database's verdicts.
- **Swaps:** for a food to go easy on, `swapsFor` offers the closest favoured foods from the same food group that suit the learner's diet style (My Plate's look-up).
- The diet preference filters foods and dishes before any advice is given.

### 7.6 Dosha clock and sunrise

- **Simple clock** (the default; labelled Modern simplification): six 4-hour blocks counted from sunrise: Kapha, Pitta, Vata, Kapha, Pitta, Vata. With sunrise at 6:00 this gives the anchors: Kapha 6–10, Pitta 10–2, Vata 2–6, morning and evening.
- **Classical clock** (toggle): day and night are each divided into thirds (Kapha, Pitta, Vata), so the blocks stretch and shrink with the season, as in Ashtanga Hridayam, Sutrasthana ch. 1.
- **Sunrise and sunset** come from the NOAA solar equations (zenith 90.833°), using the learner's city (about 200 to choose from, no permission needed) or, only if they tap "use my location", the device location rounded to 0.1° and stored only on the device. With no location the clock uses 6:00 and 18:00 and says so. Where the sun does not rise or set (polar regions), it falls back to the same times with a note.
- **The hand** follows the device clock, and the learner can drag it or use arrow keys (15 minutes), Page Up / Page Down (1 hour) and Home (now) to explore any hour.

### 7.7 Seasons and the seasonal junction

- **Indian six-season model** (default): Shishira from 15 January, Vasanta 15 March, Grishma 15 May, Varsha 15 July, Sharad 15 September, Hemanta 15 November.
- **Temperate three-season model** (labelled Modern interpretation): Vata season about October–January, Kapha about February–May, Pitta about June–September. Its guidance comes from the dosha's own guidance rather than from the six Indian seasons.
- **Southern hemisphere:** both models shift by six months. **Custom:** the learner can set their own start dates.
- **Ritu sandhi:** the last 7 days of a season and the first 7 of the next. The Season Wheel and Today screen show "Junction: day 4 of 14" with the junction guidance.
- **Build, flare and settle** per dosha come from the anchors and are drawn as tides around the wheel (lesson 12.2).

### 7.8 Meal-timing planner

Inputs: wake time, sleep time, sunrise and sunset, and the focus dosha. Output: a timeline over the dosha clock, rounded to 15 minutes, with a short reason for each time.

- **Breakfast:** about 1–1½ hours after waking; light. Kapha may keep it very light; Vata should not skip it.
- **Lunch, the main meal:** at solar noon (the midpoint of sunrise and sunset), kept inside the Pitta block.
- **Dinner:** light, at the earlier of sunset + 1 hour or 3 hours before sleep, and not before 17:30.
- **Snack:** offered to Vata and Pitta when lunch and dinner are more than 6 hours apart.
- **Gentle flags:** sleeping after 22:00 ("the Pitta part of the night begins, when many people get a second wind"); waking well after sunrise ("the Kapha period can make mornings feel heavy").

### 7.8.1 Daily routine, your day against the clock, and the wind-down

Code: `src/engine/routine.ts` (tested in `routine.test.ts`).

- **Eighteen practices,** each with its part of the day and usual length. The morning keeps the order of the Ashtanga Hridayam, Sutrasthana ch. 2 (wake, toilet, teeth and tongue, nasal drops, oil pulling, oil massage, exercise, bath), and each practice starts when the one before it ends. Warm water on waking and quiet time are later customs, tagged Modern.
- **Suggested times:** breakfast waits until the morning is done (rounded up to the next quarter hour) and is never earlier than the meal planner's; lunch is at the meal planner's time but at least three hours after breakfast; the walks come 30 minutes after lunch and dinner; dinner is the meal planner's; the wind-down starts an hour before sleep and the foot massage 20 minutes before. Times round to 5 minutes, and anything after midnight but before waking counts as the same night (a 00:30 sleep is 1470 minutes).
- **Suggestions by dosha** (modern teaching built on the classical routine): eleven to thirteen practices, with three to start with: Vata wake, oil massage and wind-down; Pitta lunch, the walk after dinner and wind-down; Kapha wake, exercise and dinner; anyone else wake, lunch and wind-down.
- **The saved routine** holds each practice with an "HH:MM" time, up to three to start with and the date it was saved, in the profile and the backup. In the builder, moving the wake time carries the morning practices with it, and moving the sleep time carries the wind-down and foot massage; each time slider spans its own part of the day.
- **Your day against the clock** (lesson 11.1) judges six times by today's sunrise and sunset: waking (by sunrise; within an hour after; later), exercise (before solar noon; later; none), the biggest meal (within two hours of solar noon; before sunset; after), dinner (three hours or more before sleep; two to three; less), screens away (an hour or more before sleep; half an hour to an hour; less) and sleep (by 10:30; by 11; later).
- **The wind-down** (lesson 11.3) is a list of cards in the learner's order, timed back from the hour of sleep. Flags: under 45 minutes, over 90, no screens-off card, screens off less than an hour before sleep, and sleep after 11.

### 7.9 Plan generator (capstone)

- **Inputs:** focus and type, diet, season, preferred cuisines, wake and sleep times, and the practices and habits the learner chose in earlier lessons.
- **Routine:** dinacharya steps from Module 11, timed from the wake and sleep times and adapted to the dosha.
- **7-day meals:** dishes are filtered by diet and meal, then scored: food advice for the focus (largest weight), a seasonal fit bonus, a variety penalty (no dish twice within 3 days, no grain twice in a day) and a taste-balance bonus that aims for all six tastes across each day. The planner fills the week greedily, breaking ties with a seeded random generator, so the same inputs and seed always give the same plan. "Regenerate" changes the seed. Swaps the learner makes are saved as edits and kept when the plan is regenerated.
- **Practices:** a breath practice, a pose sequence and a meditation for the dosha, with minutes and times. **Seasonal tweaks:** a few changes for each season, with the next junction dated.
- **As built (Module 19):** the routine is the learner's saved one from lesson 11.4, or one suggested from the wake and sleep times. Each part of each meal is chosen with its own seeded generator, so swapping one dish never reshuffles the rest of the week, and a swap back to the menu's own choice is not kept as a swap. "New menu" changes the seed and keeps the swaps; "Undo my swaps" clears them. The learner chooses the kitchen (Indian or global), which of the five sections show, and one line of intention. The plan is saved in the profile and prints on a page of its own after the Module 19 cheat sheet; until it is saved, the general plan prints there.

### 7.10 Flashcards (SM-2)

Cards come from lesson takeaways and glossary terms and become due after the lesson is completed. The answer buttons Again, Hard, Good and Easy map to qualities 1, 3, 4 and 5. Below 3: repetitions reset, the interval becomes 1 day and a lapse is counted. Otherwise the interval goes 1 day, then 6 days, then the previous interval × ease, and ease changes by 0.1 − (5 − q)(0.08 + 0.02(5 − q)), never falling below 1.3. At most 20 new cards a day.

### 7.11 Unlocks, mastery, badges and streaks

- **Soft locks:** finishing a lesson's quiz, with any score, unlocks the next lesson. The first lesson of a module needs the previous module's last lesson. A locked lesson is never a dead end: "Open anyway" asks once and then opens it, and the **Skip ahead** setting unlocks everything for returning learners.
- **Mastered:** a best score of 4/5 or more, shown as a filled ring on the course map. Quizzes can be retaken any time with options reshuffled.
- **Badges:** pure functions of progress, checked after each change. Each is earned once and announced with a toast and the live region.
- **Streak:** a day counts when the learner completes a folio, reviews cards or ticks a habit. Days are dated in the learner's time zone.

### 7.12 Final exam and certificate

- **Draw:** 40 of about 120 bank questions, by level in proportion to lesson count (8 · 6 · 7 · 4 · 6 · 7 · 2), avoiding questions from the previous attempt where possible.
- **Pass mark:** 70 % (28 of 40). Retake any time with a fresh draw. Results show every explanation.
- **As built:** the bank is every quiz question marked for the exam, 178 across the course and at least three times each level's share, so every level's places always fill. One question shows at a time, with no marking until the end; answers are kept in the tab (session storage) until the exam is finished, so a reload carries on. The result shows the score by level and every question with its explanations, and the attempt (questions, answers, score) is saved in progress.
- **Certificate:** the learner's name, the date and a locally generated serial. It reads "Certificate of completion. Svastha is an educational course; this is not a professional or medical qualification." It downloads as a PNG (the SVG design drawn onto a canvas, with fonts embedded) and as a PDF through print. There is no verification server, and the page says so.

---

## 8. Personalisation

Once a result exists, these adapt to it: the "For you" box in every lesson, the Today dashboard, the Food Explorer's default view, My Plate, sample menus, the Meal-Timing Planner, the Routine Builder, Season Wheel guidance, the breath and pose presets (your dosha first), herb card filters, personalised cheat sheets (Modules 4, 10, 11, 16, 19) and the capstone plan. Dual types get combined guidance, and unassessed learners see general guidance with a gentle invitation to take the quick quiz. Personalisation never hides content.

---

## 9. Printing and downloads

- **Cheat sheets, the dosha profile and the personal plan** have a print stylesheet that fits each cheat sheet on one A4 or US Letter page. "Download PDF" opens the print dialog, with a hint to choose "Save as PDF". A Playwright test prints every cheat sheet and fails if any runs over one page. A personal block too long to share the page stays at the top on screen but prints on a page of its own after the sheet: Module 9's My Foods list, for a learner with a result, which the test checks prints as exactly one extra page.
- **Certificate:** PNG and PDF, as above.
- **Data:** JSON export, as above.

---

## 10. Search

The MiniSearch index covers lesson titles, objectives and text; glossary terms (IAST, Devanagari, pronunciation, meaning); foods (all names and aliases); and herbs (all names). It is loaded on the first search, with a budget of 150 KB gzipped. Matching ignores diacritics and accepts common spellings, so *kashaya*, *kasaya* and *kaṣāya* all find कषाय, and *moong* finds mung dal. Results are grouped (Lessons, Glossary, Foods, Herbs) and fully keyboard-navigable.

---

## 11. Accessibility and motion

- **Target:** WCAG 2.2 AA. All colour pairs are verified in 02 § 2 (normal text at least 4.5:1, large text and graphics at least 3:1).
- **Language:** every element carries its language (`en`, `hi`, `sa` for Devanagari Sanskrit, `sa-Latn` for IAST) so screen readers switch voices and the right fonts apply.
- **Visuals:** every diagram has a short `alt` and a long description, and photo placeholders describe what the photo would show. Colour never carries meaning alone: dosha meters also have labels and icons, and quiz feedback uses words and icons as well as colour.
- **Keyboard and focus:** focus is always visible; a skip link jumps to the content; dialogs trap and return focus.
- **Zoom:** layouts hold at 200 % zoom and at the large text-size settings.
- **Motion:** respects `prefers-reduced-motion` and the in-app setting through Motion's `MotionConfig`. Nothing flashes more than three times a second.

---

## 12. Performance budgets

| Measure | Budget |
|---|---|
| JavaScript on first load (shell, router, stores, Today) | ≤ 620 kB minified, about 200 kB gzipped, checked on every build by `scripts/check-bundle.mjs`. React, React Router, Motion and i18next make up most of it, so the Phase 1 target of 170 KB gzipped is out of reach without changing libraries; everything that grows with each module loads lazily instead |
| Each module chunk (content + its interactives) | ≤ 120 KB gzipped; any interactive over 40 KB gets its own chunk |
| Fonts on a lesson page | about 180 KB of Literata (Latin + Latin-Extended) + 87 KB Source Sans 3 roman (its italic only where used); Devanagari (124 KB) only where Devanagari appears; all cached by the service worker |
| Images | none: all inline SVG |
| Largest Contentful Paint (mid-range phone, slow 4G) | < 2.5 s |
| Cumulative Layout Shift | < 0.05 (metric-matched fallback fonts) |
| Lighthouse mobile (Performance · Accessibility · Best practices) | ≥ 90 · 100 · 100 |

Only the first-load budget is enforced automatically; the others are targets, checked by hand at the end of each phase.

---

## 13. Testing and QA

| Layer | What is checked |
|---|---|
| **Engines** (Vitest) | Quality and taste tables against the anchors; simulator presets give the documented levels; agni rules; assessment scoring, rounding and type thresholds; food advice for single, dual and three-dosha types; sunrise and sunset within ±2 minutes of NOAA reference values for Delhi, Mumbai, Chennai, London, New York and Sydney across the year; season detection at every boundary and with the hemisphere flip; ritu sandhi windows; SM-2 intervals; unlock rules; exam draw proportions; same seed gives the same plan |
| **Content** (Vitest + zod) | Every rule in 03 § 12 |
| **Fonts** (`check-fonts.ts`) | Every shipped font file covers all IAST letters and has mark positioning |
| **Components** (Testing Library) | Each interactive works by keyboard alone, announces changes, and its text alternative renders |
| **End to end** (Playwright) | Onboarding → lesson → quiz → next lesson unlocked; export and import round trip; theme switching; a crawl of every lesson and folio at 375 px wide checks for no horizontal scroll and **no console errors**; internal links all resolve |
| **Accessibility** (axe) | No serious or critical issues on every route, light and dark |
| **Print** | Every cheat sheet fits on one page |
| **Browsers** | Chromium in CI on every push; WebKit and Firefox smoke tests before each phase hand-off |
| **Content accuracy** | A checklist per module before hand-off: tags present, citations checked, no invented quotes or verse numbers, safety notes present, anchors respected. Anything uncertain is listed in the phase report |

- **As built (final quality pass):** the end-to-end suite plays every interactive with the mouse and the keyboard, so the planned component tests were folded into it; the unit tests cover the logic behind the interactives. The 375 px crawl visits every folio of all 83 lessons and every module page, cheat sheet, practice tool, glossary entry and search it lists, in light and in dark, and fails on a console error, sideways scrolling, raw markup, a missing or broken page, or unfinished text (an "in preparation" note or a placeholder). The light pass then opens every internal link on those pages that it has not already visited. axe runs on 411 pages in both themes. Every cheat sheet and the certificate are printed to PDF and their pages counted: one page, or the sheet and then the learner's own page in Modules 9, 17, 18 and 19. Only Chromium runs: WebKit and Firefox are not installed where the course is built, and there is no CI until there is a host.

---

## 14. Internationalisation

English and Hindi. A switch in the top bar (हिंदी / English), and a Language setting on Me, change the interface
and the course text at once; the choice is saved with the other settings (`locale`) and in backups.

- **Interface strings**: `src/i18n/en.json`, bundled, and `src/i18n/hi/ui.json` with the same keys (i18next;
  plurals with `_one` / `_other`, which Hindi uses too, `_one` for 0 and 1). An empty Hindi string falls back to
  English.
- **Course text stays English in the content files.** Its Hindi lives in dictionaries from the English text to
  the Hindi (`src/i18n/hindi.ts`): `hi/core.json` for what any page can show (the course outline, pages, safety
  notes, badges, the practice list, seasons, citation names, and the routine and results the Me page shows from
  later modules), `hi/glossary.json` for the terms of translated modules, `hi/sources.json` for the notes on the
  Sources page, `hi/foods.json` for the notes and dish names of the food database (asked for by
  `src/content/foods` whenever it loads), `hi/herbs.json` for the herb database (each herb's English name maps to its
  everyday Hindi name; asked for by `src/content/herbs`), and one file per translated module (`hi/m01.json` …) for its lessons, cheat sheet and the text of
  its diagrams and interactives. `useL()` looks a text up there; a text with no Hindi shows in English.
- **Nothing Hindi loads for English readers.** Each file is its own chunk, fetched when a reader switches to Hindi
  or, in Hindi, when a page first needs it: a module's file comes with the module, its diagrams or its
  interactives (`loadModule`, `withHindi`, also on the practice, Me and cheat-sheet pages), the glossary's with the
  library, the Sources notes with that page. Switching waits for the files, so the page changes language in one
  step; offline, it stays in English and says why.
- **Honest about what is missing.** In Hindi, a lesson, module page, cheat sheet or tool from a module not yet
  translated shows a note that it is in English, and until every module is in Hindi the course map lists what is so far. Rich text
  that fell back to English, and reference entries (whose titles stay English), are marked `lang="en"`, so screen
  readers use an English voice for them; `<html lang>` follows the language.
- **Sanskrit in Hindi** is written in Devanagari: glossary terms show their Devanagari form instead of IAST, and
  the term popover leads with it. The glossary page follows the Devanagari alphabet under its first letters, and
  search shows Sanskrit and verses in Devanagari. Botanical names stay in Latin, marked `lang="la"`.
- **Borrowed text.** A module that shows text from another (the herb cards name the tastes of Module 8, the plan
  names the breathing practices of Module 16) lists it among its own sources in `hindi.test.ts`, so its Hindi
  file carries it and the page does not wait for the other module's file.
- **Checks**: `src/i18n/hindi.test.ts` fails if a translated part of the course has an English text without its
  Hindi, a leftover entry, or a translation that dropped markup (glossary links, references, links, placeholders,
  bold) or used IAST; `UPDATE_HI=1` regenerates the lists in course order. `tests/e2e/hindi.spec.ts` checks the
  switch, every lesson page, cheat sheet and tool, the glossary, search, the final exam and the certificate at 375 px
  for leftover English, and axe on Hindi pages.
- **Type**: Hindi body text in Noto Sans Devanagari beside Source Sans 3, headings in Noto Serif Devanagari beside
  Literata; taller lines, no letter-spacing, no synthetic italic. Style and word list: `docs/06-hindi-style.md`.
- No text is baked into SVGs: diagrams receive their labels from content, so they can be translated.
- Dates, times and numbers use `Intl` with `en-IN` or `hi-IN` (ordinary digits in both).

---

## 15. Privacy and safety

- **No accounts, cookies, analytics or third-party requests.** Fonts are self-hosted. Location is optional, rounded and kept on the device. Data leaves the device only when the learner exports it.
- **First run:** a short, clear note that Svastha is educational, not medical advice, with links to the disclaimer.
- **A "see a doctor" note recurs** (a BAMS Ayurvedic doctor and your own doctor), especially for pregnancy, children, chronic illness and anyone taking medicines.
- **Safety gates:** intense breathwork (Kapalabhati), the fasting guide and the Kitchari Day show contraindications that must be acknowledged before the tool opens. Panchakarma content carries a persistent "only under qualified medical supervision" banner.
- **Herb and formula cards** always show cautions, interactions and the shared heavy-metal and third-party-testing notice.
- **Pulse and tongue** interactives are labelled "illustration, not a self-diagnosis tool".
- **No extreme fasting or restrictive diets** anywhere; the content check enforces the claim-word rules.

---

## 16. Build and hosting

- `npm run build` runs the type check, the unit and content tests and the font check, then `vite build`, producing a static `dist/` folder. `npm run e2e` then runs the Playwright suite against it.
- Any static host works: GitHub Pages (from this repository with a GitHub Actions workflow), Netlify, Cloudflare Pages or Vercel. The base path is configurable for hosting in a subfolder.
- Deep links work on every host: the build copies `index.html` to `404.html` for GitHub Pages, and a rewrite rule is included for the others.
- **Installing as an app.** `public/manifest.webmanifest` (name, `standalone` display, cream background, icons in `public/icons/` including a maskable one and an Apple touch icon) and the service worker make the site installable: Chrome, Edge and Samsung Internet offer Install, Safari on iPhone and iPad offers Add to Home Screen. `src/app/install.ts` keeps the browser's install prompt for the "Install the app" section of the Me page, which shows a button where the browser offers one and the steps where it does not (iPhone and iPad), and says so once the app is installed. The section is hidden in the claude.ai preview.
- **The service worker** (`dist/sw.js`, registered by `src/app/install.ts` in production builds only, never in the preview). On install it saves every file the app can load (about 9 MB: the course, its Hindi, the fonts in WOFF2), so every lesson opens offline once the first visit has finished loading. Pages come from the network when online, so a new version shows on the next visit, and from the saved copy when offline (any address of the app, since they are all the same page); hashed files come from the saved copy first. Its version is a hash of the files and of the worker's code, so each build replaces it; the previous version's files are kept one update longer, for a tab still open on it. Cache lookups ignore `Vary`, which some servers add. Playwright blocks service workers except in `tests/e2e/offline.spec.ts`, which checks the manifest and its icons, then opens a lesson and the glossary with the network off.
- **Android app.** Capacitor (`capacitor.config.json`, the `android/` project) packs a build made with `VITE_TARGET=android` (`npm run build:android`, into `dist-android/`) into an APK; the app serves those files from the device, so it needs no network. `NATIVE` in `src/app/target.ts` leaves out the service worker and the install section; `src/app/native.ts` saves files through `@capacitor/filesystem` and the share sheet (`@capacitor/share`) and prints through `PrintPlugin` in `android/app/src/main/java/…`, which hands the WebView to Android's print service with the print styles applied. The website build drops that code. Capacitor pads the WebView clear of the status and navigation bars. `scripts/android-icons.mjs` draws the launcher icons and splash logo from `public/favicon.svg`; `scripts/copy-apk.mjs` copies the signed APK to `release/`.
- **Hosting in a folder:** `SVASTHA_BASE=/Firstofmany/ayurveda/ npm run build` builds for that address; the manifest, icons and worker use relative addresses, so they follow the base. On GitHub Pages a folder's own `404.html` is not used (only the site's top-level one is), so a deep link opened before the first visit falls on the site's 404 page; once the worker is installed, every address of the app opens, online or offline.
