const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/esm-CK3qsRCi.js","assets/index-BzaShOrQ.js","assets/rolldown-runtime-nwr4M8im.js","assets/vendor-react-CKX9jmRI.js","assets/vendor-ui-DqsLE8sb.js","assets/index-CUxScWwA.css"])))=>i.map(i=>d[i]);
import { A as Capacitor, D as __vitePreload } from "./index-BzaShOrQ.js";
// src/utils/deviceDownload.ts
function sanitizeFilename(filename) {
	return String(filename || "document").replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "") || "document";
}
function blobToBase64(blob) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onerror = () => reject(/* @__PURE__ */ new Error("Failed to encode file data"));
		reader.onload = () => {
			const result = String(reader.result || "");
			const commaIdx = result.indexOf(",");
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
async function saveBlobToDevice(blob, filename, mimeType = blob.type || "application/octet-stream") {
	const safeName = sanitizeFilename(filename);
	const typedBlob = blob.type ? blob : new Blob([blob], { type: mimeType });
	if (typeof window === "undefined") return;
	if (Capacitor.isNativePlatform()) {
		const [{ Filesystem, Directory }, { Share }] = await Promise.all([__vitePreload(() => import("./esm-CK3qsRCi.js"), __vite__mapDeps([0,1,2,3,4,5])), __vitePreload(() => import("./index-BzaShOrQ.js").then((n) => n.r), __vite__mapDeps([1,2,3,4,5]))]);
		const base64Data = await blobToBase64(typedBlob);
		const relativePath = `PrimaryMaster/${Date.now()}-${safeName}`;
		let fileUri = null;
		try {
			fileUri = (await Filesystem.writeFile({
				path: relativePath,
				data: base64Data,
				directory: Directory.Documents,
				recursive: true
			})).uri;
		} catch {
			fileUri = (await Filesystem.writeFile({
				path: safeName,
				data: base64Data,
				directory: Directory.Cache,
				recursive: true
			})).uri;
		}
		if (fileUri) try {
			await Share.share({
				title: safeName,
				url: fileUri,
				dialogTitle: "ফাইল সংরক্ষণ বা শেয়ার করুন"
			});
			return;
		} catch (shareErr) {
			const msg = shareErr instanceof Error ? shareErr.message.toLowerCase() : "";
			if (msg.includes("cancel") || msg.includes("dismiss")) return;
		}
	}
	const url = URL.createObjectURL(typedBlob);
	const link = document.createElement("a");
	link.href = url;
	link.download = safeName;
	link.rel = "noopener";
	link.style.display = "none";
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
	window.setTimeout(() => {
		URL.revokeObjectURL(url);
	}, 6e4);
}
export { saveBlobToDevice };
