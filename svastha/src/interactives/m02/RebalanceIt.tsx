/**
 * 2.3 Rebalance It: a scenario's qualities tip a scale. Choose remedies: opposite qualities answer the scenario's
 * and bring the scale level; like qualities add weight. Each choice explains itself.
 */
import { useState } from 'react';
import { OPPOSITE, QUALITY_BY_ID, REBALANCE_TEXT, SCENARIOS, type GunaId } from '@/content/visuals/m02';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { remedyEffect, weigh } from './logic';

const ARM = 110, PIVOT = { x: 150, y: 46 };

function Pan({ x, y, weights, fill }: { x: number; y: number; weights: number; fill: string }) {
  return (
    <g>
      <path d={`M${x} ${y}L${x - 27} ${y + 40}M${x} ${y}L${x + 27} ${y + 40}`} stroke="var(--ink-muted)" strokeWidth="1.2" />
      {Array.from({ length: weights }, (_, k) => (
        <circle key={k} cx={x - 20 + (k % 5) * 10} cy={y + 35 - Math.floor(k / 5) * 9} r="4.6" fill={fill} stroke="var(--ink)" strokeWidth="1.1" />
      ))}
      <path d={`M${x - 32} ${y + 40}Q${x} ${y + 60} ${x + 32} ${y + 40}Z`} fill="var(--sandal)" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
    </g>
  );
}

export default function RebalanceIt() {
  const l = useL();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<ReadonlySet<string>>(() => new Set());
  const [last, setLast] = useState<string | null>(null);
  const scenario = SCENARIOS[idx]!;
  const { countered, added, tilt } = weigh(scenario, picked);
  const level = tilt === 0;
  const status = level ? l(REBALANCE_TEXT.level) : l(REBALANCE_TEXT.tipped).replace('{{n}}', String(tilt));
  const lastRemedy = scenario.remedies.find((r) => r.id === last);
  const effect = lastRemedy ? remedyEffect(scenario, lastRemedy.qualities) : 'neutral';

  const rad = (Math.min(tilt, 6) * 3.5 * Math.PI) / 180;
  const left = { x: PIVOT.x - ARM * Math.cos(rad), y: PIVOT.y + ARM * Math.sin(rad) };
  const right = { x: PIVOT.x + ARM * Math.cos(rad), y: PIVOT.y - ARM * Math.sin(rad) };

  const go = (i: number) => {
    setIdx(i);
    setPicked(new Set());
    setLast(null);
  };
  const toggle = (id: string) => {
    const next = new Set(picked);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setPicked(next);
    setLast(id);
  };
  const addedClass = (q: GunaId) => (scenario.qualities.includes(q) ? 'chip-weight' : scenario.qualities.includes(OPPOSITE[q]) ? 'chip-balanced' : '');

  return (
    <div className="rebalance-ix">
      <div className="field">
        <label htmlFor="rb-scenario">{l(REBALANCE_TEXT.scenario)}</label>
        <select className="select" id="rb-scenario" value={idx} onChange={(e) => go(Number(e.target.value))}>
          {SCENARIOS.map((s, i) => <option key={s.id} value={i}>{l(s.title)}</option>)}
        </select>
      </div>

      <svg className="scale-svg" viewBox="0 0 300 160" role="img" aria-label={status}>
        <path d="M118 152h64l-8-8h-48Z" fill="var(--sandal)" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
        <path d={`M150 ${PIVOT.y}V144`} stroke="var(--ink)" strokeWidth="3" />
        <path d={`M${left.x} ${left.y}L${right.x} ${right.y}`} stroke="var(--ink)" strokeWidth="7" strokeLinecap="round" className="scale-beam" />
        <path d={`M${left.x} ${left.y}L${right.x} ${right.y}`} stroke="var(--sandal-strong)" strokeWidth="4" strokeLinecap="round" className="scale-beam" />
        <circle cx={PIVOT.x} cy={PIVOT.y} r="5" fill={level ? 'var(--neem)' : 'var(--turmeric)'} stroke="var(--ink)" strokeWidth="1.4" />
        <Pan x={left.x} y={left.y} weights={tilt} fill="var(--kumkum-tint)" />
        <Pan x={right.x} y={right.y} weights={countered.length} fill="var(--neem-tint)" />
      </svg>

      <div className="rebalance-sides">
        <div>
          <h2 className="label">{l(REBALANCE_TEXT.brings)}</h2>
          <ul className="chip-list">
            {scenario.qualities.map((q) => {
              const done = countered.includes(q);
              return (
                <li key={q} className={`chip ${done ? 'chip-balanced' : 'chip-weight'}`}>
                  {l(QUALITY_BY_ID[q].name)}
                  {done && <Icon name="check" className="icon-sm" label={l(REBALANCE_TEXT.balanced)} />}
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <h2 className="label">{l(REBALANCE_TEXT.added)}</h2>
          {added.length ? (
            <ul className="chip-list">
              {added.map((q) => <li key={q} className={`chip ${addedClass(q)}`}>{l(QUALITY_BY_ID[q].name)}</li>)}
            </ul>
          ) : (
            <p className="muted">{l(REBALANCE_TEXT.nothingAdded)}</p>
          )}
        </div>
      </div>

      <h2 className="label rebalance-q">{l(REBALANCE_TEXT.remedies)}</h2>
      <p className="hint">{l(REBALANCE_TEXT.choose)}</p>
      <ul className="choice-list">
        {scenario.remedies.map((r) => (
          <li key={r.id}>
            <button type="button" className="choice-btn" aria-pressed={picked.has(r.id)} onClick={() => toggle(r.id)}>
              <Icon name={picked.has(r.id) ? 'check' : 'plus'} className="icon-sm" />
              <span>{l(r.label)}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className={`ix-panel rebalance-panel${level ? ' is-level' : ''}`} aria-live="polite">
        <p className="rebalance-status"><strong>{status}</strong></p>
        {lastRemedy ? (
          <p>
            {effect !== 'neutral' && <span className={`verdict verdict-${effect}`}>{l(effect === 'adds' ? REBALANCE_TEXT.adds : REBALANCE_TEXT.balances)}</span>}{' '}
            <strong>{l(lastRemedy.label)}</strong>: {l(lastRemedy.why)}
          </p>
        ) : (
          <p className="muted">{l(REBALANCE_TEXT.start)}</p>
        )}
      </div>
      <div className="btn-row ix-tools">
        {level && <button type="button" className="btn btn-primary" onClick={() => go((idx + 1) % SCENARIOS.length)}>{l(REBALANCE_TEXT.next)} <Icon name="right" /></button>}
        <button type="button" className="btn btn-quiet" onClick={() => go(idx)} disabled={!picked.size}>{l(REBALANCE_TEXT.reset)}</button>
      </div>
    </div>
  );
}
