/** A module's one-page cheat sheet. "Print or save as PDF" uses the print stylesheet, which fits it on one page. */
import { Link, useParams } from 'react-router';
import { PREVIEW } from '@/app/target';
import { useTranslation } from 'react-i18next';
import { MODULE_BY_ID } from '@/content/course';
import { useL, useModuleContent, useTitle } from '@/app/hooks';
import { idsFromParams, moduleUrl } from '@/app/urls';
import { Icon } from '@/ui/Icon';
import { Loading } from '@/ui/kit';
import { Rich } from '@/ui/Rich';
import NotFound from './NotFound';

export default function CheatSheet() {
  const { t } = useTranslation();
  const l = useL();
  const params = useParams();
  const ids = idsFromParams(params.module);
  const mod = ids ? MODULE_BY_ID[ids.moduleId] : undefined;
  const load = useModuleContent(mod?.id);
  const sheet = load.module?.cheatSheet;
  useTitle(mod ? `${sheet ? l(sheet.title) : t('module.cheatSheet')} · ${t('app.module', { n: mod.number })}` : undefined);
  if (!mod) return <NotFound />;
  if (load.status === 'loading') return <Loading />;
  if (load.status === 'error') throw new Error(`Could not load module ${mod.id}`);

  if (!sheet) {
    return (
      <div className="page page-narrow">
        <nav className="crumbs"><Link to={moduleUrl(mod.id)}><Icon name="left" className="icon-sm" /> {t('sheet.back')}</Link></nav>
        <h1>{t('module.cheatSheet')}: {mod.title}</h1>
        <p className="lede">{t('app.inPreparation')}</p>
        <p>{mod.cheatSheet.replace(/^"([^"]+)":\s*/, '$1: ')}</p>
      </div>
    );
  }

  return (
    <div className="page page-narrow">
      <nav className="crumbs no-print"><Link to={moduleUrl(mod.id)}><Icon name="left" className="icon-sm" /> {t('sheet.back')}</Link></nav>
      <div className="sheet-actions no-print">
        {PREVIEW ? (
          <p className="hint">{t('sheet.previewPrint')}</p>
        ) : (
          <>
            <button type="button" className="btn btn-primary" onClick={() => window.print()}>
              <Icon name="print" /> {t('sheet.print')}
            </button>
            <p className="hint">{t('sheet.printHint')}</p>
          </>
        )}
      </div>
      <article className="sheet">
        <p className="label">{t('app.module', { n: mod.number })} · {mod.title}</p>
        <h1>{l(sheet.title)}</h1>
        {sheet.intro && <p className="sheet-intro"><Rich text={sheet.intro} /></p>}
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
      </article>
    </div>
  );
}
