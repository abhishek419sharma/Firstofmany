/**
 * 4.4 My Dosha Profile: the learner's constitution and current state, three balancing priorities, and how the
 * rest of the course adapts. "Print my profile" opens the Module 4 cheat sheet, which carries the same result on
 * one printable page.
 */
import { Link } from 'react-router';
import { ASSESSMENT_TEXT, PROFILE_TEXT } from '@/content/visuals/m04';
import { typeName } from '@/engine/scoring';
import { useFocus, useL } from '@/app/hooks';
import { cheatSheetUrl } from '@/app/urls';
import { useProfile } from '@/store/profile';
import { Icon } from '@/ui/Icon';
import { fill, prioritiesFor } from './profile';
import { ResultSummary, ResultTriangle, useDoshaNames, VikritiNote } from './ResultView';

export default function DoshaProfile() {
  const l = useL();
  const names = useDoshaNames();
  const results = useProfile((s) => s.results);
  const focus = useFocus();
  const base = results.prakriti ?? results.quick;
  if (!base && !results.vikriti) {
    return (
      <div className="profile">
        <p>{l(PROFILE_TEXT.none)}</p>
        <Link className="btn btn-primary" to="/practice/assessment">{l(PROFILE_TEXT.takeFull)}</Link>
      </div>
    );
  }
  const pr = prioritiesFor(focus);
  const typeLabel = focus.type ? typeName(focus.type, focus.order, names) : '';
  const adapt: string[] = [];
  if (focus.type) adapt.push(fill(l(PROFILE_TEXT.adaptItems.forYou), { type: typeLabel }));
  if (focus.basis === 'vikriti' && focus.focus) adapt.push(fill(l(PROFILE_TEXT.adaptItems.focus), { dosha: names[focus.focus] }));
  else if (focus.type && focus.type.length === 2) adapt.push(l(PROFILE_TEXT.adaptItems.dual));
  else if (focus.type === 'VPK') adapt.push(l(PROFILE_TEXT.adaptItems.tri));
  adapt.push(l(PROFILE_TEXT.adaptItems.sheets), l(PROFILE_TEXT.adaptItems.nothingHidden));

  return (
    <div className="profile">
      <div className="profile-grid">
        <section aria-labelledby="pf-nature">
          <h3 id="pf-nature" className="label">{l(PROFILE_TEXT.nature)}</h3>
          {base ? <ResultSummary result={base} heading={base.set === 'quick' ? l(PROFILE_TEXT.provisional) : l(ASSESSMENT_TEXT.prakriti)} /> : <p className="muted">{l(PROFILE_TEXT.none)}</p>}
          <h3 className="label" style={{ marginTop: 16 }}>{l(PROFILE_TEXT.state)}</h3>
          {results.vikriti ? <ResultSummary result={results.vikriti} heading={l(ASSESSMENT_TEXT.vikriti)} /> : <p className="muted">{l(PROFILE_TEXT.noVikriti)}</p>}
          <VikritiNote results={results} />
        </section>
        <section aria-label={l(PROFILE_TEXT.chart)}>
          <ResultTriangle results={results} title={l(PROFILE_TEXT.chart)} />
        </section>
      </div>
      {pr && (
        <section className="ix-panel" aria-labelledby="pf-priorities">
          <h3 id="pf-priorities" className="ix-panel-title">{l(PROFILE_TEXT.priorities)}</h3>
          <ol className="priority-list">{pr.items.map((x, i) => <li key={i}>{l(x)}</li>)}</ol>
          <p className="hint">{fill(l(PROFILE_TEXT.why[pr.basis]), { dosha: pr.dosha ? names[pr.dosha] : '' })}</p>
        </section>
      )}
      <section className="ix-panel" aria-labelledby="pf-adapts">
        <h3 id="pf-adapts" className="ix-panel-title">{l(PROFILE_TEXT.adapts)}</h3>
        <ul>{adapt.map((x, i) => <li key={i}>{x}</li>)}</ul>
      </section>
      <p className="hint">{l(PROFILE_TEXT.limits)}</p>
      <div className="btn-row">
        <Link className="btn btn-secondary" to={cheatSheetUrl('m4')}><Icon name="print" /> {l(PROFILE_TEXT.print)}</Link>
        {!results.prakriti && <Link className="btn btn-quiet" to="/practice/assessment">{l(PROFILE_TEXT.takeFull)}</Link>}
      </div>
    </div>
  );
}
