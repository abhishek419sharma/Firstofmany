/**
 * 17.3–17.4 Herb Flip Cards. The front: a fine-line drawing, the herb's names, its tastes, potency and effect on each
 * dosha, and its research rating. The back: traditional actions and uses, what research shows, cautions, medicines it
 * may affect, pregnancy, and a frame for a licensed photo. Filter by the dosha a herb calms or by its research; in the
 * cleansers set and the full deck, compare two herbs side by side. The herbal-products safety note sits with the cards.
 */
import { useId, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { REF_BY_ID } from '@/content/library';
import { HERB_BY_ID, mainCaution, type Herb, type HerbId } from '@/content/herbs';
import { TASTE_BY_ID } from '@/content/visuals/m08';
import { EXPLORER_TEXT } from '@/content/visuals/m09';
import { CARD_TEXT, CARDS_TEXT, HERB_SETS, RACK_TEXT, type CardSet, type EvidenceFilter } from '@/content/visuals/m17';
import { useFocus, useL } from '@/app/hooks';
import { HerbDrawing } from '@/art/herbs';
import { EvidenceDots, Segmented, Tags } from '@/ui/kit';
import { SafetyNoteView } from '@/ui/SafetyNote';
import { Icon } from '@/ui/Icon';
import { DOSHAS, fill, HerbNames, PhotoFrame, signed, useFactList, usePharmacy, usePotency } from './shared';

type DoshaFilter = Dosha | 'any';
const FILTERS: EvidenceFilter[] = ['any', 'studied', 'none'];

const matchesEvidence = (h: Herb, f: EvidenceFilter) =>
  f === 'any' ? true : f === 'none' ? h.evidence === 'none' : !!h.evidence && h.evidence !== 'none';

/** Who wrote it and when, linked when the source is online. */
function Sources({ refs }: { refs?: string[] }) {
  const l = useL();
  const found = (refs ?? []).map((r) => REF_BY_ID[r]).filter((r) => !!r);
  if (!found.length) return null;
  return (
    <p className="herb-sources">
      {l(CARD_TEXT.sources)}:{' '}
      {found.map((r, k) => (
        <span key={r.id}>
          {k > 0 && '; '}
          {r.url ? (
            <a href={r.url} target="_blank" rel="noreferrer">{r.authors} ({r.year})</a>
          ) : (
            <>{r.authors} ({r.year})</>
          )}
        </span>
      ))}
    </p>
  );
}

function Front({ herb, mine }: { herb: Herb; mine: Dosha | null }) {
  const { t } = useTranslation();
  const l = useL();
  const facts = useFactList();
  const potency = usePotency();
  return (
    <>
      <HerbDrawing id={herb.id} className="herb-card-art" />
      <h3 className="herb-card-name">{l(herb.names.en)}</h3>
      <HerbNames herb={herb} />
      <p className="herb-card-line">
        {facts(herb.tastes.map((x) => l(TASTE_BY_ID[x].name)))} · {potency(herb)} · {fill(l(CARD_TEXT.part), { parts: herb.parts.map((p) => l(CARD_TEXT.parts[p])).join(', ') })}
      </p>
      <ul className="herb-pills" aria-label={l(CARD_TEXT.effects)}>
        {DOSHAS.map((d) => (
          <li key={d} className={`d-${d}`}>
            {t(`dosha.${d}`)} <b>{signed(herb.effects[d])}</b>
            <span className="sr-only"> ({l(EXPLORER_TEXT.effect[String(herb.effects[d])])})</span>
          </li>
        ))}
      </ul>
      {mine && herb.effects[mine] < 0 && (
        <p className={`herb-yours d-${mine}`}><Icon name="check" /> {l(CARDS_TEXT.forYou)}</p>
      )}
      {herb.evidence && (
        <p className="herb-evidence">
          <EvidenceDots level={herb.evidence} /> <span aria-hidden="true">{t(`evidence.${herb.evidence}`)}</span>
        </p>
      )}
    </>
  );
}

function Back({ herb }: { herb: Herb }) {
  const { t } = useTranslation();
  const l = useL();
  const pharmacy = usePharmacy();
  return (
    <>
      <h3 className="herb-card-name">{l(herb.names.en)}</h3>
      <h4 className="label">{l(CARD_TEXT.actions)}</h4>
      <ul>{herb.actions.map((a, k) => <li key={k}>{l(a)}</li>)}</ul>
      <h4 className="label">{l(CARD_TEXT.uses)}</h4>
      <p>{l(herb.uses)}</p>
      {herb.tasteNote && <p className="muted">{l(herb.tasteNote)}</p>}
      <h4 className="label">{l(CARD_TEXT.research)}</h4>
      {herb.research.length ? (
        herb.research.map((r, k) => (
          <div key={k} className="herb-research">
            <p>
              <strong>{l(r.topic)}</strong> <EvidenceDots level={r.evidence} /> <span className="muted" aria-hidden="true">{t(`evidence.${r.evidence}`)}</span>
            </p>
            <p>{l(r.summary)}</p>
            <Sources refs={r.refs} />
          </div>
        ))
      ) : (
        <p>{l(herb.evidence === 'none' ? CARD_TEXT.noTrials : CARD_TEXT.notRated[herb.kind])}</p>
      )}
      <h4 className="label">{l(CARD_TEXT.cautions)}</h4>
      <ul className="herb-cautions">{herb.cautions.map((c, k) => <li key={k}>{l(c)}</li>)}</ul>
      <Sources refs={herb.cautionRefs} />
      <h4 className="label">{l(CARD_TEXT.medicines)}</h4>
      <ul className="herb-meds">
        {herb.interactions.map((m, k) => (
          <li key={k}>
            <span className={`herb-level lv-${m.level}`}>{l(CARD_TEXT.levels[m.level])}</span>{' '}
            {m.level !== 'none-known' && <strong>{l(m.drugs)}: </strong>}
            {l(m.effect)}
            {m.refs && <Sources refs={m.refs} />}
          </li>
        ))}
      </ul>
      <p><strong>{l(CARD_TEXT.pregnancy)}:</strong> {l(CARD_TEXT.pregnancyText[herb.pregnancy])}</p>
      {herb.identity && (
        <p><strong>{l(CARD_TEXT.identity)}</strong> {l(herb.identity)}</p>
      )}
      <PhotoFrame herb={herb} />
      <Tags tags={herb.tags} evidence={herb.evidence} />
      <button type="button" className="btn btn-secondary herb-keep" onClick={() => pharmacy.toggle(herb.id)}>
        <Icon name={pharmacy.has(herb.id) ? 'cross' : 'plus'} /> {l(pharmacy.has(herb.id) ? RACK_TEXT.remove : RACK_TEXT.add)}
      </button>
    </>
  );
}

function Card({ herb, mine, flipped, onFlip }: { herb: Herb; mine: Dosha | null; flipped: boolean; onFlip: () => void }) {
  const l = useL();
  const name = l(herb.names.en);
  return (
    <li className={`herb-card${flipped ? ' is-back' : ''}`}>
      <article className="herb-face" key={flipped ? 'back' : 'front'} aria-label={fill(l(flipped ? CARDS_TEXT.back : CARDS_TEXT.front), { name })}>
        {flipped ? <Back herb={herb} /> : <Front herb={herb} mine={mine} />}
      </article>
      <button type="button" className="btn btn-secondary herb-turn" aria-expanded={flipped} onClick={onFlip}>
        <Icon name="undo" /> {l(flipped ? CARDS_TEXT.turnBack : CARDS_TEXT.turn)}
        <span className="sr-only">: {name}</span>
      </button>
    </li>
  );
}

function Compare({ ids }: { ids: readonly HerbId[] }) {
  const { t } = useTranslation();
  const l = useL();
  const uid = useId();
  const facts = useFactList();
  const potency = usePotency();
  const [a, setA] = useState<HerbId>(ids[0]!);
  const [b, setB] = useState<HerbId>(ids[1]!);
  const pair = [HERB_BY_ID[a], HERB_BY_ID[b]];
  const rows: { label: string; cell: (h: Herb) => string }[] = [
    { label: l(CARD_TEXT.tastes), cell: (h) => facts(h.tastes.map((x) => l(TASTE_BY_ID[x].name))) },
    { label: l(CARD_TEXT.potency), cell: potency },
    { label: l(CARD_TEXT.afterEffect), cell: (h) => l(EXPLORER_TEXT.vipaka[h.vipaka]) },
    ...DOSHAS.map((d) => ({ label: t(`dosha.${d}`), cell: (h: Herb) => `${signed(h.effects[d])} (${l(EXPLORER_TEXT.effect[String(h.effects[d])])})` })),
    { label: l(CARDS_TEXT.evidence), cell: (h) => (h.evidence ? t(`evidence.${h.evidence}`) : l(CARD_TEXT.notRated[h.kind])) },
    { label: l(CARDS_TEXT.mainCaution), cell: (h) => l(mainCaution(h)) },
  ];
  const select = (value: HerbId, set: (h: HerbId) => void, label: string) => (
    <label className="food-field">
      <span className="label">{label}</span>
      <select className="select" value={value} onChange={(e) => set(e.target.value as HerbId)}>
        {ids.map((id) => <option key={id} value={id}>{l(HERB_BY_ID[id].names.en)}</option>)}
      </select>
    </label>
  );
  return (
    <section className="ix-panel herb-compare" aria-labelledby={uid}>
      <h3 className="ix-panel-title" id={uid}>{l(CARDS_TEXT.compareTitle)}</h3>
      <div className="food-filters">
        {select(a, setA, l(CARDS_TEXT.first))}
        {select(b, setB, l(CARDS_TEXT.second))}
      </div>
      <div className="table-wrap">
        <table className="herb-compare-table">
          <thead>
            <tr>
              <td />
              {pair.map((h, k) => <th key={k} scope="col">{l(h.names.en)}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                {pair.map((h, k) => <td key={k}>{r.cell(h)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function HerbCards({ set = 'all' }: { set?: CardSet }) {
  const { t } = useTranslation();
  const l = useL();
  const { order, focus } = useFocus();
  const mine = order[0] ?? focus ?? null;
  const [dosha, setDosha] = useState<DoshaFilter>('any');
  const [evidence, setEvidence] = useState<EvidenceFilter>('any');
  const [flipped, setFlipped] = useState<HerbId[]>([]);
  const [compare, setCompare] = useState(false);
  const ids = HERB_SETS[set];
  const shown = ids.map((id) => HERB_BY_ID[id]).filter((h) => (dosha === 'any' || h.effects[dosha] < 0) && matchesEvidence(h, evidence));
  const flip = (id: HerbId) => setFlipped((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]));

  return (
    <div className="cards-ix">
      <div className="food-filters">
        <div className="food-field">
          <span className="label">{l(CARDS_TEXT.calms)}</span>
          <Segmented
            label={l(CARDS_TEXT.calms)}
            value={dosha}
            options={[
              { value: 'any' as DoshaFilter, label: l(CARDS_TEXT.anyDosha) },
              ...DOSHAS.map((d) => ({ value: d as DoshaFilter, label: d === mine ? `${t(`dosha.${d}`)} (${l(EXPLORER_TEXT.mine).toLocaleLowerCase()})` : t(`dosha.${d}`) })),
            ]}
            onChange={setDosha}
          />
        </div>
        <div className="food-field">
          <span className="label">{l(CARDS_TEXT.evidence)}</span>
          <Segmented label={l(CARDS_TEXT.evidence)} value={evidence} options={FILTERS.map((f) => ({ value: f, label: l(CARDS_TEXT.evidenceFilter[f]) }))} onChange={setEvidence} />
        </div>
      </div>
      <p className="hint" role="status" aria-live="polite">
        {shown.length ? fill(l(CARDS_TEXT.count), { n: shown.length, total: ids.length }) : l(CARDS_TEXT.none)}
      </p>
      <ul className="herb-grid">
        {shown.map((h) => (
          <Card key={h.id} herb={h} mine={mine} flipped={flipped.includes(h.id)} onFlip={() => flip(h.id)} />
        ))}
      </ul>
      {set !== 'calmers' && (
        <>
          <button type="button" className="btn btn-secondary" aria-expanded={compare} onClick={() => setCompare((c) => !c)}>
            {l(CARDS_TEXT.compare)}
          </button>
          {compare && <Compare ids={ids} />}
        </>
      )}
      <p className="hint">{l(CARDS_TEXT.key)}</p>
      <SafetyNoteView id="herbal-products" />
      <p className="hint food-source">{l(CARD_TEXT.source)}</p>
    </div>
  );
}

