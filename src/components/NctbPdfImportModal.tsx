import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FileUp,
  Loader2,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import { CHAPTER_ORGANIZED_BOOKS, ChapterOrganizedBook } from '../data/bookChapters';
import { toBanglaDigit } from '../utils/bangla';
import { extractNctbPdfBook } from '../utils/nctbPdfExtractor';
import {
  deleteImportedPdfBook,
  getImportedPdfBook,
  ImportedPdfBookRecord,
  saveImportedPdfBook,
  updateImportedPdfOffset,
} from '../utils/textbookPdfStore';

interface NctbPdfImportModalProps {
  isOpen: boolean;
  initialBookId?: string;
  onClose: () => void;
  onImported?: (record: ImportedPdfBookRecord) => void;
}

export const NctbPdfImportModal: React.FC<NctbPdfImportModalProps> = ({
  isOpen,
  initialBookId,
  onClose,
  onImported,
}) => {
  const [selectedBookId, setSelectedBookId] = useState<string>(
    initialBookId || CHAPTER_ORGANIZED_BOOKS[0]?.entry.id || ''
  );
  const [encodingMode, setEncodingMode] = useState<'auto' | 'unicode' | 'bijoy'>('auto');
  const [customOffset, setCustomOffset] = useState<string>('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState<{ done: number; total: number }>({
    done: 0,
    total: 0,
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [existingRecord, setExistingRecord] = useState<ImportedPdfBookRecord | null>(null);
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    if (initialBookId) {
      setSelectedBookId(initialBookId);
    }
  }, [initialBookId]);

  useEffect(() => {
    if (!isOpen || !selectedBookId) return;
    let active = true;
    setSavedNotice('');
    setErrorMsg('');
    getImportedPdfBook(selectedBookId).then((rec) => {
      if (!active) return;
      setExistingRecord(rec);
      setCustomOffset(rec ? String(rec.bookPageStartOffset) : '');
    });
    return () => {
      active = false;
    };
  }, [isOpen, selectedBookId]);

  if (!isOpen) return null;

  const selectedBook: ChapterOrganizedBook | undefined = CHAPTER_ORGANIZED_BOOKS.find(
    (b) => b.entry.id === selectedBookId
  );

  const handleExtractAndSave = async () => {
    if (!selectedFile || !selectedBook || processing) return;
    setProcessing(true);
    setErrorMsg('');
    setSavedNotice('');
    setProgress({ done: 0, total: 0 });

    try {
      const parsedOffset =
        customOffset.trim() !== '' && Number.isFinite(Number(customOffset))
          ? Math.max(0, Math.trunc(Number(customOffset)))
          : undefined;

      const record = await extractNctbPdfBook(selectedFile, {
        bookId: selectedBook.entry.id,
        classLevel: selectedBook.entry.classLevel,
        subject: selectedBook.entry.subject,
        bookTitle: selectedBook.entry.bookTitle,
        encodingMode,
        bookPageStartOffset: parsedOffset,
        onProgress: (done, total) => setProgress({ done, total }),
      });

      await saveImportedPdfBook(record);
      setExistingRecord(record);
      setCustomOffset(String(record.bookPageStartOffset));
      setSelectedFile(null);
      setSavedNotice(
        `সফলভাবে ${toBanglaDigit(record.totalPdfPages)}টি পৃষ্ঠার পূর্ণাঙ্গ টেক্সট ও ${toBanglaDigit(
          record.tocEntries.length
        )}টি সূচিপত্র এন্ট্রি সংরক্ষণ করা হয়েছে।`
      );
      if (onImported) onImported(record);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'PDF ফাইলটি প্রক্রিয়াকরণ করতে সমস্যা হয়েছে। অনুগ্রহ করে বৈধ NCTB PDF নির্বাচন করুন।';
      setErrorMsg(msg);
    } finally {
      setProcessing(false);
    }
  };

  const handleApplyOffsetUpdate = async () => {
    if (!existingRecord) return;
    const num = Number(customOffset);
    if (!Number.isFinite(num) || num < 0) return;
    const updated = await updateImportedPdfOffset(existingRecord.bookId, num);
    if (updated) {
      setExistingRecord(updated);
      setSavedNotice(
        `পৃষ্ঠা সমন্বয় আপডেট হয়েছে: PDF-এর ${toBanglaDigit(
          updated.bookPageStartOffset + 1
        )} নম্বর পৃষ্ঠা এখন বইয়ের পৃষ্ঠা ১।`
      );
      if (onImported) onImported(updated);
    }
  };

  const handleDeleteImported = async () => {
    if (!existingRecord) return;
    await deleteImportedPdfBook(existingRecord.bookId);
    setExistingRecord(null);
    setCustomOffset('');
    setSavedNotice('আমদানিকৃত PDF টেক্সট মুছে ফেলা হয়েছে। পূর্বনির্ধারিত পাঠ্যবই সক্রিয় রয়েছে।');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="NCTB PDF থেকে পূর্ণাঙ্গ পাঠ্যবই আমদানি"
    >
      <div className="w-full max-w-2xl rounded-2xl bg-white border border-stone-200 shadow-2xl max-h-[92vh] overflow-y-auto p-5 sm:p-6 space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-stone-200 pb-3.5">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900">
              NCTB অফিসিয়াল PDF থেকে টেক্সট ও সূচিপত্র আমদানি
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              ডাউনলোড করা যেকোনো শ্রেণির NCTB PDF ফাইল দিলে সব পৃষ্ঠা স্বয়ংক্রিয়ভাবে টেক্সট আকারে ও সূচিপত্র অনুযায়ী যুক্ত হবে (অফলাইনে ব্রাউজারে সংরক্ষিত থাকবে)।
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700 shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Step 1: Select Book */}
        <div className="space-y-3">
          <div>
            <label
              htmlFor="nctb-import-book-select"
              className="block text-xs font-bold text-slate-700 mb-1"
            >
              ১. কোন শ্রেণি ও বিষয়ের বই যুক্ত করবেন?
            </label>
            <select
              id="nctb-import-book-select"
              value={selectedBookId}
              onChange={(e) => setSelectedBookId(e.target.value)}
              className="w-full rounded-xl border border-stone-300 bg-stone-50 px-3 py-2.5 text-sm font-medium text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
            >
              {CHAPTER_ORGANIZED_BOOKS.map(({ entry }) => (
                <option key={entry.id} value={entry.id}>
                  {entry.classLevel} · {entry.subject} — {entry.bookTitle}
                </option>
              ))}
            </select>
          </div>

          {selectedBook && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs text-slate-600">
              <span>
                NCTB পোর্টাল থেকে মূল PDF না থাকলে প্রথমে সরকারি পোর্টাল থেকে ডাউনলোড করে নিন।
              </span>
              <a
                href={selectedBook.entry.nctbPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-emerald-800 hover:underline whitespace-nowrap"
              >
                <span>NCTB পোর্টাল খুলুন</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>

        {/* Existing Saved PDF Info */}
        {existingRecord && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-emerald-900 flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                  <span>মূল PDF টেক্সট ইতিমধ্যে সংরক্ষিত রয়েছে</span>
                </p>
                <p className="text-xs text-slate-700 tabular-nums">
                  ফাইল: <strong>{existingRecord.fileName}</strong> · মোট{' '}
                  {toBanglaDigit(existingRecord.totalPdfPages)} পৃষ্ঠা · শনাক্তকৃত সূচিপত্র:{' '}
                  {toBanglaDigit(existingRecord.tocEntries.length)}টি
                  {existingRecord.usedBijoyConversion ? ' · বিজয়→ইউনিকোড রূপান্তরিত' : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={handleDeleteImported}
                className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>মুছুন</span>
              </button>
            </div>

            <div className="flex flex-wrap items-end gap-2 pt-2 border-t border-emerald-200/70">
              <div className="flex-1 min-w-[200px]">
                <label className="block text-[11px] font-semibold text-emerald-950 mb-1">
                  প্রচ্ছদ ও সূচিপত্র বাদে পৃষ্ঠা শুরু সমন্বয় (বইয়ের পৃষ্ঠা ১ = PDF পৃষ্ঠা{' '}
                  {toBanglaDigit((Number(customOffset || existingRecord.bookPageStartOffset) || 0) + 1)})
                </label>
                <input
                  type="number"
                  min={0}
                  max={Math.max(0, existingRecord.totalPdfPages - 1)}
                  value={customOffset}
                  onChange={(e) => setCustomOffset(e.target.value)}
                  className="w-full rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold tabular-nums"
                />
              </div>
              <button
                type="button"
                onClick={handleApplyOffsetUpdate}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-800 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-900"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>পৃষ্ঠা নম্বর সমন্বয়</span>
              </button>
            </div>
          </div>
        )}

        {/* Step 2: File Upload & Options */}
        <div className="space-y-3 rounded-xl border border-stone-200 bg-stone-50/70 p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="nctb-pdf-encoding"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                ২. বাংলা ফন্ট এনকোডিং মোড
              </label>
              <select
                id="nctb-pdf-encoding"
                value={encodingMode}
                onChange={(e) =>
                  setEncodingMode(e.target.value as 'auto' | 'unicode' | 'bijoy')
                }
                className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-800"
              >
                <option value="auto">স্বয়ংক্রিয় শনাক্তকরণ (সুপারিশকৃত)</option>
                <option value="unicode">Unicode (নতুন NCTB PDF)</option>
                <option value="bijoy">Bijoy / SutonnyMJ থেকে Unicode রূপান্তর</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="nctb-pdf-offset-init"
                className="block text-xs font-bold text-slate-700 mb-1"
              >
                ৩. প্রথম কয়টি প্রচ্ছদ/ভূমিকা পৃষ্ঠা বাদ যাবে (ঐচ্ছিক)
              </label>
              <input
                id="nctb-pdf-offset-init"
                type="number"
                min={0}
                max={30}
                placeholder="ফাঁকা রাখলে স্বয়ংক্রিয় নির্ণয় হবে"
                value={customOffset}
                onChange={(e) => setCustomOffset(e.target.value)}
                className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs sm:text-sm text-slate-800 tabular-nums"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="nctb-pdf-file-input"
              className="block text-xs font-bold text-slate-700 mb-1.5"
            >
              ৪. NCTB মূল PDF ফাইল নির্বাচন করুন (.pdf)
            </label>
            <label
              htmlFor="nctb-pdf-file-input"
              className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-emerald-300 bg-white px-4 py-5 cursor-pointer hover:bg-emerald-50/40 transition-colors text-center"
            >
              <FileUp className="h-6 w-6 text-emerald-700" aria-hidden="true" />
              <div className="text-xs sm:text-sm font-semibold text-slate-800">
                {selectedFile
                  ? `${selectedFile.name} (${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB)`
                  : 'এখানে ক্লিক করে আপনার ডাউনলোড করা NCTB PDF নির্বাচন করুন'}
              </div>
              <span className="text-[11px] text-slate-500">
                সম্পূর্ণ প্রক্রিয়া আপনার ডিভাইসে অফলাইনে সম্পন্ন হবে — কোনো সার্ভারে ফাইল পাঠানো হবে না
              </span>
              <input
                id="nctb-pdf-file-input"
                type="file"
                accept="application/pdf,.pdf"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  setSelectedFile(file);
                  setErrorMsg('');
                }}
              />
            </label>
          </div>
        </div>

        {/* Progress / Messages */}
        {processing && (
          <div className="rounded-xl border border-blue-200 bg-blue-50 p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-blue-900">
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>PDF থেকে সকল পৃষ্ঠার টেক্সট ও সূচিপত্র পড়া হচ্ছে...</span>
              </span>
              <span className="tabular-nums">
                {toBanglaDigit(progress.done)} / {toBanglaDigit(progress.total || '?')} পৃষ্ঠা
              </span>
            </div>
            {progress.total > 0 && (
              <div className="h-2 rounded-full bg-blue-200 overflow-hidden">
                <div
                  className="h-full bg-blue-700 transition-all duration-150"
                  style={{
                    width: `${Math.min(100, Math.round((progress.done / progress.total) * 100))}%`,
                  }}
                />
              </div>
            )}
          </div>
        )}

        {errorMsg && (
          <div className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
            {errorMsg}
          </div>
        )}

        {savedNotice && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-900">
            {savedNotice}
          </div>
        )}

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-end gap-2.5 border-t border-stone-200 pt-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-stone-200 px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-stone-50"
          >
            বন্ধ করুন
          </button>
          <button
            type="button"
            disabled={!selectedFile || processing}
            onClick={handleExtractAndSave}
            className="inline-flex items-center gap-2 rounded-xl bg-[#102A23] px-5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-950 disabled:opacity-50"
          >
            {processing ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <FileUp className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{processing ? 'টেক্সট রূপান্তর চলছে...' : 'সকল পৃষ্ঠা যুক্ত ও সংরক্ষণ করুন'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
