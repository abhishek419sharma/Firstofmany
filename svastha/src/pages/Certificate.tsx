/**
 * The learner's certificate on a page of its own (Lesson 19.4), to print landscape or save as a PDF from the print
 * dialogue. Before the certificate is made, the page says how to get one.
 */
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { CERT_TEXT, EXAM_TITLE } from '@/content/visuals/m19';
import { PREVIEW } from '@/app/target';
import { printPage } from '@/app/native';
import { useL, useTitle } from '@/app/hooks';
import { lessonUrl } from '@/app/urls';
import { CertificateArt } from '@/interactives/m19/CertificateArt';
import { useProgress } from '@/store/progress';
import { Icon } from '@/ui/Icon';

export default function CertificatePage() {
  const { t } = useTranslation();
  const l = useL();
  const cert = useProgress((s) => s.certificate);
  useTitle(l(CERT_TEXT.heading));
  return (
    <div className="page cert-page">
      <nav className="crumbs no-print">
        <Link to={lessonUrl('19.4', 'interactive-2')}><Icon name="left" className="icon-sm" /> {l(CERT_TEXT.back)}</Link>
      </nav>
      <h1 className="no-print">{l(CERT_TEXT.heading)}</h1>
      {cert ? (
        <>
          <div className="sheet-actions no-print">
            {PREVIEW ? (
              <p className="hint">{t('sheet.previewPrint')}</p>
            ) : (
              <>
                <button type="button" className="btn btn-primary" onClick={() => void printPage()}>
                  <Icon name="print" /> {l(CERT_TEXT.pdf)}
                </button>
                <p className="hint">{l(CERT_TEXT.printHint)}</p>
              </>
            )}
          </div>
          {/* While this page is open, it prints on a landscape A4 page (every other page prints portrait). */}
          <style>{'@media print { @page { size: A4 landscape; margin: 8mm; } }'}</style>
          <CertificateArt className="cert-svg cert-print" name={cert.name} issuedAt={cert.issuedAt} serial={cert.serial} />
        </>
      ) : (
        <p className="note-box">
          {l(CERT_TEXT.locked)} <Link to={lessonUrl('19.4', 'interactive')}>{l(EXAM_TITLE)}</Link>
        </p>
      )}
    </div>
  );
}
