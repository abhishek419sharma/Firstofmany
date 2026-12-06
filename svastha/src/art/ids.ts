/** Hook illustrations that exist (checked in content.test.ts). */
export const HOOK_ART = [
  'turmeric-milk', 'tea-label', 'report-card', 'stool',
  'chai-pan', 'stone-and-cotton', 'windy-window', 'potter',
  'autumn-wind', 'deadline-desk', 'snooze', 'river-delta', 'plane-window',
  'three-siblings', 'river-flood', 'tailor-tape', 'sailboat',
  'chulha', 'thali-four', 'sticky-pot', 'ginger-salt',
] as const;
export type HookArt = (typeof HOOK_ART)[number];
