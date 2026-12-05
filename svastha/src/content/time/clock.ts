/**
 * Notes for the dosha clock on the Today screen. The clock itself is described in docs/04-architecture.md § 7.6:
 * the simple 4-hour clock is a modern simplification; the classical clock divides day and night into thirds,
 * with Kapha, Pitta and Vata predominating in the beginning, middle and end of each
 * (Ashtanga Hridayam, Sutrasthana ch. 1).
 */
import type { Dosha, LText, SourceTag } from '../schema';

export type PeriodNote = { quality: LText; day: LText; night: LText; tags: SourceTag[] };

export const CLOCK_NOTES: Record<Dosha, PeriodNote> = {
  kapha: {
    quality: { en: 'Heavy, steady, cool' },
    day: { en: 'Morning heaviness is common now. Get up and moving early, and keep breakfast light.' },
    night: { en: 'The evening slows down. A natural time to eat a light dinner, wind down and prepare for sleep.' },
    tags: ['classical', 'modern'],
  },
  pitta: {
    quality: { en: 'Hot, sharp, focused' },
    day: { en: 'Digestion and focus are at their strongest. Ayurveda makes midday the time for the main meal.' },
    night: { en: 'The body digests and repairs. Being asleep before this period begins is easier than falling asleep during it.' },
    tags: ['classical', 'modern'],
  },
  vata: {
    quality: { en: 'Light, quick, changeable' },
    day: { en: 'Energy can scatter in the afternoon. A short break, a warm drink and a few slow breaths help.' },
    night: { en: 'The hours before dawn. Ayurveda recommends waking in this light, clear part of the night, before sunrise.' },
    tags: ['classical', 'modern'],
  },
};
