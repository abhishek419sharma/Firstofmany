// On-device storage. IndexedDB by default, an in-memory store when IndexedDB isn't available
// (some private-browsing modes), or an adapter the host app supplies.
//
// Adapter API (all async):
//   get(store, key) · getAll(store) · put(store, value) · delete(store, key) · clear(store) · destroy()
// `kind` is 'indexeddb', 'memory' or 'custom'.

export const DB_NAME = 'mental-strength';
export const DB_VERSION = 1;

/** Store name → key path. */
export const STORES = {
  profile: 'id',
  assessments: 'id',
  dayProgress: 'dayId',
  checkIns: 'id',
  journal: 'id',
  thoughtRecords: 'id',
  decodes: 'id',
  asks: 'id',
  plans: 'id',
  streak: 'date',
  sos: 'id',
  safety: 'id',
  meta: 'key',
};

function keyOf(store, value) {
  const path = STORES[store];
  if (!path) throw new Error(`Unknown store: ${store}`);
  const key = value?.[path];
  if (key === undefined || key === null || key === '') throw new Error(`Missing ${path} for ${store}`);
  return key;
}

const clone = (v) => (v === undefined ? undefined : structuredClone(v));

export function memoryAdapter() {
  const data = new Map(Object.keys(STORES).map((s) => [s, new Map()]));
  const storeMap = (store) => {
    const m = data.get(store);
    if (!m) throw new Error(`Unknown store: ${store}`);
    return m;
  };
  return {
    kind: 'memory',
    async get(store, key) {
      return clone(storeMap(store).get(key));
    },
    async getAll(store) {
      return [...storeMap(store).values()].map(clone);
    },
    async put(store, value) {
      storeMap(store).set(keyOf(store, value), clone(value));
      return value;
    },
    async delete(store, key) {
      storeMap(store).delete(key);
    },
    async clear(store) {
      storeMap(store).clear();
    },
    async destroy() {
      for (const m of data.values()) m.clear();
    },
  };
}

function req(r) {
  return new Promise((resolve, reject) => {
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

function txDone(tx) {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
    tx.onabort = () => reject(tx.error || new Error('Transaction aborted'));
  });
}

function openRaw(idb, name, timeoutMs) {
  return new Promise((resolve, reject) => {
    let settled = false;
    const timer = setTimeout(() => {
      if (!settled) {
        settled = true;
        reject(new Error('IndexedDB open timed out'));
      }
    }, timeoutMs);
    let r;
    try {
      r = idb.open(name, DB_VERSION);
    } catch (e) {
      clearTimeout(timer);
      reject(e);
      return;
    }
    r.onupgradeneeded = () => {
      const db = r.result;
      for (const [store, keyPath] of Object.entries(STORES)) {
        if (!db.objectStoreNames.contains(store)) db.createObjectStore(store, { keyPath });
      }
    };
    r.onsuccess = () => {
      clearTimeout(timer);
      if (settled) {
        r.result.close();
        return;
      }
      settled = true;
      const db = r.result;
      // Let another tab delete or upgrade the database.
      db.onversionchange = () => db.close();
      resolve(db);
    };
    r.onerror = () => {
      clearTimeout(timer);
      if (!settled) {
        settled = true;
        reject(r.error);
      }
    };
    r.onblocked = () => {
      /* wait: the other tab closes its connection on versionchange */
    };
  });
}

export async function idbAdapter({ idb = globalThis.indexedDB, name = DB_NAME, timeoutMs = 5000 } = {}) {
  if (!idb) throw new Error('IndexedDB is not available');
  let db = await openRaw(idb, name, timeoutMs);
  const ensure = async () => {
    if (!db) db = await openRaw(idb, name, timeoutMs);
    return db;
  };
  const transaction = async (stores, mode) => {
    const d = await ensure();
    try {
      return d.transaction(stores, mode);
    } catch (e) {
      // The connection was closed (for example by another tab); reopen once.
      if (e && e.name === 'InvalidStateError') {
        db = null;
        return (await ensure()).transaction(stores, mode);
      }
      throw e;
    }
  };
  // Issue the request synchronously after creating the transaction, then wait for both.
  const run = async (store, mode, fn) => {
    if (!STORES[store]) throw new Error(`Unknown store: ${store}`);
    const tx = await transaction(store, mode);
    const [value] = await Promise.all([req(fn(tx.objectStore(store))), txDone(tx)]);
    return value;
  };
  return {
    kind: 'indexeddb',
    get: (store, key) => run(store, 'readonly', (s) => s.get(key)),
    getAll: (store) => run(store, 'readonly', (s) => s.getAll()),
    async put(store, value) {
      keyOf(store, value);
      await run(store, 'readwrite', (s) => s.put(value));
      return value;
    },
    async delete(store, key) {
      await run(store, 'readwrite', (s) => s.delete(key));
    },
    async clear(store) {
      await run(store, 'readwrite', (s) => s.clear());
    },
    async destroy() {
      // Clear every store first, so the data is gone even if deleting the database is delayed.
      const names = Object.keys(STORES);
      const tx = await transaction(names, 'readwrite');
      for (const s of names) tx.objectStore(s).clear();
      await txDone(tx);
      db?.close();
      db = null;
      await new Promise((resolve) => {
        let r;
        try {
          r = idb.deleteDatabase(name);
        } catch {
          resolve();
          return;
        }
        const t = setTimeout(resolve, 3000);
        r.onsuccess = r.onerror = () => {
          clearTimeout(t);
          resolve();
        };
      });
    },
  };
}

/** Wrap a host-supplied adapter, checking it has the methods we need. */
export function customAdapter(host) {
  for (const m of ['get', 'getAll', 'put', 'delete', 'clear']) {
    if (typeof host?.[m] !== 'function') throw new Error(`Storage adapter is missing ${m}()`);
  }
  return {
    kind: 'custom',
    get: (s, k) => host.get(s, k),
    getAll: (s) => host.getAll(s),
    put: (s, v) => host.put(s, v),
    delete: (s, k) => host.delete(s, k),
    clear: (s) => host.clear(s),
    destroy: async () => {
      if (typeof host.destroy === 'function') return host.destroy();
      for (const s of Object.keys(STORES)) await host.clear(s);
    },
  };
}

/** Open the best storage available. Falls back to memory, and says so. */
export async function openStorage({ adapter, idb = globalThis.indexedDB } = {}) {
  if (adapter) return customAdapter(adapter);
  try {
    return await idbAdapter({ idb });
  } catch (e) {
    console.warn('[mental-strength] IndexedDB unavailable, using memory only:', e?.message || e);
    return memoryAdapter();
  }
}
