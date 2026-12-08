/**
 * 8.2 Taste balancer: choose a dosha to calm, put up to six portions of tastes in a bowl, and watch the three dosha
 * meters move, with a line for each taste on why it calms or raises the chosen dosha. It uses the taste–dosha table
 * (Ashtanga Hridayam, Sutrasthana ch. 1) from the engine, not the food database.
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import type { Taste } from '@/content/foods/types';
import { BALANCER_TEXT, TASTE_BY_ID, TASTE_CARDS, TASTE_REASONS } from '@/content/visuals/m08';
import { TASTE_EFFECT, TASTE_ORDER, tasteTotals } from '@/engine/food';
import { useFocus, useL } from '@/app/hooks';
import { TasteGlyph } from '@/art/tastes';
import { Icon } from '@/ui/Icon';
import { Segmented } from '@/ui/kit';
import { CalmMeter, fill } from './shared';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
const MAX = 6;
/** Where each portion sits in the bowl picture. */
const SPOTS = [[78, 66], [110, 70], [142, 66], [94, 50], [126, 50], [110, 34]];

export default function TasteBalancer() {
  const { t, i18n } = useTranslation();
  const l = useL();
  const focus = useFocus();
  const [dosha, setDosha] = useState<Dosha>(focus.focus ?? 'vata');
  const [bowl, setBowl] = useState<Taste[]>([]);

  const name = (tt: Taste) => l(TASTE_BY_ID[tt].name).toLocaleLowerCase();
  const totals = tasteTotals(bowl);
  const v = totals[dosha];
  const calming = TASTE_ORDER.filter((tt) => TASTE_EFFECT[tt][dosha] < 0);
  const list = new Intl.ListFormat(i18n.language, { type: 'disjunction' }).format(calming.map(name));
  const dName = t(`dosha.${dosha}`);
  const verdict = !bowl.length
    ? l(BALANCER_TEXT.empty)
    : fill(l(v < 0 ? BALANCER_TEXT.verdictCalms : v > 0 ? BALANCER_TEXT.verdictRaises : BALANCER_TEXT.verdictEven), { dosha: dName, tastes: list });
  const kinds = TASTE_ORDER.filter((tt) => bowl.includes(tt));
  const add = (tt: Taste) => setBowl((b) => (b.length < MAX ? [...b, tt] : b));
  const removeAt = (k: number) => setBowl((b) => b.filter((_, j) => j !== k));
  const state = (n: number) => l(n < 0 ? BALANCER_TEXT.calmed : n > 0 ? BALANCER_TEXT.raised : BALANCER_TEXT.even);

  return (
    <div className="balancer-ix">
      <Segmented label={l(BALANCER_TEXT.calm)} value={dosha} options={DOSHAS.map((d) => ({ value: d, label: t(`dosha.${d}`) }))} onChange={setDosha} />

      <div className="balancer-body">
        <div className="balancer-left">
          <p className="label">{l(BALANCER_TEXT.add)}</p>
          <div className="balancer-tastes">
            {TASTE_CARDS.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`btn btn-secondary taste-add t-${c.id}`}
                onClick={() => add(c.id)}
                disabled={bowl.length >= MAX}
                aria-label={fill(l(BALANCER_TEXT.addOne), { taste: name(c.id) })}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><TasteGlyph taste={c.id} cx={12} cy={12} r={9} /></svg>
                <span>{l(c.name)}</span>
                <Icon name="plus" />
              </button>
            ))}
          </div>
          {bowl.length >= MAX && <p className="hint">{l(BALANCER_TEXT.full)}</p>}

          <div className="balancer-bowl">
            <svg viewBox="0 0 220 112" aria-hidden="true" focusable="false">
              <path d="M30 76h160c0 22-34 32-80 32s-80-10-80-32Z" fill="var(--sandal-tint)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
              {bowl.map((tt, k) => <TasteGlyph key={k} taste={tt} cx={SPOTS[k]![0]!} cy={SPOTS[k]![1]!} r={12} />)}
              <path d="M30 76h160" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <p className="label">{l(BALANCER_TEXT.bowl)}</p>
            <ul className="chip-list" aria-label={l(BALANCER_TEXT.bowl)}>
              {bowl.map((tt, k) => (
                <li key={k}>
                  <button type="button" className={`chip chip-btn t-${tt}`} onClick={() => removeAt(k)} aria-label={fill(l(BALANCER_TEXT.remove), { taste: name(tt) })}>
                    {l(TASTE_BY_ID[tt].name)} <Icon name="cross" />
                  </button>
                </li>
              ))}
            </ul>
            {bowl.length > 0 && (
              <button type="button" className="btn btn-secondary balancer-clear" onClick={() => setBowl([])}>
                <Icon name="undo" /> {l(BALANCER_TEXT.clear)}
              </button>
            )}
          </div>
        </div>

        <div className="balancer-right">
          <p className="label">{l(BALANCER_TEXT.meters)}</p>
          <div className="calm-meters">
            {DOSHAS.map((d) => (
              <CalmMeter
                key={d}
                dosha={d}
                value={totals[d]}
                max={MAX}
                mine={d === dosha ? l(BALANCER_TEXT.target) : undefined}
                label={fill(l(BALANCER_TEXT.meterLabel), { dosha: t(`dosha.${d}`), state: state(totals[d]), n: totals[d] })}
              />
            ))}
          </div>
          <p className={`balancer-verdict ${bowl.length ? (v < 0 ? 'good' : 'warn') : ''}`} role="status">{verdict}</p>
          {kinds.length > 0 && (
            <section className="ix-panel balancer-reasons">
              <h3 className="label">{l(BALANCER_TEXT.reasons)}</h3>
              <ul>
                {kinds.map((tt) => {
                  const calms = TASTE_EFFECT[tt][dosha] < 0;
                  const n = bowl.filter((x) => x === tt).length;
                  return (
                    <li key={tt} className={`t-${tt}`}>
                      <Icon name={calms ? 'down' : 'up'} className={calms ? 'calm-icon-down' : 'calm-icon-up'} />
                      <span>
                        <b>{l(TASTE_BY_ID[tt].name)}{n > 1 ? ` ×${n}` : ''}:</b> {l(TASTE_REASONS[tt][dosha])}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}
          <p className="hint">{l(BALANCER_TEXT.note)}</p>
        </div>
      </div>
    </div>
  );
}
