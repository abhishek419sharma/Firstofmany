/**
 * 9.5 and the practice tool. My Plate: a personal food guide from the learner's constitution (or the dosha their
 * Vikriti shows raised), diet style and season. It draws the plate, lists favour and go easy on for every food
 * group, looks up any food with gentle swaps from the same group, and links to the printable My Foods sheet.
 */
import { useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { DietPref, Dosha } from '@/content/schema';
import { CATEGORY_LABEL, FOOD_CATEGORIES, FOODS, suits, type Food } from '@/content/foods';
import { MY_PLATE_TEXT } from '@/content/visuals/m09';
import { swapsFor, verdict } from '@/engine/food';
import { cheatSheetUrl } from '@/app/urls';
import { useL } from '@/app/hooks';
import { useFoodTarget } from '@/app/food-target';
import { PersonalPlate } from '@/diagrams/m09';
import { useProfile } from '@/store/profile';
import { Segmented } from '@/ui/kit';
import { DietSelect, fill, searchFoods, useFoodName, useListFormat, VerdictTag } from './shared';

type As = 'me' | Dosha;
const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];

export default function MyPlate() {
  const { t } = useTranslation();
  const l = useL();
  const name = useFoodName();
  const list = useListFormat();
  const ft = useFoodTarget();
  const profileDiet = useProfile((s) => s.diet);
  const [as, setAs] = useState<As>('me');
  const [diet, setDiet] = useState<DietPref | null>(profileDiet);
  const [query, setQuery] = useState('');
  const [picked, setPicked] = useState<string | null>(null);

  const assessed = ft.target.length > 0;
  const target: Dosha[] = as === 'me' ? ft.target : [as];
  const season = as === 'me' ? ft.season : null;
  const judge = (f: Food) => verdict(f.effects, target, season);
  const foods = FOODS.filter((f) => suits(f, diet));
  const byName = (a: Food, b: Food) => name(a).localeCompare(name(b));
  const leads = as === 'me' && target.length === 2 && ft.season && target.includes(ft.season) ? ft.season : null;

  const hits = searchFoods(foods, query).slice(0, 6);
  const chosen = picked ? foods.find((f) => f.id === picked) : undefined;
  const swaps = chosen && judge(chosen) !== 'favour' ? swapsFor(chosen, foods, target, season, diet, 3) : [];

  return (
    <div className="food-ix my-plate">
      <div className="food-filters">
        <div className="food-field">
          <span className="label">{l(MY_PLATE_TEXT.tryAs)}</span>
          <Segmented
            label={l(MY_PLATE_TEXT.tryAs)}
            value={as}
            options={[{ value: 'me' as As, label: l(assessed ? MY_PLATE_TEXT.me : MY_PLATE_TEXT.all) }, ...DOSHAS.map((d) => ({ value: d as As, label: t(`dosha.${d}`) }))]}
            onChange={(v) => setAs(v)}
          />
        </div>
        <DietSelect value={diet} onChange={setDiet} label={l(MY_PLATE_TEXT.diet)} anyLabel={l(MY_PLATE_TEXT.anyDiet)} />
      </div>
      {as === 'me' && !assessed && (
        <p className="hint">
          {l(MY_PLATE_TEXT.unassessed)} <Link to="/practice/assessment">{l(MY_PLATE_TEXT.takeAssessment)}</Link>
        </p>
      )}
      {as === 'me' && ft.focus.basis === 'vikriti' && ft.focus.focus && <p className="hint">{fill(l(MY_PLATE_TEXT.vikriti), { dosha: t(`dosha.${ft.focus.focus}`) })}</p>}
      {leads && <p className="hint">{fill(l(MY_PLATE_TEXT.seasonLeads), { dosha: t(`dosha.${leads}`) })}</p>}

      <div className="my-plate-figure">
        <PersonalPlate target={target} season={season} seasonName={l(ft.seasonName)} diet={diet} />
      </div>

      <h3 className="label">{l(MY_PLATE_TEXT.groups)}</h3>
      <div className="plate-groups">
        {FOOD_CATEGORIES.map((c) => {
          const inGroup = foods.filter((f) => f.category === c);
          if (!inGroup.length) return null;
          const fav = inGroup.filter((f) => judge(f) === 'favour').sort(byName);
          const red = inGroup.filter((f) => judge(f) === 'reduce').sort(byName);
          return (
            <details key={c} className="plate-group">
              <summary>
                <span className="plate-group-name">{l(CATEGORY_LABEL[c])}</span>
                <span className="hint">{fill(l(MY_PLATE_TEXT.groupCount), { f: fav.length, r: red.length })}</span>
              </summary>
              <p><VerdictTag v="favour" /> {fav.length ? list(fav.map((f) => name(f, true))) : l(MY_PLATE_TEXT.noneHere)}</p>
              <p><VerdictTag v="reduce" /> {red.length ? list(red.map((f) => name(f, true))) : l(MY_PLATE_TEXT.noneHere)}</p>
              <p className="hint">{l(MY_PLATE_TEXT.moderateRest)}</p>
            </details>
          );
        })}
      </div>

      <div className="plate-lookup">
        <label className="food-field">
          <span className="label">{l(MY_PLATE_TEXT.lookup)}</span>
          <input
            className="input"
            type="search"
            value={query}
            placeholder={l(MY_PLATE_TEXT.lookupHint)}
            onChange={(e) => {
              setQuery(e.target.value);
              setPicked(null);
            }}
          />
        </label>
        {query.trim() !== '' && !hits.length && <p className="hint" role="status">{l(MY_PLATE_TEXT.noMatch)}</p>}
        {hits.length > 0 && (
          <ul className="chip-list" aria-label={l(MY_PLATE_TEXT.matches)}>
            {hits.map((f) => (
              <li key={f.id}>
                <button type="button" className="chip chip-btn" aria-pressed={picked === f.id} onClick={() => setPicked(picked === f.id ? null : f.id)}>
                  {name(f)}
                </button>
              </li>
            ))}
          </ul>
        )}
        {chosen && (
          <div className="ix-panel" role="status" aria-live="polite">
            <p>
              <strong>{name(chosen)}</strong> · {fill(l(MY_PLATE_TEXT.forYou), { verdict: '' })}
              <VerdictTag v={judge(chosen)} />
            </p>
            {judge(chosen) === 'favour' ? (
              <p>{l(MY_PLATE_TEXT.suits)}</p>
            ) : swaps.length ? (
              <p>
                {l(MY_PLATE_TEXT.swaps)}: {list(swaps.map((f) => name(f, true)))}
              </p>
            ) : (
              <p>{l(MY_PLATE_TEXT.noSwaps)}</p>
            )}
          </div>
        )}
      </div>

      <p className="plate-sheet">
        <Link to={cheatSheetUrl('m9')}>{l(MY_PLATE_TEXT.sheet)}</Link>
      </p>
    </div>
  );
}
