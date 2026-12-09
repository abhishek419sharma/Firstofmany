import type { SafetyNote } from '@/content/schema';
import { SAFETY_BY_ID } from '@/content/safety';
import { useL } from '@/app/hooks';
import { Icon } from './Icon';
import { Rich } from './Rich';
import { Safety } from './kit';
import { withStop } from '@/i18n/hindi';

/* Kept out of ui/kit so the text of every safety note loads with the pages that show one, not at start-up. */

export function SafetyNoteView({ id }: { id: string }) {
  const note: SafetyNote | undefined = SAFETY_BY_ID[id];
  if (!note) return null;
  return <Safety title={note.title} text={note.text} />;
}

/** A compact safety note for the top of every folio of a lesson: no heading, so it never breaks the outline. */
export function SafetyBanner({ id }: { id: string }) {
  const l = useL();
  const note: SafetyNote | undefined = SAFETY_BY_ID[id];
  if (!note) return null;
  return (
    <aside className="safety safety-banner" role="note">
      <Icon name="alert" />
      <p>
        <strong>{withStop(l(note.title))}</strong> <Rich text={note.text} />
      </p>
    </aside>
  );
}
