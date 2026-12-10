import { html, live } from '../../vendor/lit.js';
import { icons } from '../ui/icons.js';
import { markdown } from '../ui/markdown.js';
import { researchCards, scaleRadios } from '../ui/parts.js';
import { isLastOfPhase, isComplete, phaseSummary } from '../core/journey.js';
import { formatDate } from '../core/dates.js';
import { LEVELS, DID_IT } from '../controller.js';
import { dayStepList, continuePath } from './today.js';
import { WIZARDS, stepPath, resumeStep } from './steps.js';

const MAX_FEELINGS = 12;
// Sleep and movement join the check-in once the lesson on the body's basics has introduced them.
const BODY_CHECK_FROM = 8;

/** Where a step goes when it's finished: the next step on the day itself, or back to the day. */
function afterStep(ctx, day, next) {
  const { c } = ctx;
  if (isComplete(c.progressFor(day))) ctx.nav(`/day/${day.day}`, { replace: true });
  else ctx.nav(`/day/${day.day}/${next}`, { replace: true });
}

function eyebrow(ctx, day, step) {
  return html`<p class="eyebrow">${ctx.t('day.eyebrow', { n: day.day, step: ctx.t(`today.steps.${step}`) })}</p>`;
}

// ---------- the day itself (reopened from the journey) ----------

export function dayScreen(ctx, day) {
  const { t, c } = ctx;
  const rec = c.progressFor(day);
  const ci = c.checkInFor(day);
  return html`
    <p class="eyebrow">${t('day.dayOf', { n: day.day, total: c.days.length })}</p>
    <h1 tabindex="-1">${day.title}</h1>
    <p class="lead">${day.learn.keyIdea}</p>
    ${rec?.completedOn ? html`<p class="small muted">${t('day.completedOn', { date: formatDate(rec.completedOn, ctx.locale) })}</p>` : ''}
    <div class="stack">
      <div class="card">
        ${dayStepList(ctx, day)}
        ${isComplete(rec)
          ? ''
          : html`<a class="btn btn-primary" href=${ctx.href(continuePath(c, day))} @click=${ctx.link(continuePath(c, day))}
              >${t('today.start')}</a
            >`}
      </div>
      ${ci ? checkInSummary(ctx, day, ci) : ''}
      ${day.kind === 'review' && isComplete(rec)
        ? html`<a class="btn btn-secondary" href=${ctx.href(`/day/${day.day}/look-back`)} @click=${ctx.link(`/day/${day.day}/look-back`)}
            >${t('lookBack.title')}</a
          >`
        : ''}
    </div>
  `;
}

function checkInSummary(ctx, day, ci) {
  const { t, c } = ctx;
  const rec = c.progressFor(day);
  return html`<div class="card">
    <h2>${t('day.yourCheckIn')}</h2>
    <p>
      ${t(`checkin.didIt.${ci.didIt}`)}${rec?.level ? html` · ${t(`levels.${rec.level}`)}` : ''} ·
      ${t('day.moodConfidence', { mood: ci.mood, confidence: ci.confidence })}
    </p>
    ${ci.feelings?.length ? html`<p class="small">${t('day.feelings', { list: ci.feelings.join(', ') })}</p>` : ''}
    ${ci.whatHappened ? html`<p class="entry-body">${ci.whatHappened}</p>` : ''}
    <p class="link-row">
      <a href=${ctx.href(`/day/${day.day}/check-in`)} @click=${ctx.link(`/day/${day.day}/check-in`)}>${t('day.editCheckIn')}</a>
    </p>
  </div>`;
}

// ---------- phase start ----------

export function phaseIntroScreen(ctx, day) {
  const { t, c } = ctx;
  const phase = c.phase(day.phase);
  const go = async () => {
    await c.markIntroSeen(day);
    afterStep(ctx, day, 'learn');
  };
  return html`
    <p class="eyebrow">${t('phase.eyebrow', { n: phase.phase, total: c.state.content.phases.length })}</p>
    <h1 tabindex="-1">${phase.title}</h1>
    <p class="lead">${phase.goal}</p>
    <div class="lesson">${markdown(phase.intro)}</div>
    <div class="actions">
      <button class="btn btn-primary" @click=${go}>${t('phase.start', { n: day.day })}</button>
    </div>
  `;
}

// ---------- learn ----------

export function learnScreen(ctx, day, { library = false, note = '' } = {}) {
  const { t, c } = ctx;
  const done = async () => {
    await c.markLearned(day);
    afterStep(ctx, day, 'reflect');
  };
  return html`
    ${library
      ? html`<p class="eyebrow">${t('library.lessonEyebrow', { n: day.day, phase: c.phase(day.phase)?.title })}</p>`
      : html`<p class="eyebrow">${t('learn.eyebrow', { n: day.day, minutes: day.learn.minutes })}</p>`}
    <h1 tabindex="-1">${day.title}</h1>
    ${note ? html`<p class="small muted">${note}</p>` : ''}
    <p class="key-idea">${day.learn.keyIdea}</p>
    <div class="lesson">${markdown(day.learn.body)}</div>
    <div class="card card-soft strength">
      <p class="eyebrow">${t('learn.strengthTitle')}</p>
      <p>${day.learn.strengthNote}</p>
    </div>
    ${researchCards(ctx, day)}
    ${library ? libraryChallenge(ctx, day) : html`<div class="actions"><button class="btn btn-primary" @click=${done}>${t('learn.done')}</button></div>`}
  `;
}

/** In the Library, the day's challenge is shown for reference, without the buttons. */
function libraryChallenge(ctx, day) {
  const { t } = ctx;
  const act = day.act;
  return html`<section class="section" aria-labelledby="lib-act-${day.day}">
    <h2 id="lib-act-${day.day}">${t('library.challenge', { title: act.title })}</h2>
    <p>${act.why}</p>
    <ul class="points">
      ${LEVELS.map((lv) => html`<li><strong>${t(`levels.${lv}`)}:</strong> ${act.levels[lv]}</li>`)}
    </ul>
    ${act.safety ? html`<div class="notice" role="note"><p>${act.safety}</p></div>` : ''}
    ${day.reflect?.length
      ? html`<h2>${t('library.reflect')}</h2>
          <ul class="points">
            ${day.reflect.map((p) => html`<li>${p}</li>`)}
          </ul>`
      : ''}
  </section>`;
}

// ---------- reflect ----------

export function reflectScreen(ctx, day) {
  const { t, c } = ctx;
  const saved = c.reflectionsFor(day);
  const savedAnswer = (i) => saved.find((e) => (e.promptIndex ?? 0) === i)?.body || '';
  const prompts = day.reflect || [];
  const submit = async (e) => {
    e.preventDefault();
    if (ctx.ui.saving) return;
    const f = new FormData(e.target);
    ctx.setUi({ saving: true });
    try {
      await c.saveReflection(
        day,
        prompts.map((_, i) => f.get(`answer-${i}`)),
      );
      afterStep(ctx, day, 'act');
    } finally {
      ctx.setUi({ saving: false });
    }
  };
  // Skipping keeps anything already saved and moves on.
  const skip = async () => {
    await c.saveReflection(
      day,
      prompts.map((_, i) => savedAnswer(i)),
    );
    afterStep(ctx, day, 'act');
  };
  return html`
    ${eyebrow(ctx, day, 'reflect')}
    <h1 tabindex="-1">${t('reflect.title')}</h1>
    <p class="lead">${t('reflect.lead')}</p>
    <form @submit=${submit}>
      ${prompts.map(
        (p, i) => html`<div class="field">
          <label for="reflect-${i}">${p}</label>
          <textarea id="reflect-${i}" name="answer-${i}" maxlength="20000" rows="5" .value=${savedAnswer(i)}></textarea>
        </div>`,
      )}
      <p class="hint">${t('reflect.private')}</p>
      <div class="actions">
        <button class="btn btn-primary" type="submit" ?disabled=${!!ctx.ui.saving}>${t('reflect.save')}</button>
        <button class="btn btn-secondary" type="button" @click=${skip}>${t('reflect.skip')}</button>
      </div>
    </form>
  `;
}

// ---------- act ----------

/** The plan card a day opens: the one already made for it, or a new one tied to the day. */
function planLink(ctx, day, kindId) {
  const { t, c } = ctx;
  const kind = c.planKind(kindId);
  if (!kind) return null;
  const existing = c.planFor(kindId, day.day);
  return existing
    ? { path: `/tools/plans/${existing.id}/edit`, label: t('act.tools.planEdit', { name: kind.name }) }
    : { path: `/tools/plans/new/${kindId}/${day.day}`, label: t('act.tools.planNew', { name: kind.name }) };
}

/** Buttons that open the tools a day's challenge uses. Tools still to come (Phase 4) show nothing. */
function toolLinks(ctx, day) {
  const { t, c } = ctx;
  const act = day.act;
  const links = [];
  const add = (path, label) => links.push({ path, label });
  const wizard = (w, label) => add(c.toolDraft(w.tool) ? resumeStep(c, w) : stepPath(w, 1), label);
  switch (act.tool) {
    case 'letter':
      add(`/day/${day.day}/letter`, c.letter() ? t('act.tools.letterSealed') : t('act.tools.letter'));
      break;
    case 'journal':
      add(`/journal/new/${day.day}`, t('act.tools.journal'));
      break;
    case 'results':
      add('/results', t('act.tools.results'));
      break;
    case 'retest':
      add('/retest', t('act.tools.retest'));
      break;
    case 'review':
      add(`/day/${day.day}/look-back`, t('act.tools.review'));
      break;
    case 'emotions':
      add('/library/feelings', t('act.tools.emotions'));
      break;
    case 'courage':
      add('/progress/courage', t('act.tools.courage'));
      break;
    case 'sos':
      add(act.exercise ? `/sos/${act.exercise}` : '/sos', t(`act.tools.sos.${act.exercise || 'menu'}`));
      break;
    case 'decoder':
      wizard(WIZARDS.decoder, t('act.tools.decoder'));
      break;
    case 'thought-record':
      wizard(WIZARDS.thought, t('act.tools.thought'));
      break;
    case 'rejections':
      add('/tools/rejections', t('act.tools.rejections'));
      break;
    case 'ladder':
      add('/tools/ladder', t('act.tools.ladder'));
      break;
    default:
      break;
  }
  // A plan card: the day's main tool, or alongside it (Day 10 looks back, then fills in a profile).
  const kindId = act.tool === 'values' ? 'values' : act.planKind;
  if (kindId) {
    const link = planLink(ctx, day, kindId);
    if (link) links.push(link);
  }
  // Every review day can open its look-back, whatever else the day uses.
  if (day.kind === 'review' && act.tool !== 'review') add(`/day/${day.day}/look-back`, t('act.tools.review'));
  if (!links.length) return '';
  return html`<div class="link-row tool-links">
    ${links.map((l) => html`<a class="btn btn-secondary" href=${ctx.href(l.path)} @click=${ctx.link(l.path)}>${l.label}</a>`)}
  </div>`;
}

export function actScreen(ctx, day) {
  const { t, c } = ctx;
  const act = day.act;
  const rec = c.progressFor(day);
  const level = rec?.level || c.state.profile?.defaultLevel || 'medium';
  const submit = async (e) => {
    e.preventDefault();
    if (ctx.ui.saving) return;
    const f = new FormData(e.target);
    ctx.setUi({ saving: true });
    try {
      await c.commitAct(day, { level: f.get('level'), ifThen: f.get('ifThen') });
      if (isComplete(c.progressFor(day))) ctx.nav(`/day/${day.day}`, { replace: true });
      else ctx.back('/today');
    } finally {
      ctx.setUi({ saving: false });
    }
  };
  return html`
    ${eyebrow(ctx, day, 'act')}
    <h1 tabindex="-1">${act.title}</h1>
    <p class="lead">${act.why}</p>
    ${act.safety
      ? html`<div class="notice" role="note">
          <p><strong>${t('act.safetyTitle')}</strong> ${act.safety}</p>
        </div>`
      : ''}
    <form @submit=${submit}>
      <fieldset>
        <legend class="label">${t('act.chooseLevel')}</legend>
        <div class="choice-cards">
          ${LEVELS.map(
            (lv) => html`<label class="choice">
              <input type="radio" name="level" value=${lv} .checked=${live(level === lv)} @change=${() => c.chooseAct(day, { level: lv })} />
              <span><span class="choice-title">${t(`levels.${lv}`)}</span>${act.levels[lv]}</span>
            </label>`,
          )}
        </div>
      </fieldset>
      ${toolLinks(ctx, day)}
      <div class="field">
        <label for="act-ifthen">${t('act.ifThenLabel')}</label>
        <input id="act-ifthen" name="ifThen" type="text" maxlength="300" autocomplete="off"
          placeholder=${act.ifThenIdea || t('act.ifThenPlaceholder')} .value=${rec?.ifThen || ''} aria-describedby="act-ifthen-hint"
          @change=${(e) => c.chooseAct(day, { ifThen: e.target.value })} />
        <p class="hint" id="act-ifthen-hint">${t('act.ifThenHint')}</p>
      </div>
      <div class="actions">
        <button class="btn btn-primary" type="submit" ?disabled=${!!ctx.ui.saving}>${t('act.commit')}</button>
      </div>
    </form>
  `;
}

// ---------- the Day 1 letter ----------

export function letterScreen(ctx, day) {
  const { t, c } = ctx;
  const letter = c.letter();
  const last = c.days.length;
  if (day.day === last && letter && c.letterOpen()) return letterReadScreen(ctx, letter);
  if (letter) {
    return html`
      <h1 tabindex="-1">${t('letter.sealedTitle')}</h1>
      <p class="lead">${t('letter.sealedLead', { n: last })}</p>
      <p class="small muted">${t('letter.writtenOn', { date: formatDate(letter.createdAt, ctx.locale) })}</p>
      <div class="actions">
        <button class="btn btn-primary" @click=${() => ctx.back(`/day/${day.day}/act`)}>${t('letter.back')}</button>
      </div>
    `;
  }
  const submit = async (e) => {
    e.preventDefault();
    const text = new FormData(e.target).get('letter');
    if (!String(text || '').trim()) {
      ctx.setUi({ letterError: true, focus: '#letter' });
      return;
    }
    await c.saveLetter(text);
    ctx.back(`/day/${day.day}/act`);
  };
  return html`
    <h1 tabindex="-1">${t('letter.title', { n: last })}</h1>
    <p class="lead">${t('letter.lead', { n: last })}</p>
    <ul class="points">
      ${t('letter.prompts').map((p) => html`<li>${p}</li>`)}
    </ul>
    <form @submit=${submit} novalidate>
      <div class="field">
        <label for="letter">${t('letter.label')}</label>
        <textarea id="letter" name="letter" rows="10" maxlength="20000"
          aria-invalid=${ctx.ui.letterError ? 'true' : 'false'} aria-describedby="letter-status"></textarea>
        <p class=${ctx.ui.letterError ? 'error-text' : 'hint'} id="letter-status">
          ${ctx.ui.letterError ? t('letter.empty') : t('letter.hint', { n: last })}
        </p>
      </div>
      <div class="actions">
        <button class="btn btn-primary" type="submit">${t('letter.seal')}</button>
      </div>
    </form>
  `;
}

function letterReadScreen(ctx, letter) {
  const { t, c } = ctx;
  const reply = c.letterReply();
  const submit = async (e) => {
    e.preventDefault();
    const text = new FormData(e.target).get('reply');
    if (!String(text || '').trim()) return;
    await c.saveLetterReply(text);
    ctx.setUi({ replySaved: true });
  };
  return html`
    <h1 tabindex="-1">${t('letter.openTitle')}</h1>
    <p class="small muted">${t('letter.writtenOn', { date: formatDate(letter.createdAt, ctx.locale) })}</p>
    <div class="card card-soft"><p class="letter-text">${letter.body}</p></div>
    <form class="section" @submit=${submit}>
      <div class="field">
        <label for="reply">${t('letter.replyLabel')}</label>
        <textarea id="reply" name="reply" rows="8" maxlength="20000" .value=${reply?.body || ''}></textarea>
        <p class="hint">${t('letter.replyHint')}</p>
      </div>
      <div class="actions">
        <button class="btn btn-primary" type="submit">${t('letter.replySave')}</button>
      </div>
      <p class="status-text" role="status">${ctx.ui.replySaved ? t('settings.saved') : ''}</p>
    </form>
  `;
}

// ---------- evening check-in ----------

function checkInDraft(ctx, day) {
  if (!ctx.ui.ci) {
    const saved = ctx.c.checkInFor(day);
    ctx.ui.ci = saved
      ? {
          didIt: saved.didIt,
          mood: saved.mood,
          confidence: saved.confidence,
          feelings: [...(saved.feelings || [])],
          sleepHours: saved.sleepHours ?? '',
          moved: saved.moved,
        }
      : { didIt: null, mood: null, confidence: null, feelings: [], sleepHours: '', moved: undefined };
  }
  return ctx.ui.ci;
}

function feelingChip(ctx, draft, word) {
  const on = draft.feelings.includes(word);
  const full = !on && draft.feelings.length >= MAX_FEELINGS;
  const toggle = (e) => {
    const latest = ctx.ui.ci;
    const feelings = e.target.checked ? [...latest.feelings, word] : latest.feelings.filter((f) => f !== word);
    ctx.setUi({ ci: { ...latest, feelings } });
  };
  return html`<label class="chip">
    <input type="checkbox" name="feeling" value=${word} .checked=${live(on)} ?disabled=${full} @change=${toggle} /><span>${word}</span>
  </label>`;
}

function feelingsField(ctx, draft) {
  const { t, c } = ctx;
  const emotions = c.content.emotions;
  const common = emotions.common;
  return html`<fieldset>
    <legend class="label">${t('checkin.feelingsLabel')}</legend>
    <p class="hint" id="feelings-hint">${t('checkin.feelingsHint', { n: MAX_FEELINGS })}</p>
    <div class="chips">${common.map((w) => feelingChip(ctx, draft, w))}</div>
    <details class="more" ?open=${draft.feelings.some((f) => !common.includes(f))}>
      <summary>${t('checkin.moreFeelings')}</summary>
      ${emotions.families.map(
        (fam) => html`<div class="family" role="group" aria-labelledby="fam-${fam.id}">
          <p class="family-name" id="fam-${fam.id}">${fam.name}</p>
          <div class="chips">${fam.words.filter((w) => !common.includes(w.word)).map((w) => feelingChip(ctx, draft, w.word))}</div>
        </div>`,
      )}
    </details>
  </fieldset>`;
}

export function checkInScreen(ctx, day) {
  const { t, c } = ctx;
  const draft = checkInDraft(ctx, day);
  const saved = c.checkInFor(day);
  const first = !isComplete(c.progressFor(day));
  const set = (patch) => ctx.setUi({ ci: { ...ctx.ui.ci, ...patch }, ciError: null });
  const submit = async (e) => {
    e.preventDefault();
    if (ctx.ui.saving) return;
    const missing = !draft.didIt ? '#did-yes' : !draft.mood ? '#mood-1' : !draft.confidence ? '#confidence-1' : null;
    if (missing) {
      ctx.setUi({ ciError: true, focus: missing });
      return;
    }
    const f = new FormData(e.target);
    ctx.setUi({ saving: true });
    try {
      await c.saveCheckIn(day, {
        didIt: draft.didIt,
        mood: draft.mood,
        confidence: draft.confidence,
        feelings: draft.feelings,
        whatHappened: f.get('whatHappened'),
        answer: f.get('answer'),
        sleepHours: draft.sleepHours,
        moved: draft.moved,
      });
      if (first) ctx.nav(`/day/${day.day}/done`, { replace: true });
      else ctx.nav(`/day/${day.day}`, { replace: true });
    } finally {
      ctx.setUi({ saving: false });
    }
  };
  const rec = c.progressFor(day);
  return html`
    ${eyebrow(ctx, day, 'checkin')}
    <h1 tabindex="-1">${t('checkin.title')}</h1>
    <p class="lead">${t('checkin.lead', { title: day.act.title })}</p>
    ${rec?.level ? html`<p class="small muted">${t('checkin.yourLevel', { level: t(`levels.${rec.level}`), text: day.act.levels[rec.level] })}</p>` : ''}
    <form @submit=${submit} novalidate>
      <fieldset>
        <legend class="label">${t('checkin.didItLabel')}</legend>
        <div class="choice-cards">
          ${DID_IT.map(
            (v) => html`<label class="choice">
              <input type="radio" id="did-${v}" name="didIt" value=${v} .checked=${live(draft.didIt === v)} @change=${() => set({ didIt: v })} />
              <span class="choice-title">${t(`checkin.didIt.${v}`)}</span>
            </label>`,
          )}
        </div>
      </fieldset>
      <div class="field section">
        <label for="what-happened">${t('checkin.whatHappenedLabel')}</label>
        <textarea id="what-happened" name="whatHappened" rows="4" maxlength="2000" aria-describedby="what-hint"
          .value=${saved?.whatHappened || ''}></textarea>
        <p class="hint" id="what-hint">${t('checkin.optional')}</p>
      </div>
      ${scaleRadios(ctx, {
        name: 'mood',
        legend: t('checkin.moodLabel'),
        value: draft.mood,
        lowLabel: t('checkin.moodLow'),
        highLabel: t('checkin.moodHigh'),
        onChange: (n) => set({ mood: n }),
      })}
      ${scaleRadios(ctx, {
        name: 'confidence',
        legend: t('checkin.confidenceLabel'),
        value: draft.confidence,
        lowLabel: t('checkin.confidenceLow'),
        highLabel: t('checkin.confidenceHigh'),
        onChange: (n) => set({ confidence: n }),
      })}
      ${feelingsField(ctx, draft)}
      ${day.checkinQuestion
        ? html`<div class="field section">
            <label for="ci-answer">${day.checkinQuestion}</label>
            <textarea id="ci-answer" name="answer" rows="3" maxlength="2000" aria-describedby="answer-hint"
              .value=${saved?.answer || ''}></textarea>
            <p class="hint" id="answer-hint">${t('checkin.optional')}</p>
          </div>`
        : ''}
      ${day.day >= BODY_CHECK_FROM ? bodyCheck(ctx, draft, set) : ''}
      <p class="error-text" role="alert">${ctx.ui.ciError ? t('checkin.missing') : ''}</p>
      <div class="actions">
        <button class="btn btn-primary" type="submit" ?disabled=${!!ctx.ui.saving}>${t('checkin.save')}</button>
      </div>
    </form>
  `;
}

function bodyCheck(ctx, draft, set) {
  const { t } = ctx;
  return html`<fieldset>
    <legend class="label">${t('checkin.bodyLabel')}</legend>
    <p class="hint">${t('checkin.bodyHint')}</p>
    <div class="field">
      <label for="ci-sleep">${t('checkin.sleepLabel')}</label>
      <input id="ci-sleep" name="sleepHours" type="number" inputmode="decimal" min="0" max="24" step="0.5"
        .value=${live(String(draft.sleepHours ?? ''))} @input=${(e) => set({ sleepHours: e.target.value })} />
    </div>
    <fieldset>
      <legend class="label">${t('checkin.movedLabel')}</legend>
      <div class="chips">
        ${[true, false].map(
          (v) => html`<label class="chip">
            <input type="radio" name="moved" .checked=${live(draft.moved === v)} @change=${() => set({ moved: v })} /><span
              >${t(v ? 'checkin.movedYes' : 'checkin.movedNo')}</span
            >
          </label>`,
        )}
      </div>
    </fieldset>
  </fieldset>`;
}

// ---------- day complete ----------

export function doneScreen(ctx, day) {
  const { t, c } = ctx;
  const ci = c.checkInFor(day);
  const s = c.streak();
  const next = c.dayByNumber(day.day + 1);
  const phaseDone = isLastOfPhase(day.day);
  const finished = day.day === c.days.length;
  return html`
    <p class="eyebrow">${t('day.dayOf', { n: day.day, total: c.days.length })}</p>
    <h1 tabindex="-1">${finished ? t('done.finishedTitle') : t('done.title', { n: day.day })}</h1>
    <p class="lead">${t(`done.${ci?.didIt || 'yes'}`)}</p>
    <div class="stack">
      <div class="card">
        <div class="stat-row">
          <p class="stat"><span class="stat-value num">${s.current}</span><span class="stat-label">${t('today.streak', { n: s.current })}</span></p>
          <p class="stat"><span class="stat-value num">${c.journey().completedCount}</span><span class="stat-label">${t('done.daysDone', { n: c.journey().completedCount, total: c.days.length })}</span></p>
        </div>
      </div>
      ${phaseDone ? phaseCompleteCard(ctx, day) : ''}
      ${next ? html`<div class="card card-soft">
            <p class="eyebrow">${t('done.tomorrow')}</p>
            <h2>${t('done.nextDay', { n: next.day, title: next.title })}</h2>
            <p class="small">${t('done.nextHint')}</p>
          </div>`
        : ''}
      ${finished && c.letter()
        ? html`<a class="btn btn-secondary" href=${ctx.href(`/day/${day.day}/letter`)} @click=${ctx.link(`/day/${day.day}/letter`)}
            >${t('done.readLetter')}</a
          >`
        : ''}
    </div>
    <div class="actions">
      <button class="btn btn-primary" @click=${() => ctx.nav('/today', { replace: true })}>${t('done.cta')}</button>
    </div>
  `;
}

function phaseCompleteCard(ctx, day) {
  const { t, c } = ctx;
  const phase = c.phase(day.phase);
  const sum = phaseSummary(day.phase, { days: c.days, progress: c.state.progress, checkIns: c.state.checkIns });
  return html`<section class="card" aria-labelledby="phase-done">
    <p class="eyebrow">${t('phase.completeEyebrow', { n: day.phase })}</p>
    <h2 id="phase-done">${t('phase.completeTitle', { title: phase.title })}</h2>
    <div class="lesson">${markdown(phase.outro)}</div>
    <ul class="points">
      <li>${t('phase.sumDays', { n: sum.completed, total: sum.days })}</li>
      <li>${t('phase.sumDid', { yes: sum.yes, partly: sum.partly, no: sum.no })}</li>
      <li>${t('phase.sumLevels', { easy: sum.levels.easy, medium: sum.levels.medium, hard: sum.levels.hard })}</li>
    </ul>
  </section>`;
}

// ---------- look back (review days) ----------

export function lookBackScreen(ctx, day) {
  const { t, c } = ctx;
  const phase = c.phase(day.phase);
  const days = c.days.filter((d) => d.phase === day.phase && d.day <= day.day);
  const entries = days.map((d) => ({ d, rec: c.progressFor(d), ci: c.checkInFor(d), refl: c.reflectionsFor(d) }));
  const any = entries.some((e) => e.ci || e.refl.length);
  return html`
    <p class="eyebrow">${t('phase.eyebrow', { n: phase.phase, total: c.state.content.phases.length })}</p>
    <h1 tabindex="-1">${t('lookBack.title')}</h1>
    <p class="lead">${t('lookBack.lead')}</p>
    ${any
      ? html`<div class="stack">
          ${entries
            .filter((e) => e.ci || e.refl.length)
            .map(
              ({ d, rec, ci, refl }) => html`<article class="card" aria-labelledby="lb-${d.day}">
                <p class="eyebrow">${t('day.dayOf', { n: d.day, total: c.days.length })}</p>
                <h2 id="lb-${d.day}">${d.title}</h2>
                ${refl.map((r) => html`<p class="small muted">${r.prompt}</p><p class="entry-body">${r.body}</p>`)}
                ${ci
                  ? html`<p class="small">
                        ${t(`checkin.didIt.${ci.didIt}`)}${rec?.level ? ` · ${t(`levels.${rec.level}`)}` : ''} ·
                        ${t('day.moodConfidence', { mood: ci.mood, confidence: ci.confidence })}
                      </p>
                      ${ci.feelings?.length ? html`<p class="small">${t('day.feelings', { list: ci.feelings.join(', ') })}</p>` : ''}
                      ${ci.whatHappened ? html`<p class="entry-body">${ci.whatHappened}</p>` : ''}`
                  : ''}
              </article>`,
            )}
        </div>`
      : html`<p>${t('lookBack.empty')}</p>`}
    <div class="section">
      <p>${t('lookBack.prompt')}</p>
    </div>
    <div class="actions">
      <button class="btn btn-primary" @click=${() => ctx.back(`/day/${day.day}/act`)}>${t('lookBack.cta')}</button>
    </div>
  `;
}

export { MAX_FEELINGS };
