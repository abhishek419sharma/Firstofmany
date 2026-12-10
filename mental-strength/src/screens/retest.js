import { html, styleMap } from '../../vendor/lit.js';
import { answerOptions, ADVANCE_MS } from './onboarding.js';
import { wellbeingItems } from '../core/scoring.js';
import { formatDate } from '../core/dates.js';
import { compareList } from '../ui/parts.js';

const KIND_DAY = { day30: 30, day60: 60 };

/**
 * Which check the Retest screens take: the Day 30 check from Day 30, the Day 60 check from Day 60,
 * and once the 60 days and the Day 60 check are done, the optional monthly check ('extra').
 */
export function retestKind(c) {
  const j = c.journey();
  const last = c.days.length;
  if (j.status === 'finished' && c.assessmentOfKind('day60')) return 'extra';
  if (j.status === 'finished' || j.currentDay >= last) return 'day60';
  if (j.currentDay >= 30) return 'day30';
  return null;
}

/** "Start", or "Start of round 2" after going again. */
export function startLabel(ctx) {
  return ctx.c.round > 1 ? ctx.t('retest.roundLegend', { n: ctx.c.round }) : ctx.t('retest.legendStart');
}

/** "Day 30", "Day 60" or, for a monthly check, "Latest". */
export function checkLabel(ctx, check) {
  return check.kind === 'extra' ? ctx.t('retest.extraLegend') : ctx.t('retest.legendNow', { n: KIND_DAY[check.kind] });
}

/** Every screen of the retest that applies, in order. */
function retestSteps(a, r) {
  const steps = a.items.map((_, i) => `/retest/check/${i + 1}`);
  steps.push('/retest/wellbeing');
  if (r?.wellbeingChoice !== 'skip') wellbeingItems(a).forEach((_, i) => steps.push(`/retest/wellbeing/${i + 1}`));
  return steps;
}

function stepDone(step, a, r) {
  let m = step.match(/^\/retest\/check\/(\d+)$/);
  if (m) return Number.isFinite(r?.answers?.[a.items[Number(m[1]) - 1]?.id]);
  if (step === '/retest/wellbeing') return r?.wellbeingChoice === 'answer' || r?.wellbeingChoice === 'skip';
  m = step.match(/^\/retest\/wellbeing\/(\d+)$/);
  if (m) return Number.isFinite(r?.wellbeing?.[wellbeingItems(a)[Number(m[1]) - 1]?.id]);
  return false;
}

/** The first unanswered screen, or null when everything's answered. */
export function retestResume(a, r) {
  return retestSteps(a, r).find((s) => !stepDone(s, a, r)) || null;
}

/** Steps up to the first unanswered one can be visited. */
export function retestStepAllowed(path, a, r) {
  if (!r) return false;
  const steps = retestSteps(a, r);
  const i = steps.indexOf(path);
  if (i === -1) return false;
  const resume = retestResume(a, r);
  return resume === null || i <= steps.indexOf(resume);
}

export function retestProgress(path, a, r) {
  const steps = retestSteps(a, r);
  const i = steps.indexOf(path);
  return i < 0 ? 0 : (i + 1) / (steps.length + 1);
}

export function retestPrevious(path, a, r) {
  const steps = retestSteps(a, r);
  const i = steps.indexOf(path);
  return i > 0 ? steps[i - 1] : null;
}

async function moveOn(ctx, path) {
  const { c } = ctx;
  const a = c.assessment;
  const r = c.state.retest;
  const steps = retestSteps(a, r);
  const next = steps[steps.indexOf(path) + 1];
  if (next && !stepDone(next, a, r)) return ctx.nav(next, { replace: true });
  const resume = retestResume(a, r);
  if (resume) return ctx.nav(resume, { replace: true });
  await c.completeRetest();
  ctx.nav('/retest/results', { replace: true });
}

function pickAndAdvance(ctx, path, save) {
  return async (value) => {
    if (ctx.ui.advancing) return;
    ctx.setUi({ advancing: true });
    try {
      await save(value);
    } catch (e) {
      ctx.setUi({ advancing: false });
      throw e;
    }
    setTimeout(async () => {
      if (ctx.currentPath() !== path) return;
      ctx.setUi({ advancing: false });
      await moveOn(ctx, path);
    }, ADVANCE_MS);
  };
}

export function retestIntroScreen(ctx) {
  const { t, c } = ctx;
  const kind = retestKind(c);
  const extra = kind === 'extra';
  const n = KIND_DAY[kind];
  const draft = c.state.retest?.kind === kind ? c.state.retest : null;
  const started = draft && Object.keys(draft.answers || {}).length > 0;
  // Monthly checks add up; a second Day 30 or Day 60 check replaces the first.
  const previous = extra ? null : c.assessmentOfKind(kind);
  const last = c.latestCheck();
  const start = async () => {
    await c.startRetest(kind);
    const a = c.assessment;
    const resume = retestResume(a, c.state.retest);
    if (resume) ctx.nav(resume, { replace: true });
    else {
      await c.completeRetest();
      ctx.nav('/retest/results', { replace: true });
    }
  };
  return html`
    <p class="eyebrow">${extra ? t('retest.extraEyebrow') : t('retest.eyebrow', { n })}</p>
    <h1 tabindex="-1">${extra ? t('retest.extraTitle') : t('retest.title', { n })}</h1>
    <p class="lead">${t('retest.lead')}</p>
    <ul class="points">
      ${t('retest.points').map((p) => html`<li>${p}</li>`)}
    </ul>
    ${previous ? html`<p class="small muted">${t('retest.replaces', { date: formatDate(previous.date, ctx.locale) })}</p>` : ''}
    <div class="actions">
      <button class="btn btn-primary" @click=${start}>${started ? t('retest.resume') : t('retest.start')}</button>
      ${previous || (extra && last)
        ? html`<a class="btn btn-secondary" href=${ctx.href('/retest/results')} @click=${ctx.link('/retest/results')}
            >${t('retest.seeLast')}</a
          >`
        : ''}
    </div>
  `;
}

export function retestItemScreen(ctx, n) {
  const { t, c } = ctx;
  const a = c.assessment;
  const item = a.items[n - 1];
  const path = `/retest/check/${n}`;
  const current = c.state.retest?.answers?.[item.id];
  return html`
    <p class="eyebrow">${t('check.progress', { n, total: a.items.length })}</p>
    <p class="muted">${a.prompt}</p>
    <h1 tabindex="-1" class="statement">${item.text}</h1>
    ${n === 1 ? html`<p class="hint">${t('retest.hint')}</p>` : ''}
    ${answerOptions(ctx, {
      scale: a.scale,
      current,
      label: a.prompt,
      onPick: pickAndAdvance(ctx, path, (v) => c.setRetestAnswer(item.id, v)),
    })}
  `;
}

export function retestWellbeingIntroScreen(ctx) {
  const { t, c } = ctx;
  const choose = (choice) => async () => {
    await c.chooseRetestWellbeing(choice);
    await moveOn(ctx, '/retest/wellbeing');
  };
  return html`
    <h1 tabindex="-1">${t('wellbeing.title')}</h1>
    <p>${t('retest.wellbeingBody')}</p>
    <div class="actions">
      <button class="btn btn-primary" @click=${choose('answer')}>${t('wellbeing.cta')}</button>
      <button class="btn btn-secondary" @click=${choose('skip')}>${t('wellbeing.skip')}</button>
    </div>
  `;
}

export function retestWellbeingItemScreen(ctx, n) {
  const { t, c } = ctx;
  const w = c.assessment.wellbeing;
  const items = wellbeingItems(c.assessment);
  const item = items[n - 1];
  const path = `/retest/wellbeing/${n}`;
  const current = c.state.retest?.wellbeing?.[item.id];
  return html`
    <p class="eyebrow">${t('wellbeing.progress', { n, total: items.length })}</p>
    <p class="muted">${w.stem}</p>
    <h1 tabindex="-1" class="statement">${item.text}</h1>
    ${answerOptions(ctx, {
      scale: w.scale,
      current,
      label: w.stem,
      onPick: pickAndAdvance(ctx, path, (v) => c.setRetestWellbeingAnswer(item.id, v)),
    })}
  `;
}

export function retestResultsScreen(ctx) {
  const { t, c } = ctx;
  const a = c.assessment;
  const base = c.startingPoint();
  const latest = c.latestCheck();
  if (!base || !latest) return html`<h1 tabindex="-1">${t('retest.resultsTitle')}</h1>`;
  const extra = latest.kind === 'extra';
  const n = KIND_DAY[latest.kind];
  let lead = t('retest.resultsLead', { n });
  if (extra) lead = t('retest.extraResultsLead');
  else if (c.round > 1) lead = t('retest.roundResultsLead', { n });
  const rows = [
    { name: t('results.overall'), before: base.overall, now: latest.overall },
    ...a.pillarOrder.map((p) => ({ name: a.pillars[p].name, before: base.scores[p], now: latest.scores[p] })),
  ];
  // Every check in this round, side by side, once there are two or more.
  const cols = [
    { label: startLabel(ctx), a: base },
    ...['day30', 'day60'].map((k) => ({ label: t('retest.colDay', { n: KIND_DAY[k] }), a: c.assessmentOfKind(k) })).filter((x) => x.a),
    ...(extra ? [{ label: t('retest.colLatest'), a: latest }] : []),
  ];
  const flagged =
    latest.wellbeing && a.wellbeing.screens.some((s) => Number.isFinite(latest.wellbeing[s.id]) && latest.wellbeing[s.id] >= s.flagAt);
  return html`
    <p class="eyebrow">${extra ? t('retest.extraEyebrow') : t('retest.eyebrow', { n })}</p>
    <h1 tabindex="-1">${t('retest.resultsTitle')}</h1>
    <p class="lead">${lead}</p>
    <div class="card">
      <p class="legend" aria-hidden="true">
        <span><i></i>${startLabel(ctx)}</span>
        <span><i class="now"></i>${checkLabel(ctx, latest)}</span>
      </p>
      ${compareList(ctx, rows)}
    </div>
    ${cols.length >= 3
      ? html`<div class="section table-wrap">
          <table class="scores">
            <caption>${t('results.tableCaption')}</caption>
            <thead>
              <tr>
                <th scope="col">${t('results.pillarHeader')}</th>
                ${cols.map((col) => html`<th scope="col">${col.label}</th>`)}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">${t('results.overall')}</th>
                ${cols.map((col) => html`<td class="num">${col.a.overall}</td>`)}
              </tr>
              ${a.pillarOrder.map(
                (p) => html`<tr>
                  <th scope="row">${a.pillars[p].name}</th>
                  ${cols.map((col) => html`<td class="num">${col.a.scores[p]}</td>`)}
                </tr>`,
              )}
            </tbody>
          </table>
        </div>`
      : ''}
    <div class="section">
      <p>${t('retest.noise')}</p>
      <p class="muted small">${t('results.about')}</p>
    </div>
    ${flagged
      ? html`<div class="card">
          <h2>${t('today.supportTitle')}</h2>
          <p>${t('today.supportScreening')}</p>
          <p><strong>${c.content.safety.messages.supportQuote}</strong></p>
          <a class="btn btn-secondary" href=${ctx.href('/support')} @click=${ctx.link('/support')}>${t('today.supportLink')}</a>
        </div>`
      : ''}
    <div class="actions">
      <button class="btn btn-primary" @click=${() => ctx.back('/today')}>${t('retest.done')}</button>
    </div>
  `;
}

