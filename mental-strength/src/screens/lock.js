import { html, live, ifDefined } from '../../vendor/lit.js';
import { AUTO_LOCK_CHOICES, MIN_PASSPHRASE } from '../core/lock.js';

/** A passphrase field. Typing stays hidden unless "Show what I type" is ticked. */
function passField(ctx, { id, name, label, hint, autocomplete, invalid = false, describedBy = '' }) {
  const ids = [hint ? `${id}-hint` : '', describedBy].filter(Boolean).join(' ');
  return html`<div class="field">
    <label for=${id}>${label}</label>
    <input
      id=${id}
      name=${name}
      type=${ctx.ui.showPass ? 'text' : 'password'}
      autocomplete=${autocomplete}
      autocapitalize="off"
      spellcheck="false"
      maxlength="200"
      aria-invalid=${invalid ? 'true' : 'false'}
      aria-describedby=${ifDefined(ids || undefined)}
    />
    ${hint ? html`<p class="hint" id="${id}-hint">${hint}</p>` : ''}
  </div>`;
}

function showToggle(ctx) {
  return html`<label class="check-row">
    <input type="checkbox" .checked=${live(!!ctx.ui.showPass)} @change=${(e) => ctx.setUi({ showPass: e.target.checked })} />
    <span>${ctx.t('lock.show')}</span>
  </label>`;
}

function autoLockField(ctx, { value, onChange }) {
  const { t } = ctx;
  return html`<fieldset class="section">
    <legend class="label">${t('lock.autoLabel')}</legend>
    <div class="chips">
      ${AUTO_LOCK_CHOICES.map(
        (m) => html`<label class="chip">
          <input type="radio" name="auto" value=${m} .checked=${live(value === m)} @change=${() => onChange(m)} /><span
            >${t(`lock.auto.${m}`)}</span
          >
        </label>`,
      )}
    </div>
  </fieldset>`;
}

// ---------- the lock screen ----------

/** Shown instead of every screen (except Get help now) while the app is locked. */
export function lockScreen(ctx) {
  const { t, c } = ctx;
  if (ctx.ui.forgot) return forgotView(ctx);
  const error = !!ctx.ui.lockError;
  const submit = async (e) => {
    e.preventDefault();
    if (ctx.ui.unlocking) return;
    const pass = String(new FormData(e.target).get('passphrase') || '');
    if (!pass) return ctx.setUi({ lockError: true, focus: '#unlock-pass' });
    ctx.setUi({ unlocking: true, lockError: false });
    const res = await c.unlock(pass);
    // On success the app opens where you were; this screen is gone.
    if (res.error) ctx.setUi({ unlocking: false, lockError: true, focus: '#unlock-pass' });
  };
  return html`
    <p class="eyebrow">${t('lock.screenEyebrow')}</p>
    <h1 tabindex="-1">${t('lock.screenTitle')}</h1>
    <form @submit=${submit} novalidate>
      ${passField(ctx, {
        id: 'unlock-pass',
        name: 'passphrase',
        label: t('lock.passLabel'),
        autocomplete: 'current-password',
        invalid: error,
        describedBy: 'unlock-status',
      })}
      ${showToggle(ctx)}
      <p class=${error ? 'error-text' : 'status-text'} id="unlock-status" role="status">
        ${error ? t('lock.wrong') : ctx.ui.unlocking ? t('lock.unlocking') : ''}
      </p>
      <div class="actions">
        <button class="btn btn-primary" type="submit" ?disabled=${!!ctx.ui.unlocking}>${t('lock.unlock')}</button>
      </div>
    </form>
    <p class="link-row section">
      <button type="button" class="link-btn" @click=${() => ctx.setUi({ forgot: true, lockError: false, focus: 'main h1' })}>
        ${t('lock.forgot')}
      </button>
    </p>
    <p class="link-row"><a href=${ctx.href('/help')} @click=${ctx.link('/help')}>${t('help.title')}</a></p>
  `;
}

function forgotView(ctx) {
  const { t, c } = ctx;
  const erase = async () => {
    ctx.setUi({ deleting: true });
    await c.deleteAll();
    ctx.nav('/start', { replace: true });
    await ctx.clearCaches();
  };
  return html`
    <h1 tabindex="-1">${t('lock.forgotTitle')}</h1>
    <p>${t('lock.forgotBody')}</p>
    <div class="actions">
      <button class="btn btn-danger" type="button" ?disabled=${!!ctx.ui.deleting} @click=${erase}>${t('lock.forgotDelete')}</button>
      <button class="btn btn-secondary" type="button" ?disabled=${!!ctx.ui.deleting} @click=${() => ctx.setUi({ forgot: false, focus: 'main h1' })}>
        ${t('lock.forgotCancel')}
      </button>
    </div>
    <p class="link-row section"><a href=${ctx.href('/help')} @click=${ctx.link('/help')}>${t('help.title')}</a></p>
  `;
}

// ---------- settings ----------

export function lockSettingsScreen(ctx) {
  const { t, c } = ctx;
  if (c.state.lock) return lockOnView(ctx);
  if (!c.lockAvailable) {
    return html`<h1 tabindex="-1">${t('lock.title')}</h1>
      <p class="lead">${t('lock.lead')}</p>
      <p class="notice">${t('lock.unavailable')}</p>`;
  }
  return lockOffView(ctx);
}

function lockOffView(ctx) {
  const { t, c } = ctx;
  const error = ctx.ui.lockError;
  const auto = ctx.ui.auto ?? 5;
  const submit = async (e) => {
    e.preventDefault();
    if (ctx.ui.working) return;
    const f = new FormData(e.target);
    const pass = String(f.get('passphrase') || '');
    if (pass.length < MIN_PASSPHRASE) return ctx.setUi({ lockError: 'short', focus: '#lock-pass' });
    if (pass !== String(f.get('confirm') || '')) return ctx.setUi({ lockError: 'mismatch', focus: '#lock-confirm' });
    ctx.setUi({ working: true, lockError: null });
    const res = await c.enableLock(pass, { autoLockMinutes: auto });
    ctx.setUi({ working: false, showPass: false, lockError: res.ok ? null : res.error === 'short' ? 'short' : null, focus: 'main h1' });
  };
  return html`
    <h1 tabindex="-1">${t('lock.title')}</h1>
    <p class="status-text" role="status">${ctx.ui.lockOff ? t('lock.offDone') : ''}</p>
    <p class="lead">${t('lock.lead')}</p>
    <div class="notice section">
      <h2 class="notice-title">${t('lock.warningTitle')}</h2>
      <p>${t('lock.warning')}</p>
      <p>
        ${t('lock.warningBackup')}
        <a href=${ctx.href('/settings/data')} @click=${ctx.link('/settings/data')}>${t('lock.backupLink')}</a>
      </p>
    </div>
    <form class="section" @submit=${submit} novalidate>
      ${passField(ctx, {
        id: 'lock-pass',
        name: 'passphrase',
        label: t('lock.passLabel'),
        hint: t('lock.passHint'),
        autocomplete: 'new-password',
        invalid: error === 'short',
        describedBy: 'lock-status',
      })}
      ${passField(ctx, {
        id: 'lock-confirm',
        name: 'confirm',
        label: t('lock.confirmLabel'),
        autocomplete: 'new-password',
        invalid: error === 'mismatch',
        describedBy: 'lock-status',
      })}
      ${showToggle(ctx)} ${autoLockField(ctx, { value: auto, onChange: (m) => ctx.setUi({ auto: m }) })}
      <p class=${error ? 'error-text' : 'status-text'} id="lock-status" role="status">
        ${error ? t(`lock.${error}`) : ctx.ui.working ? t('lock.turningOn') : ''}
      </p>
      <div class="actions">
        <button class="btn btn-primary" type="submit" ?disabled=${!!ctx.ui.working}>${t('lock.turnOn')}</button>
      </div>
    </form>
  `;
}

function lockOnView(ctx) {
  const { t, c } = ctx;
  const minutes = c.state.lock.autoLockMinutes;
  return html`
    <h1 tabindex="-1">${t('lock.title')}</h1>
    <p class="lead">${t('lock.onStatus')} ${minutes ? t('lock.onAfter', { n: minutes }) : t('lock.onNow')}</p>
    <div class="actions">
      <button class="btn btn-primary" type="button" @click=${() => ctx.host.lockNow()}>${t('lock.lockNow')}</button>
    </div>
    ${autoLockField(ctx, {
      value: minutes,
      onChange: async (m) => {
        await c.setAutoLock(m);
        ctx.setUi({ autoSaved: true });
      },
    })}
    <p class="status-text" role="status">${ctx.ui.autoSaved ? t('lock.autoSaved') : ''}</p>

    <section class="section" aria-labelledby="lock-change">
      <h2 id="lock-change">${t('lock.changeTitle')}</h2>
      ${ctx.ui.changing
        ? changeForm(ctx)
        : html`<button class="btn btn-secondary" type="button" @click=${() => ctx.setUi({ changing: true, changed: false, focus: '#change-current' })}>
            ${t('lock.changeButton')}
          </button>`}
      <p class="status-text" role="status">${ctx.ui.changed ? t('lock.changed') : ''}</p>
    </section>

    <section class="section" aria-labelledby="lock-off">
      <h2 id="lock-off">${t('lock.offTitle')}</h2>
      <p>${t('lock.offBody')}</p>
      ${ctx.ui.turningOff
        ? offForm(ctx)
        : html`<button class="btn btn-quiet" type="button" @click=${() => ctx.setUi({ turningOff: true, focus: '#off-current' })}>
            ${t('lock.offButton')}
          </button>`}
    </section>
  `;
}

function changeForm(ctx) {
  const { t, c } = ctx;
  const error = ctx.ui.changeError;
  const submit = async (e) => {
    e.preventDefault();
    if (ctx.ui.working) return;
    const f = new FormData(e.target);
    const next = String(f.get('next') || '');
    if (next.length < MIN_PASSPHRASE) return ctx.setUi({ changeError: 'short', focus: '#change-new' });
    if (next !== String(f.get('confirm') || '')) return ctx.setUi({ changeError: 'mismatch', focus: '#change-confirm' });
    ctx.setUi({ working: true, changeError: null });
    const res = await c.changePassphrase(String(f.get('current') || ''), next);
    if (res.ok) ctx.setUi({ working: false, changing: false, changed: true, showPass: false });
    else ctx.setUi({ working: false, changeError: res.error === 'short' ? 'short' : 'wrong', focus: res.error === 'short' ? '#change-new' : '#change-current' });
  };
  return html`<form @submit=${submit} novalidate>
    ${passField(ctx, {
      id: 'change-current',
      name: 'current',
      label: t('lock.currentLabel'),
      autocomplete: 'current-password',
      invalid: error === 'wrong',
      describedBy: 'change-status',
    })}
    ${passField(ctx, {
      id: 'change-new',
      name: 'next',
      label: t('lock.newLabel'),
      hint: t('lock.passHint'),
      autocomplete: 'new-password',
      invalid: error === 'short',
      describedBy: 'change-status',
    })}
    ${passField(ctx, {
      id: 'change-confirm',
      name: 'confirm',
      label: t('lock.confirmLabel'),
      autocomplete: 'new-password',
      invalid: error === 'mismatch',
      describedBy: 'change-status',
    })}
    ${showToggle(ctx)}
    <p class=${error ? 'error-text' : 'status-text'} id="change-status" role="status">
      ${error ? t(`lock.${error}`) : ctx.ui.working ? t('lock.working') : ''}
    </p>
    <div class="btn-row">
      <button class="btn btn-secondary" type="submit" ?disabled=${!!ctx.ui.working}>${t('lock.changeButton')}</button>
      <button class="btn btn-quiet" type="button" ?disabled=${!!ctx.ui.working} @click=${() => ctx.setUi({ changing: false, changeError: null })}>
        ${t('lock.cancel')}
      </button>
    </div>
  </form>`;
}

function offForm(ctx) {
  const { t, c } = ctx;
  const error = ctx.ui.offError;
  const submit = async (e) => {
    e.preventDefault();
    if (ctx.ui.working) return;
    ctx.setUi({ working: true, offError: false });
    const res = await c.disableLock(String(new FormData(e.target).get('current') || ''));
    if (res.ok) ctx.setUi({ working: false, turningOff: false, showPass: false, lockOff: true, focus: 'main h1' });
    else ctx.setUi({ working: false, offError: true, focus: '#off-current' });
  };
  return html`<form @submit=${submit} novalidate>
    ${passField(ctx, {
      id: 'off-current',
      name: 'current',
      label: t('lock.currentLabel'),
      autocomplete: 'current-password',
      invalid: !!error,
      describedBy: 'off-status',
    })}
    ${showToggle(ctx)}
    <p class=${error ? 'error-text' : 'status-text'} id="off-status" role="status">
      ${error ? t('lock.wrong') : ctx.ui.working ? t('lock.working') : ''}
    </p>
    <div class="btn-row">
      <button class="btn btn-danger" type="submit" ?disabled=${!!ctx.ui.working}>${t('lock.offButton')}</button>
      <button class="btn btn-secondary" type="button" ?disabled=${!!ctx.ui.working} @click=${() => ctx.setUi({ turningOff: false, offError: false })}>
        ${t('lock.cancel')}
      </button>
    </div>
  </form>`;
}
