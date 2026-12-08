/**
 * 12.3 Seasonal Menus: dishes for each of the six seasons, from the food database, each with the reason it fits the
 * season's regimen. Opens on the season where the learner lives today; filters by diet, style of cooking and the
 * dosha a dish should not raise. The learner picks one dish to try this week.
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { DietPref, Dosha, Season } from '@/content/schema';
import { DISH_BY_ID, itemName, suits } from '@/content/foods';
import { SEASON_BY_ID } from '@/content/time/seasons';
import { TASTE_BY_ID } from '@/content/visuals/m08';
import { SEASON_MENUS, SEASON_MENUS_TEXT } from '@/content/visuals/m12';
import { TASTE_ORDER } from '@/engine/food';
import { SIX } from '@/engine/seasons';
import { useFocus, useL, useList, useNow, useSeason } from '@/app/hooks';
import { useProfile } from '@/store/profile';
import { Icon } from '@/ui/Icon';
import { Segmented } from '@/ui/kit';
import { DietSelect, fill } from '../m09/shared';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
type Cooking = 'all' | 'indian' | 'global';

export default function SeasonalMenus() {
  const { t } = useTranslation();
  const l = useL();
  const list = useList();
  const { today } = useNow();
  const now = useSeason(today).six.key;
  const { focus } = useFocus();
  const profileDiet = useProfile((s) => s.diet);
  const [season, setSeason] = useState<Season>(now);
  const [diet, setDiet] = useState<DietPref | null>(profileDiet);
  const [cooking, setCooking] = useState<Cooking>('all');
  const [dosha, setDosha] = useState<Dosha | 'all'>(focus ?? 'all');
  const [picked, setPicked] = useState<string | null>(null);

  const seasonName = (s: Season) => l(SEASON_BY_ID[s].english);
  const dishes = SEASON_MENUS[season].filter(({ id }) => {
    const d = DISH_BY_ID[id]!;
    return suits(d, diet) && (cooking === 'all' || d.cuisine === cooking) && (dosha === 'all' || d.effects[dosha] <= 0);
  });
  const countText = dishes.length === 1
    ? fill(l(SEASON_MENUS_TEXT.countOne), { season: seasonName(season).toLocaleLowerCase('en') })
    : fill(l(SEASON_MENUS_TEXT.count), { n: dishes.length, season: seasonName(season).toLocaleLowerCase('en') });

  return (
    <div className="food-ix season-menus">
      <div className="food-filters">
        <label className="food-field">
          <span className="label">{l(SEASON_MENUS_TEXT.season)}</span>
          <select className="select" value={season} onChange={(e) => setSeason(e.target.value as Season)}>
            {SIX.map((s) => (
              <option key={s} value={s}>{s === now ? fill(l(SEASON_MENUS_TEXT.now), { season: seasonName(s) }) : seasonName(s)}</option>
            ))}
          </select>
        </label>
        <DietSelect value={diet} onChange={setDiet} label={l(SEASON_MENUS_TEXT.diet)} anyLabel={l(SEASON_MENUS_TEXT.anyDiet)} />
        <label className="food-field">
          <span className="label">{l(SEASON_MENUS_TEXT.dosha)}</span>
          <select className="select" value={dosha} onChange={(e) => setDosha(e.target.value as Dosha | 'all')}>
            <option value="all">{l(SEASON_MENUS_TEXT.everyone)}</option>
            {DOSHAS.map((d) => (
              <option key={d} value={d}>{d === focus ? fill(l(SEASON_MENUS_TEXT.yours), { dosha: t(`dosha.${d}`) }) : t(`dosha.${d}`)}</option>
            ))}
          </select>
        </label>
        <div className="food-field">
          <span className="label">{l(SEASON_MENUS_TEXT.cuisine)}</span>
          <Segmented
            label={l(SEASON_MENUS_TEXT.cuisine)}
            value={cooking}
            options={(['all', 'indian', 'global'] as const).map((c) => ({ value: c, label: l(SEASON_MENUS_TEXT[c]) }))}
            onChange={setCooking}
          />
        </div>
      </div>
      <p className="hint" role="status">{countText}</p>
      {dishes.length ? (
        <ul className="season-menu">
          {dishes.map(({ id, why }) => {
            const d = DISH_BY_ID[id]!;
            const calms = DOSHAS.filter((x) => d.effects[x] < 0).map((x) => t(`dosha.${x}`));
            const raises = DOSHAS.filter((x) => d.effects[x] > 0).map((x) => t(`dosha.${x}`));
            const tastes = TASTE_ORDER.filter((x) => d.tastes.includes(x)).map((x) => l(TASTE_BY_ID[x].name).toLocaleLowerCase('en'));
            const isPicked = picked === id;
            return (
              <li key={id} className={`season-dish${isPicked ? ' picked' : ''}`}>
                <h3>{itemName(id)}</h3>
                <p>{l(why)}</p>
                <p className="hint">{fill(l(SEASON_MENUS_TEXT.tastes), { tastes: list(tastes) })}</p>
                <p className="season-dish-effects">
                  {calms.length > 0 && <span className="calms">{fill(l(SEASON_MENUS_TEXT.calms), { doshas: list(calms) })}</span>}
                  {raises.length > 0 && <span className="raises">{fill(l(SEASON_MENUS_TEXT.raises), { doshas: list(raises) })}</span>}
                </p>
                <button
                  type="button"
                  className={`btn ${isPicked ? 'btn-primary' : 'btn-secondary'}`}
                  aria-pressed={isPicked}
                  aria-label={fill(l(SEASON_MENUS_TEXT.pickFor), { dish: itemName(id) })}
                  onClick={() => setPicked(isPicked ? null : id)}
                >
                  {isPicked && <Icon name="check" />} {l(isPicked ? SEASON_MENUS_TEXT.pickedTag : SEASON_MENUS_TEXT.pick)}
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="muted">{l(SEASON_MENUS_TEXT.none)}</p>
      )}
      <p className="season-pick" aria-live="polite">{picked && fill(l(SEASON_MENUS_TEXT.picked), { dish: itemName(picked) })}</p>
      <p className="hint">{l(SEASON_MENUS_TEXT.note)}</p>
    </div>
  );
}
