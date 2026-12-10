// The optional app lock, using the browser's built-in Web Crypto.
//
// A random 256-bit data key seals every record (AES-GCM, a fresh 96-bit IV each time). The data
// key itself is stored sealed with a key derived from the passphrase (PBKDF2, SHA-256), so
// changing the passphrase rewrites one record, and a wrong passphrase simply fails to open it.
// Nothing about the passphrase is stored, and a forgotten one can't be recovered.
import { STORES } from './db.js';

export const LOCK_ITERATIONS = 600000;
/** Meta records kept readable while locked: the lock itself, and display settings for the lock screen. */
export const PLAIN_META = new Set(['lock', 'display']);
export const AUTO_LOCK_CHOICES = [0, 1, 5, 15];
export const MIN_PASSPHRASE = 8;

const subtle = () => {
  const s = globalThis.crypto?.subtle;
  if (!s) throw new Error('Web Crypto is not available');
  return s;
};
const random = (n) => globalThis.crypto.getRandomValues(new Uint8Array(n));
const enc = new TextEncoder();
const dec = new TextDecoder();

function toB64(bytes) {
  const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let s = '';
  for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode(...u8.subarray(i, i + 0x8000));
  return btoa(s);
}

function fromB64(s) {
  const bin = atob(String(s));
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export function lockAvailable() {
  return !!globalThis.crypto?.subtle;
}

async function passKey(passphrase, salt, iterations) {
  const base = await subtle().importKey('raw', enc.encode(String(passphrase).normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
  return subtle().deriveKey({ name: 'PBKDF2', salt, iterations, hash: 'SHA-256' }, base, { name: 'AES-GCM', length: 256 }, false, [
    'encrypt',
    'decrypt',
  ]);
}

const useKey = (raw) => subtle().importKey('raw', raw, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);

async function wrap(raw, passphrase, iterations) {
  const salt = random(16);
  const iv = random(12);
  const kek = await passKey(passphrase, salt, iterations);
  const wrapped = await subtle().encrypt({ name: 'AES-GCM', iv }, kek, raw);
  return { salt: toB64(salt), iterations, iv: toB64(iv), wrapped: toB64(wrapped) };
}

/** The data key's raw bytes, or null if the passphrase is wrong. */
async function unwrap(record, passphrase) {
  try {
    const kek = await passKey(passphrase, fromB64(record.salt), record.iterations);
    return new Uint8Array(await subtle().decrypt({ name: 'AES-GCM', iv: fromB64(record.iv) }, kek, fromB64(record.wrapped)));
  } catch {
    return null;
  }
}

/**
 * Sets up a lock: a new data key, sealed with the passphrase.
 * @returns {Promise<{ record: object, key: CryptoKey }>} record goes in meta as 'lock'
 */
export async function createLock(passphrase, { iterations = LOCK_ITERATIONS, autoLockMinutes = 5, region = null, at } = {}) {
  const raw = random(32);
  const record = { key: 'lock', v: 1, ...(await wrap(raw, passphrase, iterations)), autoLockMinutes, region, createdAt: at };
  const key = await useKey(raw);
  raw.fill(0);
  return { record, key };
}

/** Opens the lock: the data key, or null if the passphrase is wrong. */
export async function openLock(record, passphrase) {
  const raw = await unwrap(record, passphrase);
  if (!raw) return null;
  const key = await useKey(raw);
  raw.fill(0);
  return key;
}

/** The lock record with a new passphrase (the data key stays the same), or null if the old one is wrong. */
export async function changeLock(record, oldPassphrase, newPassphrase) {
  const raw = await unwrap(record, oldPassphrase);
  if (!raw) return null;
  const next = { ...record, ...(await wrap(raw, newPassphrase, record.iterations)) };
  raw.fill(0);
  return next;
}

export function isSealed(record) {
  return !!(record && record.sealed && typeof record.sealed.data === 'string');
}

/** A record sealed: only its key stays readable, so the store can still find it. */
export async function sealRecord(key, store, record) {
  const path = STORES[store];
  const iv = random(12);
  const data = await subtle().encrypt({ name: 'AES-GCM', iv }, key, enc.encode(JSON.stringify(record)));
  return { [path]: record[path], sealed: { v: 1, iv: toB64(iv), data: toB64(data) } };
}

export async function unsealRecord(key, record) {
  if (!isSealed(record)) return record;
  const plain = await subtle().decrypt({ name: 'AES-GCM', iv: fromB64(record.sealed.iv) }, key, fromB64(record.sealed.data));
  return JSON.parse(dec.decode(plain));
}

const keepsPlain = (store, record) => store === 'meta' && PLAIN_META.has(record?.key);

/**
 * Storage that seals what it writes and unseals what it reads. Records written before the lock
 * was turned on are still read as they are (and sealed the next time they're saved).
 */
export function sealingAdapter(inner, key) {
  const pending = new Set();
  const track = (p) => {
    pending.add(p);
    p.finally(() => pending.delete(p)).catch(() => {});
    return p;
  };
  return {
    kind: inner.kind,
    sealing: true,
    inner,
    async get(store, k) {
      const r = await inner.get(store, k);
      return r == null ? r : unsealRecord(key, r);
    },
    async getAll(store) {
      return Promise.all((await inner.getAll(store)).map((r) => unsealRecord(key, r)));
    },
    put(store, value) {
      return track(
        (async () => {
          await inner.put(store, keepsPlain(store, value) ? value : await sealRecord(key, store, value));
          return value;
        })(),
      );
    },
    delete: (s, k) => track(inner.delete(s, k)),
    clear: (s) => track(inner.clear(s)),
    destroy: () => inner.destroy(),
    /** Waits for writes already started, before the key is let go. */
    flush: () => Promise.allSettled([...pending]),
  };
}

/**
 * Storage while locked: the lock and display records can be read, nothing else can be read or
 * written (so a late save can never land unsealed). Deleting everything still works.
 */
export function lockedAdapter(inner) {
  const refuse = () => Promise.reject(new Error('locked'));
  return {
    kind: inner.kind,
    locked: true,
    inner,
    async get(store, k) {
      if (store === 'meta' && PLAIN_META.has(k)) return inner.get(store, k);
      return refuse();
    },
    getAll: refuse,
    put: (store, value) => (keepsPlain(store, value) ? inner.put(store, value) : refuse()),
    delete: refuse,
    clear: refuse,
    destroy: () => inner.destroy(),
  };
}
