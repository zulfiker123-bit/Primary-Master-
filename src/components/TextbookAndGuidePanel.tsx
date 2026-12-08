import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  ExternalLink,
  FileDown,
  FileText,
  FileUp,
  GraduationCap,
  Home,
  Layers,
  Loader2,
  PackageOpen,
  Plus,
  Printer,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { OfficialA4Letterhead } from './OfficialEmblems';
import { DigitalTextbookReaderModal } from './DigitalTextbookReaderModal';
import { NctbPdfImportModal } from './NctbPdfImportModal';
import { CLASS_LEVELS } from '../data/curriculum';
import {
  BookChapterItem,
  CHAPTER_ORGANIZED_BOOKS,
  ChapterOrganizedBook,
  TOTAL_BOOK_CHAPTERS,
} from '../data/bookChapters';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { BookNoteItem, RouteKey } from '../types';
import { toBanglaDigit } from '../utils/bangla';
import { buildFullDigitalTextbook } from '../utils/nctbFullBookBuilder';
import { exportElementToA4Pdf } from '../utils/pdfExport';
import { triggerSmartPrint } from '../utils/printHelper';
import {
  ImportedPdfBookMeta,
  listImportedPdfBooksMeta,
  NCTB_PDF_BOOKS_UPDATED_EVENT,
} from '../utils/textbookPdfStore';
import { smartExportWord } from '../utils/wordExport';

export type LibraryMode = 'textbooks' | 'teacher_guides';
type TextbookSubView = 'cards' | 'annual_matrix';
type ReaderMode = 'book' | 'tg';

interface TextbookAndGuidePanelProps {
  mode: LibraryMode;
  sheetRef: React.RefObject<HTMLDivElement | null>;
  selectedClass: string;
  onChangeSelectedClass: (cls: string) => void;
  onNavigate: (route: RouteKey) => void;
  onCreateDailyPlanFromChapter?: (book: ChapterOrganizedBook, chapter: BookChapterItem) => void;
}

export const TextbookAndGuidePanel: React.FC<TextbookAndGuidePanelProps> = ({
  mode,
  sheetRef,
  selectedClass,
  onChangeSelectedClass,
  onNavigate,
  onCreateDailyPlanFromChapter,
}) => {
  const [customNotes] = useLocalStorage<BookNoteItem[]>('custom_book_notes_v1', []);
  const [completedChapters, setCompletedChapters] = useLocalStorage<Record<string, boolean>>(
    'nctb_completed_chapters_v1',
    {}
  );

  const [textbookSubView, setTextbookSubView] = useState<TextbookSubView>('cards');
  const [searchQuery, setSearchQuery] = useState('');
  const [exportingModalPdf, setExportingModalPdf] = useState(false);
  const [exportingModalWord, setExportingModalWord] = useState(false);
  const readerSheetRef = useRef<HTMLDivElement>(null);

  const [importedMetaMap, setImportedMetaMap] = useState<Record<string, ImportedPdfBookMeta>>({});
  const [pdfImportModalBookId, setPdfImportModalBookId] = useState<string | null>(null);
  const [digitalReaderTarget, setDigitalReaderTarget] = useState<{
    book: ChapterOrganizedBook;
    initialPage: number;
    initialViewTab: 'textbook' | 'guide';
  } | null>(null);

  const [readerState, setReaderState] = useState<{
    book: ChapterOrganizedBook;
    mode: ReaderMode;
    chapterIdx: number;
  } | null>(null);

  useEffect(() => {
    let active = true;
    const refresh = () => {
      listImportedPdfBooksMeta().then((map) => {
        if (active) setImportedMetaMap(map);
      });
    };
    refresh();
    window.addEventListener(NCTB_PDF_BOOKS_UPDATED_EVENT, refresh);
    return () => {
      active = false;
      window.removeEventListener(NCTB_PDF_BOOKS_UPDATED_EVENT, refresh);
    };
  }, []);

  // Prebuild full page-by-page index metadata for every book so TOC & page numbers are always crisp
  const bookIndexMap = useMemo(() => {
    const map = new Map<string, ReturnType<typeof buildFullDigitalTextbook>>();
    for (const book of CHAPTER_ORGANIZED_BOOKS) {
      map.set(book.entry.id, buildFullDigitalTextbook(book, null));
    }
    return map;
  }, []);

  const totalIndexedPages = useMemo(() => {
    let sum = 0;
    bookIndexMap.forEach((b) => {
      sum += b.totalPages;
    });
    return sum;
  }, [bookIndexMap]);

  const importedBooksCount = Object.keys(importedMetaMap).length;

  const filteredBooks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CHAPTER_ORGANIZED_BOOKS.filter(({ entry, chapters }) => {
      if (selectedClass !== 'সকল শ্রেণি' && entry.classLevel !== selectedClass) {
        return false;
      }
      if (!q) return true;
      const fullInfo = bookIndexMap.get(entry.id);
      const hay = [
        entry.classLevel,
        entry.subject,
        entry.bookTitle,
        entry.teacherGuideTitle,
        ...chapters.flatMap((c) => [c.title, c.termLabel, c.bookSummary, ...c.learningOutcomes]),
        ...(fullInfo?.toc.flatMap((t) => [t.title, ...t.subLessons]) || []),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [selectedClass, searchQuery, bookIndexMap]);

  const matchingNotes = useMemo(
    () =>
      customNotes.filter(
        (n) => selectedClass === 'সকল শ্রেণি' || n.classLevel === selectedClass
      ),
    [customNotes, selectedClass]
  );

  const completedCount = useMemo(
    () => Object.values(completedChapters).filter(Boolean).length,
    [completedChapters]
  );

  const toggleChapterComplete = (chapterId: string) => {
    setCompletedChapters((prev) => ({ ...prev, [chapterId]: !prev[chapterId] }));
  };

  const openChapterReader = (
    book: ChapterOrganizedBook,
    chapterIdx: number,
    modeOverride?: ReaderMode
  ) => {
    const resolvedMode: ReaderMode =
      modeOverride || (mode === 'teacher_guides' ? 'tg' : 'book');

    if (resolvedMode === 'book') {
      const fullInfo = bookIndexMap.get(book.entry.id);
      const targetToc = fullInfo?.toc[Math.min(chapterIdx, (fullInfo?.toc.length || 1) - 1)];
      setDigitalReaderTarget({
        book,
        initialPage: targetToc?.startPage || 1,
        initialViewTab: 'textbook',
      });
      return;
    }

    setReaderState({
      book,
      mode: resolvedMode,
      chapterIdx: Math.max(0, Math.min(chapterIdx, book.chapters.length - 1)),
    });
  };

  const activeChapter: BookChapterItem | null = readerState
    ? readerState.book.chapters[readerState.chapterIdx] || null
    : null;

  const handleModalExportPdf = async (el: HTMLElement | null, filename: string) => {
    if (!el || exportingModalPdf) return;
    setExportingModalPdf(true);
    try {
      await exportElementToA4Pdf(el, filename);
    } finally {
      setExportingModalPdf(false);
    }
  };

  const handleModalExportWord = async (el: HTMLElement | null, filename: string) => {
    if (!el || exportingModalWord) return;
    setExportingModalWord(true);
    try {
      await smartExportWord({
        element: el,
        filename,
        preserveColors: true,
      });
    } finally {
      setExportingModalWord(false);
    }
  };

  return (
    <div className="space-y-4">
      {/* Filter, PDF Import Action & Progress Header Bar */}
      <div className="no-print rounded-2xl bg-white border border-stone-200 p-4 sm:p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {['সকল শ্রেণি', ...CLASS_LEVELS].map((cls) => (
              <button
                key={cls}
                type="button"
                onClick={() => onChangeSelectedClass(cls)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedClass === cls
                    ? 'bg-[#102A23] text-white'
                    : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
                }`}
              >
                {cls}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {mode === 'textbooks' && (
              <button
                type="button"
                onClick={() =>
                  setPdfImportModalBookId(
                    filteredBooks[0]?.entry.id || CHAPTER_ORGANIZED_BOOKS[0]?.entry.id || ''
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300 transition-colors whitespace-nowrap"
              >
                <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
                <span>NCTB PDF থেকে টেক্সট যুক্ত করুন</span>
              </button>
            )}

            <div className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-xs font-semibold text-slate-800 tabular-nums">
              <Layers className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              {mode === 'textbooks' ? (
                <span>
                  {toBanglaDigit(CHAPTER_ORGANIZED_BOOKS.length)}টি বই · {toBanglaDigit(totalIndexedPages)} পৃষ্ঠা
                  {importedBooksCount > 0 ? ` · ${toBanglaDigit(importedBooksCount)} PDF যুক্ত` : ''}
                </span>
              ) : (
                <span>
                  সম্পন্ন অধ্যায়: {toBanglaDigit(completedCount)} / {toBanglaDigit(TOTAL_BOOK_CHAPTERS)}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-stone-100">
          {mode === 'textbooks' ? (
            <div className="inline-flex items-center gap-1 rounded-xl bg-stone-100 p-1">
              <button
                type="button"
                onClick={() => setTextbookSubView('cards')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  textbookSubView === 'cards'
                    ? 'bg-white text-emerald-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>সূচিপত্র ও পৃষ্ঠাভিত্তিক পাঠ্যবই</span>
              </button>
              <button
                type="button"
                onClick={() => setTextbookSubView('annual_matrix')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  textbookSubView === 'annual_matrix'
                    ? 'bg-white text-emerald-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>বার্ষিক প্রান্তিক সূচি ছক</span>
              </button>
            </div>
          ) : (
            <div className="text-xs font-medium text-slate-600 flex items-center gap-1.5">
              <GraduationCap className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <span>অধ্যায়ভিত্তিক শ্রেণিকক্ষ পাঠদান নির্দেশনা (TG), উপকরণ ও পাঠটীকা</span>
            </div>
          )}

          <div className="relative w-full sm:w-72">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="বই, সূচিপত্র বা পাঠ খুঁজুন..."
              className="w-full rounded-xl border border-stone-200 bg-stone-50 pl-9 pr-3 py-2 text-xs sm:text-sm focus:border-emerald-700 focus:bg-white focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Textbook Cards OR Teacher's Guide Cards */}
      {(mode === 'teacher_guides' || textbookSubView === 'cards') && (
        <div ref={sheetRef} className="print-only-sheet space-y-4">
          {filteredBooks.length === 0 ? (
            <div className="rounded-2xl bg-white border border-stone-200 p-8 text-center text-sm text-slate-500">
              নির্বাচিত শ্রেণি বা অনুসন্ধানে কোনো বই বা অধ্যায় পাওয়া যায়নি।
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filteredBooks.map((book) => {
                const { entry, chapters } = book;
                const isTG = mode === 'teacher_guides';
                const heading = isTG ? entry.teacherGuideTitle : entry.bookTitle;
                const fullBookInfo = bookIndexMap.get(entry.id);
                const tocList = fullBookInfo?.toc || [];
                const importedMeta = importedMetaMap[entry.id];
                const totalPages = importedMeta
                  ? Math.max(fullBookInfo?.totalPages || 1, importedMeta.totalPdfPages - importedMeta.bookPageStartOffset)
                  : fullBookInfo?.totalPages || chapters.length * 8;
                const doneInBook = chapters.filter((ch) => completedChapters[ch.id]).length;

                return (
                  <article
                    key={entry.id}
                    className="rounded-2xl bg-white border border-stone-200 p-5 hover:border-emerald-400 transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600">
                            <span className="font-bold text-emerald-800">{entry.classLevel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold">{entry.subject}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums font-semibold text-slate-700">
                              পৃষ্ঠা ১–{toBanglaDigit(totalPages)}
                            </span>
                          </div>
                          <h3 className="text-base font-bold text-slate-900 mt-1">{heading}</h3>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {importedMeta
                              ? `মূল PDF সংযুক্ত (${importedMeta.fileName} · ${toBanglaDigit(
                                  importedMeta.totalPdfPages
                                )} পৃষ্ঠা)`
                              : entry.editionNote}
                          </p>
                        </div>

                        <span className="shrink-0 text-[11px] font-bold text-emerald-900 tabular-nums whitespace-nowrap">
                          {isTG
                            ? `${toBanglaDigit(doneInBook)}/${toBanglaDigit(chapters.length)} অধ্যায়`
                            : `${toBanglaDigit(tocList.length)}টি পাঠ/সূচি`}
                        </span>
                      </div>

                      {/* সূচিপত্র অনুযায়ী Sequential Chapter + Page Range List */}
                      <div className="space-y-1.5 max-h-72 overflow-y-auto pr-1">
                        {isTG
                          ? chapters.map((ch, idx) => {
                              const isDone = !!completedChapters[ch.id];
                              return (
                                <div
                                  key={ch.id}
                                  className={`flex items-center justify-between gap-2 rounded-xl border px-3 py-2 transition-colors ${
                                    isDone
                                      ? 'border-emerald-200 bg-emerald-50/70'
                                      : 'border-stone-200 bg-stone-50/70 hover:border-emerald-300 hover:bg-emerald-50/30'
                                  }`}
                                >
                                  <button
                                    type="button"
                                    onClick={() => openChapterReader(book, idx, 'tg')}
                                    className="flex-1 min-w-0 text-left flex items-start gap-2.5"
                                  >
                                    <span className="inline-flex h-5 min-w-5 px-1.5 items-center justify-center rounded-md bg-emerald-900 text-[10px] font-bold text-white tabular-nums shrink-0 mt-0.5">
                                      {toBanglaDigit(ch.chapterNumber)}
                                    </span>
                                    <div className="min-w-0">
                                      <p className="text-xs sm:text-sm font-semibold text-slate-800 leading-snug">
                                        {ch.title}
                                      </p>
                                      <p className="text-[11px] text-slate-500 mt-0.5">
                                        {ch.termLabel} · সময়: {ch.duration}
                                      </p>
                                    </div>
                                  </button>

                                  <button
                                    type="button"
                                    onClick={() => toggleChapterComplete(ch.id)}
                                    title={isDone ? 'সম্পন্ন হয়েছে' : 'সম্পন্ন চিহ্ন দিন'}
                                    aria-label={`${ch.title} সম্পন্ন চিহ্ন`}
                                    className={`no-print shrink-0 h-7 w-7 rounded-lg border flex items-center justify-center transition-colors ${
                                      isDone
                                        ? 'bg-emerald-600 border-emerald-600 text-white'
                                        : 'bg-white border-stone-200 text-slate-400 hover:border-emerald-500 hover:text-emerald-700'
                                    }`}
                                  >
                                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                  </button>
                                </div>
                              );
                            })
                          : tocList.map((tocItem) => (
                              <button
                                key={tocItem.id}
                                type="button"
                                onClick={() =>
                                  setDigitalReaderTarget({
                                    book,
                                    initialPage: tocItem.startPage,
                                    initialViewTab: 'textbook',
                                  })
                                }
                                className="w-full text-left flex items-start justify-between gap-2.5 rounded-xl border border-stone-200 bg-stone-50/70 hover:border-emerald-400 hover:bg-emerald-50/40 px-3 py-2 transition-colors"
                              >
                                <div className="flex items-start gap-2.5 min-w-0">
                                  <span className="inline-flex h-5 min-w-5 px-1.5 items-center justify-center rounded-md bg-[#102A23] text-[10px] font-bold text-white tabular-nums shrink-0 mt-0.5">
                                    {toBanglaDigit(tocItem.chapterNumber)}
                                  </span>
                                  <div className="min-w-0">
                                    <p className="text-xs sm:text-sm font-semibold text-slate-900 leading-snug">
                                      {tocItem.title}
                                    </p>
                                    <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                                      {tocItem.termLabel} · {tocItem.subLessons.slice(0, 2).join(', ')}
                                    </p>
                                  </div>
                                </div>
                                <span className="shrink-0 text-[11px] font-bold text-emerald-800 tabular-nums whitespace-nowrap mt-0.5">
                                  পৃষ্ঠা {tocItem.pageRangeText}
                                </span>
                              </button>
                            ))}
                      </div>
                    </div>

                    <div className="no-print flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            setDigitalReaderTarget({
                              book,
                              initialPage: 1,
                              initialViewTab: 'textbook',
                            })
                          }
                          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                            !isTG
                              ? 'bg-[#102A23] text-white hover:bg-emerald-950'
                              : 'border border-stone-200 bg-white text-slate-700 hover:bg-stone-50'
                          }`}
                        >
                          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>সকল পৃষ্ঠা ও সূচিপত্র ({toBanglaDigit(totalPages)} পৃ.)</span>
                        </button>
                        {!isTG && (
                          <button
                            type="button"
                            onClick={() => setPdfImportModalBookId(entry.id)}
                            className={`inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 text-xs font-semibold border transition-colors whitespace-nowrap ${
                              importedMeta
                                ? 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100'
                                : 'border-amber-300 bg-amber-50 text-amber-950 hover:bg-amber-100'
                            }`}
                          >
                            <FileUp className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{importedMeta ? 'PDF আপডেট' : 'PDF যুক্ত'}</span>
                          </button>
                        )}
                        {isTG && (
                          <button
                            type="button"
                            onClick={() => openChapterReader(book, 0, 'tg')}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-900 text-white px-3 py-1.5 text-xs font-semibold hover:bg-emerald-950 transition-colors whitespace-nowrap"
                          >
                            <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>শিক্ষক সহায়িকা (TG)</span>
                          </button>
                        )}
                      </div>

                      <a
                        href={entry.nctbPortalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="NCTB অফিসিয়াল PDF পোর্টাল"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-emerald-800 whitespace-nowrap"
                      >
                        <span>NCTB PDF</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* In Teacher's Guides tab, include Teacher Notes & Guidelines section cleanly */}
          {mode === 'teacher_guides' && (
            <div className="no-print rounded-2xl bg-white border border-stone-200 p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900">
                    শিক্ষকের সংরক্ষিত পাঠটীকা ও বিশেষ নির্দেশিকা
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    ড্যাশবোর্ড থেকে যুক্তকৃত পাঠটীকা এবং অধ্যায়ভিত্তিক শিক্ষক নোটসমূহ এখানে প্রদর্শিত হয়।
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('admin_dashboard')}
                  className="rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-stone-100"
                >
                  + ড্যাশবোর্ড থেকে নতুন পাঠটীকা যোগ করুন
                </button>
              </div>

              {matchingNotes.length === 0 ? (
                <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50/70 p-5 text-center text-xs sm:text-sm text-slate-500">
                  কাস্টম পাঠটীকা এখনো যোগ করা হয়নি। উপরের যেকোনো বিষয়ের &quot;শিক্ষক সহায়িকা (TG)&quot; থেকে প্রতিটি অধ্যায়ের শ্রেণিকক্ষ পাঠদান ধাপ, শিক্ষা উপকরণ ও মূল্যায়ন নির্দেশিকা পড়তে ও প্রিন্ট করতে পারবেন।
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {matchingNotes.map((note) => (
                    <article
                      key={note.id}
                      className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 space-y-1.5"
                    >
                      <p className="text-xs font-semibold text-emerald-800">
                        {note.classLevel} · {note.subject} · {note.kind}
                      </p>
                      <h4 className="text-sm font-bold text-slate-900">{note.title}</h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                        {note.content}
                      </p>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Annual Chapter-by-Chapter Matrix Sub-View (inside Textbooks) */}
      {mode === 'textbooks' && textbookSubView === 'annual_matrix' && (
        <div
          ref={sheetRef}
          className="print-only-sheet rounded-2xl bg-white border border-stone-200 p-5 sm:p-6 space-y-4"
        >
          <OfficialA4Letterhead
            schoolName="প্রাথমিক বিদ্যালয় সূচিপত্র ও বার্ষিক অধ্যায়ভিত্তিক পাঠ্যসূচি"
            addressLine={`শ্রেণি: ${selectedClass} · জাতীয় শিক্ষাক্রম ও পাঠ্যপুস্তক বোর্ড (NCTB)`}
            subtitle="১ম প্রান্তিক (জানু–এপ্রিল) · ২য় প্রান্তিক (মে–আগস্ট) · ৩য় প্রান্তিক (সেপ্টে–ডিসেম্বর)"
            compact
          />

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-stone-300 text-xs sm:text-sm min-w-[760px]">
              <thead>
                <tr className="bg-stone-100 text-slate-800 text-left">
                  <th className="border border-stone-300 p-2.5">শ্রেণি ও বিষয় (মোট পৃষ্ঠা)</th>
                  <th className="border border-stone-300 p-2.5">১ম প্রান্তিক সূচিপত্র ও পৃষ্ঠা</th>
                  <th className="border border-stone-300 p-2.5">২য় প্রান্তিক সূচিপত্র ও পৃষ্ঠা</th>
                  <th className="border border-stone-300 p-2.5">৩য় প্রান্তিক সূচিপত্র ও পৃষ্ঠা</th>
                </tr>
              </thead>
              <tbody>
                {filteredBooks.map((book) => {
                  const { entry } = book;
                  const fullInfo = bookIndexMap.get(entry.id);
                  const tocItems = fullInfo?.toc || [];
                  const t1 = tocItems.filter((c) => c.termLabel === '১ম প্রান্তিক');
                  const t2 = tocItems.filter((c) => c.termLabel === '২য় প্রান্তিক');
                  const t3 = tocItems.filter((c) => c.termLabel === '৩য় প্রান্তিক');

                  return (
                    <tr key={entry.id} className="align-top hover:bg-stone-50/70">
                      <td className="border border-stone-300 p-2.5 font-semibold text-slate-900">
                        <span className="block text-[11px] text-emerald-800">{entry.classLevel}</span>
                        <span>{entry.subject}</span>
                        <span className="block text-[11px] font-normal text-slate-500 mt-0.5 tabular-nums">
                          মোট {toBanglaDigit(fullInfo?.totalPages || 0)} পৃষ্ঠা
                        </span>
                      </td>
                      {[t1, t2, t3].map((list, idx) => (
                        <td key={idx} className="border border-stone-300 p-2.5 text-xs text-slate-700">
                          <ol className="space-y-1">
                            {list.map((c) => (
                              <li key={c.id} className="flex items-start justify-between gap-1.5">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setDigitalReaderTarget({
                                      book,
                                      initialPage: c.startPage,
                                      initialViewTab: 'textbook',
                                    })
                                  }
                                  className="text-left hover:underline hover:text-emerald-900"
                                >
                                  <span className="font-bold text-emerald-800 tabular-nums mr-1">
                                    {toBanglaDigit(c.chapterNumber)}.
                                  </span>
                                  <span>{c.title}</span>
                                </button>
                                <span className="shrink-0 text-[10px] font-bold text-slate-500 tabular-nums">
                                  পৃ. {c.pageRangeText}
                                </span>
                              </li>
                            ))}
                          </ol>
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Full সূচিপত্র & Page-by-Page Digital Textbook Reader Modal */}
      {digitalReaderTarget && (
        <DigitalTextbookReaderModal
          book={digitalReaderTarget.book}
          initialPage={digitalReaderTarget.initialPage}
          initialViewTab={digitalReaderTarget.initialViewTab}
          onClose={() => setDigitalReaderTarget(null)}
          onOpenPdfImporter={(bookId) => setPdfImportModalBookId(bookId)}
          onCreateDailyPlanFromChapter={onCreateDailyPlanFromChapter}
        />
      )}

      {/* Official NCTB PDF to Text & TOC Importer Modal */}
      <NctbPdfImportModal
        isOpen={pdfImportModalBookId !== null}
        initialBookId={pdfImportModalBookId || undefined}
        onClose={() => setPdfImportModalBookId(null)}
      />

      {/* Teacher's Guide Reader Modal */}
      {readerState && activeChapter && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 backdrop-blur-xs p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <div
            ref={readerSheetRef}
            className="print-only-sheet w-full max-w-3xl rounded-2xl bg-white p-5 sm:p-7 shadow-2xl border border-stone-200 max-h-[92vh] overflow-y-auto space-y-5"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <OfficialA4Letterhead
                  schoolName={
                    readerState.mode === 'tg'
                      ? readerState.book.entry.teacherGuideTitle
                      : readerState.book.entry.bookTitle
                  }
                  addressLine={`${readerState.book.entry.classLevel} · ${readerState.book.entry.subject} · ${activeChapter.termLabel}`}
                  compact
                  className="mb-2"
                />
              </div>
              <button
                type="button"
                onClick={() => setReaderState(null)}
                aria-label="বন্ধ করুন"
                className="no-print shrink-0 p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="no-print flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-xl border border-stone-200 bg-stone-100 p-1">
                <button
                  type="button"
                  onClick={() => {
                    const b = readerState.book;
                    setReaderState(null);
                    setDigitalReaderTarget({
                      book: b,
                      initialPage: 1,
                      initialViewTab: 'textbook',
                    });
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>মূল বই (সকল পৃষ্ঠা)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setReaderState({ ...readerState, mode: 'tg' })}
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold bg-white text-emerald-800 shadow-xs"
                >
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>শিক্ষক সহায়িকা (TG)</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={readerState.chapterIdx === 0}
                  onClick={() =>
                    setReaderState({
                      ...readerState,
                      chapterIdx: Math.max(0, readerState.chapterIdx - 1),
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-stone-50 disabled:opacity-40"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  <span>পূর্ববর্তী</span>
                </button>
                <span className="text-xs font-bold text-slate-700 tabular-nums">
                  অধ্যায় {toBanglaDigit(activeChapter.chapterNumber)} /{' '}
                  {toBanglaDigit(readerState.book.chapters.length)}
                </span>
                <button
                  type="button"
                  disabled={readerState.chapterIdx >= readerState.book.chapters.length - 1}
                  onClick={() =>
                    setReaderState({
                      ...readerState,
                      chapterIdx: Math.min(
                        readerState.book.chapters.length - 1,
                        readerState.chapterIdx + 1
                      ),
                    })
                  }
                  className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-stone-50 disabled:opacity-40"
                >
                  <span>পরবর্তী</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="no-print flex flex-wrap gap-1.5">
              {readerState.book.chapters.map((ch, idx) => {
                const isSelected = idx === readerState.chapterIdx;
                const isDone = !!completedChapters[ch.id];
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setReaderState({ ...readerState, chapterIdx: idx })}
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold tabular-nums transition-colors ${
                      isSelected
                        ? 'bg-emerald-900 text-white'
                        : isDone
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                        : 'bg-stone-100 text-slate-700 hover:bg-stone-200'
                    }`}
                  >
                    <span>অধ্যায় {toBanglaDigit(ch.chapterNumber)}</span>
                    {isDone && <Check className="h-3 w-3" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-stone-200 pb-3">
                <div>
                  <span className="inline-block text-xs font-bold text-emerald-900">
                    অধ্যায় {toBanglaDigit(activeChapter.chapterNumber)} · {activeChapter.termLabel}
                  </span>
                  <h4 className="text-base sm:text-lg font-bold text-slate-900 mt-1">
                    {activeChapter.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {activeChapter.termWindow} · বরাদ্দকৃত সময়: {activeChapter.duration}
                  </p>
                </div>

                <div className="no-print flex flex-wrap items-center gap-2">
                  {onCreateDailyPlanFromChapter && (
                    <button
                      type="button"
                      onClick={() => {
                        onCreateDailyPlanFromChapter(readerState.book, activeChapter);
                        setReaderState(null);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700 transition-colors"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>দৈনিক পাঠ তৈরি</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => toggleChapterComplete(activeChapter.id)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                      completedChapters[activeChapter.id]
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : 'bg-white text-slate-700 border border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {completedChapters[activeChapter.id] ? 'সম্পন্ন হয়েছে' : 'সম্পন্ন চিহ্ন দিন'}
                    </span>
                  </button>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-stone-200/80 p-3.5">
                <p className="text-xs font-bold text-slate-900 mb-1 flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                  <span>অধ্যায়ের মূল পাঠ-সারসংক্ষেপ:</span>
                </p>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {activeChapter.bookSummary}
                </p>
              </div>

              <div className="rounded-xl bg-white border border-stone-200/80 p-3.5">
                <p className="text-xs font-bold text-slate-900 mb-1.5 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                  <span>অধ্যায়ভিত্তিক শিখনফল:</span>
                </p>
                <ul className="space-y-1 text-xs sm:text-sm text-slate-700 list-disc list-inside leading-relaxed">
                  {activeChapter.learningOutcomes.map((lo, i) => (
                    <li key={i}>{lo}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-emerald-300 bg-emerald-50/70 p-3.5 space-y-3">
                <p className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <GraduationCap className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>শিক্ষক সহায়িকা (TG) — শ্রেণিকক্ষে পাঠদান ধাপসমূহ:</span>
                </p>
                <p className="text-xs text-slate-700">
                  <strong>আবেগ সৃষ্টি / পূর্বজ্ঞান যাচাই:</strong> {activeChapter.warmUp}
                </p>
                <ol className="space-y-1 text-xs sm:text-sm text-slate-700 list-decimal list-inside leading-relaxed">
                  {activeChapter.teacherGuideSteps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>

                <div className="pt-1 flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="font-bold text-slate-700 inline-flex items-center gap-1">
                    <PackageOpen className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                    শিক্ষা উপকরণ:
                  </span>
                  {activeChapter.teachingMaterials.map((mat) => (
                    <span
                      key={mat}
                      className="rounded-lg bg-white border border-stone-200 px-2 py-0.5 text-[11px] font-medium text-slate-700"
                    >
                      {mat}
                    </span>
                  ))}
                </div>

                <div className="pt-1 text-xs text-slate-800 space-y-1">
                  <div className="flex items-start gap-1.5">
                    <ClipboardCheck
                      className="h-3.5 w-3.5 text-emerald-700 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <strong>অধ্যায়ভিত্তিক মূল্যায়ন:</strong>{' '}
                      {activeChapter.evaluationPoints.join(' · ')}
                    </div>
                  </div>
                  <div className="flex items-start gap-1.5">
                    <Home className="h-3.5 w-3.5 text-slate-600 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <strong>বাড়ির কাজ:</strong> {activeChapter.homework}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="no-print flex flex-wrap items-center justify-between gap-2 border-t border-stone-100 pt-3">
              <a
                href={readerState.book.entry.nctbPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-stone-50"
              >
                <ExternalLink className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                <span>অফিশিয়াল NCTB পোর্টাল</span>
              </a>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setReaderState(null)}
                  className="rounded-xl border border-stone-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-stone-50"
                >
                  বন্ধ করুন
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleModalExportWord(
                      readerSheetRef.current,
                      `${readerState.book.entry.id}-chapter-${activeChapter.chapterNumber}`
                    )
                  }
                  disabled={exportingModalWord}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-sky-700 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-800 disabled:opacity-60"
                >
                  {exportingModalWord ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <FileText className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{exportingModalWord ? 'Word তৈরি হচ্ছে...' : 'Word (.docx)'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleModalExportPdf(
                      readerSheetRef.current,
                      `${readerState.book.entry.id}-chapter-${activeChapter.chapterNumber}`
                    )
                  }
                  disabled={exportingModalPdf}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
                >
                  {exportingModalPdf ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <FileDown className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>{exportingModalPdf ? 'PDF তৈরি হচ্ছে...' : 'PDF সংরক্ষণ (A4)'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    triggerSmartPrint({
                      element: readerSheetRef.current,
                      filename: `${readerState.book.entry.id}-chapter-${activeChapter.chapterNumber}`,
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-900 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-950"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>অধ্যায় প্রিন্ট (A4)</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
