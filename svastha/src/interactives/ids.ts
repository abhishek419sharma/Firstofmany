/** Interactives that are built. Lessons may only reference these (checked in content.test.ts). */
export const BUILT_INTERACTIVES = [
  'kitchen-ayurveda', 'history-timeline', 'health-mandala', 'pillars-tripod', 'quick-dosha-quiz',
  'chai-elements', 'guna-sliders', 'rebalance-it', 'element-combiner', 'signs-sort', 'body-map', 'dosha-simulator',
  'seven-types-triangle', 'nature-to-now', 'assessment', 'dosha-profile',
  'thirteen-fires', 'agni-simulator', 'ama-day', 'agni-toolkit',
  'nourishment-cascade', 'natural-urges', 'channel-flow', 'ojas-meter',
  'six-stage-scrubber', 'early-signals-radar', 'consultation-walkthrough', 'pulse-demo', 'tongue-map',
  'taste-wheel', 'taste-balancer', 'thermometer-sort', 'food-journey', 'thali-builder',
  'food-explorer', 'sample-menus', 'dual-type-resolver', 'my-plate',
  'dosha-clock', 'meal-timing-planner', 'eight-factors-wheel', 'combination-checker', 'mindful-bite', 'fasting-guide',
  'day-vs-clock', 'abhyanga-guide', 'wind-down-planner', 'routine-builder',
  'season-wheel', 'dosha-tides', 'seasonal-menus', 'junction-planner', 'life-stage-slider',
  'guna-dial', 'guna-mirror', 'three-bowls', 'sattva-planner',
  'vayu-directions', 'nadi-animation', 'marma-layer', 'self-marma',
  'chakra-explorer', 'energy-rising', 'correspondences-matrix', 'chakra-meditation',
  'pose-three-ways', 'surya-namaskar', 'pose-player', 'breath-pacer', 'meditation-timer',
  'read-the-label', 'spice-rack', 'herb-cards', 'formula-builder',
  'which-path', 'panchakarma-flow', 'kitchari-builder', 'rasayana-wheel',
  'concept-map', 'plan-generator', 'habit-tracker', 'final-exam', 'certificate',
] as const;
export type BuiltInteractive = (typeof BUILT_INTERACTIVES)[number];

/**
 * The props a lesson may pass to each interactive: a list of allowed values per prop name, or nothing for an
 * interactive that takes none (checked in content.test.ts).
 */
export const INTERACTIVE_PROPS: Partial<Record<BuiltInteractive, Record<string, readonly string[]>>> = {
  'signs-sort': { dosha: ['vata', 'pitta', 'kapha'] },
  'food-explorer': { view: ['vata', 'pitta', 'kapha', 'mine'] },
  'sample-menus': { dosha: ['vata', 'pitta', 'kapha'] },
  'chakra-explorer': { range: ['all', 'lower', 'upper'] },
  'herb-cards': { set: ['calmers', 'cleansers', 'all'] },
};
