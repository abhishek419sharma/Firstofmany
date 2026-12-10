/**
 * Pieces shared by the assessment (4.3), the dosha profile (4.4), the Me page and the Module 4 cheat sheet:
 * a result's name and bars, the Vikriti note, and the triangle chart with its key.
 */
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { ASSESSMENT_TEXT, PROFILE_TEXT, TYPE_PORTRAITS } from '@/content/visuals/m04';
import { formatDate } from '@/engine/dates';
import type { Results } from '@/engine/focus';
import { typeName, type AssessmentResult } from '@/engine/scoring';
import { useL } from '@/app/hooks';
import { DoshaBars, doshaClass } from '@/ui/kit';
import { TriangleChart, TriangleKey, type Marker } from '@/ui/TriangleChart';
import { fill, vikritiExcess } from './profile';
import { localeTag, withStop } from '@/i18n/hindi';

export function useDoshaNames(): Record<Dosha, string> & { three: string } {
  const { t } = useTranslation();
  return { vata: t('dosha.vata'), pitta: t('dosha.pitta'), kapha: t('dosha.kapha'), three: t('type.three') };
}

export const takenOn = (r: AssessmentResult) => formatDate(r.takenAt.slice(0, 10), localeTag(), { day: 'numeric', month: 'long', year: 'numeric' });

/** A result's type, bars and portrait line. */
export function ResultSummary({ result, heading }: { result: AssessmentResult; heading: string }) {
  const l = useL();
  const names = useDoshaNames();
  const steady = result.set === 'vikriti' && result.steady;
  return (
    <div className={`quick-result ${steady ? '' : doshaClass(result.order[0])}`}>
      <p className="label">{heading}</p>
      {steady ? (
        <p className="quick-type-sm">{l(ASSESSMENT_TEXT.steady)}</p>
      ) : (
        <>
          <h3 className="quick-type">{typeName(result.type, result.order, names)}</h3>
          <DoshaBars percent={result.percent} />
          <p style={{ marginTop: 12 }}>{l(TYPE_PORTRAITS[result.type].tagline)}</p>
          {result.closeCall && <p className="muted">{l(ASSESSMENT_TEXT.closeCall)}</p>}
        </>
      )}
      <p className="muted small">{fill(l(PROFILE_TEXT.takenOn), { date: takenOn(result) })}</p>
    </div>
  );
}

/** What the Vikriti result means next to the Prakriti result. */
export function VikritiNote({ results }: { results: Results }) {
  const l = useL();
  const names = useDoshaNames();
  if (!results.vikriti || results.vikriti.steady) return null;
  if (!results.prakriti) return <p className="note-box">{l(ASSESSMENT_TEXT.needsPrakriti)}</p>;
  const ex = vikritiExcess(results);
  return <p className="note-box">{ex ? fill(l(ASSESSMENT_TEXT.vikritiAbove), { dosha: names[ex.dosha], n: ex.points }) : l(ASSESSMENT_TEXT.vikritiNear)}</p>;
}

/** The triangle with the Prakriti (or quick quiz) result as a dot and the Vikriti result as a ring. */
export function ResultTriangle({ results, title }: { results: Results; title: string }) {
  const l = useL();
  const names = useDoshaNames();
  const base = results.prakriti ?? results.quick;
  const now = results.vikriti && !results.vikriti.steady ? results.vikriti : undefined;
  const markers: Marker[] = [];
  if (base) markers.push({ percent: base.percent, kind: 'dot' });
  if (now) markers.push({ percent: now.percent, kind: 'ring' });
  const selected = base?.type ?? now?.type ?? null;
  const describe = (r: AssessmentResult) => `${names.vata} ${r.percent.vata}%, ${names.pitta} ${r.percent.pitta}%, ${names.kapha} ${r.percent.kapha}%`;
  const label = [title, base && `${l(ASSESSMENT_TEXT.keyNature)}: ${describe(base)}`, now && `${l(ASSESSMENT_TEXT.keyNow)}: ${describe(now)}`].filter((s): s is string => !!s).map(withStop).join(' ');
  return (
    <figure className="tri-figure">
      <TriangleChart title={label} names={names} markers={markers} selected={selected} />
      <figcaption>
        <TriangleKey
          items={[
            ...(base ? [{ kind: 'dot' as const, text: l(ASSESSMENT_TEXT.keyNature) }] : []),
            ...(now ? [{ kind: 'ring' as const, text: l(ASSESSMENT_TEXT.keyNow) }] : []),
          ]}
        />
      </figcaption>
    </figure>
  );
}
