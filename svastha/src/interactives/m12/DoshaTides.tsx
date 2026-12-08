/**
 * 12.2 Dosha Tides: the year in 24 half-months, starting from śiśira, with the three doshas' tides (tideLevel in
 * engine/seasons.ts). A slider or the play button moves through the year; play never starts by itself and stops at
 * the end. The learner's dominant dosha, if known, is drawn heavier, with their season to act in and to watch.
 */
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { SEASON_BY_ID } from '@/content/time/seasons';
import { TIDES_TEXT } from '@/content/visuals/m12';
import { TIDES_HEIGHT, TideStripsArt } from '@/diagrams/m12';
import { SIX } from '@/engine/seasons';
import { HALF_MONTHS, seasonStarts, tideDate, tidePhase } from '@/engine/year';
import { useFocus, useL, useNow, useSeason } from '@/app/hooks';
import { useProfile } from '@/store/profile';
import { Icon } from '@/ui/Icon';
import { doshaClass } from '@/ui/kit';
import { fill } from '../m08/shared';
import { actAndWatch, dayMonth, useSeasonName } from './shared';

const DOSHAS: Dosha[] = ['kapha', 'vata', 'pitta'];

export default function DoshaTides() {
  const { t } = useTranslation();
  const l = useL();
  const { today } = useNow();
  const region = useProfile((s) => s.region);
  const season = useSeason(today);
  const { focus } = useFocus();
  const name = useSeasonName();
  const [pos, setPos] = useState(() => {
    const s = season.six;
    const k = Math.min(3, Math.floor(((s.dayOfSeason - 1) / Math.max(1, s.lengthDays)) * 4));
    return SIX.indexOf(s.key) * 4 + k;
  });
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (pos >= HALF_MONTHS - 1) {
      setPlaying(false);
      return;
    }
    const id = setTimeout(() => setPos((p) => p + 1), 700);
    return () => clearTimeout(id);
  }, [playing, pos]);

  const s = SIX[Math.floor(pos / 4)]!;
  const starts = seasonStarts(region);
  const when = fill(l(TIDES_TEXT.when), { season: l(SEASON_BY_ID[s].english), date: dayMonth(tideDate(pos, starts, Number(today.slice(0, 4)))) });
  const stateOf = (d: Dosha) => {
    const ph = tidePhase(d, pos);
    return ph === 'rest' ? fill(l(TIDES_TEXT.rest), { dosha: t(`dosha.${d}`) }) : t(`dosha.${ph}`, { dosha: t(`dosha.${d}`) });
  };
  const chartLabel = fill(l(TIDES_TEXT.chartLabel), { when, states: DOSHAS.map(stateOf).join(', ') });
  const mine = focus ? actAndWatch(focus) : null;

  return (
    <div className="tides-ix">
      <svg viewBox={`0 0 360 ${TIDES_HEIGHT}`} role="img" aria-label={chartLabel}>
        <TideStripsArt pos={pos} focus={focus} />
      </svg>
      <div className="tides-controls">
        <button
          type="button"
          className="btn btn-secondary"
          aria-pressed={playing}
          onClick={() => {
            if (playing) setPlaying(false);
            else {
              if (pos >= HALF_MONTHS - 1) setPos(0);
              setPlaying(true);
            }
          }}
        >
          {!playing && <Icon name="right" />} {l(playing ? TIDES_TEXT.pause : TIDES_TEXT.play)}
        </button>
        <label className="tides-slider">
          <span className="label">{l(TIDES_TEXT.position)}</span>
          <input
            type="range"
            min={0}
            max={HALF_MONTHS - 1}
            step={1}
            value={pos}
            aria-valuetext={when}
            onChange={(e) => {
              setPlaying(false);
              setPos(Number(e.target.value));
            }}
          />
        </label>
      </div>
      <p className="tides-when"><b>{when}</b></p>
      <ul className="tides-states">
        {DOSHAS.map((d) => {
          const ph = tidePhase(d, pos);
          return (
            <li key={d} className={`${doshaClass(d)} tide-${ph}`}>
              <Icon name={d} className="icon-sm" />
              <span><b>{stateOf(d)}</b>{focus === d && <span className="muted"> ({l(TIDES_TEXT.yours)})</span>}. {l(TIDES_TEXT.meaning[ph])}</span>
            </li>
          );
        })}
      </ul>
      {mine && focus ? (
        <p className="tides-mine">
          {fill(l(TIDES_TEXT.mine), { dosha: t(`dosha.${focus}`), act: name(mine.act), watch: name(mine.watch) })}{' '}
          {s === mine.act && l(TIDES_TEXT.mineAct)}
          {s === mine.watch && l(TIDES_TEXT.mineWatch)}
        </p>
      ) : (
        <p className="hint">{l(TIDES_TEXT.mineNone)}</p>
      )}
      <p className="hint">{l(TIDES_TEXT.note)}</p>
    </div>
  );
}
