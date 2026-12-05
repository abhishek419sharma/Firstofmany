/**
 * Flashcards are derived from content, never typed by authors (docs/04-architecture.md § 5): one card per
 * Sanskrit term a lesson introduces, and one per key takeaway. They join the deck when the lesson is completed.
 */
import type { LText, ModuleContent } from './schema';
import { markupRanges } from '@/engine/richtext';

export type Flashcard =
  | { id: string; kind: 'term'; lesson: string; termId: string }
  | { id: string; kind: 'takeaway'; lesson: string; text: LText };

export function lessonCards(lesson: { id: string; introduces: string[]; takeaways: LText[] }): Flashcard[] {
  return [
    ...lesson.introduces.map((termId): Flashcard => ({ id: `term:${termId}`, kind: 'term', lesson: lesson.id, termId })),
    ...lesson.takeaways.map((text, i): Flashcard => ({ id: `tk:${lesson.id}:${i}`, kind: 'takeaway', lesson: lesson.id, text })),
  ];
}

/** Every card from completed lessons, in course order. */
export function cardPool(modules: ModuleContent[], isCompleted: (lessonId: string) => boolean): Flashcard[] {
  return modules.flatMap((m) => m.lessons.filter((l) => isCompleted(l.id)).flatMap(lessonCards));
}

/**
 * A takeaway becomes a recall card: the front shows its opening and the back the whole sentence.
 * It splits after the first colon or semicolon when there is one, otherwise after about 40 % of the words,
 * and never inside rich-text markup, so both sides render cleanly.
 */
export function splitTakeaway(s: string): { front: string; back: string } {
  const ranges = markupRanges(s);
  const inside = (i: number) => ranges.some(([a, b]) => i > a && i < b);
  // The first colon or semicolon after the opening twelve characters, outside markup, with more words after it.
  for (const m of s.matchAll(/[:;](?=\s+\S)/g)) {
    if (m.index < 12 || inside(m.index)) continue;
    if (m.index + 1 <= s.length * 0.7) return { front: `${s.slice(0, m.index + 1)} …`, back: s };
    break;
  }
  const breaks = [...s.matchAll(/\s+/g)].map((m) => m.index).filter((i) => !inside(i));
  const words = breaks.length + 1;
  const n = Math.min(Math.max(3, Math.floor(words * 0.4)), Math.max(1, words - 2));
  const cut = breaks[n - 1] ?? s.length;
  return { front: `${s.slice(0, cut).replace(/[,;:.]$/, '')} …`, back: s };
}
