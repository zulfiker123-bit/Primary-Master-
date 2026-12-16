import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardPaste,
  Download,
  FileSpreadsheet,
  Loader2,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  CONSOLIDATED_ANNUAL_TERM,
  getEvaluationSchemasForClass,
  isSubjectEvaluatedForRecord,
  resolveSubjectDetail2026,
} from '../data/evaluationSchema2026';
import { EvaluationRecord } from '../types';
import { calculateNctbPrimaryGrade, getSubjectPassMarks, toBanglaDigit } from '../utils/bangla';
import {
  ParsedEvaluationImportResult,
  parseEvaluationResultsFromExcel,
  parseEvaluationResultsFromText,
} from '../utils/evaluationExcel';
import { parseHtmlTableToMatrix } from '../utils/studentExcel';

export type EvaluationImportMode = 'merge' | 'replace';

interface EvaluationExcelModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedClass: string;
  selectedTerm: string;
  onDownloadTemplate: () => Promise<void> | void;
  onConfirmImport: (payload: {
    records: EvaluationRecord[];
    mode: EvaluationImportMode;
    syncMissingStudents: boolean;
    detectedSubjects?: string[];
    blankSubjects?: string[];
  }) => void;
}

export const EvaluationExcelModal: React.FC<EvaluationExcelModalProps> = ({
  isOpen,
  onClose,
  selectedClass,
  selectedTerm,
  onDownloadTemplate,
  onConfirmImport,
}) => {
  const effectiveTerm =
    selectedTerm === CONSOLIDATED_ANNUAL_TERM ? '৩য় প্রান্তিক' : selectedTerm;

  const [activeTab, setActiveTab] = useState<'file' | 'paste'>('file');
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [pasteText, setPasteText] = useState('');
  const [preview, setPreview] = useState<ParsedEvaluationImportResult | null>(null);
  const [importMode, setImportMode] = useState<EvaluationImportMode>('merge');
  const [syncMissingStudents, setSyncMissingStudents] = useState(true);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const pasteOrderSchemas = useMemo(
    () => getEvaluationSchemasForClass(selectedClass),
    [selectedClass]
  );

  const previewClass = preview?.detectedClasses[0] || selectedClass;
  const previewSchemas = useMemo(() => {
    const allSchemas = getEvaluationSchemasForClass(previewClass);
    if (!preview || preview.records.length === 0) return allSchemas;
    return allSchemas.filter((schema) =>
      preview.records.some((rec) => isSubjectEvaluatedForRecord(rec, schema))
    );
  }, [preview, previewClass]);

  const previewMaxTotal = useMemo(
    () => previewSchemas.reduce((sum, s) => sum + s.fullMarks, 0),
    [previewSchemas]
  );

  const { previewDetectedSubjects, previewBlankSubjects } = useMemo(() => {
    if (!preview || preview.records.length === 0) {
      return { previewDetectedSubjects: [] as string[], previewBlankSubjects: [] as string[] };
    }
    const activeSet = new Set<string>();
    preview.records.forEach((rec) => {
      getEvaluationSchemasForClass(rec.classLevel).forEach((schema) => {
        if (isSubjectEvaluatedForRecord(rec, schema)) {
          activeSet.add(schema.shortName);
        }
      });
    });
    const allKnownHeaders = new Set<string>([
      ...preview.detectedSubjects,
      ...preview.blankSubjects,
    ]);
    return {
      previewDetectedSubjects: Array.from(activeSet),
      previewBlankSubjects: Array.from(allKnownHeaders).filter((name) => !activeSet.has(name)),
    };
  }, [preview]);

  if (!isOpen) return null;

  const resetPreviewState = () => {
    setPreview(null);
    setFileName(null);
    setErrorMsg(null);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setErrorMsg(null);
    try {
      const parsed = await parseEvaluationResultsFromExcel(file, {
        fallbackClass: selectedClass,
        fallbackTerm: effectiveTerm,
      });
      if (parsed.records.length === 0) {
        setPreview(null);
        setErrorMsg(
          'ফাইলটি থেকে কোনো বৈধ শিক্ষার্থীর রেজাল্ট শনাক্ত করা যায়নি। অনুগ্রহ করে নমুনা Excel ফরম্যাট ডাউনলোড করে কলামের নাম মিলিয়ে দেখুন।'
        );
      } else {
        setFileName(file.name);
        setPreview(parsed);
      }
    } catch (err) {
      console.error('Evaluation Excel parse error:', err);
      setPreview(null);
      setErrorMsg(
        'Excel ফাইলটি পড়তে সমস্যা হয়েছে। সঠিক .xlsx, .xls অথবা .csv ফাইল নির্বাচন করুন।'
      );
    } finally {
      setBusy(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleParsePaste = (rawText: string) => {
    setErrorMsg(null);
    if (!rawText.trim()) {
      setPreview(null);
      return;
    }
    const parsed = parseEvaluationResultsFromText(rawText, {
      fallbackClass: selectedClass,
      fallbackTerm: effectiveTerm,
    });
    if (parsed.records.length === 0) {
      setPreview(null);
      setErrorMsg(
        'পেস্ট করা লেখা থেকে কোনো শিক্ষার্থীর তথ্য পাওয়া যায়নি। Excel বা Google Sheets থেকে রো কপি করে এখানে পেস্ট করুন।'
      );
    } else {
      setFileName('Excel কপি-পেস্ট ডেটা');
      setPreview(parsed);
    }
  };

  const handleTextareaPaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const html = e.clipboardData.getData('text/html');
    const plain = e.clipboardData.getData('text/plain');
    let nextText = plain;
    if (html) {
      const htmlMatrix = parseHtmlTableToMatrix(html);
      if (htmlMatrix.length > 0) {
        nextText = htmlMatrix.map((row) => row.join('\t')).join('\n');
      }
    }
    if (nextText) {
      e.preventDefault();
      setPasteText(nextText);
      handleParsePaste(nextText);
    }
  };

  const handleRemovePreviewRow = (id: string) => {
    if (!preview) return;
    const nextRecords = preview.records.filter((r) => r.id !== id);
    if (nextRecords.length === 0) {
      resetPreviewState();
      return;
    }
    setPreview({
      ...preview,
      records: nextRecords,
    });
  };

  const handleSubmitImport = () => {
    if (!preview || preview.records.length === 0) return;
    onConfirmImport({
      records: preview.records,
      mode: importMode,
      syncMissingStudents,
      detectedSubjects: previewDetectedSubjects,
      blankSubjects: previewBlankSubjects,
    });
    resetPreviewState();
    setPasteText('');
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="eval-excel-modal-title"
    >
      <div className="bg-white rounded-2xl max-w-5xl w-full p-5 sm:p-6 shadow-2xl border border-slate-200 my-6 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-200 shrink-0">
          <div>
            <h3
              id="eval-excel-modal-title"
              className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2"
            >
              <FileSpreadsheet className="h-5 w-5 text-emerald-700 shrink-0" />
              <span>Excel শিট থেকে রেজাল্ট আপলোড</span>
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              বর্তমান নির্বাচিত: {selectedClass} · {effectiveTerm} (ফাইলে ভিন্ন শ্রেণি/প্রান্তিক থাকলে স্বয়ংক্রিয়ভাবে চিনে নিবে)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="মোডাল বন্ধ করুন"
            className="h-9 w-9 inline-flex items-center justify-center rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1 py-4 space-y-4">
          {/* Template Download Strip + Mode Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setActiveTab('file')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeTab === 'file'
                    ? 'bg-white text-emerald-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Upload className="h-3.5 w-3.5" />
                <span>ফাইল আপলোড (.xlsx / .csv)</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('paste')}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeTab === 'paste'
                    ? 'bg-white text-emerald-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <ClipboardPaste className="h-3.5 w-3.5" />
                <span>Excel কপি-পেস্ট</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => void onDownloadTemplate()}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4 text-emerald-700" />
              <span>নমুনা Excel ফরম্যাট ডাউনলোড (.xlsx)</span>
            </button>
          </div>

          {activeTab === 'file' ? (
            <div className="rounded-2xl border-2 border-dashed border-emerald-200 bg-emerald-50/40 p-5 text-center space-y-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800">
                {busy ? (
                  <Loader2 className="h-6 w-6 animate-spin" />
                ) : (
                  <FileSpreadsheet className="h-6 w-6" />
                )}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  রেজাল্টের Excel ফাইল (.xlsx / .xls / .csv) নির্বাচন করুন
                </p>
                <p className="text-xs text-slate-600 mt-1 max-w-xl mx-auto leading-relaxed">
                  বাংলা বা ইংরেজি কলামের নাম, ০-৯/0-9 সংখ্যা এবং বিষয়ভিত্তিক মোট নম্বর অথবা আলাদা{' '}
                  <span className="font-semibold">ধারাবাহিক</span> ও{' '}
                  <span className="font-semibold">সামষ্টিক</span> কলাম স্বয়ংক্রিয়ভাবে শনাক্ত করা হবে।
                  যে বিষয়ের কলাম থাকবে না বা মার্ক ফাঁকা থাকবে, তা রেজাল্টে ধরা হবে না।
                </p>
              </div>
              <div>
                <label className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-emerald-800 px-5 text-xs font-semibold text-white hover:bg-emerald-900 shadow-xs">
                  <Upload className="h-4 w-4" />
                  <span>{busy ? 'ফাইল পড়া হচ্ছে...' : 'Excel ফাইল বেছে নিন'}</span>
                  <input
                    ref={fileInputRef}
                    type="file"
                    disabled={busy}
                    accept=".xlsx,.xls,.csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label
                  htmlFor="eval-paste-input"
                  className="text-xs font-bold text-slate-800"
                >
                  Excel বা Google Sheets থেকে কপি করা রেজাল্ট এখানে পেস্ট করুন (Ctrl+V)
                </label>
                <span className="text-[11px] text-slate-500">
                  শিরোনাম ছাড়া দিলে ক্রম: রোল · নাম · {pasteOrderSchemas.map((s) => s.shortName).join(' · ')}
                </span>
              </div>
              <textarea
                id="eval-paste-input"
                rows={5}
                value={pasteText}
                onPaste={handleTextareaPaste}
                onChange={(e) => setPasteText(e.target.value)}
                placeholder={'রোল\tশিক্ষার্থীর নাম\tবাংলা\tইংরেজি\tগণিত\n০১\tরাফিয়া আক্তার\t৮৮\t৮২\t৯০'}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-xs font-mono text-slate-800 focus:border-emerald-500 focus:outline-none"
              />
              <div className="flex justify-end gap-2">
                {pasteText && (
                  <button
                    type="button"
                    onClick={() => {
                      setPasteText('');
                      resetPreviewState();
                    }}
                    className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    মুছে ফেলুন
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleParsePaste(pasteText)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-800 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-900"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>তথ্য যাচাই করুন</span>
                </button>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs text-rose-900 flex items-start gap-2">
              <AlertTriangle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Parsed Preview */}
          {preview && preview.records.length > 0 && (
            <div className="rounded-2xl border border-emerald-200 bg-white overflow-hidden">
              <div className="bg-emerald-50/80 border-b border-emerald-200 px-4 py-3 flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs text-emerald-950 space-y-0.5">
                  <p className="font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                    <span>
                      {fileName}: মোট {toBanglaDigit(preview.records.length)} জন শিক্ষার্থীর রেজাল্ট প্রস্তুত
                    </span>
                  </p>
                  <p className="text-[11px] text-emerald-800">
                    শ্রেণি: {preview.detectedClasses.join(', ')} · প্রান্তিক:{' '}
                    {preview.detectedTerms.join(', ')}
                    {previewDetectedSubjects.length > 0
                      ? ` · হিসাবকৃত বিষয় (${toBanglaDigit(previewDetectedSubjects.length)}টি): ${previewDetectedSubjects.join(', ')}`
                      : ' · এখনো কোনো বিষয়ে নম্বর পাওয়া যায়নি'}
                  </p>
                  {previewBlankSubjects.length > 0 && (
                    <p className="text-[11px] text-slate-600">
                      ফাঁকা থাকায় বাদ পড়া বিষয় ({toBanglaDigit(previewBlankSubjects.length)}টি):{' '}
                      {previewBlankSubjects.join(', ')}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={resetPreviewState}
                  className="text-xs font-semibold text-slate-600 hover:text-rose-700"
                >
                  প্রিভিউ বাতিল
                </button>
              </div>

              {preview.warnings.length > 0 && (
                <div className="bg-amber-50 border-b border-amber-200 px-4 py-2 text-[11px] text-amber-950 space-y-0.5">
                  <p className="font-bold flex items-center gap-1">
                    <AlertTriangle className="h-3.5 w-3.5 text-amber-700" />
                    <span>নম্বর সমন্বয় সতর্কতা:</span>
                  </p>
                  {preview.warnings.slice(0, 4).map((w, idx) => (
                    <p key={idx}>• {w}</p>
                  ))}
                </div>
              )}

              <div className="overflow-x-auto max-h-64">
                <table className="w-full text-xs border-collapse tabular-nums">
                  <thead className="bg-slate-100 sticky top-0 z-10 text-slate-700">
                    <tr>
                      <th className="border-b border-slate-200 px-2.5 py-2 text-center">রোল</th>
                      <th className="border-b border-slate-200 px-2.5 py-2 text-left">নাম</th>
                      <th className="border-b border-slate-200 px-2 py-2 text-left">শ্রেণি</th>
                      <th className="border-b border-slate-200 px-2 py-2 text-left">প্রান্তিক</th>
                      {previewSchemas.map((s) => (
                        <th
                          key={s.id}
                          className="border-b border-slate-200 px-2 py-2 text-center whitespace-nowrap"
                        >
                          {s.shortName}
                        </th>
                      ))}
                      <th className="border-b border-slate-200 px-2.5 py-2 text-center">মোট</th>
                      <th className="border-b border-slate-200 px-2.5 py-2 text-center">অবস্থা</th>
                      <th className="border-b border-slate-200 px-2 py-2 text-center">বাদ</th>
                    </tr>
                  </thead>
                  <tbody>
                    {preview.records.map((rec) => {
                      const rowSchemas = getEvaluationSchemasForClass(rec.classLevel);
                      let rowTotal = 0;
                      let rowMax = 0;
                      let failCount = 0;
                      let evaluatedCount = 0;

                      const subCells = rowSchemas.map((s) => {
                        const included = isSubjectEvaluatedForRecord(rec, s);
                        if (!included) {
                          return { id: s.id, included: false, val: 0, passed: true };
                        }
                        const d = resolveSubjectDetail2026(rec, s);
                        const val = d.continuousMarks + d.summativeMarks;
                        const passed =
                          val >= getSubjectPassMarks(s.fullMarks, Boolean(rec.isSpecialNeeds));
                        rowTotal += val;
                        rowMax += s.fullMarks;
                        evaluatedCount += 1;
                        if (!passed) {
                          failCount += 1;
                        }
                        return { id: s.id, included: true, val, passed };
                      });

                      const pct = rowMax > 0 ? (rowTotal / rowMax) * 100 : 0;
                      const overall = calculateNctbPrimaryGrade(pct, Boolean(rec.isSpecialNeeds));
                      const passedAll = evaluatedCount > 0 && failCount === 0 && overall.passed;

                      return (
                        <tr key={rec.id} className="hover:bg-slate-50 border-b border-slate-100">
                          <td className="px-2.5 py-1.5 text-center font-semibold">
                            {toBanglaDigit(rec.roll)}
                          </td>
                          <td className="px-2.5 py-1.5 font-medium text-slate-900 whitespace-nowrap">
                            {rec.studentName}
                          </td>
                          <td className="px-2 py-1.5 text-slate-600 whitespace-nowrap">
                            {rec.classLevel}
                          </td>
                          <td className="px-2 py-1.5 text-slate-600 whitespace-nowrap">
                            {rec.term}
                          </td>
                          {previewSchemas.map((colSchema) => {
                            const matched = subCells.find((c) => c.id === colSchema.id);
                            if (!matched || !matched.included) {
                              return (
                                <td
                                  key={colSchema.id}
                                  className="px-2 py-1.5 text-center text-slate-400"
                                >
                                  —
                                </td>
                              );
                            }
                            return (
                              <td
                                key={colSchema.id}
                                className={`px-2 py-1.5 text-center ${
                                  matched.passed ? 'text-slate-900' : 'text-rose-700 font-semibold'
                                }`}
                              >
                                {toBanglaDigit(matched.val)}
                              </td>
                            );
                          })}
                          <td className="px-2.5 py-1.5 text-center font-bold text-slate-900 whitespace-nowrap">
                            {evaluatedCount === 0 ? (
                              <span className="text-slate-400 font-normal">—</span>
                            ) : rowMax !== previewMaxTotal ? (
                              <span>
                                {toBanglaDigit(rowTotal)}
                                <span className="text-[10px] font-medium text-slate-500">
                                  /{toBanglaDigit(rowMax)}
                                </span>
                              </span>
                            ) : (
                              toBanglaDigit(rowTotal)
                            )}
                          </td>
                          <td className="px-2.5 py-1.5 text-center whitespace-nowrap">
                            {evaluatedCount === 0 ? (
                              <span className="font-medium text-slate-500">নম্বর নেই</span>
                            ) : passedAll ? (
                              <span className="font-semibold text-emerald-700">
                                উত্তীর্ণ ({overall.grade})
                              </span>
                            ) : (
                              <span className="font-semibold text-rose-700">
                                সহায়তা ({toBanglaDigit(failCount)} বিষয়)
                              </span>
                            )}
                          </td>
                          <td className="px-2 py-1.5 text-center">
                            <button
                              type="button"
                              onClick={() => handleRemovePreviewRow(rec.id)}
                              title="এই সারিটি বাদ দিন"
                              className="p-1 text-slate-400 hover:text-rose-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Import Mode & Options */}
              <div className="bg-slate-50 border-t border-slate-200 p-4 space-y-3">
                <div className="grid sm:grid-cols-2 gap-2.5">
                  <label
                    className={`flex items-start gap-2.5 rounded-xl border p-3 cursor-pointer transition-colors ${
                      importMode === 'merge'
                        ? 'border-emerald-500 bg-emerald-50/70'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="eval-import-mode"
                      checked={importMode === 'merge'}
                      onChange={() => setImportMode('merge')}
                      className="mt-0.5 accent-emerald-700"
                    />
                    <div className="text-xs">
                      <span className="font-bold text-slate-900 block">
                        আপডেট ও নতুন যোগ (প্রস্তাবিত)
                      </span>
                      <span className="text-slate-600 text-[11px]">
                        রোল/নাম মিলে গেলে নম্বর আপডেট হবে, নতুন শিক্ষার্থীরা যুক্ত হবে (আগের অন্য শ্রেণি-প্রান্তিক অক্ষত থাকবে)।
                      </span>
                    </div>
                  </label>

                  <label
                    className={`flex items-start gap-2.5 rounded-xl border p-3 cursor-pointer transition-colors ${
                      importMode === 'replace'
                        ? 'border-amber-500 bg-amber-50/70'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <input
                      type="radio"
                      name="eval-import-mode"
                      checked={importMode === 'replace'}
                      onChange={() => setImportMode('replace')}
                      className="mt-0.5 accent-amber-600"
                    />
                    <div className="text-xs">
                      <span className="font-bold text-slate-900 block">
                        সংশ্লিষ্ট শ্রেণি-প্রান্তিক প্রতিস্থাপন
                      </span>
                      <span className="text-slate-600 text-[11px]">
                        এই ফাইলের শ্রেণি ও প্রান্তিকের পুরোনো রেকর্ড মুছে শুধুমাত্র নতুন তালিকা ও এই ফাইলের বিষয়গুলো রাখবে।
                      </span>
                    </div>
                  </label>
                </div>

                <label className="inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={syncMissingStudents}
                    onChange={(e) => setSyncMissingStudents(e.target.checked)}
                    className="rounded accent-emerald-700"
                  />
                  <span>
                    মূল শিক্ষার্থী রেজিস্টারে না থাকা শিক্ষার্থীদের স্বয়ংক্রিয়ভাবে তালিকায় যুক্ত করুন
                  </span>
                </label>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-end gap-2 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
          >
            বাতিল
          </button>
          <button
            type="button"
            disabled={!preview || preview.records.length === 0}
            onClick={handleSubmitImport}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-800 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-900 disabled:opacity-50"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>
              রেজাল্টে সংরক্ষণ করুন{' '}
              {preview?.records.length ? `(${toBanglaDigit(preview.records.length)} জন)` : ''}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
