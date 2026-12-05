/** Interactives that are built. Lessons may only reference these (checked in content.test.ts). */
export const BUILT_INTERACTIVES = ['kitchen-ayurveda', 'history-timeline', 'health-mandala', 'pillars-tripod', 'quick-dosha-quiz'] as const;
export type BuiltInteractive = (typeof BUILT_INTERACTIVES)[number];
