/**
 * A lesson as a sequence of folios, each with its own URL slug (docs/04-architecture.md § 3):
 * title (no slug) · hook · concept, concept-2… (split at folio-break) · interactive, interactive-2… ·
 * for-you · try-today · evidence (if any) · takeaways · quiz-1…quiz-5 · complete.
 */
import type { Block, InteractiveRef, Lesson } from '@/content/schema';

export type FolioKind = 'title' | 'hook' | 'concept' | 'interactive' | 'for-you' | 'try-today' | 'evidence' | 'takeaways' | 'quiz' | 'complete';
export type Folio = {
  index: number;
  slug: string;
  kind: FolioKind;
  /** concept: its blocks; the last concept folio also shows the lesson's safety notes. */
  blocks?: Block[];
  lastConcept?: boolean;
  interactive?: InteractiveRef;
  /** quiz: question index, 0-based. */
  q?: number;
};

const cache = new WeakMap<Lesson, Folio[]>();

export function folioPlan(lesson: Lesson): Folio[] {
  const hit = cache.get(lesson);
  if (hit) return hit;
  const out: Omit<Folio, 'index'>[] = [{ slug: '', kind: 'title' }, { slug: 'hook', kind: 'hook' }];
  const parts: Block[][] = [[]];
  for (const b of lesson.core) {
    if (b.type === 'folio-break') parts.push([]);
    else parts[parts.length - 1]!.push(b);
  }
  const concept = parts.filter((p) => p.length > 0);
  concept.forEach((blocks, i) => out.push({ slug: i === 0 ? 'concept' : `concept-${i + 1}`, kind: 'concept', blocks, lastConcept: i === concept.length - 1 }));
  lesson.interactives.forEach((ref, i) => out.push({ slug: i === 0 ? 'interactive' : `interactive-${i + 1}`, kind: 'interactive', interactive: ref }));
  out.push({ slug: 'for-you', kind: 'for-you' }, { slug: 'try-today', kind: 'try-today' });
  if (lesson.evidence) out.push({ slug: 'evidence', kind: 'evidence' });
  out.push({ slug: 'takeaways', kind: 'takeaways' });
  lesson.quiz.forEach((_, i) => out.push({ slug: `quiz-${i + 1}`, kind: 'quiz', q: i }));
  out.push({ slug: 'complete', kind: 'complete' });
  const plan = out.map((f, index) => ({ ...f, index }));
  cache.set(lesson, plan);
  return plan;
}

export const firstQuizIndex = (plan: Folio[]) => plan.findIndex((f) => f.kind === 'quiz');
