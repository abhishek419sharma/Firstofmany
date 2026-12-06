/**
 * 5.4 Agni toolkit: pick the fire that sounds like yours (chosen for you from your constitution, or from a dosha
 * running high) and get a practical kit: what to take before meals, which spices to cook with, what to drink, when
 * to eat, what to go easy on, and habits you can add to your tracker in one tap.
 */
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { Dosha } from '@/content/schema';
import { TOOLKIT, TOOLKIT_TEXT, type KitId } from '@/content/visuals/m05';
import { typeName } from '@/engine/scoring';
import { useFocus, useL } from '@/app/hooks';
import { toast } from '@/app/notify';
import { useHabits } from '@/store/habits';
import { Icon } from '@/ui/Icon';
import { Segmented } from '@/ui/kit';
import { useDoshaNames } from '../m04/ResultView';

const KITS: KitId[] = ['irregular', 'sharp', 'slow', 'balanced'];
const BY_DOSHA: Record<Dosha, KitId> = { vata: 'irregular', pitta: 'sharp', kapha: 'slow' };
const fill = (s: string, vars: Record<string, string>) => s.replace(/\{\{(\w+)\}\}/g, (_, k: string) => vars[k] ?? '');

export default function AgniToolkit() {
  const { t } = useTranslation();
  const l = useL();
  const names = useDoshaNames();
  const focus = useFocus();
  const habits = useHabits((s) => s.list);
  const add = useHabits((s) => s.add);

  // Charaka links a balanced constitution with a balanced fire, and each dosha with its own disturbance of it.
  const suggested: KitId | null =
    focus.basis === 'vikriti' && focus.focus ? BY_DOSHA[focus.focus] : focus.type === 'VPK' ? 'balanced' : focus.type ? BY_DOSHA[focus.order[0]!] : null;
  const [kitId, setKitId] = useState<KitId>(suggested ?? 'balanced');
  const kit = TOOLKIT[kitId];
  const reason =
    focus.basis === 'vikriti' && focus.focus
      ? fill(l(TOOLKIT_TEXT.fromState), { dosha: t(`dosha.${focus.focus}`) })
      : focus.type
        ? fill(l(TOOLKIT_TEXT.fromType), { type: typeName(focus.type, focus.order, names) })
        : l(TOOLKIT_TEXT.noType);

  return (
    <div className="toolkit">
      <Segmented label={l(TOOLKIT_TEXT.pick)} value={kitId} options={KITS.map((k) => ({ value: k, label: l(TOOLKIT[k].short) }))} onChange={setKitId} />
      <p className="hint">{reason}</p>
      <section className="toolkit-kit" aria-live="polite" aria-labelledby="toolkit-name">
        <h3 id="toolkit-name" className="toolkit-name">{l(kit.name)}</h3>
        <p className="toolkit-who">{l(kit.who)}</p>
        <dl className="toolkit-facts">
          <dt>{l(TOOLKIT_TEXT.appetiser)}</dt>
          <dd>{l(kit.appetiser)}</dd>
          <dt>{l(TOOLKIT_TEXT.spices)}</dt>
          <dd>{l(kit.spices)}</dd>
          <dt>{l(TOOLKIT_TEXT.drink)}</dt>
          <dd>{l(kit.drink)}</dd>
          <dt>{l(TOOLKIT_TEXT.timing)}</dt>
          <dd><ul>{kit.timing.map((x, i) => <li key={i}>{l(x)}</li>)}</ul></dd>
          <dt>{l(TOOLKIT_TEXT.easy)}</dt>
          <dd><ul>{kit.easy.map((x, i) => <li key={i}>{l(x)}</li>)}</ul></dd>
        </dl>
        <h4 className="label">{l(TOOLKIT_TEXT.habits)}</h4>
        <ul className="toolkit-habits">
          {kit.habits.map((h) => {
            const added = habits.some((x) => x.id === h.id && !x.archived);
            return (
              <li key={h.id}>
                <span>{l(h.label)}</span>
                {added ? (
                  <span className="added"><Icon name="check" className="icon-sm" /> {l(TOOLKIT_TEXT.added)}</span>
                ) : (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    aria-label={`${l(TOOLKIT_TEXT.add)}: ${l(h.label)}`}
                    onClick={() => {
                      add({ id: h.id, label: h.label, fromLesson: '5.4' });
                      toast({ text: `${t('lesson.habitAdded')}: ${l(h.label)}`, icon: 'sprout' });
                    }}
                  >
                    <Icon name="plus" className="icon-sm" /> {l(TOOLKIT_TEXT.add)}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </section>
      <p className="hint sim-model">{l(TOOLKIT_TEXT.note)}</p>
    </div>
  );
}
