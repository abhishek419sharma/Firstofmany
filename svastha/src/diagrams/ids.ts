/** Every diagram that exists. Lessons may only reference these (checked in content.test.ts). */
export const DIAGRAM_IDS = [
  'four-strands', 'eight-branches', 'health-verse-map', 'pillars-tripod', 'source-tags',
  'element-yantras', 'guna-beams', 'like-and-opposite', 'elements-to-doshas',
  'vata-seats', 'pitta-seats', 'kapha-seats', 'subdosha-rings', 'cause-quality-dosha',
  'triangle-reading', 'nature-and-now', 'score-weights', 'your-triangle',
  'agni-cascade', 'four-flames', 'ama-forms', 'spice-agni',
  'tissue-cascade', 'waste-chart', 'channel-map', 'ojas-honey',
  'six-stage-timeline', 'dosha-weather', 'eight-exams', 'pulse-wrist', 'tongue-zones',
  'taste-wheel-elements', 'taste-dosha-matrix', 'virya-thermometer', 'digestion-timeline', 'thali-anatomy',
  'vata-plate', 'pitta-plate', 'kapha-plate', 'dual-venn', 'my-plate-svg',
  'clock-overlay', 'three-part-stomach', 'eight-factor-wheel', 'combination-chart', 'place-setting',
  'ideal-day-ring', 'morning-strip', 'evening-lamps', 'routine-timeline',
  'year-wheel', 'dosha-tide-curves', 'season-grid', 'junction-band', 'life-stage-arc',
  'guna-triangle', 'dosha-guna-grid', 'three-bowls', 'sattva-ladder',
  'five-vayus', 'nadi-spiral', 'marma-counts', 'self-marma-maps',
  'chakra-spine', 'chakra-timeline', 'lower-yantras', 'upper-yantras', 'chakra-correspondences', 'attention-path',
  'dosha-practice-dial', 'surya-cycle', 'sequence-strips', 'breath-ratios', 'meditation-styles',
  'plant-to-effect', 'spice-energetics', 'herb-drawings', 'triphala-fruits', 'formula-ratios',
  'two-paths', 'panchakarma-phases', 'kitchari-bowl', 'rasayana-spokes',
  'course-tree', 'first-things-first', 'plan-parts', 'quarter-ladder', 'certificate-parts',
] as const;
export type DiagramId = (typeof DIAGRAM_IDS)[number];
