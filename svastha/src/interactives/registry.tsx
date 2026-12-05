/** Every built interactive, loaded on demand. Lessons reference interactives by id. */
import { lazy, Suspense, type ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import type { InteractiveRef, LText } from '@/content/schema';
import { KITCHEN_TITLE, MANDALA_TITLE, PILLARS_TITLE, TIMELINE_TITLE } from '@/content/visuals/m01';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import type { BuiltInteractive } from './ids';

type Entry = { C: ComponentType; title: LText | 'quick-quiz' };

const REGISTRY: Record<BuiltInteractive, Entry> = {
  'kitchen-ayurveda': { C: lazy(() => import('./m01/KitchenAyurveda')), title: KITCHEN_TITLE },
  'history-timeline': { C: lazy(() => import('./m01/HistoryTimeline')), title: TIMELINE_TITLE },
  'health-mandala': { C: lazy(() => import('./m01/HealthMandala')), title: MANDALA_TITLE },
  'pillars-tripod': { C: lazy(() => import('./m01/PillarsTripod')), title: PILLARS_TITLE },
  'quick-dosha-quiz': { C: lazy(() => import('./m01/QuickDoshaQuiz')), title: 'quick-quiz' },
};

export const isBuiltInteractive = (id: string): id is BuiltInteractive => id in REGISTRY;

/** The interactive's own title, used as the heading of its folio. */
export function useInteractiveTitle() {
  const { t } = useTranslation();
  const l = useL();
  return (id: string) => {
    const e = REGISTRY[id as BuiltInteractive];
    if (!e) return t('lesson.names.interactive');
    return e.title === 'quick-quiz' ? t('quickQuiz.title') : l(e.title);
  };
}

export function InteractiveView({ iref }: { iref: InteractiveRef }) {
  const { t } = useTranslation();
  const l = useL();
  const e = REGISTRY[iref.id as BuiltInteractive];
  return (
    <section className="interactive">
      <p className="interactive-prompt">
        <Icon name="tune" style={{ ['--wash' as string]: 'var(--indigo-tint)' }} />
        <span>{l(iref.prompt)}</span>
      </p>
      {e ? (
        <Suspense fallback={<p className="muted" role="status">{t('app.loading')}</p>}>
          <e.C />
        </Suspense>
      ) : (
        <p className="muted">{t('app.inPreparation')}</p>
      )}
    </section>
  );
}
