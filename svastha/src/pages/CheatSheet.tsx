/** A module's one-page cheat sheet. "Print or save as PDF" uses the print stylesheet, which fits it on one page. */
import { lazy, Suspense } from 'react';
import { Link, useParams } from 'react-router';
import { PREVIEW } from '@/app/target';
import { printPage } from '@/app/native';
import { useTranslation } from 'react-i18next';
import { MODULE_BY_ID } from '@/content/course';
import { useL, useModuleContent, useTitle } from '@/app/hooks';
import { idsFromParams, moduleUrl } from '@/app/urls';
import { Icon } from '@/ui/Icon';
import { HindiNote, Loading } from '@/ui/kit';
import { Rich } from '@/ui/Rich';
import { withHindi } from '@/i18n/hindi';
import NotFound from './NotFound';

/**
 * Modules whose cheat sheet carries the learner's own result, loaded only with that sheet. A block too long to share
 * the page (`ownPage`) stays at the top on screen but prints on a page of its own after the sheet, so the sheet itself
 * still fits on one page. With `ownPage: 'when-long'` the block decides: it prints in place while short, and its
 * `print` copy takes a page of its own once it is long.
 */
const PERSONAL: Record<string, { C: ReturnType<typeof lazy>; ownPage?: boolean | 'when-long' }> = {
  m4: { C: lazy(() => withHindi('m4', import('@/interactives/m04/SheetPersonal'))) },
  m9: { C: lazy(() => withHindi('m9', import('@/interactives/m09/SheetPersonal'))), ownPage: true },
  m10: { C: lazy(() => withHindi('m10', import('@/interactives/m10/SheetPersonal'))) },
  m11: { C: lazy(() => withHindi('m11', import('@/interactives/m11/SheetPersonal'))) },
  m12: { C: lazy(() => withHindi('m12', import('@/interactives/m12/SheetPersonal'))) },
  m13: { C: lazy(() => withHindi('m13', import('@/interactives/m13/SheetPersonal'))) },
  m16: { C: lazy(() => withHindi('m16', import('@/interactives/m16/SheetPersonal'))) },
  m17: { C: lazy(() => withHindi('m17', import('@/interactives/m17/SheetPersonal'))), ownPage: 'when-long' },
  m18: { C: lazy(() => withHindi('m18', import('@/interactives/m18/SheetPersonal'))), ownPage: true },
  m19: { C: lazy(() => withHindi('m19', import('@/interactives/m19/SheetPersonal'))), ownPage: true },
};

export default function CheatSheet() {
  const { t } = useTranslation();
  const l = useL();
  const params = useParams();
  const ids = idsFromParams(params.module);
  const mod = ids ? MODULE_BY_ID[ids.moduleId] : undefined;
  const load = useModuleContent(mod?.id);
  const sheet = load.module?.cheatSheet;
  useTitle(mod ? `${sheet ? l(sheet.title) : t('module.cheatSheet')} · ${t('app.module', { n: mod.number })}` : undefined);
  const personal = mod ? PERSONAL[mod.id] : undefined;
  const Personal = personal?.C;
  if (!mod) return <NotFound />;
  if (load.status === 'loading') return <Loading />;
  if (load.status === 'error') throw new Error(`Could not load module ${mod.id}`);

  if (!sheet) {
    return (
      <div className="page page-narrow">
        <nav className="crumbs"><Link to={moduleUrl(mod.id)}><Icon name="left" className="icon-sm" /> {t('sheet.back')}</Link></nav>
        <h1>{t('module.cheatSheet')}: {l(mod.title)}</h1>
        <p className="lede">{t('app.inPreparation')}</p>
        <p>{l(mod.cheatSheet).replace(/^"([^"]+)":\s*/, '$1: ')}</p>
      </div>
    );
  }

  return (
    <div className="page page-narrow">
      <nav className="crumbs no-print"><Link to={moduleUrl(mod.id)}><Icon name="left" className="icon-sm" /> {t('sheet.back')}</Link></nav>
      <HindiNote module={mod.id} />
      <div className="sheet-actions no-print">
        {PREVIEW ? (
          <p className="hint">{t('sheet.previewPrint')}</p>
        ) : (
          <>
            <button type="button" className="btn btn-primary" onClick={() => void printPage()}>
              <Icon name="print" /> {t('sheet.print')}
            </button>
            <p className="hint">{t('sheet.printHint')}</p>
          </>
        )}
      </div>
      <article className="sheet">
        <p className="label">{t('app.module', { n: mod.number })} · {l(mod.title)}</p>
        <h1>{l(sheet.title)}</h1>
        {sheet.intro && <p className="sheet-intro"><Rich text={sheet.intro} /></p>}
        {Personal && (personal.ownPage === true ? (
          <div className="no-print"><Suspense fallback={null}><Personal /></Suspense></div>
        ) : (
          <Suspense fallback={null}><Personal /></Suspense>
        ))}
        <div className={sheet.columns === 3 ? 'sheet-grid sheet-grid-3' : 'sheet-grid'}>
          {sheet.sections.map((sec, i) => (
            <section key={i} className="sheet-sec" aria-labelledby={`sheet-${i}`}>
              <h2 id={`sheet-${i}`}><Rich text={sec.heading} /></h2>
              <ul>
                {sec.items.map((it, j) => <li key={j}><Rich text={it} /></li>)}
              </ul>
            </section>
          ))}
        </div>
        <p className="sheet-foot">{t('sheet.footer', { n: mod.number })}</p>
        {Personal && personal.ownPage && <div className="print-only"><Suspense fallback={null}><Personal print /></Suspense></div>}
      </article>
    </div>
  );
}
