# Svastha — Learn Ayurveda, Step by Step

**Status: Phase 8 is done. Modules 1–13 (lessons 1.1–13.4) are complete. Modules 14–19 show their outline and are marked "in preparation" until their phase.**

Svastha is an interactive, illustrated course that takes a complete beginner to confident everyday practice of Ayurveda: 7 levels, 19 modules and 83 lessons of 8–12 minutes, each with a custom diagram, a hands-on interactive, a "For you" box personalised to the learner's dosha, a small action for today, an honest "Tradition vs Evidence" panel and a 5-question quiz that explains every answer. It ends with a personal daily routine, seasonal guide and 7-day food plan.

The name comes from Sushruta's definition of a healthy person, *svastha* (स्वस्थ), "established in oneself", which lesson 1.3 unpacks line by line.

## Run it

```sh
cd svastha
npm install
npm run dev        # http://localhost:5173
npm run build      # type check, unit and content tests, font check, then a static build in dist/
npm run e2e        # after a build. Playwright: setup → lesson → quiz → unlock, every interactive played, backup round trip, 375 px crawl, axe, print
npm run build:preview  # the same app for a claude.ai preview page, in dist-preview/ (see below)
```

The preview build routes in memory, because the claude.ai viewer keeps the page at one address. That viewer runs pages in a sandboxed frame, so the preview switches off what the frame refuses: printing and export (each replaced by a short note), device location (the city picker stays) and, where the browser blocks storage there, saving progress (a banner says so). Everything else is the same code as the website build.

Phase 2 contains the app shell (light and dark, three text sizes, reduced motion), Today (live dosha clock from your sunrise, the current season, next lesson, habits, flashcards), the course map, module pages and printable cheat sheets, the lesson template with all its parts, setup, My Ayurveda (constitution, badges, habits, settings, place and seasons, export, import and erase), the glossary, search, spaced-repetition flashcards, the practice tools that exist so far (Live Dosha Clock, Quick Dosha Quiz), and the Sources, Disclaimer and About pages.

Phase 3 adds Module 2, *The Five Elements and Twenty Qualities* (lessons 2.1–2.4), and Module 3, *The Three Doshas* (lessons 3.1–3.5), each with its one-page cheat sheet. Their interactives: Elements in a Cup of Chai, Guna Sliders, Rebalance It, Element Combiner, a Signs Sort for each dosha, the Layered Body Map (with a Find-it game for the fifteen sub-doshas) and the Dosha Balance Simulator, which is also a practice tool. Their diagrams: the element yantras with their senses, the ten pairs of qualities, like increases like on a see-saw, elements to doshas, the seats of each dosha on the body, the fifteen sub-doshas as three rings, and cause to quality to dosha.

Phase 4 adds Module 4, *Your Constitution* (lessons 4.1–4.4), and Module 5, *Agni & Ama* (lessons 5.1–5.4). Module 4 brings the full Prakriti and Vikriti assessment (36 and 24 questions, answers kept as you go, results saved on the device), the Seven Types triangle with a portrait of each type, From Nature to Now (a learner's year on the triangle) and My Dosha Profile (constitution, state, three priorities and how the course adapts); its cheat sheet carries the learner's own result. From here on every "For you" box follows the saved result. Module 5's interactives are the Thirteen Fires, the Digestive Fire Simulator (also a practice tool, and it can start from your constitution), Ama Through the Day (two days compared, meal by meal, to the next morning) and the Agni Toolkit, which adds a habit to the tracker. Its diagrams: from a meal to the tissues, the four states of agni as four flames, how ama forms, and spices for each kind of fire. A safety note lists the digestive warning signs that need a doctor.

Phase 5 adds Module 6, *Tissues, Wastes, Channels & Ojas* (lessons 6.1–6.4), and Module 7, *How Imbalance Becomes Disease* (lessons 7.1–7.4). Module 6's interactives are the Nourishment Cascade (the seven tissues fed in turn, under each of the three commentators' pictures: milk into curd, irrigation channels and pigeons at the threshing floor), Natural Urges (Charaka's thirteen urges and what he says follows when each is held back), Channel Flow (five channels you can feel, under Charaka's four disturbances) and the Ojas Meter. Its diagrams: the seven tissues with their secondary tissues and wastes, healthy and out-of-balance wastes, a map of the channels, and the bees-and-honey simile beside the modern prana, tejas and ojas triangle. Module 7's interactives are the Six-Stage Scrubber (one dosha followed through Sushruta's six stages on a figure, from its seat to a weak spot), the Early Signals Radar (tick the week's signals, see which dosha they point to with one gentle correction, and save each week to the profile and the backup), a Consultation Walk-through of the eightfold examination, a Pulse Demo with a 30-second count of your own pulse, and a modern Tongue Map with four common coatings. Its diagrams: the six stages with the self-care window, early signals as a weather report, the eightfold examination, the three fingers on the wrist, and the tongue's zones. Lesson 7.4 opens every page with a note that pulse and tongue reading are shown as illustrations, not for self-diagnosis; safety notes in both modules say which changes in wastes, and which signs, need a doctor.

Phase 6 adds Module 8, *Six Tastes & Food Energetics* (lessons 8.1–8.5), and Module 9, *What to Eat for Your Body Type* (lessons 9.1–9.5), on a food database of about 180 foods and 98 dishes. Each food carries its tastes, potency, post-digestive effect, qualities, effect on each dosha and the diet styles it suits, and is tagged Classical or Modern. Module 8's interactives are the Taste Wheel (each taste with its two elements), the Taste Balancer (a bowl of up to six portions of tastes moves the three doshas), the Thermometer Sort (twenty foods placed as heating or cooling, with a reason for each), the Journey of a Food (taste, potency and post-digestive effect in turn, and a prabhava pair) and the Thali Builder (dishes on a thali, the tastes counted and the pairings the tradition keeps apart flagged, for any diet style). Its diagrams: the taste wheel with its elements, the tastes against the doshas, the potency thermometer, the digestion timeline and the anatomy of a thali. Module 9's interactives are the Food Explorer (every food sorted into favour, moderate and go easy on for any dosha or the learner's own type, filtered by food group and diet style, searchable by English, Hindi or Sanskrit name, and each food opening with its reasons), Sample Menus (a day for each dosha in Indian or global cuisine, for any diet style, with another option at every meal), the Dual-Type Resolver (two doshas and a season re-sort the foods; Family Pot gives one base dish a topping for each person at the table) and My Plate (the learner's own plate, food group by food group, with a look-up that suggests gentle swaps from the same group). Its diagrams: the Vata, Pitta and Kapha plates, the common ground of the dual types and the learner's own plate. The Food Explorer and My Plate also open in Practice. The Module 9 cheat sheet shows the learner's My Foods list on screen and prints it on a page of its own after the one-page sheet.

Phase 7 adds Module 10, *When & How to Eat* (lessons 10.1–10.5), and Module 11, *Dinacharya, the Ideal Day* (lessons 11.1–11.4). Module 10's interactives are the Dosha Clock Explorer (any hour on the modern or the classical clock, with what it suits), the Meal-Timing Planner (meal times from the learner's wake and sleep times, adjusted for their dosha and printed on the cheat sheet), the Eight Factors Wheel (three real meals judged by Charaka's eight factors, then fixed), the Food Combination Checker (two to four foods checked against the classical and modern combinations, with the reasons and the evidence; also a practice tool), a five-minute Mindful Bite and a Fasting Guide that opens only after a safety check. Its diagrams: the dosha clock over the day, the three-part stomach, the eight-factor wheel, the combination chart and the place setting with the ten rules of eating. Module 11's interactives are Your Day vs the Dosha Clock (six times from a usual weekday judged against today's sunrise, and one change added to the habits), an Abhyanga Guide (a safety check, the oil for each dosha, then a 13-minute self-massage area by area on a timer), the Evening Wind-Down Planner (cards ordered and timed back from the hour of sleep, with flags) and the Routine Builder (a routine for the learner's dosha, timed from their wake and sleep times, with practices switched on and off, times moved and three starred to start with; also a practice tool). Its diagrams: the ideal day as a ring over the dosha clock, the classical morning in the order of the Ashtanga Hridayam, the evening as lamps being lowered, and the learner's own routine as a timeline. The saved routine and wind-down print on the Module 11 cheat sheet and appear in My Ayurveda; the three starred practices go into the habit tracker.

Phase 8 adds Module 12, *Ritucharya, Living with the Seasons* (lessons 12.1–12.4), and Module 13, *The Mind and the Three Gunas* (lessons 13.1–13.4). Module 12's interactives are the Season Wheel (the six seasons with today's season and its dates where the learner lives, north or south of the equator; also a practice tool), Dosha Tides (how each dosha builds, flares and settles through the year, with a slider, play and the learner's own seasons), Seasonal Menus (dishes for the season under way, filtered by diet style, dosha and cooking), the Junction Planner (the fourteen days between two seasons as four dated steps, ticked off, with a step into the habits) and Seasons of a Life (Charaka's and Sushruta's stages of life and the leading dosha at any age, where the two classics disagree, beside a modern study of energy use). Its diagrams: the year wheel with the two half-years and the strength band, the doshas' yearly tides, the six regimens as tiles, the fourteen-day junction and the seasons of a life. The Module 12 cheat sheet lists the learner's own season dates and next junction. Module 13's interactives are the Guna Dial (eight everyday scenes in the triangle of the three qualities, with how each shows in thought, speech and action, and what helps), the Guna Mirror (a two-week reflection that is never saved, with prompts for a journal and advice to see a doctor when heaviness lasts; also a practice tool), Three Bowls (twenty foods and habits sorted into the sattvic, rajasic and tamasic bowls of modern yoga teaching, with garlic and onion disputed) and the Sattva Planner (up to three practices for the week, into the habit tracker and onto the cheat sheet). Its diagrams: the guna triangle, the dosha and guna grid, the three bowls and the sattva ladder. Safety notes cover seasonal cleansing and when the mind needs a doctor.

## The plan

| Document | What it covers |
|---|---|
| [01 · Curriculum](docs/01-curriculum.md) | Every level, module and lesson with its one-line summary, interactive, diagram and source tags; the cheat sheets and badges; the lesson template and a fully worked example lesson |
| [02 · Design system](docs/02-design-system.md) | The "modern illustrated manuscript" look: pigment palette with verified contrast, dosha colours, type, yantra-based icons, illustration rules, layout, motion, components, accessibility and voice |
| [Design specimen](docs/design-specimen.html) | A single page you can open in a browser: the palette, type, icons and key components working in light and dark mode, including a small dosha simulator and a quiz |
| [03 · Data schemas](docs/03-data-schemas.md) | TypeScript types for lessons, quizzes, the food database, herbs, glossary, assessment, practices and learner data, with example records and the rules that fail the build |
| [04 · Architecture](docs/04-architecture.md) | Stack, folders, routes, storage, the content pipeline, the models behind every simulation, personalisation, performance budgets, testing, privacy and hosting |

## Key decisions

1. **Stack:** React 19, TypeScript, Vite, Tailwind CSS 4, React Router, Motion (formerly Framer Motion), D3 (shapes and scales only), Zustand and zod, all current releases. It is a static site with lazy-loaded modules that works offline after the first visit.
2. **Lives in `svastha/`** in this repository. The meal planner at the root is left untouched.
3. **Content is typed data,** separate from the UI. A content check fails the build on placeholders, broken references, quizzes without explanations, missing safety notes or cautions, unverified verse numbers, or any departure from the accuracy anchors.
4. **Honesty is structural.** Every claim carries one of four tags (Classical, Yoga & Tantra, Modern, Research with a strong / moderate / limited / no-evidence rating). Verse numbers can only be entered with the edition they were checked against. Foods that arrived after the classical texts (tomato, potato, chilli…) are marked Modern. Rainbow chakra colours are labelled modern Western.
5. **The simulators are transparent.** One table of the 20 qualities drives the Dosha Balance Simulator, and every simulator has a "How this works" panel showing its rules and their sources.
6. **Personalisation follows "live by your prakriti, correct your vikriti".** A clearly raised Vikriti dosha becomes the focus; otherwise the Prakriti result does. Dual types get combined guidance.
7. **Soft locks:** finishing a lesson's quiz, with any score, unlocks the next lesson; 4 out of 5 marks it mastered. Locked lessons can still be opened, and "Skip ahead" unlocks everything.
8. **Sunrise and seasons:** the dosha clock is anchored to the learner's sunrise (from a city list, or the device location only if they tap for it; 6:00 if neither). The six Indian seasons are the default; learners elsewhere can choose a three-season temperate model (labelled Modern), with the hemisphere flipped and custom dates allowed.
9. **Type:** Literata for headings and IAST, Source Sans 3 for reading, Noto Serif Devanagari for Sanskrit. Fraunces was dropped after testing showed it cannot render several IAST letters (ṅ, ṝ, ḹ) or place macrons correctly; a build test now checks every font for full IAST support.
10. **Illustrations are all custom inline SVG.** Herbs, spices and the 60 or so most-used foods get their own drawings; the other foods use a drawn emblem for their category. Herb cards include a photo placeholder for identification.
11. **Privacy:** no accounts, analytics, cookies or third-party requests. Progress stays in the browser, with export and import.

## Build phases

Re-planned during Phase 3 to two modules per phase, so that every module ships complete.

| Phase | Scope |
|---|---|
| 1 · Plan | Curriculum, design system and specimen, data schemas, architecture ✔ |
| 2 · Foundation | App shell, design system in code, course map, lesson template, onboarding, profile and progress, glossary, search, flashcards, badges, export and import, sources and disclaimer pages, quick dosha quiz, and **Module 1 complete** ✔ |
| 3 | Modules 2–3: the five elements and twenty qualities; the three doshas (body map, Dosha Balance Simulator) ✔ |
| 4 | Modules 4–5: your constitution (the full Prakriti and Vikriti assessment); agni and ama (Digestive Fire Simulator) ✔ |
| 5 | Modules 6–7: tissues, wastes, channels and ojas; how imbalance becomes disease (pulse and tongue illustrations) ✔ |
| 6 | Modules 8–9: six tastes and food energetics (Thali Builder); what to eat for your body type (the full food database of about 180 foods, Food Explorer and My Plate) ✔ |
| 7 | Modules 10–11: when and how to eat (meal timing, incompatible foods); dinacharya, the ideal day (Routine Builder, abhyanga guide) ✔ |
| 8 | Modules 12–13: ritucharya, the seasons (Season Wheel); mind and the three gunas ✔ |
| 9 | Modules 14–15: prana, nadis and marma; the seven chakras |
| 10 | Modules 16–17: yoga, pranayama (Breath Pacer) and meditation by dosha; herbs, spices and the kitchen pharmacy |
| 11 | Modules 18–19: cleansing and rejuvenation; the capstone (Plan Generator, habit tracker, final exam, certificate), then a full QA pass: mobile, accessibility, performance, broken links and content accuracy |

After each phase: a report of what's done, what's next and anything uncertain. Since Phase 6, work carries straight on into the next phase.

## Settled questions

Answered after Phase 1 ("go with your defaults"):

1. The app lives in `svastha/` inside this repository.
2. Both season models: the six Indian seasons by default, and a temperate three-season model labelled Modern, with the hemisphere flipped and custom dates allowed.
3. Any quiz score unlocks the next lesson; 4 out of 5 marks it mastered.
4. Sunrise comes from a city list, or from the device location only when the learner asks; 6:00 if neither.
5. The name stays "Svastha — Learn Ayurveda, Step by Step".
6. No hosting yet. The build is a static folder that any host can serve.

---

*Svastha is educational and is not medical advice. It encourages learners to consult a qualified Ayurvedic doctor (BAMS) and their own doctor, especially in pregnancy, for children, with chronic illness or alongside medication.*
