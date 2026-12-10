// Saving a file the app made (a backup, a readable copy, calendar reminders) to the device.
// Nothing is uploaded: the browser saves it straight from memory, wherever the person chooses.

/**
 * Starts a download of text as a file.
 * @param {HTMLElement & { renderRoot?: ShadowRoot }} host  the app element (the link is added inside it, briefly)
 * @param {{ name: string, type: string, text: string }} file
 */
export function download(host, { name, type, text }) {
  // Inside the Android app, Android saves the file, wherever the person chooses.
  const android = globalThis.MSAndroid;
  if (android?.saveFile) {
    android.saveFile(name, type, text);
    return;
  }
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.hidden = true;
  (host?.renderRoot || document.body).appendChild(a);
  a.click();
  a.remove();
  // Some browsers read the file after click() returns, so the address is kept for a while.
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

/** Reads a file the person picked, as text. */
export function readFile(file) {
  if (file?.text) return file.text();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
}
