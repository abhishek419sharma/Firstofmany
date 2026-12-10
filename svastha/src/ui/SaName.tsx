import { useSanskrit } from '@/app/hooks';

/**
 * A Sanskrit name beside its everyday name: the IAST and the Devanagari in English; in Hindi only the
 * Devanagari, and nothing when it would just repeat the Hindi name shown beside it (`beside`). `englishDeva={false}`
 * shows only the IAST in English.
 */
export function SaName({ iast, deva, beside, englishDeva = true }: { iast?: string; deva?: string; beside: string; englishDeva?: boolean }) {
  const { hi, sa } = useSanskrit();
  if (!iast) return null;
  if (!hi) {
    return (
      <>
        <span className="iast" lang="sa-Latn">{iast}</span>
        {deva && englishDeva && <> <span lang="sa-Deva">{deva}</span></>}
      </>
    );
  }
  const shown = sa({ iast, deva }, beside);
  return shown ? <span lang="sa">{shown}</span> : null;
}

/** Whether SaName would show anything, so a separator before it can be left out too. */
export function useHasSaName() {
  const { sa } = useSanskrit();
  return (x: { iast?: string; deva?: string }, beside: string) => !!sa(x, beside);
}

/** A separator and then SaName, or nothing at all when there is no Sanskrit to show (`sep` defaults to " · "). */
export function SaPart({ x, beside, sep = ' · ', englishDeva = true }: { x: { iast?: string; deva?: string }; beside: string; sep?: string; englishDeva?: boolean }) {
  const has = useHasSaName();
  return has(x, beside) ? <>{sep}<SaName iast={x.iast} deva={x.deva} beside={beside} englishDeva={englishDeva} /></> : null;
}
