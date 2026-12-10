import { html } from '../../vendor/lit.js';
import { download, readFile } from '../ui/download.js';
import { formatDate } from '../core/dates.js';
import { backupFileName } from '../core/backup.js';

/** Your data: back up, save a readable copy, restore and delete. Nothing leaves the device unless you save a file. */
export function dataScreen(ctx) {
  const { t } = ctx;
  return html`
    <h1 tabindex="-1">${t('data.title')}</h1>
    <p class="lead">${t('data.lead')}</p>
    <p>${t('data.risk')}</p>
    ${backupSection(ctx)} ${copySection(ctx)} ${restoreSection(ctx)}
    <section class="section" aria-labelledby="data-delete">
      <h2 id="data-delete">${t('data.deleteTitle')}</h2>
      <p>${t('data.deleteBody')}</p>
      ${deleteSection(ctx)}
    </section>
  `;
}

function backupSection(ctx) {
  const { t, c } = ctx;
  const save = async () => {
    if (ctx.ui.saving) return;
    ctx.setUi({ saving: true, backupSaved: false });
    try {
      const backup = await c.backupData();
      download(ctx.host, {
        name: backupFileName(c.today()),
        type: 'application/json',
        text: `${JSON.stringify(backup, null, 2)}\n`,
      });
      await c.noteBackup();
      ctx.setUi({ backupSaved: true });
    } finally {
      ctx.setUi({ saving: false });
    }
  };
  return html`<section class="section" aria-labelledby="data-backup">
    <h2 id="data-backup">${t('data.backupTitle')}</h2>
    <p>${t('data.backupBody')}</p>
    <p>${t('data.backupPrivate')}${c.state.lock ? html` ${t('data.backupLocked')}` : ''}</p>
    <p class="small muted">
      ${c.state.lastBackup ? t('data.lastBackup', { date: formatDate(c.state.lastBackup, ctx.locale) }) : t('data.noBackup')}
    </p>
    <div class="btn-row">
      <button class="btn btn-primary" type="button" ?disabled=${!!ctx.ui.saving} @click=${save}>${t('data.backupButton')}</button>
    </div>
    <p class="status-text" role="status">${ctx.ui.backupSaved ? t('data.backupSaved') : ''}</p>
  </section>`;
}

function copySection(ctx) {
  const { t, c } = ctx;
  const save = () => {
    download(ctx.host, {
      name: backupFileName(c.today(), 'md'),
      type: 'text/markdown;charset=utf-8',
      text: c.readableCopy(ctx.locale),
    });
    ctx.setUi({ copySaved: true });
  };
  return html`<section class="section" aria-labelledby="data-copy">
    <h2 id="data-copy">${t('data.copyTitle')}</h2>
    <p>${t('data.copyBody')}</p>
    <div class="btn-row">
      <button class="btn btn-secondary" type="button" @click=${save}>${t('data.copyButton')}</button>
    </div>
    <p class="status-text" role="status">${ctx.ui.copySaved ? t('data.copySaved') : ''}</p>
  </section>`;
}

/** Restoring on a new phone, from the welcome screen, before setting anything up. */
export function restoreStartScreen(ctx) {
  const { t } = ctx;
  return html`
    <h1 tabindex="-1">${t('data.restoreTitle')}</h1>
    <p class="lead">${t('data.restoreStartLead')}</p>
    ${restoreSection(ctx, { heading: false })}
  `;
}

function restoreSection(ctx, { heading = true } = {}) {
  const { t, c } = ctx;
  const pending = ctx.ui.restore;
  const choose = async (e) => {
    const input = e.target;
    const file = input.files?.[0];
    if (!file) return;
    let result;
    try {
      result = c.checkBackup(await readFile(file));
    } catch {
      result = { error: 'read' };
    }
    // Clear the picker, so the same file can be chosen again after a mistake.
    input.value = '';
    if (result.error) ctx.setUi({ restore: null, restoreError: result.error, restoreDone: false });
    else ctx.setUi({ restore: result, restoreError: null, restoreDone: false, focus: '#restore-confirm' });
  };
  const confirm = async () => {
    ctx.setUi({ restoring: true });
    try {
      const ok = await c.restoreBackup(pending);
      ctx.setUi({ restore: null, restoring: false, restoreDone: ok, restoreError: ok ? null : 'failed' });
    } catch (err) {
      console.error('[mental-strength] restore failed:', err);
      ctx.setUi({ restore: null, restoring: false, restoreError: 'failed' });
    }
  };
  const error = ctx.ui.restoreError;
  return html`<section class="section" aria-labelledby=${heading ? 'data-restore' : 'restore-title'}>
    ${heading ? html`<h2 id="data-restore">${t('data.restoreTitle')}</h2>` : ''}
    <p id="restore-title">${t('data.restoreBody')}</p>
    ${pending
      ? html`<div class="card" role="group" aria-labelledby="restore-confirm">
          <h3 id="restore-confirm" tabindex="-1">${t('data.restoreConfirmTitle')}</h3>
          <p>${t('data.restoreFrom', { date: pending.exportedAt ? formatDate(pending.exportedAt, ctx.locale) : '–' })}</p>
          <ul>
            <li>${t('data.restoreDays', { n: pending.summary.days })}</li>
            <li>${t('data.restoreCheckIns', { n: pending.summary.checkIns })}</li>
            <li>${t('data.restoreJournal', { n: pending.summary.journal })}</li>
            <li>${t('data.restoreTools', { n: pending.summary.tools })}</li>
          </ul>
          <p><strong>${t('data.restoreWarning')}</strong></p>
          ${c.state.lock ? html`<p>${t('data.restoreKeepsLock')}</p>` : ''}
          <div class="btn-row">
            <button class="btn btn-danger confirm" type="button" ?disabled=${!!ctx.ui.restoring} @click=${confirm}>
              ${ctx.ui.restoring ? t('data.restoreWorking') : t('data.restoreButton')}
            </button>
            <button class="btn btn-secondary" type="button" ?disabled=${!!ctx.ui.restoring} @click=${() => ctx.setUi({ restore: null })}>
              ${t('data.restoreCancel')}
            </button>
          </div>
        </div>`
      : html`<div class="field">
          <label for="restore-file">${t('data.restoreLabel')}</label>
          <input id="restore-file" type="file" accept=".json,application/json" aria-describedby="restore-status" @change=${choose} />
        </div>`}
    <p class=${error ? 'error-text' : 'status-text'} id="restore-status" role="status">
      ${error ? t(`data.errors.${error}`) : ctx.ui.restoreDone ? t('data.restoreDone') : ''}
    </p>
  </section>`;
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
