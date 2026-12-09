/** Practice: tools to use any time, outside the lessons. Tools in preparation say which module brings them. */
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { PRACTICE_TOOLS } from '@/content/practice';
import { useL, useTitle } from '@/app/hooks';
import { lessonUrl, moduleUrl } from '@/app/urls';
import { Icon, type IconName } from '@/ui/Icon';
import { PageHead } from '@/ui/kit';

export const TOOL_ICON: Record<string, IconName> = {
  'dosha-clock': 'clock', 'quick-dosha-quiz': 'mirror', 'dosha-simulator': 'tune', 'agni-simulator': 'fire', 'food-explorer': 'leaf',
  'my-plate': 'earth', 'combination-checker': 'scale', 'season-wheel': 'sun', 'breath-pacer': 'air', 'meditation-timer': 'seated', 'pose-player': 'person',
};

export default function Practice() {
  const { t } = useTranslation();
  const l = useL();
  useTitle(t('practice.title'));
  const ready = PRACTICE_TOOLS.filter((x) => x.built);
  const later = PRACTICE_TOOLS.filter((x) => !x.built);
  return (
    <div className="page page-narrow">
      <PageHead title={t('practice.title')} lede={t('practice.lede')} />
      <ul className="tool-list">
        {ready.map((x) => (
          <li key={x.id} className="card tool">
            <Icon name={TOOL_ICON[x.id] ?? 'tune'} className="icon-lg" style={{ ['--wash' as string]: 'var(--turmeric-tint)' }} />
            <div>
              <h2><Link to={`/practice/${x.id}`} className="stretched">{l(x.title)}</Link></h2>
              <p>{l(x.text)}</p>
              {x.lesson && <p className="hint"><Link to={lessonUrl(x.lesson)} className="above-stretch">{t('practice.from', { id: x.lesson })}</Link></p>}
            </div>
            <Icon name="right" className="icon-md" />
          </li>
        ))}
      </ul>
      {later.length > 0 && (
        <>
          <h2 className="tools-later-title">{t('practice.laterTitle')}</h2>
          <ul className="tool-list later">
            {later.map((x) => (
              <li key={x.id} className="card-flat tool">
                <Icon name={TOOL_ICON[x.id] ?? 'tune'} className="icon-lg" />
                <div>
                  <h3>{l(x.title)}</h3>
                  <p>{l(x.text)}</p>
                  <p className="hint"><Link to={moduleUrl(`m${x.module}`)}>{t('practice.later', { n: x.module })}</Link></p>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
