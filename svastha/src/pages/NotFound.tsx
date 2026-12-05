/** Shown for any address that is not in the book. */
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useTitle } from '@/app/hooks';
import { Vine } from '@/ui/Icon';

export default function NotFound() {
  const { t } = useTranslation();
  useTitle(t('pages.notFoundTitle'));
  return (
    <div className="page page-narrow">
      <div className="card not-found">
        <h1>{t('pages.notFoundTitle')}</h1>
        <p>{t('pages.notFoundText')}</p>
        <Vine />
        <div className="btn-row">
          <Link className="btn btn-primary" to="/">{t('pages.home')}</Link>
          <Link className="btn btn-secondary" to="/learn">{t('learn.title')}</Link>
          <Link className="btn btn-quiet" to="/search">{t('nav.search')}</Link>
        </div>
      </div>
    </div>
  );
}
