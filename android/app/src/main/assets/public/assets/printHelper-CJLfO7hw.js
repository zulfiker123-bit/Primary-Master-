const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/jspdf.es.min-CQb0WQ8B.js","assets/rolldown-runtime-SbdDWaPq.js","assets/index-N3Wr2xxv.js","assets/vendor-react-CVQ4gMeL.js","assets/vendor-ui-CEYkt3AX.js","assets/index-Dn-nW4ao.css","assets/html2canvas-D-Mx8oDP.js"])))=>i.map(i=>d[i]);
import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { i as getPrintPreferences, r as buildCustomPrintFontCss } from "./PageShell-IXrDXyRz.js";
import { n as __vitePreload } from "./index-N3Wr2xxv.js";
// src/utils/pdfExport.ts
/**
* Lazy-loaded A4 PDF exporter using html2canvas + jspdf.
* Enforces exact A4 dimensions (210x297mm portrait or 297x210mm landscape)
* with Zero margins (0mm) cleanly rendered across pages, plus single-page
* full-bleed fitting for Landscape certificates/TCs.
*/
var colorCanvasCtx = null;
var UNSUPPORTED_COLOR_FN_RE = /(oklch|oklab|color-mix|light-dark|\bcolor|\blab|\blch|\bhwb)\s*\(/i;
function isUnsupportedColorStr(val) {
	return Boolean(val && UNSUPPORTED_COLOR_FN_RE.test(val));
}
function normalizeColorToRgb(colorStr, fallback = "#1e293b") {
	if (!colorStr) return fallback;
	if (!isUnsupportedColorStr(colorStr)) return colorStr;
	try {
		if (!colorCanvasCtx && typeof document !== "undefined") {
			const c = document.createElement("canvas");
			c.width = 1;
			c.height = 1;
			colorCanvasCtx = c.getContext("2d");
		}
		if (colorCanvasCtx) {
			colorCanvasCtx.fillStyle = "#010203";
			colorCanvasCtx.fillStyle = colorStr;
			const converted = colorCanvasCtx.fillStyle;
			if (converted && converted !== "#010203" && !isUnsupportedColorStr(converted)) return converted;
			colorCanvasCtx.fillStyle = "#fefefe";
			colorCanvasCtx.fillStyle = colorStr;
			const converted2 = colorCanvasCtx.fillStyle;
			if (converted2 && converted2 !== "#fefefe" && !isUnsupportedColorStr(converted2)) return converted2;
		}
	} catch {}
	if (colorStr.toLowerCase().includes("transparent") || colorStr.includes("/ 0)")) return "rgba(0, 0, 0, 0)";
	return fallback;
}
function resolveCssVarsInString(input, rootStyles) {
	if (!rootStyles || !input.includes("var(")) return input;
	let result = input;
	for (let pass = 0; pass < 4 && result.includes("var("); pass += 1) result = result.replace(/var\(\s*(--[a-zA-Z0-9_-]+)\s*(?:,\s*([^()]+))?\)/g, (_match, varName, fallbackVal) => {
		const resolved = rootStyles.getPropertyValue(varName).trim();
		if (resolved) return resolved;
		return fallbackVal ? fallbackVal.trim() : "transparent";
	});
	return result;
}
/**
* Finds and replaces every balanced function call matching `oklch(...)`, `oklab(...)`,
* `color-mix(...)`, `light-dark(...)`, or `color(...)` — even with nested `var(...)`
* parentheses inside — with its Canvas-resolved sRGB/RGBA value.
*/
function sanitizeCssTextColors(cssText, rootStyles = null) {
	if (!cssText || !isUnsupportedColorStr(cssText)) return cssText;
	const fnNames = [
		"color-mix(",
		"light-dark(",
		"oklch(",
		"oklab(",
		"color(",
		"lch(",
		"lab(",
		"hwb("
	];
	let out = "";
	let i = 0;
	while (i < cssText.length) {
		const lowerSlice = cssText.slice(i, i + 12).toLowerCase();
		const matchedFn = fnNames.find((fn) => {
			if (!lowerSlice.startsWith(fn)) return false;
			if (i > 0 && /[a-zA-Z0-9_-]/.test(cssText[i - 1])) return false;
			return true;
		});
		if (!matchedFn) {
			out += cssText[i];
			i += 1;
			continue;
		}
		let depth = 0;
		let end = i + matchedFn.length - 1;
		while (end < cssText.length) {
			if (cssText[end] === "(") depth += 1;
			else if (cssText[end] === ")") {
				depth -= 1;
				if (depth === 0) {
					end += 1;
					break;
				}
			}
			end += 1;
		}
		const fullCall = resolveCssVarsInString(cssText.slice(i, end), rootStyles);
		out += normalizeColorToRgb(fullCall, matchedFn === "color-mix(" ? "rgba(0, 0, 0, 0.04)" : "transparent");
		i = end;
	}
	return out;
}
var SINGLE_COLOR_PROPS = [
	{
		js: "color",
		css: "color"
	},
	{
		js: "backgroundColor",
		css: "background-color"
	},
	{
		js: "borderTopColor",
		css: "border-top-color"
	},
	{
		js: "borderRightColor",
		css: "border-right-color"
	},
	{
		js: "borderBottomColor",
		css: "border-bottom-color"
	},
	{
		js: "borderLeftColor",
		css: "border-left-color"
	},
	{
		js: "outlineColor",
		css: "outline-color"
	},
	{
		js: "textDecorationColor",
		css: "text-decoration-color"
	},
	{
		js: "webkitTextStrokeColor",
		css: "-webkit-text-stroke-color"
	},
	{
		js: "caretColor",
		css: "caret-color"
	},
	{
		js: "columnRuleColor",
		css: "column-rule-color"
	},
	{
		js: "fill",
		css: "fill"
	},
	{
		js: "stroke",
		css: "stroke"
	}
];
function sanitizeClonedStylesForHtml2Canvas(clonedDoc, clonedRoot, orientation, marginMm, fitSinglePage = false) {
	const win = clonedDoc.defaultView;
	const rootComputed = win ? win.getComputedStyle(clonedDoc.documentElement) : null;
	const isPreserveCardScale = clonedRoot.classList.contains("preserve-card-scale");
	const prefs = getPrintPreferences();
	const customFontCss = buildCustomPrintFontCss(prefs);
	if (customFontCss) {
		const prefStyle = clonedDoc.createElement("style");
		prefStyle.textContent = customFontCss;
		clonedDoc.head.appendChild(prefStyle);
	}
	if (!isPreserveCardScale) {
		const monoStyle = clonedDoc.createElement("style");
		monoStyle.textContent = `
      .print-only-sheet:not(.preserve-card-scale),
      .a4-paper-sheet:not(.preserve-card-scale),
      .a4-landscape-sheet:not(.preserve-card-scale) {
        background-color: #ffffff !important;
        color: #000000 !important;
      }
      .print-only-sheet:not(.preserve-card-scale) *:not(img),
      .a4-paper-sheet:not(.preserve-card-scale) *:not(img),
      .a4-landscape-sheet:not(.preserve-card-scale) *:not(img) {
        color: #000000 !important;
        background-color: transparent !important;
        background-image: none !important;
        box-shadow: none !important;
        text-shadow: none !important;
        border-color: #111827 !important;
      }
      .print-only-sheet:not(.preserve-card-scale) thead th,
      .print-only-sheet:not(.preserve-card-scale) thead td,
      .print-only-sheet:not(.preserve-card-scale) tfoot th,
      .print-only-sheet:not(.preserve-card-scale) tfoot td,
      .a4-paper-sheet:not(.preserve-card-scale) thead th,
      .a4-paper-sheet:not(.preserve-card-scale) tfoot td {
        background-color: rgba(0, 0, 0, 0.045) !important;
      }
      .print-only-sheet:not(.preserve-card-scale) svg path[fill]:not([fill="none"]),
      .print-only-sheet:not(.preserve-card-scale) svg circle[fill]:not([fill="none"]),
      .print-only-sheet:not(.preserve-card-scale) svg rect[fill]:not([fill="none"]) {
        fill: #000000 !important;
      }
      .print-only-sheet:not(.preserve-card-scale) svg *[stroke]:not([stroke="none"]) {
        stroke: #000000 !important;
      }
      .official-watermark {
        opacity: 0.08 !important;
      }
      .official-logo,
      .official-watermark img,
      img {
        filter: none !important;
      }
    `;
		clonedDoc.head.appendChild(monoStyle);
	}
	clonedRoot.querySelectorAll(".no-print").forEach((node) => {
		node.style.display = "none";
	});
	const pageWidthMm = orientation === "landscape" ? 297 : 210;
	const pageHeightMm = orientation === "landscape" ? 210 : 297;
	const usableWidthMm = pageWidthMm - marginMm * 2;
	const usableHeightMm = pageHeightMm - marginMm * 2;
	const targetContentWidthPx = Math.round(usableWidthMm / 25.4 * 96);
	const targetContentHeightPx = Math.round(usableHeightMm / 25.4 * 96);
	clonedDoc.body.style.fontFamily = "'Kalpurush', 'Plus Jakarta Sans', system-ui, sans-serif";
	clonedRoot.style.fontFamily = "'Kalpurush', 'Plus Jakarta Sans', system-ui, sans-serif";
	clonedRoot.style.boxSizing = "border-box";
	clonedRoot.style.width = `${targetContentWidthPx}px`;
	clonedRoot.style.maxWidth = `${targetContentWidthPx}px`;
	if (fitSinglePage) {
		clonedRoot.style.height = `${targetContentHeightPx}px`;
		clonedRoot.style.minHeight = `${targetContentHeightPx}px`;
		clonedRoot.style.maxHeight = `${targetContentHeightPx}px`;
		clonedRoot.style.overflow = "hidden";
		clonedRoot.style.padding = "0";
	} else {
		clonedRoot.style.minHeight = "auto";
		clonedRoot.style.overflow = "visible";
		clonedRoot.style.padding = isPreserveCardScale ? "12px" : marginMm > 0 ? "8px 12px" : "18px 22px";
	}
	clonedRoot.style.margin = "0";
	clonedRoot.style.backgroundColor = "#ffffff";
	clonedRoot.style.boxShadow = "none";
	clonedRoot.style.borderRadius = "0";
	if (clonedRoot.classList.contains("print-only-sheet") || clonedRoot.classList.contains("a4-paper-sheet") || clonedRoot.classList.contains("a4-landscape-sheet")) clonedRoot.style.border = "none";
	clonedRoot.querySelectorAll(".overflow-x-auto, .max-h-72, .max-h-\\[92vh\\], .max-h-\\[94vh\\]").forEach((wrapper) => {
		wrapper.style.overflow = "visible";
		wrapper.style.maxHeight = "none";
	});
	if (win) {
		const targets = [
			clonedDoc.documentElement,
			clonedDoc.body,
			clonedRoot,
			...Array.from(clonedRoot.querySelectorAll("*"))
		].filter(Boolean);
		for (const el of targets) {
			const inlineStyleAttr = el.getAttribute("style");
			if (inlineStyleAttr && isUnsupportedColorStr(inlineStyleAttr)) el.setAttribute("style", sanitizeCssTextColors(inlineStyleAttr, rootComputed));
			const cs = win.getComputedStyle(el);
			if (!isPreserveCardScale && el !== clonedDoc.documentElement && el !== clonedDoc.body && el !== clonedRoot) {
				if (el.tagName !== "IMG") {
					const isTableBannerCell = (el.tagName === "TH" || el.tagName === "TD") && Boolean(el.closest("thead, tfoot"));
					el.style.setProperty("color", "#000000", "important");
					el.style.setProperty("background-color", isTableBannerCell ? "rgba(0, 0, 0, 0.045)" : "transparent", "important");
					el.style.setProperty("background-image", "none", "important");
					el.style.setProperty("box-shadow", "none", "important");
					el.style.setProperty("text-shadow", "none", "important");
					el.style.setProperty("border-color", "#111827", "important");
					if (el instanceof SVGElement) {
						if (cs.fill && cs.fill !== "none") el.style.setProperty("fill", "#000000", "important");
						if (cs.stroke && cs.stroke !== "none") el.style.setProperty("stroke", "#000000", "important");
					}
				}
				continue;
			}
			for (const { js, css } of SINGLE_COLOR_PROPS) {
				const val = cs[js];
				if (val && isUnsupportedColorStr(val)) {
					const fallback = css === "color" ? "#000000" : "transparent";
					el.style.setProperty(css, normalizeColorToRgb(val, fallback), "important");
				}
			}
			if (cs.webkitTextStrokeColor && isUnsupportedColorStr(cs.webkitTextStrokeColor)) el.style.setProperty("-webkit-text-stroke-color", normalizeColorToRgb(cs.webkitTextStrokeColor, "#000000"), "important");
			if (cs.backgroundImage && isUnsupportedColorStr(cs.backgroundImage)) {
				const cleaned = sanitizeCssTextColors(cs.backgroundImage, rootComputed);
				el.style.setProperty("background-image", isUnsupportedColorStr(cleaned) ? "none" : cleaned, "important");
			}
			if (cs.boxShadow && isUnsupportedColorStr(cs.boxShadow)) {
				const cleaned = sanitizeCssTextColors(cs.boxShadow, rootComputed);
				el.style.setProperty("box-shadow", isUnsupportedColorStr(cleaned) ? "none" : cleaned, "important");
			}
			if (cs.textShadow && isUnsupportedColorStr(cs.textShadow)) {
				const cleaned = sanitizeCssTextColors(cs.textShadow, rootComputed);
				el.style.setProperty("text-shadow", isUnsupportedColorStr(cleaned) ? "none" : cleaned, "important");
			}
			if (cs.listStyleImage && isUnsupportedColorStr(cs.listStyleImage)) el.style.setProperty("list-style-image", "none", "important");
		}
	}
	clonedDoc.querySelectorAll("link[rel=\"stylesheet\"]").forEach((linkEl) => {
		try {
			const sheet = linkEl.sheet;
			if (!sheet) return;
			const rules = sheet.cssRules;
			let rawCss = "";
			for (let r = 0; r < rules.length; r += 1) rawCss += rules[r].cssText + "\n";
			if (isUnsupportedColorStr(rawCss)) {
				const replacement = clonedDoc.createElement("style");
				replacement.textContent = sanitizeCssTextColors(rawCss, rootComputed);
				linkEl.parentNode?.insertBefore(replacement, linkEl);
				linkEl.remove();
			}
		} catch {}
	});
	clonedDoc.querySelectorAll("style").forEach((styleEl) => {
		const css = styleEl.textContent || "";
		if (isUnsupportedColorStr(css)) styleEl.textContent = sanitizeCssTextColors(css, rootComputed);
	});
}
async function exportElementToA4Pdf(element, filename, options = {}) {
	const prefs = getPrintPreferences();
	const orientation = options.orientation || "portrait";
	const marginMm = options.marginMm ?? prefs.marginMm;
	const fitSinglePage = Boolean(options.fitSinglePage);
	const pageWidthMm = orientation === "landscape" ? 297 : 210;
	const pageHeightMm = orientation === "landscape" ? 210 : 297;
	const usableWidthMm = pageWidthMm - marginMm * 2;
	const usableHeightMm = pageHeightMm - marginMm * 2;
	const targetContentWidthPx = Math.round(usableWidthMm / 25.4 * 96);
	const [{ jsPDF }, html2canvasModule] = await Promise.all([__vitePreload(() => import("./jspdf.es.min-CQb0WQ8B.js").then((n) => n.t), __vite__mapDeps([0,1,2,3,4,5])), __vitePreload(() => import("./html2canvas-D-Mx8oDP.js").then((m) => /* @__PURE__ */ __toESM(m.default, 1)), __vite__mapDeps([6,1]))]);
	const html2canvas = html2canvasModule.default;
	if (document.fonts?.ready) await document.fonts.ready;
	const canvas = await html2canvas(element, {
		scale: 2,
		useCORS: true,
		backgroundColor: "#ffffff",
		logging: false,
		windowWidth: targetContentWidthPx,
		onclone: (clonedDoc, clonedEl) => {
			sanitizeClonedStylesForHtml2Canvas(clonedDoc, clonedEl, orientation, marginMm, fitSinglePage);
		}
	});
	const pdf = new jsPDF({
		orientation,
		unit: "mm",
		format: "a4",
		compress: true
	});
	if (fitSinglePage) {
		const imgData = canvas.toDataURL("image/jpeg", .96);
		pdf.addImage(imgData, "JPEG", marginMm, marginMm, usableWidthMm, usableHeightMm, void 0, "FAST");
		const safeName = filename.endsWith(".pdf") ? filename : `${filename}.pdf`;
		pdf.save(safeName);
		return;
	}
	const pageSliceHeightPx = Math.max(1, Math.floor(usableHeightMm / usableWidthMm * canvas.width));
	let renderedY = 0;
	let pageIndex = 0;
	while (renderedY < canvas.height) {
		const sliceHeightPx = Math.min(pageSliceHeightPx, canvas.height - renderedY);
		const sliceCanvas = document.createElement("canvas");
		sliceCanvas.width = canvas.width;
		sliceCanvas.height = sliceHeightPx;
		const ctx = sliceCanvas.getContext("2d");
		if (ctx) {
			ctx.fillStyle = "#ffffff";
			ctx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
			ctx.drawImage(canvas, 0, renderedY, canvas.width, sliceHeightPx, 0, 0, canvas.width, sliceHeightPx);
		}
		const sliceData = sliceCanvas.toDataURL("image/jpeg", .96);
		const sliceHeightMm = sliceHeightPx * usableWidthMm / canvas.width;
		if (pageIndex > 0) pdf.addPage("a4", orientation);
		pdf.addImage(sliceData, "JPEG", marginMm, marginMm, usableWidthMm, sliceHeightMm, void 0, "FAST");
		renderedY += sliceHeightPx;
		pageIndex += 1;
	}
	const safeName = filename.endsWith(".pdf") ? filename : `${filename}.pdf`;
	pdf.save(safeName);
}
// src/utils/printHelper.ts
function emitPrintStatus(detail) {
	if (typeof window === "undefined") return;
	window.dispatchEvent(new CustomEvent("app-print-status", { detail }));
}
function applyDynamicA4PrintStyle(orientation, prefs, marginMm, fitSinglePage = false) {
	if (typeof document === "undefined") return;
	const styleId = "dynamic-a4-narrow-print-page";
	let styleEl = document.getElementById(styleId);
	if (!styleEl) {
		styleEl = document.createElement("style");
		styleEl.id = styleId;
		document.head.appendChild(styleEl);
	}
	const pageW = orientation === "landscape" ? "297mm" : "210mm";
	const pageH = orientation === "landscape" ? "210mm" : "297mm";
	const customFontCss = buildCustomPrintFontCss(prefs);
	styleEl.textContent = `
    ${customFontCss}
    @media print {
      @page {
        size: A4 ${orientation};
        margin: ${marginMm}mm !important;
      }
      html, body {
        margin: 0 !important;
        padding: 0 !important;
        ${fitSinglePage ? `width: ${pageW} !important; height: ${pageH} !important; overflow: hidden !important;` : ""}
      }
    }
  `;
}
function findPrintableElement(explicit) {
	if (explicit) return explicit;
	if (typeof document === "undefined") return null;
	const landscapeSheets = Array.from(document.querySelectorAll(".a4-landscape-sheet")).filter((el) => el.offsetParent !== null);
	if (landscapeSheets.length > 0) return landscapeSheets[landscapeSheets.length - 1];
	const a4Sheets = Array.from(document.querySelectorAll(".a4-paper-sheet")).filter((el) => el.offsetParent !== null);
	if (a4Sheets.length > 0) return a4Sheets[a4Sheets.length - 1];
	const printSheets = Array.from(document.querySelectorAll(".print-only-sheet")).filter((el) => el.offsetParent !== null);
	if (printSheets.length > 0) return printSheets[printSheets.length - 1];
	return document.querySelector("main") || document.body;
}
/**
* Triggers native browser printing using user-configured A4 Margin (mm) & Font Size;
* if blocked by a sandboxed iframe or unsupported WebView, falls back to downloading PDF.
*/
async function triggerSmartPrint(options = {}) {
	if (typeof window === "undefined") return;
	const prefs = getPrintPreferences();
	const orientation = options.orientation || "portrait";
	const marginMm = options.marginMm ?? prefs.marginMm;
	const fitSinglePage = Boolean(options.fitSinglePage);
	applyDynamicA4PrintStyle(orientation, prefs, marginMm, fitSinglePage);
	let beforePrintFired = false;
	const onBeforePrint = () => {
		beforePrintFired = true;
	};
	window.addEventListener("beforeprint", onBeforePrint, { once: true });
	try {
		window.print();
	} catch {
		beforePrintFired = false;
	}
	await new Promise((resolve) => setTimeout(resolve, 220));
	window.removeEventListener("beforeprint", onBeforePrint);
	if (beforePrintFired) return;
	const targetEl = findPrintableElement(options.element);
	if (!targetEl) {
		emitPrintStatus({
			state: "error",
			message: "প্রিন্ট করার জন্য কোনো ডকুমেন্ট পাওয়া যায়নি।"
		});
		return;
	}
	emitPrintStatus({
		state: "loading",
		message: `A4 (মার্জিন: ${marginMm} মিমি) প্রিন্ট PDF প্রস্তুত হচ্ছে...`
	});
	try {
		await exportElementToA4Pdf(targetEl, options.filename || `print-a4-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}`, {
			orientation,
			marginMm,
			fitSinglePage
		});
		emitPrintStatus({
			state: "success",
			message: `ডকুমেন্টটি স্বয়ংক্রিয়ভাবে A4 সাইজে (${marginMm} মিমি মার্জিন) প্রিন্ট-রেডি PDF হিসেবে সেভ হয়েছে।`
		});
	} catch {
		emitPrintStatus({
			state: "error",
			message: "প্রিন্ট ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে পেজটি আলাদা ব্রাউজার ট্যাবে খুলে Ctrl+P চাপুন।"
		});
	}
}
export { exportElementToA4Pdf as n, triggerSmartPrint as t };
