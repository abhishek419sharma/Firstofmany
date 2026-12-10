/**
 * The personal block of the Module 12 cheat sheet: the learner's seasons where they live (the six, or the three in
 * the temperate model), the junction under way or the next one, and their season to act in and to watch. The link
 * to change the region does not print.
 */
import { useId } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { SEASON_BY_ID, TEMPERATE_SEASONS } from '@/content/time/seasons';
import { SEASON_SHEET } from '@/content/visuals/m12';
import { addDays, isoFromYMD, ymdFromISO } from '@/engine/dates';
import { SIX, THREE } from '@/engine/seasons';
import { boundariesAround, seasonStarts, threeStarts } from '@/engine/year';
import { useFocus, useL, useNow, useSanskrit, useSeason } from '@/app/hooks';
import { useProfile } from '@/store/profile';
import { fill } from '../m08/shared';
import { actAndWatch, dayMonth, useSeasonName } from './shared';

export default function SheetPersonal() {
  const { t } = useTranslation();
  const l = useL();
  const headingId = useId();
  const { today } = useNow();
  const region = useProfile((s) => s.region);
  const season = useSeason(today);
  const { focus } = useFocus();
  const name = useSeasonName();
  const { sa, lang, className: saClass } = useSanskrit();
  const y = Number(today.slice(0, 4));
  const three = !!season.three;
  const now = (season.three ?? season.six).key;
  const junction = (season.three ?? season.six).junction;
  const b = boundariesAround(ymdFromISO(today), region);
  const next = b.list[b.current]!;
  const rows = three
    ? THREE.map((d) => ({ key: d, label: l(TEMPERATE_SEASONS[d as Dosha].name), sa: null, start: threeStarts(region.hemisphere)[d] }))
    : SIX.map((s) => ({ key: s, label: l(SEASON_BY_ID[s].english), sa: sa(SEASON_BY_ID[s].sa, l(SEASON_BY_ID[s].english)), start: seasonStarts(region)[s] }));
  const mine = focus ? actAndWatch(focus) : null;

  return (
    <section className="sheet-personal sheet-seasons" aria-labelledby={headingId}>
      <div>
        <h2 id={headingId}>{l(SEASON_SHEET.title)}</h2>
        <p>
          {junction
            ? fill(l(SEASON_SHEET.inJunction), { day: junction.day, from: name(junction.from), to: name(junction.to) })
            : fill(l(SEASON_SHEET.nextJunction), { from: name(next.from), to: name(next.to), start: dayMonth(addDays(next.date, -7)), end: dayMonth(addDays(next.date, 6)) })}{' '}
          {mine && focus ? fill(l(SEASON_SHEET.watch), { dosha: t(`dosha.${focus}`), act: name(mine.act), watch: name(mine.watch) }) : l(SEASON_SHEET.watchNone)}{' '}
          <Link className="no-print" to="/me">{l(SEASON_SHEET.change)}</Link>
        </p>
      </div>
      <div>
        <p className="label">{l(three ? SEASON_SHEET.three : SEASON_SHEET.six)}</p>
        <ul className="sheet-season-list">
          {rows.map((r) => (
            <li key={r.key} className={r.key === now ? 'now' : undefined}>
              <b>{r.label}</b>
              {r.sa && <> <span className={saClass} lang={lang}>{r.sa}</span></>}
              {' · '}{fill(l(SEASON_SHEET.from), { date: dayMonth(isoFromYMD({ y, m: r.start.month, d: r.start.day })) })}
              {r.key === now && <> · <i>{l(SEASON_SHEET.now)}</i></>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
