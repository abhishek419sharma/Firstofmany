/**
 * The constitution card on the My Ayurveda page once the full assessment has been taken: both results, what the
 * Vikriti means next to the Prakriti, and the triangle chart, with links to the profile and the assessment.
 */
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { ASSESSMENT_TEXT, PROFILE_TEXT } from '@/content/visuals/m04';
import { useL } from '@/app/hooks';
import { useProfile } from '@/store/profile';
import { ResultSummary, ResultTriangle, VikritiNote } from './ResultView';

export default function MyResults() {
  const { t } = useTranslation();
  const l = useL();
  const results = useProfile((s) => s.results);
  const base = results.prakriti ?? results.quick;
  return (
    <div className="profile">
      <div className="profile-grid">
        <div>
          {base && <ResultSummary result={base} heading={base.set === 'quick' ? l(PROFILE_TEXT.provisional) : l(ASSESSMENT_TEXT.prakriti)} />}
          <div style={{ marginTop: 12 }}>
            {results.vikriti ? <ResultSummary result={results.vikriti} heading={l(ASSESSMENT_TEXT.vikriti)} /> : <p className="muted">{l(PROFILE_TEXT.noVikriti)}</p>}
          </div>
          <VikritiNote results={results} />
        </div>
        <ResultTriangle results={results} title={l(PROFILE_TEXT.chart)} />
      </div>
      <div className="btn-row">
        <Link className="btn btn-primary" to="/practice/dosha-profile">{t('me.openProfile')}</Link>
        <Link className="btn btn-secondary" to="/practice/assessment">{t('me.retakeFull')}</Link>
      </div>
    </div>
  );
}
