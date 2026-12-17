const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/EvaluationPage-BEhbxSeW.js","assets/rolldown-runtime-SbdDWaPq.js","assets/vendor-react-CVQ4gMeL.js","assets/vendor-ui-Dy3Wq1BL.js","assets/studentExcel-CGmL87n0.js","assets/printHelper-8GhhipW4.js","assets/CertificatesPage-BV9PZ8mp.js","assets/StudentsPage-D8j4JwvT.js"])))=>i.map(i=>d[i]);
import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { n as require_client, r as require_react, t as require_jsx_runtime } from "./vendor-react-CVQ4gMeL.js";
import { E as Monitor, F as FileSpreadsheet, G as Copy, H as EllipsisVertical, I as FileOutput, J as ClipboardCheck, M as HardDrive, P as FileText, Q as Check, R as FileCheck2, S as RefreshCw, U as Download, V as ExternalLink, Y as CircleCheck, g as Smartphone, it as ArrowUpRight, j as House, k as LayoutGrid, l as Trophy, n as WifiOff, o as UserCheck, r as Users, rt as Award, t as X, u as TriangleAlert, x as RotateCcw, z as FileBadge2 } from "./vendor-ui-Dy3Wq1BL.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// src/hooks/usePWAInstall.ts
var import_client = require_client();
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function detectStandaloneMode() {
	if (typeof window === "undefined") return false;
	const win = window;
	return window.matchMedia("(display-mode: standalone)").matches || window.matchMedia("(display-mode: minimal-ui)").matches || window.matchMedia("(display-mode: fullscreen)").matches || win.navigator.standalone === true || window.location.protocol === "capacitor:" || win.Capacitor?.isNativePlatform?.() === true;
}
function usePWAInstall() {
	const [deferredPrompt, setDeferredPrompt] = (0, import_react.useState)(() => typeof window !== "undefined" ? window.__deferredInstallPrompt || null : null);
	const [isInstalled, setIsInstalled] = (0, import_react.useState)(() => detectStandaloneMode());
	const [isIOS, setIsIOS] = (0, import_react.useState)(false);
	const [isAndroid, setIsAndroid] = (0, import_react.useState)(false);
	const [isInAppBrowser, setIsInAppBrowser] = (0, import_react.useState)(false);
	const [isInIframe, setIsInIframe] = (0, import_react.useState)(false);
	const [installOutcome, setInstallOutcome] = (0, import_react.useState)("idle");
	(0, import_react.useEffect)(() => {
		const standalone = detectStandaloneMode();
		setIsInstalled(standalone);
		const ua = window.navigator.userAgent.toLowerCase();
		setIsIOS(/iphone|ipad|ipod/.test(ua));
		setIsAndroid(/android/.test(ua));
		setIsInAppBrowser(/(fbav|fban|instagram|line|whatsapp|micromessenger|wv\)|; wv;|gsa\/)/.test(ua));
		try {
			setIsInIframe(window.self !== window.top);
		} catch {
			setIsInIframe(true);
		}
		if (window.__deferredInstallPrompt) setDeferredPrompt(window.__deferredInstallPrompt);
		const syncFromWindow = () => {
			if (window.__deferredInstallPrompt) setDeferredPrompt(window.__deferredInstallPrompt);
		};
		const handleBeforeInstallPrompt = (e) => {
			e.preventDefault();
			const promptEvent = e;
			window.__deferredInstallPrompt = promptEvent;
			setDeferredPrompt(promptEvent);
		};
		const handleAppInstalled = () => {
			window.__deferredInstallPrompt = null;
			setIsInstalled(true);
			setDeferredPrompt(null);
			setInstallOutcome("accepted");
		};
		const standaloneQuery = window.matchMedia("(display-mode: standalone)");
		const handleDisplayModeChange = () => {
			const nowStandalone = detectStandaloneMode();
			setIsInstalled(nowStandalone);
		};
		window.addEventListener("pwa-prompt-ready", syncFromWindow);
		window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
		window.addEventListener("appinstalled", handleAppInstalled);
		window.addEventListener("pwa-app-installed", handleAppInstalled);
		standaloneQuery.addEventListener("change", handleDisplayModeChange);
		return () => {
			window.removeEventListener("pwa-prompt-ready", syncFromWindow);
			window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
			window.removeEventListener("appinstalled", handleAppInstalled);
			window.removeEventListener("pwa-app-installed", handleAppInstalled);
			standaloneQuery.removeEventListener("change", handleDisplayModeChange);
		};
	}, []);
	const install = (0, import_react.useCallback)(async () => {
		const activePrompt = deferredPrompt || window.__deferredInstallPrompt;
		if (!activePrompt) return "unavailable";
		try {
			setInstallOutcome("installing");
			await activePrompt.prompt();
			const { outcome } = await activePrompt.userChoice;
			window.__deferredInstallPrompt = null;
			setDeferredPrompt(null);
			if (outcome === "accepted") {
				setIsInstalled(true);
				setInstallOutcome("accepted");
				return "accepted";
			}
			setInstallOutcome("dismissed");
			return "dismissed";
		} catch {
			window.__deferredInstallPrompt = null;
			setDeferredPrompt(null);
			setInstallOutcome("idle");
			return "error";
		}
	}, [deferredPrompt]);
	return {
		isInstallable: !!(deferredPrompt || typeof window !== "undefined" && window.__deferredInstallPrompt),
		isInstalled,
		isIOS,
		isAndroid,
		isInAppBrowser,
		isInIframe,
		installOutcome,
		install
	};
}
// src/components/PWAInstallButton.tsx
var import_jsx_runtime = require_jsx_runtime();
function getCurrentOrigin() {
	if (typeof window === "undefined") return "";
	return window.location.origin;
}
function getPublicShareOrigin() {
	if (typeof window === "undefined") return "";
	const { protocol, host } = window.location;
	return `${protocol}//${host.startsWith("ais-dev-") ? host.replace(/^ais-dev-/, "ais-pre-") : host}`;
}
var PWAInstallButton = () => {
	const { isInstallable, isInstalled, isIOS, isAndroid, isInAppBrowser, isInIframe, install } = usePWAInstall();
	const [showGuideModal, setShowGuideModal] = (0, import_react.useState)(false);
	const [showApkTools, setShowApkTools] = (0, import_react.useState)(false);
	const [copiedUrl, setCopiedUrl] = (0, import_react.useState)(false);
	const [autoInstallBannerDismissed, setAutoInstallBannerDismissed] = (0, import_react.useState)(false);
	const [autoInstallRequested] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return false;
		return new URLSearchParams(window.location.search).get("autoinstall") === "1";
	});
	if (isInstalled) return null;
	const currentOrigin = getCurrentOrigin();
	const publicOrigin = getPublicShareOrigin();
	const directChromeUrl = `${currentOrigin}/?autoinstall=1`;
	const androidChromeIntentUrl = typeof window !== "undefined" ? `intent://${window.location.host}/?autoinstall=1#Intent;scheme=https;package=com.android.chrome;end` : directChromeUrl;
	const pwabuilderUrl = `https://www.pwabuilder.com/reportcard?site=${encodeURIComponent(publicOrigin)}`;
	const customApkUrl = "";
	const handleCopyUrl = async () => {
		try {
			await navigator.clipboard.writeText(currentOrigin || publicOrigin);
			setCopiedUrl(true);
			setTimeout(() => setCopiedUrl(false), 2e3);
		} catch {}
	};
	const handleButtonClick = async () => {
		if (isInstallable) {
			const outcome = await install();
			if (outcome === "accepted" || outcome === "dismissed") return;
		}
		setShowGuideModal(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => void handleButtonClick(),
			title: "অ্যাপ ফোনে ইনস্টল করুন",
			"aria-label": "অ্যাপ ইনস্টল করুন",
			className: `inline-flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${isInstallable ? "bg-emerald-500 hover:bg-emerald-600 shadow-xs" : "bg-emerald-600/90 hover:bg-emerald-500 ring-1 ring-emerald-300/40"}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
				className: "h-3.5 w-3.5 shrink-0",
				"aria-hidden": "true"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "অ্যাপ ইনস্টল করুন" })]
		}),
		!isInIframe && !autoInstallBannerDismissed && (autoInstallRequested || isInstallable) && isInstallable && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "region",
			"aria-label": "অ্যাপ ইনস্টল ব্যানার",
			className: "no-print fixed bottom-14 md:bottom-4 right-3 left-3 sm:left-auto sm:max-w-sm z-40 rounded-2xl border border-emerald-200 bg-white p-3.5 shadow-xl text-slate-800 space-y-2.5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2 text-sm font-bold text-slate-900",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, {
							className: "h-4 w-4 text-emerald-600 shrink-0",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ফোনে অ্যাপ ইনস্টল করুন" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setAutoInstallBannerDismissed(true),
						"aria-label": "বন্ধ করুন",
						className: "p-0.5 text-slate-400 hover:text-slate-700",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-600 leading-relaxed",
					children: "নিচের বাটনে চাপলেই আপনার Android ফোনে “প্রাইমারি মাস্টার” সরাসরি অ্যাপ হিসেবে ইনস্টল হয়ে যাবে।"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => void handleButtonClick(),
					className: "w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "এখনই ইনস্টল করুন" })]
				})
			]
		}),
		showGuideModal && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-4",
			role: "dialog",
			"aria-modal": "true",
			"aria-labelledby": "install-guide-title",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-md rounded-2xl bg-white p-5 sm:p-6 text-slate-800 shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between border-b border-slate-100 pb-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
							id: "install-guide-title",
							className: "text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Smartphone, {
								className: "h-5 w-5 text-emerald-700",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "অ্যাপ ইনস্টল করুন (Android / মোবাইল)" })]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => setShowGuideModal(false),
							"aria-label": "বন্ধ করুন",
							className: "p-1 text-slate-400 hover:text-slate-700",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
						})]
					}),
					isInstallable ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-emerald-200 bg-emerald-50 p-4 space-y-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs sm:text-sm text-emerald-950 font-medium leading-relaxed",
							children: "আপনার ফোনে সরাসরি অ্যাপ ইনস্টল করার জন্য প্রস্তুত! নিচের বাটনে চাপলেই হোম স্ক্রিনে অ্যাপ আইকন যুক্ত হবে।"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => {
								install();
								setShowGuideModal(false);
							},
							className: "w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "সরাসরি ইনস্টল করুন" })]
						})]
					}) : isIOS ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-blue-200 bg-blue-50/70 p-4 space-y-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-bold text-blue-950",
							children: "iPhone / iPad (Safari) ইনস্টল:"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
							className: "space-y-1.5 text-xs text-blue-900 list-decimal list-inside leading-relaxed",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"Safari ব্রাউজারের নিচের ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Share" }),
									" আইকনে ট্যাপ করুন।"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"নিচে স্ক্রল করে ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Add to Home Screen" }),
									" নির্বাচন করুন।"
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
									"উপরের ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Add" }),
									" চাপুন — সম্পূর্ণ অফলাইনে চলবে।"
								] })
							]
						})]
					}) : isInIframe ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-emerald-200 bg-emerald-50/80 p-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-bold text-emerald-950",
								children: "সরাসরি Chrome-এ খুলে Android ফোনে ইনস্টল করুন:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-emerald-900 leading-relaxed",
								children: "প্রিভিউ ফ্রেমের ভেতর থেকে ব্রাউজার নিরাপত্তা কারণে সরাসরি ইনস্টল আটকে রাখে। নিচের বাটনে চাপলে মূল অ্যাপটি নতুন Chrome ট্যাবে খুলবে এবং সেখান থেকে এক ট্যাপেই ফোনে ইনস্টল হবে:"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col sm:flex-row gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: directChromeUrl,
									target: "_blank",
									rel: "noopener noreferrer",
									onClick: () => setShowGuideModal(false),
									className: "flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-800 transition-colors",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Chrome-এ খুলে ইনস্টল করুন" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void handleCopyUrl(),
									className: "inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3.5 py-2.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedUrl ? "কপি হয়েছে" : "লিংক কপি" })]
								})]
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm font-bold text-emerald-950 flex items-center gap-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(EllipsisVertical, {
									className: "h-4 w-4 text-emerald-700 shrink-0",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Android Chrome থেকে ১-ট্যাপে ইনস্টল পদ্ধতি:" })]
							}),
							isAndroid && isInAppBrowser ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-emerald-900 leading-relaxed",
								children: [
									"আপনি বর্তমানে ইন-অ্যাপ ব্রাউজার (যেমন: WhatsApp / Facebook) থেকে দেখছেন। ফোনে অ্যাপ ইনস্টল করতে নিচের বাটনে চেপে ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Google Chrome" }),
									"-এ খুলুন:"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: androidChromeIntentUrl,
								className: "w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-800 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Google Chrome-এ খুলুন" })]
							})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-2.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ol", {
									className: "space-y-1.5 text-xs text-emerald-950 list-decimal list-inside leading-relaxed",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"প্রথমে নিচের ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "রিলোড করে ইনস্টল যাচাই" }),
											" বাটনে চাপ দিয়ে ২–৩ সেকেন্ড অপেক্ষা করুন (সার্ভিস ওয়ার্কার চালু হতে কয়েক সেকেন্ড লাগে)।"
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"অথবা Chrome-এর উপরের ডান কোণায় ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "⋮ (তিন ডট)" }),
											" মেনু থেকে ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Install app" }),
											" / ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Add to Home screen → Install" }),
											" নির্বাচন করুন।"
										] }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
											"যদি প্রিভিউ লিংকে Chrome শুধু শর্টকাট দেখায়, তবে ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Create shortcut" }),
											" চাপলেও হোম স্ক্রিনে অ্যাপ আইকন যুক্ত হয়ে যাবে।"
										] })
									]
								})
							}),
							isAndroid && !isInAppBrowser && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap gap-2 pt-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => window.location.reload(),
									className: "inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-800",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "রিলোড করে ইনস্টল যাচাই" })]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => void handleCopyUrl(),
									className: "inline-flex items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-3 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-50",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copiedUrl ? "লিংক কপি হয়েছে" : "অ্যাপ লিংক কপি" })]
								})]
							})
						]
					}),
					customApkUrl,
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "border-t border-slate-100 pt-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setShowApkTools((v) => !v),
							className: "text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
								className: "h-3.5 w-3.5 text-emerald-600",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: showApkTools ? "বিকল্প .APK প্যাকেজ লুকান" : "অ্যাডভান্সড: আলাদা .APK ফাইল তৈরি করুন" })]
						}), showApkTools && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3.5 space-y-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-[11px] text-slate-600 leading-relaxed",
								children: [
									"Play Store বা সরাসরি শেয়ার করার জন্য আলাদা ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("code", {
										className: "font-mono",
										children: ".apk"
									}),
									" প্যাকেজ তৈরি করতে চাইলে PWABuilder ব্যবহার করতে পারেন:"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: pwabuilderUrl,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 transition-colors",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, {
										className: "h-3.5 w-3.5",
										"aria-hidden": "true"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "PWABuilder থেকে .APK তৈরি করুন" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
										className: "h-3 w-3 opacity-80",
										"aria-hidden": "true"
									})
								]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => setShowGuideModal(false),
						className: "w-full rounded-xl border border-slate-200 bg-white py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors",
						children: "বন্ধ করুন"
					})
				]
			})
		})
	] });
};
// src/components/OfficialEmblems.tsx
var GOVT_MONOGRAM_SRC = "/assets/aistudio/3840px-Government_Seal_of_Bangladesh.svg__1__2d6f6b7f.png";
var DPE_LOGO_SRC = "/assets/aistudio/IMG_37af5b1e-49c8-43ce-b5f9-886334f0761d_f8bf63d3.png";
var GovtMonogramImg = ({ src, alt = "গণপ্রজাতন্ত্রী বাংলাদেশ সরকারের জাতীয় মনোগ্রাম", className = "h-14 w-14 object-contain" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
	src: src || "/assets/aistudio/3840px-Government_Seal_of_Bangladesh.svg__1__2d6f6b7f.png",
	alt,
	referrerPolicy: "no-referrer",
	className: `official-logo rounded-full bg-white p-0.5 object-contain border border-slate-200/80 shadow-2xs ${className}`
});
var DpeLogoImg = ({ src, alt = "প্রাথমিক শিক্ষা অধিদপ্তরের লোগো", className = "h-14 w-14 object-contain" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
	src: src || "/assets/aistudio/IMG_37af5b1e-49c8-43ce-b5f9-886334f0761d_f8bf63d3.png",
	alt,
	referrerPolicy: "no-referrer",
	className: `official-logo rounded-xl bg-white p-0.5 object-contain border border-emerald-200/80 shadow-2xs ${className}`
});
/**
* Standard institutional A4 letterhead featuring Bangladesh Government Monogram on the left,
* official DPE/School header in the center, and Directorate of Primary Education (DPE) logo on the right.
*/
var OfficialA4Letterhead = ({ schoolName, addressLine, documentTitle, subtitle, leftLogoSrc, rightLogoSrc, compact = false, className = "" }) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex items-center justify-between gap-3 border-b-2 border-slate-900 ${compact ? "pb-3 mb-4" : "pb-4 mb-5"} ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "shrink-0 flex flex-col items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GovtMonogramImg, {
					src: leftLogoSrc,
					className: compact ? "h-12 w-12 sm:h-14 sm:w-14 object-contain" : "h-14 w-14 sm:h-16 sm:w-16 object-contain"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 min-w-0 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] sm:text-xs font-bold text-emerald-900 tracking-tight",
						children: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার · প্রাথমিক শিক্ষা অধিদপ্তর"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: `${compact ? "text-base sm:text-lg" : "text-lg sm:text-xl"} font-extrabold text-slate-950 mt-0.5 leading-snug`,
						children: schoolName
					}),
					addressLine && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] sm:text-xs text-slate-600 mt-0.5",
						children: addressLine
					}),
					documentTitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 inline-block border-y border-emerald-800 bg-emerald-50/70 px-4 py-1 rounded-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xs sm:text-sm font-bold text-emerald-950",
							children: documentTitle
						})
					}),
					subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-[11px] sm:text-xs font-semibold text-slate-700 mt-1",
						children: subtitle
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "shrink-0 flex flex-col items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DpeLogoImg, {
					src: rightLogoSrc,
					className: compact ? "h-12 w-12 sm:h-14 sm:w-14 object-contain" : "h-14 w-14 sm:h-16 sm:w-16 object-contain"
				})
			})
		]
	});
};
var OfficialWatermark = ({ opacityClass = "opacity-[0.06]" }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	"aria-hidden": "true",
	className: `official-watermark pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden ${opacityClass}`,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src: GOVT_MONOGRAM_SRC,
		alt: "",
		className: "w-60 h-60 sm:w-72 sm:h-72 object-contain select-none"
	})
});
// src/components/Header.tsx
var NAV_LINKS = [
	{
		route: "home",
		label: "হোম"
	},
	{
		route: "mark_entry",
		label: "মার্ক এন্ট্রি"
	},
	{
		route: "exam_results",
		label: "পরীক্ষার ফলাফল"
	},
	{
		route: "merit_list",
		label: "মেধাক্রম"
	},
	{
		route: "marksheet",
		label: "মার্কশিট"
	},
	{
		route: "students",
		label: "শিক্ষার্থী তথ্য"
	},
	{
		route: "admit_cards",
		label: "এডমিট কার্ড"
	},
	{
		route: "seat_plan",
		label: "সিট প্লান"
	},
	{
		route: "certificate_general",
		label: "সনদপত্র"
	}
];
var Header = ({ currentRoute, onNavigate, onPrefetch, onOpenProfile, onOpenDesktopLink }) => {
	const isCertRoute = currentRoute === "certificate_general" || currentRoute === "certificate_testimonial" || currentRoute === "certificate_tc";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "no-print sticky top-0 z-40 h-14 md:h-16 bg-[#0F2922] text-white border-b border-emerald-950/60",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex h-full max-w-7xl items-center justify-between gap-2 sm:gap-3 lg:gap-4 px-3 sm:px-5 xl:px-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => onNavigate("home"),
					className: "flex min-w-0 items-center gap-2 sm:gap-2.5 text-left font-bold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 rounded-lg py-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: DPE_LOGO_SRC,
						alt: "প্রাইমারি মাস্টার",
						className: "h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 rounded-xl object-contain ring-1 ring-amber-300/60 shrink-0 bg-white p-0.5"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "truncate text-sm sm:text-base md:text-lg font-display",
						children: "প্রাইমারি মাস্টার"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
					className: "hidden lg:flex items-center gap-2.5 xl:gap-4 text-xs xl:text-sm font-medium text-emerald-100/85",
					"aria-label": "প্রধান নেভিগেশন",
					children: NAV_LINKS.map((item) => {
						const active = item.route === "certificate_general" ? isCertRoute : currentRoute === item.route;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigate(item.route),
							onMouseEnter: () => onPrefetch(item.route),
							className: `relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 rounded ${active ? "text-white font-semibold" : "text-emerald-100/80 hover:text-white"}`,
							children: [item.label, active && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute inset-x-0 -bottom-0.5 h-0.5 bg-emerald-400 rounded-full" })]
						}, item.route);
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1.5 sm:gap-2 shrink-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PWAInstallButton, {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onOpenDesktopLink,
							title: "পিসি লিংক",
							"aria-label": "পিসি লিংক",
							className: "hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-emerald-100 hover:bg-white/20 hover:text-white transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: onOpenProfile,
							className: "inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 px-3 sm:px-3.5 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, {
								className: "h-3.5 w-3.5 text-emerald-200",
								"aria-hidden": "true"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "hidden sm:inline",
								children: "বিদ্যালয় তথ্য"
							})]
						})
					]
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
		"aria-label": "মোবাইল নেভিগেশন",
		className: "no-print md:hidden fixed bottom-0 left-0 right-0 z-40 h-12 bg-white/95 backdrop-blur-md border-t border-stone-200 grid grid-cols-5 items-center px-1",
		children: [
			{
				route: "home",
				label: "হোম",
				icon: House
			},
			{
				route: "mark_entry",
				label: "মার্ক",
				icon: ClipboardCheck
			},
			{
				route: "exam_results",
				label: "ফলাফল",
				icon: FileSpreadsheet
			},
			{
				route: "students",
				label: "শিক্ষার্থী",
				icon: Users
			},
			{
				route: "certificate_general",
				label: "সনদপত্র",
				icon: Award
			}
		].map((tab) => {
			const Icon = tab.icon;
			const active = tab.route === "certificate_general" ? isCertRoute : tab.route === "exam_results" ? currentRoute === "exam_results" || currentRoute === "merit_list" || currentRoute === "marksheet" : currentRoute === tab.route;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => onNavigate(tab.route),
				onTouchStart: () => onPrefetch(tab.route),
				"aria-label": tab.label,
				className: `flex flex-col items-center justify-center h-full text-[10px] font-medium transition-colors whitespace-nowrap ${active ? "text-emerald-800 font-bold" : "text-slate-500 hover:text-slate-900"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					className: "h-4 w-4 mb-0.5",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tab.label })]
			}, tab.route);
		})
	})] });
};
// src/utils/bangla.ts
var BN_DIGITS = [
	"০",
	"১",
	"২",
	"৩",
	"৪",
	"৫",
	"৬",
	"৭",
	"৮",
	"৯"
];
function toBanglaDigit(val) {
	return String(val).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}
function getFormattedBanglaDate(date = /* @__PURE__ */ new Date()) {
	return `${toBanglaDigit(String(date.getDate()).padStart(2, "0"))} ${[
		"জানুয়ারি",
		"ফেব্রুয়ারি",
		"মার্চ",
		"এপ্রিল",
		"মে",
		"জুন",
		"জুলাই",
		"আগস্ট",
		"সেপ্টেম্বর",
		"অক্টোবর",
		"নভেম্বর",
		"ডিসেম্বর"
	][date.getMonth()]}, ${toBanglaDigit(date.getFullYear())}`;
}
/**
* NCTB প্রাথমিক স্তরের মূল্যায়ন নির্দেশিকা ২০২৬ (পৃষ্ঠা ১১):
* ৮০%-১০০%: A (অতি উত্তম)
* ৬০%-৭৯%: B (উত্তম)
* ৪০%-৫৯%: C (সন্তোষজনক)
* ০%-৩৯%: D (সহায়তা প্রয়োজন — তবে বিশেষ চাহিদাসম্পন্ন শিক্ষার্থীর ক্ষেত্রে ৩৩%+ উত্তীর্ণ)
*/
function calculateNctbPrimaryGrade(percentage, isSpecialNeeds = false) {
	const pct = Math.max(0, Math.min(100, percentage));
	const passPct = isSpecialNeeds ? 33 : 40;
	if (pct >= 80) return {
		grade: "A",
		gpa: "—",
		remark: "অতি উত্তম",
		passed: true
	};
	if (pct >= 60) return {
		grade: "B",
		gpa: "—",
		remark: "উত্তম",
		passed: true
	};
	if (pct >= 40) return {
		grade: "C",
		gpa: "—",
		remark: "সন্তোষজনক",
		passed: true
	};
	if (isSpecialNeeds && pct >= passPct) return {
		grade: "D",
		gpa: "—",
		remark: "সন্তোষজনক (বিশেষ চাহিদা ৩৩%+ পাস)",
		passed: true
	};
	return {
		grade: "D",
		gpa: "—",
		remark: "সহায়তা প্রয়োজন (অকৃতকার্য)",
		passed: false
	};
}
/**
* প্রচলিত GPA 5.00 গ্রেডেশন পদ্ধতি (প্রাথমিক স্তরের ৪০% পাস নিয়ম অথবা বিশেষ চাহিদা ৩৩% পাস নিয়মসহ)
*/
function calculateGpaGrade(percentage, isSpecialNeeds = false) {
	const pct = Math.max(0, Math.min(100, percentage));
	if (pct < (isSpecialNeeds ? 33 : 40)) return {
		grade: "F",
		gpa: "0.00",
		remark: "অকৃতকার্য",
		passed: false
	};
	if (pct >= 80) return {
		grade: "A+",
		gpa: "5.00",
		remark: "অতি উত্তম",
		passed: true
	};
	if (pct >= 70) return {
		grade: "A",
		gpa: "4.00",
		remark: "উত্তম",
		passed: true
	};
	if (pct >= 60) return {
		grade: "A-",
		gpa: "3.50",
		remark: "ভালো",
		passed: true
	};
	if (pct >= 50) return {
		grade: "B",
		gpa: "3.00",
		remark: "সন্তোষজনক",
		passed: true
	};
	if (pct >= 40) return {
		grade: "C",
		gpa: "2.00",
		remark: "চলতি মান",
		passed: true
	};
	return {
		grade: "D",
		gpa: "1.00",
		remark: "সাধারণ পাস (বিশেষ)",
		passed: true
	};
}
function getSubjectPassMarks(fullMarks, isSpecialNeeds = false) {
	if (isSpecialNeeds) return fullMarks === 50 ? 17 : Math.ceil(fullMarks * .33);
	return Math.ceil(fullMarks * .4);
}
function downloadJsonFile(data, filename) {
	const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	document.body.removeChild(a);
	URL.revokeObjectURL(url);
}
// src/components/HomeDashboard.tsx
var EXAM_MODULES = [
	{
		route: "mark_entry",
		indexNo: "০১",
		title: "মার্ক এন্ট্রি",
		subtitle: "বিষয়ভিত্তিক নম্বর ও ধারাবাহিক/সামষ্টিক মূল্যায়ন এন্ট্রি",
		icon: ClipboardCheck,
		toneClass: "bg-emerald-50 text-emerald-800 border-emerald-200/80"
	},
	{
		route: "exam_results",
		indexNo: "০২",
		title: "পরীক্ষার ফলাফল",
		subtitle: "শ্রেণিভিত্তিক ফলাফল বিবরণী, গ্রেড, জিপিএ ও প্রিন্ট",
		icon: FileSpreadsheet,
		toneClass: "bg-blue-50 text-blue-800 border-blue-200/80"
	},
	{
		route: "merit_list",
		indexNo: "০৩",
		title: "মেধাক্রম",
		subtitle: "প্রাপ্ত নম্বর ও উত্তীর্ণের ভিত্তিতে ক্রমানুসারে মেধাতালিকা",
		icon: Trophy,
		toneClass: "bg-amber-50 text-amber-800 border-amber-200/80"
	},
	{
		route: "marksheet",
		indexNo: "০৪",
		title: "মার্কশিট",
		subtitle: "প্রতিটি শিক্ষার্থীর আলাদা মার্কশিট প্রিভিউ, প্রিন্ট ও PDF",
		icon: FileText,
		toneClass: "bg-rose-50 text-rose-800 border-rose-200/80"
	},
	{
		route: "certificate_general",
		indexNo: "০৫",
		title: "প্রত্যয়ন পত্র",
		subtitle: "অধ্যয়নরত শিক্ষার্থীর প্রত্যয়ন পত্র প্রিন্ট ও PDF",
		icon: FileBadge2,
		toneClass: "bg-teal-50 text-teal-800 border-teal-200/80"
	},
	{
		route: "certificate_testimonial",
		indexNo: "০৬",
		title: "প্রশংসা পত্র",
		subtitle: "শিক্ষার্থীর প্রশংসা পত্র (Testimonial) প্রিন্ট ও PDF",
		icon: Award,
		toneClass: "bg-indigo-50 text-indigo-800 border-indigo-200/80"
	},
	{
		route: "certificate_tc",
		indexNo: "০৭",
		title: "ছাড়পত্র",
		subtitle: "বিদ্যালয় ছাড়পত্র (TC) তৈরি, প্রিন্ট ও PDF",
		icon: FileOutput,
		toneClass: "bg-slate-100 text-slate-800 border-slate-200/90"
	},
	{
		route: "students",
		indexNo: "০৮",
		title: "শিক্ষার্থী তথ্য",
		subtitle: "শ্রেণিভিত্তিক শিক্ষার্থী তালিকা, যোগ/সম্পাদনা ও Excel",
		icon: Users,
		toneClass: "bg-cyan-50 text-cyan-800 border-cyan-200/80"
	},
	{
		route: "admit_cards",
		indexNo: "০৯",
		title: "এডমিট কার্ড",
		subtitle: "পরীক্ষার প্রবেশপত্র (Admit Card) তৈরি ও A4 প্রিন্ট",
		icon: FileCheck2,
		toneClass: "bg-lime-50 text-lime-800 border-lime-200/80"
	},
	{
		route: "seat_plan",
		indexNo: "১০",
		title: "সিট প্লান",
		subtitle: "কক্ষ ও বেঞ্চভিত্তিক পরীক্ষার আসন বিন্যাস ও প্রিন্ট",
		icon: LayoutGrid,
		toneClass: "bg-orange-50 text-orange-800 border-orange-200/80"
	}
];
function safeCount(storageKey) {
	try {
		const raw = window.localStorage.getItem(storageKey);
		if (!raw) return 0;
		const parsed = JSON.parse(raw);
		return Array.isArray(parsed) ? parsed.length : 0;
	} catch {
		return 0;
	}
}
var HomeDashboard = ({ profile, onNavigate, onPrefetch, onOpenProfile, onOpenDesktopLink }) => {
	const [storageTick, setStorageTick] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const onSync = () => setStorageTick((t) => t + 1);
		window.addEventListener("local-storage-sync", onSync);
		return () => window.removeEventListener("local-storage-sync", onSync);
	}, []);
	const counts = (0, import_react.useMemo)(() => ({
		students: safeCount("students_list_v1"),
		evaluations: safeCount("evaluation_records_v1")
	}), [storageTick]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-7xl px-4 sm:px-6 pt-6 pb-20 md:pb-12 space-y-7",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-3xl bg-[#102A23] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3.5 sm:gap-5 min-w-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: GOVT_MONOGRAM_SRC,
					alt: "গণপ্রজাতন্ত্রী বাংলাদেশ সরকার মনোগ্রাম",
					className: "h-14 w-14 sm:h-16 sm:w-16 rounded-full object-contain ring-2 ring-amber-300/50 bg-white p-0.5 shrink-0"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-xl sm:text-3xl font-bold tracking-tight text-white leading-snug",
							children: profile.school || "৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs sm:text-sm text-emerald-100/90 mt-1",
							children: [
								profile.villagePost ? `${profile.villagePost}, ` : "",
								profile.upazila || "আশাশুনি",
								", ",
								profile.district || "সাতক্ষীরা"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-emerald-200/80 mt-1",
							children: "পরীক্ষা ব্যবস্থাপনা ও সনদপত্র"
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-3 shrink-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center divide-x divide-white/15 rounded-2xl bg-white/10 overflow-hidden",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigate("students"),
							className: "px-4 py-2.5 text-left hover:bg-white/10 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-emerald-200/80",
								children: "শিক্ষার্থী"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg font-bold text-white tabular-nums",
								children: toBanglaDigit(counts.students)
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => onNavigate("exam_results"),
							className: "px-4 py-2.5 text-left hover:bg-white/10 transition-colors",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-emerald-200/80",
								children: "ফলাফল রেকর্ড"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-lg font-bold text-white tabular-nums",
								children: toBanglaDigit(counts.evaluations)
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onOpenProfile,
						className: "inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-500 transition-colors whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "বিদ্যালয় তথ্য" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: onOpenDesktopLink,
						className: "inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, {
							className: "h-4 w-4 text-emerald-200",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "পিসি লিংক" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: DPE_LOGO_SRC,
						alt: "প্রাথমিক শিক্ষা অধিদপ্তর লোগো",
						className: "hidden sm:block h-14 w-14 rounded-xl object-contain ring-2 ring-emerald-300/40 bg-white p-0.5 shrink-0"
					})
				]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			"aria-labelledby": "exam-modules-heading",
			className: "space-y-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "border-b border-stone-200 pb-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					id: "exam-modules-heading",
					className: "text-xl sm:text-2xl font-bold text-slate-900 tracking-tight",
					children: "পরীক্ষা সংক্রান্ত সেবাসমূহ"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4",
				children: EXAM_MODULES.map((mod) => {
					const Icon = mod.icon;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => onNavigate(mod.route),
						onMouseEnter: () => onPrefetch(mod.route),
						onTouchStart: () => onPrefetch(mod.route),
						className: "card-interactive group w-full text-left rounded-2xl bg-white border border-stone-200/90 p-4 sm:p-5 hover:border-emerald-700 hover:bg-emerald-50/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700/30 flex flex-col justify-between gap-4 shadow-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: `flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${mod.toneClass} transition-transform duration-150 group-hover:scale-105`,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									className: "h-5 w-5",
									"aria-hidden": "true"
								})
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold text-slate-400 tabular-nums",
								children: mod.indexNo
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "text-base font-bold text-slate-900 group-hover:text-emerald-900 transition-colors",
									children: mod.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
									className: "h-4 w-4 text-slate-300 group-hover:text-emerald-700 shrink-0 transition-transform group-hover:translate-x-0.5",
									"aria-hidden": "true"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-slate-500 leading-relaxed",
								children: mod.subtitle
							})]
						})]
					}, mod.route);
				})
			})]
		})]
	});
};
// src/components/Modals.tsx
var ProfileModal = ({ isOpen, onClose, profile, onSave }) => {
	const [form, setForm] = (0, import_react.useState)(profile);
	const [savedFeedback, setSavedFeedback] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setForm(profile);
	}, [profile, isOpen]);
	if (!isOpen) return null;
	const handleSubmit = (e) => {
		e.preventDefault();
		onSave(form);
		setSavedFeedback(true);
		setTimeout(() => {
			setSavedFeedback(false);
			onClose();
		}, 600);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4",
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "profile-modal-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-slate-100 pb-3 mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						id: "profile-modal-title",
						className: "text-lg font-bold text-slate-900 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UserCheck, { className: "h-5 w-5 text-blue-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "শিক্ষকের সাধারণ তথ্য" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "বন্ধ করুন",
						className: "flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs text-slate-500 mb-4 leading-relaxed",
					children: "বিদ্যালয় ও শিক্ষকের এই তথ্য মার্কশিট, পরীক্ষার ফলাফল, মেধাক্রম, এডমিট কার্ড, সিট প্লান, প্রত্যয়ন পত্র, প্রশংসা পত্র ও ছাড়পত্রে স্বয়ংক্রিয়ভাবে ব্যবহৃত হবে।"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "space-y-3.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-700 mb-1",
							children: "শিক্ষকের নাম"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							value: form.name,
							onChange: (e) => setForm({
								...form,
								name: e.target.value
							}),
							placeholder: "আপনার নাম লিখুন",
							className: "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-1 sm:grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "পদবি"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								required: true,
								value: form.designation,
								onChange: (e) => setForm({
									...form,
									designation: e.target.value
								}),
								placeholder: "যেমন: সহকারী শিক্ষক",
								className: "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "মোবাইল নম্বর"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "tel",
								required: true,
								value: form.phone,
								onChange: (e) => setForm({
									...form,
									phone: e.target.value
								}),
								placeholder: "০১৭৬৭৭৯২২৪৯",
								className: "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-700 mb-1",
							children: "বিদ্যালয়ের নাম"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							required: true,
							value: form.school,
							onChange: (e) => setForm({
								...form,
								school: e.target.value
							}),
							placeholder: "আপনার বিদ্যালয়ের নাম",
							className: "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							className: "block text-xs font-semibold text-slate-700 mb-1",
							children: "গ্রাম ও ডাকঘর"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "text",
							value: form.villagePost || "",
							onChange: (e) => setForm({
								...form,
								villagePost: e.target.value
							}),
							placeholder: "যেমন: কোলা, মাড়িয়ালা",
							className: "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "উপজেলা"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: form.upazila,
								onChange: (e) => setForm({
									...form,
									upazila: e.target.value
								}),
								placeholder: "আশাশুনি",
								className: "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								className: "block text-xs font-semibold text-slate-700 mb-1",
								children: "জেলা"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "text",
								value: form.district,
								onChange: (e) => setForm({
									...form,
									district: e.target.value
								}),
								placeholder: "সাতক্ষীরা",
								className: "w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
							})] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: onClose,
								className: "rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50",
								children: "বাতিল"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								className: "inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: savedFeedback ? "সংরক্ষিত হয়েছে" : "সেভ করুন" })]
							})]
						})
					]
				})
			]
		})
	});
};
var DESKTOP_SHARE_URL = "https://ais-pre-spns32kfyqexhk5yxrw4vb-391577587547.asia-east1.run.app";
var DesktopLinkModal = ({ isOpen, onClose }) => {
	const [copied, setCopied] = (0, import_react.useState)(false);
	if (!isOpen) return null;
	const shareUrl = DESKTOP_SHARE_URL;
	const handleCopy = async () => {
		try {
			await navigator.clipboard.writeText(shareUrl);
			setCopied(true);
			setTimeout(() => setCopied(false), 2e3);
		} catch {
			try {
				const tempInput = document.createElement("input");
				tempInput.value = shareUrl;
				document.body.appendChild(tempInput);
				tempInput.select();
				document.execCommand("copy");
				document.body.removeChild(tempInput);
				setCopied(true);
				setTimeout(() => setCopied(false), 2e3);
			} catch {}
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4",
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "desktop-modal-title",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-200",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between border-b border-slate-100 pb-3 mb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h3", {
						id: "desktop-modal-title",
						className: "text-lg font-bold text-slate-900 flex items-center gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Monitor, { className: "h-5 w-5 text-blue-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ডেস্কটপে ব্যবহার করুন" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "বন্ধ করুন",
						className: "flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-5 w-5" })
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-slate-600 leading-relaxed mb-4",
					children: "নিচের লিংকটি কপি করে আপনার ল্যাপটপ বা ডেস্কটপ ব্রাউজারে খুলুন। বড় পর্দায় মার্ক এন্ট্রি, ফলাফল, মার্কশিট ও সনদপত্র প্রিন্ট করা আরও সহজ।"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-1.5 mb-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						type: "text",
						readOnly: true,
						value: shareUrl,
						onClick: (e) => e.currentTarget.select(),
						className: "flex-1 bg-transparent px-2.5 py-1.5 text-xs font-mono text-slate-700 focus:outline-none"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: handleCopy,
						className: "inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Copy, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: copied ? "কপি হয়েছে" : "কপি" })]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-end gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: onClose,
						className: "rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50",
						children: "বন্ধ করুন"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: shareUrl,
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "নতুন ট্যাবে খুলুন" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, { className: "h-4 w-4" })]
					})]
				})
			]
		})
	});
};
// src/hooks/useOnlineStatus.ts
function useOnlineStatus() {
	const [isOnline, setIsOnline] = (0, import_react.useState)(typeof navigator !== "undefined" ? navigator.onLine : true);
	(0, import_react.useEffect)(() => {
		const handleOnline = () => setIsOnline(true);
		const handleOffline = () => setIsOnline(false);
		window.addEventListener("online", handleOnline);
		window.addEventListener("offline", handleOffline);
		return () => {
			window.removeEventListener("online", handleOnline);
			window.removeEventListener("offline", handleOffline);
		};
	}, []);
	return isOnline;
}
// src/components/OfflineIndicator.tsx
var OfflineIndicator = () => {
	if (!useOnlineStatus()) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		"aria-live": "polite",
		className: "no-print fixed bottom-14 md:bottom-4 left-4 right-4 sm:right-auto z-40 inline-flex items-center gap-2 rounded-xl bg-emerald-900 px-3.5 py-2 text-xs font-semibold text-white shadow-lg ring-1 ring-emerald-400/50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WifiOff, {
				className: "h-4 w-4 shrink-0 text-emerald-300",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "অফলাইন মোড — ফোন/পিসিতে স্বয়ংক্রিয়ভাবে সেভ হচ্ছে" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HardDrive, {
				className: "h-3.5 w-3.5 shrink-0 opacity-85 hidden sm:inline",
				"aria-hidden": "true"
			})
		]
	});
	return null;
};
// \0vite/preload-helper.js
var scriptRel = "modulepreload";
var assetsURL = function(dep) {
	return "/" + dep;
};
var seen = {};
var isCssPreloadUrl = function isCssPreloadUrl(url) {
	return url.pathname.endsWith(".css");
};
var preloadOnce = function preloadOnce(seen, href, preload) {
	if (href in seen) return seen[href];
	const promise = preload();
	if (!promise) {
		seen[href] = void 0;
		return;
	}
	const preloadPromise = promise.then(() => {
		seen[href] = void 0;
	}, (err) => {
		seen[href] = void 0;
		throw err;
	});
	seen[href] = preloadPromise;
	return preloadPromise;
};
var __vitePreload = function preload(baseModule, deps, importerUrl) {
	let promise = Promise.resolve();
	if (deps && deps.length > 0) {
		let preloadedHrefs;
		const cspNonceMeta = document.querySelector("meta[property=csp-nonce]");
		const cspNonce = cspNonceMeta?.nonce || cspNonceMeta?.getAttribute("nonce");
		function allSettled(promises) {
			return Promise.all(promises.map((p) => Promise.resolve(p).then((value) => ({
				status: "fulfilled",
				value
			}), (reason) => ({
				status: "rejected",
				reason
			}))));
		}
		function importMetaResolve(specifier) {
			if (import.meta.resolve) return new URL(import.meta.resolve(specifier));
			return new URL(
				specifier,
				/** #__KEEP__ */
				import.meta.url
			);
		}
		promise = allSettled(deps.map((depString) => {
			depString = assetsURL(depString, importerUrl);
			const dep = importMetaResolve(depString);
			const isCss = isCssPreloadUrl(dep);
			return preloadOnce(seen, dep.href, () => {
				if (preloadedHrefs === void 0) {
					preloadedHrefs = {
						all: /* @__PURE__ */ new Set(),
						styles: /* @__PURE__ */ new Set()
					};
					const links = document.getElementsByTagName("link");
					for (let i = links.length - 1; i >= 0; i--) {
						const link = links[i];
						preloadedHrefs.all.add(link.href);
						if (link.rel === "stylesheet") preloadedHrefs.styles.add(link.href);
					}
				}
				if ((isCss ? preloadedHrefs.styles : preloadedHrefs.all).has(dep.href)) return;
				const link = document.createElement("link");
				link.rel = isCss ? "stylesheet" : scriptRel;
				if (!isCss) link.as = "script";
				link.crossOrigin = "";
				link.href = dep.href;
				if (cspNonce) link.setAttribute("nonce", cspNonce);
				document.head.appendChild(link);
				if (isCss) return new Promise((res, rej) => {
					const handleSettle = (e) => {
						link.removeEventListener("load", handleSettle);
						link.removeEventListener("error", handleSettle);
						if (e.type === "error") rej(/* @__PURE__ */ new Error(`Unable to preload CSS for ${dep}`));
						else res(e);
					};
					link.addEventListener("load", handleSettle);
					link.addEventListener("error", handleSettle);
				});
			});
		}).filter((p) => p !== void 0));
	}
	function handlePreloadError(err) {
		const e = new Event("vite:preloadError", { cancelable: true });
		e.payload = err;
		window.dispatchEvent(e);
		if (!e.defaultPrevented) throw err;
	}
	return promise.then((res) => {
		for (const item of res || []) {
			if (item.status !== "rejected") continue;
			handlePreloadError(item.reason);
		}
		return baseModule().catch(handlePreloadError);
	});
};
// ../../@vite-plugin-pwa/virtual:pwa-register
var autoUpdateMode = "true";
var selfDestroying = "false";
var auto = autoUpdateMode === "true";
var autoDestroy = selfDestroying === "true";
function registerSW(options = {}) {
	const { immediate = false, onNeedReload, onNeedRefresh, onOfflineReady, onRegistered, onRegisteredSW, onRegisterError } = options;
	let wb;
	let registerPromise;
	let sendSkipWaitingMessage;
	const updateServiceWorker = async (_reloadPage = true) => {
		await registerPromise;
		if (!auto) sendSkipWaitingMessage?.();
	};
	async function register() {
		if ("serviceWorker" in navigator) {
			wb = await __vitePreload(async () => {
				const { Workbox } = await import("./workbox-window.prod.es5-CzJxx9q2.js");
				return { Workbox };
			}, []).then(({ Workbox }) => {
				return new Workbox("/sw.js", {
					scope: "/",
					type: "classic"
				});
			}).catch((e) => {
				onRegisterError?.(e);
			});
			if (!wb) return;
			sendSkipWaitingMessage = () => {
				wb?.messageSkipWaiting();
			};
			if (!autoDestroy) {
				if (auto) {
					wb.addEventListener("activated", (event) => {
						if (event.isUpdate || event.isExternal) {
							if (onNeedReload) onNeedReload();
							else window.location.reload();
						}
					});
					wb.addEventListener("installed", (event) => {
						if (!event.isUpdate) onOfflineReady?.();
					});
				} else {
					let onNeedRefreshCalled = false;
					const showSkipWaitingPrompt = () => {
						onNeedRefreshCalled = true;
						wb?.addEventListener("controlling", (event) => {
							if (event.isUpdate) {
								if (onNeedReload) onNeedReload();
								else window.location.reload();
							}
						});
						onNeedRefresh?.();
					};
					wb.addEventListener("installed", (event) => {
						if (typeof event.isUpdate === "undefined") {
							if (typeof event.isExternal !== "undefined") {
								if (event.isExternal) showSkipWaitingPrompt();
								else !onNeedRefreshCalled && onOfflineReady?.();
							} else !onNeedRefreshCalled && onOfflineReady?.();
						} else if (!event.isUpdate) onOfflineReady?.();
					});
					wb.addEventListener("waiting", showSkipWaitingPrompt);
				}
			}
			wb.register({ immediate }).then((r) => {
				if (onRegisteredSW) onRegisteredSW("/sw.js", r);
				else onRegistered?.(r);
			}).catch((e) => {
				onRegisterError?.(e);
			});
		}
	}
	registerPromise = register();
	return updateServiceWorker;
}
// src/utils/appUpdater.ts
var APP_VERSION = "5.0.0";
var RELOAD_GUARD_KEY = "pm_last_auto_reload_ms";
var CHECK_INTERVAL_MS = 18e4;
var swRegistration = null;
var reloadScheduled = false;
var initialized = false;
var listeners = /* @__PURE__ */ new Set();
function notify(status, message) {
	listeners.forEach((cb) => cb(status, message));
}
function subscribeAppUpdateStatus(cb) {
	listeners.add(cb);
	return () => {
		listeners.delete(cb);
	};
}
function canSafelyReloadNow(force = false) {
	try {
		const last = Number(window.sessionStorage.getItem(RELOAD_GUARD_KEY) || "0");
		if (!force && Date.now() - last < 15e3) return false;
		window.sessionStorage.setItem(RELOAD_GUARD_KEY, String(Date.now()));
		return true;
	} catch {
		return !reloadScheduled;
	}
}
async function clearRuntimeCachesAndReload(reason, force = false) {
	if (reloadScheduled) return;
	if (!canSafelyReloadNow(force)) return;
	reloadScheduled = true;
	notify("updating", reason);
	try {
		if (swRegistration) {
			await swRegistration.update();
			if (swRegistration.waiting) swRegistration.waiting.postMessage({ type: "SKIP_WAITING" });
		}
	} catch {}
	try {
		if ("caches" in window) {
			const keys = await window.caches.keys();
			await Promise.all(keys.map((k) => window.caches.delete(k)));
		}
	} catch {}
	window.setTimeout(() => {
		window.location.reload();
	}, 900);
}
async function checkForAppUpdateNow(manual = false) {
	if (typeof window === "undefined" || !navigator.onLine) {
		if (manual) notify("idle");
		return false;
	}
	if (manual) notify("checking", "নতুন আপডেট যাচাই করা হচ্ছে...");
	let updated = false;
	try {
		if (swRegistration) {
			await swRegistration.update();
			if (swRegistration.waiting) {
				swRegistration.waiting.postMessage({ type: "SKIP_WAITING" });
				updated = true;
			}
		}
	} catch {}
	try {
		const res = await fetch(`/version.json?t=${Date.now()}`, {
			cache: "no-store",
			headers: { "Cache-Control": "no-cache" }
		});
		if (res.ok) {
			const remote = await res.json();
			if (remote?.buildId && remote.buildId !== "5.0.0-mxr0wl0t") {
				updated = true;
				await clearRuntimeCachesAndReload(`নতুন ভার্সন (${remote.version || "5.0.0"}) পাওয়া গেছে — স্বয়ংক্রিয়ভাবে আপডেট হচ্ছে...`, manual);
				return true;
			}
		}
	} catch {}
	if (manual && !updated) {
		notify("up_to_date", `আপনি সর্বশেষ ভার্সন (v${APP_VERSION}) ব্যবহার করছেন`);
		window.setTimeout(() => notify("idle"), 3e3);
	}
	return updated;
}
function initAppAutoUpdater() {
	if (initialized || typeof window === "undefined") return;
	initialized = true;
	if ("serviceWorker" in navigator) {
		let hadController = Boolean(navigator.serviceWorker.controller);
		navigator.serviceWorker.addEventListener("controllerchange", () => {
			if (!hadController) {
				hadController = true;
				return;
			}
			if (!reloadScheduled && canSafelyReloadNow()) {
				reloadScheduled = true;
				notify("updating", "অ্যাপের নতুন আপডেট ইনস্টল হয়েছে — রিলোড হচ্ছে...");
				window.setTimeout(() => {
					window.location.reload();
				}, 1e3);
			}
		});
	}
	registerSW({
		immediate: true,
		onRegisteredSW(_swUrl, registration) {
			if (!registration) return;
			swRegistration = registration;
			if (registration.waiting) registration.waiting.postMessage({ type: "SKIP_WAITING" });
			registration.addEventListener("updatefound", () => {
				const installing = registration.installing;
				if (!installing) return;
				installing.addEventListener("statechange", () => {
					if (installing.state === "installed" && navigator.serviceWorker.controller) installing.postMessage({ type: "SKIP_WAITING" });
				});
			});
			window.setTimeout(() => {
				checkForAppUpdateNow(false);
			}, 400);
			window.setInterval(() => {
				if (navigator.onLine && document.visibilityState === "visible") checkForAppUpdateNow(false);
			}, CHECK_INTERVAL_MS);
		},
		onNeedRefresh() {
			clearRuntimeCachesAndReload("নতুন আপডেট পাওয়া গেছে — স্বয়ংক্রিয়ভাবে আপডেট হচ্ছে...");
		}
	});
	window.setTimeout(() => {
		checkForAppUpdateNow(false);
	}, 600);
	document.addEventListener("visibilitychange", () => {
		if (document.visibilityState === "visible" && navigator.onLine) checkForAppUpdateNow(false);
	});
	window.addEventListener("online", () => {
		checkForAppUpdateNow(false);
	});
}
// src/components/UpdateBanner.tsx
var UpdateBanner = () => {
	const [status, setStatus] = (0, import_react.useState)("idle");
	const [message, setMessage] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		return subscribeAppUpdateStatus((nextStatus, nextMsg) => {
			setStatus(nextStatus);
			setMessage(nextMsg || "");
		});
	}, []);
	if (status === "idle") return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		role: "status",
		"aria-live": "polite",
		className: `no-print fixed top-16 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold shadow-lg transition-all ${status === "up_to_date" ? "bg-emerald-700 text-white" : "bg-[#0F2922] text-emerald-50 ring-1 ring-emerald-400/50"}`,
		children: [status === "up_to_date" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, {
			className: "h-4 w-4 text-emerald-300 shrink-0",
			"aria-hidden": "true"
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RefreshCw, {
			className: "h-4 w-4 animate-spin text-emerald-300 shrink-0",
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: message })]
	});
};
// src/data/curriculum.ts
var CLASS_LEVELS = [
	"প্রাক-প্রাথমিক",
	"প্রথম শ্রেণি",
	"দ্বিতীয় শ্রেণি",
	"তৃতীয় শ্রেণি",
	"চতুর্থ শ্রেণি",
	"পঞ্চম শ্রেণি"
];
var DEFAULT_PROFILE = {
	name: "জুলফিকার রহমান",
	designation: "সহকারী শিক্ষক",
	school: "৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়",
	villagePost: "কোলা, মাড়িয়ালা",
	upazila: "আশাশুনি",
	district: "সাতক্ষীরা",
	phone: "০১৭৬৭৭৯২২৪৯",
	emisCode: ""
};
// src/utils/phoneStorage.ts
var DB_NAME = "PrimaryTeacherOfflineDB";
var DB_VERSION = 1;
var KV_STORE = "kv";
var HANDLE_STORE = "handles";
var APP_STORAGE_KEYS = [
	"teacher_profile_data",
	"students_list_v1",
	"evaluation_records_v1",
	"print_preferences_v1",
	"last_backup_at"
];
var LEGACY_NON_EXAM_KEYS = [
	"app_notices_v1",
	"app_feature_settings_v1",
	"last_seen_notices_count",
	"monthly_fln_records_v1",
	"teacher_forum_v1",
	"custom_lesson_plans_v1",
	"custom_lesson_plans_deleted_v1",
	"custom_questions_v1",
	"custom_questions_deleted_v1",
	"custom_book_notes_v1",
	"edu_videos_v1",
	"custom_portals_v1",
	"nctb_completed_parts_v1",
	"datewise_lp_overrides_v1",
	"annual_lp_selected_year_v1",
	"lesson_reminder_prefs_v1",
	"last_seen_lesson_reminder_date_v1",
	"custom_daily_stories_v1",
	"read_daily_stories_v1",
	"cocurricular_progress_v1",
	"school_club_members_v1",
	"school_club_activity_logs_v1",
	"english_learning_learned_v1",
	"continuous_attendance_records_v1",
	"school_routine_data_v1",
	"school_portal_data_v1"
];
function openOfflineDB() {
	return new Promise((resolve, reject) => {
		if (typeof indexedDB === "undefined") {
			reject(/* @__PURE__ */ new Error("IndexedDB unavailable"));
			return;
		}
		const req = indexedDB.open(DB_NAME, DB_VERSION);
		req.onupgradeneeded = () => {
			const db = req.result;
			if (!db.objectStoreNames.contains(KV_STORE)) db.createObjectStore(KV_STORE, { keyPath: "key" });
			if (!db.objectStoreNames.contains(HANDLE_STORE)) db.createObjectStore(HANDLE_STORE, { keyPath: "id" });
		};
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error || /* @__PURE__ */ new Error("Failed to open IndexedDB"));
	});
}
async function idbSetItem(key, rawJson) {
	try {
		const db = await openOfflineDB();
		await new Promise((resolve, reject) => {
			const tx = db.transaction(KV_STORE, "readwrite");
			tx.objectStore(KV_STORE).put({
				key,
				value: rawJson,
				updatedAt: Date.now()
			});
			tx.oncomplete = () => resolve();
			tx.onerror = () => reject(tx.error);
		});
		db.close();
	} catch {}
}
async function idbDeleteItems(keys) {
	try {
		const db = await openOfflineDB();
		await new Promise((resolve, reject) => {
			const tx = db.transaction(KV_STORE, "readwrite");
			const store = tx.objectStore(KV_STORE);
			for (const k of keys) store.delete(k);
			tx.oncomplete = () => resolve();
			tx.onerror = () => reject(tx.error);
		});
		db.close();
	} catch {}
}
async function idbGetAllItems() {
	try {
		const db = await openOfflineDB();
		const records = await new Promise((resolve, reject) => {
			const req = db.transaction(KV_STORE, "readonly").objectStore(KV_STORE).getAll();
			req.onsuccess = () => resolve(req.result || []);
			req.onerror = () => reject(req.error);
		});
		db.close();
		const map = {};
		for (const r of records) if (r && typeof r.key === "string" && typeof r.value === "string") map[r.key] = r.value;
		return map;
	} catch {
		return {};
	}
}
/**
* Hydrates localStorage from IndexedDB on boot and ensures any existing
* localStorage keys are mirrored into IndexedDB (phone default storage).
*/
async function hydratePhoneStorage() {
	if (typeof window === "undefined") return;
	try {
		if (navigator.storage?.persist) {
			if (!await navigator.storage.persisted()) await navigator.storage.persist();
		}
	} catch {}
	for (const oldKey of LEGACY_NON_EXAM_KEYS) try {
		window.localStorage.removeItem(oldKey);
	} catch {}
	idbDeleteItems([...LEGACY_NON_EXAM_KEYS]);
	const idbItems = await idbGetAllItems();
	for (const [key, value] of Object.entries(idbItems)) {
		if (key.startsWith("user_vault::")) continue;
		if (LEGACY_NON_EXAM_KEYS.includes(key)) continue;
		try {
			if (window.localStorage.getItem(key) === null) {
				window.localStorage.setItem(key, value);
				window.dispatchEvent(new CustomEvent("local-storage-sync", { detail: { key } }));
			}
		} catch {}
	}
	for (const key of APP_STORAGE_KEYS) try {
		const raw = window.localStorage.getItem(key);
		if (raw !== null && idbItems[key] !== raw) await idbSetItem(key, raw);
	} catch {}
}
// src/hooks/useLocalStorage.ts
function isPlainObject(val) {
	return val !== null && typeof val === "object" && !Array.isArray(val);
}
function normalizeStoredValue(parsed, initialValue) {
	if (Array.isArray(initialValue)) return Array.isArray(parsed) ? parsed : initialValue;
	if (isPlainObject(initialValue)) {
		if (!isPlainObject(parsed)) return initialValue;
		const merged = {
			...initialValue,
			...parsed
		};
		for (const [k, defVal] of Object.entries(initialValue)) {
			const parsedVal = parsed[k];
			if (Array.isArray(defVal)) merged[k] = Array.isArray(parsedVal) ? parsedVal : defVal;
			else if (isPlainObject(defVal)) merged[k] = isPlainObject(parsedVal) ? {
				...defVal,
				...parsedVal
			} : defVal;
		}
		return merged;
	}
	if (typeof initialValue === "number") return typeof parsed === "number" && Number.isFinite(parsed) ? parsed : initialValue;
	if (typeof initialValue === "boolean") return typeof parsed === "boolean" ? parsed : initialValue;
	if (typeof initialValue === "string") return typeof parsed === "string" ? parsed : initialValue;
	return parsed ?? initialValue;
}
function useLocalStorage(key, initialValue) {
	const initialRef = (0, import_react.useRef)(initialValue);
	initialRef.current = initialValue;
	const [storedValue, setStoredValue] = (0, import_react.useState)(() => {
		try {
			const item = window.localStorage.getItem(key);
			if (item === null) return initialValue;
			return normalizeStoredValue(JSON.parse(item), initialValue);
		} catch {
			return initialValue;
		}
	});
	const valueRef = (0, import_react.useRef)(storedValue);
	valueRef.current = storedValue;
	const setValue = (0, import_react.useCallback)((value) => {
		const nextValue = value instanceof Function ? value(valueRef.current) : value;
		valueRef.current = nextValue;
		setStoredValue(nextValue);
		let serialized = "";
		try {
			serialized = JSON.stringify(nextValue);
			window.localStorage.setItem(key, serialized);
		} catch {}
		if (serialized) idbSetItem(key, serialized);
		queueMicrotask(() => {
			window.dispatchEvent(new CustomEvent("local-storage-sync", { detail: { key } }));
		});
	}, [key]);
	(0, import_react.useEffect)(() => {
		const handleSync = (e) => {
			const customEvent = e;
			if (customEvent.detail?.key === key || customEvent.detail?.key === "*") try {
				const item = window.localStorage.getItem(key);
				const next = item !== null ? normalizeStoredValue(JSON.parse(item), initialRef.current) : initialRef.current;
				if (JSON.stringify(valueRef.current) === JSON.stringify(next)) return;
				valueRef.current = next;
				setStoredValue(next);
			} catch {}
		};
		window.addEventListener("local-storage-sync", handleSync);
		return () => window.removeEventListener("local-storage-sync", handleSync);
	}, [key]);
	return [storedValue, setValue];
}
// src/App.tsx
var loadEvaluation = () => __vitePreload(() => import("./EvaluationPage-BEhbxSeW.js"), __vite__mapDeps([0,1,2,3,4,5]));
var loadCertificates = () => __vitePreload(() => import("./CertificatesPage-BV9PZ8mp.js"), __vite__mapDeps([6,1,2,3,5]));
var loadStudents = () => __vitePreload(() => import("./StudentsPage-D8j4JwvT.js"), __vite__mapDeps([7,1,2,3,5,4]));
function isDynamicImportError(err) {
	const msg = err instanceof Error ? err.message : String(err || "");
	return msg.includes("Failed to fetch dynamically imported module") || msg.includes("Importing a module script failed") || msg.includes("Loading chunk") || msg.includes("error loading dynamically imported module");
}
function lazyWithRetry(loader) {
	return (0, import_react.lazy)(async () => {
		const retryDelays = [300, 800];
		let lastError;
		for (let attempt = 0; attempt <= retryDelays.length; attempt += 1) try {
			return await loader();
		} catch (err) {
			lastError = err;
			if (!isDynamicImportError(err) || attempt === retryDelays.length) break;
			await new Promise((resolve) => window.setTimeout(resolve, retryDelays[attempt]));
		}
		if (typeof window !== "undefined" && isDynamicImportError(lastError)) try {
			const key = "pm_chunk_reload_guard";
			const lastReload = Number(window.sessionStorage.getItem(key) || "0");
			if (Date.now() - lastReload > 15e3) {
				window.sessionStorage.setItem(key, String(Date.now()));
				window.location.reload();
				return new Promise(() => {});
			}
		} catch {}
		throw lastError;
	});
}
var EvaluationPage = lazyWithRetry(loadEvaluation);
var CertificatesPage = lazyWithRetry(loadCertificates);
var StudentsPage = lazyWithRetry(loadStudents);
var PREFETCH_MAP = {
	mark_entry: loadEvaluation,
	exam_results: loadEvaluation,
	merit_list: loadEvaluation,
	marksheet: loadEvaluation,
	students: loadStudents,
	admit_cards: loadStudents,
	seat_plan: loadStudents,
	certificate_general: loadCertificates,
	certificate_testimonial: loadCertificates,
	certificate_tc: loadCertificates
};
function RouteSkeleton() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-6xl px-4 sm:px-6 pt-6 space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-16 rounded-2xl bg-white border border-slate-200 animate-pulse" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-64 rounded-2xl bg-white border border-slate-200 animate-pulse" })]
	});
}
function App() {
	const [route, setRoute] = (0, import_react.useState)(() => {
		const raw = window.location.hash.replace("#", "");
		return raw && (raw === "home" || PREFETCH_MAP[raw]) ? raw : "home";
	});
	const [profile, setProfile] = useLocalStorage("teacher_profile_data", DEFAULT_PROFILE);
	const [profileModalOpen, setProfileModalOpen] = (0, import_react.useState)(false);
	const [desktopModalOpen, setDesktopModalOpen] = (0, import_react.useState)(false);
	const [printReady, setPrintReady] = (0, import_react.useState)(false);
	const handleSaveProfile = (0, import_react.useCallback)((nextProfile) => {
		setProfile(nextProfile);
	}, [setProfile]);
	(0, import_react.useEffect)(() => {
		const onHashChange = () => {
			const raw = window.location.hash.replace("#", "");
			setRoute(raw && (raw === "home" || PREFETCH_MAP[raw]) ? raw : "home");
			setPrintReady(false);
		};
		window.addEventListener("hashchange", onHashChange);
		return () => window.removeEventListener("hashchange", onHashChange);
	}, []);
	(0, import_react.useEffect)(() => {
		const loaders = [
			loadEvaluation,
			loadCertificates,
			loadStudents
		];
		let cancelled = false;
		const timer = window.setTimeout(async () => {
			for (const loader of loaders) {
				if (cancelled) break;
				await loader().catch(() => {});
				await new Promise((resolve) => window.setTimeout(resolve, 120));
			}
		}, 1500);
		return () => {
			cancelled = true;
			window.clearTimeout(timer);
		};
	}, []);
	const handleNavigate = (0, import_react.useCallback)((nextRoute) => {
		setPrintReady(false);
		setRoute(nextRoute);
		window.location.hash = nextRoute === "home" ? "" : nextRoute;
		window.scrollTo({
			top: 0,
			behavior: "instant"
		});
	}, []);
	const handlePrefetch = (0, import_react.useCallback)((target) => {
		const loader = PREFETCH_MAP[target];
		if (loader) loader().catch(() => {});
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen flex flex-col bg-[#F6F7F4] text-slate-900",
		children: [
			!printReady && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
				currentRoute: route,
				onNavigate: handleNavigate,
				onPrefetch: handlePrefetch,
				onOpenProfile: () => setProfileModalOpen(true),
				onOpenDesktopLink: () => setDesktopModalOpen(true)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
				className: "flex-1",
				children: route === "home" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HomeDashboard, {
					profile,
					onNavigate: handleNavigate,
					onPrefetch: handlePrefetch,
					onOpenProfile: () => setProfileModalOpen(true),
					onOpenDesktopLink: () => setDesktopModalOpen(true)
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Suspense, {
					fallback: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RouteSkeleton, {}),
					children: [
						(route === "mark_entry" || route === "exam_results" || route === "merit_list" || route === "marksheet") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EvaluationPage, {
							profile,
							onNavigate: handleNavigate,
							initialWorkspace: route === "exam_results" ? "results" : route === "merit_list" ? "merit" : route === "marksheet" ? "marksheet" : "continuous"
						}, route),
						(route === "certificate_general" || route === "certificate_testimonial" || route === "certificate_tc") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CertificatesPage, {
							profile,
							onNavigate: handleNavigate,
							initialCertType: route === "certificate_testimonial" ? "testimonial" : route === "certificate_tc" ? "tc" : "general",
							printReady,
							onTogglePrintReady: () => setPrintReady((v) => !v)
						}, route),
						(route === "students" || route === "admit_cards" || route === "seat_plan") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StudentsPage, {
							profile,
							onNavigate: handleNavigate,
							initialViewMode: route === "admit_cards" ? "admit_cards" : route === "seat_plan" ? "seat_plan" : "register"
						}, route)
					]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProfileModal, {
				isOpen: profileModalOpen,
				onClose: () => setProfileModalOpen(false),
				profile,
				onSave: handleSaveProfile
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DesktopLinkModal, {
				isOpen: desktopModalOpen,
				onClose: () => setDesktopModalOpen(false)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(UpdateBanner, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfflineIndicator, {})
		]
	});
}
// src/components/ErrorBoundary.tsx
var ErrorBoundary = class extends import_react.Component {
	constructor(props) {
		super(props);
		this.handleReload = async () => {
			try {
				if ("caches" in window) {
					const keys = await window.caches.keys();
					await Promise.all(keys.map((k) => window.caches.delete(k)));
				}
			} catch {}
			window.location.reload();
		};
		this.state = {
			hasError: false,
			errorMessage: ""
		};
	}
	static getDerivedStateFromError(error) {
		return {
			hasError: true,
			errorMessage: error?.message || "অপ্রত্যাশিত ত্রুটি ঘটেছে।"
		};
	}
	componentDidCatch(error, info) {
		console.error("Application ErrorBoundary:", error, info);
		const msg = error?.message || "";
		if ((msg.includes("Failed to fetch dynamically imported module") || msg.includes("Importing a module script failed") || msg.includes("Loading chunk") || msg.includes("error loading dynamically imported module")) && typeof window !== "undefined") try {
			const guardKey = "pm_eb_chunk_reload_ms";
			const last = Number(window.sessionStorage.getItem(guardKey) || "0");
			if (Date.now() - last > 15e3) {
				window.sessionStorage.setItem(guardKey, String(Date.now()));
				window.location.reload();
			}
		} catch {}
	}
	render() {
		if (this.state.hasError) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-screen flex items-center justify-center bg-[#F6F7F4] p-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-md w-full rounded-2xl border border-rose-200 bg-white p-6 shadow-sm space-y-4 text-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose-50 text-rose-600",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "h-6 w-6" })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-lg font-bold text-slate-900",
						children: "সাময়িক সমস্যা হয়েছে"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs sm:text-sm text-slate-600 leading-relaxed",
						children: "অ্যাপটি পুনরায় লোড করলে সমস্যার সমাধান হয়ে যাবে। আপনার সংরক্ষিত ডাটা নিরাপদ রয়েছে।"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => void this.handleReload(),
						className: "inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "পুনরায় চালু করুন" })]
					})
				]
			})
		});
		return this.props.children;
	}
};
// src/main.tsx
initAppAutoUpdater();
hydratePhoneStorage();
(0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ErrorBoundary, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {}) }));
export { calculateNctbPrimaryGrade as a, getSubjectPassMarks as c, GOVT_MONOGRAM_SRC as d, OfficialA4Letterhead as f, calculateGpaGrade as i, toBanglaDigit as l, CLASS_LEVELS as n, downloadJsonFile as o, OfficialWatermark as p, __vitePreload as r, getFormattedBanglaDate as s, useLocalStorage as t, DPE_LOGO_SRC as u };
