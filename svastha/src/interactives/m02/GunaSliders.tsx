/**
 * 2.2 Guna Sliders: one slider for each of the ten pairs of opposite qualities. Push a few towards one side and the
 * panel finds the closest food, weather and feeling (heavy + cold + oily + smooth finds ice cream).
 */
import { useState } from 'react';
import { GUNA_KINDS, GUNA_PAIRS, GUNA_PRESET, GUNA_SLIDERS_TEXT, QUALITY_BY_ID, type GunaId, type GunaMatch } from '@/content/visuals/m02';
import { useL } from '@/app/hooks';
import { closestMatch } from './logic';

type Pos = -1 | 0 | 1;
const KINDS: GunaMatch['kind'][] = ['food', 'weather', 'feeling'];
const neutral = (): Pos[] => GUNA_PAIRS.map(() => 0);

export default function GunaSliders() {
  const l = useL();
  const [pos, setPos] = useState<Pos[]>(neutral);
  const selected: GunaId[] = GUNA_PAIRS.flatMap((p, i) => (pos[i] === -1 ? [p.left.id] : pos[i] === 1 ? [p.right.id] : []));
  const results = KINDS.map((kind) => ({ kind, found: closestMatch(selected, kind) }));
  const any = results.some((r) => r.found);

  const preset = () => setPos(GUNA_PAIRS.map((p) => (GUNA_PRESET.includes(p.left.id) ? -1 : GUNA_PRESET.includes(p.right.id) ? 1 : 0)));

  return (
    <div className="guna-ix">
      <div className="btn-row ix-tools">
        <button type="button" className="btn btn-secondary" onClick={preset}>{l(GUNA_SLIDERS_TEXT.preset)}</button>
        <button type="button" className="btn btn-quiet" onClick={() => setPos(neutral())} disabled={!selected.length}>{l(GUNA_SLIDERS_TEXT.reset)}</button>
      </div>
      <div className="gs-list">
        {GUNA_PAIRS.map((p, i) => {
          const v = pos[i]!;
          const left = l(p.left.name), right = l(p.right.name);
          return (
            <div className="gs-row" key={p.left.id}>
              <span className={`gs-end${v === -1 ? ' on' : ''}`} aria-hidden="true">{left}</span>
              <input
                type="range" min={-1} max={1} step={1}
                value={v}
                aria-label={l(GUNA_SLIDERS_TEXT.pair).replace('{{left}}', left).replace('{{right}}', right)}
                aria-valuetext={v === -1 ? left : v === 1 ? right : l(GUNA_SLIDERS_TEXT.neither)}
                onChange={(e) => setPos(pos.map((x, j) => (j === i ? (Number(e.target.value) as Pos) : x)))}
              />
              <span className={`gs-end gs-end-right${v === 1 ? ' on' : ''}`} aria-hidden="true">{right}</span>
            </div>
          );
        })}
      </div>
      <div className="ix-panel" aria-live="polite">
        <h2 className="ix-panel-title">{l(GUNA_SLIDERS_TEXT.closest)}</h2>
        {!selected.length ? (
          <p className="muted">{l(GUNA_SLIDERS_TEXT.start)}</p>
        ) : !any ? (
          <p>{l(GUNA_SLIDERS_TEXT.none)}</p>
        ) : (
          <dl className="gs-results">
            {results.map(({ kind, found }) => found && (
              <div key={kind}>
                <dt className="label">{l(GUNA_KINDS[kind])}</dt>
                <dd>
                  <strong>{l(found.match.name)}</strong>
                  <span className="muted"> · {l(GUNA_SLIDERS_TEXT.shares)}: {found.shared.map((q) => l(QUALITY_BY_ID[q].name).toLowerCase()).join(', ')}</span>
                </dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </div>
  );
}
