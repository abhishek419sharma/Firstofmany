/**
 * 8.5 Thali builder: fill a thali bowl by bowl and watch four readings change: the six tastes, heating against
 * cooling, the effect on each dosha, and any combinations the tradition keeps apart. Tap a bowl to choose its dish;
 * with a mouse, a dish can also be dragged onto the plate. Presets give three six-taste thalis and one with a pairing
 * to spot. Uses the food database, which loads with this interactive, and the learner's diet and focus.
 */
import { useId, useState, type DragEvent } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { DISHES, DISH_BY_ID, FOOD_BY_ID, THALI_SLOTS, energetics, pairingsFor, suits, type Taste, type ThaliSlot } from '@/content/foods';
import { TASTE_BY_ID, TASTE_CARDS, THALI_EXTRAS, THALI_PRESETS, THALI_SLOT_NAMES, THALI_SLOT_SHORT, THALI_TEXT } from '@/content/visuals/m08';
import { doshaTotals, foodTarget, heatScore, missingTastes, tasteCounts } from '@/engine/food';
import { useFocus, useL } from '@/app/hooks';
import { useProfile } from '@/store/profile';
import { TASTE_TONE, TasteGlyph } from '@/art/tastes';
import { Icon } from '@/ui/Icon';
import { Segmented, Tags } from '@/ui/kit';
import { CalmMeter, fill } from './shared';

type Slots = Partial<Record<ThaliSlot, string>>;
type Meal = 'lunch' | 'dinner';
const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];

/** Where each bowl sits on the plate picture (a 400 × 400 box; the plate is centred at 180, 190). */
const RIM = ['dal', 'vegetable', 'raita', 'salad', 'chutney', 'pickle', 'sweet'] as const satisfies readonly ThaliSlot[];
const POS: Record<ThaliSlot, [number, number]> = {
  ...(Object.fromEntries(
    RIM.map((s, k) => {
      const a = ((-90 + (k * 360) / RIM.length) * Math.PI) / 180;
      return [s, [180 + 114 * Math.cos(a), 190 + 114 * Math.sin(a)]];
    }),
  ) as Record<(typeof RIM)[number], [number, number]>),
  grain: [144, 192],
  bread: [216, 192],
  drink: [362, 360],
};

/** A bowl seen from above, coloured by up to three of its dish's tastes; a dashed ring with a plus when empty. */
function Pie({ tastes }: { tastes: readonly Taste[] }) {
  const ts = tastes.slice(0, 3);
  const at = (deg: number) => `${(20 + 15 * Math.cos((deg * Math.PI) / 180)).toFixed(2)} ${(20 + 15 * Math.sin((deg * Math.PI) / 180)).toFixed(2)}`;
  return (
    <svg className="thali-pie" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      {ts.length === 0 && (
        <>
          <circle cx="20" cy="20" r="15" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="1.5" strokeDasharray="3 3" />
          <path d="M20 14v12M14 20h12" stroke="var(--ink-muted)" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
      {ts.length === 1 && <circle cx="20" cy="20" r="15" fill={TASTE_TONE[ts[0]!].fill} />}
      {ts.length > 1 &&
        ts.map((t, k) => {
          const a0 = -90 + (k * 360) / ts.length, a1 = a0 + 360 / ts.length;
          return <path key={t} d={`M20 20L${at(a0)}A15 15 0 0 1 ${at(a1)}Z`} fill={TASTE_TONE[t].fill} />;
        })}
      {ts.length > 0 && (
        <>
          <circle cx="20" cy="20" r="15" fill="none" stroke="var(--ink)" strokeWidth="1.3" />
          <TasteGlyph taste={ts[0]!} cx={20} cy={20} r={6.5} />
        </>
      )}
    </svg>
  );
}

export default function ThaliBuilder() {
  const { t, i18n } = useTranslation();
  const l = useL();
  const uid = useId().replace(/:/g, '');
  const focus = useFocus();
  const diet = useProfile((s) => s.diet);
  const [slots, setSlots] = useState<Slots>({});
  const [extras, setExtras] = useState<string[]>([]);
  const [active, setActive] = useState<ThaliSlot | null>(null);
  const [meal, setMeal] = useState<Meal>('lunch');
  const [onlyDiet, setOnlyDiet] = useState(true);

  const filtering = diet !== null && diet !== 'non-veg';
  const nameOf = (id: string) => l(DISH_BY_ID[id]?.name ?? FOOD_BY_ID[id]?.name ?? id);
  const tasteName = (tt: Taste) => l(TASTE_BY_ID[tt].name).toLocaleLowerCase();
  const list = (xs: string[]) => new Intl.ListFormat(i18n.language, { type: 'conjunction' }).format(xs);

  const placedIds = THALI_SLOTS.flatMap((s) => (slots[s] ? [slots[s]!] : []));
  const items = [...placedIds, ...extras];
  const energ = items.flatMap((id) => {
    const e = energetics(id);
    return e ? [e] : [];
  });
  const counts = tasteCounts(energ);
  const missing = missingTastes(energ);
  const heat = heatScore(energ);
  const totals = doshaTotals(energ);
  const hits = pairingsFor(items, { meal });
  const target = foodTarget(focus);
  const offDiet = filtering ? placedIds.filter((id) => !suits(DISH_BY_ID[id]!, diet)) : [];

  const place = (slot: ThaliSlot, id: string | null) => setSlots((s) => ({ ...s, [slot]: id ?? undefined }));
  const applyPreset = (id: string) => {
    const p = THALI_PRESETS.find((x) => x.id === id);
    if (!p) return;
    setSlots({ ...p.slots });
    setExtras([]);
    setActive(null);
  };
  const clearAll = () => {
    setSlots({});
    setExtras([]);
    setActive(null);
  };
  const toggleExtra = (id: string) => setExtras((xs) => (xs.includes(id) ? xs.filter((x) => x !== id) : [...xs, id]));

  const onDragStart = (e: DragEvent, id: string) => {
    e.dataTransfer.setData('text/plain', id);
    e.dataTransfer.effectAllowed = 'copy';
  };
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    const d = DISH_BY_ID[e.dataTransfer.getData('text/plain')];
    if (d && (THALI_SLOTS as readonly string[]).includes(d.course)) place(d.course as ThaliSlot, d.id);
  };

  const options = active ? DISHES.filter((d) => d.course === active && (!filtering || !onlyDiet || suits(d, diet))) : [];
  const plateAlt = items.length ? fill(l(THALI_TEXT.plateAlt), { items: list(items.map(nameOf)) }) : l(THALI_TEXT.plateAltEmpty);
  const heatWord = heat.score >= 2 ? THALI_TEXT.leansHot : heat.score <= -2 ? THALI_TEXT.leansCool : THALI_TEXT.balanced;
  const heatMax = Math.max(4, heat.heating + heat.cooling);
  const state = (n: number) => l(n < 0 ? THALI_TEXT.calms : n > 0 ? THALI_TEXT.raises : THALI_TEXT.neutral);

  return (
    <div className="thali-ix">
      <div className="thali-presets">
        <p className="label">{l(THALI_TEXT.start)}</p>
        <div className="chip-row">
          {THALI_PRESETS.map((p) => (
            <button key={p.id} type="button" className="chip chip-btn" onClick={() => applyPreset(p.id)} title={l(p.text)}>
              {l(p.name)}
            </button>
          ))}
          <button type="button" className="chip chip-btn" onClick={clearAll}>
            <Icon name="undo" /> {l(THALI_TEXT.clear)}
          </button>
        </div>
      </div>
      <p className="hint">{l(THALI_TEXT.how)}</p>

      <div className="thali-body">
        <div className="thali-left">
          <div className="thali-plate" role="group" aria-label={plateAlt} onDragOver={(e) => e.preventDefault()} onDrop={onDrop}>
            <svg viewBox="0 0 400 400" aria-hidden="true" focusable="false">
              <circle cx="180" cy="190" r="160" fill="var(--paper-sunk)" stroke="var(--ink)" strokeWidth="2" />
              <circle cx="180" cy="190" r="148" fill="none" stroke="var(--line-strong)" strokeWidth="1.2" />
              <circle cx="180" cy="190" r="62" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="4 5" />
            </svg>
            {THALI_SLOTS.map((slot) => {
              const id = slots[slot];
              const [x, y] = POS[slot];
              const label = id ? fill(l(THALI_TEXT.filledSlot), { slot: l(THALI_SLOT_NAMES[slot]), dish: nameOf(id) }) : fill(l(THALI_TEXT.emptySlot), { slot: l(THALI_SLOT_NAMES[slot]) });
              return (
                <button
                  key={slot}
                  type="button"
                  className={`thali-bowl thali-${slot}${id ? ' filled' : ''}${active === slot ? ' active' : ''}`}
                  style={{ left: `${(x / 400) * 100}%`, top: `${(y / 400) * 100}%` }}
                  aria-label={label}
                  title={label}
                  aria-expanded={active === slot}
                  aria-controls={`${uid}-dishes`}
                  onClick={() => setActive((a) => (a === slot ? null : slot))}
                >
                  <Pie tastes={id ? energetics(id)?.tastes ?? [] : []} />
                  <span className="thali-bowl-name">{l(THALI_SLOT_SHORT[slot])}</span>
                </button>
              );
            })}
          </div>

          <div id={`${uid}-dishes`}>
            {active && (
              <section className="ix-panel thali-dishes">
                <h3 className="ix-panel-title">{fill(l(THALI_TEXT.choosing), { slot: l(THALI_SLOT_NAMES[active]) })}</h3>
                {filtering && (
                  <label className="check thali-diet">
                    <input type="checkbox" checked={onlyDiet} onChange={(e) => setOnlyDiet(e.target.checked)} />
                    <span>{fill(l(THALI_TEXT.onlyDiet), { diet: t(`welcome.diets.${diet}`) })}</span>
                  </label>
                )}
                <div className="chip-row">
                  {options.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      className="chip chip-btn thali-dish"
                      aria-pressed={slots[active] === d.id}
                      draggable
                      onDragStart={(e) => onDragStart(e, d.id)}
                      onClick={() => place(active, d.id)}
                    >
                      <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><TasteGlyph taste={d.tastes[0]!} cx={10} cy={10} r={7} /></svg>
                      {l(d.name)}
                    </button>
                  ))}
                </div>
                <div className="btn-row">
                  {slots[active] && (
                    <button type="button" className="btn btn-secondary" onClick={() => place(active, null)}>
                      <Icon name="trash" /> {l(THALI_TEXT.take)}
                    </button>
                  )}
                  <button type="button" className="btn btn-secondary" onClick={() => setActive(null)}>
                    <Icon name="check" /> {l(THALI_TEXT.done)}
                  </button>
                </div>
              </section>
            )}
          </div>

          <fieldset className="thali-extras">
            <legend className="label">{l(THALI_TEXT.extras)}</legend>
            {THALI_EXTRAS.map((x) => (
              <label key={x.id} className="check">
                <input type="checkbox" checked={extras.includes(x.id)} onChange={() => toggleExtra(x.id)} />
                <span>{l(x.name)}</span>
              </label>
            ))}
          </fieldset>
          {offDiet.length > 0 && <p className="hint thali-offdiet">{fill(l(THALI_TEXT.notDiet), { dishes: list(offDiet.map(nameOf)) })}</p>}
        </div>

        <div className="thali-right" aria-live="polite">
          {!items.length && <p className="hint">{l(THALI_TEXT.emptyThali)}</p>}

          <section className="thali-read">
            <h3 className="label">{l(THALI_TEXT.tastes)}</h3>
            <ul className="thali-tastes">
              {TASTE_CARDS.map((c) => (
                <li key={c.id} className={`t-${c.id}${counts[c.id] ? ' on' : ''}`}>
                  <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><TasteGlyph taste={c.id} cx={10} cy={10} r={7.5} /></svg>
                  <span>{l(c.name)}</span>
                  {counts[c.id] > 0 ? <b>{counts[c.id]}</b> : <Icon name="cross" />}
                </li>
              ))}
            </ul>
            {items.length > 0 && (
              <p className={missing.length ? 'thali-missing' : 'thali-all'}>
                {missing.length ? fill(l(THALI_TEXT.missing), { tastes: list(missing.map(tasteName)) }) : l(THALI_TEXT.allSix)}
              </p>
            )}
          </section>

          <section className="thali-read">
            <h3 className="label">{l(THALI_TEXT.heat)}</h3>
            <div className="heat-track" role="img" aria-label={`${l(heatWord)}. ${fill(l(THALI_TEXT.heatCount), { hot: heat.heating, cool: heat.cooling })}`}>
              <span className="heat-mid" />
              <span className="heat-cool" style={{ width: `${(heat.cooling / heatMax) * 50}%` }} />
              <span className="heat-hot" style={{ width: `${(heat.heating / heatMax) * 50}%` }} />
            </div>
            <p className="heat-words">
              <span><Icon name="moon" /> {heat.cooling}</span>
              <b>{l(heatWord)}</b>
              <span>{heat.heating} <Icon name="sun" /></span>
            </p>
          </section>

          <section className="thali-read">
            <h3 className="label">{l(THALI_TEXT.doshas)}</h3>
            <div className="calm-meters">
              {DOSHAS.map((d) => (
                <CalmMeter
                  key={d}
                  dosha={d}
                  value={totals[d]}
                  max={8}
                  mine={target.includes(d) ? l(THALI_TEXT.yours) : undefined}
                  label={fill(l(THALI_TEXT.meterLabel), { dosha: t(`dosha.${d}`), state: state(totals[d]), n: totals[d] })}
                />
              ))}
            </div>
            <p className="hint">{l(THALI_TEXT.model)}</p>
          </section>

          <section className="thali-read">
            <h3 className="label">{l(THALI_TEXT.pairings)}</h3>
            <Segmented label={l(THALI_TEXT.meal)} value={meal} options={[{ value: 'lunch', label: l(THALI_TEXT.lunch) }, { value: 'dinner', label: l(THALI_TEXT.dinner) }]} onChange={setMeal} />
            {hits.length === 0 ? (
              items.length > 0 && <p className="thali-all">{l(THALI_TEXT.noPairings)}</p>
            ) : (
              <ul className="thali-hits">
                {hits.map((h) => (
                  <li key={h.pairing.id} className={h.pairing.verdict === 'traditionally-avoided' ? 'avoid' : 'easy'}>
                    <p className="thali-hit-head">
                      <span className="thali-verdict">{l(h.pairing.verdict === 'traditionally-avoided' ? THALI_TEXT.avoided : THALI_TEXT.goEasy)}</span>
                      <b>
                        {h.foods.length > 1
                          ? fill(l(THALI_TEXT.between), { a: nameOf(h.foods[0]!), b: nameOf(h.foods[1]!) })
                          : `${nameOf(h.foods[0]!)}${h.pairing.condition ? `, ${l(h.pairing.condition)}` : ''}`}
                      </b>
                    </p>
                    <p>{l(h.pairing.why)}</p>
                    <p><b>{l(THALI_TEXT.instead)}</b> {l(h.pairing.alternative)}</p>
                    <Tags tags={h.pairing.tags} />
                  </li>
                ))}
              </ul>
            )}
            <p className="hint">{l(THALI_TEXT.research)}</p>
          </section>
        </div>
      </div>
    </div>
  );
}
