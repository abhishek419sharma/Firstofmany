import { test } from 'node:test';
import assert from 'node:assert/strict';
import { memoryAdapter, customAdapter, openStorage, STORES } from '../../src/core/db.js';

test('memory storage stores copies, by key path', async () => {
  const db = memoryAdapter();
  const rec = { id: 'a', list: [1] };
  await db.put('journal', rec);
  rec.list.push(2);
  assert.deepEqual(await db.get('journal', 'a'), { id: 'a', list: [1] }, 'later changes do not leak in');
  const got = await db.get('journal', 'a');
  got.list.push(3);
  assert.deepEqual((await db.get('journal', 'a')).list, [1], 'reads are copies too');
  await db.put('streak', { date: '2026-12-10', status: 'done' });
  assert.equal((await db.getAll('streak')).length, 1);
  await db.delete('journal', 'a');
  assert.equal(await db.get('journal', 'a'), undefined);
});

test('records without their key, or unknown stores, are rejected', async () => {
  const db = memoryAdapter();
  await assert.rejects(db.put('journal', { body: 'x' }), /Missing id/);
  await assert.rejects(db.put('nope', { id: 'x' }), /Unknown store/);
});

test('destroy empties every store', async () => {
  const db = memoryAdapter();
  for (const [store, key] of Object.entries(STORES)) await db.put(store, { [key]: 'k' });
  await db.destroy();
  for (const store of Object.keys(STORES)) assert.deepEqual(await db.getAll(store), []);
});

test('host adapters are checked and wrapped', async () => {
  assert.throws(() => customAdapter({ get() {} }), /missing getAll/);
  const inner = memoryAdapter();
  const wrapped = customAdapter({
    get: inner.get,
    getAll: inner.getAll,
    put: inner.put,
    delete: inner.delete,
    clear: inner.clear,
  });
  assert.equal(wrapped.kind, 'custom');
  await wrapped.put('meta', { key: 'x' });
  await wrapped.destroy();
  assert.deepEqual(await inner.getAll('meta'), [], 'destroy clears stores when the host has no destroy()');
});

test('without IndexedDB, storage falls back to memory', async () => {
  const db = await openStorage({ idb: undefined });
  assert.equal(db.kind, 'memory');
});
