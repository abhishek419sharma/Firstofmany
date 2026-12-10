import { html, live, styleMap } from '../../vendor/lit.js';
import { icons } from '../ui/icons.js';
import { meterList, compareList, progressBar, disclaimerNote } from '../ui/parts.js';
import { trendChart, trendKey } from '../ui/charts.js';
import { askStats } from '../core/tools.js';
import { courageCounts } from '../core/progress.js';
import { formatDate, formatShortDate, formatMonth } from '../core/dates.js';
import { retestKind, startLabel, checkLabel } from './retest.js';

const LEVELS = ['easy', 'medium', 'hard'];
const COURAGE_KINDS = ['challenge', 'ask', 'decode', 'climb'];

// Stat values use the font's normal (proportional) figures: they stand alone, not in columns.
function stat(value, label) {
  return html`<p class="stat"><span class="stat-value">${value}</span><span class="stat-label">${label}</span></p>`;
}

/** The Progress tab: the journey so far, 4C scores, mood and confidence, challenges, asks, courage log. */
export function progressScreen(ctx) {
  const { t } = ctx;
  return html`
    <h1 tabindex="-1">${t('progress.title')}</h1>
    <p class="lead">${t('progress.lead')}</p>
    ${journeySection(ctx)} ${scoresSection(ctx)} ${moodSection(ctx)} ${challengesSection(ctx)} ${asksSection(ctx)}
    ${courageSection(ctx)} ${struggleSection(ctx)} ${disclaimerNote(ctx)}
  `;
}

function journeySection(ctx) {
  const { t, c } = ctx;
  const j = c.journey();
  const s = c.streak();
  return html`<section class="card" aria-labelledby="progress-journey">
    <h2 id="progress-journey">${t('progress.journeyTitle')}</h2>
    <p class="hero"><span class="hero-value">${j.completedCount}</span> <span class="hero-label">${t('progress.daysOf', { total: j.total })}</span></p>
    ${progressBar(j.total ? j.completedCount / j.total : 0, t('progress.journeyProgress'))}
    <div class="stat-row three">
      ${stat(s.current, t('today.streak', { n: s.current }))} ${stat(s.best, t('progress.best', { n: s.best }))}
      ${stat(s.freezes, t('today.freezes', { n: s.freezes }))}
    </div>
    <p class="link-row"><a href=${ctx.href('/journey')} @click=${ctx.link('/journey')}>${t('today.journeyLink')}</a></p>
  </section>`;
}

function scoresSection(ctx) {
  const { t, c } = ctx;
  const a = c.assessment;
  const base = c.startingPoint();
  if (!base) return '';
  const latest = c.latestCheck();
  // A check that's due and not yet taken (after Day 60, the monthly check once a month has passed).
  const due = retestKind(c);
  const dueNow = due === 'extra' ? (c.monthlyCheckDue() ? due : null) : due && !c.assessmentOfKind(due) ? due : null;
  const dueLine = dueNow
    ? html`<p>${dueNow === 'extra' ? t('progress.scoresDueMonthly') : t('progress.scoresDue', { n: dueNow === 'day60' ? 60 : 30 })}</p>
        <p class="link-row"><a href=${ctx.href('/retest')} @click=${ctx.link('/retest')}>${t('act.tools.retest')}</a></p>`
    : '';
  if (!latest) {
    let from = dueNow ? 'progress.scoresFrom' : 'progress.scoresBaseline';
    if (c.round > 1) from = 'progress.scoresFromRound';
    return html`<section class="section" aria-labelledby="progress-scores">
      <h2 id="progress-scores">${t('progress.scoresTitle')}</h2>
      <p class="small muted">${t(from, { date: formatDate(base.date || base.takenAt, ctx.locale) })}</p>
      <div class="card">${meterList(ctx, base.scores, { compact: true })}</div>
      ${dueLine}
      <p class="link-row"><a href=${ctx.href('/results')} @click=${ctx.link('/results')}>${t('progress.scoresMeaning')}</a></p>
    </section>`;
  }
  const rows = [
    { name: t('results.overall'), before: base.overall, now: latest.overall },
    ...a.pillarOrder.map((p) => ({ name: a.pillars[p].name, before: base.scores[p], now: latest.scores[p] })),
  ];
  return html`<section class="section" aria-labelledby="progress-scores">
    <h2 id="progress-scores">${t('progress.scoresTitle')}</h2>
    <div class="card">
      <p class="legend" aria-hidden="true">
        <span><i></i>${startLabel(ctx)}</span>
        <span><i class="now"></i>${checkLabel(ctx, latest)}</span>
      </p>
      ${compareList(ctx, rows)}
    </div>
    <p class="small muted">${t('retest.noise')}</p>
    ${dueLine}
    <p class="link-row"><a href=${ctx.href('/retest/results')} @click=${ctx.link('/retest/results')}>${t('progress.scoresCompare')}</a></p>
  </section>`;
}

function moodSection(ctx) {
  const { t, c } = ctx;
  const range = ctx.ui.range || 'month';
  const mood = c.trend('mood', range);
  const heading = html`<h2 id="progress-mood">${t('progress.moodTitle')}</h2>`;
  if (!mood) {
    return html`<section class="section" aria-labelledby="progress-mood">${heading}<p class="muted">${t('progress.moodEmpty')}</p></section>`;
  }
  const confidence = c.trend('confidence', range);
  const formatDay = (d) => formatShortDate(d, ctx.locale);
  const active = ctx.ui.trendDay || null;
  // Both charts follow one chosen day, so mood and confidence can be read together.
  const onActive = (date) => {
    if (date !== (ctx.ui.trendDay || null)) ctx.setUi({ trendDay: date });
  };
  const tableOpen = !!ctx.ui.trendTable;
  return html`<section class="section" aria-labelledby="progress-mood">
    ${heading}
    ${mood.spanDays > 28
      ? html`<div class="seg" role="group" aria-label=${t('progress.rangeLabel')}>
          ${['month', 'all'].map(
            (r) => html`<button type="button" aria-pressed=${String(range === r)} @click=${() => ctx.setUi({ range: r, trendDay: null })}>
              ${t(`progress.ranges.${r}`)}
            </button>`,
          )}
        </div>`
      : ''}
    <div class="card trends">
      ${trendKey(ctx)}
      ${trendChart(ctx, { id: 'trend-mood', name: t('progress.mood'), trend: mood, active, onActive, formatDay })}
      ${trendChart(ctx, { id: 'trend-confidence', name: t('progress.confidence'), trend: confidence, active, onActive, formatDay })}
    </div>
    <p class="small muted">${t('progress.chartHint')}</p>
    <p class="link-row">
      <button type="button" class="link-btn" aria-expanded=${String(tableOpen)} aria-controls="trend-table"
        @click=${() => ctx.setUi({ trendTable: !tableOpen })}>${t(tableOpen ? 'progress.hideTable' : 'progress.showTable')}</button>
    </p>
    <div id="trend-table" ?hidden=${!tableOpen}>${tableOpen ? trendTable(ctx, mood, confidence) : ''}</div>
  </section>`;
}

/** The charts as a table: every day with a check-in, newest first. */
function trendTable(ctx, mood, confidence) {
  const { t } = ctx;
  const dash = (v) => (v == null ? '–' : v);
  const rows = mood.points
    .map((p, i) => ({ date: p.date, m: p, k: confidence.points[i] }))
    .filter((r) => r.m.value != null || r.k.value != null)
    .reverse();
  return html`<div class="table-wrap" role="region" tabindex="0" aria-labelledby="trend-table-caption">
    <table class="scores trend-table">
      <caption id="trend-table-caption">${t('progress.tableCaption')}</caption>
      <thead>
        <tr>
          <th scope="col" rowspan="2">${t('progress.colDate')}</th>
          <th scope="colgroup" colspan="2">${t('progress.mood')}</th>
          <th scope="colgroup" colspan="2">${t('progress.confidence')}</th>
        </tr>
        <tr>
          <th scope="col">${t('progress.keyDaily')}</th>
          <th scope="col">${t('progress.keyAverage')}</th>
          <th scope="col">${t('progress.keyDaily')}</th>
          <th scope="col">${t('progress.keyAverage')}</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(
          (r) => html`<tr>
            <th scope="row">${formatShortDate(r.date, ctx.locale)}</th>
            <td class="num">${dash(r.m.value)}</td>
            <td class="num">${dash(r.m.avg)}</td>
            <td class="num">${dash(r.k.value)}</td>
            <td class="num">${dash(r.k.avg)}</td>
          </tr>`,
        )}
      </tbody>
    </table>
  </div>`;
}

function challengesSection(ctx) {
  const { t, c } = ctx;
  const totals = c.challengeTotals();
  const practice = c.pillarPractice();
  return html`<section class="section" aria-labelledby="progress-challenges">
    <h2 id="progress-challenges">${t('progress.challengesTitle')}</h2>
    ${totals.total
      ? html`<div class="stat-row three">${LEVELS.map((l) => stat(totals.levels[l], t(`levels.${l}`)))}</div>
          <p class="small">
            ${t('progress.challengesDone', { n: totals.total })}
            ${totals.partly ? t('progress.challengesPartly', { n: totals.partly }) : ''}
          </p>`
      : html`<p class="muted">${t('progress.challengesNone')}</p>`}
    <h3>${t('progress.pillarsTitle')}</h3>
    <p class="small muted">${t('progress.pillarsLead')}</p>
    <div class="card">
      <ul class="meters compact">
        ${practice.map(
          (p) => html`<li class="meter">
            <div class="row">
              <span class="name">${c.assessment.pillars[p.pillar].name}</span>
              <span class="figure">${t('progress.pillarFigure', { done: p.done, total: p.total })}</span>
            </div>
            <div class="bar" aria-hidden="true"><span style=${styleMap({ width: `${p.total ? (p.done / p.total) * 100 : 0}%` })}></span></div>
          </li>`,
        )}
      </ul>
    </div>
  </section>`;
}

function asksSection(ctx) {
  const { t, c } = ctx;
  const s = askStats(c.state.asks);
  if (!s.total) return '';
  return html`<section class="section" aria-labelledby="progress-asks">
    <h2 id="progress-asks">${t('progress.asksTitle')}</h2>
    <div class="stat-row">${stat(s.total, t('asks.statAsks', { n: s.total }))} ${stat(s.no, t('asks.statNos', { n: s.no }))}</div>
    ${s.rated ? html`<p class="small">${t('asks.fearCompare', { n: s.rated, before: s.fearBefore, after: s.feltAfter })}</p>` : ''}
    <p class="link-row"><a href=${ctx.href('/tools/rejections')} @click=${ctx.link('/tools/rejections')}>${t('progress.asksLink')}</a></p>
  </section>`;
}

function courageSection(ctx) {
  const { t, c } = ctx;
  const n = c.courageLog().length;
  return html`<section class="section card" aria-labelledby="progress-courage">
    <h2 id="progress-courage">${t('progress.courageTitle')}</h2>
    <p>${t('progress.courageLead')}</p>
    <p class="small muted">${t('progress.courageCount', { n })}</p>
    <a class="btn btn-secondary" href=${ctx.href('/progress/courage')} @click=${ctx.link('/progress/courage')}>${t('progress.courageLink')}</a>
  </section>`;
}

function struggleSection(ctx) {
  const { t, c } = ctx;
  const go = async () => {
    await c.markStruggling();
    ctx.nav('/support');
  };
  return html`<section class="section" aria-labelledby="progress-struggle">
    <h2 id="progress-struggle">${t('progress.struggleTitle')}</h2>
    <p>${t('progress.struggleLead')}</p>
    <button type="button" class="btn btn-secondary" @click=${go}>${t('progress.struggleButton')}</button>
  </section>`;
}

// ---------- courage log ----------

/** Where an entry came from, to open it. Challenges from an earlier round open the lesson in the Library. */
function entryPath(c, e) {
  if (e.kind === 'challenge') return (e.round || 1) === c.round ? `/day/${e.day}` : `/library/day/${e.day}`;
  if (e.kind === 'ask') return `/tools/rejections/${e.id}`;
  if (e.kind === 'decode') return `/tools/decoder/${e.id}`;
  return `/tools/ladder/${e.rungId}`;
}

export function entryTitle(e) {
  return e.kind === 'challenge' ? e.title : e.text;
}

function entryMeta(ctx, e) {
  const { t } = ctx;
  if (e.kind === 'challenge') {
    const vars = { day: e.day, round: e.round, level: t(`levels.${e.level}`) };
    const kind = e.round > 1 ? t('courage.kinds.challengeRound', vars) : t('courage.kinds.challenge', vars);
    return e.didIt === 'partly' ? `${kind} · ${t('courage.partly')}` : kind;
  }
  if (e.kind === 'ask') return t('courage.kinds.ask', { outcome: t(`asks.outcomes.${e.outcome}`) });
  if (e.kind === 'decode') {
    const kind = t('courage.kinds.decode');
    return e.stingBefore != null && e.stingAfter != null ? `${kind} · ${t('courage.sting', { before: e.stingBefore, after: e.stingAfter })}` : kind;
  }
  const kind = t('courage.kinds.climb');
  return e.expected != null && e.actual != null ? `${kind} · ${t('courage.expected', { expected: e.expected, actual: e.actual })}` : kind;
}

const shorten = (s, max = 60) => (s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s);

export function courageScreen(ctx) {
  const { t, c } = ctx;
  const entries = c.courageLog();
  const stars = c.courageStars();
  const notes = c.courageNotes();
  const counts = courageCounts(entries);
  const starred = entries.filter((e) => stars[e.key]).length;
  const filters = ['all', ...(starred ? ['starred'] : []), ...COURAGE_KINDS.filter((k) => counts[k])];
  const filter = filters.includes(ctx.ui.filter) ? ctx.ui.filter : 'all';
  const countOf = (k) => (k === 'all' ? counts.all : k === 'starred' ? starred : counts[k]);
  const shown = entries.filter((e) => filter === 'all' || (filter === 'starred' ? stars[e.key] : e.kind === filter));
  return html`
    <h1 tabindex="-1">${t('courage.title')}</h1>
    <p class="lead">${t('courage.lead')}</p>
    ${entries.length
      ? html`<div class="seg wrap" role="group" aria-label=${t('courage.filterLabel')}>
            ${filters.map(
              (k) => html`<button type="button" aria-pressed=${String(filter === k)} @click=${() => ctx.setUi({ filter: k })}>
                ${t('courage.filterCount', { name: t(`courage.filters.${k}`), n: countOf(k) })}
              </button>`,
            )}
          </div>
          <p class="small muted">${t('courage.starHint')}</p>
          ${shown.length ? byMonth(shown).map((group) => html`<h2 class="courage-month">${formatMonth(group[0].date, ctx.locale)}</h2>
                <ul class="courage-list">${group.map((e) => courageItem(ctx, e, !!stars[e.key], notes[e.key]))}</ul>`)
            : html`<p class="muted">${t('courage.emptyFilter')}</p>`}`
      : html`<p class="muted">${t('courage.empty')}</p>`}
  `;
}

/** Entries (newest first) in runs of the same month. */
function byMonth(entries) {
  const groups = [];
  for (const e of entries) {
    const last = groups[groups.length - 1];
    if (last && last[0].date.slice(0, 7) === e.date.slice(0, 7)) last.push(e);
    else groups.push([e]);
  }
  return groups;
}

function courageItem(ctx, e, star, note) {
  const { t, c } = ctx;
  const path = entryPath(ctx.c, e);
  const title = entryTitle(e);
  const notePath = `/progress/courage/${encodeURIComponent(e.key)}`;
  return html`<li class="courage-item ${star ? 'starred' : ''}">
    <div class="courage-main">
      <a href=${ctx.href(path)} @click=${ctx.link(path)}>
        <span class="meta">${formatShortDate(e.date, ctx.locale)} · ${entryMeta(ctx, e)}</span>
        <span class="title">${title}</span>
      </a>
      <button type="button" class="star-btn" aria-pressed=${String(star)} aria-label=${t('courage.star', { title: shorten(title) })}
        @click=${() => c.setCourageStar(e.key, !star)}>${star ? icons.starFilled() : icons.star()}</button>
    </div>
    ${star || note
      ? html`<div class="courage-note">
          ${note ? html`<p class="small muted">${t('courage.noteTitle')}</p><p class="entry-body">${note.text}</p>` : ''}
          <p class="link-row"><a href=${ctx.href(notePath)} @click=${ctx.link(notePath)}>${t(note ? 'courage.editNote' : 'courage.addNote')}</a></p>
        </div>`
      : ''}
  </li>`;
}

/** A note on an entry: what it says about who you're becoming (Day 54). An empty note removes it. */
export function courageNoteScreen(ctx, key) {
  const { t, c } = ctx;
  const entry = c.courageLog().find((e) => e.key === key);
  if (!entry) return '';
  const existing = c.courageNotes()[key];
  if (ctx.ui.note == null) ctx.ui.note = existing?.text || '';
  const save = async (e) => {
    e.preventDefault();
    await c.saveCourageNote(key, ctx.ui.note);
    ctx.back('/progress/courage');
  };
  return html`
    <p class="eyebrow">${t('courage.noteEyebrow')}</p>
    <h1 tabindex="-1">${t('courage.noteHeading')}</h1>
    <blockquote class="frame">${entryTitle(entry)}</blockquote>
    <form @submit=${save} novalidate>
      <div class="field">
        <label for="courage-note">${t('courage.noteLabel')}</label>
        <textarea id="courage-note" rows="4" maxlength="2000" aria-describedby="courage-note-hint" .value=${live(ctx.ui.note)}
          @input=${(ev) => (ctx.ui.note = ev.target.value)}></textarea>
        <p class="hint" id="courage-note-hint">${t(existing ? 'courage.noteHintEdit' : 'courage.noteHint')}</p>
      </div>
      <div class="actions"><button class="btn btn-primary" type="submit">${t('courage.save')}</button></div>
    </form>
  `;
}
