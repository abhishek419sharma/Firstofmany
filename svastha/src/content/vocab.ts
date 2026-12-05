/** Runtime vocabulary shared by content, engines and UI. Kept free of zod so it never pulls the validator into the app bundle. */
export const DOSHAS = ['vata', 'pitta', 'kapha'] as const;
export const SEASONS = ['shishira', 'vasanta', 'grishma', 'varsha', 'sharad', 'hemanta'] as const;
export const SOURCE_TAGS = ['classical', 'yoga-tantra', 'modern', 'research'] as const;
export const DIET_PREFS = ['vegetarian', 'vegan', 'jain', 'eggetarian', 'non-veg'] as const;
export const GOALS = ['understand', 'food', 'routine', 'mind', 'energy', 'seasons'] as const;
export type Goal = (typeof GOALS)[number];
