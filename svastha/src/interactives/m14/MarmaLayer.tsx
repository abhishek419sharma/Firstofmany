/**
 * 14.3 Marma Layer: choose a region to see its marma points numbered on a drawing, filter them by the structure they
 * lie in, and open any point for its name, place, size and the effect of injury there. Below, all 107 points
 * counted by region, structure or effect. Pairs are marked on one side only. After Sushruta Samhita,
 * Sharirasthana ch. 6 (visuals/m14.ts): a map for learning, not for pressing.
 */
import { useId, useState, type ReactNode } from 'react';
import {
  MARMA_EFFECTS, MARMA_LABELS, MARMA_REGIONS, MARMA_STRUCTURES, MARMA_TEXT, MARMAS,
  type Marma, type MarmaCountBy, type MarmaRegion, type MarmaStructure,
} from '@/content/visuals/m14';
import { marmaCount, STRUCTURE_COLOUR } from '@/diagrams/m14';
import { ink } from '@/art/ink';
import { useL, useList, useSanskrit } from '@/app/hooks';
import { Segmented } from '@/ui/kit';
import { fill } from '../m08/shared';

type Pt = [number, number];
const SKIN = 'var(--sandal-tint)';

/** Where each point sits on its region's drawing (each 240 × 300). Pairs are marked on one side. */
const SPOT: Record<string, Pt> = {
  // the arm, palm forward, the chest to the left
  'kshipra-arm': [177, 245], 'talahridaya-arm': [153, 232], 'kurcha-arm': [172, 218], 'kurchashira-arm': [145, 212],
  manibandha: [151, 191], 'indrabasti-arm': [152, 158], kurpara: [156, 124], 'ani-arm': [158, 100], 'urvi-arm': [158, 76],
  'lohitaksha-arm': [136, 52], kakshadhara: [116, 28],
  // the leg from the inner side, the foot pointing right
  'kshipra-leg': [204, 274], 'talahridaya-leg': [168, 290], 'kurcha-leg': [160, 266], 'kurchashira-leg': [118, 270],
  gulpha: [130, 248], 'indrabasti-leg': [106, 186], janu: [138, 140], 'ani-leg': [140, 116], 'urvi-leg': [128, 84],
  'lohitaksha-leg': [142, 52], vitapa: [148, 27],
  // the chest and belly, from the front
  guda: [120, 282], basti: [120, 248], nabhi: [120, 196], hridaya: [120, 110], stanamula: [156, 130], stanarohita: [156, 86],
  apalapa: [184, 64], apastambha: [140, 48],
  // the back
  katikataruna: [146, 264], kukundara: [138, 238], nitamba: [168, 216], parshvasandhi: [182, 190], brihati: [138, 110],
  amsaphalaka: [160, 74], amsa: [166, 28],
  // the head and neck, from the front
  nila: [128, 222], manya: [149, 233], siramatrika: [132, 256], krikatika: [147, 191], vidhura: [189, 152], phana: [135, 139],
  apanga: [158, 114], avarta: [151, 88], shankha: [174, 100], utkshepa: [168, 72], sthapani: [120, 99], simanta: [88, 60],
  shringataka: [100, 152], adhipati: [120, 38],
};

/** The arm and a little of the chest; the hand is the palm-up hand turned to hang down. */
function ArmArt() {
  return (
    <g>
      <path d="M0 6C20 16 40 19 60 20C90 23 118 15 140 14L134 74C132 104 130 134 128 172H0Z" fill="var(--paper-sunk)" />
      <path d="M0 6C20 16 40 19 60 20C90 23 118 15 140 14M134 74C132 104 130 134 128 172" {...ink} />
      <path d="M22 36C52 44 86 44 118 34" {...ink} strokeWidth="1.2" />
      <circle cx="70" cy="118" r="3" {...ink} strokeWidth="1.2" />
      <path d="M140 14C162 14 178 26 178 50C178 80 174 104 172 124C171 150 168 176 167 198H134C134 176 136 150 138 124C138 104 136 88 134 74C136 50 138 30 140 14Z" {...ink} fill={SKIN} />
      <path d="M146 124q10 4 20 0" {...ink} strokeWidth="1.2" />
      <g transform="translate(113.3 195.1) scale(.72) rotate(180 60 75)">
        <rect x="32.5" y="62" width="15" height="56" rx="7.5" transform="rotate(-35 40 116)" {...ink} fill={SKIN} />
        <rect x="38" y="22" width="14" height="56" rx="7" {...ink} fill={SKIN} />
        <rect x="54" y="12" width="14" height="66" rx="7" {...ink} fill={SKIN} />
        <rect x="70" y="18" width="14" height="60" rx="7" {...ink} fill={SKIN} />
        <rect x="86" y="32" width="12" height="48" rx="6" {...ink} fill={SKIN} />
        <path d="M38 66H98C101 66 102 72 102 80C102 106 98 126 92 146H46C42 128 38 112 36 94C35 82 35 72 38 66Z" {...ink} fill={SKIN} />
      </g>
    </g>
  );
}

/** The leg seen from the inner side, from the groin to the foot. */
function LegArt() {
  return (
    <g>
      <path d="M100 14C120 8 150 10 160 16C158 50 154 100 152 128C154 140 150 152 146 160C144 190 140 220 140 244C152 254 176 262 200 266C212 268 220 276 214 284C200 290 160 292 132 292C112 292 104 286 104 276C106 262 112 250 114 238C112 220 96 196 96 176C96 160 104 148 108 140C104 110 98 70 96 40C96 28 96 20 100 14Z" {...ink} fill={SKIN} />
      <path d="M146 132q8 8 4 18M200 266C204 272 206 278 204 285M120 250q6 4 12 0" {...ink} strokeWidth="1.2" />
    </g>
  );
}

/** The trunk from the front: collarbones, nipples and navel. */
function ChestArt() {
  return (
    <g>
      <path d="M96 8C96 18 84 22 60 26C44 30 38 40 38 56L40 140C42 170 46 190 44 214C42 240 48 262 64 280L100 292H140L176 280C192 262 198 240 196 214C194 190 198 170 200 140L202 56C202 40 196 30 180 26C156 22 144 18 144 8Z" {...ink} fill={SKIN} />
      <path d="M68 36C86 38 104 40 116 37M124 37C136 40 154 38 172 36M64 262C84 270 100 280 112 291M176 262C156 270 140 280 128 291" {...ink} strokeWidth="1.2" />
      <path d="M120 44V180" stroke="var(--sandal-strong)" strokeWidth="1" strokeDasharray="3 4" />
      <circle cx="84" cy="108" r="3" {...ink} strokeWidth="1.2" />
      <circle cx="156" cy="108" r="3" {...ink} strokeWidth="1.2" />
    </g>
  );
}

/** The trunk from behind: the spine, the shoulder blades and the buttocks. */
function BackArt() {
  return (
    <g>
      <path d="M96 4C96 18 84 22 60 26C44 30 38 40 38 56L40 140C42 170 46 190 44 214C42 240 46 262 58 280C76 294 104 296 120 290C136 296 164 294 182 280C194 262 198 240 196 214C194 190 198 170 200 140L202 56C202 40 196 30 180 26C156 22 144 18 144 4Z" {...ink} fill={SKIN} />
      <path d="M120 14V250" stroke="var(--sandal-strong)" strokeWidth="1.4" strokeDasharray="4 3" />
      <path d="M120 250V290M70 52C84 50 98 56 102 66L92 104C84 100 74 90 70 52ZM170 52C156 50 142 56 138 66L148 104C156 100 166 90 170 52Z" {...ink} strokeWidth="1.2" />
      <circle cx="106" cy="238" r="2" fill="var(--ink-muted)" />
      <circle cx="134" cy="238" r="2" fill="var(--ink-muted)" />
    </g>
  );
}

/** The head and neck from the front, with the seams of the skull dashed across the top. */
function HeadArt() {
  return (
    <g>
      <path d="M94 184V272C80 278 52 282 30 294M146 184V272C160 278 188 282 210 294" {...ink} fill="none" />
      <path d="M94 184V272H146V184Z" fill={SKIN} />
      <ellipse cx="56" cy="124" rx="7" ry="16" {...ink} fill={SKIN} />
      <ellipse cx="184" cy="124" rx="7" ry="16" {...ink} fill={SKIN} />
      <ellipse cx="120" cy="112" rx="60" ry="78" {...ink} fill={SKIN} />
      <path d="M60.5 104C56 60 82 34 120 34C158 34 184 60 179.5 104C172 82 152 70 120 70C88 70 68 82 60.5 104Z" {...ink} fill="var(--sandal)" />
      <path d="M68 76C86 52 154 52 172 76" stroke="var(--surface)" strokeWidth="1.4" strokeDasharray="3 3" fill="none" />
      <path d="M84 92q14-8 28-2M128 90q14-6 28 2M88 113q12-7 24 0q-12 7-24 0ZM128 113q12-7 24 0q-12 7-24 0ZM120 104c-2 14-6 26-10 32 6 4 14 4 20 0M106 162q14 6 28 0M113 212q7 4 14 0M113 228q7 4 14 0" {...ink} strokeWidth="1.3" />
    </g>
  );
}

const ART: Record<MarmaRegion, () => ReactNode> = { arms: ArmArt, legs: LegArt, chest: ChestArt, back: BackArt, head: HeadArt };

export default function MarmaLayer() {
  const l = useL();
  const { sa, lang, className: saClass } = useSanskrit();
  const list = useList();
  const panelId = useId();
  const listId = useId();
  const [region, setRegion] = useState<MarmaRegion>('arms');
  const [structure, setStructure] = useState<MarmaStructure | null>(null);
  const [picked, setPicked] = useState<string>(MARMAS[0]!.id);
  const [by, setBy] = useState<MarmaCountBy>('region');

  const inRegion = MARMAS.filter((m) => m.region === region);
  const shown = inRegion.filter((m) => !structure || m.structure === structure);
  const current = shown.find((m) => m.id === picked) ?? shown[0] ?? null;
  const numberOf = (m: Marma) => inRegion.indexOf(m) + 1;
  const regionName = l(MARMA_LABELS.regions[region]);
  const figure = fill(l(MARMA_TEXT.figure), { region: regionName.toLowerCase(), names: list(inRegion.map((m) => `${numberOf(m)} ${l(m.name)}`)) });
  const points = inRegion.reduce((n, m) => n + m.count, 0);
  const Art = ART[region];

  const chooseRegion = (r: MarmaRegion) => {
    setRegion(r);
    setPicked(MARMAS.find((m) => m.region === r && (!structure || m.structure === structure))?.id ?? '');
  };

  return (
    <div className="marma-ix">
      <Segmented label={l(MARMA_TEXT.region)} value={region} onChange={chooseRegion} options={MARMA_REGIONS.map((r) => ({ value: r, label: l(MARMA_LABELS.regions[r]) }))} />
      <div className="marma-filter" role="group" aria-label={l(MARMA_TEXT.structure)}>
        <button type="button" className="chip chip-btn" aria-pressed={structure === null} onClick={() => setStructure(null)}>{l(MARMA_TEXT.allStructures)}</button>
        {MARMA_STRUCTURES.map((s) => (
          <button key={s} type="button" className="chip chip-btn" aria-pressed={structure === s} onClick={() => setStructure(s)}>
            <span className="vayu-dot" style={{ background: STRUCTURE_COLOUR[s] }} aria-hidden="true" />
            {l(MARMA_LABELS.structures[s].name)}
          </button>
        ))}
      </div>
      <p className="marma-sum">{fill(l(MARMA_TEXT.inRegion), { n: points, kinds: inRegion.length })}</p>
      <div className="marma-stage">
        <svg viewBox="0 0 240 300" className="marma-svg" role="img" aria-label={figure}>
          <Art />
          {inRegion.map((m) => {
            const [x, y] = SPOT[m.id]!;
            const on = current?.id === m.id;
            const dim = !!structure && m.structure !== structure;
            return (
              <g key={m.id} className="marma-spot" opacity={dim ? 0.2 : 1} onClick={dim ? undefined : () => setPicked(m.id)} style={dim ? undefined : { cursor: 'pointer' }}>
                <circle cx={x} cy={y} r="13" fill="transparent" />
                <circle cx={x} cy={y} r={on ? 9.5 : 8} fill={on ? STRUCTURE_COLOUR[m.structure] : 'var(--surface)'} stroke={STRUCTURE_COLOUR[m.structure]} strokeWidth="2.2" />
                <text x={x} y={y + 3.5} textAnchor="middle" className={on ? 'marma-n on' : 'marma-n'}>{numberOf(m)}</text>
              </g>
            );
          })}
        </svg>
        <div className="marma-side">
          <h3 className="label" id={listId}>{l(MARMA_TEXT.listLabel)}</h3>
          {shown.length > 0 ? (
            <ol className="marma-list" aria-labelledby={listId}>
              {shown.map((m) => (
                <li key={m.id}>
                  <button type="button" className="marma-btn" aria-pressed={current?.id === m.id} aria-controls={panelId} onClick={() => setPicked(m.id)}>
                    <span className="marma-num" style={{ borderColor: STRUCTURE_COLOUR[m.structure] }}>{numberOf(m)}</span>
                    <span>{l(m.name)}</span>
                    {m.count > 1 && <span className="muted">{fill(l(MARMA_TEXT.times), { n: m.count })}</span>}
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <p className="muted">{l(MARMA_TEXT.none)}</p>
          )}
          <section id={panelId} className="ix-panel marma-panel" aria-live="polite">
            {current && (
              <>
                <h3 className="ix-panel-title">
                  {l(current.name)}{lang === 'sa-Latn' && <> <span className="iast" lang="sa-Latn">{current.iast}</span></>}{sa(current, l(current.name)) && <> <span lang="sa-Deva">{current.deva}</span></>}
                </h3>
                <dl className="fire-facts">
                  {current.gloss && (<><dt>{l(MARMA_TEXT.means)}</dt><dd>{l(current.gloss)}</dd></>)}
                  <dt>{l(MARMA_TEXT.where)}</dt>
                  <dd>{l(current.where)}</dd>
                  <dt>{l(MARMA_TEXT.count)}</dt>
                  <dd>{current.count}</dd>
                  <dt>{l(MARMA_TEXT.made)}</dt>
                  <dd>
                    <span className="vayu-dot" style={{ background: STRUCTURE_COLOUR[current.structure] }} aria-hidden="true" /> {l(MARMA_LABELS.structures[current.structure].name)}{' '}
                    {sa(MARMA_LABELS.structures[current.structure], l(MARMA_LABELS.structures[current.structure].name)) && <span className={saClass} lang={lang}>{sa(MARMA_LABELS.structures[current.structure], l(MARMA_LABELS.structures[current.structure].name))}</span>}
                  </dd>
                  <dt>{l(MARMA_TEXT.size)}</dt>
                  <dd>{l(MARMA_LABELS.sizes[current.size])}</dd>
                  <dt>{l(MARMA_TEXT.effect)}</dt>
                  <dd>{l(MARMA_LABELS.effects[current.effect].name)}</dd>
                </dl>
              </>
            )}
          </section>
        </div>
      </div>
      <p className="hint">{l(MARMA_TEXT.pairsNote)}</p>
      <CountChart by={by} setBy={setBy} />
      <p className="hint">{l(MARMA_TEXT.note)}</p>
    </div>
  );
}

/** All 107 points as bars, by region, structure or effect. */
function CountChart({ by, setBy }: { by: MarmaCountBy; setBy: (b: MarmaCountBy) => void }) {
  const l = useL();
  const rows: { key: string; name: string; n: number; colour: string }[] =
    by === 'region'
      ? MARMA_REGIONS.map((r) => ({ key: r, name: l(MARMA_LABELS.regions[r]), n: marmaCount('region')[r], colour: 'var(--ink-muted)' }))
      : by === 'structure'
        ? MARMA_STRUCTURES.map((s) => ({ key: s, name: l(MARMA_LABELS.structures[s].name), n: marmaCount('structure')[s], colour: STRUCTURE_COLOUR[s] }))
        : MARMA_EFFECTS.map((e) => ({ key: e, name: l(MARMA_LABELS.effects[e].name), n: marmaCount('effect')[e], colour: 'var(--kumkum)' }));
  const max = Math.max(...rows.map((r) => r.n));
  const total = rows.reduce((n, r) => n + r.n, 0);
  return (
    <section className="marma-count">
      <Segmented label={l(MARMA_TEXT.countBy)} value={by} onChange={setBy} options={(['region', 'structure', 'effect'] as const).map((b) => ({ value: b, label: l(MARMA_TEXT.countByOptions[b]) }))} />
      <ul className="marma-bars" aria-live="polite">
        {rows.map((r) => (
          <li key={r.key}>
            <span>{r.name}</span>
            <span className="marma-bar" aria-hidden="true"><span style={{ width: `${(r.n / max) * 100}%`, background: r.colour }} /></span>
            <b>{r.n}</b>
          </li>
        ))}
      </ul>
      <p className="marma-total"><b>{fill(l(MARMA_TEXT.total), { n: total })}</b></p>
    </section>
  );
}
