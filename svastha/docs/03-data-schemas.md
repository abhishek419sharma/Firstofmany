# Svastha — Data Schemas

*Phase 1 plan · for review before any code is written*

All course content (lessons, quizzes, foods, herbs, glossary, assessment, practices, seasons) lives in typed data files, separate from the components that display it. An author can fix a quiz explanation or add a food without opening a component.

- **Source of truth:** a [zod](https://zod.dev) schema for every type below, in `src/content/schema/`. The TypeScript types are inferred from those schemas (`z.infer`); this document shows them as plain interfaces so they are easier to read.
- **Validation:** `npm run content:check` parses every content file against its schema and then runs the cross-checks in [§ 12](#12-validation-rules-the-build-fails-if). CI runs it on every push, and the build fails on any error.
- **Volumes** are listed in [§ 13](#13-content-volumes).

```
src/content/
  schema/              zod schemas (source of truth for every type here)
  levels.ts            7 levels
  modules.ts           19 modules, cheat sheets, badges
  lessons/m01/1-1.ts   one file per lesson; one lazy-loaded chunk per module
  exam-bank.ts         about 120 final-exam questions
  glossary.ts          Sanskrit terms
  foods/               foods.ts · dishes.ts · pairings.ts · groups.ts
  herbs/               herbs.ts · formulas.ts
  assessment/          quick.ts · prakriti.ts · vikriti.ts · portraits.ts
  sim/                 influences.ts · presets.ts · agni-rules.ts
  body/                doshas.ts · subdoshas.ts · dhatus.ts · chakras.ts · nadis.ts · marma.ts
  practices/           breath.ts · poses.ts · sequences.ts · meditations.ts
  time/                seasons.ts · clock.ts · cities.ts
  references.ts        papers, text editions, further reading
  safety.ts            reusable safety notes and gates
  badges.ts
```

---

## 1. Conventions

| Topic | Rule |
|---|---|
| **IDs** | Lowercase ASCII kebab-case (`mung-dal`, `tulsi`, `agni`). Lessons are `"M.L"` (`"1.3"`), modules `m1`–`m19`. **An ID never changes once shipped**, because saved progress and flashcards point at it; a rename adds an alias in `migrations.ts`. |
| **Languages** | Every learner-facing string is an `LText` or `LRich` object: `{ en, hi? }`. English ships first; a missing `hi` falls back to English and the element gets `lang="en"`. Interface labels (buttons, menus) live in message catalogues, not in content. |
| **Rich text** | `LRich` strings use a small markup, parsed at build time and never with `innerHTML`: `**bold**`, `*emphasis*`, `[[agni]]` (glossary term with tooltip and speak button), `[[agni\|fire]]` (custom label), `{sa\|kaṣāya}` (IAST with no glossary entry), `{deva\|अग्नि}` (Sanskrit in Devanagari), `{hi\|हल्दी}` (Hindi), `[text](/learn/1/4)` (internal link) and `[^saper-2008]` (citation marker linking to a reference). |
| **Sanskrit** | Devanagari plus IAST. IAST only: *ṃ* for anusvāra (not *ṁ*), *ṛ* for vocalic r (not *r̥*). All text is Unicode NFC. Names of texts and people in running English are plain (*Charaka*, *Sushruta Samhita*); IAST appears inside term markup. |
| **Dosha effects** | `Effect` runs from −2 to +2. **Negative means it decreases (pacifies) the dosha; positive means it increases (aggravates) it.** 0 is neutral. |
| **Time** | Timestamps are ISO 8601 strings. Clock times are local `"HH:MM"` (24 h). Durations name their unit (`minutes`, `seconds`). Dates for flashcards and habits are `"YYYY-MM-DD"` in the learner's time zone. |
| **Honesty** | Anything that makes a claim carries `tags: SourceTag[]`. Research claims also carry an `EvidenceLevel` and references. Verse numbers can only be entered together with the edition they were checked against ([§ 3](#3-sources-citations-and-evidence)). |

---

## 2. Shared primitives

```ts
// ── Language ────────────────────────────────────────────────────────
type Locale = 'en' | 'hi';
type LText = { en: string; hi?: string };          // plain text
type RichText = string & { __brand: 'RichText' };  // uses the markup in § 1
type LRich = { en: RichText; hi?: RichText };

type Sanskrit = { deva: string; iast: string };    // e.g. { deva: 'अग्नि', iast: 'agni' }

// ── Ayurvedic vocabulary (English keys; Sanskrit lives in the glossary) ──
type Dosha = 'vata' | 'pitta' | 'kapha';
type DoshaMap<T> = Record<Dosha, T>;
type DoshaVector = DoshaMap<number>;

/** Seven constitution types. Dual keys are unordered; the dominant dosha is stored separately. */
type ConstitutionType = 'V' | 'P' | 'K' | 'VP' | 'PK' | 'VK' | 'VPK';

type Element = 'space' | 'air' | 'fire' | 'water' | 'earth';   // ākāśa vāyu tejas jala pṛthvī

type Taste = 'sweet' | 'sour' | 'salty' | 'pungent' | 'bitter' | 'astringent';
//            madhura  amla    lavaṇa    kaṭu       tikta     kaṣāya

/** The 20 qualities as 10 opposite pairs (guṇa). */
type Guna =
  | 'heavy' | 'light'      // guru / laghu
  | 'slow' | 'sharp'       // manda / tīkṣṇa
  | 'cold' | 'hot'         // śīta / uṣṇa
  | 'oily' | 'dry'         // snigdha / rūkṣa
  | 'smooth' | 'rough'     // ślakṣṇa / khara
  | 'dense' | 'liquid'     // sāndra / drava
  | 'soft' | 'hard'        // mṛdu / kaṭhina
  | 'stable' | 'mobile'    // sthira / cala
  | 'subtle' | 'gross'     // sūkṣma / sthūla
  | 'clear' | 'sticky';    // viśada / picchila

type Virya = 'heating' | 'cooling';              // vīrya, potency
type Vipaka = 'sweet' | 'sour' | 'pungent';      // vipāka, post-digestive effect
type Effect = -2 | -1 | 0 | 1 | 2;               // − pacifies, + aggravates

type Season = 'shishira' | 'vasanta' | 'grishma' | 'varsha' | 'sharad' | 'hemanta';
type SeasonModel = 'indian-six' | 'temperate-three' | 'custom';

type DietPref = 'vegetarian' | 'vegan' | 'jain' | 'eggetarian' | 'non-veg';

// ── Pointers into registries (each is a string-literal union generated at build time) ──
type LessonId = `${number}.${number}`;
type ModuleId = `m${number}`;
type LevelId = 1 | 2 | 3 | 4 | 5 | 6 | 7;
type TermId = string;  type FoodId = string;  type DishId = string;   type HerbId = string;
type DiagramId = string; type ArtKey = string; type ReferenceId = string; type BadgeId = string;
type SafetyNoteId = string; type HabitTemplateId = string;

/** A styled placeholder where a licensed photo can be added later. */
interface PhotoSlot {
  alt: LText;                 // descriptive: what a photo would show, for identification
  caption?: LText;
  aspect: '1:1' | '4:3' | '3:2';
  src?: string;               // empty until a licensed photo is added
  credit?: string;            // required once src is set
}
```

---

## 3. Sources, citations and evidence

```ts
type SourceTag = 'classical' | 'yoga-tantra' | 'modern' | 'research';
//  Classical Ayurveda · Yoga & Tantra tradition · Modern interpretation · What research says

type EvidenceLevel = 'strong' | 'moderate' | 'limited' | 'none';

type ClassicalText =
  | 'charaka' | 'sushruta' | 'ashtanga-hridayam' | 'ashtanga-sangraha'
  | 'bhavaprakasha' | 'madhava-nidana' | 'sharngadhara'
  | 'shat-chakra-nirupana' | 'hatha-yoga-pradipika' | 'yoga-sutra' | 'atharvaveda' | 'bhagavad-gita';

type Sthana =
  | 'sutra' | 'nidana' | 'vimana' | 'sharira' | 'indriya'
  | 'chikitsa' | 'kalpa' | 'siddhi' | 'kalpa-siddhi' | 'uttara';

/** A pointer into a classical text. Chapter and verse are optional on purpose. */
interface Citation {
  text: ClassicalText;
  sthana?: Sthana;
  chapter?: number;            // only when certain
  verse?: string;              // only when checked; verse numbering differs between editions…
  checkedIn?: ReferenceId;     // …so a verse must name the edition it was checked against
}

/** Papers, translations and books, shown on the Sources page. */
interface Reference {
  id: ReferenceId;             // 'jamshidi-cohen-2017'
  kind: 'edition' | 'translation' | 'systematic-review' | 'meta-analysis' | 'review' | 'trial'
      | 'observational' | 'case-series' | 'laboratory' | 'book' | 'guideline' | 'website' | 'document';
  authors: string;
  year: number;
  title: string;
  venue?: string;              // journal or publisher
  doi?: string; pmid?: string; url?: string;
  why: LText;                  // why the course cites it
  furtherReading?: boolean;    // also listed under "Further reading"
  checked: string;             // "YYYY-MM-DD": when a person last confirmed these details
}

/** The "Tradition vs Evidence" panel. Several rows are allowed. */
interface EvidencePanel {
  rows: {
    topic: LText;
    tradition: { text: LRich; tags: SourceTag[]; cite?: Citation[] };
    research: { text: LRich; evidence: EvidenceLevel; refs: ReferenceId[] };
  }[];
}
```

---

## 4. Glossary

```ts
interface GlossaryTerm {
  id: TermId;                      // 'agni'
  sa: Sanskrit;                    // Devanagari + IAST
  say: string;                     // simple pronunciation, stressed syllable in capitals
  meaning: LText;                  // short (≤ 120 characters): shown in tooltips
  literal?: LText;                 // literal sense, when it differs from the meaning
  detail?: LRich;                  // longer note for the glossary page
  category: 'foundations' | 'doshas' | 'body' | 'food' | 'time' | 'mind'
          | 'subtle-body' | 'practices' | 'herbs' | 'texts';
  introducedIn: LessonId;          // first explained here; the tooltip links back to it
  seeAlso?: TermId[];
  speech?: { text?: string; voice?: 'hi-IN' | 'en-IN' };  // text-to-speech hint
}
```

Speech uses the Web Speech API. Few devices have a Sanskrit voice, so the speak button reads the Devanagari with a Hindi (`hi-IN`) voice, falls back to reading `say` with an English voice, and is hidden when no voice is available.

**Example**

```ts
{
  id: 'agni',
  sa: { deva: 'अग्नि', iast: 'agni' },
  say: 'UHG-nee',
  meaning: { en: 'Fire; the power of digestion and transformation in body and mind.' },
  detail: { en: 'Ayurveda counts 13 agnis: one central digestive fire, five for the elements and seven for the tissues. When people say "agni" they usually mean the central one, [[jatharagni]].' },
  category: 'foundations',
  introducedIn: '1.3',
  seeAlso: ['jatharagni', 'ama', 'ojas'],
}
```

---

## 5. Course structure

### Levels and modules

```ts
interface Level {
  id: LevelId;
  title: LText;                    // 'Foundations'
  sa: Sanskrit;                    // मूल mūla
  meaning: LText;                  // 'the root'
  modules: ModuleId[];
}

interface Module {
  id: ModuleId;
  level: LevelId;
  title: LText;
  sa: Sanskrit[];                  // one or more headline terms
  goal: LText;
  lessons: LessonId[];             // 3–5
  interactives: InteractiveId[];   // the module's interactives, for the course map
  cheatSheet: CheatSheet;
  badge: BadgeId;
}

/** A printable one-page summary at the end of each module. */
interface CheatSheet {
  title: LText;
  intro?: LRich;
  columns?: 3;  // three columns on wide screens and in print (e.g. one per dosha); two by default
  sections: { heading: LText; items: LRich[]; diagram?: DiagramId }[];
  personal?: 'dosha-profile' | 'meal-times' | 'routine' | 'plan';  // filled from the learner's data
  // The page footer (educational-use disclaimer and date) is added by the template.
}

interface Badge {
  id: BadgeId;
  title: LText;                    // 'First Leaf'
  description: LText;
  art: ArtKey;
  rule:
    | { kind: 'module-complete'; module: ModuleId }
    | { kind: 'level-mastered'; level: LevelId }        // every quiz 4/5 or better
    | { kind: 'assessment-complete' }
    | { kind: 'flashcards-reviewed'; count: number }
    | { kind: 'streak'; days: number }
    | { kind: 'exam-passed' };
}
```

### Lessons

A lesson is stored as named parts. The lesson template turns them into folios (pages) in a fixed order: title → hook → core (split at `folio-break`) → interactive → for you → try it today → tradition vs evidence (if present) → takeaways → 5 quiz folios → complete.

```ts
interface Lesson {
  id: LessonId;                    // '1.3'
  module: ModuleId;
  title: LText;
  sa?: Sanskrit;                   // headline term, where apt
  minutes: number;                 // 8–12
  tags: SourceTag[];
  objectives: LText[];             // 2–3
  hook: { text: LRich; art: ArtKey; setting: 'india' | 'global' };
  core: Block[];                   // must include at least one 'diagram' block
  interactives: InteractiveRef[];  // at least one
  forYou: ForYou;
  tryToday: TryToday;
  evidence?: EvidencePanel;        // "where relevant"
  takeaways: LText[];              // 3–5; each becomes a flashcard
  quiz: QuizQuestion[];            // exactly 5 (lesson 19.4 uses the final exam instead)
  introduces: TermId[];            // glossary terms first explained here
  safety?: SafetyNoteId[];         // shown inline, never hidden behind a click
}

type Block =
  | { type: 'p'; text: LRich; cite?: Citation[] }
  | { type: 'heading'; text: LText }
  | { type: 'list'; ordered?: boolean; items: LRich[] }
  | { type: 'diagram'; id: DiagramId; alt: LText; longDesc: LRich; caption?: LRich }
  | { type: 'interactive'; ref: InteractiveRef }               // a small inline one
  | { type: 'callout'; tone: 'note' | 'tip' | 'safety'; title?: LText; text: LRich; tags?: SourceTag[] }
  | { type: 'verse'; deva: string; iast: string; translation: LRich;
      source: Citation; translator: 'svastha' | ReferenceId } // never a verse without a source
  | { type: 'term'; term: TermId }                             // a large term card
  | { type: 'table'; caption: LText; columns: LText[]; rows: LRich[][] }
  | { type: 'compare'; left: { title: LText; items: LRich[] }; right: { title: LText; items: LRich[] } }
  | { type: 'steps'; steps: { title: LText; text: LRich; art?: ArtKey }[] }
  | { type: 'folio-break' };

interface ForYou {
  vata: LRich; pitta: LRich; kapha: LRich;
  dual?: Partial<Record<'VP' | 'PK' | 'VK', LRich>>;  // otherwise both single texts plus a joining line
  tridoshic?: LRich;
  unassessed?: LRich;              // default: a gentle prompt to take the quick quiz
}

interface TryToday {
  text: LRich;
  minutes: number;                 // ≤ 10
  habit?: { template: HabitTemplateId; label: LText };  // "Add to my habits"
}
```

### Quiz questions

Every option carries its own explanation, shown after answering.

```ts
type QuizQuestion = { id: string; prompt: LRich; objective?: number; examEligible?: boolean } & (
  | { kind: 'single'; options: { text: LRich; correct: boolean; why: LRich }[] }   // exactly one correct
  | { kind: 'multi';  options: { text: LRich; correct: boolean; why: LRich }[] }   // one or more correct
  | { kind: 'true-false'; answer: boolean; whyTrue: LRich; whyFalse: LRich }
  | { kind: 'order'; items: { text: LRich; why: LRich }[] }   // stored in the correct order; shuffled when shown
  | { kind: 'match'; pairs: { left: LRich; right: LRich; why: LRich }[] }
);

/** Final-exam bank entries say where they come from, so draws can be balanced by level. */
type ExamQuestion = QuizQuestion & { level: LevelId; module: ModuleId; lesson?: LessonId };
```

**Example: an excerpt of lesson 1.3 as data**

```ts
export default {
  id: '1.3',
  module: 'm1',
  title: { en: 'Two Aims and the Meaning of Health' },
  sa: { deva: 'स्वस्थ', iast: 'svastha' },
  minutes: 9,
  tags: ['classical', 'research'],
  objectives: [
    { en: "Name Ayurveda's two aims" },
    { en: "Explain each part of Sushruta's definition of health" },
    { en: 'Notice which part of your own health needs attention first' },
  ],
  hook: {
    setting: 'global',
    art: 'hook/blood-test',
    text: { en: 'Your yearly blood test comes back "all normal". Yet you wake up tired, feel bloated after lunch and snap at people by evening. Are you healthy?' },
  },
  core: [
    { type: 'p',
      text: { en: "Charaka states Ayurveda's purpose plainly: to protect the health of the healthy and to relieve the illness of the sick. Prevention comes first." },
      cite: [{ text: 'charaka', sthana: 'sutra', chapter: 30 }] },
    { type: 'verse',
      deva: 'समदोषः समाग्निश्च समधातुमलक्रियः ।\nप्रसन्नात्मेन्द्रियमनाः स्वस्थ इत्यभिधीयते ॥',
      iast: 'samadoṣaḥ samāgniś ca samadhātumalakriyaḥ |\nprasannātmendriyamanāḥ svastha ity abhidhīyate ||',
      translation: { en: 'One whose [[dosha|doshas]] are balanced, whose [[agni]] is balanced, whose tissues and wastes work in balance, and whose self, senses and mind are clear and content, is called [[svastha]], healthy.' },
      source: { text: 'sushruta', sthana: 'sutra', chapter: 15 },   // chapter only: verse numbers vary by edition
      translator: 'svastha' },
    { type: 'diagram', id: 'health-mandala-verse',
      alt: { en: "Sushruta's verse mapped onto a six-part circle." },
      longDesc: { en: 'Each phrase of the verse sits in one segment: balanced doshas, balanced agni, balanced tissues, balanced wastes, a content self, and clear senses and mind. Agni sits at the centre.' } },
    // …
  ],
  interactives: [{ id: 'health-mandala',
    prompt: { en: 'Tap each segment to see what it means and how it shows up in everyday life.' } }],
  quiz: [
    { id: '1.3-q1', kind: 'single', examEligible: true,
      prompt: { en: "What are Ayurveda's two aims, according to Charaka?" },
      options: [
        { correct: true,  text: { en: 'Protect the health of the healthy and relieve the illness of the sick' },
          why: { en: 'Charaka puts prevention first and treatment second.' } },
        { correct: false, text: { en: 'Cure every disease and extend life to 100 years' },
          why: { en: 'No classical text promises to cure everything.' } },
        { correct: false, text: { en: 'Balance the doshas through a vegetarian diet' },
          why: { en: 'Diet is one tool, not the aim, and the classical texts include meat in their diets.' } },
        { correct: false, text: { en: 'Prevent ageing' },
          why: { en: 'Rejuvenation is one of the eight branches, not the purpose of the whole system.' } },
      ] },
    // …four more
  ],
  // forYou, tryToday, evidence, takeaways and introduces as in the curriculum's worked example
} satisfies Lesson;
```

---

## 6. Interactives and diagrams

Interactives and diagrams are React components registered by ID. Content refers to them only by ID and props, so a lesson file never imports a component.

```ts
type InteractiveId =
  // Level 1
  | 'kitchen-ayurveda' | 'history-timeline' | 'health-mandala' | 'pillars-tripod' | 'quick-dosha-quiz'
  | 'chai-elements' | 'guna-sliders' | 'rebalance-it' | 'element-combiner'
  | 'signs-sort' | 'body-map' | 'dosha-simulator'
  | 'seven-types-triangle' | 'nature-to-now' | 'assessment' | 'dosha-profile'
  // Level 2
  | 'thirteen-fires' | 'agni-simulator' | 'ama-day' | 'agni-toolkit'
  | 'nourishment-cascade' | 'natural-urges' | 'channel-flow' | 'ojas-meter'
  | 'six-stage-scrubber' | 'early-signals-radar' | 'consultation-walkthrough' | 'pulse-demo' | 'tongue-map'
  // Level 3
  | 'taste-wheel' | 'taste-balancer' | 'thermometer-sort' | 'food-journey' | 'thali-builder'
  | 'food-explorer' | 'sample-menus' | 'dual-type-resolver' | 'my-plate'
  | 'dosha-clock' | 'meal-timing-planner' | 'eight-factors-wheel' | 'combination-checker'
  | 'mindful-bite' | 'fasting-guide'
  // Level 4
  | 'day-vs-clock' | 'abhyanga-guide' | 'wind-down-planner' | 'routine-builder'
  | 'season-wheel' | 'dosha-tides' | 'seasonal-menus' | 'junction-planner' | 'life-stage-slider'
  // Level 5
  | 'guna-dial' | 'guna-mirror' | 'three-bowls' | 'sattva-planner'
  | 'vayu-directions' | 'nadi-animation' | 'marma-layer' | 'self-marma'
  | 'chakra-explorer' | 'energy-rising' | 'correspondences-matrix' | 'chakra-meditation'
  // Level 6
  | 'pose-three-ways' | 'surya-namaskar' | 'pose-player' | 'breath-pacer' | 'meditation-timer'
  | 'read-the-label' | 'spice-rack' | 'herb-cards' | 'formula-builder'
  | 'which-path' | 'panchakarma-flow' | 'kitchari-builder' | 'rasayana-wheel'
  // Level 7
  | 'concept-map' | 'plan-generator' | 'habit-tracker' | 'final-exam' | 'certificate';

/** How a lesson places an interactive. Props are checked against the values listed for it in INTERACTIVE_PROPS (src/interactives/ids.ts). */
interface InteractiveRef {
  id: InteractiveId;
  props?: Record<string, unknown>;  // e.g. { dosha: 'vata' } for signs-sort, { layers: ['marma'] } for body-map
  prompt: LText;                    // the short "what to try" line
}

/** The registry entry: one per interactive. */
interface InteractiveDef {
  id: InteractiveId;
  title: LText;
  kind: 'simulation' | 'tool' | 'explorer' | 'game' | 'animation' | 'guided-practice' | 'assessment';
  load: () => Promise<{ default: React.ComponentType<any> }>;  // lazy
  propsSchema?: ZodType;
  textAlternative: LRich;           // the same lesson in words, for screen readers and no-JS
  usesProfile?: boolean;            // personalises when a profile exists
  safetyGate?: SafetyNoteId;        // must be acknowledged before it opens (e.g. Kapalabhati, fasting)
}

interface DiagramDef {
  id: DiagramId;
  load: () => Promise<{ default: React.ComponentType<{ title: string }> }>;
  defaultAlt: LText;
}
```

Repeated interactives take props: `signs-sort` (`dosha`), `food-explorer` (`view`), `chakra-explorer` (`range`), `herb-cards` (`set`). Lesson 14.3's "Marma Layer" is its own interactive, `marma-layer`, with drawings of each region, and 14.2's nostril check is part of `nadi-animation`.

---

## 7. Food database

One database powers the Food Explorer, Thali Builder, Combination Checker, My Plate, sample menus, seasonal menus, the Kitchari Builder and the capstone meal plan.

> **As built (Phase 6).** The types in `src/content/foods/types.ts` are a leaner version of the plan below, kept free of zod so the database loads only with the food tools. A `Food` has `id`, `name` (`en`, `hi`, romanised `lat`, Sanskrit `sa`), `aliases`, `category`, `tastes` (strongest first), `virya` with `strong` for strongly heating or cooling, `vipaka`, `qualities`, `effects` (−2 to +2 on each dosha), an optional `note`, `contains`, `diets` (derived), `era` and source `tags`. Seasonal notes, cooking changes, regions, citations per food and drawings are not in the data yet: notes cite a chapter only where it was checked (docs/05-source-checks.md). A `Dish` lists its `ingredients` by id and gives its `tastes`, `virya` and `effects` as cooked rather than computing them, with `course`, `meals`, a two-way `cuisine` (Indian or global) and derived `contains` and `diets`. Pairings use five of Charaka's kinds (`virya`, `matra`, `samskara`, `samyoga`, `kala`) and may name a dish as well as a food or group. Menus (`menus.ts`) are plates of item ids for each dosha, cuisine and meal, ordered so the first plate that suits a diet is shown; `FamilyPot` is a shared base plate with toppings and a tip for each dosha. The verdict is `'favour' | 'moderate' | 'reduce'` (shown as Favour, Moderate and Go easy on), computed by `engine/food.ts` (docs/04-architecture.md § 7.5).

```ts
type FoodCategory =
  | 'grains' | 'pulses' | 'vegetables' | 'fruits' | 'dairy' | 'oils-fats'
  | 'spices-herbs' | 'nuts-seeds' | 'sweeteners' | 'drinks'
  | 'meat' | 'fish-seafood' | 'eggs' | 'condiments';

/** What a food contains. Diet tags are derived from this, not typed by hand. */
type Contains =
  | 'dairy' | 'egg' | 'meat' | 'fish' | 'honey'
  | 'root-vegetable' | 'onion-garlic' | 'alcohol' | 'gluten';

interface Food {
  id: FoodId;                              // 'mung-dal'
  name: {
    en: string;                            // 'Mung dal (split, hulled)'
    hi: string;                            // Devanagari: 'मूँग दाल'
    hiLatn?: string;                       // as commonly written in English: 'moong dal'
    sa?: Sanskrit;                         // classical name where one exists
  };
  aliases?: string[];                      // extra search terms
  category: FoodCategory;
  tastes: Taste[];                         // main tastes, strongest first
  anurasa?: Taste[];                       // secondary taste
  virya: Virya;
  viryaStrength?: 1 | 2;                   // mildly or strongly heating or cooling
  vipaka: Vipaka;
  qualities: Guna[];
  effects: DoshaMap<Effect>;               // −2 … +2
  effectNotes?: LText;                     // when the effect depends on the form or amount
  prep?: { method: LText; change: Partial<DoshaVector>; note: LText }[];  // how cooking changes it
  seasons: { favour?: Season[]; reduce?: Season[]; note: LText };          // seasonal notes
  contains: Contains[];
  diets: DietPref[];                       // derived at build time from `contains`
  regions: ('india' | 'global')[];
  era: 'classical' | 'later';              // 'later': not in the classical texts (tomato, potato, chilli, coffee…)
  basis: { tags: SourceTag[]; cite?: Citation[]; note?: LText };  // where the energetics come from
  incompatible: PairingId[];               // derived from pairings.ts (see below)
  art: ArtKey;
  thali?: { slot: 'grain' | 'dal' | 'vegetable' | 'raita' | 'chutney' | 'sweet' | 'drink' | 'side' };
}
```

**Diet rules** (one place, applied to every food and dish): vegan excludes dairy, egg, meat, fish and honey. Vegetarian excludes egg, meat and fish. Eggetarian excludes meat and fish. Jain excludes egg, meat, fish, honey, root vegetables, onion and garlic. Non-veg excludes nothing. Jain practice varies, and the onboarding screen says so.

**Foods that arrived after the classical texts** (tomato, potato, chilli, maize, coffee and others) are marked `era: 'later'`. Their energetics come from modern Ayurvedic authors, so their `basis.tags` must include `'modern'`, and the Food Explorer shows the Modern tag on them.

**Incompatible pairings** are kept in their own table, because many rules cover a whole group ("milk with sour fruit"). Each food's `incompatible` list is generated from it.

```ts
type PairingId = string;
type FoodRef = { food: FoodId } | { group: FoodGroupId };   // groups: 'sour-fruit', 'fish-seafood', …
type FoodGroupId = string;

/** Charaka's 18 kinds of incompatibility (Charaka Samhita, Sutrasthana ch. 26). */
type ViruddhaKind =
  | 'desha' | 'kala' | 'agni' | 'matra' | 'satmya' | 'dosha' | 'samskara' | 'virya' | 'koshtha'
  | 'avastha' | 'krama' | 'parihara' | 'upachara' | 'paka' | 'samyoga' | 'hridya' | 'sampad' | 'vidhi';

interface Pairing {
  id: PairingId;
  foods: [FoodRef] | [FoodRef, FoodRef];   // one food for rules like "honey, when heated"
  condition?: LText;                       // 'in equal amounts', 'when heated'
  kind: ViruddhaKind;
  verdict: 'traditionally-avoided' | 'go-easy';
  tags: SourceTag[];                       // 'classical' (in the texts) or 'modern' (later teaching)
  cite?: Citation[];
  evidence: EvidenceLevel;                 // research evidence of harm, usually 'none' or 'limited'
  why: LRich;                              // the traditional reasoning, in plain words
  alternative: LRich;                      // the kinder suggestion the checker offers
}

/** Dishes for the Thali Builder, menus and meal plans. Tastes and effects are computed from ingredients. */
interface Dish {
  id: DishId;                              // 'kitchari'
  name: { en: string; hi: string; hiLatn?: string };
  course: 'breakfast' | 'grain' | 'bread' | 'dal-soup' | 'vegetable' | 'raita-salad'
        | 'chutney' | 'sweet' | 'drink' | 'snack' | 'one-pot';
  meals: ('breakfast' | 'lunch' | 'dinner' | 'snack')[];
  cuisine: 'north-indian' | 'south-indian' | 'east-indian' | 'west-indian' | 'global';
  ingredients: { food: FoodId; share: number }[];  // shares add up to 1
  method?: LText[];                        // short recipe, where a lesson uses one
  effectsOverride?: { effects: DoshaMap<Effect>; reason: LText };  // when cooking changes the sum
  seasons?: Season[];
  art: ArtKey;
}
```

**Example food**

```ts
{
  id: 'mung-dal',
  name: { en: 'Mung dal (split, hulled)', hi: 'मूँग दाल', hiLatn: 'moong dal', sa: { deva: 'मुद्ग', iast: 'mudga' } },
  aliases: ['moong', 'yellow mung', 'split green gram'],
  category: 'pulses',
  tastes: ['astringent', 'sweet'],
  virya: 'cooling',
  vipaka: 'pungent',
  qualities: ['light', 'dry', 'cold'],
  effects: { vata: 0, pitta: -1, kapha: -1 },
  effectNotes: { en: 'Dry and light, so it can slightly unsettle Vata on its own. Split, hulled and cooked soft with ghee, cumin and ginger, it suits Vata too, which is why kitchari is the classic easy meal.' },
  prep: [{ method: { en: 'Cooked soft with ghee and warming spices' }, change: { vata: -1 },
           note: { en: 'Ghee adds the oiliness Vata needs; the spices help digestion.' } }],
  seasons: { favour: ['sharad'], note: { en: 'Ashtanga Hridayam lists mung among the foods for Sharad, the hot autumn. Light and easy to digest, it suits any time digestion is weak, such as the rains or after illness.' } },
  contains: [],
  diets: ['vegan', 'vegetarian', 'jain', 'eggetarian', 'non-veg'],   // derived
  regions: ['india', 'global'],
  era: 'classical',
  basis: {
    tags: ['classical'],
    cite: [{ text: 'charaka', sthana: 'sutra', chapter: 25 }, { text: 'charaka', sthana: 'sutra', chapter: 27 },
           { text: 'ashtanga-hridayam', sthana: 'sutra', chapter: 3 }],
    note: { en: 'Charaka names mung the best of the pulses (ch. 25) and describes its qualities in the chapter on food and drink (ch. 27).' },
  },
  incompatible: [],                         // derived from pairings.ts
  art: 'food/mung-dal',
  thali: { slot: 'dal' },
}
```

**Example pairing**

```ts
{
  id: 'milk-fish',
  foods: [{ food: 'milk' }, { group: 'fish-seafood' }],
  kind: 'virya',
  verdict: 'traditionally-avoided',
  tags: ['classical', 'research'],
  cite: [{ text: 'charaka', sthana: 'sutra', chapter: 26 }],
  evidence: 'none',
  why: { en: 'Charaka gives this as a classic example: milk is cooling and fish is heating, and both are said to clog the body\'s channels ({sa|abhiṣyandi}). Taken together, they are said to upset digestion.' },
  alternative: { en: 'Keep milk and fish for separate meals; a fish curry goes well with rice and a sour or spiced side instead of a milk-based one.' },
}
```

---

## 8. Herbs and formulas

```ts
type PlantPart = 'leaf' | 'root' | 'rhizome' | 'seed' | 'fruit' | 'flower' | 'bark' | 'stem' | 'resin' | 'whole-plant';

interface Herb {
  id: HerbId;                              // 'tulsi'
  names: {
    sanskrit: Sanskrit;
    english: string;
    hindi: { deva: string; latn: string };
    latin: string;                         // accepted botanical name
    latinSynonyms?: string[];              // older names still found on labels
    family: string;
  };
  identityNote?: LText;                    // when one common name covers different plants
  kind: 'spice' | 'herb';
  partsUsed: PlantPart[];
  tastes: Taste[];
  virya: Virya;
  vipaka: Vipaka;
  qualities: Guna[];
  prabhava?: LText;                        // special action that the energetics don't explain
  effects: DoshaMap<Effect>;               // dosha effects
  actions: LText[];                        // traditional actions in plain English
  traditionalUses: { text: LRich; tags: SourceTag[]; cite?: Citation[] }[];
  kitchenUse?: LRich;                      // everyday, food-level use
  evidence: EvidenceLevel;                 // overall rating, shown on the card front
  research: { topic: LText; evidence: EvidenceLevel; summary: LRich; refs: ReferenceId[] }[];
  cautions: LText[];                       // never empty
  interactions: {                          // never empty: if none are documented, one entry says so
    drugs: LText;                          // a drug class with examples
    effect: LText;
    level: 'documented' | 'theoretical' | 'none-known';
    refs?: ReferenceId[];
  }[];
  pregnancy: 'avoid' | 'culinary-amounts-only' | 'ask-your-doctor';
  art: ArtKey;                             // fine-line illustration
  photo: PhotoSlot;                        // for identification
  tags: SourceTag[];
}

interface Formula {
  id: string;                              // 'ccf-tea'
  name: { en: string; hi?: string; hiLatn?: string; sa?: Sanskrit };
  origin: 'classical' | 'household' | 'modern';
  cite?: Citation[];                       // e.g. Chyawanprash: Charaka Samhita, Chikitsa Sthana ch. 1
  ingredients: { item: { herb: HerbId } | { food: FoodId }; parts: number }[];
  method: LText[];
  effects: DoshaMap<Effect>;
  variations?: Partial<DoshaMap<LText>>;   // dosha variations for the recipe card
  uses: LRich;
  evidence: EvidenceLevel;
  research?: { summary: LRich; refs: ReferenceId[] };
  cautions: LText[];                       // never empty
  tags: SourceTag[];
}
```

Every herb card and formula card also shows one shared product-safety notice (heavy metals have been found in some Ayurvedic products; choose third-party-tested brands; tell your doctor and pharmacist what you take). It comes from `safety.ts`, so it cannot be left off a card.

**Example herb**

```ts
{
  id: 'tulsi',
  names: {
    sanskrit: { deva: 'तुलसी', iast: 'tulasī' },
    english: 'Holy basil',
    hindi: { deva: 'तुलसी', latn: 'tulsi' },
    latin: 'Ocimum tenuiflorum',
    latinSynonyms: ['Ocimum sanctum'],
    family: 'Lamiaceae',
  },
  kind: 'herb',
  partsUsed: ['leaf', 'seed'],
  tastes: ['pungent', 'bitter'],
  virya: 'heating',
  vipaka: 'pungent',
  qualities: ['light', 'dry'],
  effects: { vata: -1, pitta: 1, kapha: -1 },
  actions: [{ en: 'Eases cough and congestion' }, { en: 'Kindles digestion' }, { en: 'Supports resilience to stress' }],
  traditionalUses: [{ text: { en: 'Coughs, colds and fevers. Many Indian homes keep a tulsi plant in the courtyard and tend it daily.' }, tags: ['classical'] }],
  kitchenUse: { en: 'Steep 5–6 fresh leaves in a cup of hot water for 5 minutes, or add them to ginger tea.' },
  evidence: 'limited',
  research: [{
    topic: { en: 'Metabolic, immune and stress-related outcomes' },
    evidence: 'limited',
    summary: { en: 'A 2017 systematic review found 24 human studies, all reporting favourable effects and none reporting serious side effects, but most were small, short and of mixed quality.' },
    refs: ['jamshidi-cohen-2017'],
  }],
  cautions: [
    { en: 'May lower blood sugar: take care if you have diabetes, especially if you take medicine for it.' },
    { en: 'Medicinal doses are not advised in pregnancy, while breastfeeding or when trying to conceive (animal studies suggest effects on fertility).' },
    { en: 'May slow blood clotting: stop medicinal doses two weeks before surgery.' },
  ],
  interactions: [
    { drugs: { en: 'Diabetes medicines (for example insulin, metformin)' }, effect: { en: 'Blood sugar may fall too low.' }, level: 'theoretical' },
    { drugs: { en: 'Blood thinners (for example warfarin, aspirin, clopidogrel)' }, effect: { en: 'Possible added bleeding risk.' }, level: 'theoretical' },
  ],
  pregnancy: 'culinary-amounts-only',
  art: 'herb/tulsi',
  photo: {
    alt: { en: 'A tulsi plant up close: purple-tinged stems, oval leaves with softly toothed edges, and slender spikes of small purple-white flowers.' },
    aspect: '4:3',
  },
  tags: ['classical', 'research'],
}
```

---

## 9. Assessment

The quick quiz (10 questions), the Prakriti assessment (36) and the Vikriti check (24) share one format.

```ts
interface AssessmentQuestion {
  id: string;                              // 'pk-frame-01'
  set: 'quick' | 'prakriti' | 'vikriti';
  domain: 'frame' | 'skin-hair' | 'appetite-digestion' | 'elimination' | 'sleep'
        | 'temperature' | 'energy-activity' | 'mind' | 'emotions' | 'speech-memory';
  prompt: LText;
  options: {
    id: string;
    text: LText;
    score: Partial<DoshaVector>;           // usually one dosha = 1; {} is the Vikriti "none of these / steady"
  }[];
  art?: ArtKey;
}

/** Domain weights are data, shown openly to the learner in lesson 4.3. */
const DOMAIN_WEIGHT: Record<AssessmentQuestion['domain'], number> = {
  frame: 1.5,                                               // the most stable trait over a lifetime
  'skin-hair': 1, 'appetite-digestion': 1, elimination: 1, sleep: 1, temperature: 1, 'energy-activity': 1,
  mind: 0.75, emotions: 0.75, 'speech-memory': 0.75,        // most affected by current mood and circumstances
};

interface AssessmentResult {
  set: 'quick' | 'prakriti' | 'vikriti';
  version: number;                         // question-set version, so old results stay readable
  takenAt: string;
  answers: Record<string, string>;         // question id → option id
  percent: DoshaVector;                    // sums to 100
  type: ConstitutionType;                  // tridoshic if max − min ≤ 10 points; dual if top two ≤ 10 apart
  order: Dosha[];                          // strongest first ('VP' with order [pitta, vata] reads "Pitta-Vata")
  closeCall: boolean;                      // a margin within 3 points of a threshold: the result says so
  steady?: boolean;                        // Vikriti only: too few signs of imbalance to name one
}

/** Plain-English portraits for the seven types, used by the profile and lesson 4.1. */
interface TypePortrait {
  type: ConstitutionType;
  title: LText;                            // 'Pitta-Kapha'
  body: LRich; mind: LRich; strengths: LText[]; watchOuts: LText[];
  priorities: LText[];                     // top three balancing priorities
  art: ArtKey;
}
```

**Example**

```ts
{
  id: 'pk-frame-01',
  set: 'prakriti',
  domain: 'frame',
  prompt: { en: 'For most of your life, your build has been…' },
  options: [
    { id: 'a', text: { en: 'Slim and light; I find it hard to gain weight' },          score: { vata: 1 } },
    { id: 'b', text: { en: 'Medium and muscular; I gain or lose weight fairly easily' }, score: { pitta: 1 } },
    { id: 'c', text: { en: 'Broad and solid; I gain weight easily and lose it slowly' }, score: { kapha: 1 } },
  ],
}
```

---

## 10. Simulations, practices, body and time

The rules behind the simulators are data too, so a teacher can review them without reading code. How they are combined is described in `04-architecture.md`.

```ts
/** A Dosha Balance Simulator input: qualities and tastes drive the doshas, never hand-set numbers… */
interface Influence {
  id: string;                              // 'weather-cold-windy'
  group: 'season' | 'time-of-day' | 'weather' | 'meal-taste' | 'meal-temperature'
       | 'sleep' | 'stress' | 'exercise' | 'travel';
  label: LText;
  qualities?: Partial<Record<Guna, number>>;   // 0–1 strength of each quality
  tastes?: Partial<Record<Taste, number>>;
  direct?: Partial<DoshaVector>;           // …except season and time of day, which follow the classical cycle
  why: LText;                              // the one-line "why" shown when it changes a meter
  tags: SourceTag[];
}

interface Preset {
  id: string;                              // 'monsoon-travel-salads'
  label: LText;                            // 'Monsoon + travel + cold salads'
  picks: Partial<Record<Influence['group'], string>>;
  story: LText;
}

/** Digestive Fire Simulator rules: each rule is a readable condition with a tip. */
interface AgniRule {
  id: string;                              // 'eating-before-digested'
  when: AgniCondition;                     // a small serialisable condition (e.g. { timing: 'within-2h-of-last-meal' })
  shifts: { irregular?: number; sharp?: number; slow?: number; ama?: number };
  why: LText;
  tip: LText;
  tags: SourceTag[];
  cite?: Citation[];
}

interface BreathTechnique {
  id: 'nadi-shodhana' | 'bhramari' | 'sheetali' | 'ujjayi' | 'kapalabhati' | 'even-breath';
  name: LText; sa: Sanskrit;
  pattern:
    | { kind: 'paced'; inhale: number; holdIn: number; exhale: number; holdOut: number; nostril?: 'alternate' }
    | { kind: 'pulsed'; strokesPerMinute: number; strokesPerRound: number; restSeconds: number };
  rounds: { beginner: number; max: number };
  intensity: 'gentle' | 'moderate' | 'intense';
  suits: Partial<DoshaMap<'favour' | 'fine' | 'go-easy'>>;
  howTo: LText[];
  contraindications: LText[];              // shown before starting; never empty for 'intense'
  gate?: SafetyNoteId;                     // required for 'intense'
  tags: SourceTag[];
}

interface Pose {
  id: string; name: LText; sa: Sanskrit;
  figure: ArtKey;                          // line figure (with keyframes for transitions)
  forDosha: DoshaMap<LText>;               // how to adapt the pose
  cautions: LText[];
  holdSeconds: number;
}

interface Chakra {
  id: 'muladhara' | 'svadhishthana' | 'manipura' | 'anahata' | 'vishuddha' | 'ajna' | 'sahasrara';
  sa: Sanskrit; meaning: LText; location: LText;
  petals: 4 | 6 | 10 | 12 | 16 | 2 | 1000;
  element?: Element;                       // the upper two are beyond the five elements
  bija?: Sanskrit;                         // seed syllable, where the tradition gives one
  yantra: { shape: string; colour: LText };      // traditional, Yoga & Tantra
  traditionalColour: LText;                // as described in the Ṣaṭ-cakra-nirūpaṇa (16th century)
  modernColour: { name: LText; hex: string; tags: ['modern'] };  // the rainbow scheme: always labelled
  links: { vayu?: { value: string; tags: SourceTag[] }; dosha?: { value: Dosha; tags: ['modern'] } };
  practices: LRich[];
  tags: SourceTag[];                       // must include 'yoga-tantra'
}

interface MarmaPoint {
  id: string; sa: Sanskrit;
  region: 'upper-limb' | 'lower-limb' | 'abdomen-chest' | 'back' | 'head-neck';
  count: number;                           // 1, or 2 / 4 for paired points; all counts sum to 107
  position: { x: number; y: number; side: 'front' | 'back' };   // on the body-map artwork
  structure?: LText;                       // Sushruta's tissue type, where the lesson shows it
  selfCare: false | { howTo: LText[]; seconds: number };   // only gentle points are offered for self-care
  cautions: LText[];
  tags: ['classical', ...SourceTag[]];
  cite: Citation[];                        // Sushruta Samhita, Sharira Sthana ch. 6
}

interface SeasonInfo {
  id: Season; sa: Sanskrit; english: LText;
  startsAround: { month: number; day: 15 };           // Indian six-season model
  doshaCycle: Partial<DoshaMap<'builds' | 'flares' | 'settles'>>;
  diet: { favour: LRich[]; reduce: LRich[]; tastes: Taste[] };
  routine: LRich[];
  tags: SourceTag[];
}

interface City { id: string; name: string; country: string; lat: number; lon: number; tz: string }
```

Example chakra (petal and yantra details from the *Ṣaṭ-cakra-nirūpaṇa*; the rainbow colour is labelled Modern):

```ts
{
  id: 'muladhara',
  sa: { deva: 'मूलाधार', iast: 'mūlādhāra' },
  meaning: { en: 'Root support' },
  location: { en: 'The base of the spine, at the pelvic floor' },
  petals: 4,
  element: 'earth',
  bija: { deva: 'लं', iast: 'laṃ' },
  yantra: { shape: 'square', colour: { en: 'yellow' } },
  traditionalColour: { en: 'Four red petals around a yellow square' },
  modernColour: { name: { en: 'red' }, hex: '#B23A2E', tags: ['modern'] },
  links: { vayu: { value: 'apana', tags: ['modern'] } },
  practices: [{ en: 'Standing poses with the feet grounded, walking barefoot on grass, a steady daily routine.' }],
  tags: ['yoga-tantra', 'modern'],
}
```

---

## 11. Learner data (stored in the browser)

Everything the learner creates stays in `localStorage`: no login, no server. Each slice is a separately versioned key, so one slice can be migrated or reset without touching the others.

| Key | Contents |
|---|---|
| `svastha:profile` | onboarding answers, assessment results |
| `svastha:settings` | theme, motion, text size, language, speech |
| `svastha:progress` | lessons, quiz attempts, badges, streak, exam, certificate |
| `svastha:cards` | flashcard schedule |
| `svastha:habits` | habits and the daily log |
| `svastha:plan` | the capstone plan and the learner's edits |

```ts
/** The practices of the daily routine (Module 11), in their classical order. */
type PracticeId =
  | 'wake' | 'water' | 'elimination' | 'teeth' | 'nasya' | 'oil-pulling' | 'abhyanga' | 'exercise' | 'bath' | 'quiet'
  | 'breakfast' | 'lunch' | 'walk-lunch' | 'dinner' | 'walk-dinner' | 'wind-down' | 'foot-massage' | 'sleep';

interface Profile {
  version: 1;
  name?: string;                           // optional; used only on the certificate
  goals: ('understand' | 'food' | 'routine' | 'mind' | 'energy' | 'seasons')[];
  diet: DietPref;
  region: {
    seasonModel: SeasonModel;              // Indian six seasons, or a three-season temperate model (Modern)
    hemisphere: 'north' | 'south';
    custom?: Record<Season, { month: number; day: number }>;
  };
  location?: { cityId?: string; lat?: number; lon?: number; tz: string; source: 'city' | 'device' };
  sunrise: { mode: 'calculated' | 'fixed'; fixed?: string };   // "06:00" when no location is given
  wake: string;                            // "06:30"
  sleep: string;                           // "22:30"
  results: { quick?: AssessmentResult; prakriti?: AssessmentResult; vikriti?: AssessmentResult };
  history: AssessmentResult[];             // earlier attempts, newest first, capped at 10
  checkins?: { week: string; signals: string[] }[];   // Lesson 7.2: early signals by week (the Monday, "YYYY-MM-DD"), newest first, capped at 26
  routine?: { items: { id: PracticeId; at: string }[]; focus: PracticeId[]; savedAt: string };   // Lesson 11.4: times "HH:MM", at most 3 to start with
  windDown?: string[];                     // Lesson 11.3: wind-down card ids, in order
  createdAt: string; updatedAt: string;
}

interface Settings {
  version: 1;
  theme: 'system' | 'light' | 'dark';
  motion: 'system' | 'reduce';
  textSize: 'default' | 'large' | 'larger';
  locale: Locale;
  speech: boolean;
  skipAhead: boolean;                      // "returning learner": every lesson unlocked
}

interface Progress {
  version: 1;
  lessons: Record<LessonId, {
    status: 'available' | 'in-progress' | 'completed';   // 'locked' is computed, never stored
    lastFolio?: number;
    attempts: { at: string; score: number; answers: string[] }[];
    best?: number;                         // 0–5
    mastered: boolean;                     // best ≥ 4
    completedAt?: string;
  }>;
  badges: Record<BadgeId, { earnedAt: string }>;
  streak: { current: number; best: number; lastDay: string };
  exam?: { attempts: { at: string; questionIds: string[]; answers: string[]; score: number; passed: boolean }[] };
  certificate?: { issuedAt: string; name: string; serial: string };
}

/** Spaced repetition (SM-2). Cards come from lesson takeaways and glossary terms. */
interface CardState {
  id: string;                              // 'takeaway:1.3:2' or 'term:agni'
  ease: number;                            // starts at 2.5, never below 1.3
  intervalDays: number;
  reps: number;
  lapses: number;
  due: string;                             // "YYYY-MM-DD"
  suspended?: boolean;
}

interface Habit {
  id: string;
  label: LText | string;                   // from a "Try it today" template, or the learner's own words
  template?: HabitTemplateId;
  fromLesson?: LessonId;
  days: (0 | 1 | 2 | 3 | 4 | 5 | 6)[];    // which weekdays
  createdAt: string;
  archived?: boolean;
}
type HabitLog = Record<string /* YYYY-MM-DD */, string[] /* habit ids done */>;

interface PersonalPlan {
  version: 1;
  generatedAt: string;
  seed: number;                            // the same inputs and seed give the same plan
  basis: { type: ConstitutionType; focus: Dosha | null; season: Season; diet: DietPref; wake: string; sleep: string };
  routine: { time: string; title: LText; detail: LRich; lesson?: LessonId }[];
  meals: { day: 1 | 2 | 3 | 4 | 5 | 6 | 7; breakfast: DishId; lunch: DishId; dinner: DishId; snack?: DishId }[];
  practices: { title: LText; minutes: number; when: string; lesson: LessonId }[];
  seasonal: { season: Season; tweaks: LRich[] }[];
  edits: Record<string, unknown>;          // the learner's changes, kept when the plan is regenerated
}
```

**Export and import.** "Export my data" downloads `svastha-backup-YYYY-MM-DD.json`:

```ts
interface BackupFile {
  app: 'svastha';
  schemaVersion: number;
  exportedAt: string;
  data: { profile?: Profile; settings?: Settings; progress?: Progress; cards?: CardState[];
          habits?: { list: Habit[]; log: HabitLog }; plan?: PersonalPlan };
}
```

Import validates the file with the same zod schemas, runs any migrations, shows a summary ("12 lessons completed, Pitta-Kapha profile, 3 habits") and replaces the current data only after the learner confirms. The previous state is kept as a one-step undo. A malformed file changes nothing.

---

## 12. Validation rules (the build fails if…)

**Structure**
- A module has fewer than 3 or more than 5 lessons; a lesson's `minutes` is outside 8–12.
- A lesson has no `diagram` block, no interactive, fewer than 2 or more than 3 objectives, fewer than 3 or more than 5 takeaways, or a quiz without exactly 5 questions (19.4 excepted).
- A `single` question has anything other than exactly one correct option; any option lacks a `why`; a `match` or `order` item lacks a `why`.
- Any ID reference is broken: a lesson, term, food, herb, diagram, interactive, art key, reference or safety note that doesn't exist.
- An interactive's `props` aren't among the values listed for it in `INTERACTIVE_PROPS`, or an interactive that takes no props is given some.

**Language and text**
- Placeholder text appears anywhere ("lorem", "TODO", "TBD", "coming soon", "xxx").
- A Sanskrit term is used in a lesson before the lesson that `introduces` it, or a term is introduced twice.
- Text is not Unicode NFC, or contains the non-IAST forms *ṁ* or *r̥*.
- A glossary `meaning` is longer than 120 characters; a diagram has no `alt` or `longDesc`; a photo slot has no `alt`.

**Honesty and safety**
- A `Citation` has a `verse` but no `checkedIn` edition.
- A `verse` block has no `source`.
- A research row or herb has no `EvidenceLevel`, or a rating other than `none` with no references.
- A herb or formula has empty `cautions`; a herb has empty `interactions` (use one `none-known` entry instead).
- A food with `era: 'later'` lacks the `modern` tag.
- A chakra lacks the `yoga-tantra` tag, a modern colour lacks the `modern` tag, or the petals in order are not 4, 6, 10, 12, 16, 2, 1000.
- The marma counts do not add up to 107.
- The season table's build / flare / settle cells differ from the accuracy anchors (Vata: Grishma, Varsha, Sharad; Pitta: Varsha, Sharad, Hemanta; Kapha: Shishira, Vasanta, Grishma).
- The taste → dosha table differs from the anchors (sweet, sour and salty pacify Vata; sweet, bitter and astringent pacify Pitta; pungent, bitter and astringent pacify Kapha).
- An `intense` breath technique, or the fasting guide, has no safety gate.
- Claim words ("cure", "cures", "guaranteed", "miracle", "detox your") appear without a reviewed exemption. Exemptions exist for uses such as a quiz option that is wrong on purpose.

**Data**
- A dish's ingredient shares don't add up to 1 (± 0.01); a food has an empty `tastes` or `qualities` list.
- A food's derived `diets` disagree with its `contains` list.
- An assessment set has the wrong number of questions (10 / 36 / 24), or a Prakriti or Vikriti option scores no dosha (except Vikriti "none").

**Fonts**
- A shipped font file lacks any IAST letter (ā ī ū ṛ ṝ ḷ ḹ ṃ ḥ ṅ ñ ṭ ḍ ṇ ś ṣ and capitals) or has no mark-positioning feature.

---

## 13. Content volumes

| Content | Count |
|---|---|
| Levels · modules · lessons | 7 · 19 · 83 |
| Lesson quiz questions | 410 (82 lessons × 5; lesson 19.4 is the final exam) |
| Final-exam bank | about 120 questions; each exam draws 40 |
| Cheat sheets | 19 |
| Assessment questions | 70 (10 quick, 36 Prakriti, 24 Vikriti) |
| Foods · dishes · pairings | about 180 · about 60 · about 30 |
| Herbs and spices · formulas | 25 · 5 |
| Glossary terms | about 250–300 (estimate) |
| Interactives · diagrams | 82 interactive components (some reused with props) · at least one diagram per lesson |
| Body map | 3 doshas, 15 sub-doshas, 7 tissues, 7 chakras, 3 main nadis, 107 marma (counted with pairs) |
| Practices | 6 breath techniques (the five in lesson 16.4 plus even breathing), about 30–40 poses, 3 dosha sequences of about 15 minutes, Surya Namaskar (12 positions), 5 meditation styles plus the guided chakra meditation and Mindful Bite |
| Cities for sunrise | about 200 |
