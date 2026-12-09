/**
 * 10.1 Live dosha clock: the day as six periods from the learner's own sunrise, with a hand to drag round the dial,
 * or a slider, to explore any hour, and what that period suits. The modern and classical clocks are shared with the
 * Today screen; Now brings the hand back to the present and keeps it there.
 */
import { useRef, useState, type PointerEvent } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { CLOCK_NOTES } from '@/content/time/clock';
import { CLOCK_EXPLORER_TEXT, PERIOD_GUIDE } from '@/content/visuals/m10';
import { blockAt } from '@/engine/clock';
import { formatClock } from '@/engine/dates';
import { useL } from '@/app/hooks';
import { useProfile } from '@/store/profile';
import { useSettings } from '@/store/settings';
import { ClockDial, useClock } from '@/ui/DoshaClock';
import { Icon } from '@/ui/Icon';
import { doshaClass, Segmented, Tags } from '@/ui/kit';
import { usePlaceLabel } from '@/ui/PlaceSettings';
import { fill } from '../m08/shared';
import { withStop } from '@/i18n/hindi';

/** The minute of the day under a point on the dial: midnight at the bottom, noon at the top, clockwise. */
function minuteAt(e: PointerEvent<HTMLDivElement>, el: HTMLDivElement): number {
  const box = el.getBoundingClientRect();
  const a = (Math.atan2(e.clientY - (box.top + box.height / 2), e.clientX - (box.left + box.width / 2)) * 180) / Math.PI;
  const m = ((((a - 90) / 360) * 1440) % 1440 + 1440) % 1440;
  return (Math.round(m / 5) * 5) % 1440;
}

export default function DoshaClockExplorer() {
  const { t } = useTranslation();
  const l = useL();
  const mode = useSettings((s) => s.clockMode);
  const setSettings = useSettings((s) => s.set);
  const location = useProfile((s) => s.location);
  const placeLabel = usePlaceLabel();
  const { minute: now, sun, blocks } = useClock(mode);
  const [picked, setPicked] = useState<number | null>(null);
  const dragging = useRef(false);
  const dial = useRef<HTMLDivElement>(null);

  const minute = picked ?? now;
  const current = blockAt(blocks, minute);
  const guide = PERIOD_GUIDE[current.dosha][current.part];
  const note = CLOCK_NOTES[current.dosha];
  const sourceNote =
    sun.source === 'fixed' ? t('today.fixedSunrise')
    : sun.source === 'polar' ? t('today.polar')
    : sun.source === 'default' ? t('today.noPlace')
    : t('today.sunFor', { place: placeLabel(location) });

  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (!dial.current) return;
    dragging.current = true;
    dial.current.setPointerCapture?.(e.pointerId);
    setPicked(minuteAt(e, dial.current));
  };
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging.current && dial.current) setPicked(minuteAt(e, dial.current));
  };
  const up = () => { dragging.current = false; };

  return (
    <div className="clock-ix">
      <Segmented<'simple' | 'classical'>
        label={t('today.clockLabel')}
        value={mode}
        onChange={(v) => setSettings({ clockMode: v })}
        options={[{ value: 'simple', label: t('today.simpleClock') }, { value: 'classical', label: t('today.classicalClock') }]}
      />
      <p className="hint">{mode === 'simple' ? t('today.simpleClockNote') : t('today.classicalClockNote')}</p>
      <div className="clock-ix-body">
        <div>
          {/* The dial is a pointer shortcut for the slider below, which carries the same time for keyboards and screen readers. */}
          <div ref={dial} className="clock-ix-dial" aria-hidden="true" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
            <ClockDial blocks={blocks} current={current} minute={minute} sun={sun} large />
          </div>
          <label className="clock-ix-slider">
            <span className="label">{l(CLOCK_EXPLORER_TEXT.time)}</span>
            <input
              type="range"
              min={0}
              max={1435}
              step={5}
              value={minute}
              onChange={(e) => setPicked(Number(e.target.value))}
              aria-valuetext={`${formatClock(minute)}, ${l(guide.name)}`}
            />
          </label>
          <div className="clock-ix-now">
            <button type="button" className="btn btn-secondary" onClick={() => setPicked(null)} disabled={picked === null}>
              <Icon name="clock" /> {l(CLOCK_EXPLORER_TEXT.now)}
            </button>
            <span className="hint">{picked === null ? l(CLOCK_EXPLORER_TEXT.live) : l(CLOCK_EXPLORER_TEXT.drag)}</span>
          </div>
        </div>
        <section className={`ix-panel clock-ix-period ${doshaClass(current.dosha)}`} aria-label={l(guide.name)}>
          <p className="label">{fill(l(CLOCK_EXPLORER_TEXT.at), { time: formatClock(minute) })}</p>
          <h3 className="d-text"><Icon name={current.dosha} /> {l(guide.name)}</h3>
          <p className="muted">{fill(l(CLOCK_EXPLORER_TEXT.span), { from: formatClock(current.start), to: formatClock(current.end) })} · {l(note.quality)}</p>
          <dl className="clock-ix-guide">
            <dt>{l(CLOCK_EXPLORER_TEXT.good)}</dt>
            <dd>{l(guide.good)}</dd>
            <dt>{l(CLOCK_EXPLORER_TEXT.easy)}</dt>
            <dd>{l(guide.easy)}</dd>
          </dl>
          <Tags tags={mode === 'simple' ? ['modern'] : ['classical']} />
        </section>
      </div>
      <p className="muted">
        {withStop(t('today.sunriseSunset', { sunrise: formatClock(sun.sunrise), sunset: formatClock(sun.sunset) }))} {sourceNote}
        {sun.source === 'default' && <> <Link to="/me#place">{t('today.setCity')}</Link></>}
      </p>
      <p className="hint">{l(CLOCK_EXPLORER_TEXT.model)}</p>
    </div>
  );
}
