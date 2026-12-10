import { html, live } from '../../vendor/lit.js';
import { regionSelect, disclaimerNote } from '../ui/parts.js';
import { VERSION } from '../core/version.js';
import { formatDate } from '../core/dates.js';
import { LEVELS } from '../controller.js';
import { isComplete } from '../core/journey.js';

const DAY_MS = 86400000;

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

/**
 * Lets you try the journey without waiting a day between lessons. It only moves this app's
 * clock, on this device, and can be put back at any time.
 */
function testTools(ctx) {
  const { t, c } = ctx;
  const days = Math.round(c.state.clockOffset / DAY_MS);
  return html`<details class="card test-tools section" ?open=${days > 0}>
    <summary class="label">${t('settings.testTitle')}</summary>
    <p>${t('settings.testBody')}</p>
    <p class="small" role="status">
      ${days ? t('settings.testAhead', { n: days, date: formatDate(c.today(), ctx.locale) }) : t('settings.testReal')}
    </p>
    <div class="btn-row">
      <button class="btn btn-secondary" @click=${() => c.simulateNextDay()}>${t('settings.testNext')}</button>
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

function deleteSection(ctx) {
  const { t, c } = ctx;
  if (!ctx.ui.confirmDelete) {
    return html`<button class="btn btn-danger" @click=${() => ctx.setUi({ confirmDelete: true, focus: '#delete-confirm' })}>
      ${t('settings.deleteButton')}
    </button>`;
  }
  const confirm = async () => {
    ctx.setUi({ deleting: true });
    await c.deleteAll();
    ctx.nav('/start', { replace: true });
    await ctx.clearCaches();
  };
  return html`<div class="card" role="group" aria-labelledby="delete-confirm">
    <h3 id="delete-confirm" tabindex="-1">${t('settings.deleteConfirmTitle')}</h3>
    <p>${t('settings.deleteConfirmBody')}</p>
    <div class="btn-row">
      <button class="btn btn-danger confirm" ?disabled=${!!ctx.ui.deleting} @click=${confirm}>${t('settings.deleteConfirm')}</button>
      <button class="btn btn-secondary" ?disabled=${!!ctx.ui.deleting} @click=${() => ctx.setUi({ confirmDelete: false })}>
        ${t('settings.deleteCancel')}
      </button>
    </div>
  </div>`;
}

export function settingsScreen(ctx) {
  const { t } = ctx;
  return html`
    <h1 tabindex="-1">${t('settings.title')}</h1>

    <section class="section" aria-labelledby="set-country">
      <h2 id="set-country">${t('settings.countryTitle')}</h2>
      ${regionSelect(ctx, 'set-region', t('settings.countryLabel'))}
      <p class="small link-row"><a href=${ctx.href('/help')} @click=${ctx.link('/help')}>${t('help.title')}</a></p>
    </section>

    <section class="section" aria-labelledby="set-rhythm">
      <h2 id="set-rhythm">${t('settings.rhythmTitle')}</h2>
      ${rhythmForm(ctx)}
    </section>

    <section class="section" aria-labelledby="set-level">
      <h2 id="set-level">${t('settings.levelTitle')}</h2>
      ${levelForm(ctx)}
    </section>

    <section class="section" aria-labelledby="set-contact">
      <h2 id="set-contact">${t('settings.contactTitle')}</h2>
      ${contactForm(ctx)}
    </section>

    <section class="section" aria-labelledby="set-about">
      <h2 id="set-about">${t('settings.aboutTitle')}</h2>
      ${t('settings.aboutBody').map((p) => html`<p>${p}</p>`)}
    </section>

    <section class="section" aria-labelledby="set-data">
      <h2 id="set-data">${t('settings.privacyTitle')}</h2>
      ${t('settings.privacyBody').map((p) => html`<p>${p}</p>`)}
      ${deleteSection(ctx)}
    </section>

    ${testTools(ctx)}
    <p class="small muted section">${t('settings.version', { version: VERSION })}</p>
    ${disclaimerNote(ctx)}
  `;
}
