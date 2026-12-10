import { html } from '../../vendor/lit.js';
import { icons } from '../ui/icons.js';
import { disclaimerNote } from '../ui/parts.js';

/** The Tools tab: every tool from the journey, ready to use any time. */
export function toolsScreen(ctx) {
  const { t, c } = ctx;
  const plans = c.state.plans.filter((p) => p.kind !== 'ladder' && c.planKind(p.kind)).length;
  const rungs = c.ladder()?.data.rungs.length || 0;
  const items = [
    { path: '/tools/decoder', id: 'decoder', n: c.state.decodes.length, draft: !!c.toolDraft('decoder') },
    { path: '/tools/rejections', id: 'rejections', n: c.state.asks.length },
    { path: '/tools/thought-record', id: 'thought', n: c.state.thoughtRecords.length, draft: !!c.toolDraft('thought') },
    { path: '/tools/ladder', id: 'ladder', n: rungs },
    { path: '/tools/plans', id: 'plans', n: plans },
  ];
  return html`
    <h1 tabindex="-1">${t('tools.title')}</h1>
    <p class="lead">${t('tools.lead')}</p>
    <ul class="result-list tool-list">
      ${items.map(
        (it) => html`<li>
          <a href=${ctx.href(it.path)} @click=${ctx.link(it.path)}>
            <span class="title">${t(`tools.items.${it.id}.name`)}</span>
            <span class="preview">${t(`tools.items.${it.id}.about`)}</span>
            ${it.n || it.draft
              ? html`<span class="meta">${[it.n ? t(`tools.items.${it.id}.count`, { n: it.n }) : '', it.draft ? t('tools.inProgress') : '']
                  .filter(Boolean)
                  .join(' · ')}</span>`
              : ''}
          </a>
        </li>`,
      )}
    </ul>
    <a class="card sos-link section" href=${ctx.href('/sos')} @click=${ctx.link('/sos')}>
      <span class="sos-icon">${icons.breathe()}</span>
      <span><span class="title">${t('tools.sosTitle')}</span><span class="preview">${t('tools.sosAbout')}</span></span>
    </a>
    ${disclaimerNote(ctx)}
  `;
}
