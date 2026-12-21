import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Printer,
  FileCheck2,
  EyeOff,
  FileDown,
  FileText,
  Loader2,
  CheckCircle2,
  AlertCircle,
  X,
} from 'lucide-react';
import { RouteKey } from '../types';
import { PrintStatusDetail } from '../utils/printHelper';
import { smartExportWord } from '../utils/wordExport';

interface PageShellProps {
  title: string;
  subtitle?: string;
  onNavigate: (route: RouteKey) => void;
  onPrint?: () => void;
  printLabel?: string;
  printReady?: boolean;
  onTogglePrintReady?: () => void;
  onExportPdf?: () => void;
  exportingPdf?: boolean;
  pdfLabel?: string;
  onExportWord?: () => void;
  exportingWord?: boolean;
  wordLabel?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}

export const PageShell: React.FC<PageShellProps> = ({
  title,
  subtitle,
  onNavigate,
  onPrint,
  printLabel = 'প্রিন্ট করুন',
  printReady = false,
  onTogglePrintReady,
  onExportPdf,
  exportingPdf = false,
  pdfLabel = 'PDF ডাউনলোড',
  onExportWord,
  exportingWord = false,
  wordLabel = 'Word (.docx)',
  actions,
  children,
}) => {
  const [printStatus, setPrintStatus] = useState<PrintStatusDetail | null>(null);
  const [localExportingWord, setLocalExportingWord] = useState(false);

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<PrintStatusDetail>;
      if (custom.detail) {
        setPrintStatus(custom.detail.state === 'idle' ? null : custom.detail);
      }
    };
    window.addEventListener('app-print-status', handler);
    return () => window.removeEventListener('app-print-status', handler);
  }, []);

  const isPrinting = printStatus?.state === 'loading';
  const isWordBusy = exportingWord || localExportingWord;
  const hasPrintFeatures = Boolean(onPrint || onExportPdf || onExportWord || onTogglePrintReady);

  const handleWordClick = async () => {
    if (isWordBusy) return;
    if (onExportWord) {
      onExportWord();
      return;
    }
    setLocalExportingWord(true);
    try {
      const safeTitle =
        title
          .trim()
          .replace(/[^\u0980-\u09FFa-zA-Z0-9\s_-]/g, '')
          .replace(/\s+/g, '-')
          .slice(0, 48) || 'document';
      await smartExportWord({
        filename: `${safeTitle}-${new Date().toISOString().slice(0, 10)}`,
      });
    } catch {
      window.dispatchEvent(
        new CustomEvent('app-print-status', {
          detail: {
            state: 'error',
            message: 'MS Word (.docx) ফাইল তৈরি করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
          },
        })
      );
    } finally {
      setLocalExportingWord(false);
    }
  };

  return (
    <div
      className={
        printReady
          ? 'min-h-screen bg-slate-200/75 px-3 sm:px-6 py-5 sm:py-8'
          : 'mx-auto max-w-6xl px-4 sm:px-6 pt-5 pb-20 md:pb-12'
      }
    >
      {printReady ? (
        <div className="no-print mx-auto max-w-5xl mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-300 px-4 py-3 shadow-sm">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700">
            <FileCheck2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
            <span>স্ট্যান্ডার্ড A4 প্রিন্ট-রেডি প্রিভিউ</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {onTogglePrintReady && (
              <button
                type="button"
                onClick={onTogglePrintReady}
                aria-pressed={printReady}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap"
              >
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                <span>এডিটে ফিরুন</span>
              </button>
            )}
            {(onExportWord || hasPrintFeatures) && (
              <button
                type="button"
                onClick={() => void handleWordClick()}
                disabled={isWordBusy}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-sky-700 bg-sky-700 px-3.5 text-xs font-semibold text-white hover:bg-sky-800 disabled:opacity-60 transition-colors whitespace-nowrap"
              >
                {isWordBusy ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{isWordBusy ? 'Word তৈরি হচ্ছে...' : wordLabel}</span>
              </button>
            )}
            {onExportPdf && (
              <button
                type="button"
                onClick={onExportPdf}
                disabled={exportingPdf}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-emerald-600 bg-emerald-600 px-3.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60 transition-colors whitespace-nowrap"
              >
                {exportingPdf ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{exportingPdf ? 'PDF তৈরি হচ্ছে...' : pdfLabel}</span>
              </button>
            )}
            {onPrint && (
              <button
                type="button"
                onClick={onPrint}
                disabled={isPrinting}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#102A23] px-4 text-xs font-semibold text-white hover:bg-emerald-900 disabled:opacity-60 transition-colors whitespace-nowrap"
              >
                {isPrinting ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{isPrinting ? 'প্রস্তুত হচ্ছে...' : printLabel}</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="no-print mb-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 rounded-2xl bg-white border border-slate-200/90 p-4 sm:px-6 shadow-xs">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>হোমে ফিরুন</span>
            </button>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl font-bold text-slate-900 truncate">{title}</h1>
              {subtitle && <p className="text-xs text-slate-500 truncate mt-0.5">{subtitle}</p>}
            </div>
          </div>

          {(actions || hasPrintFeatures) && (
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {actions}
              {onTogglePrintReady && (
                <button
                  type="button"
                  onClick={onTogglePrintReady}
                  aria-pressed={printReady}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3.5 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0"
                >
                  <FileCheck2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>Print-ready (A4)</span>
                </button>
              )}
              {(onExportWord || hasPrintFeatures) && (
                <button
                  type="button"
                  onClick={() => void handleWordClick()}
                  disabled={isWordBusy}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-sky-700 px-3.5 text-xs sm:text-sm font-semibold text-white hover:bg-sky-800 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                >
                  {isWordBusy ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <FileText className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{isWordBusy ? 'Word তৈরি হচ্ছে...' : wordLabel}</span>
                </button>
              )}
              {onExportPdf && (
                <button
                  type="button"
                  onClick={onExportPdf}
                  disabled={exportingPdf}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                >
                  {exportingPdf ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <FileDown className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{exportingPdf ? 'PDF তৈরি হচ্ছে...' : pdfLabel}</span>
                </button>
              )}
              {onPrint && (
                <button
                  type="button"
                  onClick={onPrint}
                  disabled={isPrinting}
                  className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-[#102A23] px-4 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-900 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                >
                  {isPrinting ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Printer className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{isPrinting ? 'প্রস্তুত হচ্ছে...' : printLabel}</span>
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {printStatus && (
        <div
          role="status"
          className={`no-print mb-4 mx-auto ${
            printReady ? 'max-w-5xl' : ''
          } flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-xs sm:text-sm ${
            printStatus.state === 'error'
              ? 'border-rose-200 bg-rose-50 text-rose-900'
              : 'border-emerald-200 bg-emerald-50 text-emerald-900'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            {printStatus.state === 'loading' ? (
              <Loader2 className="h-4 w-4 text-emerald-700 animate-spin shrink-0" aria-hidden="true" />
            ) : printStatus.state === 'error' ? (
              <AlertCircle className="h-4 w-4 text-rose-600 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
            )}
            <span>{printStatus.message}</span>
          </div>
          {printStatus.state !== 'loading' && (
            <button
              type="button"
              onClick={() => setPrintStatus(null)}
              aria-label="বার্তা বন্ধ করুন"
              className="p-1 opacity-70 hover:opacity-100 shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      )}

      {children}
    </div>
  );
};
