import { Capacitor } from '@capacitor/core';
import { exportElementToA4Pdf } from './pdfExport';
import { buildCustomPrintFontCss, getPrintPreferences, PrintPreferences } from './printPreferences';

export interface SmartPrintOptions {
  element?: HTMLElement | null;
  filename?: string;
  orientation?: 'portrait' | 'landscape';
  marginMm?: number;
  fitSinglePage?: boolean;
}

export interface PrintStatusDetail {
  state: 'loading' | 'success' | 'error' | 'idle';
  message: string;
}

const PRINT_PORTAL_ID = 'pm-print-portal';
const PRINTING_BODY_CLASS = 'pm-printing-portal';

function emitPrintStatus(detail: PrintStatusDetail) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent<PrintStatusDetail>('app-print-status', { detail }));
}

function applyDynamicA4PrintStyle(
  orientation: 'portrait' | 'landscape',
  prefs: PrintPreferences,
  marginMm: number,
  fitSinglePage = false
) {
  if (typeof document === 'undefined') return;
  const styleId = 'dynamic-a4-narrow-print-page';
  let styleEl = document.getElementById(styleId) as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = styleId;
    document.head.appendChild(styleEl);
  }
  const pageW = orientation === 'landscape' ? '297mm' : '210mm';
  const pageH = orientation === 'landscape' ? '210mm' : '297mm';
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
        ${
          fitSinglePage
            ? `width: calc(${pageW} - ${marginMm * 2}mm) !important; height: calc(${pageH} - ${marginMm * 2}mm) !important; overflow: hidden !important;`
            : ''
        }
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

function findPrintableElement(explicit?: HTMLElement | null): HTMLElement | null {
  if (explicit) return explicit;
  if (typeof document === 'undefined') return null;

  const landscapeSheets = Array.from(
    document.querySelectorAll<HTMLElement>('.a4-landscape-sheet')
  ).filter((el) => el.offsetParent !== null);
  if (landscapeSheets.length > 0) return landscapeSheets[landscapeSheets.length - 1];

  const a4Sheets = Array.from(document.querySelectorAll<HTMLElement>('.a4-paper-sheet')).filter(
    (el) => el.offsetParent !== null
  );
  if (a4Sheets.length > 0) return a4Sheets[a4Sheets.length - 1];

  const printSheets = Array.from(document.querySelectorAll<HTMLElement>('.print-only-sheet')).filter(
    (el) => el.offsetParent !== null
  );
  if (printSheets.length > 0) return printSheets[printSheets.length - 1];

  return document.querySelector<HTMLElement>('main') || document.body;
}

function cleanupPrintPortal() {
  if (typeof document === 'undefined') return;
  document.body.classList.remove(PRINTING_BODY_CLASS);
  const existing = document.getElementById(PRINT_PORTAL_ID);
  if (existing) {
    existing.remove();
  }
}

function mountIsolatedPrintPortal(targetEl: HTMLElement): () => void {
  cleanupPrintPortal();

  const portal = document.createElement('div');
  portal.id = PRINT_PORTAL_ID;
  const clone = targetEl.cloneNode(true) as HTMLElement;

  clone.style.maxHeight = 'none';
  clone.style.overflow = 'visible';
  clone.style.boxShadow = 'none';
  clone.style.borderRadius = '0';
  clone.style.margin = '0 auto';

  clone
    .querySelectorAll<HTMLElement>(
      '.overflow-x-auto, .overflow-y-auto, .max-h-72, .max-h-\\[92vh\\], .max-h-\\[94vh\\]'
    )
    .forEach((wrapper) => {
      wrapper.style.overflow = 'visible';
      wrapper.style.maxHeight = 'none';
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
export async function triggerSmartPrint(options: SmartPrintOptions = {}): Promise<void> {
  if (typeof window === 'undefined') return;
  const prefs = getPrintPreferences();
  const orientation = options.orientation || 'portrait';
  const marginMm = options.marginMm ?? prefs.marginMm;
  const fitSinglePage = Boolean(options.fitSinglePage);

  const targetEl = findPrintableElement(options.element);
  if (!targetEl) {
    emitPrintStatus({
      state: 'error',
      message: 'প্রিন্ট করার জন্য কোনো ডকুমেন্ট পাওয়া যায়নি।',
    });
    return;
  }

  // Android WebView does not support window.print(); generate a print-ready A4 PDF & open system Share/Print sheet
  if (Capacitor.isNativePlatform()) {
    emitPrintStatus({
      state: 'loading',
      message: 'প্রিন্ট-রেডি A4 PDF প্রস্তুত হচ্ছে...',
    });
    try {
      const fileSlug = options.filename || `print-a4-${new Date().toISOString().slice(0, 10)}`;
      await exportElementToA4Pdf(targetEl, fileSlug, {
        orientation,
        marginMm,
        fitSinglePage,
      });
      emitPrintStatus({
        state: 'success',
        message: 'ডকুমেন্টটি A4 প্রিন্ট-রেডি PDF হিসেবে সংরক্ষণ/শেয়ার হয়েছে।',
      });
    } catch {
      emitPrintStatus({
        state: 'error',
        message: 'প্রিন্ট PDF তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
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

  window.addEventListener('beforeprint', onBeforePrint, { once: true });
  window.addEventListener('afterprint', onAfterPrint, { once: true });

  // Safety cleanup fallback if browser doesn't dispatch afterprint
  const fallbackTimer = window.setTimeout(() => {
    window.removeEventListener('afterprint', onAfterPrint);
    unmountPortal();
  }, 60_000);

  try {
    window.print();
  } catch {
    beforePrintFired = false;
  }

  await new Promise((resolve) => setTimeout(resolve, 250));
  window.removeEventListener('beforeprint', onBeforePrint);

  if (beforePrintFired) {
    return;
  }

  window.clearTimeout(fallbackTimer);
  window.removeEventListener('afterprint', onAfterPrint);
  unmountPortal();

  emitPrintStatus({
    state: 'loading',
    message: `A4 (মার্জিন: ${marginMm} মিমি) প্রিন্ট PDF প্রস্তুত হচ্ছে...`,
  });

  try {
    const fileSlug = options.filename || `print-a4-${new Date().toISOString().slice(0, 10)}`;
    await exportElementToA4Pdf(targetEl, fileSlug, {
      orientation,
      marginMm,
      fitSinglePage,
    });
    emitPrintStatus({
      state: 'success',
      message: `ডকুমেন্টটি স্বয়ংক্রিয়ভাবে A4 সাইজে (${marginMm} মিমি মার্জিন) প্রিন্ট-রেডি PDF হিসেবে সেভ হয়েছে।`,
    });
  } catch {
    emitPrintStatus({
      state: 'error',
      message:
        'প্রিন্ট ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে পেজটি আলাদা ব্রাউজার ট্যাবে খুলে Ctrl+P চাপুন।',
    });
  }
}
