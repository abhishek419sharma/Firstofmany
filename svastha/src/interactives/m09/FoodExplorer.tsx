/**
 * 9.1–9.3 and the practice tool. Food explorer: about 180 foods sorted into favour, moderate and go easy on, for
 * one dosha or for the learner's own type (with the season). Filter by food group, search by any name, limit to a
 * diet style, and open any food for its tastes, potency, after-effect, qualities and effect on each dosha.
 */
import { useEffect, useId, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { DietPref, Dosha } from '@/content/schema';
import { CATEGORY_LABEL, FOOD_BY_ID, FOOD_CATEGORIES, FOODS, suits, type FoodCategory, type Verdict } from '@/content/foods';
import { QUALITY_BY_ID } from '@/content/visuals/m02';
import { TASTE_BY_ID } from '@/content/visuals/m08';
import { EXPLORER_TEXT, VERDICT_LABEL, type ExplorerView } from '@/content/visuals/m09';
import { verdict } from '@/engine/food';
import { useL, useSanskrit } from '@/app/hooks';
import { useFoodTarget } from '@/app/food-target';
import { useProfile } from '@/store/profile';
import { Segmented, Tags } from '@/ui/kit';
import { DietSelect, fill, foodMatches, norm, signed, useFoodName, useListFormat, VerdictTag } from './shared';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
const VERDICTS: Verdict[] = ['favour', 'moderate', 'reduce'];

export default function FoodExplorer({ view = 'mine' }: { view?: ExplorerView }) {
  const { t, i18n } = useTranslation();
  const l = useL();
  const { hi, sa, lang, className: saClass } = useSanskrit();
  /** Lists in the facts start with a capital, like the single-word facts beside them: "Sweet and sour", "Cooling". */
  const facts = (xs: string[]) => {
    const s = list(xs.map((x) => x.toLocaleLowerCase(i18n.language)));
    return s.charAt(0).toLocaleUpperCase(i18n.language) + s.slice(1);
  };
  const uid = useId().replace(/:/g, '');
  const name = useFoodName();
  const list = useListFormat();
  const ft = useFoodTarget();
  const profileDiet = useProfile((s) => s.diet);
  const [who, setWho] = useState<ExplorerView>(view);
  const [show, setShow] = useState<Verdict>('favour');
  const [group, setGroup] = useState<FoodCategory | 'all'>('all');
  const [query, setQuery] = useState('');
  const [diet, setDiet] = useState<DietPref | null>(profileDiet);
  const [open, setOpen] = useState<string | null>(null);
  const panel = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (open) panel.current?.focus();
  }, [open]);

  const assessed = ft.target.length > 0;
  const target: Dosha[] = who === 'mine' ? ft.target : [who];
  const season = who === 'mine' ? ft.season : null;
  const doshaNames = (ds: readonly Dosha[]) => (ds.length ? list(ds.map((d) => t(`dosha.${d}`))) : l(EXPLORER_TEXT.all));
  const q = norm(query);
  const pool = FOODS.filter((f) => suits(f, diet) && (group === 'all' || f.category === group) && foodMatches(f, q));
  const sorted = Object.fromEntries(VERDICTS.map((v) => [v, [] as typeof FOODS])) as Record<Verdict, typeof FOODS>;
  for (const f of pool) sorted[verdict(f.effects, target, season)].push(f);
  const shown = [...sorted[show]].sort((a, b) => name(a).localeCompare(name(b)));
  const food = open ? FOOD_BY_ID[open] : undefined;

  const whoOptions = [
    ...DOSHAS.map((d) => ({ value: d as ExplorerView, label: t(`dosha.${d}`) })),
    { value: 'mine' as ExplorerView, label: l(assessed ? EXPLORER_TEXT.mine : EXPLORER_TEXT.all) },
  ];

  return (
    <div className="food-ix explorer">
      <Segmented label={l(EXPLORER_TEXT.for)} value={who} options={whoOptions} onChange={(v) => setWho(v)} />
      {who === 'mine' && (
        <p className="hint">
          {assessed ? fill(l(EXPLORER_TEXT.builtFor), { doshas: doshaNames(target), season: l(ft.seasonName) }) : l(EXPLORER_TEXT.unassessed)}
        </p>
      )}
      <div className="food-filters">
        <label className="food-field">
          <span className="label">{l(EXPLORER_TEXT.group)}</span>
          <select className="select" value={group} onChange={(e) => setGroup(e.target.value as FoodCategory | 'all')}>
            <option value="all">{l(EXPLORER_TEXT.allGroups)}</option>
            {FOOD_CATEGORIES.map((c) => <option key={c} value={c}>{l(CATEGORY_LABEL[c])}</option>)}
          </select>
        </label>
        <label className="food-field">
          <span className="label">{l(EXPLORER_TEXT.search)}</span>
          <input className="input" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={l(EXPLORER_TEXT.searchHint)} />
        </label>
        <DietSelect value={diet} onChange={setDiet} label={l(EXPLORER_TEXT.diet)} anyLabel={l(EXPLORER_TEXT.anyDiet)} />
      </div>
      <Segmented
        label={l(EXPLORER_TEXT.show)}
        value={show}
        options={VERDICTS.map((v) => ({ value: v, label: fill(l(EXPLORER_TEXT.verdictCount), { verdict: l(VERDICT_LABEL[v]), n: sorted[v].length }) }))}
        onChange={(v) => setShow(v)}
      />
      <p className="hint" role="status" aria-live="polite">
        {shown.length ? `${fill(l(EXPLORER_TEXT.count), { n: shown.length })} · ${l(EXPLORER_TEXT.pick)}` : l(EXPLORER_TEXT.none)}
      </p>
      {shown.length > 0 && (
        <ul className="chip-list food-chips" aria-label={l(VERDICT_LABEL[show])}>
          {shown.map((f) => (
            <li key={f.id}>
              <button
                type="button"
                id={`${uid}-${f.id}`}
                className={`chip chip-btn v-${show}`}
                aria-pressed={open === f.id}
                aria-controls={`${uid}-panel`}
                onClick={() => setOpen(open === f.id ? null : f.id)}
              >
                {name(f)}
              </button>
            </li>
          ))}
        </ul>
      )}
      <div id={`${uid}-panel`}>
        {food && (
          <section className="ix-panel food-detail" aria-labelledby={`${uid}-title`}>
            <h3 className="ix-panel-title" id={`${uid}-title`} ref={panel} tabIndex={-1}>
              {name(food)}{' '}
              <span className="muted food-alt">
                {/* The other language's name, then the Sanskrit (in Hindi, only when it differs from the Hindi name). */}
                {hi ? <span lang="en">{food.name.en}</span> : <span lang="hi">{food.name.hi}</span>}
                {food.name.sa && sa(food.name.sa, food.name.hi) && <> · <i className={saClass} lang={lang}>{sa(food.name.sa, food.name.hi)}</i></>}
              </span>
            </h3>
            <p>
              {fill(l(EXPLORER_TEXT.verdictLine), { doshas: doshaNames(target), verdict: '' })}
              <VerdictTag v={verdict(food.effects, target, season)} />
            </p>
            <dl className="food-facts">
              <div><dt className="label">{l(EXPLORER_TEXT.tastes)}</dt><dd>{facts(food.tastes.map((x) => l(TASTE_BY_ID[x].name)))}</dd></div>
              <div>
                <dt className="label">{l(EXPLORER_TEXT.potency)}</dt>
                <dd>{l(food.virya === 'heating' ? (food.strong ? EXPLORER_TEXT.stronglyHeating : EXPLORER_TEXT.heating) : food.strong ? EXPLORER_TEXT.stronglyCooling : EXPLORER_TEXT.cooling)}</dd>
              </div>
              <div><dt className="label">{l(EXPLORER_TEXT.afterEffect)}</dt><dd>{l(EXPLORER_TEXT.vipaka[food.vipaka])}</dd></div>
              <div><dt className="label">{l(EXPLORER_TEXT.qualities)}</dt><dd>{facts(food.qualities.map((g) => l(QUALITY_BY_ID[g].name)))}</dd></div>
            </dl>
            <h4 className="label">{l(EXPLORER_TEXT.effects)}</h4>
            <ul className="food-effects">
              {DOSHAS.map((d) => (
                <li key={d} className={`d-${d}`}>
                  <span className="food-effect-num" aria-hidden="true">{signed(food.effects[d])}</span>
                  {fill(l(EXPLORER_TEXT.effectLine), { dosha: t(`dosha.${d}`), effect: l(EXPLORER_TEXT.effect[String(food.effects[d])]) })}
                </li>
              ))}
            </ul>
            {food.note && <p className="food-note">{l(food.note)}</p>}
            {profileDiet && !suits(food, profileDiet) && <p className="thali-offdiet">{fill(l(EXPLORER_TEXT.notDiet), { diet: t(`welcome.diets.${profileDiet}`) })}</p>}
            <p className="hint">
              {l(food.era === 'classical' ? EXPLORER_TEXT.classical : EXPLORER_TEXT.later)} <Tags tags={food.tags} />
            </p>
            <button type="button" className="btn" onClick={() => {
              const id = food.id;
              setOpen(null);
              document.getElementById(`${uid}-${id}`)?.focus();
            }}>
              {l(EXPLORER_TEXT.close)}
            </button>
          </section>
        )}
      </div>
      <p className="hint food-source">{l(EXPLORER_TEXT.source)}</p>
    </div>
  );
}
