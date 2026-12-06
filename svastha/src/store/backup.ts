/**
 * Export and import of everything the learner has stored (docs/03-data-schemas.md § 11).
 * Import validates the file, shows a summary, replaces data only after confirmation and keeps one-step undo.
 */
import { pickCards, useCards } from './cards';
import { useDraft } from './draft';
import { pickHabits, useHabits } from './habits';
import { pickProfile, useProfile } from './profile';
import { pickProgress, useProgress } from './progress';
import { pickSettings, useSettings } from './settings';
import type { BackupFile } from './backup-schema';

export const SCHEMA_VERSION = 1;

export function snapshot(): BackupFile {
  return {
    app: 'svastha',
    schemaVersion: SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    data: {
      profile: pickProfile(useProfile.getState()),
      settings: pickSettings(useSettings.getState()),
      progress: pickProgress(useProgress.getState()),
      cards: pickCards(useCards.getState()),
      habits: pickHabits(useHabits.getState()),
    },
  } as BackupFile;
}

export function downloadBackup(today: string) {
  const blob = new Blob([JSON.stringify(snapshot(), null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `svastha-backup-${today}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export type ImportCheck =
  | { ok: true; file: BackupFile; summary: { lessons: number; mastered: number; type?: string; habits: number; cards: number; badges: number } }
  | { ok: false; error: string };

export async function checkBackup(text: string): Promise<ImportCheck> {
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch {
    return { ok: false, error: 'not-json' };
  }
  const { BackupSchema } = await import('./backup-schema');
  const parsed = BackupSchema.safeParse(json);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return { ok: false, error: issue ? `${issue.path.join('.')}: ${issue.message}` : 'invalid' };
  }
  if (parsed.data.schemaVersion > SCHEMA_VERSION) return { ok: false, error: 'newer-version' };
  const d = parsed.data.data;
  const lessons = Object.values(d.progress?.lessons ?? {});
  return {
    ok: true,
    file: parsed.data,
    summary: {
      lessons: lessons.filter((l) => l.status === 'completed').length,
      mastered: lessons.filter((l) => l.mastered).length,
      type: d.profile?.results.prakriti?.type ?? d.profile?.results.quick?.type,
      habits: d.habits?.list.filter((h) => !h.archived).length ?? 0,
      cards: Object.keys(d.cards?.states ?? {}).length,
      badges: Object.keys(d.progress?.badges ?? {}).length,
    },
  };
}

let undo: BackupFile | null = null;
export const canUndo = () => undo !== null;

function apply(file: BackupFile) {
  const d = file.data;
  if (d.profile) useProfile.getState().replace(d.profile as never);
  if (d.settings) useSettings.getState().replace(d.settings);
  if (d.progress) useProgress.getState().replace(d.progress as never);
  if (d.cards) useCards.getState().replace(d.cards);
  if (d.habits) useHabits.getState().replace(d.habits as never);
}

export function applyBackup(file: BackupFile) {
  undo = snapshot();
  apply(file);
}

export function undoImport(): boolean {
  if (!undo) return false;
  const prev = undo;
  undo = null;
  apply(prev);
  return true;
}

export function resetAll() {
  undo = snapshot();
  useProfile.getState().reset();
  useProgress.getState().reset();
  useCards.getState().reset();
  useHabits.getState().reset();
  useSettings.getState().reset();
  useDraft.getState().reset();
}
