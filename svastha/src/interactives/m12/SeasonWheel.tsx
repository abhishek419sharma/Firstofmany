/**
 * 12.1 Season Wheel: the six seasons as a wheel, opening on today's season where the learner lives. Buttons, the
 * arrow keys or a tap on the wheel choose a season; its card gives the dates where the learner lives, the taste it
 * strengthens, bodily strength, the half of the year, the doshas that build, flare or settle, and the regimen.
 * Also the Season Wheel practice tool.
 */
import { useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { Dosha, Season } from '@/content/schema';
import { SEASON_BY_ID, TEMPERATE_SEASONS } from '@/content/time/seasons';
import { TASTE_BY_ID } from '@/content/visuals/m08';
import { SEASON_HALF, SEASON_STRENGTH, SEASON_TASTE, SEASON_WHEEL_TEXT, YEAR_WHEEL } from '@/content/visuals/m12';
import { YearWheelArt } from '@/diagrams/m12';
import { addDays } from '@/engine/dates';
import { cycleIn, SIX } from '@/engine/seasons';
import { seasonStarts } from '@/engine/year';
import { useL, useNow, useSanskrit, useSeason } from '@/app/hooks';
import { useProfile } from '@/store/profile';
import { Icon } from '@/ui/Icon';
import { doshaClass, Tags } from '@/ui/kit';
import { fill } from '../m08/shared';
import { dayMonth, seasonRange, useSeasonName } from './shared';

export default function SeasonWheel() {
  const { t } = useTranslation();
  const l = useL();
  const { today } = useNow();
  const region = useProfile((s) => s.region);
  const season = useSeason(today);
  const now = season.six.key;
  const [sel, setSel] = useState<Season>(now);
  const chips = useRef<(HTMLButtonElement | null)[]>([]);
  const name = useSeasonName();
  const { sa, lang, className: saClass } = useSanskrit();
  /** The season's Sanskrit and its name, the name left out when it is the same word (Hindi). */
  const both = (s: Season) => (sa(SEASON_BY_ID[s].sa, name(s)) ? `${sa(SEASON_BY_ID[s].sa)}, ${name(s)}` : name(s));

  const i = SIX.indexOf(sel);
  const choose = (s: Season, focus = false) => {
    setSel(s);
    if (focus) chips.current[SIX.indexOf(s)]?.focus();
  };
  const step = (by: number, focus = false) => choose(SIX[(i + by + 6) % 6]!, focus);
  const onKey = (e: KeyboardEvent) => {
    const k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowDown') step(1, true);
    else if (k === 'ArrowLeft' || k === 'ArrowUp') step(-1, true);
    else if (k === 'Home') choose(SIX[0]!, true);
    else if (k === 'End') choose(SIX[5]!, true);
    else return;
    e.preventDefault();
  };

  const info = SEASON_BY_ID[sel];
  const starts = seasonStarts(region);
  // The season under way, or the selected season's next turn where the learner lives.
  const year = Number(today.slice(0, 4));
  const next = seasonRange(starts, sel, year);
  const range = sel === now ? { start: season.six.start, end: addDays(season.six.end, -1) } : next.end < today ? seasonRange(starts, sel, year + 1) : next;
  const dates = fill(l(SEASON_WHEEL_TEXT.dates), { start: dayMonth(range.start), end: dayMonth(range.end) });
  const calendar = region.seasonModel === 'custom' && region.custom ? SEASON_WHEEL_TEXT.custom : region.hemisphere === 'south' ? SEASON_WHEEL_TEXT.south : SEASON_WHEEL_TEXT.north;
  const cycle = cycleIn(sel);
  const junction = season.six.junction;
  const showJunction = junction && (junction.from === sel || junction.to === sel);
  const wheelLabel = fill(l(SEASON_WHEEL_TEXT.wheelLabel), {
    season: sa(info.sa, l(info.english)) ? `${sa(info.sa)}, ${l(info.english).toLocaleLowerCase('en')}` : l(info.english), dates,
    today: both(now),
  });

  return (
    <div className="sw-ix">
      {season.three && (
        <p className="hint">{fill(l(SEASON_WHEEL_TEXT.three), { season: l(TEMPERATE_SEASONS[season.three.key as Dosha].name) })}</p>
      )}
      <div className="sw-chips" role="group" aria-label={l(SEASON_WHEEL_TEXT.choose)} onKeyDown={onKey}>
        {SIX.map((s, k) => (
          <button
            key={s}
            ref={(el) => { chips.current[k] = el; }}
            type="button"
            className="sw-chip"
            aria-pressed={sel === s}
            tabIndex={sel === s ? 0 : -1}
            onClick={() => choose(s)}
          >
            <span className={saClass} lang={lang}>{sa(SEASON_BY_ID[s].sa)}</span>
            {sa(SEASON_BY_ID[s].sa, l(SEASON_BY_ID[s].english)) && <span className="sw-chip-en">{l(SEASON_BY_ID[s].english)}</span>}
            {s === now && <span className="sw-now">{l(SEASON_WHEEL_TEXT.now)}</span>}
          </button>
        ))}
      </div>
      <div className="sw-wheel">
        <button type="button" className="icon-btn" onClick={() => step(-1)} aria-label={l(SEASON_WHEEL_TEXT.prev)}><Icon name="left" /></button>
        <svg viewBox="0 0 360 344" role="img" aria-label={wheelLabel}>
          <YearWheelArt selected={sel} today={now} onPick={(s) => choose(s)} />
        </svg>
        <button type="button" className="icon-btn" onClick={() => step(1)} aria-label={l(SEASON_WHEEL_TEXT.next)}><Icon name="right" /></button>
      </div>
      <section className="card sw-card" aria-live="polite">
        <h3>
          {lang === 'sa-Latn' && <><span className="iast" lang="sa-Latn">{info.sa.iast}</span> </>}<span className="deva" lang="sa">{info.sa.deva}</span>
          {sa(info.sa, l(info.english)) && <span className="sw-card-en"> · {l(info.english)}</span>}
          {sel === now && <span className="sw-now">{l(SEASON_WHEEL_TEXT.now)}</span>}
        </h3>
        <p className="muted">{dates}. {l(calendar)}</p>
        {sel === now && <p>{fill(l(SEASON_WHEEL_TEXT.today), { day: season.six.dayOfSeason, length: season.six.lengthDays })}</p>}
        {showJunction && junction && (
          <p className="junction">{fill(l(SEASON_WHEEL_TEXT.junction), { day: junction.day, from: name(junction.from), to: name(junction.to) })}</p>
        )}
        <dl className="sw-facts">
          <div><dt>{l(SEASON_WHEEL_TEXT.taste)}</dt><dd>{l(TASTE_BY_ID[SEASON_TASTE[sel]].name)}</dd></div>
          <div><dt>{l(SEASON_WHEEL_TEXT.strength)}</dt><dd>{l(YEAR_WHEEL.levels[SEASON_STRENGTH[sel]])}</dd></div>
          <div><dt>{l(SEASON_WHEEL_TEXT.half)}</dt><dd>{l(SEASON_HALF[sel] === 'taking' ? SEASON_WHEEL_TEXT.taking : SEASON_WHEEL_TEXT.giving)}</dd></div>
        </dl>
        <h4 className="label">{l(SEASON_WHEEL_TEXT.doshas)}</h4>
        <ul className="cycle-chips">
          {(Object.entries(cycle) as [Dosha, 'builds' | 'flares' | 'settles'][]).map(([d, phase]) => (
            <li key={d} className={`chip ${doshaClass(d)}`}><Icon name={d} className="icon-sm" />{t(`dosha.${phase}`, { dosha: t(`dosha.${d}`) })}</li>
          ))}
        </ul>
        <p>{l(info.summary)}</p>
        <div className="sw-lists">
          <div><h4 className="label">{t('today.favour')}</h4><ul>{info.favour.map((x, k) => <li key={k}>{l(x)}</li>)}</ul></div>
          <div><h4 className="label">{t('today.reduce')}</h4><ul>{info.reduce.map((x, k) => <li key={k}>{l(x)}</li>)}</ul></div>
          <div><h4 className="label">{t('today.routine')}</h4><ul>{info.routine.map((x, k) => <li key={k}>{l(x)}</li>)}</ul></div>
        </div>
        <Tags tags={info.tags} />
      </section>
      <p className="hint">{l(SEASON_WHEEL_TEXT.note)} <Link to="/me">{l(SEASON_WHEEL_TEXT.setRegion)}</Link></p>
    </div>
  );
}
