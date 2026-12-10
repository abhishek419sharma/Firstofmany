/**
 * Checks for the text that lives outside lessons: interactive and diagram text, the reference pages, the practice
 * tools, the UI strings and the search index. Same rules as lessons (docs/03-data-schemas.md § 12).
 */
import { describe, expect, it } from 'vitest';
import MiniSearch from 'minisearch';
import * as V from './visuals/m01';
import * as V2 from './visuals/m02';
import * as V3 from './visuals/m03';
import * as V4 from './visuals/m04';
import * as V5 from './visuals/m05';
import * as V6 from './visuals/m06';
import * as V7 from './visuals/m07';
import * as V8 from './visuals/m08';
import * as V9 from './visuals/m09';
import * as V10 from './visuals/m10';
import * as V11 from './visuals/m11';
import * as V12 from './visuals/m12';
import * as V13 from './visuals/m13';
import * as V14 from './visuals/m14';
import * as V15 from './visuals/m15';
import * as V16 from './visuals/m16';
import * as V17 from './visuals/m17';
import * as V18 from './visuals/m18';
import * as V19 from './visuals/m19';
import { DIET_EXCLUDES, DISH_BY_ID, DISHES, FAMILY_POTS, FOODS, FOOD_BY_ID, FOOD_GROUPS, MENUS, PAIRINGS, energetics, pairingsFor, suits, type Food } from './foods';
import { FORMULAS, HERBS, HERB_BY_ID, HERB_IDS, mainCaution, onlyReassures, SPICE_IDS, VEHICLES, VEHICLE_BY_ID } from './herbs';
import { missingTastes, TASTE_EFFECT, TASTE_ORDER, verdict, vipakaByTaste, viryaByTaste } from '@/engine/food';
import { ABOUT, DISCLAIMER_INTRO, DISCLAIMER_MORE, SOURCES_INTRO, SOURCE_GROUPS } from './pages';
import { CLOCK_TOOL_TEXT, PRACTICE_TOOLS, TOOL_BY_ID } from './practice';
import { splitTakeaway } from './flashcards';
import { searchDocs } from './search-docs';
import { GLOSSARY } from './glossary';
import { REFERENCES } from './references';
import { BUILT_MODULES, LESSON_ORDER, MODULES, MODULE_BY_ID, loadModule } from './course';
import type { Dosha, Lesson, LText, Season } from './schema';
import { lintRich, parseRich, type Token } from '@/engine/richtext';
import { normalizeTerm, type SearchDoc } from '@/engine/search';
import { cycleIn, SIX } from '@/engine/seasons';
import { classify } from '@/engine/scoring';
import { AGNI_RULES, DEFAULT_INPUTS, simulateAgni } from '@/engine/agni';
import { SUPPER_TIMES } from '@/engine/ama';
import { PRACTICE_IDS, windDown } from '@/engine/routine';
import en from '@/i18n/en.json';

const known = { terms: new Set(GLOSSARY.map((t) => t.id)), refs: new Set(REFERENCES.map((r) => r.id)) };
const modules = await Promise.all(BUILT_MODULES.map(loadModule));
const lessons = modules.flatMap((m) => m.lessons);

function strings(value: unknown, path: string, out: { path: string; s: string }[] = []) {
  if (typeof value === 'string') out.push({ path, s: value });
  else if (Array.isArray(value)) value.forEach((v, i) => strings(v, `${path}[${i}]`, out));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) strings(v, `${path}.${k}`, out);
  return out;
}

const PLACEHOLDER = /lorem|\bTODO\b|\bTBD\b|coming soon|\bxxx\b/i;
const CLAIM = /\b(cure|cures|cured|guaranteed|miracle)\b|detox your/i;
/** Rich-text markup, which would show as raw symbols in a field rendered as plain text. */
const MARKUP = /\*\*|\*[^*\s][^*]*\*|\[\[|\]\]|\{(sa|deva|hi|hi-Latn)\||\[\^|\]\(/;
const IAST = /[āīūṛṝḷḹṃḥṅñṭḍṇśṣĀĪŪṚṜḶḸṂḤṄÑṬḌṆŚṢ]/;
const DEVA = /[ऀ-ॿ]/;

/** Plain-text problems: markup, or Sanskrit script that would lose its language tag. */
function plainProblems(path: string, s: string): string[] {
  const out: string[] = [];
  if (s.normalize('NFC') !== s) out.push(`${path}: not NFC`);
  if (MARKUP.test(s)) out.push(`${path}: markup in a plain-text field: "${s.slice(0, 60)}"`);
  if (IAST.test(s)) out.push(`${path}: IAST in a plain-text field: "${s.slice(0, 60)}"`);
  if (DEVA.test(s)) out.push(`${path}: Devanagari in a plain-text field: "${s.slice(0, 60)}"`);
  return out;
}

/** Interactive and diagram text, grouped by the lesson that shows it. All of it is rendered as plain text. */
const VISUALS: Record<string, Record<string, unknown>> = {
  '1.1': { KITCHEN_TITLE: V.KITCHEN_TITLE, KITCHEN: V.KITCHEN, FOUR_STRANDS: V.FOUR_STRANDS },
  '1.2': { TIMELINE_TITLE: V.TIMELINE_TITLE, TIMELINE_MYTH: V.TIMELINE_MYTH, CERTAINTY: V.CERTAINTY, TIMELINE: V.TIMELINE, EIGHT_BRANCHES: V.EIGHT_BRANCHES },
  '1.3': { MANDALA_TITLE: V.MANDALA_TITLE, MANDALA_CENTRE: V.MANDALA_CENTRE, MANDALA: V.MANDALA, MANDALA_RATINGS: V.MANDALA_RATINGS, HEALTH_VERSE: V.HEALTH_VERSE },
  '1.4': { PILLARS_TITLE: V.PILLARS_TITLE, PILLARS: V.PILLARS, PILLARS_TEXT: V.PILLARS_TEXT, TRIPOD: V.TRIPOD, SOURCE_TAG_PROMISES: V.SOURCE_TAG_PROMISES },
  '2.1': { ELEMENTS: V2.ELEMENTS, ELEMENT_BY_ID: V2.ELEMENT_BY_ID, CHAI_TITLE: V2.CHAI_TITLE, CHAI_STEPS: V2.CHAI_STEPS, CHAI_TEXT: V2.CHAI_TEXT, YANTRA_DIAGRAM: V2.YANTRA_DIAGRAM },
  '2.2': {
    GUNA_PAIRS: V2.GUNA_PAIRS, QUALITY_BY_ID: V2.QUALITY_BY_ID, OPPOSITE: V2.OPPOSITE, GUNA_SLIDERS_TITLE: V2.GUNA_SLIDERS_TITLE,
    GUNA_KINDS: V2.GUNA_KINDS, GUNA_MATCHES: V2.GUNA_MATCHES, GUNA_SLIDERS_TEXT: V2.GUNA_SLIDERS_TEXT, GUNA_PRESET: V2.GUNA_PRESET,
  },
  '2.3': { REBALANCE_TITLE: V2.REBALANCE_TITLE, SCENARIOS: V2.SCENARIOS, REBALANCE_TEXT: V2.REBALANCE_TEXT, SEESAW: V2.SEESAW },
  '2.4': { COMBINER_TITLE: V2.COMBINER_TITLE, COMBINATIONS: V2.COMBINATIONS, COMBINER_TEXT: V2.COMBINER_TEXT, ELEMENT_DOSHA_MAP: V2.ELEMENT_DOSHA_MAP },
  // The signs sort and the seats diagram appear in all three dosha lessons, 3.1 to 3.3.
  '3.1': { SIGNS_TITLE: V3.SIGNS_TITLE, SIGNS: V3.SIGNS, SIGNS_TEXT: V3.SIGNS_TEXT, SEATS: V3.SEATS, DOSHA_SEATS: V3.DOSHA_SEATS, SEATS_DIAGRAM: V3.SEATS_DIAGRAM },
  '3.4': { SUBDOSHAS: V3.SUBDOSHAS, SUBDOSHA_RINGS: V3.SUBDOSHA_RINGS, BODY_MAP_TITLE: V3.BODY_MAP_TITLE, BODY_MAP_TEXT: V3.BODY_MAP_TEXT },
  '3.5': {
    SIMULATOR_TITLE: V3.SIMULATOR_TITLE, SIM_SEASON_EFFECT: V3.SIM_SEASON_EFFECT, SIM_SEASON_WHY: V3.SIM_SEASON_WHY, SIM_INPUTS: V3.SIM_INPUTS,
    SIM_PRESETS: V3.SIM_PRESETS, SIM_TEXT: V3.SIM_TEXT, CAUSE_FLOW: V3.CAUSE_FLOW,
  },
  '4.1': { SEVEN_TYPES_TITLE: V4.SEVEN_TYPES_TITLE, TYPE_PORTRAITS: V4.TYPE_PORTRAITS, SEVEN_TYPES_TEXT: V4.SEVEN_TYPES_TEXT, TRIANGLE_READING: V4.TRIANGLE_READING },
  '4.2': { NATURE_TITLE: V4.NATURE_TITLE, LEARNERS: V4.LEARNERS, NATURE_TEXT: V4.NATURE_TEXT, NATURE_DIAGRAM: V4.NATURE_DIAGRAM },
  '4.3': { ASSESSMENT_TITLE: V4.ASSESSMENT_TITLE, DOMAIN_NAMES: V4.DOMAIN_NAMES, ASSESSMENT_TEXT: V4.ASSESSMENT_TEXT, SCORE_WEIGHTS: V4.SCORE_WEIGHTS },
  // The profile's text also prints on the Module 4 cheat sheet (SHEET_TEXT).
  '4.4': {
    PROFILE_TITLE: V4.PROFILE_TITLE, PRIORITIES: V4.PRIORITIES, CALM_PRIORITIES: V4.CALM_PRIORITIES, PROFILE_TEXT: V4.PROFILE_TEXT,
    YOUR_TRIANGLE: V4.YOUR_TRIANGLE, SHEET_TEXT: V4.SHEET_TEXT,
  },
  '5.1': { FIRES_TITLE: V5.FIRES_TITLE, FIRE_GROUPS: V5.FIRE_GROUPS, FIRES: V5.FIRES, FIRES_TEXT: V5.FIRES_TEXT, AGNI_CASCADE: V5.AGNI_CASCADE },
  '5.2': {
    AGNI_SIM_TITLE: V5.AGNI_SIM_TITLE, AGNI_INPUTS: V5.AGNI_INPUTS, AGNI_HABITS: V5.AGNI_HABITS, AGNI_STATES: V5.AGNI_STATES,
    AGNI_RULE_TEXT: V5.AGNI_RULE_TEXT, AGNI_PRESETS: V5.AGNI_PRESETS, AGNI_SIM_TEXT: V5.AGNI_SIM_TEXT, FOUR_FLAMES: V5.FOUR_FLAMES,
  },
  '5.3': { AMA_DAY_TITLE: V5.AMA_DAY_TITLE, AMA_DAY_TEXT: V5.AMA_DAY_TEXT, AMA_FORMS: V5.AMA_FORMS },
  '5.4': { TOOLKIT_TITLE: V5.TOOLKIT_TITLE, TOOLKIT: V5.TOOLKIT, TOOLKIT_TEXT: V5.TOOLKIT_TEXT, SPICE_AGNI: V5.SPICE_AGNI },
  '6.1': { TISSUES: V6.TISSUES, CASCADE_TITLE: V6.CASCADE_TITLE, ANALOGIES: V6.ANALOGIES, CASCADE_TEXT: V6.CASCADE_TEXT, TISSUE_CASCADE: V6.TISSUE_CASCADE },
  '6.2': { URGES: V6.URGES, URGES_TITLE: V6.URGES_TITLE, URGES_TEXT: V6.URGES_TEXT, WASTE_CHART: V6.WASTE_CHART },
  '6.3': {
    CHANNELS: V6.CHANNELS, CHANNEL_GROUPS: V6.CHANNEL_GROUPS, CHANNEL_MAP: V6.CHANNEL_MAP, FLOWS: V6.FLOWS,
    FLOW_CHANNELS: V6.FLOW_CHANNELS, FLOW_TITLE: V6.FLOW_TITLE, FLOW_TEXT: V6.FLOW_TEXT,
  },
  '6.4': { OJAS_HABITS: V6.OJAS_HABITS, OJAS_TITLE: V6.OJAS_TITLE, OJAS_TEXT: V6.OJAS_TEXT, OJAS_HONEY: V6.OJAS_HONEY },
  '7.1': { STAGES: V7.STAGES, STAGE_STORIES: V7.STAGE_STORIES, TIMELINE: V7.TIMELINE, SCRUBBER_TITLE: V7.SCRUBBER_TITLE, SCRUBBER_TEXT: V7.SCRUBBER_TEXT },
  '7.2': {
    SIGNAL_GROUPS: V7.SIGNAL_GROUPS, SIGNALS: V7.SIGNALS, CORRECTIONS: V7.CORRECTIONS, RADAR_TITLE: V7.RADAR_TITLE, RADAR_TEXT: V7.RADAR_TEXT,
    WEATHER: V7.WEATHER,
  },
  '7.3': { EXAMS: V7.EXAMS, WALK_TITLE: V7.WALK_TITLE, WALK_TEXT: V7.WALK_TEXT },
  '7.4': {
    PULSES: V7.PULSES, PULSE_TITLE: V7.PULSE_TITLE, PULSE_TEXT: V7.PULSE_TEXT, TONGUE_ZONES: V7.TONGUE_ZONES, COATINGS: V7.COATINGS,
    TONGUE_TITLE: V7.TONGUE_TITLE, TONGUE_TEXT: V7.TONGUE_TEXT,
  },
  '8.1': { TASTE_CARDS: V8.TASTE_CARDS, TASTE_BY_ID: V8.TASTE_BY_ID, WHEEL_DIAGRAM: V8.WHEEL_DIAGRAM, WHEEL_TITLE: V8.WHEEL_TITLE, WHEEL_TEXT: V8.WHEEL_TEXT },
  '8.2': { MATRIX_DIAGRAM: V8.MATRIX_DIAGRAM, BALANCER_TITLE: V8.BALANCER_TITLE, TASTE_REASONS: V8.TASTE_REASONS, BALANCER_TEXT: V8.BALANCER_TEXT },
  '8.3': { THERMO_BANDS: V8.THERMO_BANDS, THERMO_DIAGRAM: V8.THERMO_DIAGRAM, SORT_TITLE: V8.SORT_TITLE, SORT_FOODS: V8.SORT_FOODS, SORT_TEXT: V8.SORT_TEXT },
  '8.4': {
    JOURNEY_STAGES: V8.JOURNEY_STAGES, DIGESTION_DIAGRAM: V8.DIGESTION_DIAGRAM, JOURNEY_TITLE: V8.JOURNEY_TITLE, JOURNEY_FOODS: V8.JOURNEY_FOODS,
    JOURNEY_TEXT: V8.JOURNEY_TEXT, PRABHAVA_PAIR: V8.PRABHAVA_PAIR,
  },
  '8.5': {
    THALI_DIAGRAM: V8.THALI_DIAGRAM, THALI_TITLE: V8.THALI_TITLE, THALI_SLOT_NAMES: V8.THALI_SLOT_NAMES, THALI_SLOT_SHORT: V8.THALI_SLOT_SHORT,
    THALI_EXTRAS: V8.THALI_EXTRAS, THALI_PRESETS: V8.THALI_PRESETS, THALI_TEXT: V8.THALI_TEXT,
  },
  '9.1': {
    VERDICT_LABEL: V9.VERDICT_LABEL, PLATE_DIAGRAMS: V9.PLATE_DIAGRAMS, PLATE_TEXT: V9.PLATE_TEXT, EXPLORER_TITLE: V9.EXPLORER_TITLE,
    EXPLORER_TEXT: V9.EXPLORER_TEXT, MENUS_TITLE: V9.MENUS_TITLE, MENUS_TEXT: V9.MENUS_TEXT,
  },
  '9.4': { VENN_DIAGRAM: V9.VENN_DIAGRAM, RESOLVER_TITLE: V9.RESOLVER_TITLE, RESOLVER_FOODS: V9.RESOLVER_FOODS, RESOLVER_TEXT: V9.RESOLVER_TEXT },
  '9.5': {
    PLATE_SECTIONS: V9.PLATE_SECTIONS, PLATE_SECTION_INFO: V9.PLATE_SECTION_INFO, PLATE_SHARES: V9.PLATE_SHARES, PLATE_PICKS: V9.PLATE_PICKS,
    MY_PLATE_DIAGRAM: V9.MY_PLATE_DIAGRAM, MY_PLATE_TITLE: V9.MY_PLATE_TITLE, MY_PLATE_TEXT: V9.MY_PLATE_TEXT, SHEET_TEXT: V9.SHEET_TEXT,
  },
  '10.1': { CLOCK_EXPLORER_TITLE: V10.CLOCK_EXPLORER_TITLE, CLOCK_OVERLAY: V10.CLOCK_OVERLAY, PERIOD_GUIDE: V10.PERIOD_GUIDE, CLOCK_EXPLORER_TEXT: V10.CLOCK_EXPLORER_TEXT },
  '10.2': {
    STOMACH_DIAGRAM: V10.STOMACH_DIAGRAM, PLANNER_TITLE: V10.PLANNER_TITLE, PLANNER_TEXT: V10.PLANNER_TEXT, PLANNER_TIPS: V10.PLANNER_TIPS,
    PLANNER_FLAGS: V10.PLANNER_FLAGS, SHEET_TEXT: V10.SHEET_TEXT,
  },
  '10.3': { FACTORS: V10.FACTORS, FACTOR_WHEEL: V10.FACTOR_WHEEL, FACTOR_MEALS: V10.FACTOR_MEALS, FACTORS_TITLE: V10.FACTORS_TITLE, FACTORS_TEXT: V10.FACTORS_TEXT },
  '10.4': { COMBO_CHART: V10.COMBO_CHART, CHECKER_TITLE: V10.CHECKER_TITLE, CHECKER_TEXT: V10.CHECKER_TEXT, CHECKER_QUICK: V10.CHECKER_QUICK, CHECKER_EXAMPLES: V10.CHECKER_EXAMPLES },
  '10.5': {
    PLACE_SETTING: V10.PLACE_SETTING, MINDFUL_TITLE: V10.MINDFUL_TITLE, MINDFUL_STEPS: V10.MINDFUL_STEPS, MINDFUL_TEXT: V10.MINDFUL_TEXT,
    FASTING_TITLE: V10.FASTING_TITLE, FASTING_CHECKS: V10.FASTING_CHECKS, FASTING_TEXT: V10.FASTING_TEXT, FASTING_BY_DOSHA: V10.FASTING_BY_DOSHA,
  },
  '11.1': { IDEAL_DAY_RING: V11.IDEAL_DAY_RING, DAY_TITLE: V11.DAY_TITLE, DAY_TEXT: V11.DAY_TEXT, DAY_CHECKS: V11.DAY_CHECKS },
  '11.2': {
    MORNING_STRIP: V11.MORNING_STRIP, ABHYANGA_TITLE: V11.ABHYANGA_TITLE, ABHYANGA_CHECKS: V11.ABHYANGA_CHECKS, ABHYANGA_OILS: V11.ABHYANGA_OILS,
    ABHYANGA_STEPS: V11.ABHYANGA_STEPS, ABHYANGA_TEXT: V11.ABHYANGA_TEXT,
  },
  '11.3': {
    EVENING_LAMPS: V11.EVENING_LAMPS, WIND_DOWN_TITLE: V11.WIND_DOWN_TITLE, WIND_DOWN_CARDS: V11.WIND_DOWN_CARDS,
    WIND_DOWN_SUGGESTED: V11.WIND_DOWN_SUGGESTED, WIND_DOWN_TEXT: V11.WIND_DOWN_TEXT, WIND_DOWN_FLAGS: V11.WIND_DOWN_FLAGS,
  },
  '11.4': {
    PRACTICE_TEXT: V11.PRACTICE_TEXT, ROUTINE_TITLE: V11.ROUTINE_TITLE, ROUTINE_TEXT: V11.ROUTINE_TEXT, ROUTINE_TIMELINE: V11.ROUTINE_TIMELINE,
    ROUTINE_SHEET: V11.ROUTINE_SHEET, ROUTINE_SUMMARY: V11.ROUTINE_SUMMARY,
  },
  '12.1': {
    SEASON_TASTE: V12.SEASON_TASTE, SEASON_STRENGTH: V12.SEASON_STRENGTH, SEASON_HALF: V12.SEASON_HALF, YEAR_WHEEL: V12.YEAR_WHEEL,
    SEASON_WHEEL_TITLE: V12.SEASON_WHEEL_TITLE, SEASON_WHEEL_TEXT: V12.SEASON_WHEEL_TEXT, SEASON_SHEET: V12.SEASON_SHEET,
  },
  '12.2': { DOSHA_TIDE_CURVES: V12.DOSHA_TIDE_CURVES, TIDES_TITLE: V12.TIDES_TITLE, TIDES_TEXT: V12.TIDES_TEXT },
  '12.3': { SEASON_GRID: V12.SEASON_GRID, SEASON_MENUS: V12.SEASON_MENUS, SEASON_MENUS_TITLE: V12.SEASON_MENUS_TITLE, SEASON_MENUS_TEXT: V12.SEASON_MENUS_TEXT },
  '12.4': {
    JUNCTION_BAND: V12.JUNCTION_BAND, JUNCTION_SWAPS_SIX: V12.JUNCTION_SWAPS_SIX, JUNCTION_SWAPS_THREE: V12.JUNCTION_SWAPS_THREE,
    JUNCTION_TITLE: V12.JUNCTION_TITLE, JUNCTION_TEXT: V12.JUNCTION_TEXT, LIFE_STAGE_ARC: V12.LIFE_STAGE_ARC, LIFE_TITLE: V12.LIFE_TITLE,
    LIFE_TEXT: V12.LIFE_TEXT,
  },
  '13.1': { GUNAS: V13.GUNAS, GUNA_INFO: V13.GUNA_INFO, GUNA_TRIANGLE: V13.GUNA_TRIANGLE, GUNA_DIAL_TITLE: V13.GUNA_DIAL_TITLE, GUNA_SCENES: V13.GUNA_SCENES, GUNA_DIAL_TEXT: V13.GUNA_DIAL_TEXT },
  '13.2': {
    DOSHA_GUNA: V13.DOSHA_GUNA, DOSHA_GUNA_GRID: V13.DOSHA_GUNA_GRID, MIRROR_TITLE: V13.MIRROR_TITLE, RATING_POINTS: V13.RATING_POINTS,
    MIRROR_STATEMENTS: V13.MIRROR_STATEMENTS, MIRROR_TEXT: V13.MIRROR_TEXT, MIND_SHEET: V13.MIND_SHEET,
  },
  '13.3': { THREE_BOWLS: V13.THREE_BOWLS, BOWLS_TITLE: V13.BOWLS_TITLE, BOWL_ITEMS: V13.BOWL_ITEMS, BOWLS_TEXT: V13.BOWLS_TEXT },
  '13.4': { SATTVA_LADDER: V13.SATTVA_LADDER, SATTVA_PLANNER_TITLE: V13.SATTVA_PLANNER_TITLE, SATTVA_PRACTICES: V13.SATTVA_PRACTICES, SATTVA_PLANNER_TEXT: V13.SATTVA_PLANNER_TEXT },
  '14.1': { VAYU_ORDER: V14.VAYU_ORDER, VAYUS: V14.VAYUS, VAYU_BREATH: V14.VAYU_BREATH, VAYU_TITLE: V14.VAYU_TITLE, VAYU_TEXT: V14.VAYU_TEXT, FIVE_VAYUS: V14.FIVE_VAYUS },
  '14.2': { NADI_ORDER: V14.NADI_ORDER, NADIS: V14.NADIS, NADI_TITLE: V14.NADI_TITLE, NOSTRIL_SIDES: V14.NOSTRIL_SIDES, NADI_TEXT: V14.NADI_TEXT, NADI_SPIRAL: V14.NADI_SPIRAL },
  '14.3': {
    MARMA_REGIONS: V14.MARMA_REGIONS, MARMA_STRUCTURES: V14.MARMA_STRUCTURES, MARMA_EFFECTS: V14.MARMA_EFFECTS, MARMA_SIZES: V14.MARMA_SIZES,
    MARMAS: V14.MARMAS, MARMA_LABELS: V14.MARMA_LABELS, MARMA_TITLE: V14.MARMA_TITLE, MARMA_TEXT: V14.MARMA_TEXT, MARMA_COUNTS: V14.MARMA_COUNTS,
  },
  '14.4': {
    SELF_MARMA_STEPS: V14.SELF_MARMA_STEPS, SELF_MARMA_CHECKS: V14.SELF_MARMA_CHECKS, SELF_MARMA_TITLE: V14.SELF_MARMA_TITLE,
    SELF_MARMA_TEXT: V14.SELF_MARMA_TEXT, SELF_MARMA_MAPS: V14.SELF_MARMA_MAPS,
  },
  // The Chakra Explorer appears in 15.1 to 15.3; the yantra diagrams in 15.2 and 15.3.
  '15.1': {
    CHAKRA_ORDER: V15.CHAKRA_ORDER, CHAKRA_RANGES: V15.CHAKRA_RANGES, CHAKRA_ELEMENTS: V15.CHAKRA_ELEMENTS, CHAKRAS: V15.CHAKRAS,
    EXPLORER_TITLE: V15.EXPLORER_TITLE, EXPLORER_TEXT: V15.EXPLORER_TEXT, CHAKRA_SPINE: V15.CHAKRA_SPINE,
    CHAKRA_TIMELINE: V15.CHAKRA_TIMELINE, TIMELINE_TAGS: V15.TIMELINE_TAGS,
  },
  '15.2': { YANTRA_DIAGRAM: V15.YANTRA_DIAGRAM },
  '15.4': {
    RISING_TITLE: V15.RISING_TITLE, RISING_STAGES: V15.RISING_STAGES, RISING_TEXT: V15.RISING_TEXT, MATRIX_TITLE: V15.MATRIX_TITLE,
    CORRESPONDENCES: V15.CORRESPONDENCES, MATRIX_TEXT: V15.MATRIX_TEXT, CORRESPONDENCE_DIAGRAM: V15.CORRESPONDENCE_DIAGRAM,
  },
  '15.5': {
    MEDITATION_TITLE: V15.MEDITATION_TITLE, MEDITATION_LENGTHS: V15.MEDITATION_LENGTHS, MEDITATION_STEPS: V15.MEDITATION_STEPS,
    MEDITATION_TEXT: V15.MEDITATION_TEXT, ATTENTION_PATH: V15.ATTENTION_PATH,
  },
  // Pose names and sides are shared by the pose interactives of 16.1 to 16.3; the cheat sheet's text goes with 16.3.
  '16.1': {
    POSE_NAMES: V16.POSE_NAMES, FLOW_NAMES: V16.FLOW_NAMES, SIDE_TEXT: V16.SIDE_TEXT, PRACTICE_DIAL: V16.PRACTICE_DIAL,
    PRACTICE_DIAL_TEXT: V16.PRACTICE_DIAL_TEXT, WARRIOR_WAYS: V16.WARRIOR_WAYS, THREE_WAYS_TITLE: V16.THREE_WAYS_TITLE,
    THREE_WAYS_TEXT: V16.THREE_WAYS_TEXT,
  },
  '16.2': {
    SURYA_STEPS: V16.SURYA_STEPS, SURYA_PACE_ORDER: V16.SURYA_PACE_ORDER, SURYA_PACES: V16.SURYA_PACES, SURYA_TITLE: V16.SURYA_TITLE,
    SURYA_TEXT: V16.SURYA_TEXT, SURYA_CYCLE: V16.SURYA_CYCLE,
  },
  '16.3': {
    SEQUENCES: V16.SEQUENCES, PLAYER_TITLE: V16.PLAYER_TITLE, PLAYER_TEXT: V16.PLAYER_TEXT, SEQUENCE_STRIPS: V16.SEQUENCE_STRIPS,
    SHEET_TEXT: V16.SHEET_TEXT,
  },
  '16.4': {
    BREATH_ORDER: V16.BREATH_ORDER, BREATHS: V16.BREATHS, BREATH_BY_DOSHA: V16.BREATH_BY_DOSHA, KAPALABHATI_CHECKS: V16.KAPALABHATI_CHECKS,
    PACER_TITLE: V16.PACER_TITLE, PACER_LENGTHS: V16.PACER_LENGTHS, PACER_TEXT: V16.PACER_TEXT, BREATH_RATIOS: V16.BREATH_RATIOS,
  },
  '16.5': {
    STYLE_ORDER: V16.STYLE_ORDER, MEDITATION_STYLES: V16.MEDITATION_STYLES, FIT_TEXT: V16.FIT_TEXT, STYLES_DIAGRAM: V16.STYLES_DIAGRAM,
    TIMER_TITLE: V16.TIMER_TITLE, TIMER_LENGTHS: V16.TIMER_LENGTHS, TIMER_BELLS: V16.TIMER_BELLS, MEDITATION_HABIT: V16.MEDITATION_HABIT,
    TIMER_TEXT: V16.TIMER_TEXT,
  },
  '17.1': {
    PLANT_STAGES: V17.PLANT_STAGES, PLANT_EXAMPLES: V17.PLANT_EXAMPLES, PLANT_TEXT: V17.PLANT_TEXT, LABEL_TITLE: V17.LABEL_TITLE,
    LABEL_PRODUCT: V17.LABEL_PRODUCT, LABEL_PARTS: V17.LABEL_PARTS, LABEL_TEXT: V17.LABEL_TEXT, LABEL_CHECKLIST: V17.LABEL_CHECKLIST,
  },
  '17.2': {
    CARD_TEXT: V17.CARD_TEXT, RACK_TITLE: V17.RACK_TITLE, DABBA: V17.DABBA, SHELF: V17.SHELF, HERB_COLOURS: V17.HERB_COLOURS,
    RACK_TEXT: V17.RACK_TEXT, SPICE_CHART: V17.SPICE_CHART, SHEET_TEXT: V17.SHEET_TEXT,
  },
  '17.3': { HERB_SETS: V17.HERB_SETS, CARDS_TITLE: V17.CARDS_TITLE, CARDS_TEXT: V17.CARDS_TEXT },
  '17.4': { TRIPHALA_DIAGRAM: V17.TRIPHALA_DIAGRAM },
  '17.5': { BUILDER_TITLE: V17.BUILDER_TITLE, BUILDER_TEXT: V17.BUILDER_TEXT, RATIO_DIAGRAM: V17.RATIO_DIAGRAM },
  '18.1': { WHICH_TITLE: V18.WHICH_TITLE, WHICH_ITEMS: V18.WHICH_ITEMS, WHICH_TEXT: V18.WHICH_TEXT, TWO_PATHS: V18.TWO_PATHS },
  '18.2': { FLOW_TITLE: V18.FLOW_TITLE, PHASES: V18.PHASES, FLOW_STEPS: V18.FLOW_STEPS, THERAPIES: V18.THERAPIES, FLOW_TEXT: V18.FLOW_TEXT, PHASES_DIAGRAM: V18.PHASES_DIAGRAM },
  '18.3': {
    KITCHARI_TITLE: V18.KITCHARI_TITLE, KITCHARI_DIETS: V18.KITCHARI_DIETS, KITCHARI_RECIPES: V18.KITCHARI_RECIPES, KITCHARI_METHOD: V18.KITCHARI_METHOD,
    KITCHARI_DAY: V18.KITCHARI_DAY, KITCHARI_TEXT: V18.KITCHARI_TEXT, BOWL_DIAGRAM: V18.BOWL_DIAGRAM, SHEET_TEXT: V18.SHEET_TEXT,
  },
  '18.4': { WHEEL_TITLE: V18.WHEEL_TITLE, SPOKES: V18.SPOKES, RASAYANA_HABITS: V18.RASAYANA_HABITS, WHEEL_TEXT: V18.WHEEL_TEXT, SPOKES_DIAGRAM: V18.SPOKES_DIAGRAM },
  '19.1': { MAP_TITLE: V19.MAP_TITLE, MAP_NODES: V19.MAP_NODES, MAP_LINKS: V19.MAP_LINKS, MAP_TEXT: V19.MAP_TEXT, TREE_DIAGRAM: V19.TREE_DIAGRAM, FIRST_DIAGRAM: V19.FIRST_DIAGRAM },
  '19.2': { PLAN_TITLE: V19.PLAN_TITLE, PLAN_SECTIONS: V19.PLAN_SECTIONS, PLAN_TEXT: V19.PLAN_TEXT, PLAN_DIAGRAM: V19.PLAN_DIAGRAM, SHEET_TEXT: V19.SHEET_TEXT },
  '19.3': { HABIT_TITLE: V19.HABIT_TITLE, STARTER_HABITS: V19.STARTER_HABITS, HABIT_AREAS: V19.HABIT_AREAS, HABIT_TEXT: V19.HABIT_TEXT, QUARTER_DIAGRAM: V19.QUARTER_DIAGRAM },
  '19.4': { EXAM_TITLE: V19.EXAM_TITLE, EXAM_TEXT: V19.EXAM_TEXT, CERT_TITLE: V19.CERT_TITLE, CERT_TEXT: V19.CERT_TEXT, CERT_DIAGRAM: V19.CERT_DIAGRAM },
};

describe('interactive and diagram text (built modules)', () => {
  it('every export is assigned to a lesson', () => {
    const assigned = new Set(Object.values(VISUALS).flatMap((g) => Object.values(g)));
    for (const [file, mod] of Object.entries({ m01: V, m02: V2, m03: V3, m04: V4, m05: V5, m06: V6, m07: V7, m08: V8, m09: V9, m10: V10, m11: V11, m12: V12, m13: V13, m14: V14, m15: V15, m16: V16, m17: V17, m18: V18, m19: V19 })) {
      const exported = Object.entries(mod).filter(([, v]) => typeof v === 'object');
      expect(exported.filter(([, v]) => !assigned.has(v)).map(([k]) => `${file}.${k}`)).toEqual([]);
    }
  });

  it('is plain text: no markup; Sanskrit only in its own fields, which render with a language tag', () => {
    const problems: string[] = [];
    for (const [lesson, group] of Object.entries(VISUALS)) {
      for (const { path, s } of strings(group, lesson)) {
        if (/\.(iast|deva|sa)$/.test(path)) {
          expect(s.normalize('NFC'), path).toBe(s);
          continue;
        }
        // A label's own Hindi (an LText's hi), written in where the English word is ambiguous: “Right” (side) is not “Right” (correct)
        if (/\.hi$/.test(path) && /^[\u0900-\u097F\s]+$/.test(s)) continue;
        // ids, local names (romanised Hindi, tagged hi-Latn), source tags and other keys
        if (/\.(id|local|ring|certainty|module|lesson)$/.test(path) || /\.(tags|refs)\[\d+\]$/.test(path)) continue;
        problems.push(...plainProblems(path, s));
      }
    }
    expect(problems).toEqual([]);
  });

  it('has no placeholders or claim words', () => {
    for (const { path, s } of strings(VISUALS, 'visuals')) {
      expect(PLACEHOLDER.test(s), `${path} placeholder`).toBe(false);
      expect(CLAIM.test(s), `${path} claim word: "${s.slice(0, 60)}"`).toBe(false);
    }
  });

  it('“learn more” links point at real modules and lessons', () => {
    const links = [...V.KITCHEN.map((k) => k.learn), ...V.MANDALA.map((m) => m.learn)];
    for (const x of links) {
      expect(MODULE_BY_ID[x.module], `module ${x.module}`).toBeTruthy();
      if (x.lesson) {
        expect(LESSON_ORDER, `lesson ${x.lesson}`).toContain(x.lesson);
        expect(MODULE_BY_ID[x.module]!.lessons.map((l) => l.id), `${x.lesson} is in ${x.module}`).toContain(x.lesson);
      }
    }
  });

  it('timeline events are in date order with known references', () => {
    const years = V.TIMELINE.map((e) => e.sortYear);
    expect([...years].sort((a, b) => a - b)).toEqual(years);
    expect(new Set(V.TIMELINE.map((e) => e.id)).size).toBe(V.TIMELINE.length);
    for (const e of V.TIMELINE) for (const r of e.refs ?? []) expect(known.refs.has(r), `${e.id} ref ${r}`).toBe(true);
  });

  it('the pillars each have five levels, and the start text names its slot', () => {
    for (const p of V.PILLARS) expect(p.levels, p.id).toHaveLength(5);
    expect(V.PILLARS_TEXT.start.en).toContain('{{pillar}}');
  });
});

describe('interactive data (Modules 2–3)', () => {
  const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
  const gunas = new Set(Object.keys(V2.QUALITY_BY_ID));

  it('ten pairs of opposite qualities, each the other’s opposite', () => {
    expect(V2.GUNA_PAIRS).toHaveLength(10);
    expect(gunas.size).toBe(20);
    for (const [q, o] of Object.entries(V2.OPPOSITE)) expect(V2.OPPOSITE[o], q).toBe(q);
    for (const m of V2.GUNA_MATCHES) for (const q of m.qualities) expect(gunas.has(q), `${m.id} ${q}`).toBe(true);
    for (const q of V2.GUNA_PRESET) expect(gunas.has(q), q).toBe(true);
  });

  it('every remedy and scenario uses real qualities', () => {
    for (const sc of V2.SCENARIOS) {
      for (const q of sc.qualities) expect(gunas.has(q), `${sc.id} ${q}`).toBe(true);
      for (const r of sc.remedies) for (const q of r.qualities) expect(gunas.has(q), `${sc.id}.${r.id} ${q}`).toBe(true);
      expect(new Set(sc.remedies.map((r) => r.id)).size, sc.id).toBe(sc.remedies.length);
    }
  });

  it('the combiner covers all ten pairs of elements once, and the three dosha pairs are the classical ones', () => {
    const key = (p: readonly string[]) => [...p].sort().join('+');
    const keys = V2.COMBINATIONS.map((c) => key(c.pair));
    expect(new Set(keys).size).toBe(10);
    expect(V2.COMBINATIONS.every((c) => c.pair[0] !== c.pair[1])).toBe(true);
    const doshaPairs = Object.fromEntries(V2.COMBINATIONS.filter((c) => c.dosha).map((c) => [c.dosha!, key(c.pair)]));
    expect(doshaPairs).toEqual({ vata: key(['space', 'air']), pitta: key(['fire', 'water']), kapha: key(['water', 'earth']) });
  });

  it('each dosha has nine signs, at least four on each side, with real qualities', () => {
    for (const d of DOSHAS) {
      const signs = V3.SIGNS[d];
      expect(signs, d).toHaveLength(9);
      expect(new Set(signs.map((s) => s.id)).size, d).toBe(9);
      expect(signs.filter((s) => s.balanced).length, `${d} in balance`).toBeGreaterThanOrEqual(4);
      expect(signs.filter((s) => !s.balanced).length, `${d} out of balance`).toBeGreaterThanOrEqual(4);
      for (const s of signs) for (const q of s.qualities) expect(gunas.has(q), `${d}.${s.id} ${q}`).toBe(true);
    }
  });

  it('each dosha’s main seat is one of its seats', () => {
    for (const d of DOSHAS) expect(V3.DOSHA_SEATS[d].seats, d).toContain(V3.DOSHA_SEATS[d].main);
  });

  it('fifteen sub-doshas, five for each dosha, each a glossary term introduced in 3.4', () => {
    expect(V3.SUBDOSHAS).toHaveLength(15);
    expect(new Set(V3.SUBDOSHAS.map((s) => s.id)).size).toBe(15);
    for (const d of DOSHAS) expect(V3.SUBDOSHAS.filter((s) => s.dosha === d), d).toHaveLength(5);
    for (const s of V3.SUBDOSHAS) {
      const term = GLOSSARY.find((t) => t.id === s.term);
      expect(term, s.term).toBeTruthy();
      expect(term!.introducedIn, s.term).toBe('3.4');
    }
  });

  it('the simulator’s seasons follow the build, flare and settle cycle, and say so', () => {
    const verb = { builds: 'build', flares: 'flare', settles: 'settle' } as const;
    expect(V3.SIM_SEASON_EFFECT).toEqual({ builds: 1, flares: 2, settles: -1 });
    for (const season of SIX) {
      const why = V3.SIM_SEASON_WHY[season as Season].en.toLowerCase();
      for (const [d, stage] of Object.entries(cycleIn(season))) {
        expect(why, `${season}: ${d}`).toContain(en.dosha[d as Dosha].toLowerCase());
        expect(why, `${season}: ${d} ${stage}`).toContain(verb[stage]);
      }
    }
  });

  it('the simulator’s presets choose real options', () => {
    for (const p of V3.SIM_PRESETS) {
      if (p.season) expect(SIX, p.id).toContain(p.season);
      for (const [input, option] of Object.entries(p.choices)) {
        const found = V3.SIM_INPUTS.find((i) => i.id === input);
        expect(found, `${p.id}: ${input}`).toBeTruthy();
        expect(found!.options.map((o) => o.id), `${p.id}: ${input}`).toContain(option);
      }
    }
    for (const i of V3.SIM_INPUTS) expect(new Set(i.options.map((o) => o.id)).size, i.id).toBe(i.options.length);
    expect(V3.SIM_TEXT.levels).toHaveLength(4);
  });

  it('templates name the slots the interactives fill', () => {
    const slots: [LText, string[]][] = [
      [V3.SIM_TEXT.presetWhy, ['{{day}}']], [V3.BODY_MAP_TEXT.where, ['{{name}}']], [V3.BODY_MAP_TEXT.right, ['{{name}}', '{{seat}}']],
      [V3.BODY_MAP_TEXT.wrong, ['{{name}}', '{{seat}}']], [V3.BODY_MAP_TEXT.score, ['{{n}}', '{{total}}']], [V3.SIGNS_TEXT.score, ['{{n}}', '{{total}}']],
      [V3.SIGNS_TEXT.progress, ['{{n}}', '{{total}}']], [V2.CHAI_TEXT.explored, ['{{n}}', '{{total}}']], [V2.GUNA_SLIDERS_TEXT.pair, ['{{left}}', '{{right}}']],
      [V2.REBALANCE_TEXT.tipped, ['{{n}}']], [V2.COMBINER_TEXT.taste, ['{{taste}}']],
      [V4.NATURE_TEXT.chart, ['{{name}}']], [V4.NATURE_TEXT.reading, ['{{name}}', '{{when}}', '{{v}}', '{{p}}', '{{k}}', '{{nv}}', '{{np}}', '{{nk}}']],
      [V4.ASSESSMENT_TEXT.page, ['{{domain}}', '{{n}}', '{{total}}']], [V4.ASSESSMENT_TEXT.answered, ['{{n}}', '{{total}}']],
      [V4.ASSESSMENT_TEXT.vikritiAbove, ['{{dosha}}', '{{n}}']], [V4.PROFILE_TEXT.why.vikriti, ['{{dosha}}']],
      [V4.PROFILE_TEXT.adaptItems.forYou, ['{{type}}']], [V4.PROFILE_TEXT.adaptItems.focus, ['{{dosha}}']], [V4.PROFILE_TEXT.takenOn, ['{{date}}']],
      [V5.AGNI_SIM_TEXT.tie, ['{{a}}', '{{b}}']], [V5.AGNI_SIM_TEXT.startMine, ['{{type}}']], [V5.AMA_DAY_TEXT.onTop, ['{{n}}']],
      [V5.AMA_DAY_TEXT.fullHours, ['{{n}}']], [V5.AMA_DAY_TEXT.chartAlt, ['{{day}}', '{{morning}}']],
      [V5.TOOLKIT_TEXT.fromType, ['{{type}}']], [V5.TOOLKIT_TEXT.fromState, ['{{dosha}}']],
      [V6.CASCADE_TEXT.flowAlt, ['{{picture}}']], [V6.URGES_TEXT.progress, ['{{n}}', '{{total}}']], [V6.URGES_TEXT.score, ['{{n}}', '{{total}}']],
      [V6.FLOW_TEXT.pictureAlt, ['{{channel}}', '{{state}}']], [V6.OJAS_TEXT.meter, ['{{level}}']],
      [V7.SCRUBBER_TEXT.stageOf, ['{{n}}', '{{name}}']], [V7.SCRUBBER_TEXT.pictureAlt, ['{{dosha}}', '{{n}}', '{{name}}', '{{example}}']],
      [V7.RADAR_TEXT.likely, ['{{dosha}}']], [V7.RADAR_TEXT.tie, ['{{doshas}}']], [V7.RADAR_TEXT.and, ['{{a}}', '{{b}}']],
      [V7.RADAR_TEXT.saved, ['{{week}}']], [V7.RADAR_TEXT.weekOf, ['{{week}}']], [V7.RADAR_TEXT.counts, ['{{v}}', '{{p}}', '{{k}}']],
      [V7.RADAR_TEXT.chartAlt, ['{{v}}', '{{p}}', '{{k}}']], [V7.WALK_TEXT.card, ['{{n}}', '{{total}}']], [V7.WALK_TEXT.jump, ['{{n}}', '{{name}}']],
      [V7.PULSE_TEXT.waveAlt, ['{{dosha}}', '{{finger}}', '{{gait}}']], [V7.PULSE_TEXT.own.counting, ['{{s}}']], [V7.PULSE_TEXT.own.result, ['{{bpm}}']],
      [V7.TONGUE_TEXT.tongueAlt, ['{{coating}}']], [V7.TONGUE_TEXT.zoneAlt, ['{{zone}}', '{{region}}']],
      [V8.WHEEL_TEXT.explored, ['{{n}}', '{{total}}']], [V8.WHEEL_TEXT.wheelAlt, ['{{taste}}', '{{a}}', '{{b}}']],
      [V8.BALANCER_TEXT.addOne, ['{{taste}}']], [V8.BALANCER_TEXT.remove, ['{{taste}}']], [V8.BALANCER_TEXT.verdictCalms, ['{{dosha}}']],
      [V8.BALANCER_TEXT.verdictRaises, ['{{dosha}}', '{{tastes}}']], [V8.BALANCER_TEXT.verdictEven, ['{{dosha}}', '{{tastes}}']],
      [V8.BALANCER_TEXT.meterLabel, ['{{dosha}}', '{{state}}', '{{n}}']], [V8.SORT_TEXT.progress, ['{{n}}', '{{total}}']], [V8.SORT_TEXT.tastes, ['{{tastes}}']],
      [V8.SORT_TEXT.right, ['{{food}}', '{{virya}}']], [V8.SORT_TEXT.wrong, ['{{food}}', '{{virya}}']], [V8.SORT_TEXT.score, ['{{n}}', '{{total}}']],
      [V8.JOURNEY_TEXT.stage, ['{{n}}', '{{total}}', '{{stage}}']], [V8.JOURNEY_TEXT.rule, ['{{taste}}', '{{virya}}', '{{vipaka}}']],
      [V8.JOURNEY_TEXT.trackAlt, ['{{food}}', '{{n}}', '{{stage}}']], [V8.THALI_TEXT.choosing, ['{{slot}}']], [V8.THALI_TEXT.emptySlot, ['{{slot}}']],
      [V8.THALI_TEXT.filledSlot, ['{{slot}}', '{{dish}}']], [V8.THALI_TEXT.onlyDiet, ['{{diet}}']], [V8.THALI_TEXT.notDiet, ['{{dishes}}']],
      [V8.THALI_TEXT.missing, ['{{tastes}}']], [V8.THALI_TEXT.heatCount, ['{{hot}}', '{{cool}}']], [V8.THALI_TEXT.meterLabel, ['{{dosha}}', '{{state}}', '{{n}}']],
      [V8.THALI_TEXT.between, ['{{a}}', '{{b}}']], [V8.THALI_TEXT.plateAlt, ['{{items}}']],
      [V9.MY_PLATE_DIAGRAM.builtFor, ['{{doshas}}']], [V9.MY_PLATE_DIAGRAM.season, ['{{season}}']], [V9.MY_PLATE_DIAGRAM.share, ['{{n}}']],
      [V9.MY_PLATE_DIAGRAM.plateAlt, ['{{title}}', '{{parts}}']], [V9.MY_PLATE_DIAGRAM.partAlt, ['{{section}}', '{{n}}', '{{foods}}']],
      [V9.EXPLORER_TEXT.verdictCount, ['{{verdict}}', '{{n}}']], [V9.EXPLORER_TEXT.count, ['{{n}}']], [V9.EXPLORER_TEXT.builtFor, ['{{doshas}}', '{{season}}']],
      [V9.EXPLORER_TEXT.effectLine, ['{{dosha}}', '{{effect}}']], [V9.EXPLORER_TEXT.verdictLine, ['{{doshas}}', '{{verdict}}']], [V9.EXPLORER_TEXT.notDiet, ['{{diet}}']],
      [V9.MENUS_TEXT.anotherFor, ['{{meal}}']], [V9.MENUS_TEXT.option, ['{{n}}', '{{total}}']], [V9.MENUS_TEXT.tastes, ['{{tastes}}']],
      [V9.RESOLVER_TEXT.seasonOf, ['{{dosha}}']], [V9.RESOLVER_TEXT.leads, ['{{dosha}}']], [V9.RESOLVER_TEXT.outside, ['{{dosha}}']],
      [V9.RESOLVER_TEXT.summary, ['{{f}}', '{{m}}', '{{r}}']], [V9.RESOLVER_TEXT.add, ['{{dosha}}']], [V9.RESOLVER_TEXT.remove, ['{{dosha}}']],
      [V9.RESOLVER_TEXT.count, ['{{dosha}}', '{{n}}']], [V9.RESOLVER_TEXT.shared, ['{{items}}']], [V9.RESOLVER_TEXT.toppings, ['{{dosha}}', '{{n}}']],
      [V9.RESOLVER_TEXT.leftOut, ['{{items}}']], [V9.MY_PLATE_TEXT.vikriti, ['{{dosha}}']], [V9.MY_PLATE_TEXT.seasonLeads, ['{{dosha}}']],
      [V9.MY_PLATE_TEXT.groupCount, ['{{f}}', '{{r}}']], [V9.MY_PLATE_TEXT.forYou, ['{{verdict}}']], [V9.SHEET_TEXT.diet, ['{{diet}}']],
      [V10.CLOCK_EXPLORER_TEXT.at, ['{{time}}']], [V10.CLOCK_EXPLORER_TEXT.span, ['{{from}}', '{{to}}']], [V10.PLANNER_TEXT.overnight, ['{{hours}}']],
      [V10.PLANNER_TEXT.barLabel, ['{{wake}}', '{{breakfast}}', '{{lunch}}', '{{dinner}}', '{{sleep}}']], [V10.SHEET_TEXT.basis, ['{{wake}}', '{{sleep}}', '{{who}}']],
      [V10.FACTORS_TEXT.progress, ['{{done}}', '{{right}}', '{{strikes}}']], [V10.FACTORS_TEXT.wheel, ['{{meal}}', '{{strikes}}', '{{left}}']],
      [V10.FACTORS_TEXT.wheelFixed, ['{{meal}}']], [V10.CHECKER_TEXT.remove, ['{{food}}']], [V10.CHECKER_TEXT.between, ['{{a}}', '{{b}}']],
      [V10.CHECKER_TEXT.found, ['{{n}}']], [V10.MINDFUL_TEXT.step, ['{{n}}', '{{total}}']], [V10.MINDFUL_TEXT.left, ['{{time}}']],
      [V10.MINDFUL_TEXT.total, ['{{time}}']], [V10.FASTING_TEXT.fit, ['{{dosha}}']],
      [V11.DAY_TEXT.ringLabel, ['{{with}}', '{{close}}', '{{against}}']], [V11.DAY_TEXT.score, ['{{with}}']],
      [V11.DAY_TEXT.sun, ['{{sunrise}}', '{{noon}}', '{{sunset}}']], [V11.ABHYANGA_TEXT.oilTitle, ['{{dosha}}']],
      [V11.ABHYANGA_TEXT.step, ['{{n}}', '{{total}}']], [V11.ABHYANGA_TEXT.left, ['{{time}}']], [V11.ABHYANGA_TEXT.total, ['{{time}}']],
      [V11.ABHYANGA_TEXT.figure, ['{{area}}']], [V11.WIND_DOWN_TEXT.add, ['{{card}}']], [V11.WIND_DOWN_TEXT.remove, ['{{card}}']],
      [V11.WIND_DOWN_TEXT.up, ['{{card}}']], [V11.WIND_DOWN_TEXT.down, ['{{card}}']], [V11.WIND_DOWN_TEXT.minutes, ['{{n}}']],
      [V11.WIND_DOWN_TEXT.total, ['{{n}}', '{{start}}', '{{sleep}}']], [V11.WIND_DOWN_TEXT.barLabel, ['{{start}}', '{{sleep}}', '{{steps}}']],
      [V11.ROUTINE_TEXT.include, ['{{practice}}']], [V11.ROUTINE_TEXT.time, ['{{practice}}']], [V11.ROUTINE_TEXT.focusCount, ['{{n}}']],
      [V11.ROUTINE_TEXT.forYou, ['{{dosha}}']], [V11.ROUTINE_TEXT.savedOn, ['{{date}}']], [V11.ROUTINE_TEXT.habitsAdded, ['{{n}}']],
      [V11.ROUTINE_TEXT.habitLabel, ['{{practice}}', '{{time}}']], [V11.ROUTINE_TEXT.count, ['{{n}}']],
      [V11.ROUTINE_TIMELINE.label, ['{{wake}}', '{{sleep}}', '{{items}}']], [V11.ROUTINE_SHEET.saved, ['{{wake}}', '{{sleep}}']],
      [V11.ROUTINE_SHEET.suggested, ['{{who}}']], [V11.ROUTINE_SUMMARY.practices, ['{{n}}', '{{wake}}', '{{sleep}}']],
      [V11.ROUTINE_SUMMARY.windDown, ['{{time}}', '{{steps}}']],
      [V12.YEAR_WHEEL.from, ['{{date}}']], [V12.SEASON_WHEEL_TEXT.today, ['{{day}}', '{{length}}']],
      [V12.SEASON_WHEEL_TEXT.dates, ['{{start}}', '{{end}}']], [V12.SEASON_WHEEL_TEXT.three, ['{{season}}']],
      [V12.SEASON_WHEEL_TEXT.junction, ['{{day}}', '{{from}}', '{{to}}']], [V12.SEASON_WHEEL_TEXT.wheelLabel, ['{{season}}', '{{dates}}', '{{today}}']],
      [V12.TIDES_TEXT.when, ['{{season}}', '{{date}}']], [V12.TIDES_TEXT.rest, ['{{dosha}}']], [V12.TIDES_TEXT.chartLabel, ['{{when}}', '{{states}}']],
      [V12.TIDES_TEXT.mine, ['{{dosha}}', '{{act}}', '{{watch}}']], [V12.SEASON_MENUS_TEXT.now, ['{{season}}']],
      [V12.SEASON_MENUS_TEXT.yours, ['{{dosha}}']], [V12.SEASON_MENUS_TEXT.count, ['{{n}}', '{{season}}']], [V12.SEASON_MENUS_TEXT.countOne, ['{{season}}']],
      [V12.SEASON_MENUS_TEXT.tastes, ['{{tastes}}']], [V12.SEASON_MENUS_TEXT.calms, ['{{doshas}}']], [V12.SEASON_MENUS_TEXT.raises, ['{{doshas}}']],
      [V12.SEASON_MENUS_TEXT.picked, ['{{dish}}']], [V12.JUNCTION_TEXT.inNow, ['{{day}}']],
      [V12.JUNCTION_TEXT.heading, ['{{from}}', '{{to}}']], [V12.JUNCTION_TEXT.window, ['{{start}}', '{{end}}', '{{to}}', '{{boundary}}']],
      [V12.JUNCTION_TEXT.step, ['{{n}}', '{{date}}']], [V12.JUNCTION_TEXT.doneFor, ['{{n}}', '{{title}}']], [V12.JUNCTION_TEXT.progress, ['{{n}}']],
      [V12.LIFE_TEXT.years, ['{{n}}']], [V12.LIFE_TEXT.leads, ['{{dosha}}']], [V12.LIFE_TEXT.turning, ['{{from}}', '{{to}}']],
      [V12.LIFE_TEXT.energy, ['{{pct}}']], [V12.LIFE_TEXT.figure, ['{{age}}', '{{stage}}']], [V12.SEASON_SHEET.from, ['{{date}}']],
      [V12.SEASON_SHEET.nextJunction, ['{{from}}', '{{to}}', '{{start}}', '{{end}}']], [V12.SEASON_SHEET.inJunction, ['{{day}}', '{{from}}', '{{to}}']],
      [V12.SEASON_SHEET.watch, ['{{dosha}}', '{{act}}', '{{watch}}']],
    ];
    for (const [text, want] of slots) for (const w of want) expect(text.en, text.en).toContain(w);
  });
});

describe('food database text', () => {
  const text = { FOODS, DISHES, PAIRINGS, FOOD_GROUPS, FAMILY_POTS };
  it('is plain text, with Hindi and Sanskrit only in their own fields', () => {
    const problems: string[] = [];
    for (const { path, s } of strings(text, 'foods')) {
      // Hindi in Devanagari and Sanskrit render with their own language tags; ids and tags are keys
      if (/\.name\.(hi|sa\.(iast|deva))$/.test(path)) continue;
      if (/\.(id|category|course|cuisine|kind|verdict|evidence|virya|vipaka|era|basis|source|food|group|dish)$/.test(path)) continue;
      if (/\.(tastes|qualities|tags|contains|diets|meals|ingredients|items|foods|base)\[\d+\]$/.test(path) || /\.toppings\.\w+\[\d+\]$/.test(path)) continue;
      problems.push(...plainProblems(path, s));
      if (PLACEHOLDER.test(s) || CLAIM.test(s)) problems.push(`${path}: placeholder or claim word: "${s.slice(0, 60)}"`);
    }
    expect(problems).toEqual([]);
  });
});

describe('herb database text', () => {
  const text = { HERBS, FORMULAS, VEHICLES };
  it('is plain text, with Hindi and Sanskrit only in their own fields', () => {
    const problems: string[] = [];
    for (const { path, s } of strings(text, 'herbs')) {
      // Hindi in Devanagari and Sanskrit render with their own language tags; ids, energetics and tags are keys
      if (/\.names\.(hi\.deva|sa\.(iast|deva))$/.test(path) || /\.sa\.(iast|deva)$/.test(path)) continue;
      if (/\.(id|kind|food|virya|vipaka|evidence|level|pregnancy|origin|vehicle|herb)$/.test(path) || /\.cite\[\d+\]\.(text|sthana)$/.test(path)) continue;
      if (/\.(tastes|qualities|parts|tags|refs|cautionRefs)\[\d+\]$/.test(path)) continue;
      problems.push(...plainProblems(path, s));
      if (PLACEHOLDER.test(s) || CLAIM.test(s)) problems.push(`${path}: placeholder or claim word: "${s.slice(0, 60)}"`);
    }
    expect(problems).toEqual([]);
  });

  it('shares its energetics with the food database', () => {
    for (const h of HERBS) {
      if (!h.food) continue;
      const f = FOOD_BY_ID[h.food];
      expect(f, `${h.id} → ${h.food}`).toBeTruthy();
      const pick = (x: Pick<Food, 'tastes' | 'virya' | 'strong' | 'vipaka' | 'qualities' | 'effects'>) =>
        ({ tastes: x.tastes, virya: x.virya, strong: !!x.strong, vipaka: x.vipaka, qualities: [...x.qualities].sort(), effects: x.effects });
      expect(pick(h), h.id).toEqual(pick(f!));
    }
    for (const v of VEHICLES) {
      if (!v.food) continue;
      const f = FOOD_BY_ID[v.food];
      expect(f, `${v.id} → ${v.food}`).toBeTruthy();
      expect({ virya: v.virya, effects: v.effects }, v.id).toEqual({ virya: f!.virya, effects: f!.effects });
    }
  });

  it('gives every herb a caution and a line on medicines, and cites only known references', () => {
    for (const h of HERBS) {
      expect(h.cautions.length, h.id).toBeGreaterThan(0);
      // The main caution names something to watch for whenever the herb has one.
      if (h.cautions.some((c) => !onlyReassures(c))) expect(onlyReassures(mainCaution(h)), `${h.id} main caution`).toBe(false);
      expect(h.interactions.length, h.id).toBeGreaterThan(0);
      const refs = [...h.research.flatMap((r) => r.refs), ...(h.cautionRefs ?? []), ...h.interactions.flatMap((i) => i.refs ?? [])];
      for (const r of refs) expect(known.refs.has(r), `${h.id} ref ${r}`).toBe(true);
      if (h.evidence && h.evidence !== 'none') expect(h.research.length, `${h.id} is rated, so it shows its research`).toBeGreaterThan(0);
    }
    for (const f of FORMULAS) {
      for (const it of f.items) expect(HERB_BY_ID[it.herb], `${f.id} ${it.herb}`).toBeTruthy();
      expect(VEHICLE_BY_ID[f.vehicle], `${f.id} vehicle`).toBeTruthy();
      expect(f.fixed ? !!f.more : f.items.length >= 2, `${f.id} items`).toBe(true);
      for (const r of [...f.research.refs, ...(f.cautionRefs ?? [])]) expect(known.refs.has(r), `${f.id} ref ${r}`).toBe(true);
    }
  });

  it('the tin, the shelf and the card sets hold known herbs, each once', () => {
    expect([...V17.DABBA, ...V17.SHELF].sort()).toEqual([...SPICE_IDS].sort());
    expect([...V17.HERB_SETS.all].sort()).toEqual([...HERB_IDS].sort());
    for (const [name, set] of Object.entries(V17.HERB_SETS)) {
      expect(new Set(set).size, name).toBe(set.length);
      for (const id of set) expect(HERB_BY_ID[id], `${name} ${id}`).toBeTruthy();
    }
    for (const id of Object.keys(V17.HERB_COLOURS)) expect(HERB_BY_ID[id as keyof typeof HERB_BY_ID], id).toBeTruthy();
    for (const ex of V17.PLANT_EXAMPLES) expect(HERB_BY_ID[ex.herb], ex.herb).toBeTruthy();
    expect(V17.LABEL_PARTS.filter((x) => x.flag)).toHaveLength(6);
    expect(V17.LABEL_TEXT.allFound.en).toContain('six');
  });

  it('keeps the slots the interactives fill in', () => {
    const slots: [LText, string[]][] = [
      [V17.LABEL_TEXT.found, ['{{n}}', '{{total}}']], [V17.CARD_TEXT.evidence, ['{{level}}']], [V17.CARD_TEXT.photoNote, ['{{alt}}']],
      [V17.CARD_TEXT.latinOld, ['{{names}}']], [V17.CARD_TEXT.part, ['{{parts}}']], [V17.RACK_TEXT.mine, ['{{n}}']],
      [V17.CARDS_TEXT.calmsDosha, ['{{dosha}}']], [V17.CARDS_TEXT.count, ['{{n}}', '{{total}}']], [V17.CARDS_TEXT.front, ['{{name}}']],
      [V17.CARDS_TEXT.back, ['{{name}}']], [V17.BUILDER_TEXT.partsOf, ['{{name}}', '{{n}}']], [V17.BUILDER_TEXT.more, ['{{name}}']],
      [V17.BUILDER_TEXT.less, ['{{name}}']], [V17.BUILDER_TEXT.ratio, ['{{ratio}}']], [V17.BUILDER_TEXT.traditional, ['{{effects}}']],
      [V17.BUILDER_TEXT.meaning, ['{{meaning}}']], [V17.SHEET_TEXT.calming, ['{{dosha}}']],
    ];
    for (const [text, want] of slots) for (const w of want) expect(text.en, text.en).toContain(w);
  });
});

describe('interactive data (Module 8)', () => {
  const key = (p: readonly string[]) => [...p].sort().join('+');

  it('the six tastes in the classical order, each made of Charaka’s two elements', () => {
    expect(V8.TASTE_CARDS.map((t) => t.id)).toEqual(TASTE_ORDER);
    const pairs = Object.fromEntries(V8.TASTE_CARDS.map((t) => [t.id, key(t.elements)]));
    expect(pairs).toEqual({
      sweet: key(['earth', 'water']), sour: key(['earth', 'fire']), salty: key(['water', 'fire']),
      pungent: key(['air', 'fire']), bitter: key(['air', 'space']), astringent: key(['air', 'earth']),
    });
    // The pairs that make tastes in Module 2's combiner are the same pairs.
    const combiner = Object.fromEntries(V2.COMBINATIONS.filter((c) => c.taste).map((c) => [c.taste!.en, key(c.pair)]));
    for (const t of V8.TASTE_CARDS) expect(combiner[t.id], t.id).toBe(pairs[t.id]);
  });

  it('each dosha is calmed by exactly three tastes, and each taste has a reason for each dosha', () => {
    for (const d of ['vata', 'pitta', 'kapha'] as const) {
      expect(TASTE_ORDER.filter((t) => TASTE_EFFECT[t][d] < 0), d).toHaveLength(3);
      for (const t of TASTE_ORDER) expect(V8.TASTE_REASONS[t][d].en.length, `${t} ${d}`).toBeGreaterThan(10);
    }
  });

  it('the thermometer runs from strongly heating to strongly cooling, with starred exceptions', () => {
    expect(V8.THERMO_BANDS.map((b) => b.level)).toEqual([2, 1, 0, -1, -2]);
    expect(V8.THERMO_BANDS.flatMap((b) => b.foods.filter((f) => f.star)).length).toBe(4);
  });

  it('the sort has twenty foods from the database, ten heating and ten cooling, and leaves honey out', () => {
    const ids = V8.SORT_FOODS.map((f) => f.id);
    expect(ids).toHaveLength(20);
    expect(new Set(ids).size).toBe(20);
    expect(ids).not.toContain('honey');
    for (const id of ids) expect(FOOD_BY_ID[id], id).toBeTruthy();
    expect(ids.filter((id) => FOOD_BY_ID[id]!.virya === 'heating')).toHaveLength(10);
    // A surprise is a food whose potency breaks the taste rule, or yogurt, which feels cool and is heating.
    for (const f of V8.SORT_FOODS.filter((x) => x.surprise)) {
      const food = FOOD_BY_ID[f.id]!;
      expect(food.virya !== viryaByTaste(food.tastes[0]!) || f.id === 'yogurt', f.id).toBe(true);
    }
  });

  it('the journey’s foods come from the database, and some break each rule', () => {
    const foods = V8.JOURNEY_FOODS.map((j) => FOOD_BY_ID[j.id]!);
    for (const [i, f] of foods.entries()) expect(f, V8.JOURNEY_FOODS[i]!.id).toBeTruthy();
    expect(foods.filter((f) => f.virya !== viryaByTaste(f.tastes[0]!)).length).toBeGreaterThanOrEqual(2);
    expect(foods.filter((f) => f.vipaka !== vipakaByTaste(f.tastes[0]!)).length).toBeGreaterThanOrEqual(2);
    expect(foods.filter((f) => f.virya === viryaByTaste(f.tastes[0]!) && f.vipaka === vipakaByTaste(f.tastes[0]!)).length).toBeGreaterThanOrEqual(2);
  });

  it('the thali presets use real dishes in their own bowls; three have all six tastes and no flagged pair, one has the classic clash', () => {
    for (const p of V8.THALI_PRESETS) {
      for (const [slot, id] of Object.entries(p.slots)) {
        expect(DISH_BY_ID[id!], `${p.id}.${slot}`).toBeTruthy();
        expect(DISH_BY_ID[id!]!.course, `${p.id}.${slot}`).toBe(slot);
      }
    }
    for (const p of V8.THALI_PRESETS.filter((x) => x.id !== 'clash')) {
      const items = Object.values(p.slots) as string[];
      expect(missingTastes(items.map((id) => energetics(id)!)), p.id).toEqual([]);
      expect(pairingsFor(items, { meal: 'lunch' }).map((h) => h.pairing.id), p.id).toEqual([]);
    }
    const clash = V8.THALI_PRESETS.find((x) => x.id === 'clash')!;
    expect(pairingsFor(Object.values(clash.slots) as string[], { meal: 'lunch' }).map((h) => h.pairing.id)).toContain('milk-fish');
    for (const x of V8.THALI_EXTRAS) expect(FOOD_BY_ID[x.id], x.id).toBeTruthy();
  });

  it('every thali bowl has dishes to choose from, and no dish clashes with itself', () => {
    for (const slot of Object.keys(V8.THALI_SLOT_NAMES)) expect(DISHES.filter((d) => d.course === slot).length, slot).toBeGreaterThanOrEqual(2);
    for (const d of DISHES) expect(pairingsFor([d.id], { meal: 'lunch' }).map((h) => h.pairing.id), d.id).toEqual([]);
  });
});

describe('interactive data (Module 9)', () => {
  const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
  const lesson = (id: string) => lessons.find((x) => x.id === id)!;
  /** A table cell item names a food by its whole name, the part before or inside its brackets, or an alias. */
  const names = (f: Food) => {
    const en = f.name.en.toLowerCase().replace(/’/g, "'");
    const m = en.match(/^(.*?) \((.*)\)$/);
    return [en, ...(m ? [m[1]!, m[2]!] : []), ...(f.aliases ?? []).map((a) => a.toLowerCase())];
  };
  const findFood = (item: string) => {
    const want = item.toLowerCase().replace(/’/g, "'");
    return FOODS.filter((f) => names(f).includes(want));
  };

  it('the favour and go-easy tables in 9.1–9.3 match the food guide', () => {
    const problems: string[] = [];
    for (const [id, dosha] of [['9.1', 'vata'], ['9.2', 'pitta'], ['9.3', 'kapha']] as const) {
      const table = lesson(id).core.find((b) => b.type === 'table');
      expect(table, `${id} table`).toBeTruthy();
      if (!table || table.type !== 'table') continue;
      for (const row of table.rows) {
        for (const [col, want] of [[1, 'favour'], [2, 'reduce']] as const) {
          const cell = row[col]!.en;
          if (cell === '—') continue;
          for (const item of cell.split(', ')) {
            const hits = findFood(item);
            if (hits.length !== 1) problems.push(`${id} "${item}": ${hits.length} matches`);
            else if (verdict(hits[0]!.effects, [dosha]) !== want) problems.push(`${id} "${item}" is ${verdict(hits[0]!.effects, [dosha])}, listed as ${want}`);
          }
        }
      }
    }
    expect(problems).toEqual([]);
  });

  it('the dual-type circles: each pair suits both doshas but not all three; the centre suits all three', () => {
    for (const r of V9.VENN_DIAGRAM.regions) {
      for (const x of r.foods) {
        const f = FOOD_BY_ID[x.id];
        expect(f, x.id).toBeTruthy();
        expect(verdict(f!.effects, r.doshas), `${r.id} ${x.id}`).toBe('favour');
        if (r.doshas.length === 2) expect(verdict(f!.effects, DOSHAS), `${r.id} ${x.id} is not for all three`).not.toBe('favour');
      }
    }
    expect(V9.VENN_DIAGRAM.regions.map((r) => r.id)).toEqual(['VP', 'PK', 'VK', 'VPK']);
  });

  it('the plate: shares make 100, picks are real foods in their section, and every plate has something in every section', () => {
    for (const d of DOSHAS) expect(V9.PLATE_SECTIONS.reduce((n, s) => n + V9.PLATE_SHARES[d][s], 0), d).toBe(100);
    for (const s of V9.PLATE_SECTIONS) {
      for (const id of V9.PLATE_PICKS[s]) {
        expect(FOOD_BY_ID[id], id).toBeTruthy();
        expect(V9.PLATE_SECTION_INFO[s].categories, `${id} in ${s}`).toContain(FOOD_BY_ID[id]!.category);
      }
    }
    const targets: Dosha[][] = [[], ...DOSHAS.map((d) => [d]), ['vata', 'pitta'], ['pitta', 'kapha'], ['vata', 'kapha']];
    for (const target of targets) {
      for (const diet of [null, ...(Object.keys(DIET_EXCLUDES) as (keyof typeof DIET_EXCLUDES)[])]) {
        for (const s of V9.PLATE_SECTIONS) {
          const ok = V9.PLATE_PICKS[s].filter((id) => suits(FOOD_BY_ID[id]!, diet) && verdict(FOOD_BY_ID[id]!.effects, target) === 'favour');
          expect(ok.length, `${target.join('+') || 'all'} ${diet ?? 'any'} ${s}`).toBeGreaterThan(0);
        }
      }
    }
  });

  it('the resolver foods are real, and each pair sorts them into all three groups', () => {
    for (const id of V9.RESOLVER_FOODS) expect(FOOD_BY_ID[id], id).toBeTruthy();
    for (const pair of [['vata', 'pitta'], ['pitta', 'kapha'], ['vata', 'kapha']] as Dosha[][]) {
      const got = new Set(V9.RESOLVER_FOODS.map((id) => verdict(FOOD_BY_ID[id]!.effects, pair)));
      expect([...got].sort(), pair.join('+')).toEqual(['favour', 'moderate', 'reduce']);
    }
  });

  it('sample menus and family-pot toppings never include what the dosha should go easy on', () => {
    const problems: string[] = [];
    for (const d of DOSHAS) {
      for (const [cuisine, meals] of Object.entries(MENUS[d])) {
        for (const [meal, plates] of Object.entries(meals)) {
          for (const plate of plates) for (const id of plate) if (verdict(energetics(id)!.effects, [d]) === 'reduce') problems.push(`${d} ${cuisine} ${meal}: ${id}`);
        }
      }
      for (const pot of FAMILY_POTS) for (const id of pot.toppings[d]) if (verdict(energetics(id)!.effects, [d]) === 'reduce') problems.push(`${pot.id} ${d}: ${id}`);
    }
    expect(problems).toEqual([]);
  });

  it('every diet style gets a sample plate for every meal, in at least one cuisine', () => {
    for (const d of DOSHAS) {
      for (const diet of Object.keys(DIET_EXCLUDES) as (keyof typeof DIET_EXCLUDES)[]) {
        for (const meal of ['breakfast', 'lunch', 'dinner', 'snack'] as const) {
          const any = (['indian', 'global'] as const).some((c) => MENUS[d][c][meal].some((p) => p.every((id) => suits(energetics(id)!, diet))));
          expect(any, `${d} ${diet} ${meal}`).toBe(true);
        }
      }
    }
  });
});

describe('interactive data (Module 4)', () => {
  const sum = (p: { vata: number; pitta: number; kapha: number }) => p.vata + p.pitta + p.kapha;

  it('every example point adds up to 100%', () => {
    const points = [
      V4.TRIANGLE_READING.example, V4.NATURE_DIAGRAM.example.nature, V4.NATURE_DIAGRAM.example.now,
      V4.YOUR_TRIANGLE.example.nature, V4.YOUR_TRIANGLE.example.now,
      ...V4.LEARNERS.flatMap((x) => [x.nature, ...x.steps.map((s) => s.now)]),
    ];
    for (const p of points) expect(sum(p), JSON.stringify(p)).toBe(100);
  });

  it('the learners are the types their descriptions name, and each year ends near their nature', () => {
    const expected: Record<string, string> = { ananya: 'VP', tom: 'K', rahul: 'PK' };
    expect(V4.LEARNERS.map((x) => x.id).sort()).toEqual(Object.keys(expected).sort());
    for (const x of V4.LEARNERS) {
      expect(classify(x.nature).type, x.id).toBe(expected[x.id]);
      expect(x.steps.length, x.id).toBeGreaterThanOrEqual(5);
      const last = x.steps[x.steps.length - 1]!.now;
      for (const d of ['vata', 'pitta', 'kapha'] as const) expect(Math.abs(last[d] - x.nature[d]), `${x.id} ${d}`).toBeLessThan(5);
    }
  });

  it('the diagrams’ examples are the types the lessons say they are', () => {
    expect(classify(V4.NATURE_DIAGRAM.example.nature).type).toBe('P');
    expect(classify(V4.YOUR_TRIANGLE.example.nature).type).toBe('VP');
    const e = V4.TRIANGLE_READING.example;
    expect(V4.TRIANGLE_READING.steps[2]!.en).toContain(`Vata ${e.vata}%, Pitta ${e.pitta}%, Kapha ${e.kapha}%`);
  });

  it('seven portraits and three priorities for every type', () => {
    const types = ['V', 'P', 'K', 'VP', 'PK', 'VK', 'VPK'] as const;
    expect(Object.keys(V4.TYPE_PORTRAITS).sort()).toEqual([...types].sort());
    for (const t of types) {
      expect(V4.PRIORITIES[t], t).toHaveLength(3);
      expect(V4.TYPE_PORTRAITS[t].build, t).toBeGreaterThanOrEqual(0);
      expect(V4.TYPE_PORTRAITS[t].build, t).toBeLessThanOrEqual(1);
    }
    expect(V4.ASSESSMENT_TEXT.tips).toHaveLength(4);
    expect(V4.SCORE_WEIGHTS.rules).toHaveLength(3);
  });
});

describe('interactive data (Module 5)', () => {
  it('thirteen fires: one digestive, five elemental and seven tissue fires, each with its own id', () => {
    const count = (g: string) => V5.FIRES.filter((f) => f.group === g).length;
    expect([count('digestive'), count('elemental'), count('tissue')]).toEqual([1, 5, 7]);
    expect(new Set(V5.FIRES.map((f) => f.id)).size).toBe(13);
    expect(V5.AGNI_CASCADE.tissues).toHaveLength(7);
    expect(V5.FIRES.filter((f) => f.group === 'tissue').map((f) => f.short.en)).toEqual(V5.AGNI_CASCADE.tissues.map((t) => t.en));
  });

  it('each ready-made meal lands in the state its lesson describes, starting level', () => {
    for (const p of V5.AGNI_PRESETS) expect(simulateAgni({ ...DEFAULT_INPUTS, ...p.inputs }).state, p.id).toBe(p.expect);
    expect(new Set(V5.AGNI_PRESETS.map((p) => p.expect)).size).toBe(4);
  });

  it('every rule is explained, and every rule that can be a tip has one', () => {
    expect(Object.keys(V5.AGNI_RULE_TEXT).sort()).toEqual(AGNI_RULES.map((r) => r.id).sort());
    for (const r of AGNI_RULES) {
      const harmful = Object.values(r.add).some((v) => v > 0);
      expect(!!V5.AGNI_RULE_TEXT[r.id].tip, `${r.id} tip`).toBe(harmful);
      expect(V5.AGNI_RULE_TEXT[r.id].tags.length, r.id).toBeGreaterThanOrEqual(1);
    }
  });

  it('the simulator’s options are the engine’s, and the day’s labels match its times', () => {
    for (const input of V5.AGNI_INPUTS) expect(input.options.map((o) => o.id), input.id).toContain(DEFAULT_INPUTS[input.id]);
    expect(V5.AMA_DAY_TEXT.times).toHaveLength(SUPPER_TIMES.length);
    expect(V5.AMA_DAY_TEXT.axis).toHaveLength(5);
  });

  it('every kit has its parts, and habit ids a tracker can store', () => {
    for (const [id, kit] of Object.entries(V5.TOOLKIT)) {
      expect(kit.timing, id).toHaveLength(2);
      expect(kit.easy, id).toHaveLength(3);
      expect(kit.habits, id).toHaveLength(3);
      for (const h of kit.habits) expect(h.id, h.id).toMatch(/^[a-z0-9-]+$/);
    }
    const labels = new Map<string, string>();
    for (const h of Object.values(V5.TOOLKIT).flatMap((k) => k.habits)) {
      if (labels.has(h.id)) expect(h.label.en, `${h.id} has one label`).toBe(labels.get(h.id));
      labels.set(h.id, h.label.en);
    }
  });

  it('the spice chart has unique rows and scores of 0, 1 or 2', () => {
    expect(new Set(V5.SPICE_AGNI.rows.map((r) => r.id)).size).toBe(V5.SPICE_AGNI.rows.length);
    for (const r of V5.SPICE_AGNI.rows) for (const k of ['irregular', 'sharp', 'slow'] as const) expect([0, 1, 2]).toContain(r[k]);
    expect(V5.SPICE_AGNI.legend).toHaveLength(3);
  });
});

describe('plain-text fields in lessons', () => {
  it('titles, objectives, headings, alt text, captions and prompts carry no markup', () => {
    const problems: string[] = [];
    const check = (path: string, x: LText | undefined) => {
      if (x) problems.push(...plainProblems(path, x.en).filter((p) => !/IAST|Devanagari/.test(p) || !/\.alt$/.test(path)));
    };
    for (const l of lessons as Lesson[]) {
      check(`${l.id}.title`, l.title);
      l.objectives.forEach((o, i) => check(`${l.id}.objectives[${i}]`, o));
      l.interactives.forEach((x, i) => check(`${l.id}.interactives[${i}].prompt`, x.prompt));
      check(`${l.id}.tryToday.habit.label`, l.tryToday.habit?.label);
      l.core.forEach((b, i) => {
        const p = `${l.id}.core[${i}]`;
        if (b.type === 'heading') check(`${p}.text`, b.text);
        if (b.type === 'diagram') check(`${p}.alt`, b.alt);
        if (b.type === 'callout') check(`${p}.title`, b.title);
        if (b.type === 'table') {
          check(`${p}.caption`, b.caption);
          b.columns.forEach((c, j) => check(`${p}.columns[${j}]`, c));
        }
        if (b.type === 'compare') {
          check(`${p}.left.title`, b.left.title);
          check(`${p}.right.title`, b.right.title);
        }
        if (b.type === 'steps') b.steps.forEach((s, j) => check(`${p}.steps[${j}].title`, s.title));
      });
    }
    expect(problems).toEqual([]);
  });
});

describe('reference pages', () => {
  const pages = { ABOUT, DISCLAIMER_INTRO, DISCLAIMER_MORE, SOURCES_INTRO };

  it('rich text lints cleanly, plain fields carry no markup', () => {
    const problems: string[] = [];
    for (const [name, blocks] of Object.entries(pages)) {
      for (const { path, s } of strings(blocks, name)) {
        if (!path.endsWith('.en')) continue;
        if (/\]\.(title|text)\.en$/.test(path) && blocks[Number(path.match(/^\w+\[(\d+)\]/)![1])]!.type === 'heading') problems.push(...plainProblems(path, s));
        else if (/\.title\.en$/.test(path)) problems.push(...plainProblems(path, s));
        else lintRich(s, known).forEach((e) => problems.push(`${path}: ${e}`));
      }
    }
    expect(problems).toEqual([]);
  });

  it('have no placeholders or claim words', () => {
    for (const { path, s } of strings(pages, 'pages')) {
      expect(PLACEHOLDER.test(s), `${path} placeholder`).toBe(false);
      expect(CLAIM.test(s), `${path} claim word`).toBe(false);
    }
  });

  it('every reference falls in exactly one group on the Sources page, and no group is empty', () => {
    for (const r of REFERENCES) {
      const groups = SOURCE_GROUPS.filter((g) => g.kinds.includes(r.kind));
      expect(groups.length, `${r.id} (${r.kind})`).toBe(1);
    }
    for (const g of SOURCE_GROUPS) expect(REFERENCES.some((r) => g.kinds.includes(r.kind)), `group ${g.id}`).toBe(true);
  });
});

describe('practice tools', () => {
  it('have unique ids and point at real modules and lessons', () => {
    expect(Object.keys(TOOL_BY_ID)).toHaveLength(PRACTICE_TOOLS.length);
    for (const x of PRACTICE_TOOLS) {
      const mod = MODULES.find((m) => m.number === x.module);
      expect(mod, `${x.id} module ${x.module}`).toBeTruthy();
      if (x.lesson) expect(mod!.lessons.map((l) => l.id), `${x.id} lesson ${x.lesson}`).toContain(x.lesson);
      problemsFree(`${x.id}.title`, x.title.en);
      problemsFree(`${x.id}.text`, x.text.en);
    }
  });

  it('the tools that are built are the ones with a page', () => {
    expect(PRACTICE_TOOLS.filter((x) => x.built).map((x) => x.id).sort()).toEqual(['agni-simulator', 'assessment', 'breath-pacer', 'combination-checker', 'concept-map', 'dosha-clock', 'dosha-profile', 'dosha-simulator', 'final-exam', 'food-explorer', 'guna-mirror', 'habit-tracker', 'herb-cards', 'kitchari-builder', 'meditation-timer', 'my-plate', 'plan-generator', 'pose-player', 'quick-dosha-quiz', 'routine-builder', 'season-wheel', 'self-marma']);
  });

  it('the clock text lints cleanly', () => {
    for (const x of CLOCK_TOOL_TEXT) {
      expect(lintRich(x.en, known)).toEqual([]);
      expect(CLAIM.test(x.en)).toBe(false);
    }
  });
});

function problemsFree(path: string, s: string) {
  expect(plainProblems(path, s)).toEqual([]);
  expect(PLACEHOLDER.test(s), `${path} placeholder`).toBe(false);
  expect(CLAIM.test(s), `${path} claim word`).toBe(false);
}

describe('UI strings', () => {
  it('have no placeholders or claim words', () => {
    for (const { path, s } of strings(en, 'en')) {
      expect(PLACEHOLDER.test(s), `${path} placeholder`).toBe(false);
      expect(CLAIM.test(s), `${path} claim word: "${s}"`).toBe(false);
    }
  });
  it('plural keys come in pairs', () => {
    const keys = strings(en, '').map((x) => x.path);
    for (const k of keys.filter((k) => k.endsWith('_one'))) expect(keys, k).toContain(k.replace(/_one$/, '_other'));
  });
});

describe('search index', () => {
  const l = (x: LText | string | undefined) => (typeof x === 'string' ? x : (x?.en ?? ''));
  const labels = {
    module: (n: number) => `Module ${n}`,
    preparing: 'In preparation',
    literally: (s: string) => `Literally: ${s}`,
    pages: { sources: 'Sources', disclaimer: 'Disclaimer', about: 'About', practice: 'Practice', glossary: 'Glossary', cards: 'Cards', me: 'My Ayurveda' },
  };
  const docs = searchDocs(modules, l, labels);
  const ids = docs.map((d) => d.id);

  it('covers every module, lesson and term once', () => {
    expect(new Set(ids).size).toBe(ids.length);
    for (const m of MODULES) expect(ids).toContain(`module:${m.id}`);
    for (const id of LESSON_ORDER) expect(ids).toContain(`lesson:${id}`);
    for (const t of GLOSSARY) expect(ids).toContain(`term:${t.id}`);
  });

  it('links only to real routes, and carries no markup', () => {
    const ROUTE = /^\/(learn\/\d+(\/\d+)?|glossary(\/[a-z0-9-]+)?|practice(\/[a-z-]+)?|sources|disclaimer|about|cards|me)$/;
    for (const d of docs) {
      expect(ROUTE.test(d.url), `${d.id} → ${d.url}`).toBe(true);
      expect(MARKUP.test(d.title) || MARKUP.test(d.text), `${d.id} has markup`).toBe(false);
      if (d.kind === 'lesson' && modules.some((m) => m.lessons.some((x) => `lesson:${x.id}` === d.id))) {
        expect(d.text.length, `${d.id} full text`).toBeGreaterThan(1500);
      }
    }
    for (const t of PRACTICE_TOOLS.filter((x) => x.built)) expect(ids).toContain(`page:tool-${t.id}`);
  });

  it('finds things by plain spelling, diacritics or Devanagari', () => {
    const mini = new MiniSearch<SearchDoc>({
      fields: ['title', 'names', 'text'],
      storeFields: ['id'],
      processTerm: (term) => normalizeTerm(term) || null,
      searchOptions: { boost: { title: 4, names: 3 }, prefix: true, fuzzy: (term) => (term.length > 4 ? 0.2 : false), combineWith: 'AND' },
    });
    mini.addAll(docs);
    const top = (q: string, kind?: string) => mini.search(q).map((r) => docs.find((d) => d.id === r.id)!).filter((d) => !kind || d.kind === kind)[0]?.id;
    expect(top('trayopastambha', 'term')).toBe('term:trayopastambha');
    expect(top('trayopastaṃbha', 'term') ?? top('trayopaṣṭambha', 'term')).toBe('term:trayopastambha');
    expect(top('sharira', 'term')).toBe('term:sharira');
    expect(top('śarīra', 'term')).toBe('term:sharira');
    expect(top('दोष', 'term')).toBe('term:dosha');
    expect(top('eight branches', 'lesson')).toBe('lesson:1.2');
    expect(top('Charaka')).toBeTruthy();
  });
});

describe('takeaway flashcards', () => {
  const balanced = (src: string) => {
    const flat = (ts: Token[]): string => ts.map((t) => (t.t === 'text' ? t.v : 'c' in t ? flat(t.c) : '')).join('');
    return !/\*|\[\[|\]\]|\{(sa|deva|hi)\|/.test(flat(parseRich(src)));
  };
  it('split after a colon, or after about 40 % of the words, never inside markup', () => {
    expect(splitTakeaway('{sa|Āyurveda} means knowledge of life: {sa|āyus} (life) + {sa|veda} (knowledge).').front)
      .toBe('{sa|Āyurveda} means knowledge of life: …');
    const s = 'Ayurveda describes **three strong pillars of everyday health** that hold the body up together';
    const { front } = splitTakeaway(s);
    expect(balanced(front), front).toBe(true);
    expect(front.endsWith(' …')).toBe(true);
  });
  it('every takeaway in the built lessons splits into two clean sides', () => {
    for (const l of lessons) {
      l.takeaways.forEach((x, i) => {
        const { front, back } = splitTakeaway(x.en);
        expect(balanced(front), `${l.id} takeaway ${i}: ${front}`).toBe(true);
        expect(back).toBe(x.en);
        expect(front.length, `${l.id} takeaway ${i}`).toBeLessThan(x.en.length + 2);
      });
    }
  });
});

describe('interactive data (Module 10)', () => {
  it('every meal on the factor wheel judges all eight factors, and every strike has a fix', () => {
    const ids = V10.FACTORS.map((f) => f.id);
    expect(new Set(ids).size).toBe(8);
    expect(new Set(V10.FACTOR_MEALS.map((m) => m.id)).size).toBe(V10.FACTOR_MEALS.length);
    for (const m of V10.FACTOR_MEALS) {
      expect(Object.keys(m.calls).sort(), m.id).toEqual([...ids].sort());
      for (const id of ids) if (m.calls[id].strike) expect(m.calls[id].fix, `${m.id} ${id}`).toBeTruthy();
    }
    // The meals between them show both outcomes for every factor except the all-strike example.
    expect(V10.FACTOR_MEALS.some((m) => ids.some((id) => !m.calls[id].strike))).toBe(true);
  });

  it('the checker offers real foods, and every example finds the combinations the lesson names', () => {
    for (const id of V10.CHECKER_QUICK) expect(FOOD_BY_ID[id], id).toBeTruthy();
    const want: Record<string, string[]> = {
      smoothie: ['milk-banana', 'milk-sour-fruit', 'yogurt-fruit'],
      'fish-milk': ['milk-fish'],
      'honey-tea': ['honey-heated'],
      'raita-dinner': ['curd-at-night'],
    };
    expect(V10.CHECKER_EXAMPLES.map((x) => x.id).sort()).toEqual(Object.keys(want).sort());
    for (const x of V10.CHECKER_EXAMPLES) {
      for (const id of x.foods) expect(FOOD_BY_ID[id], `${x.id}: ${id}`).toBeTruthy();
      expect(x.foods.length, x.id).toBeLessThanOrEqual(4);
      const hits = pairingsFor(x.foods, { meal: x.meal, heated: x.heated ? ['honey'] : [] }).map((h) => h.pairing.id).sort();
      expect(hits, x.id).toEqual(want[x.id]);
    }
  });

  it('the combination chart shows the same rules as the food database', () => {
    const classical = PAIRINGS.filter((p) => p.tags.includes('classical'));
    const modern = PAIRINGS.filter((p) => p.tags.includes('modern'));
    expect(V10.COMBO_CHART.items.classical).toHaveLength(classical.length);
    expect(V10.COMBO_CHART.items.modern).toHaveLength(modern.length);
  });

  it('the mindful bite lasts five minutes, and the place setting shows the ten rules of eating', () => {
    expect(V10.MINDFUL_STEPS.reduce((n, x) => n + x.seconds, 0)).toBe(300);
    expect(new Set(V10.MINDFUL_STEPS.map((x) => x.id)).size).toBe(V10.MINDFUL_STEPS.length);
    expect(V10.PLACE_SETTING.rules).toHaveLength(10);
  });

  it('the fasting check stops some people and sends others to their doctor', () => {
    expect(new Set(V10.FASTING_CHECKS.map((x) => x.id)).size).toBe(V10.FASTING_CHECKS.length);
    expect(V10.FASTING_CHECKS.some((x) => x.ask)).toBe(true);
    expect(V10.FASTING_CHECKS.some((x) => !x.ask)).toBe(true);
    for (const d of ['vata', 'pitta', 'kapha'] as const) expect(V10.FASTING_BY_DOSHA[d].how.length, d).toBeGreaterThanOrEqual(2);
  });
});

describe('interactive data (Module 11)', () => {
  const inOrder = (xs: number[]) => expect([...xs].sort((a, b) => a - b)).toEqual(xs);

  it('the ideal day and the evening lamps run in time order', () => {
    inOrder(V11.IDEAL_DAY_RING.marks.map((m) => m.at));
    inOrder(V11.EVENING_LAMPS.stops.map((s) => s.at));
    expect(new Set(V11.IDEAL_DAY_RING.marks.map((m) => m.id)).size).toBe(V11.IDEAL_DAY_RING.marks.length);
  });

  it('the morning strip is in the classical order of the routine engine', () => {
    const order = V11.MORNING_STRIP.steps.map((s) => PRACTICE_IDS.indexOf(s.id as never));
    expect(order.every((i) => i >= 0), 'every step is a practice').toBe(true);
    inOrder(order);
  });

  it('the abhyanga guide works every area once, thirteen minutes in all, after a check with both outcomes', () => {
    expect(V11.ABHYANGA_STEPS.reduce((n, s) => n + s.seconds, 0)).toBe(780);
    expect(V11.ABHYANGA_STEPS.map((s) => s.id).sort()).toEqual(['arms', 'back', 'face', 'feet', 'head', 'legs', 'neck', 'trunk']);
    expect(new Set(V11.ABHYANGA_CHECKS.map((x) => x.id)).size).toBe(V11.ABHYANGA_CHECKS.length);
    expect(V11.ABHYANGA_CHECKS.some((x) => x.ask)).toBe(true);
    expect(V11.ABHYANGA_CHECKS.some((x) => !x.ask)).toBe(true);
  });

  it('the suggested wind-down is an hour of real cards, screens off first, with nothing to flag', () => {
    const ids = V11.WIND_DOWN_CARDS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    const cards = V11.WIND_DOWN_SUGGESTED.map((id) => V11.WIND_DOWN_CARDS.find((c) => c.id === id)!);
    for (const [i, c] of cards.entries()) expect(c, V11.WIND_DOWN_SUGGESTED[i]).toBeTruthy();
    expect(cards.reduce((n, c) => n + c.minutes, 0)).toBe(60);
    expect(V11.WIND_DOWN_SUGGESTED[0]).toBe('screens-off');
    expect(windDown(cards, 1320).flags).toEqual([]);
  });

  it('every practice in the routine engine has its text', () => {
    expect(Object.keys(V11.PRACTICE_TEXT).sort()).toEqual([...PRACTICE_IDS].sort());
  });
});

describe('interactive data (Module 12)', () => {
  const SEASONS = ['shishira', 'vasanta', 'grishma', 'varsha', 'sharad', 'hemanta'] as const;

  it('each season names one of the six tastes, and the tastes go round the year once', () => {
    expect(new Set(Object.values(V12.SEASON_TASTE)).size).toBe(6);
    expect(Object.keys(V12.SEASON_TASTE).sort()).toEqual([...SEASONS].sort());
    expect(SEASONS.filter((s) => V12.SEASON_HALF[s] === 'taking')).toEqual(['shishira', 'vasanta', 'grishma']);
    expect(SEASONS.map((s) => V12.SEASON_STRENGTH[s])).toEqual(['high', 'middling', 'low', 'low', 'middling', 'high']);
  });

  it('every seasonal menu offers real dishes, enough for every diet', () => {
    for (const s of SEASONS) {
      const list = V12.SEASON_MENUS[s];
      expect(new Set(list.map((d) => d.id)).size, s).toBe(list.length);
      for (const d of list) expect(DISH_BY_ID[d.id], `${s} ${d.id}`).toBeTruthy();
      expect(list.length, s).toBeGreaterThanOrEqual(8);
      for (const diet of ['vegetarian', 'vegan', 'jain', 'eggetarian', 'non-veg'] as const) {
        expect(list.filter((d) => DISH_BY_ID[d.id]!.diets.includes(diet)).length, `${s} ${diet}`).toBeGreaterThanOrEqual(5);
      }
      expect(list.some((d) => DISH_BY_ID[d.id]!.cuisine === 'global'), `${s} has a global dish`).toBe(true);
    }
  });

  it('every junction has four quarter steps, for the six seasons and the three', () => {
    for (const s of SEASONS) expect(V12.JUNCTION_SWAPS_SIX[s], s).toHaveLength(4);
    for (const d of ['vata', 'pitta', 'kapha'] as const) expect(V12.JUNCTION_SWAPS_THREE[d], d).toHaveLength(4);
  });

  it('the season grid has a tile for every season', () => {
    expect(Object.keys(V12.SEASON_GRID.tiles).sort()).toEqual([...SEASONS].sort());
  });
});

describe('interactive data (Module 13)', () => {
  const GUNAS = ['sattva', 'rajas', 'tamas'] as const;
  const DOSHAS = ['vata', 'pitta', 'kapha'] as const;

  it('eight scenes, each mix adding up to 100 with one quality clearly leading', () => {
    expect(V13.GUNA_SCENES).toHaveLength(8);
    expect(new Set(V13.GUNA_SCENES.map((x) => x.id)).size).toBe(8);
    for (const sc of V13.GUNA_SCENES) {
      expect(GUNAS.reduce((a, g) => a + sc.mix[g], 0), sc.id).toBe(100);
      const sorted = GUNAS.map((g) => sc.mix[g]).sort((a, b) => b - a);
      expect(sorted[0]! - sorted[1]!, `${sc.id} has a lead`).toBeGreaterThanOrEqual(10);
    }
    for (const g of GUNAS) {
      const leads = V13.GUNA_SCENES.filter((sc) => GUNAS.every((h) => h === g || sc.mix[g] > sc.mix[h]));
      expect(leads.length, `${g} leads some scenes`).toBeGreaterThanOrEqual(2);
    }
  });

  it('the grid has a face for every dosha in every quality, three or four words each', () => {
    for (const d of DOSHAS) for (const g of GUNAS) {
      const n = V13.DOSHA_GUNA[d][g].en.split(', ').length;
      expect(n, `${d} ${g}`).toBeGreaterThanOrEqual(3);
      expect(n, `${d} ${g}`).toBeLessThanOrEqual(4);
    }
  });

  it('twenty bowl items, each in at least one bowl, and only the disputed ones in two', () => {
    expect(V13.BOWL_ITEMS).toHaveLength(20);
    expect(new Set(V13.BOWL_ITEMS.map((x) => x.id)).size).toBe(20);
    for (const it of V13.BOWL_ITEMS) {
      expect(it.accept.length, it.id).toBe(it.disputed ? 2 : 1);
      for (const g of it.accept) expect(GUNAS, it.id).toContain(g);
    }
    expect(V13.BOWL_ITEMS.filter((x) => x.disputed).map((x) => x.id).sort()).toEqual(['garlic', 'onion']);
    for (const g of GUNAS) expect(V13.BOWL_ITEMS.filter((x) => x.accept.length === 1 && x.accept[0] === g).length, g).toBeGreaterThanOrEqual(5);
  });

  it('the ladder has seven rungs, and the planner offers practices with real doshas', () => {
    expect(V13.SATTVA_LADDER.rungs).toHaveLength(7);
    expect(new Set(V13.SATTVA_PRACTICES.map((p) => p.id)).size).toBe(V13.SATTVA_PRACTICES.length);
    expect(V13.SATTVA_PRACTICES.length).toBeGreaterThanOrEqual(6);
    for (const p of V13.SATTVA_PRACTICES) {
      expect(p.suits.length, p.id).toBeGreaterThan(0);
      for (const d of p.suits) expect(DOSHAS, p.id).toContain(d);
    }
    for (const d of DOSHAS) expect(V13.SATTVA_PRACTICES.some((p) => p.suits.includes(d)), d).toBe(true);
  });
});

describe('interactive data (Module 14)', () => {
  const sum = <K extends 'region' | 'structure' | 'effect' | 'size'>(key: K) => {
    const out: Record<string, number> = {};
    for (const m of V14.MARMAS) out[m[key]] = (out[m[key]] ?? 0) + m.count;
    return out;
  };

  it('the five vayus run head to foot, each with its seat, path, work, direction and breath', () => {
    expect([...V14.VAYU_ORDER].sort()).toEqual(Object.keys(V14.VAYUS).sort());
    expect(V14.VAYU_ORDER).toHaveLength(5);
    expect(V14.VAYU_BREATH.inhale).toBeLessThan(V14.VAYU_BREATH.exhale);
  });

  it('the nostril check has four steps and a reading for every answer', () => {
    expect(V14.NADI_TEXT.steps).toHaveLength(4);
    expect(Object.keys(V14.NADI_TEXT.results).sort()).toEqual([...V14.NOSTRIL_SIDES].sort());
    expect([...V14.NADI_ORDER].sort()).toEqual(Object.keys(V14.NADIS).sort());
  });

  it("Sushruta's 107 marmas add up by region, structure, effect and size", () => {
    expect(new Set(V14.MARMAS.map((m) => m.id)).size).toBe(V14.MARMAS.length);
    expect(V14.MARMAS.reduce((n, m) => n + m.count, 0)).toBe(107);
    expect(sum('region')).toEqual({ arms: 22, legs: 22, chest: 12, back: 14, head: 37 });
    expect(sum('structure')).toEqual({ muscle: 11, vessel: 41, ligament: 27, bone: 8, joint: 20 });
    expect(sum('effect')).toEqual({ 'fatal-soon': 19, 'fatal-later': 33, 'fatal-removal': 3, disabling: 44, painful: 8 });
    expect(sum('size')).toEqual({ half: 56, one: 12, two: 6, three: 4, palm: 20, differ: 9 });
    // Each limb has the same eleven kinds of point, one of each.
    const kinds = (r: string) => V14.MARMAS.filter((m) => m.region === r).map((m) => m.iast);
    expect(kinds('arms')).toHaveLength(11);
    expect(kinds('legs')).toHaveLength(11);
    expect(V14.MARMAS.filter((m) => m.region === 'arms' || m.region === 'legs').every((m) => m.count === 2)).toBe(true);
  });

  it('the self-marma routine is six one-minute steps on real points, after a check with both outcomes', () => {
    expect(V14.SELF_MARMA_STEPS).toHaveLength(6);
    expect(V14.SELF_MARMA_STEPS.reduce((n, s) => n + s.seconds, 0)).toBe(360);
    expect(V14.SELF_MARMA_STEPS.at(-1)!.id).toBe('rest');
    for (const s of V14.SELF_MARMA_STEPS) if (s.marma) expect(V14.MARMAS.some((m) => m.id === s.marma), s.id).toBe(true);
    expect(V14.SELF_MARMA_CHECKS.some((c) => c.ask)).toBe(true);
    expect(V14.SELF_MARMA_CHECKS.some((c) => !c.ask)).toBe(true);
  });
});

describe('interactive data (Module 15)', () => {
  const { CHAKRA_ORDER, CHAKRAS, CHAKRA_RANGES, CORRESPONDENCES } = V15;

  it('seven chakras from base to crown, with the petals, elements and seed sounds the text gives', () => {
    expect([...CHAKRA_ORDER].sort()).toEqual(Object.keys(CHAKRAS).sort());
    expect(CHAKRA_ORDER.map((id) => CHAKRAS[id].petals)).toEqual([4, 6, 10, 12, 16, 2, 1000]);
    expect(CHAKRA_ORDER.map((id) => CHAKRAS[id].element)).toEqual(['earth', 'water', 'fire', 'air', 'space', 'mind', 'beyond']);
    expect(CHAKRA_ORDER.map((id) => CHAKRAS[id].bija?.latin ?? null)).toEqual(['LAM', 'VAM', 'RAM', 'YAM', 'HAM', 'OM', null]);
    for (const id of CHAKRA_ORDER) {
      const b = CHAKRAS[id].bija;
      if (b) expect(b.iast.normalize('NFC').replace('ṃ', 'm').toUpperCase(), id).toBe(b.latin);
    }
    expect([...CHAKRA_RANGES.lower, ...CHAKRA_RANGES.upper]).toEqual(CHAKRA_ORDER);
  });

  it('the history runs from the tantras to the modern additions, in order', () => {
    const rank = { tradition: 0, translation: 1, modern: 2 } as const;
    const tags = V15.CHAKRA_TIMELINE.map((e) => rank[e.tag]);
    expect([...tags].sort((a, b) => a - b)).toEqual(tags);
    const years = V15.CHAKRA_TIMELINE.map((e) => Number(e.when.en)).filter((y) => !Number.isNaN(y));
    expect(years).toEqual([1577, 1919, 1927, 1977, 1987]);
  });

  it('Kundalini rises through eight stages: asleep, then each of the seven centres', () => {
    expect(V15.RISING_STAGES).toHaveLength(CHAKRA_ORDER.length + 1);
  });

  it('the two dosha maps follow their rules and agree only at the navel', () => {
    const byElement = { earth: 'kapha', water: 'kapha', fire: 'pitta', air: 'vata', space: 'vata' } as Record<string, Dosha>;
    for (const id of CHAKRA_ORDER) expect(CORRESPONDENCES[id].byElement, id).toBe(byElement[CHAKRAS[id].element]);
    expect(CHAKRA_ORDER.map((id) => CORRESPONDENCES[id].byZone ?? null)).toEqual(['vata', 'vata', 'pitta', 'kapha', 'kapha', 'kapha', null]);
    const agree = CHAKRA_ORDER.filter((id) => CORRESPONDENCES[id].byElement && CORRESPONDENCES[id].byElement === CORRESPONDENCES[id].byZone);
    expect(agree).toEqual(['manipura']);
    for (const id of CHAKRA_ORDER) for (const v of CORRESPONDENCES[id].vayus) expect(V14.VAYU_ORDER, id).toContain(v);
  });

  it('the meditation settles, rises through the seven centres, rests and returns, in exactly the chosen time', () => {
    expect(V15.MEDITATION_STEPS.map((s) => s.id)).toEqual(['settle', ...CHAKRA_ORDER, 'rest', 'return']);
    for (const m of V15.MEDITATION_LENGTHS) {
      const plan = V15.meditationPlan(m);
      expect(plan, `${m} min`).toHaveLength(V15.MEDITATION_STEPS.length);
      expect(plan.reduce((a, b) => a + b, 0), `${m} min`).toBe(m * 60);
      for (const s of plan) expect(s, `${m} min`).toBeGreaterThanOrEqual(30);
      expect(plan[8], `${m} min rest`).toBeGreaterThanOrEqual(45);
    }
    expect(V15.meditationPlan(10).slice(1, 8).every((s) => s >= 60)).toBe(true);
  });
});

describe('interactive data (Module 16)', () => {
  const DOSHAS = ['vata', 'pitta', 'kapha'] as const;

  it('the Sun Salutation: twelve positions that mirror around the Cobra, in as you open, out as you fold', () => {
    const poses = V16.SURYA_STEPS.map((s) => s.pose);
    expect(poses).toHaveLength(12);
    expect(poses[3]).toBe('lungeLead');
    expect(poses[8]).toBe('lungeOther');
    // Positions 1 to 5 come back in reverse as 8 to 12, the lunge now with the other leg.
    for (let i = 0; i < 5; i++) if (i !== 3) expect(poses[11 - i], `position ${i + 1}`).toBe(poses[i]);
    expect(V16.SURYA_STEPS.map((s) => s.breath)).toEqual(['out', 'in', 'out', 'in', 'out', 'pause', 'in', 'out', 'in', 'out', 'in', 'out']);
    for (const s of V16.SURYA_STEPS) if (s.pose !== 'lungeLead' && s.pose !== 'lungeOther') expect(V16.POSE_NAMES[s.pose], s.pose).toBeTruthy();
    expect(V16.SURYA_STEPS.filter((s) => s.cue.en.includes('{{lead}}')).map((s) => s.pose)).toEqual(['lungeLead', 'lungeOther']);
  });

  it('one pace for each dosha, slow to brisk', () => {
    expect(V16.SURYA_PACE_ORDER.map((p) => V16.SURYA_PACES[p].dosha)).toEqual([...DOSHAS]);
    const seconds = V16.SURYA_PACE_ORDER.map((p) => V16.SURYA_PACES[p].seconds);
    expect([...seconds].sort((a, b) => b - a)).toEqual(seconds);
  });

  it('three sequences of fifteen minutes that settle first, rest last and do both sides in turn', () => {
    for (const d of DOSHAS) {
      const { steps } = V16.SEQUENCES[d];
      expect(steps.reduce((n, s) => n + s.seconds, 0), d).toBe(900);
      expect(steps.at(-1)!.pose, d).toBe('savasana');
      steps.forEach((s, i) => {
        if (s.pose === 'sun') expect(s.seconds, `${d} sun`).toBe((s.rounds ?? 0) * 12 * (s.pace ?? 0));
        if (s.side === 'right') expect(steps[i + 1], `${d} ${s.pose}`).toMatchObject({ pose: s.pose, side: 'left' });
        if (s.side === 'left') expect(steps[i - 1], `${d} ${s.pose}`).toMatchObject({ pose: s.pose, side: 'right' });
        expect(s.pose in V16.POSE_NAMES || s.pose in V16.FLOW_NAMES, s.pose).toBe(true);
      });
    }
    // Brisk for Kapha: the shortest breath and the shortest rest.
    expect(V16.SEQUENCES.kapha.breath).toBeLessThan(V16.SEQUENCES.pitta.breath);
    expect(V16.SEQUENCES.pitta.breath).toBeLessThan(V16.SEQUENCES.vata.breath);
    expect(V16.SEQUENCES.kapha.steps.at(-1)!.seconds).toBeLessThan(V16.SEQUENCES.vata.steps.at(-1)!.seconds);
  });

  it('breathing practices: gentle counts with no holds, each suggestion suits its dosha, and only the forceful one is gated', () => {
    expect([...V16.BREATH_ORDER].sort()).toEqual(Object.keys(V16.BREATHS).sort());
    for (const id of V16.BREATH_ORDER) {
      const p = V16.BREATHS[id].pattern;
      if (p.kind === 'paced') {
        expect(p.hold, id).toBe(0);
        expect(p.out, id).toBeGreaterThanOrEqual(p.in);
      }
      expect(!!V16.BREATHS[id].gated, id).toBe(p.kind === 'strokes');
    }
    for (const d of DOSHAS) {
      expect(V16.BREATH_BY_DOSHA[d], d).toContain('nadi');
      for (const id of V16.BREATH_BY_DOSHA[d]) expect(V16.BREATHS[id].suits, `${d} ${id}`).toContain(d);
    }
    expect(V16.BREATHS.kapalabhati.care).toBeTruthy();
  });

  it('meditation styles: every dosha has a good fit, and a style marked take care says why', () => {
    expect([...V16.STYLE_ORDER].sort()).toEqual(Object.keys(V16.MEDITATION_STYLES).sort());
    for (const d of DOSHAS) expect(V16.STYLE_ORDER.some((id) => V16.MEDITATION_STYLES[id].fit[d] === 'good'), d).toBe(true);
    for (const id of V16.STYLE_ORDER) expect(V16.MEDITATION_STYLES[id].prompts.length, id).toBeGreaterThanOrEqual(3);
    expect(V16.MEDITATION_STYLES.trataka.care).toBeTruthy();
    expect(V16.TIMER_BELLS[0]).toBe(0);
  });
});
