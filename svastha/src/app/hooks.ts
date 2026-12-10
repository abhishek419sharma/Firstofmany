import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { LText, ModuleContent } from '@/content/schema';
import { getLoadedModule, isBuilt, loadModule, LESSON_ORDER } from '@/content/course';
import { getLibrary, loadLibrary } from './library';
import { deviceTimeZone, todayISO, ymdFromISO, zonedParts } from '@/engine/dates';
import { flaringIn, seasonToday } from '@/engine/seasons';
import { iastToDeva } from '@/engine/translit';
import { personalFocus } from '@/engine/focus';
import { lessonState, type LessonState } from '@/engine/unlock';
import { useProfile } from '@/store/profile';
import { useProgress } from '@/store/progress';
import { useSettings } from '@/store/settings';
import { hindiFor, setLanguage, useHindiText, type Lang } from '@/i18n/hindi';
import { toast } from './notify';

/**
 * Puts course text into the reader's language: an LText, or a plain English string from the course outline.
 * In Hindi it uses the text's own Hindi, else the Hindi dictionary (src/i18n/hindi.ts), else the English.
 */
export function useL() {
  const { i18n } = useTranslation();
  const hi = i18n.language === 'hi';
  const version = useHindiText((s) => s.version); // new Hindi text has arrived: look again
  return useCallback(
    (x: LText | string | undefined | null) => {
      if (x == null) return '';
      const en = typeof x === 'string' ? x : x.en;
      if (!hi) return en;
      return (typeof x === 'string' ? undefined : x.hi) ?? hindiFor(en) ?? en;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- version is the dictionary's state
    [hi, version],
  );
}

/** Devanagari spellings compared loosely: a nasal before a consonant equals the anusvara (इन्द्रिय = इंद्रिय). */
const fold = (s: string) => s.normalize('NFC').replace(/\u093C/g, '').replace(/्(?=[\s-]|$)/g, '').replace(/[\s-]/g, '').replace(/[ङञणनम]्(?=[क-ह])/g, 'ं');

/**
 * Sanskrit for display next to course text: in Hindi in Devanagari (the content's own Devanagari when it has
 * one, else converted from the IAST), otherwise the IAST. Put `lang` and `className` on the element that shows
 * it. `sa(x, beside)` gives '' in Hindi when the Devanagari would only repeat the Hindi words shown beside it
 * (शरीर under "शरीर").
 */
export function useSanskrit() {
  const { i18n } = useTranslation();
  const hi = i18n.language === 'hi';
  return useMemo(() => {
    const sa = (x: string | { deva?: string; iast?: string }, beside?: string) => {
      const latin = typeof x === 'string' ? x : x.iast;
      if (!latin) return '';
      if (!hi) return latin;
      const deva = typeof x === 'string' ? iastToDeva(x) : (x.deva ?? iastToDeva(latin));
      return beside !== undefined && fold(deva) === fold(beside) ? '' : deva;
    };
    return { hi, sa, lang: hi ? 'sa' : 'sa-Latn', className: hi ? 'deva' : 'iast' };
  }, [hi]);
}


/**
 * The reader's language and a way to change it. Hindi files load before anything changes, so the page switches
 * in one step; if they cannot load (offline), the page stays in English and a toast says why.
 */
export function useLanguage() {
  const { t, i18n } = useTranslation();
  const set = useSettings((s) => s.set);
  const [busy, setBusy] = useState(false);
  const lang: Lang = i18n.language === 'hi' ? 'hi' : 'en';
  const change = useCallback(
    async (to: Lang) => {
      setBusy(true);
      try {
        await setLanguage(to);
        set({ locale: to });
      } catch {
        toast({ text: t('lang.failed'), icon: 'alert' });
      } finally {
        setBusy(false);
      }
    },
    [set, t],
  );
  return { lang, busy, change };
}

/**
 * Joins a list in the current language: "sweet, sour and salty", or with `disjunction` "sweet, sour or salty".
 * English follows the course's house style, with no comma before the last "and" or "or".
 */
export function useList(type: 'conjunction' | 'disjunction' = 'conjunction') {
  const { i18n } = useTranslation();
  const lang = i18n.language === 'en' ? 'en-GB' : i18n.language;
  return useMemo(() => {
    const format = new Intl.ListFormat(lang, { type });
    // Hindi style likewise has no comma before और or या.
    return (xs: readonly string[]) => (lang === 'hi' ? format.format(xs).replace(/, (और|या) /, ' $1 ') : format.format(xs));
  }, [lang, type]);
}

/** The learner's time zone: their chosen place, else the device. */
export function useTimeZone() {
  const tz = useProfile((s) => s.location?.tz);
  return tz ?? deviceTimeZone();
}

/** Today's date and the minute of the day in the learner's time zone, refreshed every minute. */
export function useNow() {
  const tz = useTimeZone();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      setNow(new Date());
      timer = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50);
    };
    timer = setTimeout(tick, 60_000 - (Date.now() % 60_000) + 50);
    return () => clearTimeout(timer);
  }, []);
  return useMemo(() => {
    const parts = zonedParts(now, tz);
    return { now, tz, today: todayISO(tz, now), minute: parts.minutes };
  }, [now, tz]);
}

/** Today's season in the learner's model, and the personal focus that depends on it. */
export function useSeason(today: string) {
  const region = useProfile((s) => s.region);
  return useMemo(() => seasonToday(ymdFromISO(today), region), [today, region]);
}

export function useFocus() {
  const results = useProfile((s) => s.results);
  const { today } = useNow();
  const season = useSeason(today);
  return useMemo(() => personalFocus(results, flaringIn(season.six.key)), [results, season.six.key]);
}

/** Lock and completion state for every lesson, recomputed from stored facts. */
export function useLessonState() {
  const lessons = useProgress((s) => s.lessons);
  const skipAhead = useSettings((s) => s.skipAhead);
  return useCallback((id: string): LessonState => lessonState(LESSON_ORDER, id, lessons, skipAhead), [lessons, skipAhead]);
}

export type ModuleLoad = { status: 'loading' | 'ready' | 'preparing' | 'error'; module?: ModuleContent };

/** A module's content once both it and the glossary it links to have loaded. */
const readyModule = (id: string) => (getLibrary() ? getLoadedModule(id) : undefined);

/** Loads a built module's content, and the glossary and references alongside it (both cached after the first load). */
export function useModuleContent(moduleId: string | undefined): ModuleLoad {
  const cached = moduleId ? readyModule(moduleId) : undefined;
  const [state, setState] = useState<ModuleLoad>(() =>
    cached ? { status: 'ready', module: cached } : moduleId && isBuilt(moduleId) ? { status: 'loading' } : { status: 'preparing' },
  );
  useEffect(() => {
    if (!moduleId || !isBuilt(moduleId)) {
      setState({ status: 'preparing' });
      return;
    }
    const hit = readyModule(moduleId);
    if (hit) {
      setState({ status: 'ready', module: hit });
      return;
    }
    let live = true;
    setState({ status: 'loading' });
    Promise.all([loadModule(moduleId), loadLibrary()]).then(
      ([m]) => live && setState({ status: 'ready', module: m }),
      () => live && setState({ status: 'error' }),
    );
    return () => {
      live = false;
    };
  }, [moduleId]);
  if (cached && state.module !== cached) return { status: 'ready', module: cached };
  return state;
}

/** Sets the document title as "<page> · Svastha". */
export function useTitle(title: string | undefined) {
  useEffect(() => {
    if (title) document.title = `${title} · Svastha`;
  }, [title]);
}

/** True when the browser can speak (Web Speech API). */
export function canSpeak() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

/** True when the learner asked for less motion, in the app's settings or in their system. Animations then rest. */
export function useReducedMotion() {
  const setting = useSettings((s) => s.motion);
  const query = '(prefers-reduced-motion: reduce)';
  const [system, setSystem] = useState(() => typeof matchMedia === 'function' && matchMedia(query).matches);
  useEffect(() => {
    if (typeof matchMedia !== 'function') return;
    const m = matchMedia(query);
    const on = () => setSystem(m.matches);
    m.addEventListener?.('change', on);
    return () => m.removeEventListener?.('change', on);
  }, []);
  return setting === 'reduce' || system;
}

/**
 * A looping clock for teaching animations: seconds since start, wrapping at `period`, advanced on animation
 * frames while `running` is true. When it stops, the time stays where it was.
 */
export function useLoopTime(period: number, running: boolean) {
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!running || typeof requestAnimationFrame !== 'function') return;
    let frame = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      setT((v) => (v + dt) % period);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [period, running]);
  return [t, setT] as const;
}
