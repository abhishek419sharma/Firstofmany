/**
 * Place, seasons and the learner's day: shared by onboarding and the Me page.
 * The place only sets sunrise and the season calendar; it never leaves the device.
 */
import { useId, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { City, Season, SeasonModel } from '@/content/schema';
import { CITIES, SIX_SEASON_COUNTRIES } from '@/content/time/cities';
import { SIX_SEASONS } from '@/content/time/seasons';
import { deviceTimeZone, parseHM } from '@/engine/dates';
import { normalizeTerm } from '@/engine/search';
import { SIX, SIX_STARTS } from '@/engine/seasons';
import { useL, useSanskrit } from '@/app/hooks';
import { PREVIEW } from '@/app/target';
import { announce } from '@/app/notify';
import { useProfile, type Location } from '@/store/profile';
import { Icon } from './Icon';

export const SEASON_INFO = Object.fromEntries(SIX_SEASONS.map((s) => [s.id, s])) as Record<Season, (typeof SIX_SEASONS)[number]>;

export function usePlaceLabel() {
  const { t } = useTranslation();
  return (loc: Location | undefined) => (!loc ? t('place.notSet') : loc.source === 'device' ? t('place.myLocation') : loc.label);
}

export function PlacePicker({ suggestSeasons = false }: { suggestSeasons?: boolean }) {
  const { t } = useTranslation();
  const location = useProfile((s) => s.location);
  const region = useProfile((s) => s.region);
  const update = useProfile((s) => s.update);
  const placeLabel = usePlaceLabel();
  const [q, setQ] = useState('');
  const [status, setStatus] = useState<'idle' | 'locating' | 'failed'>('idle');
  const inputId = useId();
  const hintId = useId();

  const results = useMemo(() => {
    const n = normalizeTerm(q.trim());
    if (!n) return [];
    const starts = CITIES.filter((c) => normalizeTerm(c.name).startsWith(n));
    const rest = CITIES.filter((c) => !starts.includes(c) && (normalizeTerm(c.name).includes(n) || normalizeTerm(c.country).startsWith(n)));
    return [...starts, ...rest].slice(0, 8);
  }, [q]);

  const save = (loc: Location | undefined, country?: string) => {
    const next = { ...region };
    if (loc) next.hemisphere = loc.lat < 0 ? 'south' : 'north';
    if (suggestSeasons && loc && region.seasonModel !== 'custom') {
      next.seasonModel = country ? (SIX_SEASON_COUNTRIES.has(country) ? 'indian-six' : 'temperate-three') : region.seasonModel;
    }
    update({ location: loc, region: next });
    announce(t('place.current', { place: placeLabel(loc) }));
  };

  const choose = (c: City) => {
    save({ cityId: c.id, label: `${c.name}, ${c.country}`, lat: c.lat, lon: c.lon, tz: c.tz, source: 'city' }, c.country);
    setQ('');
  };

  const useDevice = () => {
    if (!('geolocation' in navigator)) {
      setStatus('failed');
      return;
    }
    setStatus('locating');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        // Rounded to a tenth of a degree (about 10 km): enough for sunrise, and no more precise than needed.
        const lat = Math.round(pos.coords.latitude * 10) / 10;
        const lon = Math.round(pos.coords.longitude * 10) / 10;
        save({ label: 'My location', lat, lon, tz: deviceTimeZone(), source: 'device' });
        setStatus('idle');
      },
      () => setStatus('failed'),
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 600000 },
    );
  };

  return (
    <div className="place-picker">
      <p className="place-current">
        <Icon name="location" className="icon-md" />
        <span>{t('place.current', { place: placeLabel(location) })}</span>
      </p>
      <div className="field">
        <label htmlFor={inputId}>{t('place.search')}</label>
        <input
          id={inputId}
          className="input"
          type="search"
          autoComplete="off"
          spellCheck={false}
          value={q}
          aria-describedby={hintId}
          onChange={(e) => setQ(e.target.value)}
        />
        <small id={hintId}>{t('place.searchHint')}</small>
      </div>
      {q.trim() && (
        <div className="city-results" aria-label={t('place.results')} role="group">
          {results.length > 0 ? (
            <ul>
              {results.map((c) => (
                <li key={c.id}>
                  <button type="button" className="city-btn" onClick={() => choose(c)}>
                    <strong>{c.name}</strong> <span className="muted">{c.country}</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="muted" role="status">{t('place.noResults', { q: q.trim() })}</p>
          )}
        </div>
      )}
      {/* The claude.ai preview runs in a frame that may not ask for the device's location, so it offers cities only. */}
      {(!PREVIEW || location) && (
        <div className="btn-row">
          {!PREVIEW && (
            <button type="button" className="btn btn-secondary" onClick={useDevice} disabled={status === 'locating'}>
              <Icon name="location" /> {status === 'locating' ? t('app.loading') : t('place.useDevice')}
            </button>
          )}
          {location && (
            <button type="button" className="btn btn-quiet" onClick={() => save(undefined)}>
              {t('place.none')}
            </button>
          )}
        </div>
      )}
      {!PREVIEW && <p className="hint">{t('place.deviceNote')}</p>}
      {status === 'failed' && <p role="alert" className="form-error">{t('place.deviceFailed')}</p>}
    </div>
  );
}

const MONTH_DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

export function SeasonPicker({ legend, hideLegend = false }: { legend: string; hideLegend?: boolean }) {
  const { t, i18n } = useTranslation();
  const l = useL();
  const sanskrit = useSanskrit();
  const region = useProfile((s) => s.region);
  const update = useProfile((s) => s.update);
  const name = useId();
  const setRegion = (patch: Partial<typeof region>) => update({ region: { ...region, ...patch } });
  const months = useMemo(
    () => Array.from({ length: 12 }, (_, i) => new Intl.DateTimeFormat(i18n.language, { month: 'long', timeZone: 'UTC' }).format(new Date(Date.UTC(2001, i, 1)))),
    [i18n.language],
  );
  const custom = region.custom ?? SIX_STARTS;
  const setStart = (s: Season, month: number, day: number) =>
    setRegion({ seasonModel: 'custom', custom: { ...custom, [s]: { month, day: Math.min(day, MONTH_DAYS[month - 1]!) } } });
  const models: SeasonModel[] = ['indian-six', 'temperate-three', 'custom'];

  return (
    <div className="season-picker">
      <fieldset className="plain-fieldset">
        <legend className={hideLegend ? 'sr-only' : 'field-label'}>{legend}</legend>
        <div className="choices">
          {models.map((m) => (
            <label key={m} className="choice">
              <input
                type="radio"
                name={name}
                value={m}
                checked={region.seasonModel === m}
                onChange={() => setRegion(m === 'custom' ? { seasonModel: m, custom } : { seasonModel: m })}
              />
              <span>
                {t(`seasons.${m}`)}
                <small>{t(`seasons.${m}Hint`)}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {region.seasonModel === 'custom' && (
        <fieldset className="plain-fieldset season-dates">
          <legend className="field-label">{t('seasons.customTitle')}</legend>
          {SIX.map((s) => {
            const info = SEASON_INFO[s];
            const label = sanskrit.hi ? (sanskrit.sa(info.sa, l(info.english)) ? `${info.sa.deva} (${l(info.english)})` : info.sa.deva) : `${info.sa.iast} (${l(info.english)})`;
            const startsOn = t('seasons.startsOn', { season: label });
            return (
              <div key={s} className="season-date">
                <span className="season-date-name" aria-hidden="true">{startsOn}</span>
                <select className="select" aria-label={`${startsOn}: ${t('seasons.month')}`} value={custom[s].month} onChange={(e) => setStart(s, Number(e.target.value), custom[s].day)}>
                  {months.map((m, i) => <option key={m} value={i + 1}>{m}</option>)}
                </select>
                <select className="select" aria-label={`${startsOn}: ${t('seasons.day')}`} value={custom[s].day} onChange={(e) => setStart(s, custom[s].month, Number(e.target.value))}>
                  {Array.from({ length: MONTH_DAYS[custom[s].month - 1]! }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
                </select>
              </div>
            );
          })}
        </fieldset>
      )}
      {region.seasonModel !== 'custom' && (
        <label className="switch">
          <span>
            {t('place.hemisphere')}
            <small className="hint" style={{ display: 'block' }}>{t('place.hemisphereHint')}</small>
          </span>
          <input type="checkbox" checked={region.hemisphere === 'south'} onChange={(e) => setRegion({ hemisphere: e.target.checked ? 'south' : 'north' })} />
        </label>
      )}
    </div>
  );
}

export function TimesPicker() {
  const { t } = useTranslation();
  const wake = useProfile((s) => s.wake);
  const sleep = useProfile((s) => s.sleep);
  const sunrise = useProfile((s) => s.sunrise);
  const update = useProfile((s) => s.update);
  const id = useId();
  const setTime = (key: 'wake' | 'sleep', v: string) => {
    if (parseHM(v) !== null) update({ [key]: v });
  };
  return (
    <div className="times-picker">
      <div className="time-row">
        <div className="field">
          <label htmlFor={`${id}-wake`}>{t('times.wake')}</label>
          <input id={`${id}-wake`} className="input" type="time" value={wake} onChange={(e) => setTime('wake', e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor={`${id}-sleep`}>{t('times.sleep')}</label>
          <input id={`${id}-sleep`} className="input" type="time" value={sleep} onChange={(e) => setTime('sleep', e.target.value)} />
        </div>
      </div>
      <fieldset className="plain-fieldset">
        <legend className="field-label">{t('times.sunriseMode')}</legend>
        <div className="choices">
          <label className="choice">
            <input type="radio" name={`${id}-sun`} checked={sunrise.mode === 'calculated'} onChange={() => update({ sunrise: { ...sunrise, mode: 'calculated' } })} />
            <span>{t('times.calculated')}</span>
          </label>
          <label className="choice">
            <input type="radio" name={`${id}-sun`} checked={sunrise.mode === 'fixed'} onChange={() => update({ sunrise: { mode: 'fixed', fixed: sunrise.fixed ?? '06:00' } })} />
            <span>{t('times.fixed')}</span>
          </label>
        </div>
      </fieldset>
      {sunrise.mode === 'fixed' && (
        <div className="field" style={{ marginTop: 12 }}>
          <label htmlFor={`${id}-rise`}>{t('times.sunriseMode')}</label>
          <input
            id={`${id}-rise`}
            className="input"
            type="time"
            value={sunrise.fixed ?? '06:00'}
            onChange={(e) => parseHM(e.target.value) !== null && update({ sunrise: { mode: 'fixed', fixed: e.target.value } })}
          />
        </div>
      )}
    </div>
  );
}
