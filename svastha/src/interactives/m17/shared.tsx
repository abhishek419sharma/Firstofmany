/**
 * Pieces shared by the Module 17 tools: a herb's names, its energetics as facts, its effect on each dosha, the frame for
 * a licensed photo, its main caution, and the learner's kitchen pharmacy (the spices and herbs they keep, saved in the
 * profile and printed on the cheat sheet).
 */
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { HERB_IDS, type Herb, type HerbId } from '@/content/herbs';
import { QUALITY_BY_ID } from '@/content/visuals/m02';
import { TASTE_BY_ID } from '@/content/visuals/m08';
import { EXPLORER_TEXT } from '@/content/visuals/m09';
import { BUILDER_TEXT, CARD_TEXT } from '@/content/visuals/m17';
import { useL, useList, useSanskrit } from '@/app/hooks';
import { useProfile } from '@/store/profile';
import { fill, signed } from '../m08/shared';

export { fill, signed };
export const DOSHAS: Dosha[] = ['vata', 'pitta', 'kapha'];

/** "Sweet and sour", "Light, oily and sharp": a list that starts with a capital, like the single facts beside it. */
export function useFactList() {
  const { i18n } = useTranslation();
  const list = useList();
  return (xs: string[]) => {
    const s = list(xs.map((x) => x.toLocaleLowerCase(i18n.language)));
    return s.charAt(0).toLocaleUpperCase(i18n.language) + s.slice(1);
  };
}

export function usePotency() {
  const l = useL();
  return (h: Pick<Herb, 'virya' | 'strong'>) =>
    l(h.virya === 'heating' ? (h.strong ? EXPLORER_TEXT.stronglyHeating : EXPLORER_TEXT.heating) : h.strong ? EXPLORER_TEXT.stronglyCooling : EXPLORER_TEXT.cooling);
}

/** "Also labelled Emblica officinalis": the botanical names themselves marked as Latin. */
function LatinOld({ names }: { names: string[] }) {
  const l = useL();
  const [before, after = ''] = l(CARD_TEXT.latinOld).split('{{names}}');
  return <>{before}<i lang="la">{names.join(', ')}</i>{after}</>;
}

/** The herb's other names: Sanskrit (with its script), Hindi, and the botanical name in italics. */
export function HerbNames({ herb }: { herb: Herb }) {
  const { hi, sa } = useSanskrit();
  const n = herb.names;
  // In Hindi the card's title is already the Hindi name, so only the Sanskrit shows here, and only if it differs.
  const skt = n.sa ? sa(n.sa, n.hi.deva) : '';
  return (
    <p className="herb-names">
      {hi ? (
        skt && <><span lang="sa">{skt}</span><br /></>
      ) : (
        <>
      {n.sa && (
        <>
          <span className="iast" lang="sa-Latn">{n.sa.iast}</span> <span lang="sa-Deva">{n.sa.deva}</span>
          {' · '}
        </>
      )}
      <span lang="hi">{n.hi.deva}</span> <span lang="hi-Latn">{n.hi.latn}</span>
      <br />
        </>
      )}
      <i lang="la">{n.latin}</i> <span className="muted">(<span lang="la">{n.family}</span>)</span>
      {n.latinOld && n.latinOld.length > 0 && <span className="muted"> · <LatinOld names={n.latinOld} /></span>}
    </p>
  );
}

/** Tastes, potency, post-digestive effect and qualities. */
export function HerbFacts({ herb }: { herb: Herb }) {
  const l = useL();
  const facts = useFactList();
  const potency = usePotency();
  return (
    <dl className="food-facts herb-facts">
      <div><dt className="label">{l(CARD_TEXT.tastes)}</dt><dd>{facts(herb.tastes.map((x) => l(TASTE_BY_ID[x].name)))}</dd></div>
      <div><dt className="label">{l(CARD_TEXT.potency)}</dt><dd>{potency(herb)}</dd></div>
      <div><dt className="label">{l(CARD_TEXT.afterEffect)}</dt><dd>{l(EXPLORER_TEXT.vipaka[herb.vipaka])}</dd></div>
      <div><dt className="label">{l(CARD_TEXT.qualities)}</dt><dd>{facts(herb.qualities.map((g) => l(QUALITY_BY_ID[g].name)))}</dd></div>
    </dl>
  );
}

/** The effect on each dosha, as words with the number beside them; the learner's own dosha is marked "(yours)". */
export function EffectList({ effects, mine }: { effects: Record<Dosha, number>; mine?: Dosha | null }) {
  const { t } = useTranslation();
  const l = useL();
  return (
    <ul className="food-effects">
      {DOSHAS.map((d) => (
        <li key={d} className={`d-${d}${d === mine ? ' herb-mine' : ''}`}>
          <span className="food-effect-num" aria-hidden="true">{signed(effects[d])}</span>
          {fill(l(EXPLORER_TEXT.effectLine), {
            dosha: d === mine ? `${t(`dosha.${d}`)} (${l(BUILDER_TEXT.yours)})` : t(`dosha.${d}`),
            effect: l(EXPLORER_TEXT.effect[String(effects[d])]),
          })}
        </li>
      ))}
    </ul>
  );
}

/** The frame a licensed photo goes in, with what the photo should show. */
export function PhotoFrame({ herb }: { herb: Herb }) {
  const l = useL();
  return (
    <figure className="herb-photo">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M4 8h3l2-3h6l2 3h3v11H4Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      </svg>
      <figcaption>
        <span className="label">{l(CARD_TEXT.photo)}</span>
        {fill(l(CARD_TEXT.photoNote), { alt: l(herb.photo) })}
      </figcaption>
    </figure>
  );
}


/** The spices and herbs the learner keeps, in the course's order, and a toggle to add or remove one. */
export function usePharmacy() {
  const saved = useProfile((s) => s.pharmacy);
  const update = useProfile((s) => s.update);
  const mine = HERB_IDS.filter((id) => saved?.includes(id));
  const toggle = (id: HerbId) => update({ pharmacy: mine.includes(id) ? mine.filter((x) => x !== id) : [...mine, id] });
  return { mine, has: (id: HerbId) => mine.includes(id), toggle };
}
