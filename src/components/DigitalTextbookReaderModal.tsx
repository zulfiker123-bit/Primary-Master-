import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileDown,
  FileText,
  FileUp,
  GraduationCap,
  Loader2,
  Plus,
  Printer,
  Search,
  X,
} from 'lucide-react';
import { BookChapterItem, ChapterOrganizedBook } from '../data/bookChapters';
import { toBanglaDigit } from '../utils/bangla';
import { buildFullDigitalTextbook } from '../utils/nctbFullBookBuilder';
import { exportElementToA4Pdf } from '../utils/pdfExport';
import { triggerSmartPrint } from '../utils/printHelper';
import {
  getImportedPdfBook,
  ImportedPdfBookRecord,
  NCTB_PDF_BOOKS_UPDATED_EVENT,
} from '../utils/textbookPdfStore';
import { smartExportWord } from '../utils/wordExport';
import { OfficialA4Letterhead } from './OfficialEmblems';

interface DigitalTextbookReaderModalProps {
  book: ChapterOrganizedBook;
  initialPage?: number;
  initialViewTab?: 'textbook' | 'guide';
  onClose: () => void;
  onOpenPdfImporter: (bookId: string) => void;
  onCreateDailyPlanFromChapter?: (book: ChapterOrganizedBook, chapter: BookChapterItem) => void;
}

export const DigitalTextbookReaderModal: React.FC<DigitalTextbookReaderModalProps> = ({
  book,
  initialPage = 1,
  initialViewTab = 'textbook',
  onClose,
  onOpenPdfImporter,
  onCreateDailyPlanFromChapter,
}) => {
  const [importedPdf, setImportedPdf] = useState<ImportedPdfBookRecord | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(Math.max(1, initialPage));
  const [jumpInput, setJumpInput] = useState<string>(String(Math.max(1, initialPage)));
  const [viewTab, setViewTab] = useState<'textbook' | 'guide'>(initialViewTab);
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg'>('md');
  const [tocSearch, setTocSearch] = useState('');
  const [pageSearch, setPageSearch] = useState('');
  const [exportingPdf, setExportingPdf] = useState(false);
  const [exportingWord, setExportingWord] = useState(false);
  const pageSheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let active = true;
    const load = () => {
      getImportedPdfBook(book.entry.id).then((rec) => {
        if (active) setImportedPdf(rec);
      });
    };
    load();
    const onUpdated = () => load();
    window.addEventListener(NCTB_PDF_BOOKS_UPDATED_EVENT, onUpdated);
    return () => {
      active = false;
      window.removeEventListener(NCTB_PDF_BOOKS_UPDATED_EVENT, onUpdated);
    };
  }, [book.entry.id]);

  const fullBook = useMemo(
    () => buildFullDigitalTextbook(book, importedPdf),
    [book, importedPdf]
  );

  const clampedPage = Math.max(1, Math.min(fullBook.totalPages, currentPage));
  const pageData = useMemo(
    () => fullBook.getPageData(clampedPage),
    [fullBook, clampedPage]
  );

  useEffect(() => {
    setJumpInput(String(clampedPage));
  }, [clampedPage]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        setCurrentPage((p) => Math.min(fullBook.totalPages, p + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentPage((p) => Math.max(1, p - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [fullBook.totalPages, onClose]);

  const filteredToc = useMemo(() => {
    const q = tocSearch.trim().toLowerCase();
    if (!q) return fullBook.toc;
    return fullBook.toc.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.termLabel.toLowerCase().includes(q) ||
        t.subLessons.some((s) => s.toLowerCase().includes(q)) ||
        t.pageRangeText.includes(q)
    );
  }, [fullBook.toc, tocSearch]);

  // Search across all imported PDF pages (or all book pages) when user types inside pageSearch
  const pageSearchHits = useMemo(() => {
    const q = pageSearch.trim().toLowerCase();
    if (!q || q.length < 2) return [];
    const hits: Array<{ page: number; title: string; snippet: string }> = [];

    if (importedPdf) {
      for (const p of importedPdf.pages) {
        if (p.bookPage < 1) continue;
        const lower = p.text.toLowerCase();
        const idx = lower.indexOf(q);
        if (idx >= 0) {
          const snippet = p.text.slice(Math.max(0, idx - 35), idx + 85).replace(/\s+/g, ' ');
          hits.push({
            page: p.bookPage,
            title: `পৃষ্ঠা ${toBanglaDigit(p.bookPage)} (মূল PDF)`,
            snippet: `...${snippet}...`,
          });
          if (hits.length >= 12) break;
        }
      }
    }

    if (hits.length < 12) {
      for (const t of fullBook.toc) {
        if (
          t.title.toLowerCase().includes(q) ||
          t.subLessons.some((s) => s.toLowerCase().includes(q)) ||
          (t.excerptUnit &&
            t.excerptUnit.excerptParagraphs.some((p) => p.toLowerCase().includes(q)))
        ) {
          if (!hits.some((h) => h.page === t.startPage)) {
            hits.push({
              page: t.startPage,
              title: `${t.title} (পৃষ্ঠা ${t.pageRangeText})`,
              snippet: t.subLessons.join(' · '),
            });
          }
          if (hits.length >= 12) break;
        }
      }
    }

    return hits;
  }, [pageSearch, importedPdf, fullBook.toc]);

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const enDigits = jumpInput
      .replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d).toString())
      .trim();
    const num = Number(enDigits);
    if (Number.isFinite(num) && num >= 1) {
      setCurrentPage(Math.min(fullBook.totalPages, Math.max(1, Math.trunc(num))));
    }
  };

  const handleExportPdf = async () => {
    if (!pageSheetRef.current || exportingPdf) return;
    setExportingPdf(true);
    try {
      await exportElementToA4Pdf(
        pageSheetRef.current,
        `${book.entry.id}-page-${clampedPage}`
      );
    } finally {
      setExportingPdf(false);
    }
  };

  const handleExportWord = async () => {
    if (!pageSheetRef.current || exportingWord) return;
    setExportingWord(true);
    try {
      await smartExportWord({
        element: pageSheetRef.current,
        filename: `${book.entry.id}-page-${clampedPage}`,
        preserveColors: true,
      });
    } finally {
      setExportingWord(false);
    }
  };

  const proseSizeClass =
    fontScale === 'sm'
      ? 'text-xs sm:text-sm leading-relaxed'
      : fontScale === 'lg'
      ? 'text-base sm:text-lg leading-loose'
      : 'text-sm sm:text-base leading-relaxed';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-xs p-2 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${book.entry.bookTitle} ডিজিটাল পাঠ্যবই রিডার`}
    >
      <div className="w-full max-w-6xl h-[94vh] rounded-2xl bg-[#F6F7F4] border border-stone-300 shadow-2xl flex flex-col overflow-hidden">
        {/* Top Command Header */}
        <header className="no-print flex flex-wrap items-center justify-between gap-2 bg-[#102A23] text-white px-4 py-3 shrink-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[11px] text-emerald-200">
              <span>{book.entry.classLevel}</span>
              <span aria-hidden="true">·</span>
              <span>{book.entry.subject}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                সূচিপত্র অনুযায়ী মোট {toBanglaDigit(fullBook.totalPages)} পৃষ্ঠা
              </span>
              {importedPdf && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-300 font-semibold">
                    মূল NCTB PDF সংযুক্ত ({toBanglaDigit(importedPdf.totalPdfPages)} পৃষ্ঠা)
                  </span>
                </>
              )}
            </div>
            <h2 className="text-sm sm:text-base font-bold text-white truncate">
              {book.entry.bookTitle}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenPdfImporter(book.entry.id)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 text-slate-950 px-3 py-1.5 text-xs font-bold hover:bg-amber-300 transition-colors whitespace-nowrap"
            >
              <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{importedPdf ? 'PDF আপডেট করুন' : 'NCTB PDF টেক্সট যুক্ত করুন'}</span>
            </button>

            <a
              href={book.entry.nctbPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:inline-flex items-center gap-1 rounded-xl bg-white/10 px-2.5 py-1.5 text-xs font-medium text-emerald-100 hover:bg-white/20 whitespace-nowrap"
            >
              <span>NCTB পোর্টাল</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="বন্ধ করুন"
              className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </header>

        {/* Two-Zone Desktop Reader (Left: সূচিপত্র ও পৃষ্ঠা জাম্প | Right: Active Page Stage) */}
        <div className="flex-1 min-h-0 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
          {/* LEFT SIDEBAR: সূচিপত্র (Table of Contents) */}
          <aside className="no-print lg:col-span-4 border-b lg:border-b-0 lg:border-r border-stone-200 bg-white flex flex-col min-h-0 max-h-[38vh] lg:max-h-none">
            <div className="p-3.5 border-b border-stone-200 space-y-2.5 shrink-0">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                  সূচিপত্র (অধ্যায় ও পৃষ্ঠা নম্বর)
                </h3>
                <span className="text-[11px] font-semibold text-emerald-800 tabular-nums">
                  {toBanglaDigit(fullBook.toc.length)}টি পাঠ/ইউনিট
                </span>
              </div>

              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={tocSearch}
                  onChange={(e) => setTocSearch(e.target.value)}
                  placeholder="সূচিপত্রে অধ্যায় বা পাঠ খুঁজুন..."
                  className="w-full rounded-lg border border-stone-200 bg-stone-50 pl-8 pr-2.5 py-1.5 text-xs focus:border-emerald-700 focus:bg-white focus:outline-none"
                />
              </div>

              {/* Direct Page Jump */}
              <form onSubmit={handleJumpSubmit} className="flex items-center gap-1.5">
                <label htmlFor="book-page-jump" className="text-[11px] font-semibold text-slate-600 whitespace-nowrap">
                  পৃষ্ঠায় যান:
                </label>
                <input
                  id="book-page-jump"
                  type="text"
                  value={jumpInput}
                  onChange={(e) => setJumpInput(e.target.value)}
                  className="w-16 rounded-lg border border-stone-300 bg-white px-2 py-1 text-xs font-bold text-center tabular-nums focus:border-emerald-700 focus:outline-none"
                />
                <span className="text-[11px] text-slate-500 tabular-nums">
                  / {toBanglaDigit(fullBook.totalPages)}
                </span>
                <button
                  type="submit"
                  className="ml-auto rounded-lg bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-slate-800"
                >
                  খুলুন
                </button>
              </form>
            </div>

            {/* TOC List */}
            <div className="flex-1 overflow-y-auto p-2.5 space-y-1.5">
              {filteredToc.map((item) => {
                const isActive = item.id === pageData.tocEntry.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentPage(item.startPage)}
                    className={`w-full text-left rounded-xl border px-3 py-2.5 transition-colors ${
                      isActive
                        ? 'border-emerald-700 bg-emerald-50 text-slate-950'
                        : 'border-stone-200/80 bg-stone-50/50 text-slate-800 hover:bg-stone-100/70'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-bold leading-snug">
                        {toBanglaDigit(item.chapterNumber)}. {item.title}
                      </span>
                      <span className="shrink-0 text-[11px] font-bold text-emerald-800 tabular-nums whitespace-nowrap">
                        পৃ. {item.pageRangeText}
                      </span>
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                      <span>{item.termLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate max-w-[200px]">
                        {item.subLessons.slice(0, 2).join(', ')}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* RIGHT MAIN STAGE: Page-by-Page Text Reader */}
          <div className="lg:col-span-8 flex flex-col min-h-0 overflow-hidden">
            {/* Stage Toolbar */}
            <div className="no-print bg-white border-b border-stone-200 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 shrink-0">
              {/* Prev / Next + Page Counter */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={clampedPage <= 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-stone-50 disabled:opacity-40 whitespace-nowrap"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>পূর্ববর্তী পৃষ্ঠা</span>
                </button>
                <span className="px-2 text-xs font-bold text-slate-900 tabular-nums whitespace-nowrap">
                  পৃষ্ঠা {toBanglaDigit(clampedPage)} / {toBanglaDigit(fullBook.totalPages)}
                </span>
                <button
                  type="button"
                  disabled={clampedPage >= fullBook.totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(fullBook.totalPages, p + 1))}
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-stone-50 disabled:opacity-40 whitespace-nowrap"
                >
                  <span>পরবর্তী পৃষ্ঠা</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* View Mode & Font Scale & Export */}
              <div className="flex flex-wrap items-center gap-1.5">
                <div className="inline-flex rounded-lg bg-stone-100 p-0.5">
                  <button
                    type="button"
                    onClick={() => setViewTab('textbook')}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${
                      viewTab === 'textbook'
                        ? 'bg-white text-emerald-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>পাঠ্যবই পৃষ্ঠা</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewTab('guide')}
                    className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${
                      viewTab === 'guide'
                        ? 'bg-white text-emerald-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>TG ও পাঠটীকা</span>
                  </button>
                </div>

                {/* Font size adjuster */}
                <div className="inline-flex items-center rounded-lg border border-stone-200 bg-white overflow-hidden">
                  {(['sm', 'md', 'lg'] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setFontScale(sz)}
                      title="টেক্সট সাইজ"
                      className={`px-2 py-1 text-[11px] font-bold ${
                        fontScale === sz
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-600 hover:bg-stone-100'
                      }`}
                    >
                      {sz === 'sm' ? 'অ-' : sz === 'md' ? 'অ' : 'অ+'}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleExportWord}
                  disabled={exportingWord}
                  className="inline-flex items-center gap-1 rounded-lg bg-sky-700 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-800 disabled:opacity-60 whitespace-nowrap"
                >
                  {exportingWord ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <FileText className="h-3.5 w-3.5" />
                  )}
                  <span>Word</span>
                </button>
                <button
                  type="button"
                  onClick={handleExportPdf}
                  disabled={exportingPdf}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-800 disabled:opacity-60 whitespace-nowrap"
                >
                  {exportingPdf ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <FileDown className="h-3.5 w-3.5" />
                  )}
                  <span>PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    triggerSmartPrint({
                      element: pageSheetRef.current,
                      filename: `${book.entry.id}-page-${clampedPage}`,
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>প্রিন্ট</span>
                </button>
              </div>
            </div>

            {/* Quick Full-Book Text Search Bar */}
            <div className="no-print bg-stone-50 border-b border-stone-200 px-4 py-2 shrink-0 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="relative flex-1 min-w-[220px]">
                  <Search
                    className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={pageSearch}
                    onChange={(e) => setPageSearch(e.target.value)}
                    placeholder="পূর্ণ বইয়ের যেকোনো শব্দ বা পাঠ খুঁজুন (যেকোনো পৃষ্ঠা থেকে)..."
                    className="w-full rounded-lg border border-stone-200 bg-white pl-8 pr-3 py-1.5 text-xs focus:border-emerald-700 focus:outline-none"
                  />
                </div>
                {onCreateDailyPlanFromChapter && pageData.tocEntry.chapterItem && (
                  <button
                    type="button"
                    onClick={() => {
                      onCreateDailyPlanFromChapter(book, pageData.tocEntry.chapterItem!);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>এই পাঠের দৈনিক পাঠ পরিকল্পনা তৈরি করুন</span>
                  </button>
                )}
              </div>

              {pageSearchHits.length > 0 && (
                <div className="max-h-32 overflow-y-auto rounded-lg border border-stone-200 bg-white divide-y divide-stone-100">
                  {pageSearchHits.map((hit, idx) => (
                    <button
                      key={`${hit.page}-${idx}`}
                      type="button"
                      onClick={() => {
                        setCurrentPage(hit.page);
                        setPageSearch('');
                      }}
                      className="w-full text-left px-3 py-1.5 hover:bg-emerald-50 text-xs flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <span className="font-bold text-emerald-900">{hit.title}</span>
                        <span className="block text-[11px] text-slate-600 truncate">
                          {hit.snippet}
                        </span>
                      </div>
                      <span className="text-[11px] font-bold text-blue-700 whitespace-nowrap shrink-0">
                        পৃ. {toBanglaDigit(hit.page)} →
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Printable & Readable Page Canvas */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-5">
              <div
                ref={pageSheetRef}
                className="print-only-sheet mx-auto max-w-3xl rounded-2xl bg-[#FDFCF8] border border-stone-300 shadow-sm p-5 sm:p-8 space-y-5"
              >
                <OfficialA4Letterhead
                  schoolName={book.entry.bookTitle}
                  addressLine={`${book.entry.classLevel} · ${book.entry.subject} · ${pageData.tocEntry.termLabel}`}
                  subtitle={`${pageData.tocEntry.title} · ${pageData.pageProgressText}`}
                  compact
                />

                {/* Sub-lesson focus strip */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-y border-stone-200 py-2.5 text-xs text-slate-700">
                  <div>
                    <span className="text-slate-500">নির্ধারিত পাঠ্যাংশ: </span>
                    <strong className="text-slate-950">{pageData.subLessonFocus}</strong>
                  </div>
                  <div className="font-bold text-emerald-900 tabular-nums">
                    পৃষ্ঠা: {toBanglaDigit(clampedPage)}
                  </div>
                </div>

                {viewTab === 'textbook' ? (
                  <div className="space-y-5">
                    {/* 1. If User Imported Real NCTB PDF Text for this page, render it first prominently */}
                    {pageData.importedPdfPageText && (
                      <section className="rounded-xl border border-emerald-300 bg-white p-4 sm:p-5 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-2 text-xs">
                          <span className="font-bold text-emerald-950">
                            মূল NCTB PDF থেকে সংযুক্ত টেক্সট (পৃষ্ঠা {toBanglaDigit(clampedPage)})
                          </span>
                          {pageData.importedPdfPhysicalPage && (
                            <span className="text-slate-500 tabular-nums">
                              PDF ফাইল পৃষ্ঠা: {toBanglaDigit(pageData.importedPdfPhysicalPage)}
                            </span>
                          )}
                        </div>
                        <div
                          className={`${proseSizeClass} text-slate-900 whitespace-pre-line font-sans`}
                          dir={book.entry.subject === 'English for Today' ? 'ltr' : 'auto'}
                        >
                          {pageData.importedPdfPageText}
                        </div>
                      </section>
                    )}

                    {/* 2. Built-in Structured Textbook Excerpt Paragraphs */}
                    <section className="rounded-xl border border-stone-200 bg-white p-4 sm:p-5 space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-2">
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900">
                          {pageData.importedPdfPageText
                            ? `অধ্যায় সারসংক্ষেপ ও অনুশীলন পাঠ: ${pageData.subLessonFocus}`
                            : pageData.excerptUnit?.subSectionTitle || pageData.subLessonFocus}
                        </h3>
                        <span className="text-[11px] font-semibold text-slate-500 tabular-nums">
                          অধ্যায় পৃষ্ঠা: {pageData.tocEntry.pageRangeText}
                        </span>
                      </div>

                      <div
                        className={`space-y-3 text-slate-900 ${proseSizeClass}`}
                        dir={pageData.excerptUnit?.isEnglish ? 'ltr' : 'auto'}
                      >
                        {pageData.paragraphs.map((para, idx) => (
                          <p key={idx}>{para}</p>
                        ))}
                      </div>

                      {/* Textbook Box (Poems, Dialogues, Formulas, Concepts) */}
                      {pageData.boxLines && pageData.boxLines.length > 0 && (
                        <div className="rounded-xl border border-amber-300 bg-amber-50/75 p-4 space-y-2 mt-2">
                          <p className="text-xs sm:text-sm font-bold text-amber-950">
                            {pageData.boxTitle || 'পাঠ্যবইয়ের মূল উদাহরণ ও সূত্র বক্স'}
                          </p>
                          <ul
                            className="space-y-1.5 pl-4 list-disc text-xs sm:text-sm text-slate-800 leading-relaxed"
                            dir={pageData.excerptUnit?.isEnglish ? 'ltr' : 'auto'}
                          >
                            {pageData.boxLines.map((line, i) => (
                              <li key={i}>{line}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      <p className="text-xs text-emerald-900 pt-1">
                        <strong>পঠন নির্দেশনা:</strong> {pageData.readAloudTip}
                      </p>
                    </section>

                    {/* 3. Word Meanings Table */}
                    {pageData.wordMeanings.length > 0 && (
                      <section className="space-y-2">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                          নতুন শব্দ ও শব্দার্থ (পাঠ্যবই অনুশীলনী)
                        </h4>
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse border border-stone-300 text-xs sm:text-sm bg-white">
                            <thead>
                              <tr className="bg-stone-100 text-slate-900 text-left">
                                <th className="border border-stone-300 px-2.5 py-1.5 w-1/4">শব্দ / Word</th>
                                <th className="border border-stone-300 px-2.5 py-1.5 w-1/3">অর্থ</th>
                                <th className="border border-stone-300 px-2.5 py-1.5">বাক্য / প্রয়োগ</th>
                              </tr>
                            </thead>
                            <tbody>
                              {pageData.wordMeanings.map((wm, idx) => (
                                <tr key={idx}>
                                  <td className="border border-stone-300 px-2.5 py-1.5 font-bold text-slate-900">
                                    {wm.word}
                                  </td>
                                  <td className="border border-stone-300 px-2.5 py-1.5 text-slate-800">
                                    {wm.meaning}
                                  </td>
                                  <td className="border border-stone-300 px-2.5 py-1.5 text-slate-700">
                                    {wm.example}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </section>
                    )}

                    {/* 4. Exercise Questions */}
                    {pageData.exerciseQuestions.length > 0 && (
                      <section className="rounded-xl border border-stone-200 bg-white p-4 space-y-2.5">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900 border-b border-stone-200 pb-1.5">
                          অনুশীলনীর প্রশ্ন ও উত্তর নির্দেশিকা
                        </h4>
                        <div className="space-y-2">
                          {pageData.exerciseQuestions.map((ex, idx) => (
                            <div
                              key={idx}
                              className="rounded-lg border border-stone-200 bg-stone-50/70 p-3 text-xs sm:text-sm space-y-1"
                            >
                              <p className="text-[11px] font-bold text-emerald-900">
                                প্রশ্ন {toBanglaDigit(idx + 1)} · {ex.label}
                              </p>
                              <p className="font-semibold text-slate-900">{ex.question}</p>
                              <p className="text-xs text-slate-700">
                                <strong>উত্তর সূত্র:</strong> {ex.answerHint}
                              </p>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Quick Sub-Lessons Page Footer Index */}
                    <div className="no-print rounded-xl border border-stone-200 bg-stone-50 p-3 space-y-2">
                      <div className="text-[11px] font-bold text-slate-700">
                        এই অধ্যায়ের সকল পৃষ্ঠা দ্রুত খুলুন (পৃষ্ঠা {pageData.tocEntry.pageRangeText}):
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {Array.from(
                          {
                            length: Math.min(
                              24,
                              pageData.tocEntry.endPage - pageData.tocEntry.startPage + 1
                            ),
                          },
                          (_, idx) => pageData.tocEntry.startPage + idx
                        ).map((pNum) => (
                          <button
                            key={pNum}
                            type="button"
                            onClick={() => setCurrentPage(pNum)}
                            className={`h-7 min-w-8 px-1.5 rounded-md text-xs font-bold tabular-nums border transition-colors ${
                              pNum === clampedPage
                                ? 'bg-[#102A23] text-white border-[#102A23]'
                                : 'bg-white text-slate-700 border-stone-200 hover:bg-emerald-50'
                            }`}
                          >
                            {toBanglaDigit(pNum)}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Teacher Guide & Outcomes View for this Page/Unit */
                  <div className="space-y-4">
                    <div className="rounded-xl border border-stone-200 bg-white p-4 space-y-2">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                        শিখনফল (পাঠ্যবই পৃষ্ঠা {toBanglaDigit(clampedPage)})
                      </h4>
                      <ul className="list-disc pl-5 space-y-1 text-xs sm:text-sm text-slate-800">
                        {pageData.learningOutcomes.map((lo, idx) => (
                          <li key={idx}>{lo}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2">
                      <h4 className="text-xs sm:text-sm font-bold text-emerald-950">
                        শিক্ষক সহায়িকা (TG) — শ্রেণিকক্ষে পাঠদান ধাপ
                      </h4>
                      <ol className="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-slate-800">
                        {pageData.teacherGuideSteps.map((step, idx) => (
                          <li key={idx}>{step}</li>
                        ))}
                      </ol>
                      {pageData.teachingMaterials.length > 0 && (
                        <p className="text-xs text-slate-700 pt-1">
                          <strong>উপকরণ:</strong> {pageData.teachingMaterials.join(' · ')}
                        </p>
                      )}
                      <p className="text-xs text-slate-800">
                        <strong>বাড়ির কাজ:</strong> {pageData.homework}
                      </p>
                    </div>
                  </div>
                )}

                {/* Bottom Textbook Page Footer */}
                <div className="pt-4 border-t border-stone-200 flex items-center justify-between text-xs text-slate-500 tabular-nums">
                  <span>{book.entry.bookTitle}</span>
                  <span className="font-bold text-slate-800">
                    পৃষ্ঠা {toBanglaDigit(clampedPage)} / {toBanglaDigit(fullBook.totalPages)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
