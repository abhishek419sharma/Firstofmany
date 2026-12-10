/**
 * 8.4 Journey of a food: follow a food a stage at a time, from taste on the tongue, through potency during digestion,
 * to its after-effect, and see where it follows the rule of thumb and where it breaks it. The energetics come from
 * the food database. A second panel sets out Charaka's two plants that differ only by prabhava.
 */
import { useState } from 'react';
import { FOOD_BY_ID, type Food } from '@/content/foods';
import { JOURNEY_FOODS, JOURNEY_STAGES, JOURNEY_TEXT, PRABHAVA_PAIR, TASTE_BY_ID } from '@/content/visuals/m08';
import { vipakaByTaste, viryaByTaste } from '@/engine/food';
import { useL, useReducedMotion, useSanskrit } from '@/app/hooks';
import { TASTE_TONE, TasteGlyph } from '@/art/tastes';
import { Icon } from '@/ui/Icon';
import { fill } from './shared';
import { withStop } from '@/i18n/hindi';

const NODE_X = [48, 160, 272];

export default function FoodJourney() {
  const l = useL();
  const { sa, lang, className: saClass } = useSanskrit();
  const reduce = useReducedMotion();
  const [foodId, setFoodId] = useState(JOURNEY_FOODS[0]!.id);
  const [stage, setStage] = useState(0);
  const [compare, setCompare] = useState(false);
  const food = FOOD_BY_ID[foodId] as Food;
  const entry = JOURNEY_FOODS.find((j) => j.id === foodId)!;
  const first = food.tastes[0]!;
  const ruleVirya = viryaByTaste(first);
  const ruleVipaka = vipakaByTaste(first);
  const breaksVirya = food.virya !== ruleVirya;
  const breaksVipaka = food.vipaka !== ruleVipaka;
  const tasteName = (t: typeof first) => l(TASTE_BY_ID[t].name).toLocaleLowerCase();
  const viryaLabel = l(
    food.virya === 'heating' ? (food.strong ? JOURNEY_TEXT.stronglyHeating : JOURNEY_TEXT.heating) : food.strong ? JOURNEY_TEXT.stronglyCooling : JOURNEY_TEXT.cooling,
  );
  const tastes = food.tastes.map(tasteName).join(', ');
  const values = [tastes.charAt(0).toLocaleUpperCase() + tastes.slice(1), viryaLabel, l(JOURNEY_TEXT.vipakaName[food.vipaka])];
  /** Short labels for the track: the first taste, heating or cooling, and the after-effect. */
  const track = [l(TASTE_BY_ID[first].name), l(food.virya === 'heating' ? JOURNEY_TEXT.heating : JOURNEY_TEXT.cooling), l(TASTE_BY_ID[food.vipaka].name)];
  const s = JOURNEY_STAGES[stage]!;
  const pick = (id: string) => {
    setFoodId(id);
    setStage(0);
  };
  const alt = fill(l(JOURNEY_TEXT.trackAlt), { food: l(food.name), n: stage + 1, stage: l(s.name) });

  return (
    <div className="journey-ix">
      <div className="chip-row" role="group" aria-label={l(JOURNEY_TEXT.food)}>
        {JOURNEY_FOODS.map((j) => (
          <button key={j.id} type="button" className="chip chip-btn" aria-pressed={j.id === foodId} onClick={() => pick(j.id)}>
            {l(FOOD_BY_ID[j.id]!.name)}
          </button>
        ))}
      </div>

      <svg className="journey-svg" viewBox="0 0 320 120" role="img" aria-label={alt}>
        <path d={`M${NODE_X[0]} 44H${NODE_X[2]}`} stroke="var(--line-strong)" strokeWidth="3" strokeDasharray="2 6" strokeLinecap="round" />
        <path d={`M${NODE_X[0]} 44H${NODE_X[stage]}`} stroke={TASTE_TONE[first].edge} strokeWidth="3" strokeLinecap="round" style={{ transition: reduce ? 'none' : 'all .45s var(--ease)' }} />
        {JOURNEY_STAGES.map((st, k) => (
          <g key={st.id}>
            <circle cx={NODE_X[k]} cy="44" r="15" fill={k <= stage ? 'var(--surface)' : 'var(--paper-sunk)'} stroke="var(--ink)" strokeWidth="1.4" />
            <text x={NODE_X[k]} y="49" textAnchor="middle" className="journey-num">{k + 1}</text>
            <text x={NODE_X[k]} y="80" textAnchor="middle" className="journey-stage">{l(st.name)}</text>
            <text x={NODE_X[k]} y="98" textAnchor="middle" className={`journey-value${k <= stage ? '' : ' hidden'}`}>{k <= stage ? track[k] : '?'}</text>
          </g>
        ))}
        <g style={{ transform: `translateX(${NODE_X[stage]! - NODE_X[0]!}px)`, transition: reduce ? 'none' : 'transform .45s var(--ease)' }}>
          <circle cx={NODE_X[0]} cy="16" r="12" fill={TASTE_TONE[first].fill} stroke={TASTE_TONE[first].edge} strokeWidth="1.4" />
          <TasteGlyph taste={first} cx={NODE_X[0]!} cy={16} r={7} />
        </g>
      </svg>

      <section className="ix-panel journey-panel" aria-live="polite">
        <p className="label">{fill(l(JOURNEY_TEXT.stage), { n: stage + 1, total: JOURNEY_STAGES.length, stage: l(s.name) })}</p>
        <h3 className="ix-panel-title">
          {values[stage]} <i className={saClass} lang={lang}>{sa(s.sa)}</i>
        </h3>
        <p className="journey-when">{withStop(l(s.when))} {l(s.text)}</p>
        {stage === 0 && (
          <>
            <ul className="chip-list">
              {food.tastes.map((t) => (
                <li key={t}><span className={`chip t-${t} taste-chip`}>{l(TASTE_BY_ID[t].name)}</span></li>
              ))}
            </ul>
            <p>{fill(l(JOURNEY_TEXT.rule), { taste: tasteName(first), virya: l(ruleVirya === 'heating' ? JOURNEY_TEXT.heating : JOURNEY_TEXT.cooling).toLocaleLowerCase(), vipaka: tasteName(ruleVipaka) })}</p>
          </>
        )}
        {stage === 1 && (
          <>
            <p>{l(JOURNEY_TEXT.viryaDoes[food.virya])}</p>
            <p className={`journey-rule ${breaksVirya ? 'breaks' : 'holds'}`}>
              <Icon name={breaksVirya ? 'star' : 'check'} /> {l(breaksVirya ? JOURNEY_TEXT.breaksVirya : JOURNEY_TEXT.ruleHolds)}
            </p>
          </>
        )}
        {stage === 2 && (
          <>
            <p>{l(JOURNEY_TEXT.vipakaDoes[food.vipaka])}</p>
            <p className={`journey-rule ${breaksVipaka ? 'breaks' : 'holds'}`}>
              <Icon name={breaksVipaka ? 'star' : 'check'} /> {l(breaksVipaka ? JOURNEY_TEXT.breaksVipaka : JOURNEY_TEXT.ruleHolds)}
            </p>
            <p className="journey-note">{l(entry.note)}</p>
          </>
        )}
        <div className="btn-row">
          <button type="button" className="btn btn-secondary" onClick={() => setStage((k) => k - 1)} disabled={stage === 0}>
            <Icon name="left" /> {l(JOURNEY_TEXT.back)}
          </button>
          {stage < 2 ? (
            <button type="button" className="btn btn-primary" onClick={() => setStage((k) => k + 1)}>
              {l(JOURNEY_TEXT.next)} <Icon name="right" />
            </button>
          ) : (
            <button type="button" className="btn btn-secondary" onClick={() => setStage(0)}>
              <Icon name="undo" /> {l(JOURNEY_TEXT.restart)}
            </button>
          )}
        </div>
      </section>
      <p className="hint">{l(JOURNEY_TEXT.source)}</p>

      <button type="button" className="btn btn-secondary journey-compare" aria-expanded={compare} onClick={() => setCompare((c) => !c)}>
        <Icon name="scale" /> {l(compare ? PRABHAVA_PAIR.hide : PRABHAVA_PAIR.show)}
      </button>
      {compare && (
        <section className="ix-panel prabhava-panel">
          <h3 className="ix-panel-title">{l(PRABHAVA_PAIR.title)}</h3>
          <table className="prabhava-table">
            <thead>
              <tr>
                <td />
                {PRABHAVA_PAIR.plants.map((p) => (
                  <th key={p.id} scope="col">
                    {l(p.name)} <i className={saClass} lang={lang}>{sa(p.sa, l(p.name))}</i>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(['taste', 'potency', 'after'] as const).map((row) => (
                <tr key={row}>
                  <th scope="row">{l(PRABHAVA_PAIR.rows[row])}</th>
                  <td>{l(PRABHAVA_PAIR.values[row])}</td>
                  <td>{l(PRABHAVA_PAIR.values[row])}</td>
                </tr>
              ))}
              <tr className="prabhava-diff">
                <th scope="row">{l(PRABHAVA_PAIR.rows.action)}</th>
                {PRABHAVA_PAIR.plants.map((p) => <td key={p.id}><b>{l(p.action)}</b></td>)}
              </tr>
            </tbody>
          </table>
          <p>{l(PRABHAVA_PAIR.text)}</p>
          <p className="hint"><Icon name="alert" /> {l(PRABHAVA_PAIR.safety)}</p>
        </section>
      )}
    </div>
  );
}
