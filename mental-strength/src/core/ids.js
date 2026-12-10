// Random ids for records. getRandomValues works on plain http too (randomUUID needs https).
export function newId(prefix = '') {
  const bytes = globalThis.crypto.getRandomValues(new Uint8Array(8));
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return prefix ? `${prefix}_${hex}` : hex;
}
