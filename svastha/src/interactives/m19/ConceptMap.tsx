/**
 * 19.1 Concept Map: the course's twenty-one topics as one chain, in the order they build on each other, coloured by
 * level. Choose a topic (or walk the chain with Previous and Next) to see what it is, what it builds on and leads to,
 * its cross-links, the lessons to revise and, on request, flashcards made from those lessons' takeaways. A tick marks
 * a topic whose lessons are all complete.
 */
import { Fragment, useId, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import { Link } from 'react-router';
import { LESSON_OUTLINE, LEVELS, moduleOf } from '@/content/course';
import { splitTakeaway } from '@/content/flashcards';
import { MAP_LINKS, MAP_NODES, MAP_TEXT, type MapNodeId } from '@/content/visuals/m19';
import { useL, useModuleContent, useReducedMotion } from '@/app/hooks';
import { SaPart } from '@/ui/SaName';
import { lessonUrl } from '@/app/urls';
import { useProgress } from '@/store/progress';
import { Icon } from '@/ui/Icon';
import { Rich } from '@/ui/Rich';
import { fill } from '../m08/shared';

type MapNode = (typeof MAP_NODES)[number];

/** A colour for each of the seven levels: pictures only, the level is always named in text too. */
export const LEVEL_COLOUR = ['var(--indigo)', 'var(--kumkum)', 'var(--turmeric-text)', 'var(--neem)', 'var(--ck-smoky-purple)', 'var(--sandal-text)', 'var(--ink)'];

const W = 340;
const H = 520;
const COLS = [58, 170, 282];
const TOP = 30;
const ROW = 74;
/** Three topics to a row, snaking left to right and back, so the chain reads as one line. */
const POS = Object.fromEntries(
  MAP_NODES.map((n, i) => {
    const row = Math.floor(i / 3);
    const k = i % 3;
    return [n.id, [row % 2 ? COLS[2 - k]! : COLS[k]!, TOP + row * ROW] as const];
  }),
) as Record<MapNodeId, readonly [number, number]>;
const INDEX = Object.fromEntries(MAP_NODES.map((n, i) => [n.id, i])) as Record<MapNodeId, number>;
const CHAIN = MAP_LINKS.filter((x) => x.chain);
const CROSS = MAP_LINKS.filter((x) => !x.chain);

/** Breaks a name into lines of about 15 characters, on spaces. */
function lines(s: string, max = 15): string[] {
  const out: string[] = [];
  for (const w of s.split(' ')) {
    const last = out[out.length - 1];
    if (last !== undefined && last.length + 1 + w.length <= max) out[out.length - 1] = `${last} ${w}`;
    else out.push(w);
  }
  return out;
}

/** A curve between two topics, bowed to one side so it does not run over the chain. */
function arc(a: readonly [number, number], b: readonly [number, number]): string {
  const [x1, y1] = a;
  const [x2, y2] = b;
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const bow = Math.min(60, 18 + len * 0.22);
  return `M${x1} ${y1}Q${(mx - (dy / len) * bow).toFixed(1)} ${(my + (dx / len) * bow).toFixed(1)} ${x2} ${y2}`;
}

export default function ConceptMap() {
  const l = useL();
  const panelId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const progress = useProgress((s) => s.lessons);
  const [active, setActive] = useState<MapNodeId>('health');
  const node = MAP_NODES[INDEX[active]]!;
  const i = INDEX[active];
  const complete = (n: MapNode) => n.lessons.every((id) => progress[id]?.status === 'completed');
  const done = MAP_NODES.filter(complete).length;
  const builds = CHAIN.find((x) => x.to === active);
  const leads = CHAIN.find((x) => x.from === active);
  const cross = CROSS.filter((x) => x.from === active || x.to === active).map((x) => ({ id: x.from === active ? x.to : x.from, why: x.why }));
  const linked = new Set<MapNodeId>([...cross.map((x) => x.id), ...(builds ? [builds.from] : []), ...(leads ? [leads.to] : [])]);
  const name = (id: MapNodeId) => l(MAP_NODES[INDEX[id]]!.name);
  const levelName = (n: number) => fill(l(MAP_TEXT.level), { n, name: l(LEVELS[n - 1]?.title) });

  const choose = (id: MapNodeId, e?: MouseEvent) => {
    setActive(id);
    // A tap on the map brings the panel into view on a small screen; the keyboard keeps its place.
    if (e && e.detail > 0) panelRef.current?.scrollIntoView({ block: 'nearest', behavior: still ? 'auto' : 'smooth' });
  };
  const onKey = (id: MapNodeId) => (e: KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActive(id);
    }
  };

  return (
    <div className="map-ix">
      <p className="hint">{l(MAP_TEXT.intro)}</p>
      <p className="map-progress">{fill(l(MAP_TEXT.progress), { done, total: MAP_NODES.length })}</p>
      <div className="map-layout">
        <svg className="map-svg" viewBox={`0 0 ${W} ${H}`} role="group" aria-label={l(MAP_TEXT.label)}>
          <path
            className="map-chain"
            d={CHAIN.map((x, k) => `${k ? 'L' : 'M'}${POS[x.from][0]} ${POS[x.from][1]}`).join('') + `L${POS.plan[0]} ${POS.plan[1]}`}
          />
          {cross.map((x) => (
            <path key={x.id} className="map-cross" d={arc(POS[active], POS[x.id])} />
          ))}
          {MAP_NODES.map((n, k) => {
            const [x, y] = POS[n.id];
            const on = n.id === active;
            const ok = complete(n);
            const words = lines(l(n.name));
            return (
              <g
                key={n.id}
                className={`map-node${on ? ' is-active' : ''}${linked.has(n.id) ? ' is-linked' : ''}`}
                style={{ ['--lv' as string]: LEVEL_COLOUR[n.level - 1] }}
                role="button"
                tabIndex={0}
                aria-pressed={on}
                aria-controls={panelId}
                aria-label={`${k + 1}. ${l(n.name)}${ok ? `, ${l(MAP_TEXT.complete)}` : ''}`}
                onClick={(e) => choose(n.id, e)}
                onKeyDown={onKey(n.id)}
              >
                <circle className="map-hit" cx={x} cy={y + 14} r={30} />
                <circle className="map-ring" cx={x} cy={y} r={21} />
                <circle className="map-dot" cx={x} cy={y} r={15} />
                <text className="map-num" x={x} y={y + 4.5} textAnchor="middle" aria-hidden="true">{k + 1}</text>
                {ok && (
                  <g className="map-tick" aria-hidden="true">
                    <circle cx={x + 13} cy={y - 12} r={7} />
                    <path d={`M${x + 9.5} ${y - 12}l2.5 2.6 4.6-5`} />
                  </g>
                )}
                {/* Spaces between the pieces of text, so the words on show read as the button's name (WCAG 2.5.3). */}
                {' '}
                <text className="map-label" x={x} y={y + 31} textAnchor="middle" aria-hidden="true">
                  {words.map((w, j) => (
                    <Fragment key={j}>
                      {j ? ' ' : null}
                      <tspan x={x} dy={j ? 12.5 : 0}>{w}</tspan>
                    </Fragment>
                  ))}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="map-panel" id={panelId} ref={panelRef} style={{ ['--lv' as string]: LEVEL_COLOUR[node.level - 1] }}>
          <p className="label">{fill(l(MAP_TEXT.step), { i: i + 1, n: MAP_NODES.length })} · {levelName(node.level)}</p>
          <h2 className="map-name" aria-live="polite">
            {l(node.name)}
            <SaPart x={node} beside={l(node.name)} sep=" " englishDeva={false} />
          </h2>
          <p>{l(node.what)}</p>
          {complete(node) && <p className="map-done"><Icon name="check" /> {l(MAP_TEXT.complete)}</p>}
          <dl className="plan-pairs map-links">
            {builds && (
              <div>
                <dt>{l(MAP_TEXT.builds)}</dt>
                <dd><button type="button" className="link-btn" onClick={() => setActive(builds.from)}>{name(builds.from)}</button>: {l(builds.why)}</dd>
              </div>
            )}
            {leads && (
              <div>
                <dt>{l(MAP_TEXT.leads)}</dt>
                <dd><button type="button" className="link-btn" onClick={() => setActive(leads.to)}>{name(leads.to)}</button>: {l(leads.why)}</dd>
              </div>
            )}
            {cross.length > 0 && (
              <div>
                <dt>{l(MAP_TEXT.also)}</dt>
                <dd>
                  <ul>
                    {cross.map((x) => (
                      <li key={x.id}><button type="button" className="link-btn" onClick={() => setActive(x.id)}>{name(x.id)}</button>: {l(x.why)}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
          <p className="label">{l(MAP_TEXT.lessons)}</p>
          <ul className="map-lessons">
            {node.lessons.map((id) => (
              <li key={id}>
                <Link to={lessonUrl(id)}>{id} {l(LESSON_OUTLINE[id]?.title)}</Link>
                {progress[id]?.status === 'completed' && <Icon name="check" className="icon-sm" label={l(MAP_TEXT.complete)} />}
              </li>
            ))}
          </ul>
          <TopicCards key={node.id} node={node} />
          <div className="btn-row map-walk">
            <button type="button" className="btn btn-secondary" disabled={i === 0} onClick={() => setActive(MAP_NODES[i - 1]!.id)}>
              <Icon name="left" /> {l(MAP_TEXT.prev)}
            </button>
            <button type="button" className="btn btn-secondary" disabled={i === MAP_NODES.length - 1} onClick={() => setActive(MAP_NODES[i + 1]!.id)}>
              {l(MAP_TEXT.next)} <Icon name="right" />
            </button>
          </div>
        </div>
      </div>
      <p className="label map-key-title">{l(MAP_TEXT.key)}</p>
      <ul className="map-key">
        {LEVELS.map((lv) => (
          <li key={lv.id}><span className="map-swatch" style={{ background: LEVEL_COLOUR[lv.id - 1] }} aria-hidden="true" /> {levelName(lv.id)}</li>
        ))}
      </ul>
    </div>
  );
}

/** Flashcards from a topic's lessons, made from their takeaways; the module loads only when asked for. */
function TopicCards({ node }: { node: MapNode }) {
  const l = useL();
  const [open, setOpen] = useState(false);
  if (!open) {
    return (
      <button type="button" className="btn btn-quiet map-cards-open" onClick={() => setOpen(true)}>
        <Icon name="cards" /> {l(MAP_TEXT.cards)}
      </button>
    );
  }
  return <CardDeck node={node} />;
}

function CardDeck({ node }: { node: MapNode }) {
  const l = useL();
  const load = useModuleContent(moduleOf(node.lessons[0]!));
  const [k, setK] = useState(0);
  const [shown, setShown] = useState(false);
  if (load.status === 'error') return null;
  if (load.status !== 'ready' || !load.module) return <p className="muted" role="status">{l(MAP_TEXT.loading)}</p>;
  const cards = load.module.lessons.filter((x) => node.lessons.includes(x.id)).flatMap((x) => x.takeaways.map((text) => ({ lesson: x.id, text })));
  if (!cards.length) return null;
  const card = cards[k % cards.length]!;
  const { front, back } = splitTakeaway(l(card.text));
  return (
    <section className="map-cards" aria-label={fill(l(MAP_TEXT.cardsOpen), { n: cards.length })}>
      <p className="label">{fill(l(MAP_TEXT.cardOf), { i: (k % cards.length) + 1, n: cards.length })} · {card.lesson}</p>
      <p className="fc-prompt" aria-live="polite"><Rich text={shown ? back : front} /></p>
      <div className="btn-row">
        {shown ? (
          <button type="button" className="btn btn-secondary" onClick={() => { setK(k + 1); setShown(false); }}>
            {l(MAP_TEXT.nextCard)} <Icon name="right" />
          </button>
        ) : (
          <button type="button" className="btn btn-secondary" onClick={() => setShown(true)}>{l(MAP_TEXT.show)}</button>
        )}
        <Link className="hint" to="/cards">{l(MAP_TEXT.allCards)}</Link>
      </div>
    </section>
  );
}
