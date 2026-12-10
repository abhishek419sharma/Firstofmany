/**
 * Saving a file and printing, on the web and in the Android app. In a browser a file downloads and printing opens
 * the browser's dialog. Android's WebView does neither, so the app writes the file to its cache and opens the share
 * sheet (save to Files or Drive, send by mail…), and prints through the Print plugin in MainActivity, which also
 * saves a PDF. The Capacitor code is imported only in the Android build.
 */
// Written out here rather than imported as NATIVE, so that the website build drops the Capacitor code entirely.
const NATIVE = import.meta.env.VITE_TARGET === 'android';

export async function saveFile(blob: Blob, name: string): Promise<void> {
  if (NATIVE) {
    const [{ Filesystem, Directory }, { Share }] = await Promise.all([import('@capacitor/filesystem'), import('@capacitor/share')]);
    const data = await new Promise<string>((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result).split(',')[1] ?? '');
      r.onerror = () => reject(r.error);
      r.readAsDataURL(blob);
    });
    const { uri } = await Filesystem.writeFile({ path: name, data, directory: Directory.Cache });
    try {
      await Share.share({ title: name, files: [uri] });
    } catch (e) {
      // Closing the share sheet without choosing is not a failure.
      if (!/cancel/i.test(String((e as Error)?.message ?? e))) throw e;
    }
    return;
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export async function printPage(title = document.title): Promise<void> {
  if (NATIVE) {
    const { registerPlugin } = await import('@capacitor/core');
    await registerPlugin<{ print(o: { name: string }): Promise<void> }>('Print').print({ name: title });
    return;
  }
  window.print();
}
