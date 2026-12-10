import { html } from '../../vendor/lit.js';
import { icons } from '../ui/icons.js';
import { progressBar } from '../ui/parts.js';
import { STEPS, nextStep, stepsDone, dayInPhase, isFirstOfPhase, dayStatus } from '../core/journey.js';
import { eveningNudge } from '../core/calendar.js';
import { now } from '../core/dates.js';
import { retestKind } from './retest.js';

const STEP_SLUG = { learn: 'learn', reflect: 'reflect', act: 'act', checkin: 'check-in' };

export function stepPath(day, step) {
  return `/day/${day.day}/${STEP_SLUG[step]}`;
}

/** Where Continue goes: the phase introduction on a phase's first day, then the next step. */
export function continuePath(c, day) {
  const rec = c.progressFor(day);
  if (isFirstOfPhase(day.day) && !rec?.introSeenAt && !rec?.learnedAt) return `/day/${day.day}/intro`;
  const step = nextStep(rec);
  return step ? stepPath(day, step) : `/day/${day.day}/done`;
}

/** The four steps of a day, each a link, with what's done ticked. */
export function dayStepList(ctx, day) {
  const { t, c } = ctx;
  const rec = c.progressFor(day);
  const done = stepsDone(rec);
  const next = nextStep(rec);
  return html`<ol class="steps">
    ${STEPS.map((s) => {
      const state = done[s] ? 'done' : s === next ? 'next' : 'todo';
      let detail = '';
      if (s === 'learn') detail = t('today.minutes', { n: day.learn.minutes });
      if (s === 'act' && rec?.level) detail = t(`levels.${rec.level}`);
      return html`<li class="step ${state}">
        <a href=${ctx.href(stepPath(day, s))} @click=${ctx.link(stepPath(day, s))}>
          <span class="step-icon">${done[s] ? icons.check() : icons.circle()}</span>
          <span class="step-label"
            >${t(`today.steps.${s}`)}${detail ? html` <span class="muted">· ${detail}</span>` : ''}${done[s]
              ? html`<span class="sr-only"> (${t('today.stepDone')})</span>`
              : ''}</span
          >
          ${icons.chevron()}
        </a>
      </li>`;
    })}
  </ol>`;
}

function continueLabel(ctx, day) {
  const rec = ctx.c.progressFor(day);
  const step = nextStep(rec);
  if (isFirstOfPhase(day.day) && !rec?.introSeenAt && !rec?.learnedAt) return ctx.t('today.start');
  return step === 'learn' ? ctx.t('today.start') : ctx.t(`today.continue.${step}`);
}

/** "Day 5 of 60", or "Round 2 · Day 5 of 60" after going again. */
function dayEyebrow(ctx, n, total) {
  const round = ctx.c.round;
  return round > 1 ? ctx.t('today.roundEyebrow', { round, n, total }) : ctx.t('today.eyebrow', { n, total });
}

/** After the evening reminder time, a gentle line if the day isn't finished. */
function nudgeLine(ctx, day) {
  const { t, c } = ctx;
  const kind = eveningNudge({ times: c.state.profile?.reminders, now: now(), step: nextStep(c.progressFor(day)) });
  return kind ? html`<p class="nudge">${icons.clock()}<span>${t(`nudge.${kind}`)}</span></p>` : '';
}

function streakCard(ctx) {
  const { t, c } = ctx;
  const s = c.streak();
  return html`<div class="card">
    <div class="stat-row">
      <p class="stat"><span class="stat-value num">${s.current}</span><span class="stat-label">${t('today.streak', { n: s.current })}</span></p>
      <p class="stat"><span class="stat-value num">${s.freezes}</span><span class="stat-label">${t('today.freezes', { n: s.freezes })}</span></p>
    </div>
    <p class="hint">${t('today.freezeHint')}</p>
  </div>`;
}

function phaseCard(ctx, day) {
  const { t, c } = ctx;
  const phase = c.phase(day.phase);
  const n = dayInPhase(day.day);
  const done = c.days.filter((d) => d.phase === day.phase && c.progressFor(d)?.completedAt).length;
  return html`<div class="card">
    <p class="eyebrow">${t('today.phaseOf', { n: day.phase, total: 6 })}</p>
    <h2>${phase?.title}</h2>
    <p class="small muted">${t('today.phaseDay', { n, done })}</p>
    ${progressBar(done / 10, t('today.phaseProgress', { title: phase?.title }))}
  </div>`;
}

function moreLinks(ctx, extra = []) {
  const { t } = ctx;
  const links = [
    ...extra,
    { path: '/journey', label: t('today.journeyLink'), icon: icons.map() },
    { path: '/results', label: t('today.resultsLink'), icon: icons.today() },
  ];
  return html`<ul class="list-links card">
    ${links.map(
      (l) => html`<li><a href=${ctx.href(l.path)} @click=${ctx.link(l.path)}>${l.icon}<span>${l.label}</span>${icons.chevron()}</a></li>`,
    )}
  </ul>`;
}

/** Shown when patterns suggest more than self-help can cover (rules in safety.json). */
export function supportCard(ctx) {
  const { t, c } = ctx;
  const s = c.support();
  if (!s.show) return '';
  return html`<div class="card">
    <h2>${t('today.supportTitle')}</h2>
    <p>${t(supportMessage(s.reasons))}</p>
    <p><strong>${c.content.safety.messages.supportQuote}</strong></p>
    <a class="btn btn-secondary" href=${ctx.href('/support')} @click=${ctx.link('/support')}>${t('today.supportLink')}</a>
  </div>`;
}

/** The card's wording follows why it's showing: check-ins come first, then the wellbeing answers, then what you said. */
function supportMessage(reasons) {
  if (reasons.includes('low-mood') || reasons.includes('repeated-crisis')) return 'today.supportBody';
  if (reasons.includes('screening')) return 'today.supportScreening';
  return 'today.supportStruggling';
}

/** Install help: Android/desktop Chrome gives us a prompt event; on iPhone we explain the Share menu. */
function installCard(ctx) {
  const { t, host } = ctx;
  if (!host.installPrompt || host.isStandalone()) return '';
  if (host.installEvent) {
    return html`<div class="card">
      <h2>${t('home.installTitle')}</h2>
      <p>${t('home.installBody')}</p>
      <button class="btn btn-secondary" @click=${() => host.promptInstall()}>${t('home.installButton')}</button>
    </div>`;
  }
  if (host.isIos()) {
    return html`<div class="card">
      <h2>${t('home.installTitle')}</h2>
      <p>${t('home.installIos')}</p>
    </div>`;
  }
  return '';
}

export function todayScreen(ctx) {
  const { t, c } = ctx;
  const j = c.journey();
  if (j.status === 'finished') return finishedView(ctx);
  if (j.status === 'waiting') return waitingView(ctx, j);
  const day = j.current;
  return html`
    <p class="eyebrow">${dayEyebrow(ctx, day.day, j.total)}</p>
    <h1 tabindex="-1">${day.title}</h1>
    <p class="lead">${day.learn.keyIdea}</p>
    <div class="stack">
      <div class="card">
        ${nudgeLine(ctx, day)} ${dayStepList(ctx, day)}
        <a class="btn btn-primary" href=${ctx.href(continuePath(c, day))} @click=${ctx.link(continuePath(c, day))}
          >${continueLabel(ctx, day)}</a
        >
      </div>
      ${supportCard(ctx)} ${streakCard(ctx)} ${phaseCard(ctx, day)} ${moreLinks(ctx)} ${installCard(ctx)}
    </div>
  `;
}

function waitingView(ctx, j) {
  const { t, c } = ctx;
  const last = j.lastCompleted.day;
  const ci = c.checkInFor(last);
  return html`
    <p class="eyebrow">${dayEyebrow(ctx, last.day, j.total)}</p>
    <h1 tabindex="-1">${t('today.doneTitle')}</h1>
    <p class="lead">${t('today.tomorrow', { n: j.current.day, title: j.current.title })}</p>
    <div class="stack">
      ${supportCard(ctx)} ${streakCard(ctx)}
      ${moreLinks(ctx, [
        { path: `/day/${last.day}`, label: t('today.reviewDay', { n: last.day }), icon: icons.check() },
        ...(ci ? [{ path: `/day/${last.day}/check-in`, label: t('today.editCheckIn'), icon: icons.journal() }] : []),
      ])}
      ${installCard(ctx)}
    </div>
  `;
}

/** After Day 60: go again at a harder level, and the monthly check when it's due. */
function nextCard(ctx) {
  const { t, c } = ctx;
  const monthly = retestKind(c) === 'extra' && c.monthlyCheckDue();
  return html`<div class="card">
    <h2>${t('again.whatNext')}</h2>
    ${monthly
      ? html`<p>${t('again.monthlyDue')}</p>
          <p class="link-row"><a href=${ctx.href('/retest')} @click=${ctx.link('/retest')}>${t('again.monthlyLink')}</a></p>`
      : ''}
    <p>${t('again.ready')}</p>
    <a class="btn btn-secondary" href=${ctx.href('/journey/again')} @click=${ctx.link('/journey/again')}>${t('again.link')}</a>
  </div>`;
}

function finishedView(ctx) {
  const { t, c } = ctx;
  return html`
    <h1 tabindex="-1">${c.round > 1 ? t('today.finishedRoundTitle', { n: c.round }) : t('today.finishedTitle')}</h1>
    <p class="lead">${t('today.finishedLead')}</p>
    <div class="stack">
      ${supportCard(ctx)} ${nextCard(ctx)} ${streakCard(ctx)}
      ${moreLinks(ctx, [
        ...(c.letter() ? [{ path: `/day/${c.days.length}/letter`, label: t('today.letterLink'), icon: icons.letter() }] : []),
      ])}
    </div>
  `;
}

/** All 60 days by phase, with their status. Done days reopen; later ones open in the Library. */
export function journeyScreen(ctx) {
  const { t, c } = ctx;
  const j = c.journey();
  const progress = c.state.progress;
  return html`
    <h1 tabindex="-1">${t('journey.title')}</h1>
    <p class="lead">${t('journey.lead', { done: j.completedCount, total: j.total })}</p>
    ${c.state.content.phases.map(
      (phase) => html`<section class="section" aria-labelledby="phase-${phase.phase}">
        <p class="eyebrow">${t('today.phaseOf', { n: phase.phase, total: 6 })}</p>
        <h2 id="phase-${phase.phase}">${phase.title}</h2>
        <p class="small muted">${phase.goal}</p>
        <ul class="daylist">
          ${c.days
            .filter((d) => d.phase === phase.phase)
            .map((d) => {
              const status = dayStatus(d, j, progress);
              const path = status === 'locked' ? `/library/day/${d.day}` : status === 'current' ? '/today' : `/day/${d.day}`;
              const icon = status === 'done' ? icons.check() : status === 'current' ? icons.current() : icons.lock();
              return html`<li class=${status}>
                <a href=${ctx.href(path)} @click=${ctx.link(path)}>
                  <span class="daynum num">${d.day}</span>
                  <span class="daytitle">${d.title}<span class="sr-only">, ${t(`journey.status.${status}`)}</span></span>
                  <span class="status" aria-hidden="true">${icon}</span>
                </a>
              </li>`;
            })}
        </ul>
      </section>`,
    )}
  `;
}

/** After missed days: no guilt, just what happened to the streak, and the way back in. */
export function awayScreen(ctx) {
  const { t, c } = ctx;
  const away = c.away();
  const day = c.journey().current;
  const go = async () => {
    await c.acknowledgeAway();
    ctx.nav('/today', { replace: true });
  };
  if (!away) return html`<h1 tabindex="-1">${t('away.title')}</h1>`;
  let streakText;
  if (!away.restarted) streakText = t('away.frozen', { n: away.frozen });
  else if (away.frozen) streakText = t('away.restartedFrozen', { n: away.frozen });
  else streakText = t('away.restarted');
  return html`
    <h1 tabindex="-1">${t('away.title')}</h1>
    <p class="lead">${t('away.lead', { n: away.days })}</p>
    <div class="card card-soft">
      <p>${streakText}</p>
      <p>${t('away.freezesLeft', { n: c.streak().freezes })}</p>
    </div>
    <p class="section">${t('away.kept')}</p>
    <div class="actions">
      <button class="btn btn-primary" @click=${go}>${day ? t('away.cta', { n: day.day }) : t('away.ctaDone')}</button>
    </div>
  `;
}
