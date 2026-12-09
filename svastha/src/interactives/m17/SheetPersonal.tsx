/**
 * The personal block of the Module 17 cheat sheet: the spices and herbs the learner keeps, each with its main caution,
 * and the kitchen spices that calm their dosha. Without a saved pharmacy or a dosha, what to do to see them. A short
 * pharmacy prints in place; a longer one prints on a page of its own after the sheet (the `print` copy), with its own
 * footer, so the sheet itself still fits on one page.
 */
import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { HERB_BY_ID, mainCaution, SPICE_IDS } from '@/content/herbs';
import { SHEET_TEXT } from '@/content/visuals/m17';
import { useFocus, useL } from '@/app/hooks';
import { doshaClass } from '@/ui/kit';
import { fill, usePharmacy } from './shared';

/** Kept items that still share the sheet's page: with the longest caution, one still fits; two may not. */
const SHARES_PAGE = 1;

export default function SheetPersonal({ print = false }: { print?: boolean }) {
  const { t } = useTranslation();
  const l = useL();
  const headingId = useId();
  const { order, focus } = useFocus();
  const mine = order[0] ?? focus ?? null;
  const { mine: kept } = usePharmacy();
  const calming = mine ? SPICE_IDS.filter((id) => HERB_BY_ID[id].effects[mine] < 0) : [];
  const ownPage = kept.length > SHARES_PAGE;
  if (print && !ownPage) return null;

  return (
    <section className={`sheet-personal sheet-practice${print ? ' sheet-own-page' : ownPage ? ' no-print' : ''}`} aria-labelledby={headingId}>
      <div>
        <h2 id={headingId}>{l(SHEET_TEXT.heading)}</h2>
        <p className="label">{l(SHEET_TEXT.saved)}</p>
        {kept.length ? (
          <ul className="sheet-pharmacy">
            {kept.map((id) => (
              <li key={id}>
                <strong>{l(HERB_BY_ID[id].names.en)}</strong>: {l(mainCaution(HERB_BY_ID[id]))}
              </li>
            ))}
          </ul>
        ) : (
          <p>{l(SHEET_TEXT.none)}</p>
        )}
      </div>
      <div className={doshaClass(mine)}>
        {mine ? (
          <>
            <p className="label">{fill(l(SHEET_TEXT.calming), { dosha: t(`dosha.${mine}`) })}</p>
            <ul>{calming.map((id) => <li key={id}>{l(HERB_BY_ID[id].names.en)}</li>)}</ul>
          </>
        ) : (
          <p>{l(SHEET_TEXT.everyone)}</p>
        )}
      </div>
      {print && <p className="sheet-foot">{l(SHEET_TEXT.foot)}</p>}
    </section>
  );
}
