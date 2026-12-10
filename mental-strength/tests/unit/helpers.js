// Shared test helpers: read content files from disk through a fetch-like function.
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

export const CONTENT_URL = new URL('../../content/en/', import.meta.url).href;

export async function fileFetch(url) {
  try {
    const text = await readFile(fileURLToPath(url), 'utf8');
    return { ok: true, status: 200, json: async () => JSON.parse(text) };
  } catch {
    return { ok: false, status: 404, json: async () => null };
  }
}

export async function loadJson(name) {
  return JSON.parse(await readFile(fileURLToPath(new URL(name, CONTENT_URL)), 'utf8'));
}

/** A stand-in phase file, so logic tests don't depend on the wording of real lessons. */
export function stubPhase(n) {
  return {
    phase: n,
    title: `Phase ${n}`,
    goal: `Goal ${n}`,
    intro: `Intro ${n}`,
    outro: `Outro ${n}`,
    days: Array.from({ length: 10 }, (_, i) => {
      const day = (n - 1) * 10 + i + 1;
      return {
        day,
        id: `day-${day}`,
        title: `Day ${day}`,
        pillars: ['control'],
        topics: ['one', 'two'],
        ...(day % 10 === 0 ? { kind: day === 30 || day === 60 ? 'retest' : 'review' } : {}),
        learn: { minutes: 3, keyIdea: 'Key idea', body: 'Body', strengthNote: 'Strength', frameworkIds: ['cbt'], sourceIds: ['beck-1976'] },
        reflect: ['First prompt?', 'Second prompt?'],
        act: { title: 'Act', why: 'Why', levels: { easy: 'Easy', medium: 'Medium', hard: 'Hard' } },
        checkinQuestion: 'Question?',
      };
    }),
  };
}

/** fileFetch, but lesson files are stand-ins. */
export async function stubFetch(url) {
  const m = String(url).match(/phases\/phase-(\d)\.json$/);
  if (m) return { ok: true, status: 200, json: async () => stubPhase(Number(m[1])) };
  return fileFetch(url);
}
