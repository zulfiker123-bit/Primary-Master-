import { useEffect, useState } from 'react';

export interface PrintPreferences {
  marginMm: number;
  headingFontMode: 'auto' | 'custom';
  headingFontPx: number;
  schoolFontMode: 'auto' | 'custom';
  schoolFontPx: number;
  upazilaFontMode: 'auto' | 'custom';
  upazilaFontPx: number;
  districtFontMode: 'auto' | 'custom';
  districtFontPx: number;
  fontSizeMode: 'auto' | 'custom';
  fontSizePx: number;
}

const STORAGE_KEY = 'app_print_preferences_v1';
const CHANGE_EVENT = 'app-print-preferences-changed';
const GLOBAL_STYLE_ID = 'global-user-print-preferences-style';

export const DEFAULT_PRINT_PREFERENCES: PrintPreferences = {
  marginMm: 0,
  headingFontMode: 'auto',
  headingFontPx: 20,
  schoolFontMode: 'auto',
  schoolFontPx: 16,
  upazilaFontMode: 'auto',
  upazilaFontPx: 13,
  districtFontMode: 'auto',
  districtFontPx: 13,
  fontSizeMode: 'auto',
  fontSizePx: 14,
};

export const MARGIN_PRESETS = [
  { value: 0, label: '০ মিমি (মার্জিনবিহীন)' },
  { value: 5, label: '৫ মিমি (খুবই কম)' },
  { value: 10, label: '১০ মিমি (কম)' },
  { value: 12.7, label: '১২.৭ মিমি (Narrow)' },
  { value: 15, label: '১৫ মিমি (মধ্যম)' },
  { value: 20, label: '২০ মিমি (স্বাভাবিক)' },
] as const;

export const HEADING_FONT_PRESETS = [14, 16, 18, 20, 22, 24, 26, 28, 32] as const;
export const SCHOOL_FONT_PRESETS = [12, 14, 15, 16, 18, 20, 22, 24, 26] as const;
export const LOCATION_FONT_PRESETS = [10, 11, 12, 13, 14, 15, 16, 18, 20] as const;
export const FONT_SIZE_PRESETS = [10, 11, 12, 13, 14, 15, 16, 18, 20, 22] as const;

function sanitizeFontPx(val: unknown, min: number, max: number, fallback: number): number {
  if (typeof val === 'number' && Number.isFinite(val)) {
    return Math.max(min, Math.min(max, val));
  }
  return fallback;
}

function sanitizePrintPreferences(raw: Partial<PrintPreferences> | null | undefined): PrintPreferences {
  const marginMm =
    typeof raw?.marginMm === 'number' && Number.isFinite(raw.marginMm)
      ? Math.max(0, Math.min(40, raw.marginMm))
      : DEFAULT_PRINT_PREFERENCES.marginMm;

  return {
    marginMm,
    headingFontMode: raw?.headingFontMode === 'custom' ? 'custom' : 'auto',
    headingFontPx: sanitizeFontPx(
      raw?.headingFontPx,
      10,
      36,
      DEFAULT_PRINT_PREFERENCES.headingFontPx
    ),
    schoolFontMode: raw?.schoolFontMode === 'custom' ? 'custom' : 'auto',
    schoolFontPx: sanitizeFontPx(
      raw?.schoolFontPx,
      10,
      34,
      DEFAULT_PRINT_PREFERENCES.schoolFontPx
    ),
    upazilaFontMode: raw?.upazilaFontMode === 'custom' ? 'custom' : 'auto',
    upazilaFontPx: sanitizeFontPx(
      raw?.upazilaFontPx,
      9,
      26,
      DEFAULT_PRINT_PREFERENCES.upazilaFontPx
    ),
    districtFontMode: raw?.districtFontMode === 'custom' ? 'custom' : 'auto',
    districtFontPx: sanitizeFontPx(
      raw?.districtFontPx,
      9,
      26,
      DEFAULT_PRINT_PREFERENCES.districtFontPx
    ),
    fontSizeMode: raw?.fontSizeMode === 'custom' ? 'custom' : 'auto',
    fontSizePx: sanitizeFontPx(
      raw?.fontSizePx,
      9,
      28,
      DEFAULT_PRINT_PREFERENCES.fontSizePx
    ),
  };
}

export function getPrintPreferences(): PrintPreferences {
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore storage access errors
    }
  }
  return DEFAULT_PRINT_PREFERENCES;
}

export function buildCustomPrintFontCss(_prefs?: PrintPreferences): string {
  return `
    .print-only-sheet,
    .a4-paper-sheet,
    .a4-landscape-sheet {
      word-break: normal;
      overflow-wrap: break-word;
      hyphens: none;
      letter-spacing: 0 !important;
      font-family: 'Shonar Bangla', 'Noto Serif Bengali', 'Kalpurush', 'Plus Jakarta Sans', system-ui, sans-serif !important;
    }
    .print-only-sheet *:not(.pm-ignore-font):not(.pm-ignore-font *),
    .a4-paper-sheet *:not(.pm-ignore-font):not(.pm-ignore-font *),
    .a4-landscape-sheet *:not(.pm-ignore-font):not(.pm-ignore-font *) {
      letter-spacing: 0 !important;
      word-break: normal;
      hyphens: none;
      text-wrap: normal !important;
    }
  `;
}

export function applyGlobalPrintPreferenceStyles(prefs: PrintPreferences = DEFAULT_PRINT_PREFERENCES): void {
  if (typeof document === 'undefined') return;
  let styleEl = document.getElementById(GLOBAL_STYLE_ID) as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = GLOBAL_STYLE_ID;
    document.head.appendChild(styleEl);
  }
  const margin = Math.max(0, Math.min(40, prefs.marginMm));
  const safeBanglaCss = buildCustomPrintFontCss(prefs);

  styleEl.textContent = `
    :root {
      --pm-print-margin-mm: ${margin}mm;
    }
    ${safeBanglaCss}
    @media print {
      @page {
        margin: ${margin}mm !important;
      }
      .print-only-sheet:not(.a4-landscape-sheet):not(.preserve-card-scale) {
        padding: 4mm 6mm !important;
        box-sizing: border-box !important;
      }
      .a4-paper-sheet {
        padding: 0 !important;
      }
      .a4-landscape-sheet {
        padding: 3mm !important;
        box-sizing: border-box !important;
        width: 297mm !important;
        max-width: 297mm !important;
        height: 210mm !important;
        min-height: 210mm !important;
        max-height: 210mm !important;
      }
    }
  `;
}

export function savePrintPreferences(next: PrintPreferences): void {
  if (typeof window === 'undefined') return;
  const sanitized = sanitizePrintPreferences(next);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitized));
  } catch {
    // ignore storage quota errors
  }
  applyGlobalPrintPreferenceStyles(sanitized);
  window.dispatchEvent(new CustomEvent<PrintPreferences>(CHANGE_EVENT, { detail: sanitized }));
}

export function usePrintPreferences(): [
  PrintPreferences,
  (updater: Partial<PrintPreferences> | ((prev: PrintPreferences) => PrintPreferences)) => void,
] {
  const [prefs, setPrefs] = useState<PrintPreferences>(() => getPrintPreferences());

  useEffect(() => {
    applyGlobalPrintPreferenceStyles(prefs);
  }, [prefs]);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<PrintPreferences>;
      if (custom.detail) {
        setPrefs(sanitizePrintPreferences(custom.detail));
      }
    };
    const storageHandler = () => {
      setPrefs(getPrintPreferences());
    };
    window.addEventListener(CHANGE_EVENT, handler);
    window.addEventListener('storage', storageHandler);
    return () => {
      window.removeEventListener(CHANGE_EVENT, handler);
      window.removeEventListener('storage', storageHandler);
    };
  }, []);

  const updatePrefs = (
    updater: Partial<PrintPreferences> | ((prev: PrintPreferences) => PrintPreferences)
  ) => {
    const current = getPrintPreferences();
    const next = typeof updater === 'function' ? updater(current) : { ...current, ...updater };
    savePrintPreferences(next);
    setPrefs(getPrintPreferences());
  };

  return [prefs, updatePrefs];
}
