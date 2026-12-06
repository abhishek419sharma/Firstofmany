/**
 * The personal block at the top of the Module 4 cheat sheet: your constitution, your state now, your three
 * priorities and your triangle chart, on the printed page. With no result yet, it says how to get one.
 */
import { Link } from 'react-router';
import { PROFILE_TEXT, SHEET_TEXT } from '@/content/visuals/m04';
import type { DoshaVector } from '@/content/schema';
import { typeName } from '@/engine/scoring';
import { useFocus, useL } from '@/app/hooks';
import { useProfile } from '@/store/profile';
import { DoshaBars } from '@/ui/kit';
import { fill, prioritiesFor } from './profile';
import { ResultTriangle, takenOn, useDoshaNames, VikritiNote } from './ResultView';

export default function SheetPersonal() {
  const l = useL();
  const names = useDoshaNames();
  const results = useProfile((s) => s.results);
  const focus = useFocus();
  const base = results.prakriti ?? results.quick;
  const now = results.vikriti;
  if (!base && !now) {
    return (
      <section className="sheet-personal sheet-personal-empty" aria-label={l(SHEET_TEXT.yours)}>
        <p>
          {l(SHEET_TEXT.none)}{' '}
          <Link className="no-print" to="/practice/assessment">{l(PROFILE_TEXT.takeFull)}</Link>
        </p>
      </section>
    );
  }
  const pr = prioritiesFor(focus);
  const shares = (p: DoshaVector) => `${names.vata} ${p.vata}% · ${names.pitta} ${p.pitta}% · ${names.kapha} ${p.kapha}%`;
  return (
    <section className="sheet-personal" aria-labelledby="sheet-yours">
      <div>
        <h2 id="sheet-yours">{l(SHEET_TEXT.yours)}</h2>
        {base && (
          <>
            <p>
              <strong>{l(base.set === 'quick' ? SHEET_TEXT.quick : SHEET_TEXT.nature)}:</strong> {typeName(base.type, base.order, names)}
              <span className="muted"> · {fill(l(PROFILE_TEXT.takenOn), { date: takenOn(base) })}</span>
            </p>
            <DoshaBars percent={base.percent} />
          </>
        )}
        {now && (
          <p>
            <strong>{l(SHEET_TEXT.now)}:</strong> {now.steady ? l(PROFILE_TEXT.steadyNow) : shares(now.percent)}
            <span className="muted"> · {fill(l(PROFILE_TEXT.takenOn), { date: takenOn(now) })}</span>
          </p>
        )}
        <VikritiNote results={results} />
        {pr && (
          <>
            <p><strong>{l(PROFILE_TEXT.priorities)}</strong></p>
            <ol>{pr.items.map((x, i) => <li key={i}>{l(x)}</li>)}</ol>
          </>
        )}
      </div>
      <ResultTriangle results={results} title={l(PROFILE_TEXT.chart)} />
    </section>
  );
}
