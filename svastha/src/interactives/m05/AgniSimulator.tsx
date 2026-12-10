/**
 * 5.2 Digestive fire simulator: set up a meal (how much, what kind, how warm, when, in what mood, with which
 * extras) and watch the fire under the pot respond. The tendencies start from the learner's constitution when there
 * is one. Every push is explained, and the result names up to three changes that would help most. Also used on its
 * own as a practice tool.
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AGNI_HABITS, AGNI_INPUTS, AGNI_PRESETS, AGNI_RULE_TEXT, AGNI_SIM_TEXT, AGNI_STATES, type AgniPreset } from '@/content/visuals/m05';
import { AMA_LIMIT, DEFAULT_INPUTS, simulateAgni, TENDENCIES, TENDENCY_DOSHA, TENDENCY_LIMIT, type AgniInputs, type Effect } from '@/engine/agni';
import { typeName } from '@/engine/scoring';
import { AGNI_FLAME, Flame } from '@/art/flame';
import { useL, useSanskrit } from '@/app/hooks';
import { useProfile } from '@/store/profile';
import { Icon } from '@/ui/Icon';
import { Tags } from '@/ui/kit';
import { useDoshaNames } from '../m04/ResultView';
import { withStop } from '@/i18n/hindi';

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => vars[k] ?? '');
const TENDENCY_MAX = 6;
const AMA_MAX = 9;

function Pot({ state, ama }: { state: keyof typeof AGNI_FLAME; ama: number }) {
  const shape = AGNI_FLAME[state];
  const film = Math.min(ama / 8, 0.9);
  const flicker = state === 'vishama' ? 'flicker flicker-irregular' : state === 'tikshna' ? 'flicker flicker-fast' : state === 'manda' ? 'flicker flicker-slow' : 'flicker';
  return (
    <svg className="agni-pot" viewBox="0 0 200 170" aria-hidden="true" focusable="false">
      <path d="M30 160H170" stroke="var(--ink)" strokeWidth="1.4" />
      <path d="M56 160V132M144 160V132" stroke="var(--ink)" strokeWidth="1.4" />
      <g transform={shape.skew ? `translate(100 156) skewX(${shape.skew}) translate(-100 -156)` : undefined}>
        <Flame x={100} y={156} height={shape.height * 0.9} width={shape.width * 1.1} outer={shape.outer} className={flicker} />
      </g>
      <path d="M44 66h112l-8 44c-2 10-10 16-20 16H72c-10 0-18-6-20-16Z" fill="var(--sandal-tint)" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M50 76h100" stroke="var(--sandal-strong)" strokeWidth="1" />
      {/* The ama film: a dull, sticky layer that thickens as ama builds. */}
      <path d="M52 72c10 6 22-4 34 2s22 6 32 0 22-4 30 2l-3 18c-12 6-22-2-32 2s-24 6-34 0-18-2-24 2Z" fill="var(--ink-subtle)" opacity={film.toFixed(2)} />
      <ellipse cx="100" cy="66" rx="56" ry="8" fill="var(--sandal)" stroke="var(--ink)" strokeWidth="1.4" />
      {state === 'manda' && <path d="M86 50c-6-6 6-10 0-16M112 48c-6-6 6-10 0-16" fill="none" stroke="var(--ink-subtle)" strokeWidth="1.3" strokeLinecap="round" />}
    </svg>
  );
}

function Bar({ label, value, max, limit, tone, limitText }: { label: string; value: number; max: number; limit: number; tone: string; limitText: string }) {
  const pct = Math.min(value / max, 1) * 100;
  return (
    <div className="agni-bar">
      <div className="agni-bar-head">
        <span>{label}</span>
        <span className="agni-bar-value">{value.toFixed(1)}</span>
      </div>
      <div className="agni-bar-track" role="img" aria-label={`${withStop(`${label}: ${value.toFixed(1)}`)} ${limitText}`}>
        {pct > 0 && <div className="agni-bar-fill" style={{ width: `${pct.toFixed(1)}%`, background: tone }} />}
        <div className="agni-bar-limit" style={{ left: `${((limit / max) * 100).toFixed(1)}%` }} />
      </div>
    </div>
  );
}

export default function AgniSimulator() {
  const { t } = useTranslation();
  const l = useL();
  const names = useDoshaNames();
  const { sa, lang, className: saClass } = useSanskrit();
  const results = useProfile((s) => s.results);
  const base = results.prakriti ?? results.quick;
  const [inputs, setInputs] = useState<AgniInputs>(DEFAULT_INPUTS);
  const [useMine, setUseMine] = useState(true);
  const mine = base && useMine ? base.percent : undefined;
  const r = simulateAgni(inputs, mine);
  const stateName = (s: keyof typeof AGNI_STATES) => l(AGNI_STATES[s].name);
  const shown = r.states.length > 1 ? fill(l(AGNI_SIM_TEXT.tie), { a: stateName(r.states[0]!), b: stateName(r.states[1]!) }) : stateName(r.state);
  const info = AGNI_STATES[r.state];

  const effectText = (e: Effect) =>
    (Object.entries(e) as [keyof Effect, number][])
      .map(([k, v]) => `${k === 'ama' ? l(AGNI_SIM_TEXT.ama) : stateName(k)} ${v > 0 ? '+' : '−'}${Math.abs(v)}`)
      .join(' · ');

  const presetInputs = (p: AgniPreset): AgniInputs => ({ ...DEFAULT_INPUTS, ...p.inputs });
  const isPreset = (p: AgniPreset) => (Object.keys(inputs) as (keyof AgniInputs)[]).every((k) => inputs[k] === presetInputs(p)[k]);

  return (
    <div className="agni-ix">
      <div className="sim-presets">
        <span className="label">{l(AGNI_SIM_TEXT.presets)}</span>
        <div className="chip-row">
          {AGNI_PRESETS.map((p) => (
            <button key={p.id} type="button" className="chip chip-btn" aria-pressed={isPreset(p)} onClick={() => setInputs(presetInputs(p))}>{l(p.label)}</button>
          ))}
          <button type="button" className="chip chip-btn" onClick={() => setInputs(DEFAULT_INPUTS)}><Icon name="undo" className="icon-sm" /> {l(AGNI_SIM_TEXT.reset)}</button>
        </div>
      </div>

      <h3 className="label agni-sub">{l(AGNI_SIM_TEXT.meal)}</h3>
      <div className="sim-inputs">
        {AGNI_INPUTS.map((input) => (
          <div className="field" key={input.id}>
            <label htmlFor={`agni-${input.id}`}>{l(input.label)}</label>
            <select className="select" id={`agni-${input.id}`} value={inputs[input.id]} onChange={(e) => setInputs({ ...inputs, [input.id]: e.target.value })}>
              {input.options.map((o) => <option key={o.id} value={o.id}>{l(o.label)}</option>)}
            </select>
          </div>
        ))}
      </div>
      <fieldset className="agni-extras">
        <legend className="label">{l(AGNI_SIM_TEXT.extras)}</legend>
        {AGNI_HABITS.map((h) => (
          <label key={h.id} className="check">
            <input type="checkbox" checked={inputs[h.id]} onChange={(e) => setInputs({ ...inputs, [h.id]: e.target.checked })} />
            <span>{l(h.label)}</span>
          </label>
        ))}
      </fieldset>
      {base ? (
        <label className="check agni-mine">
          <input type="checkbox" checked={useMine} onChange={(e) => setUseMine(e.target.checked)} />
          <span>{l(AGNI_SIM_TEXT.useMine)}</span>
        </label>
      ) : null}
      <p className="hint">{mine && base ? fill(l(AGNI_SIM_TEXT.startMine), { type: typeName(base.type, base.order, names) }) : l(AGNI_SIM_TEXT.startLevel)}</p>

      <section className={`agni-result agni-${r.state}`} aria-labelledby="agni-result-head">
        <h3 id="agni-result-head" className="label">{l(AGNI_SIM_TEXT.result)}</h3>
        <div className="agni-result-body">
          <Pot state={r.state} ama={r.scores.ama} />
          <div className="agni-state">
            <p className="agni-state-name" aria-live="polite">
              <strong>{shown}</strong>{' '}
              <i className={saClass} lang={lang}>{sa(info.sa, shown)}</i>
            </p>
            {info.dosha && <p className="agni-dosha">{l(info.dosha)}</p>}
            <p className="agni-feel">{l(info.feel)}</p>
          </div>
        </div>
        <div className="agni-bars">
          {TENDENCIES.map((k) => (
            <Bar key={k} label={`${stateName(k)} · ${t(`dosha.${TENDENCY_DOSHA[k]}`)}`} value={r.scores[k]} max={TENDENCY_MAX} limit={TENDENCY_LIMIT} tone={`var(--${TENDENCY_DOSHA[k]})`} limitText={l(AGNI_SIM_TEXT.limit)} />
          ))}
          <Bar label={l(AGNI_SIM_TEXT.ama)} value={r.scores.ama} max={AMA_MAX} limit={AMA_LIMIT} tone="var(--ink-subtle)" limitText={l(AGNI_SIM_TEXT.limit)} />
          <p className="hint agni-limit-note"><span className="agni-limit-key" aria-hidden="true" /> {l(AGNI_SIM_TEXT.limit)}</p>
        </div>
      </section>

      <div className="agni-lists">
        <section>
          <h3 className="label">{l(AGNI_SIM_TEXT.helps)}</h3>
          {r.tips.length ? (
            <ol className="agni-tips">
              {r.tips.map((id) => <li key={id}><strong>{l(AGNI_RULE_TEXT[id].label)}:</strong> {l(AGNI_RULE_TEXT[id].tip ?? AGNI_RULE_TEXT[id].why)}</li>)}
            </ol>
          ) : (
            <p className="muted">{l(AGNI_SIM_TEXT.allGood)}</p>
          )}
        </section>
        <section>
          <h3 className="label">{l(AGNI_SIM_TEXT.moved)}</h3>
          <ul className="agni-moved">
            {r.fired.map((f) => (
              <li key={f.id}>
                <p><strong>{l(AGNI_RULE_TEXT[f.id].label)}</strong> <span className="agni-effect">{effectText(f.add)}</span></p>
                <p>{l(AGNI_RULE_TEXT[f.id].why)}</p>
                <Tags tags={AGNI_RULE_TEXT[f.id].tags} />
              </li>
            ))}
          </ul>
        </section>
      </div>
      <p className="hint sim-model">{l(AGNI_SIM_TEXT.model)}</p>
    </div>
  );
}
