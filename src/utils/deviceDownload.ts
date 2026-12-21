import { Capacitor } from '@capacitor/core';

function sanitizeFilename(filename: string): string {
  const cleaned = String(filename || 'document')
    .replace(/[\\/:*?"<>|]/g, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return cleaned || 'document';
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to encode file data'));
    reader.onload = () => {
      const result = String(reader.result || '');
      const commaIdx = result.indexOf(',');
      resolve(commaIdx >= 0 ? result.slice(commaIdx + 1) : result);
    };
    reader.readAsDataURL(blob);
  });
}

/**
 * Saves/shares a generated Blob reliably across both Web browsers and Capacitor Android APK.
 * On native Android/iOS, writes to Documents (or Cache fallback) and opens native Share/Open sheet
 * because WebView `<a download>` blob URLs are ignored by Android DownloadManager.
 */
export async function saveBlobToDevice(
  blob: Blob,
  filename: string,
  mimeType = blob.type || 'application/octet-stream'
): Promise<void> {
  const safeName = sanitizeFilename(filename);
  const typedBlob = blob.type ? blob : new Blob([blob], { type: mimeType });

  if (typeof window === 'undefined') return;

  if (Capacitor.isNativePlatform()) {
    const [{ Filesystem, Directory }, { Share }] = await Promise.all([
      import('@capacitor/filesystem'),
      import('@capacitor/share'),
    ]);

    const base64Data = await blobToBase64(typedBlob);
    const relativePath = `PrimaryMaster/${Date.now()}-${safeName}`;
    let fileUri: string | null = null;

    try {
      const res = await Filesystem.writeFile({
        path: relativePath,
        data: base64Data,
        directory: Directory.Documents,
        recursive: true,
      });
      fileUri = res.uri;
    } catch {
      const cacheRes = await Filesystem.writeFile({
        path: safeName,
        data: base64Data,
        directory: Directory.Cache,
        recursive: true,
      });
      fileUri = cacheRes.uri;
    }

    if (fileUri) {
      try {
        await Share.share({
          title: safeName,
          url: fileUri,
          dialogTitle: 'ফাইল সংরক্ষণ বা শেয়ার করুন',
        });
        return;
      } catch (shareErr) {
        // User cancelling native share sheet shouldn't crash since the file is already saved
        const msg = shareErr instanceof Error ? shareErr.message.toLowerCase() : '';
        if (msg.includes('cancel') || msg.includes('dismiss')) {
          return;
        }
      }
    }
  }

  // Standard Web / Desktop / Mobile Browser download with deferred URL cleanup
  const url = URL.createObjectURL(typedBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = safeName;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 60_000);
}
