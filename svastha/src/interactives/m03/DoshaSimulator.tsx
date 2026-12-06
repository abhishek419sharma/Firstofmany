/**
 * 3.5 Dosha Balance Simulator: set the season, the hour, the weather, food, sleep, mood, exercise and travel, and
 * watch the three doshas respond, with the reason for every push. Also used on its own as a practice tool.
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Season } from '@/content/schema';
import { SIM_INPUTS, SIM_PRESETS, SIM_SEASON_WHY, SIM_TEXT, type SimPreset } from '@/content/visuals/m03';
import { SIX_SEASONS } from '@/content/time/seasons';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { defaultChoices, DOSHAS, levelOf, meterFill, simulate, type Choices } from './simulate';

export default function DoshaSimulator() {
  const { t } = useTranslation();
  const l = useL();
  const [season, setSeason] = useState<Season | null>(null);
  const [choices, setChoices] = useState<Choices>(defaultChoices);
  const [why, setWhy] = useState<string | null>(null);
  const state = simulate(season, choices);

  const changeSeason = (value: string) => {
    const s = (value || null) as Season | null;
    setSeason(s);
    setWhy(s ? l(SIM_SEASON_WHY[s]) : l(SIM_TEXT.noSeasonWhy));
  };
  const change = (input: string, value: string) => {
    setChoices({ ...choices, [input]: value });
    const option = SIM_INPUTS.find((i) => i.id === input)?.options.find((o) => o.id === value);
    setWhy(option ? l(option.why) : null);
  };
  const apply = (p: SimPreset) => {
    setSeason(p.season ?? null);
    setChoices({ ...defaultChoices(), ...p.choices });
    setWhy(l(SIM_TEXT.presetWhy).replace('{{day}}', l(p.label)));
  };
  const reset = () => {
    setSeason(null);
    setChoices(defaultChoices());
    setWhy(null);
  };

  return (
    <div className="sim-ix">
      <div className="sim-presets">
        <span className="label">{l(SIM_TEXT.presets)}</span>
        <div className="chip-row">
          {SIM_PRESETS.map((p) => (
            <button key={p.id} type="button" className="chip chip-btn" onClick={() => apply(p)}>{l(p.label)}</button>
          ))}
          <button type="button" className="chip chip-btn" onClick={reset}><Icon name="undo" className="icon-sm" /> {l(SIM_TEXT.reset)}</button>
        </div>
      </div>

      <div className="sim-inputs">
        <div className="field">
          <label htmlFor="sim-season">{l(SIM_TEXT.season)}</label>
          <select className="select" id="sim-season" value={season ?? ''} onChange={(e) => changeSeason(e.target.value)}>
            <option value="">{l(SIM_TEXT.noSeason)}</option>
            {SIX_SEASONS.map((s) => <option key={s.id} value={s.id}>{l(s.english)}</option>)}
          </select>
        </div>
        {SIM_INPUTS.map((input) => (
          <div className="field" key={input.id}>
            <label htmlFor={`sim-${input.id}`}>{l(input.label)}</label>
            <select className="select" id={`sim-${input.id}`} value={choices[input.id] ?? input.options[0]!.id} onChange={(e) => change(input.id, e.target.value)}>
              {input.options.map((o) => <option key={o.id} value={o.id}>{l(o.label)}</option>)}
            </select>
          </div>
        ))}
      </div>

      <p className="sim-why" aria-live="polite">
        {why ? <><strong>{l(SIM_TEXT.why)}:</strong> {why}</> : <span className="muted">{l(SIM_TEXT.start)}</span>}
      </p>

      <h2 className="label sim-meters-title">{l(SIM_TEXT.meters)}</h2>
      <div className="sim-meters">
        {DOSHAS.map((d) => {
          const s = state[d];
          const level = levelOf(s.total);
          return (
            <section key={d} className={`meter d-${d} meter-${level}`} aria-labelledby={`meter-${d}`}>
              <h3 id={`meter-${d}`} className="meter-head">
                <Icon name={d} className="icon-md" />
                <span>{t(`dosha.${d}`)}</span>
                <span className="meter-level">{l(SIM_TEXT.levels[level]!)}</span>
              </h3>
              <div className="meter-track" aria-hidden="true">
                <div className="meter-fill" style={{ width: `${(meterFill(s.total) * 100).toFixed(1)}%` }} />
              </div>
              <p className="label meter-sub">{l(SIM_TEXT.contributions)}</p>
              {s.pushes.length ? (
                <ul className="meter-pushes">
                  {s.pushes.map((p) => (
                    <li key={p.input}>
                      <span className={`push-amt ${p.amount > 0 ? 'up' : 'down'}`}>{p.amount > 0 ? `+${p.amount}` : `−${-p.amount}`}</span>
                      <span><strong>{l(p.label)}</strong> · {l(p.why)}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="muted meter-none">{l(SIM_TEXT.nothing)}</p>
              )}
            </section>
          );
        })}
      </div>
      <p className="hint sim-model">{l(SIM_TEXT.model)}</p>
    </div>
  );
}
