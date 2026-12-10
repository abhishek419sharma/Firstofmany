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

/** This round's Day 1 letter stays sealed until Day 60 opens. */
export function isSealed(c, e) {
  return c.letterSealed(e);
}

/** "Day 5", or "Round 2, Day 5" after going again. */
export function dayLabel(t, e) {
  return e.round > 1 ? t('journal.roundDayN', { round: e.round, n: e.day }) : t('journal.dayN', { n: e.day });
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
  if (e.day && e.kind !== 'letter') parts.push(dayLabel(t, e));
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

const AUTOSAVE_MS = 800;

/** Where you were writing, so each place keeps its own unsaved draft. */
function draftKeyFor({ entry, day }) {
  if (entry) return `edit-${entry.id}`;
  return day ? `day-${day.day}` : 'new';
}

function timeOf(iso, locale) {
  try {
    return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit' }).format(new Date(iso));
  } catch {
    return '';
  }
}

/**
 * A new entry, or one tied to a day's challenge (/journal/new/:n), or an edit of an existing entry.
 * Unsaved writing is kept as a draft as you type. Saving runs the same on-device check as
 * everything else you write.
 */
export function journalWriteScreen(ctx, { entry = null, day = null } = {}) {
  const { t, c } = ctx;
  const ui = ctx.ui;
  const key = draftKeyFor({ entry, day });
  const prompts = c.content.prompts?.prompts || [];
  // Worked out once per visit, so autosaving never resets what's in the box.
  if (ui.initial === undefined) {
    const draft = c.journalDraft(key);
    ui.initial = draft?.body ?? entry?.body ?? '';
    ui.restored = draft ? draft.updatedAt : null;
    if (draft?.prompt && !entry && !day) {
      ui.prompt = prompts.find((x) => x.text === draft.prompt) || { text: draft.prompt, kind: draft.kind || 'free' };
    }
  }
  const rec = day ? c.progressFor(day) : null;
  const picked = !entry && !day ? ui.prompt || null : null;
  const prompt = entry?.prompt || (day ? day.act.title : picked?.text || '');
  const kind = entry?.kind || picked?.kind || 'free';
  const hint = day ? day.act.levels[rec?.level || c.state.profile?.defaultLevel || 'medium'] : '';

  const flush = async () => {
    clearTimeout(ui.timer);
    if (ui.pending == null) return;
    const body = ui.pending;
    ui.pending = null;
    await c.saveJournalDraft(key, { body, prompt: entry ? '' : prompt, kind });
    ctx.setUi({ draftSaved: true });
  };
  const onInput = (e) => {
    ui.pending = e.target.value;
    if (ui.writeError) ctx.setUi({ writeError: false });
    clearTimeout(ui.timer);
    ui.timer = setTimeout(flush, AUTOSAVE_MS);
    // Leaving the screen saves straight away.
    ui.cleanup = flush;
  };
  const choose = (p) => {
    ctx.setUi({ prompt: p, focus: '#journal-body' });
    const body = ctx.host.renderRoot?.querySelector('#journal-body')?.value ?? ui.initial;
    c.saveJournalDraft(key, { body, prompt: p?.text || '', kind: p?.kind || 'free' });
  };
  const discard = async () => {
    clearTimeout(ui.timer);
    ui.pending = null;
    await c.clearJournalDraft(key);
    ctx.setUi({ initial: entry?.body ?? '', restored: null, prompt: null, draftSaved: false, focus: '#journal-body' });
  };
  const submit = async (ev) => {
    ev.preventDefault();
    if (ui.saving) return;
    const body = new FormData(ev.target).get('body');
    if (!String(body || '').trim()) {
      ctx.setUi({ writeError: true, focus: '#journal-body' });
      return;
    }
    clearTimeout(ui.timer);
    ui.pending = null;
    ctx.setUi({ saving: true });
    try {
      const { entry: saved } = await c.saveJournalEntry({
        id: entry?.id,
        body,
        kind,
        prompt: entry ? undefined : prompt || undefined,
        day: entry ? undefined : day?.day,
        draftKey: key,
      });
      if (entry) ctx.nav(`/journal/${entry.id}`, { replace: true });
      else if (day) ctx.back(`/day/${day.day}/act`);
      else ctx.nav(`/journal/${saved.id}`, { replace: true });
    } finally {
      ctx.setUi({ saving: false });
    }
  };
  const title = entry ? t('journal.editTitle') : day ? t('journal.dayTitle', { n: day.day }) : t('journal.newTitle');
  const status = ui.writeError ? t('journal.emptyError') : ui.draftSaved ? t('journal.draftSaved') : t('journal.private');
  return html`
    <h1 tabindex="-1">${title}</h1>
    ${prompt ? html`<p class="lead">${prompt}</p>` : html`<p class="lead">${t('journal.newLead')}</p>`}
    ${hint && !entry ? html`<p class="hint">${hint}</p>` : ''}
    ${picked?.note ? html`<div class="notice" role="note"><p>${picked.note}</p></div>` : ''}
    ${!entry && !day
      ? html`<details class="more prompts" ?open=${!picked && !ui.initial}>
          <summary>${picked ? t('journal.changePrompt') : t('journal.needPrompt')}</summary>
          <ul class="prompt-list">
            ${prompts.map(
              (p) => html`<li>
                <button type="button" class="link-btn" aria-pressed=${String(picked?.text === p.text)} @click=${() => choose(p)}>${p.text}</button>
              </li>`,
            )}
            ${picked ? html`<li><button type="button" class="link-btn" @click=${() => choose(null)}>${t('journal.noPrompt')}</button></li>` : ''}
          </ul>
        </details>`
      : ''}
    ${ui.restored
      ? html`<p class="small muted">
          ${t('journal.restored', { time: timeOf(ui.restored, ctx.locale) })}
          <button type="button" class="link-btn" @click=${discard}>${t('journal.discardDraft')}</button>
        </p>`
      : ''}
    <form @submit=${submit} novalidate>
      <div class="field">
        <label for="journal-body">${t('journal.bodyLabel')}</label>
        <textarea id="journal-body" name="body" rows="12" maxlength=${MAX_JOURNAL} .value=${ui.initial}
          aria-invalid=${ui.writeError ? 'true' : 'false'} aria-describedby="journal-status" @input=${onInput} @blur=${flush}></textarea>
        <p class=${ui.writeError ? 'error-text' : 'hint'} id="journal-status">${status}</p>
      </div>
      <div class="actions">
        <button class="btn btn-primary" type="submit" ?disabled=${!!ui.saving}>${t('journal.save')}</button>
      </div>
    </form>
  `;
}
