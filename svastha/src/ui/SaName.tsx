import { useSanskrit } from '@/app/hooks';

/**
 * A Sanskrit name beside its everyday name: the IAST and the Devanagari in English; in Hindi only the
 * Devanagari, and nothing when it would just repeat the Hindi name shown beside it (`beside`).
 */
export function SaName({ iast, deva, beside }: { iast?: string; deva?: string; beside: string }) {
  const { hi, sa } = useSanskrit();
  if (!iast) return null;
  if (!hi) {
    return (
      <>
        <span className="iast" lang="sa-Latn">{iast}</span>
        {deva && <> <span lang="sa-Deva">{deva}</span></>}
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
