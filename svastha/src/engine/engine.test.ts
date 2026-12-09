import { describe, expect, it } from 'vitest';
import { createRequire } from 'node:module';
import { parseRich, toPlain, lintRich } from './richtext';
import { sunTimesUTC, localSun } from './sun';
import { clockBlocks, blockAt, minutesLeft } from './clock';
import { sixSeasonNow, threeSeasonNow, DOSHA_CYCLE, cycleIn, flaringIn } from './seasons';
import { toPercent, classify, assess } from './scoring';
import { personalFocus, pickForYou } from './focus';
import { review, newCard, buildQueue } from './srs';
import { lessonState, nextLesson, withAttempt } from './unlock';
import { touchStreak, liveStreak, emptyStreak, isEarned } from './badges';
import { normalizeTerm, snippet } from './search';
import { shuffle, mulberry32 } from './random';
import { addDays, daysBetween, parseHM, toHM, weekOf, ymdFromISO, zonedParts } from './dates';
import type { AssessmentQuestion, Badge } from '@/content/schema';

const SunCalc = createRequire(import.meta.url)('suncalc') as typeof import('suncalc');

describe('rich text', () => {
  it('parses every kind of markup', () => {
    const t = parseRich('A **bold [[agni]]** word, *em*, {sa|āyurveda}, {deva|आयुर्वेद}, {hi-Latn|haldi doodh}, [[vata|Vata]][^ah-su-1] and [map](/learn).');
    expect(t.map((x) => x.t)).toEqual(['text', 'b', 'text', 'em', 'text', 'sa', 'text', 'deva', 'text', 'hiLatn', 'text', 'term', 'cite', 'text', 'link', 'text']);
    const b = t[1] as { t: 'b'; c: { t: string }[] };
    expect(b.c.map((x) => x.t)).toEqual(['text', 'term']);
  });
  it('makes plain text', () => {
    expect(toPlain('The **three** [[dosha|doshas]] and {sa|vāta}[^x].')).toBe('The three doshas and vāta.');
  });
  it('lints IAST outside markup, unknown ids and NFC', () => {
    const known = { terms: new Set(['agni']), refs: new Set(['r1']) };
    expect(lintRich('Fine: [[agni]] and {sa|vāta}[^r1].', known)).toEqual([]);
    expect(lintRich('Bare vāta here', known)[0]).toMatch(/IAST outside markup/);
    expect(lintRich('[[nope]] [^bad]', known)).toHaveLength(2);
    expect(lintRich('Bare आयुर्वेद', known)[0]).toMatch(/Devanagari/);
    expect(lintRich('{sa|saṃsāra}', known)).toEqual([]);
    expect(lintRich('{sa|āyurveda}', known)).toContain('text is not Unicode NFC');
    expect(lintRich('{sa|saṁsāra}', known)[0]).toMatch(/non-IAST/);
    expect(lintRich('An *unclosed emphasis', known)[0]).toMatch(/unbalanced/);
  });
});

describe('sunrise and sunset (NOAA) agree with an independent algorithm within 2 minutes', () => {
  const places = [
    { name: 'Delhi', lat: 28.61, lon: 77.21 },
    { name: 'Mumbai', lat: 19.08, lon: 72.88 },
    { name: 'Chennai', lat: 13.08, lon: 80.27 },
    { name: 'London', lat: 51.51, lon: -0.13 },
    { name: 'New York', lat: 40.71, lon: -74.01 },
    { name: 'Sydney', lat: -33.87, lon: 151.21 },
  ];
  for (const p of places) {
    it(p.name, () => {
      for (let m = 1; m <= 12; m++) {
        for (const d of [1, 15]) {
          const ours = sunTimesUTC({ y: 2026, m, d }, p.lat, p.lon);
          const localNoonUTC = Date.UTC(2026, m - 1, d, 12) - (p.lon / 15) * 3_600_000;
          const ref = SunCalc.getTimes(new Date(localNoonUTC), p.lat, p.lon);
          const base = Date.UTC(2026, m - 1, d);
          const refRise = (ref.sunrise!.getTime() - base) / 60000;
          const refSet = (ref.sunset!.getTime() - base) / 60000;
          expect(Math.abs(ours.sunrise! - refRise), `${p.name} ${m}/${d} sunrise`).toBeLessThan(2);
          expect(Math.abs(ours.sunset! - refSet), `${p.name} ${m}/${d} sunset`).toBeLessThan(2);
        }
      }
    });
  }
  it('converts to local clock time in the place’s time zone', () => {
    const delhi = localSun({ y: 2026, m: 6, d: 21 }, { lat: 28.61, lon: 77.21, tz: 'Asia/Kolkata' });
    expect(delhi.sunrise).toBeGreaterThan(5 * 60 + 15);
    expect(delhi.sunrise).toBeLessThan(5 * 60 + 35);
    const sydney = localSun({ y: 2026, m: 12, d: 5 }, { lat: -33.87, lon: 151.21, tz: 'Australia/Sydney' });
    expect(sydney.sunrise).toBeGreaterThan(5 * 60 + 30);
    expect(sydney.sunrise).toBeLessThan(5 * 60 + 50);
  });
  it('falls back to 6:00 with no place, and in polar day or night', () => {
    expect(localSun({ y: 2026, m: 3, d: 1 }, null)).toMatchObject({ sunrise: 360, sunset: 1080, source: 'default' });
    expect(localSun({ y: 2026, m: 6, d: 21 }, { lat: 78.22, lon: 15.65, tz: 'Arctic/Longyearbyen' }).source).toBe('polar');
    expect(sunTimesUTC({ y: 2026, m: 12, d: 21 }, 78.22, 15.65).polar).toBe('night');
  });
});

describe('dosha clock', () => {
  it('simple clock with sunrise at 6:00 gives the anchor times', () => {
    const b = clockBlocks('simple', 360, 1080);
    expect(b.map((x) => [x.dosha, toHM(x.start), toHM(x.end)])).toEqual([
      ['kapha', '06:00', '10:00'], ['pitta', '10:00', '14:00'], ['vata', '14:00', '18:00'],
      ['kapha', '18:00', '22:00'], ['pitta', '22:00', '02:00'], ['vata', '02:00', '06:00'],
    ]);
    expect(blockAt(b, 0).dosha).toBe('pitta');
    expect(blockAt(b, 23 * 60 + 59).part).toBe('night');
    expect(blockAt(b, 5 * 60 + 59).dosha).toBe('vata');
    expect(minutesLeft(blockAt(b, 13 * 60), 13 * 60)).toBe(60);
  });
  it('classical clock divides day and night into thirds', () => {
    const b = clockBlocks('classical', 300, 1140); // 5:00 to 19:00
    expect(b[0]).toMatchObject({ dosha: 'kapha', start: 300, end: 300 + 280 });
    expect(b[2]).toMatchObject({ dosha: 'vata', end: 1140 });
    expect(b[3]).toMatchObject({ dosha: 'kapha', start: 1140, part: 'night' });
    expect(b[5]!.end).toBe(300);
  });
});

describe('seasons', () => {
  const six = (iso: string, hemisphere: 'north' | 'south' = 'north') => sixSeasonNow(ymdFromISO(iso), { hemisphere });
  it('finds the six seasons at every boundary', () => {
    expect(six('2026-01-14').key).toBe('hemanta');
    expect(six('2026-01-15').key).toBe('shishira');
    expect(six('2026-03-15').key).toBe('vasanta');
    expect(six('2026-05-14').key).toBe('vasanta');
    expect(six('2026-05-15').key).toBe('grishma');
    expect(six('2026-07-15').key).toBe('varsha');
    expect(six('2026-09-15').key).toBe('sharad');
    expect(six('2026-11-15').key).toBe('hemanta');
    expect(six('2026-12-31').key).toBe('hemanta');
    expect(six('2026-12-31').end).toBe('2027-01-15');
  });
  it('flips for the southern hemisphere', () => {
    expect(six('2026-07-15', 'south').key).toBe('shishira');
    expect(six('2026-01-15', 'south').key).toBe('varsha');
    expect(six('2026-12-05', 'south').key).toBe('grishma');
  });
  it('marks the 14-day ritu sandhi around each boundary', () => {
    expect(six('2026-01-07').junction).toBeNull();
    expect(six('2026-01-08').junction).toMatchObject({ day: 1, from: 'hemanta', to: 'shishira', boundary: '2026-01-15' });
    expect(six('2026-01-14').junction?.day).toBe(7);
    expect(six('2026-01-15').junction?.day).toBe(8);
    expect(six('2026-01-21').junction).toMatchObject({ day: 14, from: 'hemanta', to: 'shishira' });
    expect(six('2026-01-22').junction).toBeNull();
  });
  it('supports custom start dates', () => {
    const custom = { shishira: { month: 1, day: 1 }, vasanta: { month: 3, day: 1 }, grishma: { month: 5, day: 1 }, varsha: { month: 7, day: 1 }, sharad: { month: 9, day: 1 }, hemanta: { month: 11, day: 1 } };
    const s = sixSeasonNow({ y: 2026, m: 2, d: 28 }, { hemisphere: 'north', seasonModel: 'custom', custom });
    expect(s).toMatchObject({ key: 'shishira', model: 'custom' });
  });
  it('temperate three-season model', () => {
    expect(threeSeasonNow({ y: 2026, m: 10, d: 1 }, 'north').key).toBe('vata');
    expect(threeSeasonNow({ y: 2027, m: 1, d: 31 }, 'north').key).toBe('vata');
    expect(threeSeasonNow({ y: 2026, m: 2, d: 1 }, 'north').key).toBe('kapha');
    expect(threeSeasonNow({ y: 2026, m: 6, d: 1 }, 'north').key).toBe('pitta');
    expect(threeSeasonNow({ y: 2026, m: 4, d: 1 }, 'south').key).toBe('vata');
  });
  it('keeps build, flare and settle exactly as the accuracy anchors give them', () => {
    expect(DOSHA_CYCLE).toEqual({
      vata: { builds: 'grishma', flares: 'varsha', settles: 'sharad' },
      pitta: { builds: 'varsha', flares: 'sharad', settles: 'hemanta' },
      kapha: { builds: 'shishira', flares: 'vasanta', settles: 'grishma' },
    });
    expect(cycleIn('varsha')).toEqual({ vata: 'flares', pitta: 'builds' });
    expect(cycleIn('grishma')).toEqual({ vata: 'builds', kapha: 'settles' });
    expect(flaringIn('hemanta')).toBeNull();
  });
});

describe('assessment scoring', () => {
  it('percentages always add to 100', () => {
    const rnd = mulberry32(7);
    for (let i = 0; i < 500; i++) {
      const p = toPercent({ vata: rnd() * 20, pitta: rnd() * 20, kapha: rnd() * 20 });
      expect(p.vata + p.pitta + p.kapha).toBe(100);
    }
    expect(toPercent({ vata: 1, pitta: 1, kapha: 1 })).toEqual({ vata: 34, pitta: 33, kapha: 33 });
  });
  it('applies the type thresholds and close calls', () => {
    expect(classify({ vata: 34, pitta: 33, kapha: 33 })).toMatchObject({ type: 'VPK', closeCall: false });
    expect(classify({ vata: 38, pitta: 34, kapha: 28 })).toMatchObject({ type: 'VPK', closeCall: true });
    expect(classify({ vata: 25, pitta: 40, kapha: 35 })).toMatchObject({ type: 'PK', order: ['pitta', 'kapha', 'vata'], closeCall: false });
    expect(classify({ vata: 45, pitta: 40, kapha: 15 })).toMatchObject({ type: 'VP' });
    expect(classify({ vata: 60, pitta: 25, kapha: 15 })).toMatchObject({ type: 'V', closeCall: false });
    expect(classify({ vata: 20, pitta: 30, kapha: 50 })).toMatchObject({ type: 'K', closeCall: false });
    expect(classify({ vata: 12, pitta: 38, kapha: 50 })).toMatchObject({ type: 'K', closeCall: true });
  });
  it('weights domains for the full assessment but not for the quick quiz', () => {
    const qs: AssessmentQuestion[] = [
      { id: 'pk-frame-01', set: 'prakriti', domain: 'frame', prompt: { en: 'q' }, options: [{ id: 'a', text: { en: 'a' }, score: { vata: 1 } }, { id: 'b', text: { en: 'b' }, score: { pitta: 1 } }, { id: 'c', text: { en: 'c' }, score: { kapha: 1 } }] },
      { id: 'pk-mind-01', set: 'prakriti', domain: 'mind', prompt: { en: 'q' }, options: [{ id: 'a', text: { en: 'a' }, score: { vata: 1 } }, { id: 'b', text: { en: 'b' }, score: { pitta: 1 } }, { id: 'c', text: { en: 'c' }, score: { kapha: 1 } }] },
    ];
    const full = assess('prakriti', qs, { 'pk-frame-01': 'a', 'pk-mind-01': 'b' }, { version: 1 });
    expect(full.percent).toEqual({ vata: 67, pitta: 33, kapha: 0 });
    const quick = assess('quick', qs, { 'pk-frame-01': 'a', 'pk-mind-01': 'b' }, { version: 1 });
    expect(quick.percent).toEqual({ vata: 50, pitta: 50, kapha: 0 });
    const vik = assess('vikriti', qs, { 'pk-frame-01': 'a' }, { version: 1 });
    expect(vik.steady).toBe(true);
  });
});

describe('personal focus', () => {
  const r = (percent: { vata: number; pitta: number; kapha: number }, set: 'quick' | 'prakriti' | 'vikriti' = 'prakriti', steady?: boolean) => ({ set, version: 1, takenAt: '', answers: {}, percent, ...classify(percent), ...(steady === undefined ? {} : { steady }) });
  it('follows prakriti, then vikriti when a dosha is clearly raised', () => {
    expect(personalFocus({}, null).focus).toBeNull();
    expect(personalFocus({ quick: r({ vata: 60, pitta: 25, kapha: 15 }, 'quick') }, null)).toMatchObject({ focus: 'vata', basis: 'quick', provisional: true });
    const pk = r({ vata: 20, pitta: 45, kapha: 35 });
    const f = personalFocus({ prakriti: pk }, null);
    expect(f).toMatchObject({ focus: 'pitta', type: 'PK', basis: 'prakriti' });
    expect(f.weights.pitta! + f.weights.kapha!).toBeCloseTo(1);
    expect(personalFocus({ prakriti: pk, vikriti: r({ vata: 35, pitta: 40, kapha: 25 }, 'vikriti', false) }, null)).toMatchObject({ focus: 'vata', basis: 'vikriti' });
    expect(personalFocus({ prakriti: pk, vikriti: r({ vata: 35, pitta: 40, kapha: 25 }, 'vikriti', true) }, null).basis).toBe('prakriti');
    expect(personalFocus({ prakriti: r({ vata: 34, pitta: 33, kapha: 33 }) }, 'pitta').focus).toBe('pitta');
  });
  it('picks the right "For you" text', () => {
    const fy = { vata: { en: 'V' }, pitta: { en: 'P' }, kapha: { en: 'K' }, dual: { PK: { en: 'PK' } }, unassessed: { en: 'U' } };
    expect(pickForYou(fy, personalFocus({}, null)).texts[0]!.text.en).toBe('U');
    expect(pickForYou(fy, personalFocus({ prakriti: r({ vata: 20, pitta: 45, kapha: 35 }) }, null)).texts[0]!.text.en).toBe('PK');
    expect(pickForYou(fy, personalFocus({ prakriti: r({ vata: 45, pitta: 40, kapha: 15 }) }, null)).texts.map((t) => t.text.en)).toEqual(['V', 'P']);
  });
});

describe('flashcards (SM-2)', () => {
  it('schedules 1, 6, then interval × ease days', () => {
    let c = newCard('term:agni', '2026-01-01');
    c = review(c, 'good', '2026-01-01');
    expect(c).toMatchObject({ intervalDays: 1, due: '2026-01-02', reps: 1, ease: 2.5 });
    c = review(c, 'good', '2026-01-02');
    expect(c).toMatchObject({ intervalDays: 6, due: '2026-01-08' });
    c = review(c, 'easy', '2026-01-08');
    expect(c.intervalDays).toBe(15);
    expect(c.ease).toBeCloseTo(2.6);
    c = review(c, 'again', '2026-01-23');
    expect(c).toMatchObject({ reps: 0, intervalDays: 1, lapses: 1, ease: 2.6 });
  });
  it('never lets ease fall below 1.3', () => {
    let c = newCard('x', '2026-01-01');
    for (let i = 0; i < 30; i++) c = review(c, 'hard', '2026-01-01');
    expect(c.ease).toBe(1.3);
  });
  it('limits new cards to 20 a day', () => {
    const pool = Array.from({ length: 50 }, (_, i) => `c${i}`);
    expect(buildQueue(pool, {}, '2026-01-01', 0).fresh).toHaveLength(20);
    expect(buildQueue(pool, {}, '2026-01-01', 15).fresh).toHaveLength(5);
    const states = { c0: { ...newCard('c0', '2026-01-01'), reps: 1, due: '2026-01-01' } };
    expect(buildQueue(pool, states, '2026-01-01', 0).due).toEqual(['c0']);
  });
});

describe('unlocks and mastery', () => {
  const order = ['1.1', '1.2', '1.3', '2.1'];
  it('unlocks the next lesson after any quiz score', () => {
    expect(lessonState(order, '1.1', {}, false)).toBe('available');
    expect(lessonState(order, '1.2', {}, false)).toBe('locked');
    const p = { '1.1': withAttempt(undefined, 2, [], '2026-01-01') };
    expect(lessonState(order, '1.1', p, false)).toBe('completed');
    expect(lessonState(order, '1.2', p, false)).toBe('available');
    expect(lessonState(order, '1.3', p, false)).toBe('locked');
    expect(lessonState(order, '2.1', {}, true)).toBe('available');
    expect(nextLesson(order, p)).toBe('1.2');
  });
  it('marks 4/5 as mastered and keeps the best score', () => {
    let p = withAttempt(undefined, 4, [], 'a');
    p = withAttempt(p, 2, [], 'b');
    expect(p).toMatchObject({ best: 4, mastered: true, completedAt: 'a' });
    expect(p.attempts).toHaveLength(2);
  });
});

describe('streaks and badges', () => {
  it('counts consecutive days', () => {
    let s = touchStreak(emptyStreak, '2026-01-01');
    s = touchStreak(s, '2026-01-02');
    s = touchStreak(s, '2026-01-02');
    expect(s).toEqual({ current: 2, best: 2, lastDay: '2026-01-02' });
    s = touchStreak(s, '2026-01-05');
    expect(s).toEqual({ current: 1, best: 2, lastDay: '2026-01-05' });
    expect(liveStreak(s, '2026-01-06')).toBe(1);
    expect(liveStreak(s, '2026-01-07')).toBe(0);
  });
  it('earns a module badge when every lesson is complete', () => {
    const b: Badge = { id: 'first-leaf', title: { en: 'First Leaf' }, description: { en: 'd' }, emblem: 'leaf', rule: { kind: 'module-complete', module: 'm1' } };
    const facts = { completedLessons: new Set(['1.1', '1.2']), masteredCount: 0, moduleLessons: { m1: ['1.1', '1.2', '1.3'] }, assessments: { quick: false, full: false }, cardsReviewed: 0, bestStreak: 0, examPassed: false };
    expect(isEarned(b, facts)).toBe(false);
    facts.completedLessons.add('1.3');
    expect(isEarned(b, facts)).toBe(true);
  });
});

describe('search normalisation', () => {
  it('folds diacritics and common spellings', () => {
    expect(normalizeTerm('kaṣāya')).toBe(normalizeTerm('kashaya'));
    expect(normalizeTerm('kasaya')).toBe(normalizeTerm('Kashaaya'));
    expect(normalizeTerm('moong')).toBe(normalizeTerm('mung'));
    expect(normalizeTerm('chakra')).toBe(normalizeTerm('cakra'));
    expect(normalizeTerm('ṛṣi')).toBe(normalizeTerm('rishi'));
    expect(normalizeTerm('Śarīra')).toBe(normalizeTerm('shariira'));
    expect(normalizeTerm('आयुर्वेद')).toBe('आयुर्वेद');
  });
  it('makes snippets around the match', () => {
    const s = snippet('Agni is the digestive fire. It transforms food into the body, and when it is weak, ama forms in the gut and the channels become clogged over time.', 'ama', 60);
    expect(s).toMatch(/ama/);
    expect(s.startsWith('…')).toBe(true);
  });
});

describe('helpers', () => {
  it('dates', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(addDays('2028-02-28', 1)).toBe('2028-02-29');
    expect(daysBetween('2026-01-01', '2026-03-01')).toBe(59);
    expect(weekOf('2026-12-09')).toEqual(['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13']);
    expect(weekOf('2026-12-13')[0]).toBe('2026-12-07');
    expect(weekOf('2026-12-14')[0]).toBe('2026-12-14');
    expect(weekOf('2027-01-01')).toContain('2026-12-28');
    expect(parseHM('6:30')).toBe(390);
    expect(parseHM('24:00')).toBeNull();
    expect(toHM(-30)).toBe('23:30');
    expect(zonedParts(new Date(Date.UTC(2026, 0, 1, 20, 0)), 'Asia/Kolkata')).toMatchObject({ y: 2026, m: 1, d: 2, minutes: 90 });
  });
  it('seeded shuffle is reproducible', () => {
    expect(shuffle([1, 2, 3, 4, 5, 6], 42)).toEqual(shuffle([1, 2, 3, 4, 5, 6], 42));
    expect(shuffle([1, 2, 3, 4, 5, 6], 42).sort()).toEqual([1, 2, 3, 4, 5, 6]);
  });
});
