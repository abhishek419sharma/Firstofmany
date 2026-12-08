/**
 * 9.1–9.3 Sample day menus: breakfast, lunch, dinner and a snack that calm one dosha, in Indian or global cooking,
 * for the learner's diet style. Each meal offers the other plates that suit the diet, one tap at a time.
 */
import { useState } from 'react';
import type { DietPref, Dosha } from '@/content/schema';
import { CUISINES, MEALS, energetics, itemName, sampleDay, type Cuisine, type Meal, type Taste } from '@/content/foods';
import { TASTE_BY_ID } from '@/content/visuals/m08';
import { MENUS_TEXT } from '@/content/visuals/m09';
import { TASTE_ORDER } from '@/engine/food';
import { useL } from '@/app/hooks';
import { useProfile } from '@/store/profile';
import { Segmented } from '@/ui/kit';
import { DietSelect, fill, useListFormat } from './shared';

export default function SampleMenus({ dosha = 'vata' }: { dosha?: Dosha }) {
  const l = useL();
  const list = useListFormat();
  const profileDiet = useProfile((s) => s.diet);
  const [diet, setDiet] = useState<DietPref | null>(profileDiet ?? 'vegetarian');
  const [cuisine, setCuisine] = useState<Cuisine>('indian');
  const [pick, setPick] = useState<Record<Meal, number>>({ breakfast: 0, lunch: 0, dinner: 0, snack: 0 });
  const day = sampleDay(dosha, cuisine, diet);

  const change = (f: () => void) => {
    f();
    setPick({ breakfast: 0, lunch: 0, dinner: 0, snack: 0 });
  };
  const tastesOf = (plate: string[]) => {
    const set = new Set<Taste>(plate.flatMap((id) => energetics(id)?.tastes ?? []));
    return list(TASTE_ORDER.filter((x) => set.has(x)).map((x) => l(TASTE_BY_ID[x].name).toLocaleLowerCase()));
  };

  return (
    <div className="food-ix menus">
      <div className="food-filters">
        <DietSelect value={diet} onChange={(d) => change(() => setDiet(d))} label={l(MENUS_TEXT.diet)} />
        <div className="food-field">
          <span className="label">{l(MENUS_TEXT.cuisine)}</span>
          <Segmented
            label={l(MENUS_TEXT.cuisine)}
            value={cuisine}
            options={CUISINES.map((c) => ({ value: c, label: l(MENUS_TEXT[c]) }))}
            onChange={(c) => change(() => setCuisine(c))}
          />
        </div>
      </div>
      <ol className="menu-day">
        {MEALS.map((meal) => {
          const options = [day[meal].plate, ...day[meal].alternatives].filter((p) => p.length > 0);
          const i = options.length ? pick[meal] % options.length : 0;
          const plate = options[i];
          const mealName = l(MENUS_TEXT.meals[meal]);
          return (
            <li key={meal} className="menu-meal">
              <h3 className="label">{mealName}</h3>
              {plate ? (
                <>
                  <ul className="menu-plate" aria-live="polite">
                    {plate.map((id) => <li key={id}>{itemName(id)}</li>)}
                  </ul>
                  <p className="hint">{fill(l(MENUS_TEXT.tastes), { tastes: tastesOf(plate) })}</p>
                  {options.length > 1 ? (
                    <p className="menu-more">
                      <button type="button" className="btn btn-secondary" aria-label={fill(l(MENUS_TEXT.anotherFor), { meal: mealName })} onClick={() => setPick((p) => ({ ...p, [meal]: p[meal] + 1 }))}>
                        {l(MENUS_TEXT.another)}
                      </button>
                      <span className="hint">{fill(l(MENUS_TEXT.option), { n: i + 1, total: options.length })}</span>
                    </p>
                  ) : (
                    <p className="hint">{l(MENUS_TEXT.only)}</p>
                  )}
                </>
              ) : (
                <p className="hint">{l(MENUS_TEXT.none)}</p>
              )}
            </li>
          );
        })}
      </ol>
      <p className="hint">{l(MENUS_TEXT.note)}</p>
    </div>
  );
}
