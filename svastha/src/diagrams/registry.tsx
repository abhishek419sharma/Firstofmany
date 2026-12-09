/** Every diagram, loaded on demand (one chunk per module). Lessons reference diagrams by id. */
import { lazy, Suspense, type ComponentType } from 'react';
import { withHindi } from '@/i18n/hindi';
import type { DiagramId } from './ids';

export type DiagramProps = { alt: string };

const m01 = () => withHindi('m1', import('./m01'));
const m02 = () => withHindi('m2', import('./m02'));
const m03 = () => withHindi('m3', import('./m03'));
const m04 = () => withHindi('m4', import('./m04'));
const m05 = () => withHindi('m5', import('./m05'));
const m06 = () => withHindi('m6', import('./m06'));
const m07 = () => withHindi('m7', import('./m07'));
const m08 = () => withHindi('m8', import('./m08'));
const m09 = () => withHindi('m9', import('./m09'));
const m10 = () => withHindi('m10', import('./m10'));
const m11 = () => withHindi('m11', import('./m11'));
const m12 = () => withHindi('m12', import('./m12'));
const m13 = () => withHindi('m13', import('./m13'));
const m14 = () => withHindi('m14', import('./m14'));
const m15 = () => withHindi('m15', import('./m15'));
const m16 = () => withHindi('m16', import('./m16'));
const m17 = () => withHindi('m17', import('./m17'));
const m18 = () => withHindi('m18', import('./m18'));
const m19 = () => withHindi('m19', import('./m19'));

const REGISTRY: Record<DiagramId, ComponentType<DiagramProps>> = {
  'four-strands': lazy(() => m01().then((m) => ({ default: m.FourStrands }))),
  'eight-branches': lazy(() => m01().then((m) => ({ default: m.EightBranches }))),
  'health-verse-map': lazy(() => m01().then((m) => ({ default: m.HealthVerseMap }))),
  'pillars-tripod': lazy(() => m01().then((m) => ({ default: m.PillarsTripodDiagram }))),
  'source-tags': lazy(() => m01().then((m) => ({ default: m.SourceTagsDiagram }))),
  'element-yantras': lazy(() => m02().then((m) => ({ default: m.ElementYantras }))),
  'guna-beams': lazy(() => m02().then((m) => ({ default: m.GunaBeams }))),
  'like-and-opposite': lazy(() => m02().then((m) => ({ default: m.LikeAndOpposite }))),
  'elements-to-doshas': lazy(() => m02().then((m) => ({ default: m.ElementsToDoshas }))),
  'vata-seats': lazy(() => m03().then((m) => ({ default: m.VataSeats }))),
  'pitta-seats': lazy(() => m03().then((m) => ({ default: m.PittaSeats }))),
  'kapha-seats': lazy(() => m03().then((m) => ({ default: m.KaphaSeats }))),
  'subdosha-rings': lazy(() => m03().then((m) => ({ default: m.SubdoshaRings }))),
  'cause-quality-dosha': lazy(() => m03().then((m) => ({ default: m.CauseQualityDosha }))),
  'triangle-reading': lazy(() => m04().then((m) => ({ default: m.TriangleReading }))),
  'nature-and-now': lazy(() => m04().then((m) => ({ default: m.NatureAndNow }))),
  'score-weights': lazy(() => m04().then((m) => ({ default: m.ScoreWeights }))),
  'your-triangle': lazy(() => m04().then((m) => ({ default: m.YourTriangle }))),
  'agni-cascade': lazy(() => m05().then((m) => ({ default: m.AgniCascade }))),
  'four-flames': lazy(() => m05().then((m) => ({ default: m.FourFlames }))),
  'ama-forms': lazy(() => m05().then((m) => ({ default: m.AmaForms }))),
  'spice-agni': lazy(() => m05().then((m) => ({ default: m.SpiceAgni }))),
  'tissue-cascade': lazy(() => m06().then((m) => ({ default: m.TissueCascade }))),
  'waste-chart': lazy(() => m06().then((m) => ({ default: m.WasteChart }))),
  'channel-map': lazy(() => m06().then((m) => ({ default: m.ChannelMap }))),
  'ojas-honey': lazy(() => m06().then((m) => ({ default: m.OjasHoney }))),
  'six-stage-timeline': lazy(() => m07().then((m) => ({ default: m.SixStageTimeline }))),
  'dosha-weather': lazy(() => m07().then((m) => ({ default: m.DoshaWeather }))),
  'eight-exams': lazy(() => m07().then((m) => ({ default: m.EightExams }))),
  'pulse-wrist': lazy(() => m07().then((m) => ({ default: m.PulseWrist }))),
  'tongue-zones': lazy(() => m07().then((m) => ({ default: m.TongueZones }))),
  'taste-wheel-elements': lazy(() => m08().then((m) => ({ default: m.TasteWheelElements }))),
  'taste-dosha-matrix': lazy(() => m08().then((m) => ({ default: m.TasteDoshaMatrix }))),
  'virya-thermometer': lazy(() => m08().then((m) => ({ default: m.ViryaThermometer }))),
  'digestion-timeline': lazy(() => m08().then((m) => ({ default: m.DigestionTimeline }))),
  'thali-anatomy': lazy(() => m08().then((m) => ({ default: m.ThaliAnatomy }))),
  'vata-plate': lazy(() => m09().then((m) => ({ default: m.VataPlate }))),
  'pitta-plate': lazy(() => m09().then((m) => ({ default: m.PittaPlate }))),
  'kapha-plate': lazy(() => m09().then((m) => ({ default: m.KaphaPlate }))),
  'dual-venn': lazy(() => m09().then((m) => ({ default: m.DualVenn }))),
  'my-plate-svg': lazy(() => m09().then((m) => ({ default: m.MyPlateSvg }))),
  'clock-overlay': lazy(() => m10().then((m) => ({ default: m.ClockOverlay }))),
  'three-part-stomach': lazy(() => m10().then((m) => ({ default: m.ThreePartStomach }))),
  'eight-factor-wheel': lazy(() => m10().then((m) => ({ default: m.EightFactorWheel }))),
  'combination-chart': lazy(() => m10().then((m) => ({ default: m.CombinationChart }))),
  'place-setting': lazy(() => m10().then((m) => ({ default: m.PlaceSetting }))),
  'ideal-day-ring': lazy(() => m11().then((m) => ({ default: m.IdealDayRing }))),
  'morning-strip': lazy(() => m11().then((m) => ({ default: m.MorningStrip }))),
  'evening-lamps': lazy(() => m11().then((m) => ({ default: m.EveningLamps }))),
  'routine-timeline': lazy(() => m11().then((m) => ({ default: m.RoutineTimeline }))),
  'year-wheel': lazy(() => m12().then((m) => ({ default: m.YearWheel }))),
  'dosha-tide-curves': lazy(() => m12().then((m) => ({ default: m.DoshaTideCurves }))),
  'season-grid': lazy(() => m12().then((m) => ({ default: m.SeasonGrid }))),
  'junction-band': lazy(() => m12().then((m) => ({ default: m.JunctionBand }))),
  'life-stage-arc': lazy(() => m12().then((m) => ({ default: m.LifeStageArc }))),
  'guna-triangle': lazy(() => m13().then((m) => ({ default: m.GunaTriangle }))),
  'dosha-guna-grid': lazy(() => m13().then((m) => ({ default: m.DoshaGunaGrid }))),
  'three-bowls': lazy(() => m13().then((m) => ({ default: m.ThreeBowls }))),
  'sattva-ladder': lazy(() => m13().then((m) => ({ default: m.SattvaLadder }))),
  'five-vayus': lazy(() => m14().then((m) => ({ default: m.FiveVayus }))),
  'nadi-spiral': lazy(() => m14().then((m) => ({ default: m.NadiSpiral }))),
  'marma-counts': lazy(() => m14().then((m) => ({ default: m.MarmaCounts }))),
  'self-marma-maps': lazy(() => m14().then((m) => ({ default: m.SelfMarmaMaps }))),
  'chakra-spine': lazy(() => m15().then((m) => ({ default: m.ChakraSpine }))),
  'chakra-timeline': lazy(() => m15().then((m) => ({ default: m.ChakraTimeline }))),
  'lower-yantras': lazy(() => m15().then((m) => ({ default: m.LowerYantras }))),
  'upper-yantras': lazy(() => m15().then((m) => ({ default: m.UpperYantras }))),
  'chakra-correspondences': lazy(() => m15().then((m) => ({ default: m.ChakraCorrespondences }))),
  'attention-path': lazy(() => m15().then((m) => ({ default: m.AttentionPath }))),
  'dosha-practice-dial': lazy(() => m16().then((m) => ({ default: m.DoshaPracticeDial }))),
  'surya-cycle': lazy(() => m16().then((m) => ({ default: m.SuryaCycle }))),
  'sequence-strips': lazy(() => m16().then((m) => ({ default: m.SequenceStrips }))),
  'breath-ratios': lazy(() => m16().then((m) => ({ default: m.BreathRatios }))),
  'meditation-styles': lazy(() => m16().then((m) => ({ default: m.MeditationStyles }))),
  'plant-to-effect': lazy(() => m17().then((m) => ({ default: m.PlantToEffect }))),
  'spice-energetics': lazy(() => m17().then((m) => ({ default: m.SpiceEnergetics }))),
  'herb-drawings': lazy(() => m17().then((m) => ({ default: m.HerbPlate }))),
  'triphala-fruits': lazy(() => m17().then((m) => ({ default: m.TriphalaFruits }))),
  'formula-ratios': lazy(() => m17().then((m) => ({ default: m.FormulaRatios }))),
  'two-paths': lazy(() => m18().then((m) => ({ default: m.TwoPaths }))),
  'panchakarma-phases': lazy(() => m18().then((m) => ({ default: m.PanchakarmaPhases }))),
  'kitchari-bowl': lazy(() => m18().then((m) => ({ default: m.KitchariBowl }))),
  'rasayana-spokes': lazy(() => m18().then((m) => ({ default: m.RasayanaSpokes }))),
  'course-tree': lazy(() => m19().then((m) => ({ default: m.CourseTree }))),
  'first-things-first': lazy(() => m19().then((m) => ({ default: m.FirstThingsFirst }))),
  'plan-parts': lazy(() => m19().then((m) => ({ default: m.PlanParts }))),
  'quarter-ladder': lazy(() => m19().then((m) => ({ default: m.QuarterLadder }))),
  'certificate-parts': lazy(() => m19().then((m) => ({ default: m.CertificateParts }))),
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
