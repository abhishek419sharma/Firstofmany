/**
 * Content schemas: the single source of truth for course data (see docs/03-data-schemas.md).
 * Types are inferred from these zod schemas. Content files are validated in content.test.ts.
 */
import { z } from 'zod';
import { DOSHAS } from './vocab';

export { DOSHAS };

// ── Language ──────────────────────────────────────────────────────────
export const LText = z.object({ en: z.string().min(1), hi: z.string().min(1).optional() }).strict();
export type LText = z.infer<typeof LText>;
/** Same shape as LText, but the strings use the rich-text markup (engine/richtext.ts). */
export const LRich = LText;
export type LRich = LText;
export const Sanskrit = z.object({ deva: z.string().min(1), iast: z.string().min(1) }).strict();
export type Sanskrit = z.infer<typeof Sanskrit>;

// ── Vocabulary ────────────────────────────────────────────────────────
export const Dosha = z.enum(DOSHAS);
export type Dosha = z.infer<typeof Dosha>;
export type DoshaMap<T> = Record<Dosha, T>;
export const DoshaVector = z.object({ vata: z.number(), pitta: z.number(), kapha: z.number() }).strict();
export type DoshaVector = z.infer<typeof DoshaVector>;
export const ConstitutionType = z.enum(['V', 'P', 'K', 'VP', 'PK', 'VK', 'VPK']);
export type ConstitutionType = z.infer<typeof ConstitutionType>;
export const Season = z.enum(['shishira', 'vasanta', 'grishma', 'varsha', 'sharad', 'hemanta']);
export type Season = z.infer<typeof Season>;
export const SeasonModel = z.enum(['indian-six', 'temperate-three', 'custom']);
export type SeasonModel = z.infer<typeof SeasonModel>;
export const DietPref = z.enum(['vegetarian', 'vegan', 'jain', 'eggetarian', 'non-veg']);
export type DietPref = z.infer<typeof DietPref>;

// ── Sources ───────────────────────────────────────────────────────────
export const SourceTag = z.enum(['classical', 'yoga-tantra', 'modern', 'research']);
export type SourceTag = z.infer<typeof SourceTag>;
export const EvidenceLevel = z.enum(['strong', 'moderate', 'limited', 'none']);
export type EvidenceLevel = z.infer<typeof EvidenceLevel>;
export const ClassicalText = z.enum([
  'charaka', 'sushruta', 'ashtanga-hridayam', 'ashtanga-sangraha', 'bhavaprakasha', 'madhava-nidana',
  'sharngadhara', 'shat-chakra-nirupana', 'hatha-yoga-pradipika', 'yoga-sutra', 'atharvaveda', 'bhagavad-gita',
]);
export type ClassicalText = z.infer<typeof ClassicalText>;
export const Sthana = z.enum(['sutra', 'nidana', 'vimana', 'sharira', 'indriya', 'chikitsa', 'kalpa', 'siddhi', 'kalpa-siddhi', 'uttara']);
export const Citation = z
  .object({
    text: ClassicalText,
    sthana: Sthana.optional(),
    chapter: z.number().int().positive().optional(),
    verse: z.string().optional(),
    checkedIn: z.string().optional(),
  })
  .strict()
  .refine((c) => !c.verse || !!c.checkedIn, { message: 'A verse number needs the edition it was checked in (checkedIn)' });
export type Citation = z.infer<typeof Citation>;

export const Reference = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    kind: z.enum(['edition', 'translation', 'systematic-review', 'meta-analysis', 'review', 'trial', 'observational', 'case-series', 'laboratory', 'book', 'guideline', 'website', 'document']),
    authors: z.string().min(1),
    year: z.number().int(),
    title: z.string().min(1),
    venue: z.string().optional(),
    doi: z.string().optional(),
    url: z.string().url().optional(),
    why: LText,
    furtherReading: z.boolean().optional(),
    checked: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  })
  .strict();
export type Reference = z.infer<typeof Reference>;

// ── Glossary ──────────────────────────────────────────────────────────
export const TermCategory = z.enum(['foundations', 'doshas', 'body', 'food', 'time', 'mind', 'subtle-body', 'practices', 'herbs', 'texts']);
export const GlossaryTerm = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    sa: Sanskrit,
    say: z.string().min(1),
    meaning: LText,
    literal: LText.optional(),
    detail: LRich.optional(),
    category: TermCategory,
    introducedIn: z.string().regex(/^\d+\.\d+$/),
    seeAlso: z.array(z.string()).optional(),
  })
  .strict();
export type GlossaryTerm = z.infer<typeof GlossaryTerm>;

// ── Interactives ──────────────────────────────────────────────────────
export const INTERACTIVE_IDS = [
  'kitchen-ayurveda', 'history-timeline', 'health-mandala', 'pillars-tripod', 'quick-dosha-quiz',
  'chai-elements', 'guna-sliders', 'rebalance-it', 'element-combiner', 'signs-sort', 'body-map', 'dosha-simulator',
  'seven-types-triangle', 'nature-to-now', 'assessment', 'dosha-profile',
  'thirteen-fires', 'agni-simulator', 'ama-day', 'agni-toolkit', 'nourishment-cascade', 'natural-urges', 'channel-flow', 'ojas-meter',
  'six-stage-scrubber', 'early-signals-radar', 'consultation-walkthrough', 'pulse-demo', 'tongue-map',
  'taste-wheel', 'taste-balancer', 'thermometer-sort', 'food-journey', 'thali-builder',
  'food-explorer', 'sample-menus', 'dual-type-resolver', 'my-plate',
  'dosha-clock', 'meal-timing-planner', 'eight-factors-wheel', 'combination-checker', 'mindful-bite', 'fasting-guide',
  'day-vs-clock', 'abhyanga-guide', 'wind-down-planner', 'routine-builder',
  'season-wheel', 'dosha-tides', 'seasonal-menus', 'junction-planner', 'life-stage-slider',
  'guna-dial', 'guna-mirror', 'three-bowls', 'sattva-planner', 'vayu-directions', 'nadi-animation', 'marma-layer', 'self-marma',
  'chakra-explorer', 'energy-rising', 'correspondences-matrix', 'chakra-meditation',
  'pose-three-ways', 'surya-namaskar', 'pose-player', 'breath-pacer', 'meditation-timer',
  'read-the-label', 'spice-rack', 'herb-cards', 'formula-builder', 'which-path', 'panchakarma-flow', 'kitchari-builder', 'rasayana-wheel',
  'concept-map', 'plan-generator', 'habit-tracker', 'final-exam', 'certificate',
] as const;
export const InteractiveId = z.enum(INTERACTIVE_IDS);
export type InteractiveId = z.infer<typeof InteractiveId>;
export const InteractiveRef = z.object({ id: InteractiveId, props: z.record(z.string(), z.unknown()).optional(), prompt: LText }).strict();
export type InteractiveRef = z.infer<typeof InteractiveRef>;

// ── Lesson blocks ─────────────────────────────────────────────────────
export const Block = z.discriminatedUnion('type', [
  z.object({ type: z.literal('p'), text: LRich, cite: z.array(Citation).optional() }).strict(),
  z.object({ type: z.literal('heading'), text: LText }).strict(),
  z.object({ type: z.literal('list'), ordered: z.boolean().optional(), items: z.array(LRich).min(1) }).strict(),
  z.object({ type: z.literal('diagram'), id: z.string().min(1), alt: LText, longDesc: LRich, caption: LRich.optional() }).strict(),
  z.object({ type: z.literal('interactive'), ref: InteractiveRef }).strict(),
  z.object({ type: z.literal('callout'), tone: z.enum(['note', 'tip', 'safety']), title: LText.optional(), text: LRich, tags: z.array(SourceTag).optional() }).strict(),
  z.object({ type: z.literal('verse'), deva: z.string().min(1), iast: z.string().min(1), translation: LRich, source: Citation, translator: z.string().min(1) }).strict(),
  z.object({ type: z.literal('term'), term: z.string().min(1) }).strict(),
  z.object({ type: z.literal('table'), caption: LText, columns: z.array(LText).min(2), rows: z.array(z.array(LRich)).min(1) }).strict(),
  z.object({ type: z.literal('compare'), left: z.object({ title: LText, items: z.array(LRich) }).strict(), right: z.object({ title: LText, items: z.array(LRich) }).strict() }).strict(),
  z.object({ type: z.literal('steps'), steps: z.array(z.object({ title: LText, text: LRich }).strict()).min(2) }).strict(),
  z.object({ type: z.literal('folio-break') }).strict(),
]);
export type Block = z.infer<typeof Block>;

export const ForYou = z
  .object({
    vata: LRich, pitta: LRich, kapha: LRich,
    dual: z.object({ VP: LRich.optional(), PK: LRich.optional(), VK: LRich.optional() }).strict().optional(),
    tridoshic: LRich.optional(),
    unassessed: LRich.optional(),
  })
  .strict();
export type ForYou = z.infer<typeof ForYou>;

export const TryToday = z
  .object({ text: LRich, minutes: z.number().int().min(1).max(10), habit: z.object({ id: z.string().regex(/^[a-z0-9-]+$/), label: LText }).strict().optional() })
  .strict();
export type TryToday = z.infer<typeof TryToday>;

export const EvidencePanel = z
  .object({
    rows: z
      .array(
        z
          .object({
            topic: LText,
            tradition: z.object({ text: LRich, tags: z.array(SourceTag).min(1), cite: z.array(Citation).optional() }).strict(),
            research: z.object({ text: LRich, evidence: EvidenceLevel, refs: z.array(z.string()) }).strict(),
          })
          .strict(),
      )
      .min(1),
  })
  .strict();
export type EvidencePanel = z.infer<typeof EvidencePanel>;

const Option = z.object({ text: LRich, correct: z.boolean(), why: LRich }).strict();
const QBase = { id: z.string().regex(/^[\w.-]+$/), prompt: LRich, examEligible: z.boolean().optional() };
export const QuizQuestion = z.discriminatedUnion('kind', [
  z.object({ ...QBase, kind: z.literal('single'), options: z.array(Option).min(2).max(5) }).strict(),
  z.object({ ...QBase, kind: z.literal('multi'), options: z.array(Option).min(3).max(6) }).strict(),
  z.object({ ...QBase, kind: z.literal('true-false'), answer: z.boolean(), whyTrue: LRich, whyFalse: LRich }).strict(),
  z.object({ ...QBase, kind: z.literal('order'), items: z.array(z.object({ text: LRich, why: LRich }).strict()).min(3).max(6) }).strict(),
  z.object({ ...QBase, kind: z.literal('match'), pairs: z.array(z.object({ left: LRich, right: LRich, why: LRich }).strict()).min(3).max(6) }).strict(),
]);
export type QuizQuestion = z.infer<typeof QuizQuestion>;

export const Lesson = z
  .object({
    id: z.string().regex(/^\d+\.\d+$/),
    module: z.string().regex(/^m\d+$/),
    title: LText,
    sa: Sanskrit.optional(),
    minutes: z.number().int().min(8).max(12),
    tags: z.array(SourceTag).min(1),
    objectives: z.array(LText).min(2).max(3),
    hook: z.object({ text: LRich, art: z.string().min(1), setting: z.enum(['india', 'global']) }).strict(),
    core: z.array(Block).min(1),
    interactives: z.array(InteractiveRef).min(1),
    forYou: ForYou,
    tryToday: TryToday,
    evidence: EvidencePanel.optional(),
    takeaways: z.array(LText).min(3).max(5),
    quiz: z.array(QuizQuestion).length(5),
    introduces: z.array(z.string()),
    safety: z.array(z.string()).optional(),
  })
  .strict();
export type Lesson = z.infer<typeof Lesson>;

// ── Course outline (all 19 modules, generated from the curriculum) ─────
export const LessonOutline = z
  .object({
    id: z.string(), title: z.string(), minutes: z.number(), tags: z.array(SourceTag), summary: z.string(),
    interactives: z.array(z.string()), interactiveText: z.string(), diagram: z.string(), safety: z.string().optional(),
  })
  .strict();
export type LessonOutline = z.infer<typeof LessonOutline>;
export const ModuleOutline = z
  .object({
    id: z.string(), number: z.number(), level: z.number(), title: z.string(), sa: z.array(Sanskrit), goal: z.string(),
    interactives: z.array(z.string()), cheatSheet: z.string(), badge: z.string(), lessons: z.array(LessonOutline),
  })
  .strict();
export type ModuleOutline = z.infer<typeof ModuleOutline>;
export const LevelOutline = z.object({ id: z.number(), title: z.string(), sa: Sanskrit, meaning: z.string(), modules: z.array(ModuleOutline) }).strict();
export type LevelOutline = z.infer<typeof LevelOutline>;

export const CheatSheet = z
  .object({
    title: LText,
    intro: LRich.optional(),
    /** 3 lays the sections out in three columns on wide screens and in print (e.g. one per dosha); the default is two. */
    columns: z.literal(3).optional(),
    sections: z.array(z.object({ heading: LText, items: z.array(LRich).min(1) }).strict()).min(3).max(8),
  })
  .strict();
export type CheatSheet = z.infer<typeof CheatSheet>;

/** Everything a built module adds on top of its outline. */
export const ModuleContent = z.object({ id: z.string().regex(/^m\d+$/), cheatSheet: CheatSheet, lessons: z.array(Lesson).min(3).max(5) }).strict();
export type ModuleContent = z.infer<typeof ModuleContent>;

// ── Badges ────────────────────────────────────────────────────────────
export const BadgeRule = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('module-complete'), module: z.string() }).strict(),
  z.object({ kind: z.literal('assessment-complete'), set: z.enum(['quick', 'full']) }).strict(),
  z.object({ kind: z.literal('flashcards-reviewed'), count: z.number().int().positive() }).strict(),
  z.object({ kind: z.literal('streak'), days: z.number().int().positive() }).strict(),
  z.object({ kind: z.literal('lessons-mastered'), count: z.number().int().positive() }).strict(),
  z.object({ kind: z.literal('exam-passed') }).strict(),
]);
export type BadgeRule = z.infer<typeof BadgeRule>;
export const Badge = z.object({ id: z.string().regex(/^[a-z0-9-]+$/), title: LText, description: LText, emblem: z.enum(['leaf', 'mandala', 'seal', 'flame', 'drop', 'sun', 'moon', 'star', 'knot', 'wheel']), rule: BadgeRule }).strict();
export type Badge = z.infer<typeof Badge>;

// ── Assessment (quick quiz now; full assessment in Module 4) ───────────
export const AssessmentQuestion = z
  .object({
    id: z.string().regex(/^[a-z]{2}-[a-z-]+-\d{2}$/),
    set: z.enum(['quick', 'prakriti', 'vikriti']),
    domain: z.enum(['frame', 'skin-hair', 'appetite-digestion', 'elimination', 'sleep', 'temperature', 'energy-activity', 'mind', 'emotions', 'speech-memory']),
    prompt: LText,
    options: z.array(z.object({ id: z.string().min(1), text: LText, score: z.object({ vata: z.number().optional(), pitta: z.number().optional(), kapha: z.number().optional() }).strict() }).strict()).min(3).max(4),
  })
  .strict();
export type AssessmentQuestion = z.infer<typeof AssessmentQuestion>;

// ── Time ──────────────────────────────────────────────────────────────
export const SeasonInfo = z
  .object({
    id: Season, sa: Sanskrit, english: LText, startsAround: z.object({ month: z.number().int().min(1).max(12), day: z.literal(15) }).strict(),
    doshaCycle: z.object({ vata: z.enum(['builds', 'flares', 'settles']).optional(), pitta: z.enum(['builds', 'flares', 'settles']).optional(), kapha: z.enum(['builds', 'flares', 'settles']).optional() }).strict(),
    summary: LRich, favour: z.array(LText).min(1), reduce: z.array(LText).min(1), routine: z.array(LText).min(1), tags: z.array(SourceTag).min(1), cite: z.array(Citation).optional(),
  })
  .strict();
export type SeasonInfo = z.infer<typeof SeasonInfo>;

export const City = z.object({ id: z.string().regex(/^[a-z0-9-]+$/), name: z.string(), country: z.string(), lat: z.number().min(-90).max(90), lon: z.number().min(-180).max(180), tz: z.string() }).strict();
export type City = z.infer<typeof City>;

export const SafetyNote = z.object({ id: z.string().regex(/^[a-z0-9-]+$/), title: LText, text: LRich, placement: z.enum(['inline', 'banner', 'gate']) }).strict();
export type SafetyNote = z.infer<typeof SafetyNote>;
