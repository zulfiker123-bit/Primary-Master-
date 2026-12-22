const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/jspdf.es.min-QfyErH1R.js","assets/rolldown-runtime-nwr4M8im.js","assets/index-BzaShOrQ.js","assets/vendor-react-CKX9jmRI.js","assets/vendor-ui-DqsLE8sb.js","assets/index-CUxScWwA.css","assets/html2canvas-BvqtmDk3.js","assets/deviceDownload-CJzS7zCc.js"])))=>i.map(i=>d[i]);
import { r as __toESM } from "./rolldown-runtime-nwr4M8im.js";
import { A as Capacitor, D as __vitePreload } from "./index-BzaShOrQ.js";
import { i as getPrintPreferences, r as buildCustomPrintFontCss } from "./PageShell-Co4Jloln.js";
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
      .official-watermark:not(.certificate-watermark) {
        opacity: 0.08 !important;
      }
      .certificate-watermark {
        opacity: 0.18 !important;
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
	clonedDoc.body.style.fontFamily = "'Shonar Bangla', 'Noto Serif Bengali', 'Kalpurush', 'Plus Jakarta Sans', system-ui, sans-serif";
	clonedRoot.style.fontFamily = "'Shonar Bangla', 'Noto Serif Bengali', 'Kalpurush', 'Plus Jakarta Sans', system-ui, sans-serif";
	clonedRoot.style.boxSizing = "border-box";
	clonedRoot.style.width = `${targetContentWidthPx}px`;
	clonedRoot.style.maxWidth = `${targetContentWidthPx}px`;
	if (fitSinglePage) {
		clonedRoot.style.height = `${targetContentHeightPx}px`;
		clonedRoot.style.minHeight = `${targetContentHeightPx}px`;
		clonedRoot.style.maxHeight = `${targetContentHeightPx}px`;
		clonedRoot.style.overflow = "hidden";
		clonedRoot.style.padding = marginMm === 0 ? "4px" : "0";
	} else {
		clonedRoot.style.minHeight = "auto";
		clonedRoot.style.overflow = "visible";
		clonedRoot.style.padding = isPreserveCardScale ? marginMm > 0 ? "2px" : "10px" : marginMm > 0 ? "10px 12px" : "18px 22px";
	}
	clonedRoot.style.margin = "0";
	clonedRoot.style.backgroundColor = "#ffffff";
	clonedRoot.style.boxShadow = "none";
	clonedRoot.style.borderRadius = "0";
	if (clonedRoot.classList.contains("print-only-sheet") || clonedRoot.classList.contains("a4-paper-sheet") || clonedRoot.classList.contains("a4-landscape-sheet")) clonedRoot.style.border = "none";
	clonedRoot.style.maxHeight = fitSinglePage ? clonedRoot.style.maxHeight : "none";
	if (!fitSinglePage && (clonedRoot.classList.contains("max-h-72") || clonedRoot.classList.contains("max-h-[92vh]") || clonedRoot.classList.contains("max-h-[94vh]") || clonedRoot.classList.contains("overflow-y-auto") || clonedRoot.classList.contains("overflow-x-auto"))) {
		clonedRoot.style.overflow = "visible";
		clonedRoot.style.maxHeight = "none";
	}
	clonedRoot.querySelectorAll(".overflow-x-auto, .overflow-y-auto, .max-h-72, .max-h-\\[92vh\\], .max-h-\\[94vh\\]").forEach((wrapper) => {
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
function appendCanvasSlicesToPdf(pdf, canvas, orientation, marginMm, usableWidthMm, usableHeightMm, startOnNewPage) {
	const pageSliceHeightPx = Math.max(1, Math.floor(usableHeightMm / usableWidthMm * canvas.width));
	let renderedY = 0;
	let localPageIdx = 0;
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
		const sliceData = sliceCanvas.toDataURL("image/jpeg", .95);
		const sliceHeightMm = sliceHeightPx * usableWidthMm / canvas.width;
		if (startOnNewPage || localPageIdx > 0) pdf.addPage("a4", orientation);
		pdf.addImage(sliceData, "JPEG", marginMm, marginMm, usableWidthMm, sliceHeightMm, void 0, "FAST");
		renderedY += sliceHeightPx;
		localPageIdx += 1;
	}
	return localPageIdx > 0;
}
async function captureStagedElementCanvas(html2canvas, sourceEl, orientation, marginMm, fitSinglePage, preserveCardScaleParent = false) {
	const pageWidthMm = orientation === "landscape" ? 297 : 210;
	const pageHeightMm = orientation === "landscape" ? 210 : 297;
	const usableWidthMm = pageWidthMm - marginMm * 2;
	const usableHeightMm = pageHeightMm - marginMm * 2;
	const targetContentWidthPx = Math.max(320, Math.round(usableWidthMm / 25.4 * 96));
	const targetContentHeightPx = Math.max(320, Math.round(usableHeightMm / 25.4 * 96));
	const stage = document.createElement("div");
	stage.style.position = "fixed";
	stage.style.left = "-14000px";
	stage.style.top = "0";
	stage.style.width = `${targetContentWidthPx}px`;
	stage.style.margin = "0";
	stage.style.padding = "0";
	stage.style.backgroundColor = "#ffffff";
	stage.style.zIndex = "-1";
	stage.style.pointerEvents = "none";
	stage.style.opacity = "1";
	const stagedClone = sourceEl.cloneNode(true);
	if (preserveCardScaleParent) stagedClone.classList.add("preserve-card-scale");
	stagedClone.style.width = `${targetContentWidthPx}px`;
	stagedClone.style.maxWidth = `${targetContentWidthPx}px`;
	stagedClone.style.minWidth = `${targetContentWidthPx}px`;
	stagedClone.style.margin = "0";
	stagedClone.style.boxSizing = "border-box";
	if (fitSinglePage) {
		stagedClone.style.height = `${targetContentHeightPx}px`;
		stagedClone.style.minHeight = `${targetContentHeightPx}px`;
		stagedClone.style.maxHeight = `${targetContentHeightPx}px`;
	} else {
		stagedClone.style.height = "auto";
		stagedClone.style.minHeight = "auto";
		stagedClone.style.maxHeight = "none";
	}
	stagedClone.querySelectorAll(".overflow-x-auto, .overflow-y-auto, .max-h-72, .max-h-\\[92vh\\], .max-h-\\[94vh\\]").forEach((wrapper) => {
		wrapper.style.overflow = "visible";
		wrapper.style.maxHeight = "none";
	});
	stage.appendChild(stagedClone);
	document.body.appendChild(stage);
	try {
		const imgs = Array.from(stagedClone.querySelectorAll("img"));
		await Promise.all(imgs.map(async (img) => {
			if (!img.complete) await new Promise((resolve) => {
				img.addEventListener("load", () => resolve(), { once: true });
				img.addEventListener("error", () => resolve(), { once: true });
				window.setTimeout(resolve, 1500);
			});
			if (typeof img.decode === "function") try {
				await img.decode();
			} catch {}
		}));
		await new Promise((resolve) => requestAnimationFrame(() => resolve()));
		const measuredHeight = fitSinglePage ? targetContentHeightPx : Math.max(stagedClone.scrollHeight, stagedClone.offsetHeight, 100);
		return await html2canvas(stagedClone, {
			scale: 2,
			useCORS: true,
			backgroundColor: "#ffffff",
			logging: false,
			x: 0,
			y: 0,
			scrollX: 0,
			scrollY: 0,
			width: targetContentWidthPx,
			height: measuredHeight,
			windowWidth: targetContentWidthPx,
			windowHeight: measuredHeight,
			onclone: (clonedDoc, clonedEl) => {
				const clonedStage = clonedEl.parentElement;
				if (clonedStage) {
					Array.from(clonedDoc.body.children).forEach((child) => {
						if (child !== clonedStage && child instanceof HTMLElement) child.style.display = "none";
					});
					clonedStage.style.position = "absolute";
					clonedStage.style.left = "0";
					clonedStage.style.top = "0";
					clonedStage.style.margin = "0";
					clonedStage.style.padding = "0";
				}
				clonedDoc.documentElement.scrollTop = 0;
				clonedDoc.documentElement.scrollLeft = 0;
				clonedDoc.body.style.margin = "0";
				clonedDoc.body.style.padding = "0";
				clonedDoc.body.scrollTop = 0;
				clonedDoc.body.scrollLeft = 0;
				if (preserveCardScaleParent) clonedEl.classList.add("preserve-card-scale");
				sanitizeClonedStylesForHtml2Canvas(clonedDoc, clonedEl, orientation, marginMm, fitSinglePage);
			}
		});
	} finally {
		stage.remove();
	}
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
	const [{ jsPDF }, html2canvasModule, { saveBlobToDevice }] = await Promise.all([
		__vitePreload(() => import("./jspdf.es.min-QfyErH1R.js").then((n) => n.t), __vite__mapDeps([0,1,2,3,4,5])),
		__vitePreload(() => import("./html2canvas-BvqtmDk3.js").then((m) => /* @__PURE__ */ __toESM(m.default, 1)), __vite__mapDeps([6,1])),
		__vitePreload(() => import("./deviceDownload-CJzS7zCc.js"), __vite__mapDeps([7,2,1,3,4,5]))
	]);
	const html2canvas = html2canvasModule.default;
	if (document.fonts?.ready) await document.fonts.ready;
	const pdf = new jsPDF({
		orientation,
		unit: "mm",
		format: "a4",
		compress: true
	});
	const safeName = filename.endsWith(".pdf") ? filename : `${filename}.pdf`;
	const preserveCardScaleParent = element.classList.contains("preserve-card-scale");
	const discretePageBlocks = !fitSinglePage ? Array.from(element.querySelectorAll(".marksheet-a4-page, [data-a4-page=\"true\"]")).filter((el) => el.offsetParent !== null) : [];
	if (discretePageBlocks.length > 0) {
		let hasAddedPage = false;
		for (const block of discretePageBlocks) {
			const blockCanvas = await captureStagedElementCanvas(html2canvas, block, orientation, marginMm, false, preserveCardScaleParent);
			const renderedHeightMm = blockCanvas.height * usableWidthMm / Math.max(1, blockCanvas.width);
			if (renderedHeightMm <= usableHeightMm * 1.18) {
				if (hasAddedPage) pdf.addPage("a4", orientation);
				const scaleDown = Math.min(1, usableHeightMm / renderedHeightMm);
				const drawW = usableWidthMm * scaleDown;
				const drawH = renderedHeightMm * scaleDown;
				const offsetX = marginMm + (usableWidthMm - drawW) / 2;
				const imgData = blockCanvas.toDataURL("image/jpeg", .95);
				pdf.addImage(imgData, "JPEG", offsetX, marginMm, drawW, drawH, void 0, "FAST");
				hasAddedPage = true;
			} else {
				appendCanvasSlicesToPdf(pdf, blockCanvas, orientation, marginMm, usableWidthMm, usableHeightMm, hasAddedPage);
				hasAddedPage = true;
			}
		}
		await saveBlobToDevice(pdf.output("blob"), safeName, "application/pdf");
		return;
	}
	const canvas = await captureStagedElementCanvas(html2canvas, element, orientation, marginMm, fitSinglePage, preserveCardScaleParent);
	if (fitSinglePage) {
		const imgData = canvas.toDataURL("image/jpeg", .96);
		pdf.addImage(imgData, "JPEG", marginMm, marginMm, usableWidthMm, usableHeightMm, void 0, "FAST");
		await saveBlobToDevice(pdf.output("blob"), safeName, "application/pdf");
		return;
	}
	appendCanvasSlicesToPdf(pdf, canvas, orientation, marginMm, usableWidthMm, usableHeightMm, false);
	await saveBlobToDevice(pdf.output("blob"), safeName, "application/pdf");
}
// src/utils/printHelper.ts
var PRINT_PORTAL_ID = "pm-print-portal";
var PRINTING_BODY_CLASS = "pm-printing-portal";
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
        ${fitSinglePage ? `width: calc(${pageW} - ${marginMm * 2}mm) !important; height: calc(${pageH} - ${marginMm * 2}mm) !important; overflow: hidden !important;` : ""}
      }
      .a4-landscape-sheet {
        width: calc(297mm - ${marginMm * 2}mm) !important;
        max-width: calc(297mm - ${marginMm * 2}mm) !important;
        height: calc(210mm - ${marginMm * 2}mm) !important;
        min-height: calc(210mm - ${marginMm * 2}mm) !important;
        max-height: calc(210mm - ${marginMm * 2}mm) !important;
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
function cleanupPrintPortal() {
	if (typeof document === "undefined") return;
	document.body.classList.remove(PRINTING_BODY_CLASS);
	const existing = document.getElementById(PRINT_PORTAL_ID);
	if (existing) existing.remove();
}
function mountIsolatedPrintPortal(targetEl) {
	cleanupPrintPortal();
	const portal = document.createElement("div");
	portal.id = PRINT_PORTAL_ID;
	const clone = targetEl.cloneNode(true);
	clone.style.maxHeight = "none";
	clone.style.overflow = "visible";
	clone.style.boxShadow = "none";
	clone.style.borderRadius = "0";
	clone.style.margin = "0 auto";
	clone.querySelectorAll(".overflow-x-auto, .overflow-y-auto, .max-h-72, .max-h-\\[92vh\\], .max-h-\\[94vh\\]").forEach((wrapper) => {
		wrapper.style.overflow = "visible";
		wrapper.style.maxHeight = "none";
	});
	portal.appendChild(clone);
	document.body.appendChild(portal);
	document.body.classList.add(PRINTING_BODY_CLASS);
	return cleanupPrintPortal;
}
/**
* Prints cleanly via an isolated top-level `#pm-print-portal` (eliminating modal scroll clipping
* and background UI leakage). On native Capacitor Android/iOS (where `window.print()` is unsupported),
* or when browser printing is blocked in an iframe, generates and saves/shares an A4 PDF directly.
*/
async function triggerSmartPrint(options = {}) {
	if (typeof window === "undefined") return;
	const prefs = getPrintPreferences();
	const orientation = options.orientation || "portrait";
	const marginMm = options.marginMm ?? prefs.marginMm;
	const fitSinglePage = Boolean(options.fitSinglePage);
	const targetEl = findPrintableElement(options.element);
	if (!targetEl) {
		emitPrintStatus({
			state: "error",
			message: "প্রিন্ট করার জন্য কোনো ডকুমেন্ট পাওয়া যায়নি।"
		});
		return;
	}
	if (Capacitor.isNativePlatform()) {
		emitPrintStatus({
			state: "loading",
			message: "প্রিন্ট-রেডি A4 PDF প্রস্তুত হচ্ছে..."
		});
		try {
			await exportElementToA4Pdf(targetEl, options.filename || `print-a4-${(/* @__PURE__ */ new Date()).toISOString().slice(0, 10)}`, {
				orientation,
				marginMm,
				fitSinglePage
			});
			emitPrintStatus({
				state: "success",
				message: "ডকুমেন্টটি A4 প্রিন্ট-রেডি PDF হিসেবে সংরক্ষণ/শেয়ার হয়েছে।"
			});
		} catch {
			emitPrintStatus({
				state: "error",
				message: "প্রিন্ট PDF তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
			});
		}
		return;
	}
	applyDynamicA4PrintStyle(orientation, prefs, marginMm, fitSinglePage);
	const unmountPortal = mountIsolatedPrintPortal(targetEl);
	let beforePrintFired = false;
	const onBeforePrint = () => {
		beforePrintFired = true;
	};
	const onAfterPrint = () => {
		unmountPortal();
	};
	window.addEventListener("beforeprint", onBeforePrint, { once: true });
	window.addEventListener("afterprint", onAfterPrint, { once: true });
	const fallbackTimer = window.setTimeout(() => {
		window.removeEventListener("afterprint", onAfterPrint);
		unmountPortal();
	}, 6e4);
	try {
		window.print();
	} catch {
		beforePrintFired = false;
	}
	await new Promise((resolve) => setTimeout(resolve, 250));
	window.removeEventListener("beforeprint", onBeforePrint);
	if (beforePrintFired) return;
	window.clearTimeout(fallbackTimer);
	window.removeEventListener("afterprint", onAfterPrint);
	unmountPortal();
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
