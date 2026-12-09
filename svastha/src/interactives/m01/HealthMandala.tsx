/**
 * 1.3 Health Mandala: Sushruta's definition of health as six segments around svastha. Tap a segment to read it,
 * then say how true it feels today; the least steady part is where to start.
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MANDALA, MANDALA_CENTRE, MANDALA_RATINGS, type MandalaPart } from '@/content/visuals/m01';
import { useL, useSanskrit } from '@/app/hooks';
import { Sanskrit } from '@/ui/Rich';
import { deg, MANDALA_LAYOUT, ringSegment } from '@/ui/geometry';
import { LearnMoreLink } from './KitchenAyurveda';
import { withStop } from '@/i18n/hindi';

type Rating = 1 | 2 | 3;
const FILL: Record<Rating, string> = { 3: 'var(--neem-tint)', 2: 'var(--turmeric-tint)', 1: 'var(--kumkum-tint)' };
const MARK: Record<Rating, string> = { 3: '●●●', 2: '●●○', 1: '●○○' };

export default function HealthMandala() {
  const { t } = useTranslation();
  const l = useL();
  const { hi, sa } = useSanskrit();
  const [sel, setSel] = useState<MandalaPart['id'] | null>(null);
  const [ratings, setRatings] = useState<Partial<Record<MandalaPart['id'], Rating>>>({});
  const part = MANDALA.find((p) => p.id === sel);
  const cx = 150, cy = 150;
  const centres = [...MANDALA_LAYOUT.outer, ...MANDALA_LAYOUT.inner];

  const rated = MANDALA.filter((p) => ratings[p.id]);
  const lowest = rated.length ? Math.min(...rated.map((p) => ratings[p.id]!)) : null;
  const startWith = lowest !== null && lowest < 3 ? rated.filter((p) => ratings[p.id] === lowest) : [];

  return (
    <div className="mandala-ix">
      <div className="mandala-wrap">
        {/* The drawing responds to pointer taps; keyboard and screen-reader users use the buttons beside it. */}
        <svg viewBox="0 0 300 300" aria-hidden="true" focusable="false" className="mandala-svg">
          <circle cx={cx} cy={cy} r="140" fill="none" stroke="var(--sandal-strong)" strokeWidth=".8" strokeDasharray="2 4" />
          {MANDALA.map((p, i) => {
            const c = centres[i]!;
            const [r0, r1] = p.ring === 'body' ? [84, 132] : [46, 80];
            const r = ratings[p.id];
            const fill = r ? FILL[r] : p.ring === 'body' ? 'var(--sandal-tint)' : 'var(--indigo-tint)';
            const lx = cx + ((r0 + r1) / 2) * Math.cos(deg(c)), ly = cy + ((r0 + r1) / 2) * Math.sin(deg(c));
            return (
              <g key={p.id} className="mandala-seg" onClick={() => setSel(p.id)}>
                <path d={ringSegment(cx, cy, r0, r1, deg(c - 58), deg(c + 58))} fill={fill} stroke="var(--ink)" strokeWidth={sel === p.id ? 3 : 1.4} />
                <text x={lx} y={ly + 4.5} textAnchor="middle" style={{ font: '600 13px var(--f-body)', fill: 'var(--ink)' }}>{i + 1}</text>
              </g>
            );
          })}
          <circle cx={cx} cy={cy} r="40" fill="var(--turmeric-tint)" stroke="var(--ink)" strokeWidth="1.5" />
          <text x={cx} y={cy + 1} textAnchor="middle" style={{ font: 'italic 16px var(--f-display)', fill: 'var(--ink)' }}>{MANDALA_CENTRE.sa.iast}</text>
          <text x={cx} y={cy + 17} textAnchor="middle" style={{ font: '400 11.5px var(--f-body)', fill: 'var(--ink-muted)' }}>{l(MANDALA_CENTRE.title)}</text>
        </svg>
        <ol className="mandala-parts" aria-label={t('ix.mandala.parts')}>
          {MANDALA.map((p, i) => (
            <li key={p.id}>
              <button type="button" aria-pressed={sel === p.id} aria-controls="mandala-detail" onClick={() => setSel(p.id)}>
                <span className="mandala-num" aria-hidden="true">{i + 1}</span>
                <span>{l(p.title)}</span>
                {ratings[p.id] && (
                  <span className="mandala-rating">
                    <span aria-hidden="true">{MARK[ratings[p.id]!]}</span>
                    <span className="sr-only">: {l(MANDALA_RATINGS.find((x) => x.value === ratings[p.id])!.label)}</span>
                  </span>
                )}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div id="mandala-detail" className="ix-panel" aria-live="polite">
        {part ? (
          <>
            <h2 className="ix-panel-title">{l(part.title)}</h2>
            <p className="ix-sa"><span className="deva" lang="sa">{part.sa.deva}</span>{!hi && <> · <i className="iast" lang="sa-Latn">{part.sa.iast}</i></>}</p>
            <p>{l(part.meaning)}</p>
            <h3 className="label">{t('ix.mandala.sign')}</h3>
            <p>{l(part.sign)}</p>
            <fieldset className="rate">
              <legend>{t('ix.mandala.rate')}</legend>
              <div className="seg">
                {MANDALA_RATINGS.map((r) => (
                  <button key={r.value} type="button" aria-pressed={ratings[part.id] === r.value} onClick={() => setRatings({ ...ratings, [part.id]: r.value })}>
                    {l(r.label)}
                  </button>
                ))}
              </div>
            </fieldset>
            <p className="ix-learn">{t('ix.mandala.learn')} <LearnMoreLink learn={part.learn} /></p>
          </>
        ) : (
          <>
            <h2 className="ix-panel-title">{l(MANDALA_CENTRE.title)}{sa(MANDALA_CENTRE.sa, l(MANDALA_CENTRE.title)) && <> · <Sanskrit x={MANDALA_CENTRE.sa} /></>}</h2>
            <p>{l(MANDALA_CENTRE.text)}</p>
            <p className="muted">{t('ix.mandala.start')}</p>
          </>
        )}
      </div>

      {rated.length > 0 && (
        <div className="ix-result" role="status">
          {startWith.length > 0 ? (
            <p><strong>{t('ix.mandala.startWith')}</strong> {withStop(startWith.map((p) => l(p.title)).join(', '))}</p>
          ) : (
            <p>{t('ix.mandala.allSteady', { n: rated.length, total: MANDALA.length })}</p>
          )}
        </div>
      )}
    </div>
  );
}
