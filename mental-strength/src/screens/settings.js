import { html, live, ifDefined } from '../../vendor/lit.js';
import { icons } from '../ui/icons.js';
import { regionSelect, disclaimerNote } from '../ui/parts.js';
import { download } from '../ui/download.js';
import { VERSION } from '../core/version.js';
import { formatDate, formatTime, currentTimeZone } from '../core/dates.js';
import { newId } from '../core/ids.js';
import { reminderEvents, icsFile, googleCalendarUrl } from '../core/calendar.js';
import { LEVELS } from '../controller.js';
import { isComplete } from '../core/journey.js';
import { retestKind } from './retest.js';

const DAY_MS = 86400000;

// ---------- the settings list ----------

/** Settings: one row per area, each showing how it's set now. */
export function settingsScreen(ctx) {
  const { t, c } = ctx;
  const p = c.state.profile;
  const d = c.state.display;
  const lock = c.state.lock;
  const country = c.regionInfo?.name || '';
  const level = t(`levels.${p.defaultLevel || 'medium'}`);
  let lockAbout = t('settingsMenu.lockOff');
  if (lock) lockAbout = lock.autoLockMinutes ? t('settingsMenu.lockOn', { n: lock.autoLockMinutes }) : t('settingsMenu.lockOnNow');
  else if (!c.lockAvailable) lockAbout = t('settingsMenu.lockUnavailable');
  const items = [
    {
      path: '/settings/reminders',
      title: t('settingsMenu.reminders'),
      about: t('settingsMenu.remindersAbout', {
        morning: formatTime(p.reminders.morning, ctx.locale),
        evening: formatTime(p.reminders.evening, ctx.locale),
      }),
    },
    {
      path: '/settings/journey',
      title: t('settingsMenu.journey'),
      about: c.round > 1 ? t('settingsMenu.journeyRound', { n: c.round, level }) : t('settingsMenu.journeyAbout', { level }),
    },
    {
      path: '/settings/help',
      title: t('settingsMenu.help'),
      about: p.trustedContact
        ? t('settingsMenu.helpContact', { country, name: p.trustedContact.name })
        : t('settingsMenu.helpNoContact', { country }),
    },
    {
      path: '/settings/display',
      title: t('settingsMenu.display'),
      about: t('settingsMenu.displayAbout', { theme: t(`display.themes.${d.theme}`), text: t(`display.texts.${d.text}`) }),
    },
    { path: '/settings/lock', title: t('settingsMenu.lock'), about: lockAbout },
    {
      path: '/settings/data',
      title: t('settingsMenu.data'),
      about: c.state.lastBackup
        ? t('settingsMenu.dataLast', { date: formatDate(c.state.lastBackup, ctx.locale) })
        : t('settingsMenu.dataNever'),
    },
    { path: '/settings/about', title: t('settingsMenu.about'), about: t('settingsMenu.aboutAbout', { version: VERSION }) },
  ];
  return html`
    <h1 tabindex="-1">${t('settings.title')}</h1>
    <ul class="result-list settings-list">
      ${items.map(
        (it) => html`<li>
          <a href=${ctx.href(it.path)} @click=${ctx.link(it.path)}>
            <span class="title">${it.title}</span>
            <span class="preview">${it.about}</span>
            ${icons.chevron()}
          </a>
        </li>`,
      )}
    </ul>
    ${c.testingTools ? testTools(ctx) : ''} ${disclaimerNote(ctx)}
  `;
}

// ---------- reminders ----------

function rhythmForm(ctx) {
  const { t, c } = ctx;
  const p = c.state.profile;
  const submit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    await c.saveRhythm({ morning: f.get('morning'), evening: f.get('evening'), ifThen: f.get('ifThen') });
    ctx.setUi({ rhythmSaved: true });
  };
  return html`<form @submit=${submit} @input=${() => ctx.ui.rhythmSaved && ctx.setUi({ rhythmSaved: false })}>
    <div class="field">
      <label for="set-morning">${t('rhythm.morningLabel')}</label>
      <input id="set-morning" name="morning" type="time" required .value=${p.reminders.morning} />
    </div>
    <div class="field">
      <label for="set-evening">${t('rhythm.eveningLabel')}</label>
      <input id="set-evening" name="evening" type="time" required .value=${p.reminders.evening} />
    </div>
    <div class="field">
      <label for="set-ifthen">${t('rhythm.ifThenLabel')}</label>
      <input id="set-ifthen" name="ifThen" type="text" maxlength="200" autocomplete="off"
        placeholder=${t('rhythm.ifThenPlaceholder')} .value=${p.ifThen || ''} />
    </div>
    <div class="btn-row">
      <button class="btn btn-secondary" type="submit">${t('settings.save')}</button>
    </div>
    <p class="status-text" role="status">${ctx.ui.rhythmSaved ? t('settings.saved') : ''}</p>
  </form>`;
}

/**
 * The address reminders open: this page, at Today. The query string is left out, in case the
 * page that holds the app keeps anything private there.
 */
function appAddress(ctx) {
  // The Android app's internal address means nothing outside it.
  if (globalThis.MSAndroid) return '';
  try {
    const u = new URL(globalThis.location.href);
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return '';
    const hash = ctx.href('/today');
    u.search = '';
    u.hash = hash === '#' ? '' : hash;
    return u.href;
  } catch {
    return '';
  }
}

function calendarEvents(ctx) {
  const { t, c } = ctx;
  const text = (k) => ({ title: t(`reminders.${k}Title`), body: t(`reminders.${k}Body`) });
  // The real clock: calendar reminders are for real days, even while testing.
  return reminderEvents(c.state.profile.reminders, {
    count: c.reminderCount(),
    now: new Date(),
    texts: { morning: text('morning'), evening: text('evening') },
  });
}

export function remindersScreen(ctx) {
  const { t, c } = ctx;
  const events = calendarEvents(ctx);
  const url = appAddress(ctx);
  const saveFile = () => {
    // One id for good, so most calendars update the reminders when they're added again.
    const p = c.state.profile;
    const uid = p.calendarId || newId('cal');
    if (!p.calendarId) c.saveProfile({ calendarId: uid });
    download(ctx.host, {
      name: 'mental-strength-reminders.ics',
      type: 'text/calendar;charset=utf-8',
      text: icsFile(events, { url, now: new Date(), uid }),
    });
    ctx.setUi({ icsSaved: true });
  };
  const google = (e) => googleCalendarUrl(e, { url, timeZone: currentTimeZone() });
  return html`
    <h1 tabindex="-1">${t('reminders.title')}</h1>
    <p class="lead">${t('reminders.lead')}</p>

    <section class="section" aria-labelledby="rem-times">
      <h2 id="rem-times">${t('reminders.timesTitle')}</h2>
      ${rhythmForm(ctx)}
    </section>

    <section class="section" aria-labelledby="rem-calendar">
      <h2 id="rem-calendar">${t('reminders.calendarTitle')}</h2>
      <p>${t('reminders.calendarWhy')}</p>
      <p>${t('reminders.calendarWhat', { n: events[0]?.count || c.reminderCount() })}</p>
      <div class="btn-row">
        <button class="btn btn-primary" type="button" aria-describedby="rem-file-hint" @click=${saveFile}>${t('reminders.download')}</button>
      </div>
      <p class="hint" id="rem-file-hint">${t('reminders.downloadHint')}</p>
      <p class="status-text" role="status">${ctx.ui.icsSaved ? t('reminders.downloaded') : ''}</p>
      <div class="card card-soft">
        <h3>${t('reminders.googleTitle')}</h3>
        <p>${t('reminders.googleBody')}</p>
        <ul class="plain-list">
          ${events.map(
            (e) => html`<li class="link-row">
              <a href=${google(e)} target="_blank" rel="noopener noreferrer"
                >${t(e.id === 'morning' ? 'reminders.googleMorning' : 'reminders.googleEvening')} ${icons.external()}<span class="sr-only">
                  ${t('reminders.newTab')}</span
                ></a
              >
            </li>`,
          )}
        </ul>
        <p class="small">${t('reminders.googlePrivacy')}</p>
      </div>
      <p class="small muted">${t('reminders.changeNote')}</p>
    </section>

    <section class="section" aria-labelledby="rem-app">
      <h2 id="rem-app">${t('reminders.inAppTitle')}</h2>
      <p>${t('reminders.inAppBody')}</p>
    </section>
  `;
}

// ---------- your journey ----------

/** The level the Act screen starts on. You can still choose another level each day. */
function levelForm(ctx) {
  const { t, c } = ctx;
  const current = c.state.profile?.defaultLevel || 'medium';
  return html`<fieldset>
    <legend class="label">${t('settings.levelLabel')}</legend>
    <div class="chips">
      ${LEVELS.map(
        (lv) => html`<label class="chip">
          <input type="radio" name="default-level" value=${lv} .checked=${live(current === lv)} @change=${() => c.setDefaultLevel(lv)} /><span
            >${t(`levels.${lv}`)}</span
          >
        </label>`,
      )}
    </div>
    <p class="hint">${t('settings.levelHint')}</p>
  </fieldset>`;
}

export function journeySettingsScreen(ctx) {
  const { t, c } = ctx;
  const extra = retestKind(c) === 'extra';
  return html`
    <h1 tabindex="-1">${t('again.settingsTitle')}</h1>
    ${c.round > 1 ? html`<p class="lead">${t('again.roundNow', { n: c.round })}</p>` : ''}

    <section class="section" aria-labelledby="set-level">
      <h2 id="set-level">${t('settings.levelTitle')}</h2>
      ${levelForm(ctx)}
    </section>

    <section class="section" aria-labelledby="set-again">
      <h2 id="set-again">${t('again.roundTitle')}</h2>
      ${c.canGoAgain()
        ? html`<p>${t('again.ready')}</p>
            <p class="link-row"><a href=${ctx.href('/journey/again')} @click=${ctx.link('/journey/again')}>${t('again.link')}</a></p>`
        : html`<p class="muted">${t('again.notYet')}</p>`}
    </section>

    ${extra
      ? html`<section class="section" aria-labelledby="set-monthly">
          <h2 id="set-monthly">${t('again.monthlyTitle')}</h2>
          <p>${t('again.monthlyBody')}</p>
          ${c.monthlyCheckDue() ? html`<p>${t('again.monthlyDue')}</p>` : ''}
          <p class="link-row"><a href=${ctx.href('/retest')} @click=${ctx.link('/retest')}>${t('again.monthlyLink')}</a></p>
        </section>`
      : ''}
  `;
}

// ---------- country and trusted contact ----------

function contactForm(ctx) {
  const { t, c } = ctx;
  const contact = c.state.profile.trustedContact;
  const submit = async (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const ok = await c.saveTrustedContact({ name: f.get('name'), phone: f.get('phone') });
    ctx.setUi({ contactError: !ok, contactSaved: ok });
  };
  const remove = async () => {
    await c.removeTrustedContact();
    ctx.setUi({ contactError: false, contactSaved: false });
  };
  return html`<form @submit=${submit} novalidate>
    <p class="hint">${t('settings.contactHint')}</p>
    <div class="field">
      <label for="contact-name">${t('settings.contactName')}</label>
      <input id="contact-name" name="name" type="text" maxlength="60" autocomplete="off" .value=${contact?.name || ''} />
    </div>
    <div class="field">
      <label for="contact-phone">${t('settings.contactPhone')}</label>
      <input id="contact-phone" name="phone" type="tel" maxlength="30" autocomplete="off" inputmode="tel"
        .value=${contact?.phone || ''} aria-invalid=${ctx.ui.contactError ? 'true' : 'false'}
        aria-describedby="contact-status" />
    </div>
    <p class=${ctx.ui.contactError ? 'error-text' : 'status-text'} id="contact-status" role="status">
      ${ctx.ui.contactError ? t('settings.contactInvalid') : ctx.ui.contactSaved ? t('settings.saved') : ''}
    </p>
    <div class="btn-row">
      <button class="btn btn-secondary" type="submit">${t('settings.contactSave')}</button>
      ${contact ? html`<button class="btn btn-quiet" type="button" @click=${remove}>${t('settings.contactRemove')}</button>` : ''}
    </div>
  </form>`;
}

export function helpSettingsScreen(ctx) {
  const { t } = ctx;
  return html`
    <h1 tabindex="-1">${t('settingsMenu.help')}</h1>

    <section class="section" aria-labelledby="set-country">
      <h2 id="set-country">${t('settings.countryTitle')}</h2>
      ${regionSelect(ctx, 'set-region', t('settings.countryLabel'))}
      <p class="small link-row"><a href=${ctx.href('/help')} @click=${ctx.link('/help')}>${t('help.title')}</a></p>
    </section>

    <section class="section" aria-labelledby="set-contact">
      <h2 id="set-contact">${t('settings.contactTitle')}</h2>
      ${contactForm(ctx)}
    </section>
  `;
}

// ---------- display ----------

function choiceGroup(ctx, { name, legend, choices, value, hint, onChange }) {
  const hintId = hint ? `${name}-hint` : undefined;
  return html`<fieldset class="section" aria-describedby=${ifDefined(hintId)}>
    <legend class="label">${legend}</legend>
    <div class="chips">
      ${choices.map(
        ([v, label]) => html`<label class="chip">
          <input type="radio" name=${name} value=${v} .checked=${live(value === v)} @change=${() => onChange(v)} /><span>${label}</span>
        </label>`,
      )}
    </div>
    ${hint ? html`<p class="hint" id=${hintId}>${hint}</p>` : ''}
  </fieldset>`;
}

export function displayScreen(ctx) {
  const { t, c } = ctx;
  const d = c.state.display;
  const options = (group, ids) => ids.map((id) => [id, t(`display.${group}.${id}`)]);
  return html`
    <h1 tabindex="-1">${t('display.title')}</h1>
    ${choiceGroup(ctx, {
      name: 'theme',
      legend: t('display.themeLabel'),
      choices: options('themes', ['system', 'light', 'dark']),
      value: d.theme,
      onChange: (theme) => c.setDisplay({ theme }),
    })}
    ${choiceGroup(ctx, {
      name: 'text',
      legend: t('display.textLabel'),
      choices: options('texts', ['standard', 'large', 'larger']),
      value: d.text,
      hint: t('display.textHint'),
      onChange: (text) => c.setDisplay({ text }),
    })}
    ${choiceGroup(ctx, {
      name: 'motion',
      legend: t('display.motionLabel'),
      choices: options('motions', ['system', 'reduce']),
      value: d.motion,
      hint: t('display.motionHint'),
      onChange: (motion) => c.setDisplay({ motion }),
    })}
  `;
}

// ---------- about ----------

export function aboutScreen(ctx) {
  const { t } = ctx;
  return html`
    <h1 tabindex="-1">${t('settings.aboutTitle')}</h1>
    ${t('settings.aboutBody').map((p) => html`<p>${p}</p>`)}
    <section class="section" aria-labelledby="about-privacy">
      <h2 id="about-privacy">${t('settings.privacyTitle')}</h2>
      ${t('settings.privacyBody').map((p) => html`<p>${p}</p>`)}
      <p class="link-row"><a href=${ctx.href('/settings/data')} @click=${ctx.link('/settings/data')}>${t('settingsMenu.data')}</a></p>
    </section>
    <p class="small muted section">${t('settings.version', { version: VERSION })}</p>
    ${disclaimerNote(ctx)}
  `;
}

// ---------- testing tools ----------

/**
 * Lets you try the journey without waiting a day between lessons. It only moves this app's
 * clock, on this device, and can be put back at any time. Hidden unless the testing-tools
 * attribute is set (see docs/EMBEDDING.md).
 */
function testTools(ctx) {
  const { t, c } = ctx;
  const days = Math.round(c.state.clockOffset / DAY_MS);
  // Open to start with while the clock is ahead; after that, it stays as the person left it.
  const open = ctx.ui.testToolsOpen ?? days > 0;
  const toggled = (e) => {
    if (ctx.ui.testToolsOpen !== e.target.open) ctx.setUi({ testToolsOpen: e.target.open });
  };
  return html`<details class="card test-tools section" ?open=${open} @toggle=${toggled}>
    <summary class="label">${t('settings.testTitle')}</summary>
    <p>${t('settings.testBody')}</p>
    <p class="small" role="status">
      ${days ? t('settings.testAhead', { n: days, date: formatDate(c.today(), ctx.locale) }) : t('settings.testReal')}
    </p>
    <div class="btn-row">
      <button class="btn btn-secondary" @click=${() => c.simulateNextDay()}>${t('settings.testNext')}</button>
      <button class="btn btn-secondary" @click=${() => c.simulateNextDay(30)}>${t('settings.testMonth')}</button>
      ${days ? html`<button class="btn btn-quiet" @click=${() => c.resetClock()}>${t('settings.testReset')}</button>` : ''}
    </div>
    <p class="hint">${t('settings.testNote')}</p>
    ${fillDaysForm(ctx)}
  </details>`;
}

/** Testing only: marks earlier days as done with sample check-ins, so later days can be tried. */
function fillDaysForm(ctx) {
  const { t, c } = ctx;
  const current = c.days.findIndex((d) => !isComplete(c.state.progress[d.id])) + 1;
  if (!current || current >= c.days.length) return '';
  const fill = async (e) => {
    e.preventDefault();
    if (ctx.ui.filling) return;
    const n = Math.floor(Number(new FormData(e.target).get('fillTo')));
    ctx.setUi({ filling: true });
    try {
      const ok = n > current && n <= c.days.length && (await c.fillDaysUntil(n));
      ctx.setUi({ fillStatus: ok ? t('settings.fillDone', { n }) : t('settings.fillNothing', { n: current }) });
    } finally {
      ctx.setUi({ filling: false });
    }
  };
  return html`<form class="section" @submit=${fill} novalidate>
    <div class="field">
      <label for="fill-to">${t('settings.fillLabel')}</label>
      <input id="fill-to" name="fillTo" type="number" inputmode="numeric" min=${current + 1} max=${c.days.length}
        .value=${String(Math.min(c.days.length, current + 10))} aria-describedby="fill-hint" />
      <p class="hint" id="fill-hint">${t('settings.fillHint', { n: current })}</p>
    </div>
    <button class="btn btn-secondary" type="submit" ?disabled=${!!ctx.ui.filling}>${t('settings.fillButton')}</button>
    <p class="small" role="status">${ctx.ui.fillStatus || ''}</p>
  </form>`;
}
