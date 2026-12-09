/**
 * 7.2 Early signals radar: tick the early signals of the week, grouped by area of life rather than by dosha, and
 * see on a three-way radar which dosha most of them point to, with one gentle correction. A week can be saved to the
 * profile (on this device, and in the backup file); the last few saved weeks show as faint outlines behind this
 * week's shape. A teaching tool, not a diagnosis.
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { CORRECTIONS, RADAR_TEXT, SIGNAL_GROUPS, SIGNALS, type SignalGroup } from '@/content/visuals/m07';
import { leadingDoshas, signalCounts, weekStart, type SignalCounts } from '@/engine/signals';
import { formatDate, todayISO } from '@/engine/dates';
import { useProfile, type Checkin } from '@/store/profile';
import { useNotify } from '@/app/notify';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';
import { localeTag } from '@/i18n/hindi';

const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];
const GROUPS = Object.keys(SIGNAL_GROUPS) as SignalGroup[];
const NONE: Checkin[] = [];
const KNOWN = new Set(SIGNALS.map((s) => s.id));
/** The radar: Vata at the top, Pitta bottom left, Kapha bottom right, six signals each. */
const C = { x: 180, y: 134 }, R = 100, MAX = 6;
const ANGLE: Record<Dosha, number> = { vata: -90, pitta: 150, kapha: 30 };
const SHOWN_WEEKS = 8;

const fill = (s: string, vars: Record<string, string>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => vars[k] ?? '');
const at = (d: Dosha, r: number) => ({ x: C.x + r * Math.cos((ANGLE[d] * Math.PI) / 180), y: C.y + r * Math.sin((ANGLE[d] * Math.PI) / 180) });
const ring = (r: number) => DOSHAS.map((d) => { const p = at(d, r); return `${p.x.toFixed(1)},${p.y.toFixed(1)}`; }).join(' ');
const shape = (c: SignalCounts) => DOSHAS.map((d) => { const p = at(d, Math.max(3, (R * c[d]) / MAX)); return `${p.x.toFixed(1)},${p.y.toFixed(1)}`; }).join(' ');
const shortDate = (iso: string) => formatDate(iso, localeTag(), { day: 'numeric', month: 'short' });

export default function EarlySignalsRadar() {
  const { t } = useTranslation();
  const l = useL();
  const checkins = useProfile((s) => s.checkins) ?? NONE;
  const saveCheckin = useProfile((s) => s.saveCheckin);
  const clearCheckins = useProfile((s) => s.clearCheckins);
  const toast = useNotify((s) => s.push);
  const [week] = useState(() => weekStart(todayISO()));
  const saved = checkins.find((c) => c.week === week);
  const [ticked, setTicked] = useState<string[]>(() => saved?.signals.filter((id) => KNOWN.has(id)) ?? []);
  const counts = signalCounts(ticked, SIGNALS);
  const lead = leadingDoshas(counts);
  const names = lead.map((d) => t(`dosha.${d}`));
  const earlier = checkins.filter((c) => c.week !== week).slice(0, 3);
  const changed = !saved || saved.signals.length !== ticked.length || ticked.some((id) => !saved.signals.includes(id));
  const nums = { v: String(counts.vata), p: String(counts.pitta), k: String(counts.kapha) };

  const result =
    lead.length === 0
      ? l(RADAR_TEXT.steady)
      : lead.length === 1
        ? fill(l(RADAR_TEXT.likely), { dosha: names[0]! })
        : fill(l(RADAR_TEXT.tie), {
            doshas: lead.length === 2 ? fill(l(RADAR_TEXT.and), { a: names[0]!, b: names[1]! }) : `${names[0]}, ${fill(l(RADAR_TEXT.and), { a: names[1]!, b: names[2]! })}`,
          });

  const toggle = (id: string) => setTicked((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id]));
  const save = () => {
    saveCheckin({ week, signals: [...ticked] });
    toast({ text: fill(l(RADAR_TEXT.saved), { week: shortDate(week) }), icon: 'check' });
  };
  const clear = () => {
    const before = checkins;
    clearCheckins();
    toast({ text: l(RADAR_TEXT.cleared), icon: 'trash', action: { label: l(RADAR_TEXT.undo), run: () => before.forEach(saveCheckin) } });
  };

  return (
    <div className="radar-ix">
      <p className="hint">{l(RADAR_TEXT.ask)}</p>
      <div className="radar-body">
        <div className="radar-groups">
          {GROUPS.map((g) => (
            <fieldset key={g} className="radar-group">
              <legend className="label">{l(SIGNAL_GROUPS[g])}</legend>
              {SIGNALS.filter((s) => s.group === g).map((s) => (
                <label key={s.id} className="check">
                  <input type="checkbox" checked={ticked.includes(s.id)} onChange={() => toggle(s.id)} />
                  <span>{l(s.label)}</span>
                </label>
              ))}
            </fieldset>
          ))}
        </div>
        <div className="radar-side">
          <svg className="radar-svg" viewBox="0 0 360 214" role="img" aria-label={fill(l(RADAR_TEXT.chartAlt), nums)}>
            {[6, 4, 2].map((k) => <polygon key={k} points={ring((R * k) / MAX)} fill={k === 6 ? 'var(--surface)' : 'none'} stroke={k === 6 ? 'var(--line-strong)' : 'var(--line)'} strokeWidth={k === 6 ? 1.4 : 1} />)}
            {DOSHAS.map((d) => { const p = at(d, R); return <path key={d} d={`M${C.x} ${C.y}L${p.x.toFixed(1)} ${p.y.toFixed(1)}`} stroke="var(--line-strong)" strokeWidth="1" opacity=".7" />; })}
            {earlier.map((c, i) => (
              <polygon key={c.week} points={shape(signalCounts(c.signals, SIGNALS))} fill="none" stroke="var(--ink-muted)" strokeWidth="1.3" strokeDasharray="4 3" opacity={[0.7, 0.45, 0.25][i]} />
            ))}
            {lead.length > 0 && <polygon points={shape(counts)} fill="var(--indigo-tint)" fillOpacity=".75" stroke="var(--indigo)" strokeWidth="2.2" strokeLinejoin="round" />}
            {DOSHAS.map((d) => {
              const p = at(d, Math.max(3, (R * counts[d]) / MAX));
              const tip = at(d, R + 16);
              const below = d !== 'vata';
              return (
                <g key={d}>
                  {counts[d] > 0 && <circle cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r="5" fill={`var(--${d})`} stroke="var(--surface)" strokeWidth="1.5" />}
                  <text x={tip.x.toFixed(1)} y={(tip.y + (below ? 10 : -2)).toFixed(1)} textAnchor="middle" className={`radar-axis d-${d}`}>
                    {t(`dosha.${d}`)} {counts[d]}
                  </text>
                </g>
              );
            })}
          </svg>
          {earlier.length > 0 && <p className="hint">{l(RADAR_TEXT.earlier)}</p>}
          <div className="ix-panel radar-result" aria-live="polite">
            <p className="ix-panel-title">{result}</p>
            {lead.map((d) => (
              <div key={d} className={`radar-fix d-${d}`}>
                <p className="label">{l(RADAR_TEXT.correction)}: {t(`dosha.${d}`)}</p>
                <p>{l(CORRECTIONS[d])}</p>
              </div>
            ))}
          </div>
          <div className="btn-row">
            <button type="button" className="btn btn-primary" onClick={save} disabled={!!saved && !changed}>
              <Icon name="check" /> {l(saved ? RADAR_TEXT.update : RADAR_TEXT.save)}
            </button>
          </div>
        </div>
      </div>

      {checkins.length > 0 && (
        <section className="radar-history">
          <h3 className="label">{l(RADAR_TEXT.history)}</h3>
          <ul>
            {checkins.slice(0, SHOWN_WEEKS).map((c) => {
              const n = signalCounts(c.signals, SIGNALS);
              return (
                <li key={c.week}>
                  <span className="radar-week">{fill(l(RADAR_TEXT.weekOf), { week: shortDate(c.week) })}</span>
                  <span className="radar-counts">{fill(l(RADAR_TEXT.counts), { v: String(n.vata), p: String(n.pitta), k: String(n.kapha) })}</span>
                  <span className="radar-bars" aria-hidden="true">
                    {DOSHAS.map((d) => (
                      <span key={d} className="radar-track">
                        <span className={`radar-bar radar-bar-${d}`} style={{ width: `${(n[d] / MAX) * 100}%` }} />
                      </span>
                    ))}
                  </span>
                </li>
              );
            })}
          </ul>
          <div className="btn-row">
            <button type="button" className="btn btn-quiet" onClick={clear}><Icon name="trash" /> {l(RADAR_TEXT.clear)}</button>
          </div>
        </section>
      )}
      <p className="hint">{l(RADAR_TEXT.local)}</p>
      <p className="hint">{l(RADAR_TEXT.note)}</p>
    </div>
  );
}
