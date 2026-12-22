/**
 * Lazy-loaded A4 PDF exporter using html2canvas + jspdf.
 * Enforces exact A4 dimensions (210x297mm portrait or 297x210mm landscape)
 * with Zero margins (0mm) cleanly rendered across pages, plus single-page
 * full-bleed fitting for Landscape certificates/TCs.
 */

import { buildCustomPrintFontCss, getPrintPreferences } from './printPreferences';

export const A4_ZERO_MARGIN_MM = 0;
export const A4_NARROW_MARGIN_MM = 0;

let colorCanvasCtx: CanvasRenderingContext2D | null = null;

const UNSUPPORTED_COLOR_FN_RE = /(oklch|oklab|color-mix|light-dark|\bcolor|\blab|\blch|\bhwb)\s*\(/i;

function isUnsupportedColorStr(val: string | null | undefined): boolean {
  return Boolean(val && UNSUPPORTED_COLOR_FN_RE.test(val));
}

function normalizeColorToRgb(colorStr: string, fallback = '#1e293b'): string {
  if (!colorStr) return fallback;
  if (!isUnsupportedColorStr(colorStr)) {
    return colorStr;
  }
  try {
    if (!colorCanvasCtx && typeof document !== 'undefined') {
      const c = document.createElement('canvas');
      c.width = 1;
      c.height = 1;
      colorCanvasCtx = c.getContext('2d');
    }
    if (colorCanvasCtx) {
      colorCanvasCtx.fillStyle = '#010203';
      colorCanvasCtx.fillStyle = colorStr;
      const converted = colorCanvasCtx.fillStyle;
      if (
        converted &&
        converted !== '#010203' &&
        !isUnsupportedColorStr(converted)
      ) {
        return converted;
      }
      // Try exact black check in case input legitimately resolved to #010203
      colorCanvasCtx.fillStyle = '#fefefe';
      colorCanvasCtx.fillStyle = colorStr;
      const converted2 = colorCanvasCtx.fillStyle;
      if (converted2 && converted2 !== '#fefefe' && !isUnsupportedColorStr(converted2)) {
        return converted2;
      }
    }
  } catch {
    // Fallback below
  }
  if (colorStr.toLowerCase().includes('transparent') || colorStr.includes('/ 0)')) {
    return 'rgba(0, 0, 0, 0)';
  }
  return fallback;
}

function resolveCssVarsInString(
  input: string,
  rootStyles: CSSStyleDeclaration | null
): string {
  if (!rootStyles || !input.includes('var(')) return input;
  let result = input;
  // Iteratively expand nested var(--name, fallback) up to 4 passes
  for (let pass = 0; pass < 4 && result.includes('var('); pass += 1) {
    result = result.replace(
      /var\(\s*(--[a-zA-Z0-9_-]+)\s*(?:,\s*([^()]+))?\)/g,
      (_match, varName: string, fallbackVal?: string) => {
        const resolved = rootStyles.getPropertyValue(varName).trim();
        if (resolved) return resolved;
        return fallbackVal ? fallbackVal.trim() : 'transparent';
      }
    );
  }
  return result;
}

/**
 * Finds and replaces every balanced function call matching `oklch(...)`, `oklab(...)`,
 * `color-mix(...)`, `light-dark(...)`, or `color(...)` — even with nested `var(...)`
 * parentheses inside — with its Canvas-resolved sRGB/RGBA value.
 */
function sanitizeCssTextColors(
  cssText: string,
  rootStyles: CSSStyleDeclaration | null = null
): string {
  if (!cssText || !isUnsupportedColorStr(cssText)) return cssText;

  const fnNames = ['color-mix(', 'light-dark(', 'oklch(', 'oklab(', 'color(', 'lch(', 'lab(', 'hwb('];
  let out = '';
  let i = 0;

  while (i < cssText.length) {
    const lowerSlice = cssText.slice(i, i + 12).toLowerCase();
    const matchedFn = fnNames.find((fn) => {
      if (!lowerSlice.startsWith(fn)) return false;
      // Avoid matching `background-color(` or custom-ident-color(
      if (i > 0 && /[a-zA-Z0-9_-]/.test(cssText[i - 1])) return false;
      return true;
    });

    if (!matchedFn) {
      out += cssText[i];
      i += 1;
      continue;
    }

    // Walk balanced parentheses to find the matching closing ')'
    let depth = 0;
    let end = i + matchedFn.length - 1;
    while (end < cssText.length) {
      if (cssText[end] === '(') depth += 1;
      else if (cssText[end] === ')') {
        depth -= 1;
        if (depth === 0) {
          end += 1;
          break;
        }
      }
      end += 1;
    }

    const rawCall = cssText.slice(i, end);
    const fullCall = resolveCssVarsInString(rawCall, rootStyles);
    const fallback =
      matchedFn === 'color-mix(' ? 'rgba(0, 0, 0, 0.04)' : 'transparent';
    out += normalizeColorToRgb(fullCall, fallback);
    i = end;
  }

  return out;
}

export interface PdfExportOptions {
  orientation?: 'portrait' | 'landscape';
  marginMm?: number;
  fitSinglePage?: boolean;
}

const SINGLE_COLOR_PROPS: Array<{ js: keyof CSSStyleDeclaration; css: string }> = [
  { js: 'color', css: 'color' },
  { js: 'backgroundColor', css: 'background-color' },
  { js: 'borderTopColor', css: 'border-top-color' },
  { js: 'borderRightColor', css: 'border-right-color' },
  { js: 'borderBottomColor', css: 'border-bottom-color' },
  { js: 'borderLeftColor', css: 'border-left-color' },
  { js: 'outlineColor', css: 'outline-color' },
  { js: 'textDecorationColor', css: 'text-decoration-color' },
  { js: 'webkitTextStrokeColor', css: '-webkit-text-stroke-color' },
  { js: 'caretColor', css: 'caret-color' },
  { js: 'columnRuleColor', css: 'column-rule-color' },
  { js: 'fill', css: 'fill' },
  { js: 'stroke', css: 'stroke' },
];

function sanitizeClonedStylesForHtml2Canvas(
  clonedDoc: Document,
  clonedRoot: HTMLElement,
  orientation: 'portrait' | 'landscape',
  marginMm: number,
  fitSinglePage = false
) {
  const win = clonedDoc.defaultView;
  const rootComputed = win ? win.getComputedStyle(clonedDoc.documentElement) : null;
  const isPreserveCardScale = clonedRoot.classList.contains('preserve-card-scale');

  // 1. Apply global user print font preference inside cloned document
  const prefs = getPrintPreferences();
  const customFontCss = buildCustomPrintFontCss(prefs);
  if (customFontCss) {
    const prefStyle = clonedDoc.createElement('style');
    prefStyle.textContent = customFontCss;
    clonedDoc.head.appendChild(prefStyle);
  }

  // 1b. Enforce neat Black & White styling while keeping all logos and watermarks colorful
  if (!isPreserveCardScale) {
    const monoStyle = clonedDoc.createElement('style');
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

  // 2. Hide UI-only controls inside the captured sheet
  clonedRoot.querySelectorAll('.no-print').forEach((node) => {
    (node as HTMLElement).style.display = 'none';
  });

  // 3. Match exact printable content width inside A4 (Zero Margin = 0mm default)
  const pageWidthMm = orientation === 'landscape' ? 297 : 210;
  const pageHeightMm = orientation === 'landscape' ? 210 : 297;
  const usableWidthMm = pageWidthMm - marginMm * 2;
  const usableHeightMm = pageHeightMm - marginMm * 2;
  const targetContentWidthPx = Math.round((usableWidthMm / 25.4) * 96);
  const targetContentHeightPx = Math.round((usableHeightMm / 25.4) * 96);

  clonedDoc.body.style.fontFamily = "'Shonar Bangla', 'Noto Serif Bengali', 'Kalpurush', 'Plus Jakarta Sans', system-ui, sans-serif";
  clonedRoot.style.fontFamily = "'Shonar Bangla', 'Noto Serif Bengali', 'Kalpurush', 'Plus Jakarta Sans', system-ui, sans-serif";
  clonedRoot.style.boxSizing = 'border-box';
  clonedRoot.style.width = `${targetContentWidthPx}px`;
  clonedRoot.style.maxWidth = `${targetContentWidthPx}px`;
  if (fitSinglePage) {
    clonedRoot.style.height = `${targetContentHeightPx}px`;
    clonedRoot.style.minHeight = `${targetContentHeightPx}px`;
    clonedRoot.style.maxHeight = `${targetContentHeightPx}px`;
    clonedRoot.style.overflow = 'hidden';
    clonedRoot.style.padding = marginMm === 0 ? '4px' : '0';
  } else {
    clonedRoot.style.minHeight = 'auto';
    clonedRoot.style.overflow = 'visible';
    clonedRoot.style.padding = isPreserveCardScale
      ? marginMm > 0
        ? '2px'
        : '10px'
      : marginMm > 0
      ? '10px 12px'
      : '18px 22px';
  }
  clonedRoot.style.margin = '0';
  clonedRoot.style.backgroundColor = '#ffffff';
  clonedRoot.style.boxShadow = 'none';
  clonedRoot.style.borderRadius = '0';

  // Strip outer wrapper card border if present so only internal document borders print cleanly inside A4
  if (
    clonedRoot.classList.contains('print-only-sheet') ||
    clonedRoot.classList.contains('a4-paper-sheet') ||
    clonedRoot.classList.contains('a4-landscape-sheet')
  ) {
    clonedRoot.style.border = 'none';
  }

  // Expand horizontally scrollable / clipped modal wrappers so wide tables or multi-page sheets never clip in PDF
  clonedRoot.style.maxHeight = fitSinglePage ? clonedRoot.style.maxHeight : 'none';
  if (
    !fitSinglePage &&
    (clonedRoot.classList.contains('max-h-72') ||
      clonedRoot.classList.contains('max-h-[92vh]') ||
      clonedRoot.classList.contains('max-h-[94vh]') ||
      clonedRoot.classList.contains('overflow-y-auto') ||
      clonedRoot.classList.contains('overflow-x-auto'))
  ) {
    clonedRoot.style.overflow = 'visible';
    clonedRoot.style.maxHeight = 'none';
  }
  clonedRoot
    .querySelectorAll<HTMLElement>(
      '.overflow-x-auto, .overflow-y-auto, .max-h-72, .max-h-\\[92vh\\], .max-h-\\[94vh\\]'
    )
    .forEach((wrapper) => {
      wrapper.style.overflow = 'visible';
      wrapper.style.maxHeight = 'none';
    });

  // 4. Resolve computed colors FIRST (before rewriting stylesheets) so var(...) values resolve accurately
  if (win) {
    const targets: HTMLElement[] = [
      clonedDoc.documentElement,
      clonedDoc.body,
      clonedRoot,
      ...Array.from(clonedRoot.querySelectorAll<HTMLElement>('*')),
    ].filter(Boolean);

    for (const el of targets) {
      const inlineStyleAttr = el.getAttribute('style');
      if (inlineStyleAttr && isUnsupportedColorStr(inlineStyleAttr)) {
        el.setAttribute('style', sanitizeCssTextColors(inlineStyleAttr, rootComputed));
      }

      const cs = win.getComputedStyle(el);

      if (!isPreserveCardScale && el !== clonedDoc.documentElement && el !== clonedDoc.body && el !== clonedRoot) {
        if (el.tagName !== 'IMG') {
          const isTableBannerCell =
            (el.tagName === 'TH' || el.tagName === 'TD') &&
            Boolean(el.closest('thead, tfoot'));
          el.style.setProperty('color', '#000000', 'important');
          el.style.setProperty(
            'background-color',
            isTableBannerCell ? 'rgba(0, 0, 0, 0.045)' : 'transparent',
            'important'
          );
          el.style.setProperty('background-image', 'none', 'important');
          el.style.setProperty('box-shadow', 'none', 'important');
          el.style.setProperty('text-shadow', 'none', 'important');
          el.style.setProperty('border-color', '#111827', 'important');
          if (el instanceof SVGElement) {
            if (cs.fill && cs.fill !== 'none') {
              el.style.setProperty('fill', '#000000', 'important');
            }
            if (cs.stroke && cs.stroke !== 'none') {
              el.style.setProperty('stroke', '#000000', 'important');
            }
          }
        }
        continue;
      }

      for (const { js, css } of SINGLE_COLOR_PROPS) {
        const val = cs[js] as string | undefined;
        if (val && isUnsupportedColorStr(val)) {
          const fallback = css === 'color' ? '#000000' : 'transparent';
          el.style.setProperty(css, normalizeColorToRgb(val, fallback), 'important');
        }
      }

      if (cs.webkitTextStrokeColor && isUnsupportedColorStr(cs.webkitTextStrokeColor)) {
        el.style.setProperty(
          '-webkit-text-stroke-color',
          normalizeColorToRgb(cs.webkitTextStrokeColor, '#000000'),
          'important'
        );
      }

      if (cs.backgroundImage && isUnsupportedColorStr(cs.backgroundImage)) {
        const cleaned = sanitizeCssTextColors(cs.backgroundImage, rootComputed);
        el.style.setProperty(
          'background-image',
          isUnsupportedColorStr(cleaned) ? 'none' : cleaned,
          'important'
        );
      }

      if (cs.boxShadow && isUnsupportedColorStr(cs.boxShadow)) {
        const cleaned = sanitizeCssTextColors(cs.boxShadow, rootComputed);
        el.style.setProperty(
          'box-shadow',
          isUnsupportedColorStr(cleaned) ? 'none' : cleaned,
          'important'
        );
      }

      if (cs.textShadow && isUnsupportedColorStr(cs.textShadow)) {
        const cleaned = sanitizeCssTextColors(cs.textShadow, rootComputed);
        el.style.setProperty(
          'text-shadow',
          isUnsupportedColorStr(cleaned) ? 'none' : cleaned,
          'important'
        );
      }

      if (cs.listStyleImage && isUnsupportedColorStr(cs.listStyleImage)) {
        el.style.setProperty('list-style-image', 'none', 'important');
      }
    }
  }

  // 5. Now sanitize remaining oklch/oklab/color-mix inside <link> / <style> tags so html2canvas CSS parser never errors
  clonedDoc.querySelectorAll('link[rel="stylesheet"]').forEach((linkEl) => {
    try {
      const sheet = (linkEl as HTMLLinkElement).sheet;
      if (!sheet) return;
      const rules = sheet.cssRules;
      let rawCss = '';
      for (let r = 0; r < rules.length; r += 1) {
        rawCss += rules[r].cssText + '\n';
      }
      if (isUnsupportedColorStr(rawCss)) {
        const replacement = clonedDoc.createElement('style');
        replacement.textContent = sanitizeCssTextColors(rawCss, rootComputed);
        linkEl.parentNode?.insertBefore(replacement, linkEl);
        linkEl.remove();
      }
    } catch {
      // Cross-origin stylesheet — safe to keep as-is
    }
  });

  clonedDoc.querySelectorAll('style').forEach((styleEl) => {
    const css = styleEl.textContent || '';
    if (isUnsupportedColorStr(css)) {
      styleEl.textContent = sanitizeCssTextColors(css, rootComputed);
    }
  });
}

function appendCanvasSlicesToPdf(
  pdf: import('jspdf').jsPDF,
  canvas: HTMLCanvasElement,
  orientation: 'portrait' | 'landscape',
  marginMm: number,
  usableWidthMm: number,
  usableHeightMm: number,
  startOnNewPage: boolean
): boolean {
  const pageSliceHeightPx = Math.max(1, Math.floor((usableHeightMm / usableWidthMm) * canvas.width));
  let renderedY = 0;
  let localPageIdx = 0;

  while (renderedY < canvas.height) {
    const sliceHeightPx = Math.min(pageSliceHeightPx, canvas.height - renderedY);

    const sliceCanvas = document.createElement('canvas');
    sliceCanvas.width = canvas.width;
    sliceCanvas.height = sliceHeightPx;
    const ctx = sliceCanvas.getContext('2d');

    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
      ctx.drawImage(
        canvas,
        0,
        renderedY,
        canvas.width,
        sliceHeightPx,
        0,
        0,
        canvas.width,
        sliceHeightPx
      );
    }

    const sliceData = sliceCanvas.toDataURL('image/jpeg', 0.95);
    const sliceHeightMm = (sliceHeightPx * usableWidthMm) / canvas.width;

    if (startOnNewPage || localPageIdx > 0) {
      pdf.addPage('a4', orientation);
    }

    pdf.addImage(
      sliceData,
      'JPEG',
      marginMm,
      marginMm,
      usableWidthMm,
      sliceHeightMm,
      undefined,
      'FAST'
    );

    renderedY += sliceHeightPx;
    localPageIdx += 1;
  }

  return localPageIdx > 0;
}

async function captureStagedElementCanvas(
  html2canvas: (typeof import('html2canvas'))['default'],
  sourceEl: HTMLElement,
  orientation: 'portrait' | 'landscape',
  marginMm: number,
  fitSinglePage: boolean,
  preserveCardScaleParent = false
): Promise<HTMLCanvasElement> {
  const pageWidthMm = orientation === 'landscape' ? 297 : 210;
  const pageHeightMm = orientation === 'landscape' ? 210 : 297;
  const usableWidthMm = pageWidthMm - marginMm * 2;
  const usableHeightMm = pageHeightMm - marginMm * 2;
  const targetContentWidthPx = Math.max(320, Math.round((usableWidthMm / 25.4) * 96));
  const targetContentHeightPx = Math.max(320, Math.round((usableHeightMm / 25.4) * 96));

  const stage = document.createElement('div');
  stage.style.position = 'fixed';
  stage.style.left = '-14000px';
  stage.style.top = '0';
  stage.style.width = `${targetContentWidthPx}px`;
  stage.style.margin = '0';
  stage.style.padding = '0';
  stage.style.backgroundColor = '#ffffff';
  stage.style.zIndex = '-1';
  stage.style.pointerEvents = 'none';
  stage.style.opacity = '1';

  const stagedClone = sourceEl.cloneNode(true) as HTMLElement;
  if (preserveCardScaleParent) {
    stagedClone.classList.add('preserve-card-scale');
  }
  stagedClone.style.width = `${targetContentWidthPx}px`;
  stagedClone.style.maxWidth = `${targetContentWidthPx}px`;
  stagedClone.style.minWidth = `${targetContentWidthPx}px`;
  stagedClone.style.margin = '0';
  stagedClone.style.boxSizing = 'border-box';
  if (fitSinglePage) {
    stagedClone.style.height = `${targetContentHeightPx}px`;
    stagedClone.style.minHeight = `${targetContentHeightPx}px`;
    stagedClone.style.maxHeight = `${targetContentHeightPx}px`;
  } else {
    stagedClone.style.height = 'auto';
    stagedClone.style.minHeight = 'auto';
    stagedClone.style.maxHeight = 'none';
  }
  stagedClone
    .querySelectorAll<HTMLElement>(
      '.overflow-x-auto, .overflow-y-auto, .max-h-72, .max-h-\\[92vh\\], .max-h-\\[94vh\\]'
    )
    .forEach((wrapper) => {
      wrapper.style.overflow = 'visible';
      wrapper.style.maxHeight = 'none';
    });

  stage.appendChild(stagedClone);
  document.body.appendChild(stage);

  try {
    const imgs = Array.from(stagedClone.querySelectorAll('img'));
    await Promise.all(
      imgs.map(async (img) => {
        if (!img.complete) {
          await new Promise<void>((resolve) => {
            img.addEventListener('load', () => resolve(), { once: true });
            img.addEventListener('error', () => resolve(), { once: true });
            window.setTimeout(resolve, 1500);
          });
        }
        if (typeof img.decode === 'function') {
          try {
            await img.decode();
          } catch {
            // ignore decode errors for SVGs/data URIs
          }
        }
      })
    );

    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

    const measuredHeight = fitSinglePage
      ? targetContentHeightPx
      : Math.max(stagedClone.scrollHeight, stagedClone.offsetHeight, 100);

    return await html2canvas(stagedClone, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#ffffff',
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
            if (child !== clonedStage && child instanceof HTMLElement) {
              child.style.display = 'none';
            }
          });
          clonedStage.style.position = 'absolute';
          clonedStage.style.left = '0';
          clonedStage.style.top = '0';
          clonedStage.style.margin = '0';
          clonedStage.style.padding = '0';
        }
        clonedDoc.documentElement.scrollTop = 0;
        clonedDoc.documentElement.scrollLeft = 0;
        clonedDoc.body.style.margin = '0';
        clonedDoc.body.style.padding = '0';
        clonedDoc.body.scrollTop = 0;
        clonedDoc.body.scrollLeft = 0;

        if (preserveCardScaleParent) {
          clonedEl.classList.add('preserve-card-scale');
        }
        sanitizeClonedStylesForHtml2Canvas(
          clonedDoc,
          clonedEl,
          orientation,
          marginMm,
          fitSinglePage
        );
      },
    });
  } finally {
    stage.remove();
  }
}

export async function exportElementToA4Pdf(
  element: HTMLElement,
  filename: string,
  options: PdfExportOptions = {}
): Promise<void> {
  const prefs = getPrintPreferences();
  const orientation = options.orientation || 'portrait';
  const marginMm = options.marginMm ?? prefs.marginMm;
  const fitSinglePage = Boolean(options.fitSinglePage);

  const pageWidthMm = orientation === 'landscape' ? 297 : 210;
  const pageHeightMm = orientation === 'landscape' ? 210 : 297;
  const usableWidthMm = pageWidthMm - marginMm * 2;
  const usableHeightMm = pageHeightMm - marginMm * 2;

  const [{ jsPDF }, html2canvasModule, { saveBlobToDevice }] = await Promise.all([
    import('jspdf'),
    import('html2canvas'),
    import('./deviceDownload'),
  ]);
  const html2canvas = html2canvasModule.default;

  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const pdf = new jsPDF({
    orientation,
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const safeName = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
  const preserveCardScaleParent = element.classList.contains('preserve-card-scale');

  // If element contains discrete A4 pages (e.g. All Marksheets, Admit Card pages, Seat Plan rooms),
  // render each A4 block individually so students/cards never split awkwardly across pages.
  const discretePageBlocks = !fitSinglePage
    ? Array.from(
        element.querySelectorAll<HTMLElement>('.marksheet-a4-page, [data-a4-page="true"]')
      ).filter((el) => el.offsetParent !== null)
    : [];

  if (discretePageBlocks.length > 0) {
    let hasAddedPage = false;

    for (const block of discretePageBlocks) {
      const blockCanvas = await captureStagedElementCanvas(
        html2canvas,
        block,
        orientation,
        marginMm,
        false,
        preserveCardScaleParent
      );

      const renderedHeightMm = (blockCanvas.height * usableWidthMm) / Math.max(1, blockCanvas.width);
      // If an individual discrete A4 page fits (or nearly fits within 18% tolerance), keep it neatly on a single A4 page
      if (renderedHeightMm <= usableHeightMm * 1.18) {
        if (hasAddedPage) {
          pdf.addPage('a4', orientation);
        }
        const scaleDown = Math.min(1, usableHeightMm / renderedHeightMm);
        const drawW = usableWidthMm * scaleDown;
        const drawH = renderedHeightMm * scaleDown;
        const offsetX = marginMm + (usableWidthMm - drawW) / 2;
        const imgData = blockCanvas.toDataURL('image/jpeg', 0.95);
        pdf.addImage(imgData, 'JPEG', offsetX, marginMm, drawW, drawH, undefined, 'FAST');
        hasAddedPage = true;
      } else {
        appendCanvasSlicesToPdf(
          pdf,
          blockCanvas,
          orientation,
          marginMm,
          usableWidthMm,
          usableHeightMm,
          hasAddedPage
        );
        hasAddedPage = true;
      }
    }

    const pdfBlob = pdf.output('blob');
    await saveBlobToDevice(pdfBlob, safeName, 'application/pdf');
    return;
  }

  const canvas = await captureStagedElementCanvas(
    html2canvas,
    element,
    orientation,
    marginMm,
    fitSinglePage,
    preserveCardScaleParent
  );

  if (fitSinglePage) {
    const imgData = canvas.toDataURL('image/jpeg', 0.96);
    pdf.addImage(imgData, 'JPEG', marginMm, marginMm, usableWidthMm, usableHeightMm, undefined, 'FAST');
    const pdfBlob = pdf.output('blob');
    await saveBlobToDevice(pdfBlob, safeName, 'application/pdf');
    return;
  }

  appendCanvasSlicesToPdf(
    pdf,
    canvas,
    orientation,
    marginMm,
    usableWidthMm,
    usableHeightMm,
    false
  );

  const pdfBlob = pdf.output('blob');
  await saveBlobToDevice(pdfBlob, safeName, 'application/pdf');
}
