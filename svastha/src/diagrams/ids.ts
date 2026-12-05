/** Every diagram that exists. Lessons may only reference these (checked in content.test.ts). */
export const DIAGRAM_IDS = ['four-strands', 'eight-branches', 'health-verse-map', 'pillars-tripod', 'source-tags'] as const;
export type DiagramId = (typeof DIAGRAM_IDS)[number];
