/**
 * 18.2 Panchakarma process flow: step through a course of treatment, from the examination to rejuvenation. Each step
 * shows its purpose, how long it usually takes and its cautions; the main therapy offers the five actions to choose
 * between. A notice at the top stays in view throughout: this is an overview, not a guide.
 */
import { useId, useRef, useState } from 'react';
import { FLOW_STEPS, FLOW_TEXT, PHASES, THERAPIES, type TherapyId } from '@/content/visuals/m18';
import { useL } from '@/app/hooks';
import { Icon } from '@/ui/Icon';

const fill = (s: string, vars: Record<string, string | number>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => String(vars[k] ?? ''));

export default function PanchakarmaFlow() {
  const l = useL();
  const headId = useId();
  const [at, setAt] = useState(0);
  const [therapy, setTherapy] = useState<TherapyId>('vamana');
  const heading = useRef<HTMLHeadingElement>(null);
  const step = FLOW_STEPS[at]!;
  const phase = PHASES.find((p) => p.id === step.phase)!;
  const t = THERAPIES.find((x) => x.id === therapy)!;
  const go = (k: number) => {
    setAt(k);
    requestAnimationFrame(() => heading.current?.focus());
  };

  return (
    <div className="flow-ix">
      <p className="flow-banner" role="note">
        <Icon name="alert" /> {l(FLOW_TEXT.banner)}
      </p>
      <nav aria-label={l(FLOW_TEXT.steps)}>
        <ol className="flow-steps">
          {FLOW_STEPS.map((s, k) => (
            <li key={s.id} className={`flow-phase-${s.phase}`}>
              <button type="button" className="chip" aria-current={k === at ? 'step' : undefined} onClick={() => go(k)}>
                <span className="flow-n" aria-hidden="true">{k + 1}</span> {l(s.name)}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <section className={`ix-panel flow-card flow-phase-${step.phase}`} aria-labelledby={headId}>
        <p className="label flow-phase">
          {l(phase.name)} · <i lang="sa-Latn" className="iast">{phase.iast}</i>
        </p>
        <h3 className="ix-panel-title" id={headId} ref={heading} tabIndex={-1}>
          {l(step.name)}
          <span className="flow-count"> · {fill(l(FLOW_TEXT.step), { n: at + 1, total: FLOW_STEPS.length })}</span>
        </h3>
        <dl className="flow-facts">
          <dt>{l(FLOW_TEXT.purpose)}</dt>
          <dd>{l(step.purpose)}</dd>
          <dt>{l(FLOW_TEXT.duration)}</dt>
          <dd>{l(step.duration)}</dd>
          {step.cautions.length > 0 && (
            <>
              <dt>{l(FLOW_TEXT.cautions)}</dt>
              <dd>
                <ul>{step.cautions.map((c, k) => <li key={k}>{l(c)}</li>)}</ul>
              </dd>
            </>
          )}
        </dl>

        {step.id === 'main' && (
          <div className="flow-therapies">
            <div className="chip-row" role="group" aria-label={l(FLOW_TEXT.choose)}>
              {THERAPIES.map((x) => (
                <button key={x.id} type="button" className="chip chip-btn" aria-pressed={x.id === therapy} onClick={() => setTherapy(x.id)}>
                  {l(x.name)}
                </button>
              ))}
            </div>
            <div className="flow-therapy" aria-live="polite">
              <p className="flow-therapy-name">
                <strong>{l(t.name)}</strong>, <i lang="sa-Latn" className="iast">{t.iast}</i>{' '}
                <span lang="sa" className="deva">{t.deva}</span>
              </p>
              <dl className="flow-facts">
                <dt>{l(FLOW_TEXT.chiefly)}</dt>
                <dd>{l(t.for)}</dd>
                <dt>{l(FLOW_TEXT.purpose)}</dt>
                <dd>{l(t.what)}</dd>
                <dt>{l(FLOW_TEXT.duration)}</dt>
                <dd>{l(t.duration)}</dd>
                <dt>{l(FLOW_TEXT.cautions)}</dt>
                <dd>
                  <ul>{t.cautions.map((c, k) => <li key={k}>{l(c)}</li>)}</ul>
                </dd>
              </dl>
            </div>
          </div>
        )}
      </section>

      <div className="btn-row ix-tools flow-nav">
        <button type="button" className="btn btn-secondary" disabled={at === 0} onClick={() => go(at - 1)}>
          <Icon name="left" /> {l(FLOW_TEXT.back)}
        </button>
        <button type="button" className="btn btn-primary" disabled={at === FLOW_STEPS.length - 1} onClick={() => go(at + 1)}>
          {l(FLOW_TEXT.next)} <Icon name="right" />
        </button>
      </div>
    </div>
  );
}
