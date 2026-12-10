/**
 * 17.5 Formula Builder: pick one of five formulas, change the parts of each ingredient and what it is taken with, and
 * watch the blend's tastes, potency and effect on each dosha move. A teaching model (engine/herbs.ts), shown beside the
 * traditional view of the classic recipe. Below, the recipe card: method, a variation for each dosha, uses, evidence
 * and cautions. Chyawanprash has too many ingredients to rebuild, so it shows its card and traditional effect only.
 */
import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { REF_BY_ID } from '@/content/library';
import { FORMULAS, HERB_BY_ID, VEHICLE_BY_ID, VEHICLE_IDS, type Formula, type FormulaId, type VehicleId } from '@/content/herbs';
import { TASTE_BY_ID } from '@/content/visuals/m08';
import { EXPLORER_TEXT } from '@/content/visuals/m09';
import { BUILDER_TEXT, CARD_TEXT } from '@/content/visuals/m17';
import { blendPotency, blendSteps, blendTastes, percentages, ratioText, sameRatio, toStep } from '@/engine/herbs';
import { useFocus, useL, useSanskrit } from '@/app/hooks';
import { SaName } from '@/ui/SaName';
import { EvidenceDots, Segmented, Tags } from '@/ui/kit';
import { Icon } from '@/ui/Icon';
import { DOSHAS, EffectList, fill } from './shared';
import { withStop } from '@/i18n/hindi';

const MAX_PARTS = 8;
const classic = (f: Formula) => f.items.map((it) => it.parts);

function SourceLine({ refs }: { refs: string[] }) {
  const l = useL();
  const found = refs.map((r) => REF_BY_ID[r]).filter((r) => !!r);
  if (!found.length) return null;
  return (
    <p className="herb-sources">
      {l(CARD_TEXT.sources)}:{' '}
      {found.map((r, k) => (
        <span key={r.id}>
          {k > 0 && '; '}
          <span className="ref-text" lang="en">{r.url ? <a href={r.url} target="_blank" rel="noreferrer">{r.authors} ({r.year})</a> : <>{r.authors} ({r.year})</>}</span>
        </span>
      ))}
    </p>
  );
}

function RecipeCard({ f, mine }: { f: Formula; mine: Dosha | null }) {
  const { t } = useTranslation();
  const l = useL();
  const { hi } = useSanskrit();
  const uid = useId();
  return (
    <section className="ix-panel recipe-card" aria-labelledby={uid}>
      <p className="label">{l(BUILDER_TEXT.recipe)} · {l(BUILDER_TEXT.origin[f.origin])}</p>
      <h3 className="ix-panel-title" id={uid}>
        {l(f.name)}
        {f.sa && <> <SaName iast={f.sa.iast} deva={f.sa.deva} beside={l(f.name)} /></>}
        {f.local && !hi && <> · <span lang="hi-Latn">{f.local}</span></>}
      </h3>
      <p className="muted">{fill(l(BUILDER_TEXT.meaning), { meaning: l(f.meaning) })}</p>
      {f.more && <p>{l(f.more)}</p>}
      <h4 className="label">{l(BUILDER_TEXT.method)}</h4>
      <ol>{f.method.map((m, k) => <li key={k}>{l(m)}</li>)}</ol>
      <h4 className="label">{l(BUILDER_TEXT.variations)}</h4>
      <ul className="recipe-variations">
        {DOSHAS.map((d) => (
          <li key={d} className={`d-${d}`}>
            <strong>{t(`dosha.${d}`)}{d === mine ? ` (${l(BUILDER_TEXT.yours)})` : ''}:</strong> {l(f.variations[d])}
          </li>
        ))}
      </ul>
      <h4 className="label">{l(BUILDER_TEXT.uses)}</h4>
      <p>{l(f.uses)}</p>
      <h4 className="label">{l(BUILDER_TEXT.evidence)}</h4>
      <p>
        <EvidenceDots level={f.evidence} /> <span aria-hidden="true">{withStop(t(`evidence.${f.evidence}`))}</span> {l(f.research.summary)}
      </p>
      <SourceLine refs={f.research.refs} />
      <h4 className="label">{l(BUILDER_TEXT.cautions)}</h4>
      <ul className="herb-cautions">{f.cautions.map((c, k) => <li key={k}>{l(c)}</li>)}</ul>
      {f.cautionRefs && <SourceLine refs={f.cautionRefs} />}
      <Tags tags={f.tags} evidence={f.evidence} />
    </section>
  );
}

export default function FormulaBuilder() {
  const { t } = useTranslation();
  const l = useL();
  const resultId = useId();
  const { order, focus } = useFocus();
  const mine = order[0] ?? focus ?? null;
  const [id, setId] = useState<FormulaId>('triphala');
  const f = FORMULAS.find((x) => x.id === id)!;
  const [parts, setParts] = useState<number[]>(classic(f));
  const [vehicle, setVehicle] = useState<VehicleId>(f.vehicle);

  const choose = (next: FormulaId) => {
    const nf = FORMULAS.find((x) => x.id === next)!;
    setId(next);
    setParts(classic(nf));
    setVehicle(nf.vehicle);
  };
  const change = (k: number, by: number) => setParts((p) => p.map((n, i) => (i === k ? Math.max(0, Math.min(MAX_PARTS, n + by)) : n)));
  const total = parts.reduce((s, n) => s + n, 0);
  const blend = f.items.map((it, k) => ({ item: HERB_BY_ID[it.herb], parts: parts[k] ?? 0 }));
  const tastes = blendTastes(blend);
  const pct = percentages(tastes.map((x) => x.share));
  const potency = blendPotency(blend);
  const steps = blendSteps(blend, VEHICLE_BY_ID[vehicle]);
  const isClassic = sameRatio(parts, classic(f)) && vehicle === f.vehicle;
  const traditional = DOSHAS.map((d) => `${t(`dosha.${d}`)}: ${l(EXPLORER_TEXT.effect[String(f.effects[d])])}`).join('; ');

  return (
    <div className="builder-ix">
      <p className="label">{l(BUILDER_TEXT.choose)}</p>
      <Segmented label={l(BUILDER_TEXT.choose)} value={id} options={FORMULAS.map((x) => ({ value: x.id, label: l(x.name) }))} onChange={choose} />
      {f.fixed ? (
        <section className="ix-panel builder-result">
          <p>{l(BUILDER_TEXT.fixed)}</p>
          <EffectList effects={f.effects} mine={mine} />
        </section>
      ) : (
        <>
          <ul className="builder-parts">
            {f.items.map((it, k) => {
              const name = l(HERB_BY_ID[it.herb].names.en);
              const n = parts[k] ?? 0;
              return (
                <li key={it.herb}>
                  <span className="builder-name">{name}</span>
                  <button type="button" className="btn btn-secondary builder-step" aria-label={fill(l(BUILDER_TEXT.less), { name })} disabled={n === 0 || total - 1 === 0} onClick={() => change(k, -1)}>
                    −
                  </button>
                  <output className="builder-n" aria-live="polite" aria-label={fill(l(BUILDER_TEXT.partsOf), { name, n })}>{n}</output>
                  <button type="button" className="btn btn-secondary builder-step" aria-label={fill(l(BUILDER_TEXT.more), { name })} disabled={n >= MAX_PARTS} onClick={() => change(k, 1)}>
                    +
                  </button>
                </li>
              );
            })}
          </ul>
          <p className="builder-ratio">
            {fill(l(BUILDER_TEXT.ratio), { ratio: ratioText(parts) })}{' '}
            <span className={`builder-badge${isClassic ? ' is-classic' : ''}`}>{l(isClassic ? BUILDER_TEXT.classic : BUILDER_TEXT.changed)}</span>
          </p>
          {!isClassic && (
            <button type="button" className="btn btn-secondary" onClick={() => { setParts(classic(f)); setVehicle(f.vehicle); }}>
              <Icon name="undo" /> {l(BUILDER_TEXT.reset)}
            </button>
          )}
          <p className="label builder-vehicle-label">{l(BUILDER_TEXT.vehicle)}</p>
          <Segmented label={l(BUILDER_TEXT.vehicle)} value={vehicle} options={VEHICLE_IDS.map((v) => ({ value: v, label: l(VEHICLE_BY_ID[v].name) }))} onChange={setVehicle} />
          <p className="hint">{l(VEHICLE_BY_ID[vehicle].note)}</p>
          <section className="ix-panel builder-result" aria-labelledby={resultId}>
            <h3 className="ix-panel-title" id={resultId}>{l(BUILDER_TEXT.result)}</h3>
            <h4 className="label">{l(BUILDER_TEXT.tastes)}</h4>
            <div className="builder-tastes" aria-hidden="true">
              {tastes.map((x, k) => <span key={x.taste} className={`t-${x.taste}`} style={{ width: `${pct[k]}%` }} />)}
            </div>
            <ul className="builder-taste-list">
              {tastes.map((x, k) => (
                <li key={x.taste} className={`t-${x.taste}`}>
                  <span className="builder-swatch" aria-hidden="true" />
                  {l(TASTE_BY_ID[x.taste].name)} {pct[k]}%
                </li>
              ))}
            </ul>
            <h4 className="label">{l(BUILDER_TEXT.potency)}</h4>
            <div className="builder-scale" aria-hidden="true">
              <span className="builder-marker" style={{ left: `${((potency + 2) / 4) * 100}%` }} />
            </div>
            <p className="builder-potency">{l(BUILDER_TEXT.potencyScale[String(toStep(potency))])}</p>
            <h4 className="label">{l(BUILDER_TEXT.effects)}</h4>
            <EffectList effects={steps} mine={mine} />
            <p className="hint">{fill(l(BUILDER_TEXT.traditional), { effects: traditional })}</p>
            <p className="hint">{l(BUILDER_TEXT.modelNote)}</p>
          </section>
        </>
      )}
      <RecipeCard f={f} mine={mine} />
    </div>
  );
}
