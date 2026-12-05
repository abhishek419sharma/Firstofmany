/** Every diagram, loaded on demand (one chunk per module). Lessons reference diagrams by id. */
import { lazy, Suspense, type ComponentType } from 'react';
import type { DiagramId } from './ids';

export type DiagramProps = { alt: string };

const m01 = () => import('./m01');

const REGISTRY: Record<DiagramId, ComponentType<DiagramProps>> = {
  'four-strands': lazy(() => m01().then((m) => ({ default: m.FourStrands }))),
  'eight-branches': lazy(() => m01().then((m) => ({ default: m.EightBranches }))),
  'health-verse-map': lazy(() => m01().then((m) => ({ default: m.HealthVerseMap }))),
  'pillars-tripod': lazy(() => m01().then((m) => ({ default: m.PillarsTripodDiagram }))),
  'source-tags': lazy(() => m01().then((m) => ({ default: m.SourceTagsDiagram }))),
};

export function DiagramView({ id, alt }: { id: string; alt: string }) {
  const C = REGISTRY[id as DiagramId];
  if (!C) return <p className="muted">{alt}</p>;
  return (
    <Suspense fallback={<div className="diagram-placeholder" role="img" aria-label={alt} />}>
      <C alt={alt} />
    </Suspense>
  );
}
