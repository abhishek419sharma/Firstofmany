/**
 * Every built interactive, loaded on demand. Lessons reference interactives by id, and may pass props
 * (validated in content.test.ts), such as which dosha a Signs Sort is about.
 */
import { lazy, Suspense, type ComponentType } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha, InteractiveRef, LText } from '@/content/schema';
import { withHindi } from '@/i18n/hindi';
import { KITCHEN_TITLE, MANDALA_TITLE, PILLARS_TITLE, TIMELINE_TITLE } from '@/content/visuals/m01';
import { CHAI_TITLE, COMBINER_TITLE, GUNA_SLIDERS_TITLE, REBALANCE_TITLE } from '@/content/visuals/m02';
import { BODY_MAP_TITLE, SIGNS_TITLE, SIMULATOR_TITLE } from '@/content/visuals/m03';
import { ASSESSMENT_TITLE, NATURE_TITLE, PROFILE_TITLE, SEVEN_TYPES_TITLE } from '@/content/visuals/m04';
import { AGNI_SIM_TITLE, AMA_DAY_TITLE, FIRES_TITLE, TOOLKIT_TITLE } from '@/content/visuals/m05';
import { CASCADE_TITLE, FLOW_TITLE, OJAS_TITLE, URGES_TITLE } from '@/content/visuals/m06';
import { PULSE_TITLE, RADAR_TITLE, SCRUBBER_TITLE, TONGUE_TITLE, WALK_TITLE } from '@/content/visuals/m07';
import { BALANCER_TITLE, JOURNEY_TITLE, SORT_TITLE, THALI_TITLE, WHEEL_TITLE } from '@/content/visuals/m08';
import { EXPLORER_TITLE, MENUS_TITLE, MY_PLATE_TITLE, RESOLVER_TITLE, type ExplorerView } from '@/content/visuals/m09';
import { CHECKER_TITLE, CLOCK_EXPLORER_TITLE, FACTORS_TITLE, FASTING_TITLE, MINDFUL_TITLE, PLANNER_TITLE } from '@/content/visuals/m10';
import { ABHYANGA_TITLE, DAY_TITLE, ROUTINE_TITLE, WIND_DOWN_TITLE } from '@/content/visuals/m11';
import { JUNCTION_TITLE, LIFE_TITLE, SEASON_MENUS_TITLE, SEASON_WHEEL_TITLE, TIDES_TITLE } from '@/content/visuals/m12';
import { BOWLS_TITLE, GUNA_DIAL_TITLE, MIRROR_TITLE, SATTVA_PLANNER_TITLE } from '@/content/visuals/m13';
import { MARMA_TITLE, NADI_TITLE, SELF_MARMA_TITLE, VAYU_TITLE } from '@/content/visuals/m14';
import { EXPLORER_TITLE as CHAKRA_EXPLORER_TITLE, MATRIX_TITLE, MEDITATION_TITLE, RISING_TITLE } from '@/content/visuals/m15';
import { PACER_TITLE, PLAYER_TITLE, SURYA_TITLE, THREE_WAYS_TITLE, TIMER_TITLE } from '@/content/visuals/m16';
import { BUILDER_TITLE, CARDS_TITLE, LABEL_TITLE, RACK_TITLE, type CardSet } from '@/content/visuals/m17';
import { FLOW_TITLE as PK_FLOW_TITLE, KITCHARI_TITLE, WHEEL_TITLE as RASAYANA_WHEEL_TITLE, WHICH_TITLE } from '@/content/visuals/m18';
import { CERT_TITLE, EXAM_TITLE, HABIT_TITLE, MAP_TITLE, PLAN_TITLE } from '@/content/visuals/m19';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import type { BuiltInteractive } from './ids';

type Props = Record<string, unknown>;
// Each entry's component takes the props its lessons pass (checked against INTERACTIVE_PROPS in content.test.ts).
type Entry = { C: ComponentType<any>; title: LText | 'quick-quiz' | ((props: Props) => LText) };

const REGISTRY: Record<BuiltInteractive, Entry> = {
  'kitchen-ayurveda': { C: lazy(() => withHindi('m1', import('./m01/KitchenAyurveda'))), title: KITCHEN_TITLE },
  'history-timeline': { C: lazy(() => withHindi('m1', import('./m01/HistoryTimeline'))), title: TIMELINE_TITLE },
  'health-mandala': { C: lazy(() => withHindi('m1', import('./m01/HealthMandala'))), title: MANDALA_TITLE },
  'pillars-tripod': { C: lazy(() => withHindi('m1', import('./m01/PillarsTripod'))), title: PILLARS_TITLE },
  'quick-dosha-quiz': { C: lazy(() => withHindi('m1', import('./m01/QuickDoshaQuiz'))), title: 'quick-quiz' },
  'chai-elements': { C: lazy(() => withHindi('m2', import('./m02/ChaiElements'))), title: CHAI_TITLE },
  'guna-sliders': { C: lazy(() => withHindi('m2', import('./m02/GunaSliders'))), title: GUNA_SLIDERS_TITLE },
  'rebalance-it': { C: lazy(() => withHindi('m2', import('./m02/RebalanceIt'))), title: REBALANCE_TITLE },
  'element-combiner': { C: lazy(() => withHindi('m2', import('./m02/ElementCombiner'))), title: COMBINER_TITLE },
  'signs-sort': { C: lazy(() => withHindi('m3', import('./m03/SignsSort'))), title: (p) => SIGNS_TITLE[(p.dosha as Dosha) ?? 'vata'] },
  'body-map': { C: lazy(() => withHindi('m3', import('./m03/BodyMap'))), title: BODY_MAP_TITLE },
  'dosha-simulator': { C: lazy(() => withHindi('m3', import('./m03/DoshaSimulator'))), title: SIMULATOR_TITLE },
  'seven-types-triangle': { C: lazy(() => withHindi('m4', import('./m04/SevenTypesTriangle'))), title: SEVEN_TYPES_TITLE },
  'nature-to-now': { C: lazy(() => withHindi('m4', import('./m04/NatureToNow'))), title: NATURE_TITLE },
  assessment: { C: lazy(() => withHindi('m4', import('./m04/Assessment'))), title: ASSESSMENT_TITLE },
  'dosha-profile': { C: lazy(() => withHindi('m4', import('./m04/DoshaProfile'))), title: PROFILE_TITLE },
  'thirteen-fires': { C: lazy(() => withHindi('m5', import('./m05/ThirteenFires'))), title: FIRES_TITLE },
  'agni-simulator': { C: lazy(() => withHindi('m5', import('./m05/AgniSimulator'))), title: AGNI_SIM_TITLE },
  'ama-day': { C: lazy(() => withHindi('m5', import('./m05/AmaDay'))), title: AMA_DAY_TITLE },
  'agni-toolkit': { C: lazy(() => withHindi('m5', import('./m05/AgniToolkit'))), title: TOOLKIT_TITLE },
  'nourishment-cascade': { C: lazy(() => withHindi('m6', import('./m06/NourishmentCascade'))), title: CASCADE_TITLE },
  'natural-urges': { C: lazy(() => withHindi('m6', import('./m06/NaturalUrges'))), title: URGES_TITLE },
  'channel-flow': { C: lazy(() => withHindi('m6', import('./m06/ChannelFlow'))), title: FLOW_TITLE },
  'ojas-meter': { C: lazy(() => withHindi('m6', import('./m06/OjasMeter'))), title: OJAS_TITLE },
  'six-stage-scrubber': { C: lazy(() => withHindi('m7', import('./m07/SixStageScrubber'))), title: SCRUBBER_TITLE },
  'early-signals-radar': { C: lazy(() => withHindi('m7', import('./m07/EarlySignalsRadar'))), title: RADAR_TITLE },
  'consultation-walkthrough': { C: lazy(() => withHindi('m7', import('./m07/ConsultationWalkthrough'))), title: WALK_TITLE },
  'pulse-demo': { C: lazy(() => withHindi('m7', import('./m07/PulseDemo'))), title: PULSE_TITLE },
  'tongue-map': { C: lazy(() => withHindi('m7', import('./m07/TongueMap'))), title: TONGUE_TITLE },
  'taste-wheel': { C: lazy(() => withHindi('m8', import('./m08/TasteWheel'))), title: WHEEL_TITLE },
  'taste-balancer': { C: lazy(() => withHindi('m8', import('./m08/TasteBalancer'))), title: BALANCER_TITLE },
  'thermometer-sort': { C: lazy(() => withHindi('m8', import('./m08/ThermometerSort'))), title: SORT_TITLE },
  'food-journey': { C: lazy(() => withHindi('m8', import('./m08/FoodJourney'))), title: JOURNEY_TITLE },
  'thali-builder': { C: lazy(() => withHindi('m8', import('./m08/ThaliBuilder'))), title: THALI_TITLE },
  'food-explorer': { C: lazy(() => withHindi('m9', import('./m09/FoodExplorer'))), title: (p) => EXPLORER_TITLE[(p.view as ExplorerView) ?? 'mine'] },
  'sample-menus': { C: lazy(() => withHindi('m9', import('./m09/SampleMenus'))), title: (p) => MENUS_TITLE[(p.dosha as Dosha) ?? 'vata'] },
  'dual-type-resolver': { C: lazy(() => withHindi('m9', import('./m09/DualTypeResolver'))), title: RESOLVER_TITLE },
  'my-plate': { C: lazy(() => withHindi('m9', import('./m09/MyPlate'))), title: MY_PLATE_TITLE },
  'dosha-clock': { C: lazy(() => withHindi('m10', import('./m10/DoshaClockExplorer'))), title: CLOCK_EXPLORER_TITLE },
  'meal-timing-planner': { C: lazy(() => withHindi('m10', import('./m10/MealTimingPlanner'))), title: PLANNER_TITLE },
  'eight-factors-wheel': { C: lazy(() => withHindi('m10', import('./m10/EightFactorsWheel'))), title: FACTORS_TITLE },
  'combination-checker': { C: lazy(() => withHindi('m10', import('./m10/CombinationChecker'))), title: CHECKER_TITLE },
  'mindful-bite': { C: lazy(() => withHindi('m10', import('./m10/MindfulBite'))), title: MINDFUL_TITLE },
  'fasting-guide': { C: lazy(() => withHindi('m10', import('./m10/FastingGuide'))), title: FASTING_TITLE },
  'day-vs-clock': { C: lazy(() => withHindi('m11', import('./m11/DayVsClock'))), title: DAY_TITLE },
  'abhyanga-guide': { C: lazy(() => withHindi('m11', import('./m11/AbhyangaGuide'))), title: ABHYANGA_TITLE },
  'wind-down-planner': { C: lazy(() => withHindi('m11', import('./m11/WindDownPlanner'))), title: WIND_DOWN_TITLE },
  'routine-builder': { C: lazy(() => withHindi('m11', import('./m11/RoutineBuilder'))), title: ROUTINE_TITLE },
  'season-wheel': { C: lazy(() => withHindi('m12', import('./m12/SeasonWheel'))), title: SEASON_WHEEL_TITLE },
  'dosha-tides': { C: lazy(() => withHindi('m12', import('./m12/DoshaTides'))), title: TIDES_TITLE },
  'seasonal-menus': { C: lazy(() => withHindi('m12', import('./m12/SeasonalMenus'))), title: SEASON_MENUS_TITLE },
  'junction-planner': { C: lazy(() => withHindi('m12', import('./m12/JunctionPlanner'))), title: JUNCTION_TITLE },
  'life-stage-slider': { C: lazy(() => withHindi('m12', import('./m12/LifeStageSlider'))), title: LIFE_TITLE },
  'guna-dial': { C: lazy(() => withHindi('m13', import('./m13/GunaDial'))), title: GUNA_DIAL_TITLE },
  'guna-mirror': { C: lazy(() => withHindi('m13', import('./m13/GunaMirror'))), title: MIRROR_TITLE },
  'three-bowls': { C: lazy(() => withHindi('m13', import('./m13/ThreeBowls'))), title: BOWLS_TITLE },
  'sattva-planner': { C: lazy(() => withHindi('m13', import('./m13/SattvaPlanner'))), title: SATTVA_PLANNER_TITLE },
  'vayu-directions': { C: lazy(() => withHindi('m14', import('./m14/VayuDirections'))), title: VAYU_TITLE },
  'nadi-animation': { C: lazy(() => withHindi('m14', import('./m14/NadiAnimation'))), title: NADI_TITLE },
  'marma-layer': { C: lazy(() => withHindi('m14', import('./m14/MarmaLayer'))), title: MARMA_TITLE },
  'self-marma': { C: lazy(() => withHindi('m14', import('./m14/SelfMarma'))), title: SELF_MARMA_TITLE },
  'chakra-explorer': { C: lazy(() => withHindi('m15', import('./m15/ChakraExplorer'))), title: CHAKRA_EXPLORER_TITLE },
  'energy-rising': { C: lazy(() => withHindi('m15', import('./m15/EnergyRising'))), title: RISING_TITLE },
  'correspondences-matrix': { C: lazy(() => withHindi('m15', import('./m15/CorrespondencesMatrix'))), title: MATRIX_TITLE },
  'chakra-meditation': { C: lazy(() => withHindi('m15', import('./m15/ChakraMeditation'))), title: MEDITATION_TITLE },
  'pose-three-ways': { C: lazy(() => withHindi('m16', import('./m16/PoseThreeWays'))), title: THREE_WAYS_TITLE },
  'surya-namaskar': { C: lazy(() => withHindi('m16', import('./m16/SuryaNamaskar'))), title: SURYA_TITLE },
  'pose-player': { C: lazy(() => withHindi('m16', import('./m16/PosePlayer'))), title: PLAYER_TITLE },
  'breath-pacer': { C: lazy(() => withHindi('m16', import('./m16/BreathPacer'))), title: PACER_TITLE },
  'meditation-timer': { C: lazy(() => withHindi('m16', import('./m16/MeditationTimer'))), title: TIMER_TITLE },
  'read-the-label': { C: lazy(() => withHindi('m17', import('./m17/ReadTheLabel'))), title: LABEL_TITLE },
  'spice-rack': { C: lazy(() => withHindi('m17', import('./m17/SpiceRack'))), title: RACK_TITLE },
  'herb-cards': { C: lazy(() => withHindi('m17', import('./m17/HerbCards'))), title: (p) => CARDS_TITLE[(p.set as CardSet | undefined) ?? 'all'] },
  'formula-builder': { C: lazy(() => withHindi('m17', import('./m17/FormulaBuilder'))), title: BUILDER_TITLE },
  'which-path': { C: lazy(() => withHindi('m18', import('./m18/WhichPath'))), title: WHICH_TITLE },
  'panchakarma-flow': { C: lazy(() => withHindi('m18', import('./m18/PanchakarmaFlow'))), title: PK_FLOW_TITLE },
  'kitchari-builder': { C: lazy(() => withHindi('m18', import('./m18/KitchariBuilder'))), title: KITCHARI_TITLE },
  'rasayana-wheel': { C: lazy(() => withHindi('m18', import('./m18/RasayanaWheel'))), title: RASAYANA_WHEEL_TITLE },
  'concept-map': { C: lazy(() => withHindi('m19', import('./m19/ConceptMap'))), title: MAP_TITLE },
  'plan-generator': { C: lazy(() => withHindi('m19', import('./m19/PlanGenerator'))), title: PLAN_TITLE },
  'habit-tracker': { C: lazy(() => withHindi('m19', import('./m19/HabitTracker'))), title: HABIT_TITLE },
  'final-exam': { C: lazy(() => withHindi('m19', import('./m19/FinalExam'))), title: EXAM_TITLE },
  certificate: { C: lazy(() => withHindi('m19', import('./m19/Certificate'))), title: CERT_TITLE },
};

export const isBuiltInteractive = (id: string): id is BuiltInteractive => id in REGISTRY;

/** The interactive's own title, used as the heading of its folio. */
export function useInteractiveTitle() {
  const { t } = useTranslation();
  const l = useL();
  return (ref: Pick<InteractiveRef, 'id' | 'props'>) => {
    const e = REGISTRY[ref.id as BuiltInteractive];
    if (!e) return t('lesson.names.interactive');
    if (e.title === 'quick-quiz') return t('quickQuiz.title');
    return l(typeof e.title === 'function' ? e.title(ref.props ?? {}) : e.title);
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
          <e.C {...(iref.props ?? {})} />
        </Suspense>
      ) : (
        <p className="muted">{t('app.inPreparation')}</p>
      )}
    </section>
  );
}
