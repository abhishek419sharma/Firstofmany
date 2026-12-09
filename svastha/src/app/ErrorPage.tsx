import { Link, isRouteErrorResponse, useRouteError } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useTitle } from './hooks';

/** Shown when a page fails. The app shell and the learner's data stay intact. */
export function PageError() {
  const { t } = useTranslation();
  const error = useRouteError();
  const notFound = isRouteErrorResponse(error) && error.status === 404;
  useTitle(notFound ? t('pages.notFoundTitle') : t('pages.errorTitle'));
  return (
    <div className="page page-narrow">
      <div className="card" style={{ marginTop: 24 }}>
        <h1>{notFound ? t('pages.notFoundTitle') : t('pages.errorTitle')}</h1>
        <p>{notFound ? t('pages.notFoundText') : t('pages.errorText')}</p>
        <div className="btn-row">
          {!notFound && (
            <button type="button" className="btn btn-primary" onClick={() => window.location.reload()}>
              {t('pages.reload')}
            </button>
          )}
          <Link className={notFound ? 'btn btn-primary' : 'btn btn-secondary'} to="/">{t('pages.home')}</Link>
        </div>
      </div>
    </div>
  );
}

/** Last resort, if the shell itself fails: plain markup, no icons, stores or translation files. */
export function RootError() {
  const hi = document.documentElement.lang === 'hi';
  return (
    <div style={{ maxWidth: '40rem', margin: '3rem auto', padding: '0 1rem', fontFamily: 'Georgia, serif', lineHeight: 1.6 }}>
      {hi ? (
        <>
          <h1>कुछ गड़बड़ हो गई</h1>
          <p>क्षमा करें: स्वस्थ शुरू होते समय एक समस्या आ गई। आपकी प्रगति इसी ब्राउज़र में सुरक्षित है। कृपया पेज फिर से लोड करें।</p>
          <button type="button" onClick={() => window.location.reload()}>फिर से लोड करें</button>
        </>
      ) : (
        <>
          <h1>Something went wrong</h1>
          <p>Sorry: Svastha hit a problem while starting. Your progress is saved in this browser. Please reload the page.</p>
          <button type="button" onClick={() => window.location.reload()}>Reload</button>
        </>
      )}
    </div>
  );
}
