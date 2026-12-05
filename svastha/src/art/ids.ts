/** Hook illustrations that exist (checked in content.test.ts). */
export const HOOK_ART = ['turmeric-milk', 'tea-label', 'report-card', 'stool'] as const;
export type HookArt = (typeof HOOK_ART)[number];
