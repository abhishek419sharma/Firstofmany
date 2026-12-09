/** The disclaimer: educational, not medical advice, with every safety note shown in full. */
import { useTranslation } from 'react-i18next';
import { DISCLAIMER_INTRO, DISCLAIMER_MORE } from '@/content/pages';
import { useTitle } from '@/app/hooks';
import { Blocks } from '@/lesson/Blocks';
import { PageHead } from '@/ui/kit';
import { SafetyNoteView } from '@/ui/SafetyNote';
import { CiteScope, collectCites, RefList } from '@/ui/Rich';
import { SAFETY_BY_ID } from '@/content/safety';

const NOTES = ['urgent-signs', 'see-a-doctor', 'herbal-products'];

export default function Disclaimer() {
  const { t } = useTranslation();
  useTitle(t('pages.disclaimer'));
  const cites = collectCites(NOTES.map((id) => SAFETY_BY_ID[id]?.text.en ?? ''));
  return (
    <div className="page page-narrow">
      <PageHead title={t('pages.disclaimer')} />
      <CiteScope ids={cites}>
        <div className="prose">
          <Blocks blocks={DISCLAIMER_INTRO} />
          {NOTES.map((id) => <SafetyNoteView key={id} id={id} />)}
          <Blocks blocks={DISCLAIMER_MORE} />
        </div>
        <RefList ids={cites} />
      </CiteScope>
    </div>
  );
}
