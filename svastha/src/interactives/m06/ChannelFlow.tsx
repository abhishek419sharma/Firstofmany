/**
 * 6.3 Channel flow: pick a channel you can feel (breath, food, blood, urine or stool), then choose what happens to
 * its flow: healthy, flooded, blocked, knotted or diverted, Charaka's four disturbances (Vimana Sthana ch. 5). The
 * picture shows the flow and the panel gives an everyday example. Particles stop when less motion is asked for.
 */
import { useState } from 'react';
import { CHANNELS, FLOW_CHANNELS, FLOW_TEXT, FLOWS, type FlowId } from '@/content/visuals/m06';
import { useL, useSanskrit, useLoopTime, useReducedMotion } from '@/app/hooks';
import { Segmented } from '@/ui/kit';
import { withStop } from '@/i18n/hindi';

const STATES: FlowId[] = ['healthy', 'flood', 'block', 'knot', 'divert'];
const PERIOD = 4;
const INK: Record<string, string> = {
  breath: 'var(--vata)', food: 'var(--turmeric-strong)', blood: 'var(--kumkum)', urine: 'var(--turmeric)', stool: 'var(--sandal-strong)',
};
const fill = (s: string, vars: Record<string, string>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => vars[k] ?? '');
const L = 24, R = 336, MID = 70;

type Dot = { x: number; y: number; o: number };

/** Where dot k of n is at time t, for each state of the channel. */
function dot(state: FlowId, k: number, n: number, t: number): Dot {
  const jitter = ((k % 3) - 1) * (state === 'flood' ? 9 : 6);
  const speed = state === 'flood' ? 2.6 : 1;
  const u = ((t / PERIOD) * speed + k / n) % 1;
  const fade = u > 0.92 ? (1 - u) / 0.08 : u < 0.04 ? u / 0.04 : 1;
  switch (state) {
    case 'block': {
      // Dots pile up behind the plug.
      const stop = 192 - (k % 6) * 7.5;
      return { x: Math.min(L + u * 300, stop), y: MID + jitter, o: fade };
    }
    case 'knot': {
      // Slow and squeezed through the swollen stretch.
      const x = u < 0.4 ? L + (u / 0.4) * 126 : u < 0.72 ? 150 + ((u - 0.4) / 0.32) * 80 : 230 + ((u - 0.72) / 0.28) * (R - 230);
      const squeeze = x > 150 && x < 230 ? 0.25 : 1;
      return { x, y: MID + jitter * squeeze, o: fade };
    }
    case 'divert':
      // Every other dot leaves its path through the break in the wall.
      if (k % 2 && u > 0.5) {
        const v = (u - 0.5) / 0.5;
        return { x: 176 + v * 104, y: 62 - v * 48, o: fade };
      }
      return { x: L + (k % 2 ? (u / 0.5) * 152 : u * (R - L)), y: MID + jitter, o: fade };
    default:
      return { x: L + u * (R - L), y: MID + jitter, o: fade };
  }
}

function Pipe({ state }: { state: FlowId }) {
  const wall = { fill: 'none', stroke: 'var(--ink)', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  if (state === 'flood') {
    return (
      <g>
        <rect x="16" y="48" width="328" height="44" rx="6" fill="var(--paper-sunk)" />
        <path d="M16 48H344M16 92H344" {...wall} />
        <path d="M346 60c6 8 6 16 0 24M350 52c9 12 9 28 0 40" fill="none" stroke="var(--ink-muted)" strokeWidth="1.3" strokeLinecap="round" />
      </g>
    );
  }
  if (state === 'knot') {
    return (
      <g>
        <rect x="16" y="56" width="328" height="28" rx="6" fill="var(--paper-sunk)" />
        <path d="M146 56C160 56 164 36 190 36S220 56 234 56C220 58 212 64 190 64S160 58 146 56Z" fill="var(--kumkum-tint)" stroke="var(--kumkum)" strokeWidth="1.2" />
        <path d="M146 84C160 84 164 104 190 104S220 84 234 84C220 82 212 76 190 76S160 82 146 84Z" fill="var(--kumkum-tint)" stroke="var(--kumkum)" strokeWidth="1.2" />
        <path d="M16 56H146M234 56H344M16 84H146M234 84H344" {...wall} />
      </g>
    );
  }
  if (state === 'divert') {
    return (
      <g>
        <rect x="16" y="56" width="328" height="28" rx="6" fill="var(--paper-sunk)" />
        <path d="M168 56L270 2M188 56L290 2" stroke="var(--line-strong)" strokeWidth="1.3" strokeDasharray="4 3" fill="none" />
        <path d="M16 56H166M190 56H344M16 84H344" {...wall} />
      </g>
    );
  }
  return (
    <g>
      <rect x="16" y="56" width="328" height="28" rx="6" fill="var(--paper-sunk)" />
      <path d="M16 56H344M16 84H344" {...wall} />
      {state === 'block' && <rect x="196" y="56" width="12" height="28" rx="2" fill="var(--sandal-strong)" stroke="var(--ink)" strokeWidth="1.3" />}
    </g>
  );
}

export default function ChannelFlow() {
  const l = useL();
  const { sa, lang, className: saClass } = useSanskrit();
  const reduced = useReducedMotion();
  const [channelId, setChannelId] = useState(FLOW_CHANNELS[0]!.id);
  const [state, setState] = useState<FlowId>('healthy');
  const [paused, setPaused] = useState(false);
  const [time] = useLoopTime(PERIOD, !reduced && !paused);
  const t = reduced ? PERIOD * 0.55 : time;
  const fc = FLOW_CHANNELS.find((c) => c.id === channelId)!;
  const channel = CHANNELS.find((c) => c.id === fc.channel)!;
  const flow = FLOWS[state];
  const n = state === 'flood' ? 18 : 10;
  const colour = INK[fc.id] ?? 'var(--ink)';
  const dots = Array.from({ length: n }, (_, k) => dot(state, k, n, t));
  // A thin trickle gets past the block.
  if (state === 'block') {
    const u = ((t / PERIOD) * 0.5) % 1;
    dots.push({ x: 214 + u * (R - 214), y: MID, o: u > 0.9 ? (1 - u) * 10 : 1 });
  }

  return (
    <div className="flow-ix">
      <Segmented label={l(FLOW_TEXT.channel)} value={channelId} options={FLOW_CHANNELS.map((c) => ({ value: c.id, label: l(CHANNELS.find((x) => x.id === c.channel)!.name) }))} onChange={setChannelId} />
      <Segmented label={l(FLOW_TEXT.state)} value={state} options={STATES.map((s) => ({ value: s, label: l(FLOWS[s].verb) }))} onChange={setState} />
      <svg className="flow-svg" viewBox="0 0 360 112" role="img" aria-label={fill(l(FLOW_TEXT.pictureAlt), { channel: l(channel.name), state: l(flow.name) })}>
        <Pipe state={state} />
        {dots.map((d, k) => <circle key={k} cx={d.x.toFixed(1)} cy={d.y.toFixed(1)} r={state === 'flood' ? 4 : 4.5} fill={colour} opacity={d.o.toFixed(2)} />)}
      </svg>
      {!reduced && (
        <div className="btn-row">
          <button type="button" className="btn btn-secondary" onClick={() => setPaused((p) => !p)}>{l(paused ? FLOW_TEXT.play : FLOW_TEXT.pause)}</button>
        </div>
      )}
      <section className="fire-panel" aria-live="polite">
        <p className="label">{l(channel.name)} · <i className={saClass} lang={lang}>{sa(channel.sa, l(channel.name))}</i></p>
        <h3 className="fire-title">
          {l(flow.name)} {flow.sa && <i className={saClass} lang={lang}>{sa(flow.sa, l(flow.name))}</i>}
        </h3>
        <p className="flow-what">{l(flow.what)}</p>
        <dl className="fire-facts">
          <dt>{l(FLOW_TEXT.example)}</dt>
          <dd>{l(fc.examples[state])}</dd>
          <dt>{l(FLOW_TEXT.carries)}</dt>
          <dd>{l(channel.carries)}</dd>
        </dl>
      </section>
      <p className="hint">{l(FLOW_TEXT.modern)} {withStop(l(FLOW_TEXT.source))}</p>
    </div>
  );
}
