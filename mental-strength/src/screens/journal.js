import { html, live } from '../../vendor/lit.js';
import { icons } from '../ui/icons.js';
import { formatDate } from '../core/dates.js';

const FILTERS = ['all', 'reflection', 'free', 'letter'];
const MAX_JOURNAL = 20000;

const fold = (s) => String(s || '').toLowerCase().replace(/[’‘]/g, "'");
const matches = (text, q) =>
  fold(q)
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => text.includes(w));

/** The Day 1 letter stays sealed until Day 60 opens. */
export function isSealed(c, e) {
  return e.kind === 'letter' && !e.replyTo && !c.letterOpen();
}

function lastDay(c) {
  return c.days.length || 60;
}

function firstLine(text) {
  const line = String(text || '').trim().split('\n')[0];
  return line.length > 70 ? `${line.slice(0, 67)}…` : line;
}

export function entryTitle(ctx, e) {
  const { t, c } = ctx;
  if (e.kind === 'letter') return e.replyTo ? t('journal.replyTitle') : t('journal.letterTitle', { n: lastDay(c) });
  return e.prompt || firstLine(e.body);
}

function preview(ctx, e) {
  if (isSealed(ctx.c, e)) return ctx.t('journal.sealed', { n: lastDay(ctx.c) });
  const text = String(e.body).replace(/\s+/g, ' ').trim();
  if (!e.prompt && e.kind !== 'letter') return '';
  return text.length > 120 ? `${text.slice(0, 117)}…` : text;
}

function metaLine(ctx, e) {
  const { t } = ctx;
  const parts = [formatDate(e.createdAt, ctx.locale), t(`journal.kinds.${e.kind}`)];
  if (e.day && e.kind !== 'letter') parts.push(t('journal.dayN', { n: e.day }));
  return parts.join(' · ');
}

// ---------- list ----------

export function journalScreen(ctx) {
  const { t, c } = ctx;
  const filter = ctx.ui.filter || 'all';
  const q = ctx.ui.q || '';
  const entries = [...c.state.journal]
    .filter((e) => filter === 'all' || e.kind === filter || (filter === 'free' && e.kind === 'expressive'))
    .filter((e) => !q.trim() || (!isSealed(c, e) && matches(fold(`${e.prompt || ''} ${e.body}`), q)))
    .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
  return html`
    <h1 tabindex="-1">${t('journal.title')}</h1>
    <p class="lead">${t('journal.lead')}</p>
    <div class="actions">
      <a class="btn btn-primary" href=${ctx.href('/journal/new')} @click=${ctx.link('/journal/new')}>${icons.plus()} ${t('journal.new')}</a>
    </div>
    ${c.state.journal.length
      ? html`<div class="seg" role="group" aria-label=${t('journal.filterLabel')}>
            ${FILTERS.map(
              (f) => html`<button type="button" aria-pressed=${String(filter === f)} @click=${() => ctx.setUi({ filter: f })}>
                ${t(`journal.filters.${f}`)}
              </button>`,
            )}
          </div>
          <div class="search">
            ${icons.search()}
            <input type="search" aria-label=${t('journal.search')} placeholder=${t('journal.search')} autocomplete="off"
              .value=${live(q)} @input=${(e) => ctx.setUi({ q: e.target.value })} />
          </div>
          <p class="small muted section" role="status">${t('journal.count', { n: entries.length })}</p>
          <ul class="result-list">
            ${entries.map(
              (e) => html`<li>
                <a href=${ctx.href(`/journal/${e.id}`)} @click=${ctx.link(`/journal/${e.id}`)}>
                  <span class="meta">${metaLine(ctx, e)}</span>
                  <span class="title">${entryTitle(ctx, e)}</span>
                  ${preview(ctx, e) ? html`<span class="preview">${preview(ctx, e)}</span>` : ''}
                </a>
              </li>`,
            )}
          </ul>`
      : html`<p class="section muted">${t('journal.empty')}</p>`}
  `;
}

// ---------- one entry ----------

export function journalEntryScreen(ctx, e) {
  const { t, c } = ctx;
  const sealed = isSealed(c, e);
  const editable = !sealed && !(e.kind === 'letter' && !e.replyTo);
  return html`
    <p class="eyebrow">${metaLine(ctx, e)}</p>
    <h1 tabindex="-1">${entryTitle(ctx, e)}</h1>
    ${sealed
      ? html`<p class="lead">${t('journal.sealedLead', { n: lastDay(c) })}</p>`
      : html`<div class="card card-soft"><p class=${e.kind === 'letter' ? 'letter-text' : 'entry-body'}>${e.body}</p></div>`}
    ${e.updatedAt && e.updatedAt !== e.createdAt && !sealed
      ? html`<p class="small muted">${t('journal.edited', { date: formatDate(e.updatedAt, ctx.locale) })}</p>`
      : ''}
    <div class="actions">
      ${editable
        ? html`<a class="btn btn-primary" href=${ctx.href(`/journal/${e.id}/edit`)} @click=${ctx.link(`/journal/${e.id}/edit`)}
            >${t('journal.edit')}</a
          >`
        : ''}
      ${deleteControl(ctx, e)}
    </div>
  `;
}

function deleteControl(ctx, e) {
  const { t, c } = ctx;
  if (!ctx.ui.confirmDelete) {
    return html`<button class="btn btn-quiet" @click=${() => ctx.setUi({ confirmDelete: true, focus: '#entry-delete' })}>
      ${t('journal.delete')}
    </button>`;
  }
  const confirm = async () => {
    await c.deleteJournalEntry(e.id);
    ctx.nav('/journal', { replace: true });
  };
  return html`<div class="card" role="group" aria-labelledby="entry-delete">
    <h2 id="entry-delete" tabindex="-1">${t('journal.deleteTitle')}</h2>
    <p>${t('journal.deleteBody')}</p>
    <div class="btn-row">
      <button class="btn btn-danger" @click=${confirm}>${t('journal.deleteConfirm')}</button>
      <button class="btn btn-secondary" @click=${() => ctx.setUi({ confirmDelete: false })}>${t('settings.deleteCancel')}</button>
    </div>
  </div>`;
}

// ---------- write and edit ----------

/**
 * A new entry, or one tied to a day's challenge (/journal/new/:n), or an edit of an existing entry.
 * Saving runs the same on-device check as everything else you write.
 */
export function journalWriteScreen(ctx, { entry = null, day = null } = {}) {
  const { t, c } = ctx;
  const rec = day ? c.progressFor(day) : null;
  const prompt = entry?.prompt || (day ? day.act.title : '');
  const hint = day ? day.act.levels[rec?.level || c.state.profile?.defaultLevel || 'medium'] : '';
  const submit = async (ev) => {
    ev.preventDefault();
    if (ctx.ui.saving) return;
    const body = new FormData(ev.target).get('body');
    if (!String(body || '').trim()) {
      ctx.setUi({ writeError: true, focus: '#journal-body' });
      return;
    }
    ctx.setUi({ saving: true });
    try {
      const { entry: saved } = await c.saveJournalEntry({
        id: entry?.id,
        body,
        prompt: entry ? undefined : prompt || undefined,
        day: entry ? undefined : day?.day,
      });
      if (entry) ctx.nav(`/journal/${entry.id}`, { replace: true });
      else if (day) ctx.back(`/day/${day.day}/act`);
      else ctx.nav(`/journal/${saved.id}`, { replace: true });
    } finally {
      ctx.setUi({ saving: false });
    }
  };
  const title = entry ? t('journal.editTitle') : day ? t('journal.dayTitle', { n: day.day }) : t('journal.newTitle');
  return html`
    <h1 tabindex="-1">${title}</h1>
    ${prompt ? html`<p class="lead">${prompt}</p>` : html`<p class="lead">${t('journal.newLead')}</p>`}
    ${hint && !entry ? html`<p class="hint">${hint}</p>` : ''}
    <form @submit=${submit} novalidate>
      <div class="field">
        <label for="journal-body">${t('journal.bodyLabel')}</label>
        <textarea id="journal-body" name="body" rows="12" maxlength=${MAX_JOURNAL} .value=${entry?.body || ''}
          aria-invalid=${ctx.ui.writeError ? 'true' : 'false'} aria-describedby="journal-status"></textarea>
        <p class=${ctx.ui.writeError ? 'error-text' : 'hint'} id="journal-status">
          ${ctx.ui.writeError ? t('journal.emptyError') : t('journal.private')}
        </p>
      </div>
      <div class="actions">
        <button class="btn btn-primary" type="submit" ?disabled=${!!ctx.ui.saving}>${t('journal.save')}</button>
      </div>
    </form>
  `;
}
