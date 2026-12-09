/**
 * 9.4 Dual-type resolver. Sort foods: choose two doshas and a season and watch everyday foods re-sort into favour,
 * moderate and go easy on (the season's dosha counts double when it is one of the two). Family pot: add the
 * people at the table, choose a base dish, and get a topping for each dosha, filtered for the learner's diet.
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { FAMILY_POTS, FOOD_BY_ID, energetics, itemName, suits, type Verdict } from '@/content/foods';
import { RESOLVER_FOODS, RESOLVER_TEXT, VERDICT_LABEL } from '@/content/visuals/m09';
import { verdict } from '@/engine/food';
import { useL } from '@/app/hooks';
import { useFoodTarget } from '@/app/food-target';
import { useProfile } from '@/store/profile';
import { Segmented } from '@/ui/kit';
import { Icon } from '@/ui/Icon';
import { fill, useFoodName, useItemList } from './shared';
import { withStop } from '@/i18n/hindi';

type Pair = 'VP' | 'PK' | 'VK';
const PAIRS: Record<Pair, [Dosha, Dosha]> = { VP: ['vata', 'pitta'], PK: ['pitta', 'kapha'], VK: ['vata', 'kapha'] };
const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
const VERDICTS: Verdict[] = ['favour', 'moderate', 'reduce'];

export default function DualTypeResolver() {
  const { t } = useTranslation();
  const l = useL();
  const ft = useFoodTarget();
  const mine = ft.focus.type && ft.focus.type.length === 2 ? (ft.focus.type as Pair) : null;
  const [mode, setMode] = useState<'sort' | 'pot'>('sort');
  const [pair, setPair] = useState<Pair>(mine ?? 'VP');
  const [season, setSeason] = useState<Dosha | 'none'>('none');
  const name = (d: Dosha) => t(`dosha.${d}`);
  const pairName = (p: Pair) => PAIRS[p].map(name).join('-');

  return (
    <div className="food-ix resolver">
      <Segmented
        label={l(RESOLVER_TEXT.mode)}
        value={mode}
        options={[{ value: 'sort', label: l(RESOLVER_TEXT.sort) }, { value: 'pot', label: l(RESOLVER_TEXT.pot) }]}
        onChange={(m) => setMode(m)}
      />
      {mode === 'sort' ? (
        <SortFoods pair={pair} setPair={setPair} season={season} setSeason={setSeason} mine={mine} pairName={pairName} name={name} />
      ) : (
        <FamilyPot />
      )}
    </div>
  );
}

function SortFoods({ pair, setPair, season, setSeason, mine, pairName, name }: {
  pair: Pair; setPair: (p: Pair) => void; season: Dosha | 'none'; setSeason: (s: Dosha | 'none') => void; mine: Pair | null;
  pairName: (p: Pair) => string; name: (d: Dosha) => string;
}) {
  const l = useL();
  const foodName = useFoodName();
  const doshas = PAIRS[pair];
  const s = season === 'none' ? null : season;
  const groups = Object.fromEntries(VERDICTS.map((v) => [v, [] as string[]])) as Record<Verdict, string[]>;
  for (const id of RESOLVER_FOODS) {
    const f = FOOD_BY_ID[id];
    if (f) groups[verdict(f.effects, doshas, s)].push(id);
  }
  const seasonLine = !s
    ? l(RESOLVER_TEXT.even)
    : doshas.includes(s)
      ? fill(l(RESOLVER_TEXT.leads), { dosha: name(s) })
      : fill(l(RESOLVER_TEXT.outside), { dosha: name(s) });
  return (
    <>
      <div className="food-filters">
        <div className="food-field">
          <span className="label">{l(RESOLVER_TEXT.type)}</span>
          <Segmented label={l(RESOLVER_TEXT.type)} value={pair} options={(Object.keys(PAIRS) as Pair[]).map((p) => ({ value: p, label: pairName(p) }))} onChange={setPair} />
        </div>
        <label className="food-field">
          <span className="label">{l(RESOLVER_TEXT.season)}</span>
          <select className="select" value={season} onChange={(e) => setSeason(e.target.value as Dosha | 'none')}>
            <option value="none">{l(RESOLVER_TEXT.anySeason)}</option>
            {DOSHAS.map((d) => <option key={d} value={d}>{fill(l(RESOLVER_TEXT.seasonOf), { dosha: name(d) })}</option>)}
          </select>
        </label>
      </div>
      <p className="hint">
        {seasonLine}
        {mine === pair && <> <strong>{l(RESOLVER_TEXT.yours)}</strong></>}
      </p>
      <p className="sr-only" role="status" aria-live="polite">
        {`${withStop(pairName(pair))} ${fill(l(RESOLVER_TEXT.summary), { f: groups.favour.length, m: groups.moderate.length, r: groups.reduce.length })}`}
      </p>
      <div className="resolver-cols">
        {VERDICTS.map((v) => (
          <section key={v} className={`resolver-col v-${v}`} aria-label={l(VERDICT_LABEL[v])}>
            <h3 className="label">{l(VERDICT_LABEL[v])} <span className="muted">({groups[v].length})</span></h3>
            <ul className="chip-list">
              {groups[v].map((id) => <li key={id}><span className={`chip v-${v}`}>{foodName(FOOD_BY_ID[id]!)}</span></li>)}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}

function FamilyPot() {
  const { t } = useTranslation();
  const l = useL();
  const items = useItemList();
  const diet = useProfile((s) => s.diet);
  const [people, setPeople] = useState<Record<Dosha, number>>({ vata: 1, pitta: 1, kapha: 1 });
  const [potId, setPotId] = useState(FAMILY_POTS[0]!.id);
  const pot = FAMILY_POTS.find((p) => p.id === potId)!;
  const ok = (id: string) => {
    const e = energetics(id);
    return !!e && suits(e, diet);
  };
  const bump = (d: Dosha, by: number) => setPeople((p) => ({ ...p, [d]: Math.max(0, Math.min(9, p[d] + by)) }));
  const anyone = DOSHAS.some((d) => people[d] > 0);
  return (
    <>
      <fieldset className="pot-people">
        <legend className="label">{l(RESOLVER_TEXT.people)}</legend>
        {DOSHAS.map((d) => (
          <div key={d} className={`pot-person d-${d}`}>
            <button type="button" className="btn btn-quiet" aria-label={fill(l(RESOLVER_TEXT.remove), { dosha: t(`dosha.${d}`) })} disabled={people[d] === 0} onClick={() => bump(d, -1)}>
              <span aria-hidden="true">−</span>
            </button>
            <span className="pot-count">{fill(l(RESOLVER_TEXT.count), { dosha: t(`dosha.${d}`), n: people[d] })}</span>
            <button type="button" className="btn btn-quiet" aria-label={fill(l(RESOLVER_TEXT.add), { dosha: t(`dosha.${d}`) })} disabled={people[d] === 9} onClick={() => bump(d, 1)}>
              <Icon name="plus" />
            </button>
          </div>
        ))}
      </fieldset>
      <div className="food-field">
        <span className="label">{l(RESOLVER_TEXT.base)}</span>
        <Segmented label={l(RESOLVER_TEXT.base)} value={potId} options={FAMILY_POTS.map((p) => ({ value: p.id, label: l(p.name) }))} onChange={setPotId} />
      </div>
      <p className="pot-base">{fill(l(RESOLVER_TEXT.shared), { items: items(pot.base) })}</p>
      {!anyone ? (
        <p className="hint">{l(RESOLVER_TEXT.nobody)}</p>
      ) : (
        <ul className="pot-plates" aria-live="polite">
          {DOSHAS.filter((d) => people[d] > 0).map((d) => {
            const keep = pot.toppings[d].filter(ok);
            const drop = pot.toppings[d].filter((id) => !ok(id));
            return (
              <li key={d} className={`pot-plate d-${d}`}>
                <h3 className="label">{fill(l(RESOLVER_TEXT.toppings), { dosha: t(`dosha.${d}`), n: people[d] })}</h3>
                <ul className="chip-list">{keep.map((id) => <li key={id}><span className="chip">{itemName(id)}</span></li>)}</ul>
                <p>{l(pot.tip[d])}</p>
                {drop.length > 0 && <p className="hint">{fill(l(RESOLVER_TEXT.leftOut), { items: items(drop) })}</p>}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
