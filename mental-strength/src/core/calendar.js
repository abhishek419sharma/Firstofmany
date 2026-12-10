// Calendar reminders. A web app can't send a notification at a set time without a server, so
// reminders go into the person's own calendar: an .ics file (Apple Calendar, Outlook and most
// others) or a Google Calendar link. Nothing personal goes into them: only the reminder's name,
// a short line about what to do, and the app's address.
import { isTimeString, addDays } from './dates.js';

const pad = (n) => String(n).padStart(2, '0');

/** "2026-12-10" and "07:30" → "20261210T073000": a floating local time, so it follows the device's time zone. */
function stamp(date, time) {
  return `${date.replaceAll('-', '')}T${time.replace(':', '')}00`;
}

function utcStamp(d) {
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
}

/** Escapes text for an iCalendar value. */
function esc(s) {
  return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
}

/** Folds a content line at 75 octets, never splitting a character (RFC 5545, 3.1). */
function fold(line) {
  const enc = new TextEncoder();
  const out = [];
  let cur = '';
  let size = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    // The first line can hold 75 octets; continuation lines start with a space, so 74 more.
    if (size + n > (out.length ? 74 : 75)) {
      out.push(cur);
      cur = '';
      size = 0;
    }
    cur += ch;
    size += n;
  }
  out.push(cur);
  return out.join('\r\n ');
}

/** The day each reminder starts: today if its time hasn't passed yet, otherwise tomorrow. */
export function firstDate(time, now) {
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const hhmm = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  return hhmm < time ? today : addDays(today, 1);
}

/**
 * The reminders to add: morning and evening, each daily for `count` days.
 * @param {{ morning?: string, evening?: string }} times  "HH:MM"
 * @param {{ count: number, now: Date, texts: { morning: {title, body}, evening: {title, body} } }} opts
 */
export function reminderEvents(times, { count, now, texts }) {
  return ['morning', 'evening']
    .filter((k) => isTimeString(times?.[k]))
    .map((k) => ({ id: k, time: times[k], start: firstDate(times[k], now), count, title: texts[k].title, body: texts[k].body }));
}

/**
 * An .ics file with one repeating event per reminder, each with an alert at its start.
 * @param {ReturnType<typeof reminderEvents>} events
 * @param {{ url?: string, now: Date, uid: string }} opts  uid: a random string, so re-adding replaces rather than duplicates
 */
export function icsFile(events, { url = '', now, uid }) {
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mental Strength//Daily reminders//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH'];
  for (const e of events) {
    const body = url ? `${e.body}\n${url}` : e.body;
    lines.push(
      'BEGIN:VEVENT',
      `UID:${uid}-${e.id}@mental-strength`,
      `DTSTAMP:${utcStamp(now)}`,
      `DTSTART:${stamp(e.start, e.time)}`,
      'DURATION:PT10M',
      `RRULE:FREQ=DAILY;COUNT=${e.count}`,
      `SUMMARY:${esc(e.title)}`,
      `DESCRIPTION:${esc(body)}`,
      ...(url ? [`URL:${esc(url)}`] : []),
      'TRANSP:TRANSPARENT',
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      `DESCRIPTION:${esc(e.title)}`,
      'TRIGGER:PT0M',
      'END:VALARM',
      'END:VEVENT',
    );
  }
  lines.push('END:VCALENDAR');
  return `${lines.map(fold).join('\r\n')}\r\n`;
}

/** A link that opens Google Calendar with one repeating reminder filled in, ready to save. */
export function googleCalendarUrl(e, { url = '', timeZone } = {}) {
  const [h, m] = e.time.split(':').map(Number);
  const endMinutes = h * 60 + m + 10;
  // A reminder 10 minutes before midnight ends at midnight, still on the same day for the link.
  const endTime = endMinutes >= 24 * 60 ? '23:59' : `${pad(Math.floor(endMinutes / 60))}:${pad(endMinutes % 60)}`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: e.title,
    details: url ? `${e.body}\n${url}` : e.body,
    dates: `${stamp(e.start, e.time)}/${stamp(e.start, endTime)}`,
    recur: `RRULE:FREQ=DAILY;COUNT=${e.count}`,
  });
  if (timeZone) params.set('ctz', timeZone);
  return `https://calendar.google.com/calendar/render?${params}`;
}

/**
 * How many days the reminders repeat: the days left in the journey plus a week for days that
 * slip, and never less than two weeks.
 */
export function reminderCount(totalDays, doneDays) {
  return Math.max(14, totalDays - doneDays + 7);
}

/**
 * The nudge Today shows when the app is opened after the evening reminder time: check-in time if
 * the day's challenge is chosen, otherwise a reminder that there's still time (an Easy challenge
 * takes a few minutes). Mornings need no nudge: Today already leads with the lesson.
 * An evening time after midnight (earlier than the morning one) gets no nudge: the app's day has
 * already moved on by then, and comparing clock times would show it all day.
 * @param {{ times: { morning?: string, evening?: string }, now: Date, step: 'learn'|'reflect'|'act'|'checkin'|null }} input
 * @returns {'checkin'|'late'|null}
 */
export function eveningNudge({ times, now, step }) {
  if (!step || !isTimeString(times?.evening)) return null;
  if (isTimeString(times.morning) && times.evening <= times.morning) return null;
  const hhmm = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  if (hhmm < times.evening) return null;
  return step === 'checkin' ? 'checkin' : 'late';
}
