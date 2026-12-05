/** About Svastha: how the course works, where its content comes from, privacy, accessibility and credits. */
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ABOUT } from '@/content/pages';
import { useTitle } from '@/app/hooks';
import { Blocks } from '@/lesson/Blocks';
import { Emblem } from '@/ui/Icon';
import { PageHead } from '@/ui/kit';

export default function About() {
  const { t } = useTranslation();
  useTitle(t('pages.about'));
  return (
    <div className="page page-narrow">
      <div className="about-emblem"><Emblem /></div>
      <PageHead title={t('pages.about')} lede={t('app.tagline')} />
      <div className="prose"><Blocks blocks={ABOUT} /></div>
      <p className="muted">
        <Link to="/sources">{t('pages.sources')}</Link> · <Link to="/disclaimer">{t('pages.disclaimer')}</Link> · {t('about.version', { version: __APP_VERSION__ })}
      </p>
    </div>
  );
}
