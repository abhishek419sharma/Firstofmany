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
