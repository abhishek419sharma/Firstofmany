/** 1.1 Ayurveda in your kitchen: tap each object to find the idea behind it and where the course teaches it. */
import { useState } from 'react';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { KITCHEN, type KitchenItem, type LearnMore } from '@/content/visuals/m01';
import { useL } from '@/app/hooks';
import { lessonUrl, moduleUrl } from '@/app/urls';
import { KitchenDrawing } from '@/art/kitchen';
import { Tags } from '@/ui/kit';
import { Icon } from '@/ui/Icon';

export function LearnMoreLink({ learn }: { learn: LearnMore }) {
  const l = useL();
  return <Link to={learn.lesson ? lessonUrl(learn.lesson) : moduleUrl(learn.module)}>{l(learn.text)}</Link>;
}

export default function KitchenAyurveda() {
  const { t } = useTranslation();
  const l = useL();
  const [open, setOpen] = useState<KitchenItem['id'] | null>(null);
  const [found, setFound] = useState<Set<string>>(() => new Set());
  const item = KITCHEN.find((k) => k.id === open);

  const choose = (id: KitchenItem['id']) => {
    setOpen(id);
    if (!found.has(id)) setFound(new Set(found).add(id));
  };

  return (
    <div className="kitchen">
      <ul className="kitchen-shelf" aria-label={t('ix.kitchen.objects')}>
        {KITCHEN.map((k) => (
          <li key={k.id}>
            <button type="button" className="kitchen-item" aria-pressed={open === k.id} aria-controls="kitchen-detail" onClick={() => choose(k.id)}>
              <KitchenDrawing id={k.id} />
              <span>{l(k.name)}</span>
              {found.has(k.id) && <Icon name="check" className="icon-sm kitchen-tick" label={t('ix.kitchen.seen')} />}
            </button>
          </li>
        ))}
      </ul>
      <p className="muted kitchen-count" aria-hidden="true">{t('ix.kitchen.found', { n: found.size, total: KITCHEN.length })}</p>
      <div id="kitchen-detail" className="ix-panel" aria-live="polite">
        {item ? (
          <>
            <h2 className="ix-panel-title">
              {l(item.name)} <i className="muted" lang="hi-Latn">({item.local})</i>
            </h2>
            <p>{l(item.what)}</p>
            <h3 className="label">{t('ix.kitchen.idea')}</h3>
            <p>{l(item.idea)}</p>
            <h3 className="label">{t('ix.kitchen.learnMore')}</h3>
            <p><LearnMoreLink learn={item.learn} /></p>
            <Tags tags={item.tags} />
          </>
        ) : (
          <p className="muted">{t('ix.kitchen.start')}</p>
        )}
        {found.size === KITCHEN.length && <p className="ix-done"><Icon name="check" className="icon-md" /> {t('ix.kitchen.allFound')}</p>}
      </div>
    </div>
  );
}
