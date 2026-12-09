/**
 * 18.3 Kitchari builder: the recipe for a dosha and a way of eating (with ghee, vegan or Jain), its method, and the plan
 * for a reset of one, two or three days. It starts from the learner's dosha and the diet in their profile; the recipe
 * for their own dosha is kept on the Module 18 cheat sheet.
 */
import { useId, useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { KITCHARI_DAY, KITCHARI_DIETS, KITCHARI_METHOD, KITCHARI_TEXT, type KitchariDiet } from '@/content/visuals/m18';
import { kitchari, kitchariDiet } from '@/engine/kitchari';
import { useFocus, useL } from '@/app/hooks';
import { cheatSheetUrl } from '@/app/urls';
import { useProfile } from '@/store/profile';
import { Icon } from '@/ui/Icon';
import { doshaClass, Segmented } from '@/ui/kit';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
const DAYS = ['1', '2', '3'] as const;
const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => String(vars[k] ?? ''));

export default function KitchariBuilder() {
  const { t } = useTranslation();
  const l = useL();
  const id = useId();
  const { order, focus } = useFocus();
  const mine = order[0] ?? focus ?? null;
  const pref = useProfile((s) => s.diet);
  const [dosha, setDosha] = useState<Dosha>(mine ?? 'vata');
  const [diet, setDiet] = useState<KitchariDiet>(kitchariDiet(pref));
  const [days, setDays] = useState<(typeof DAYS)[number]>('1');
  const r = kitchari(dosha, diet);
  const drink = l(r.drink);
  const way = KITCHARI_DIETS.find((x) => x.id === diet)!;
  const list = (items: typeof r.base) => (
    <ul>
      {items.map((x) => <li key={x.en}>{l(x)}</li>)}
    </ul>
  );

  return (
    <div className="kitchari-ix">
      <div className="kitchari-controls">
        <p className="label">{l(KITCHARI_TEXT.dosha)}</p>
        <Segmented
          label={l(KITCHARI_TEXT.dosha)}
          value={dosha}
          options={DOSHAS.map((d) => ({ value: d, label: d === mine ? `${t(`dosha.${d}`)} (${l(KITCHARI_TEXT.yours)})` : t(`dosha.${d}`) }))}
          onChange={setDosha}
        />
        <p className="label">{l(KITCHARI_TEXT.diet)}</p>
        <Segmented label={l(KITCHARI_TEXT.diet)} value={diet} options={KITCHARI_DIETS.map((x) => ({ value: x.id, label: l(x.name) }))} onChange={setDiet} />
        <p className="hint" aria-live="polite">{l(way.note)}</p>
        <p className="label">{l(KITCHARI_TEXT.days)}</p>
        <Segmented
          label={l(KITCHARI_TEXT.days)}
          value={days}
          options={DAYS.map((n) => ({ value: n, label: fill(l(n === '1' ? KITCHARI_TEXT.dayCount : KITCHARI_TEXT.dayCountPlural), { n }) }))}
          onChange={setDays}
        />
      </div>

      <section className={`ix-panel kitchari-card ${doshaClass(dosha)}`} aria-labelledby={`${id}-card`}>
        <h3 id={`${id}-card`}>
          {fill(l(KITCHARI_TEXT.card), { dosha: t(`dosha.${dosha}`) })}
          <span className="kitchari-way"> · {l(way.name)}</span>
        </h3>
        <p className="label">{l(KITCHARI_TEXT.ingredients)}</p>
        <dl className="kitchari-list">
          <div><dt>{l(KITCHARI_TEXT.base)}</dt><dd>{list(r.base)}</dd></div>
          <div><dt>{l(KITCHARI_TEXT.fat)}</dt><dd>{l(r.fat)}</dd></div>
          <div><dt>{l(KITCHARI_TEXT.spices)}</dt><dd>{list(r.spices)}</dd></div>
          <div><dt>{l(KITCHARI_TEXT.veg)}</dt><dd>{list(r.veg)}</dd></div>
          <div><dt>{l(KITCHARI_TEXT.finish)}</dt><dd>{l(r.finish)}</dd></div>
        </dl>
        <p className="kitchari-tip"><Icon name="sprout" /> {l(r.tip)}</p>
      </section>

      <section className="kitchari-method" aria-labelledby={`${id}-method`}>
        <h3 className="label" id={`${id}-method`}>{l(KITCHARI_TEXT.method)}</h3>
        <ol>
          {KITCHARI_METHOD.map((step) => <li key={step.en}>{l(step)}</li>)}
        </ol>
      </section>

      <section className="kitchari-plan" aria-labelledby={`${id}-plan`}>
        <h3 className="label" id={`${id}-plan`}>{days === '1' ? l(KITCHARI_TEXT.plan) : fill(l(KITCHARI_TEXT.planMany), { n: days })}</h3>
        <table className="kitchari-day">
          <tbody>
            {KITCHARI_DAY.map((row) => (
              <tr key={row.when.en}>
                <th scope="row">{l(row.when)}</th>
                <td>{fill(l(row.what), { drink })}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {days !== '1' && <p>{l(KITCHARI_TEXT.more)}</p>}
        <p>{l(KITCHARI_TEXT.after)}</p>
      </section>

      <p className="ix-panel kitchari-skip" role="note"><Icon name="alert" /> {l(KITCHARI_TEXT.skip)}</p>
      {mine && <p className="hint"><Link to={cheatSheetUrl('m18')}>{l(KITCHARI_TEXT.sheet)}</Link></p>}
    </div>
  );
}
