import React, { useMemo, useState } from 'react';
import {
  Check,
  ClipboardPaste,
  FileSpreadsheet,
  Plus,
  RefreshCw,
  Table2,
  Trash2,
} from 'lucide-react';
import { CLASS_LEVELS } from '../data/curriculum';
import { Student, STUDENT_RELIGIONS } from '../types';
import { toBanglaDigit } from '../utils/bangla';
import {
  applyColumnMappingToMatrix,
  createEmptySheetRow,
  detectAndMapMatrix,
  EditableStudentRow,
  normalizeClassLevel,
  normalizeGender,
  normalizePhone,
  normalizeReligion,
  normalizeSection,
  parseClipboardTextToMatrix,
  parseHtmlTableToMatrix,
  SheetFieldKey,
} from '../utils/studentExcel';

interface StudentPasteSheetProps {
  defaultClass: string;
  onImportStudents: (students: Student[], mode: 'append' | 'replace') => void;
  onCloseToRegister?: () => void;
}

const SHEET_FIELD_OPTIONS: Array<{ value: SheetFieldKey; label: string }> = [
  { value: 'name', label: 'শিক্ষার্থীর নাম' },
  { value: 'roll', label: 'রোল নং' },
  { value: 'fatherName', label: 'বাবার নাম' },
  { value: 'motherName', label: 'মাতার নাম' },
  { value: 'classLevel', label: 'শ্রেণি' },
  { value: 'section', label: 'শাখা' },
  { value: 'gender', label: 'লিঙ্গ (ছাত্র/ছাত্রী)' },
  { value: 'religion', label: 'ধর্ম' },
  { value: 'guardianPhone', label: 'অভিভাবকের মোবাইল' },
  { value: 'dob', label: 'জন্ম তারিখ' },
  { value: 'village', label: 'গ্রাম/ঠিকানা' },
  { value: 'ignore', label: 'বাদ দিন' },
];

const GRID_COLUMNS: Array<keyof Omit<EditableStudentRow, 'id'>> = [
  'classLevel',
  'section',
  'roll',
  'name',
  'gender',
  'religion',
  'fatherName',
  'motherName',
  'guardianPhone',
  'dob',
  'village',
];

export const StudentPasteSheet: React.FC<StudentPasteSheetProps> = ({
  defaultClass,
  onImportStudents,
  onCloseToRegister,
}) => {
  const initialClass = CLASS_LEVELS.includes(defaultClass) ? defaultClass : 'পঞ্চম শ্রেণি';
  const [bulkClass, setBulkClass] = useState<string>(initialClass);
  const [bulkSection, setBulkSection] = useState<string>('প্রযোজ্য নয়');
  const [pasteInputText, setPasteInputText] = useState('');
  const [sheetNotice, setSheetNotice] = useState<{
    type: 'success' | 'info' | 'error';
    message: string;
  } | null>(null);

  const [rows, setRows] = useState<EditableStudentRow[]>(() =>
    Array.from({ length: 8 }, (_, idx) => createEmptySheetRow(initialClass, idx))
  );

  // Keeps last pasted raw matrix so user can adjust column mapping live without re-pasting
  const [rawPasteState, setRawPasteState] = useState<{
    dataRows: string[][];
    mapping: SheetFieldKey[];
    hasHeaderRow: boolean;
  } | null>(null);

  const validStudentsCount = useMemo(
    () => rows.filter((r) => r.name.trim().length > 0).length,
    [rows]
  );

  const applySmartMatrix = (matrix: string[][]) => {
    if (!matrix.length) {
      setSheetNotice({
        type: 'error',
        message: 'পেস্ট করা লেখায় কোনো সারি বা তথ্য পাওয়া যায়নি। Excel থেকে কপি করে আবার চেষ্টা করুন।',
      });
      return;
    }

    const detected = detectAndMapMatrix(matrix, bulkClass);
    setRawPasteState({
      dataRows: detected.dataRows,
      mapping: detected.columnMapping,
      hasHeaderRow: detected.hasHeaderRow,
    });

    if (detected.mappedRows.length > 0) {
      setRows(detected.mappedRows);
      setSheetNotice({
        type: 'success',
        message: `Excel থেকে ${toBanglaDigit(detected.mappedRows.length)}টি সারি শিটে বসানো হয়েছে। কলাম ঠিক থাকলে নিচে সংরক্ষণ করুন।`,
      });
    } else {
      setSheetNotice({
        type: 'error',
        message: 'সারিগুলো পড়া যায়নি। অনুগ্রহ করে নিচের টেবিলে সরাসরি পেস্ট বা টাইপ করুন।',
      });
    }
  };

  const handleSmartPasteBoxPaste = (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
    const html = e.clipboardData?.getData('text/html') || '';
    const plain = e.clipboardData?.getData('text/plain') || '';
    const htmlMatrix = parseHtmlTableToMatrix(html);
    const matrix =
      htmlMatrix.length > 0 ? htmlMatrix : parseClipboardTextToMatrix(plain);

    if (matrix.length > 0) {
      e.preventDefault();
      setPasteInputText(plain || matrix.map((r) => r.join('\t')).join('\n'));
      applySmartMatrix(matrix);
    }
  };

  const handleReadClipboardButton = async () => {
    if (typeof navigator === 'undefined' || !navigator.clipboard?.readText) {
      setSheetNotice({
        type: 'info',
        message: 'ব্রাউজার সরাসরি ক্লিপবোর্ড পড়তে দেয়নি—উপরের পেস্ট বক্সে চেপে ধরে "Paste" করুন।',
      });
      return;
    }
    try {
      const clipText = await navigator.clipboard.readText();
      if (!clipText.trim()) {
        setSheetNotice({
          type: 'error',
          message: 'ক্লিপবোর্ডে কোনো তথ্য কপি করা নেই। আগে Excel বা Google Sheets থেকে কপি করুন।',
        });
        return;
      }
      setPasteInputText(clipText);
      const matrix = parseClipboardTextToMatrix(clipText);
      applySmartMatrix(matrix);
    } catch {
      setSheetNotice({
        type: 'info',
        message: 'ক্লিপবোর্ড অনুমতি মেলেনি—উপরের সাদা বক্সে ট্যাপ করে পেস্ট (Ctrl+V / Paste) করুন।',
      });
    }
  };

  const handleParseManualText = () => {
    const matrix = parseClipboardTextToMatrix(pasteInputText);
    applySmartMatrix(matrix);
  };

  const handleUpdateColumnMapping = (colIdx: number, nextField: SheetFieldKey) => {
    if (!rawPasteState) return;
    const nextMapping = rawPasteState.mapping.map((f, idx) => (idx === colIdx ? nextField : f));
    setRawPasteState({ ...rawPasteState, mapping: nextMapping });
    const remapped = applyColumnMappingToMatrix(rawPasteState.dataRows, nextMapping, bulkClass);
    setRows(remapped);
  };

  const updateCell = (
    rowIndex: number,
    field: keyof Omit<EditableStudentRow, 'id'>,
    value: string
  ) => {
    setRows((prev) =>
      prev.map((row, idx) => {
        if (idx !== rowIndex) return row;
        if (field === 'gender') {
          return { ...row, gender: value === 'ছাত্রী' ? 'ছাত্রী' : 'ছাত্র' };
        }
        return { ...row, [field]: value };
      })
    );
  };

  const handleCellPaste = (
    startRowIdx: number,
    startField: keyof Omit<EditableStudentRow, 'id'>,
    e: React.ClipboardEvent<HTMLInputElement>
  ) => {
    const html = e.clipboardData?.getData('text/html') || '';
    const plain = e.clipboardData?.getData('text/plain') || '';
    const htmlMatrix = parseHtmlTableToMatrix(html);
    const matrix =
      htmlMatrix.length > 0 ? htmlMatrix : parseClipboardTextToMatrix(plain);

    const isMultiCell =
      matrix.length > 1 || (matrix.length === 1 && (matrix[0]?.length || 0) > 1);
    if (!isMultiCell) return;

    e.preventDefault();
    const startColIdx = GRID_COLUMNS.indexOf(startField);
    if (startColIdx === -1) return;

    setRows((prev) => {
      const neededTotal = startRowIdx + matrix.length;
      const nextRows = [...prev];
      while (nextRows.length < neededTotal) {
        nextRows.push(createEmptySheetRow(bulkClass, nextRows.length));
      }

      matrix.forEach((pastedCells, rOffset) => {
        const targetRow = { ...nextRows[startRowIdx + rOffset] };
        pastedCells.forEach((rawVal, cOffset) => {
          const targetCol = GRID_COLUMNS[startColIdx + cOffset];
          if (!targetCol) return;
          const val = rawVal.normalize('NFC').trim();
          if (!val) return;
          switch (targetCol) {
            case 'classLevel':
              targetRow.classLevel = normalizeClassLevel(val, bulkClass);
              break;
            case 'section':
              targetRow.section = normalizeSection(val);
              break;
            case 'gender':
              targetRow.gender = normalizeGender(val);
              break;
            case 'religion':
              targetRow.religion = normalizeReligion(val);
              break;
            case 'guardianPhone':
              targetRow.guardianPhone = normalizePhone(val);
              break;
            default:
              targetRow[targetCol] = val;
              break;
          }
        });
        nextRows[startRowIdx + rOffset] = targetRow;
      });

      return nextRows;
    });

    setSheetNotice({
      type: 'success',
      message: `${toBanglaDigit(matrix.length)}টি সারি সরাসরি টেবিলের ঘরে পেস্ট হয়েছে।`,
    });
  };

  const addEmptyRows = (count: number) => {
    setRows((prev) => [
      ...prev,
      ...Array.from({ length: count }, (_, idx) =>
        createEmptySheetRow(bulkClass, prev.length + idx)
      ),
    ]);
  };

  const applyClassToAllRows = () => {
    setRows((prev) => prev.map((r) => ({ ...r, classLevel: bulkClass })));
    setSheetNotice({
      type: 'info',
      message: `শিটের সব সারিতে "${bulkClass}" সেট করা হয়েছে।`,
    });
  };

  const applySectionToAllRows = () => {
    setRows((prev) => prev.map((r) => ({ ...r, section: bulkSection })));
    setSheetNotice({
      type: 'info',
      message: `শিটের সব সারিতে শাখা "${bulkSection}" সেট করা হয়েছে।`,
    });
  };

  const clearSheet = () => {
    setPasteInputText('');
    setRawPasteState(null);
    setRows(Array.from({ length: 8 }, (_, idx) => createEmptySheetRow(bulkClass, idx)));
    setSheetNotice(null);
  };

  const handleSaveToRegister = (mode: 'append' | 'replace') => {
    const validRows = rows.filter((r) => r.name.trim().length > 0);
    if (validRows.length === 0) {
      setSheetNotice({
        type: 'error',
        message: 'সংরক্ষণ করার আগে কমপক্ষে ১ জন শিক্ষার্থীর নাম লিখুন বা পেস্ট করুন।',
      });
      return;
    }

    const stamp = Date.now();
    const readyStudents: Student[] = validRows.map((r, idx) => ({
      id: `st-sheet-${stamp}-${idx}`,
      classLevel: normalizeClassLevel(r.classLevel || bulkClass, bulkClass),
      section: normalizeSection(r.section || bulkSection),
      roll: r.roll.trim() || String(idx + 1).padStart(2, '0'),
      name: r.name.normalize('NFC').trim(),
      gender: r.gender === 'ছাত্রী' ? 'ছাত্রী' : 'ছাত্র',
      religion: normalizeReligion(r.religion || ''),
      fatherName: r.fatherName.trim() || '-',
      motherName: r.motherName.trim() || '-',
      dob: r.dob.trim() || '-',
      guardianPhone: normalizePhone(r.guardianPhone) || '-',
      village: r.village.trim() || '-',
    }));

    onImportStudents(readyStudents, mode);
    setSheetNotice({
      type: 'success',
      message: `${toBanglaDigit(readyStudents.length)} জন শিক্ষার্থীর তথ্য সফলভাবে তালিকায় সংরক্ষণ হয়েছে!`,
    });
  };

  return (
    <div className="no-print space-y-4">
      {/* Smart Copy-Paste Banner */}
      <div className="rounded-2xl border border-emerald-200 bg-white p-4 sm:p-5 space-y-4 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="h-10 w-10 rounded-xl bg-[#102A23] text-white flex items-center justify-center shrink-0">
              <Table2 className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">
                Excel / Google Sheets কপি-পেস্ট শিট (ইন-অ্যাপ টেবিল)
              </h2>
              <p className="text-xs text-slate-500">
                আপনার ফাইল থেকে নাম, রোল, শ্রেণি, বাবার নাম, মোবাইল কপি (Copy) করে নিচের ঘরে পেস্ট (Paste) করুন—অথবা সরাসরি টেবিলে লিখুন
              </p>
            </div>
          </div>
          {onCloseToRegister && (
            <button
              type="button"
              onClick={onCloseToRegister}
              className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              তালিকায় ফিরে যান
            </button>
          )}
        </div>

        {/* Step 1: Smart Paste Area */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch">
          <div className="lg:col-span-8 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="excel-smart-paste-area"
                className="text-xs font-bold text-slate-700 flex items-center gap-1.5"
              >
                <ClipboardPaste className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                <span>ধাপ ১: এখানে Excel / Google Sheets থেকে কপি করা সব তথ্য পেস্ট করুন</span>
              </label>
              <button
                type="button"
                onClick={handleReadClipboardButton}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#102A23] px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-900"
              >
                <ClipboardPaste className="h-3.5 w-3.5" aria-hidden="true" />
                <span>ক্লিপবোর্ড থেকে পেস্ট</span>
              </button>
            </div>
            <textarea
              id="excel-smart-paste-area"
              rows={4}
              value={pasteInputText}
              onChange={(e) => setPasteInputText(e.target.value)}
              onPaste={handleSmartPasteBoxPaste}
              placeholder="উদাহরণ: Excel-এ ঘরগুলো সিলেক্ট করে Copy (Ctrl+C) করুন, তারপর এখানে ক্লিক/চেপে ধরে Paste (Ctrl+V) দিন। হেডার ছাড়া শুধু ডেটা দিলেও স্বয়ংক্রিয়ভাবে কলাম চিনে নেবে..."
              className="w-full rounded-xl border border-blue-200 bg-blue-50/30 p-3 text-xs font-mono text-slate-800 placeholder:font-sans placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
            />
            {pasteInputText.trim() && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleParseManualText}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-100"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>টেক্সট থেকে আবার টেবিলে বসান</span>
                </button>
              </div>
            )}
          </div>

          {/* Bulk Defaults Panel */}
          <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-slate-50/80 p-3 space-y-2.5 flex flex-col justify-between">
            <p className="text-xs font-bold text-slate-800">
              ডিফল্ট শ্রেণি ও শাখা (এক ক্লিকে সব সারিতে)
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-1.5">
                <select
                  value={bulkClass}
                  onChange={(e) => setBulkClass(e.target.value)}
                  aria-label="সব সারির শ্রেণি"
                  className="flex-1 h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-800"
                >
                  {CLASS_LEVELS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={applyClassToAllRows}
                  className="h-9 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 whitespace-nowrap"
                >
                  সব সারিতে দিন
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                <select
                  value={bulkSection}
                  onChange={(e) => setBulkSection(e.target.value)}
                  aria-label="সব সারির শাখা"
                  className="flex-1 h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-medium text-slate-800"
                >
                  <option value="প্রযোজ্য নয়">প্রযোজ্য নয়</option>
                  <option value="ক শাখা">ক শাখা</option>
                  <option value="খ শাখা">খ শাখা</option>
                  <option value="গ শাখা">গ শাখা</option>
                </select>
                <button
                  type="button"
                  onClick={applySectionToAllRows}
                  className="h-9 rounded-lg border border-slate-200 bg-white px-2.5 text-[11px] font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
                >
                  সব সারিতে দিন
                </button>
              </div>
            </div>
            <p className="text-[11px] text-slate-500 leading-snug">
              টিপস: সরাসরি নিচের যে কোনো ঘরে (যেমন শুধু নাম বা মোবাইলের ঘরে) ক্লিক করেও Excel-এর পুরো একটি কলাম পেস্ট করতে পারবেন।
            </p>
          </div>
        </div>

        {/* Column Mapping Adjuster (shown after pasting from Excel so user can fix any column order) */}
        {rawPasteState && rawPasteState.mapping.length > 0 && (
          <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-bold text-amber-950">
                পেস্ট করা Excel কলাম মিলিয়ে নিন ({toBanglaDigit(rawPasteState.mapping.length)}টি কলাম):
              </p>
              <span className="text-[11px] text-amber-800">
                কোনো কলাম ভুল ঘরে বসলে ড্রপডাউন থেকে সঠিক কলাম বেছে দিন
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
              {rawPasteState.mapping.map((mappedField, colIdx) => {
                const sampleVal = rawPasteState.dataRows[0]?.[colIdx] || '';
                return (
                  <div
                    key={colIdx}
                    className="rounded-lg border border-amber-200 bg-white p-2 space-y-1"
                  >
                    <div className="text-[10px] text-slate-500 truncate">
                      কলাম {toBanglaDigit(colIdx + 1)}: {sampleVal || '(খালি)'}
                    </div>
                    <select
                      value={mappedField}
                      onChange={(e) =>
                        handleUpdateColumnMapping(colIdx, e.target.value as SheetFieldKey)
                      }
                      className="w-full h-8 rounded border border-slate-200 bg-slate-50 px-1.5 text-xs font-semibold text-slate-800"
                    >
                      {SHEET_FIELD_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {sheetNotice && (
          <div
            role="status"
            className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
              sheetNotice.type === 'success'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : sheetNotice.type === 'error'
                ? 'border-rose-200 bg-rose-50 text-rose-900'
                : 'border-blue-200 bg-blue-50 text-blue-900'
            }`}
          >
            {sheetNotice.message}
          </div>
        )}
      </div>

      {/* Step 2: Editable In-App Spreadsheet Table */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <FileSpreadsheet className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            <h3 className="text-xs sm:text-sm font-bold text-slate-900">
              ধাপ ২: এডিটেবল শিক্ষার্থী শিট ({toBanglaDigit(validStudentsCount)} জন প্রস্তুত)
            </h3>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => addEmptyRows(5)}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>+ ৫ সারি</span>
            </button>
            <button
              type="button"
              onClick={() => addEmptyRows(20)}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>+ ২০ সারি</span>
            </button>
            <button
              type="button"
              onClick={clearSheet}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 text-xs font-semibold text-rose-700 hover:bg-rose-100"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>টেবিল খালি করুন</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-300 max-h-[540px] overflow-y-auto">
          <table className="w-full border-collapse text-xs min-w-[1060px]">
            <thead className="sticky top-0 z-10 bg-slate-100 text-slate-800">
              <tr>
                <th className="border border-slate-300 px-2 py-2 text-center w-10">#</th>
                <th className="border border-slate-300 px-2 py-2 text-left w-32">শ্রেণি</th>
                <th className="border border-slate-300 px-2 py-2 text-left w-24">শাখা</th>
                <th className="border border-slate-300 px-2 py-2 text-center w-16">রোল</th>
                <th className="border border-slate-300 px-2 py-2 text-left min-w-[160px]">
                  শিক্ষার্থীর নাম *
                </th>
                <th className="border border-slate-300 px-2 py-2 text-left w-20">লিঙ্গ</th>
                <th className="border border-slate-300 px-2 py-2 text-left w-24">ধর্ম</th>
                <th className="border border-slate-300 px-2 py-2 text-left min-w-[140px]">
                  বাবার নাম
                </th>
                <th className="border border-slate-300 px-2 py-2 text-left min-w-[140px]">
                  মাতার নাম
                </th>
                <th className="border border-slate-300 px-2 py-2 text-left w-32">
                  অভিভাবকের মোবাইল
                </th>
                <th className="border border-slate-300 px-2 py-2 text-left w-28">জন্ম তারিখ</th>
                <th className="border border-slate-300 px-2 py-2 text-left w-28">গ্রাম</th>
                <th className="border border-slate-300 px-1.5 py-2 text-center w-10">মুছুন</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => (
                <tr key={row.id} className="hover:bg-blue-50/30">
                  <td className="border border-slate-200 bg-slate-50 px-2 py-1 text-center text-[11px] font-semibold text-slate-500 tabular-nums">
                    {toBanglaDigit(rIdx + 1)}
                  </td>
                  <td className="border border-slate-200 p-0.5">
                    <select
                      value={CLASS_LEVELS.includes(row.classLevel) ? row.classLevel : bulkClass}
                      onChange={(e) => updateCell(rIdx, 'classLevel', e.target.value)}
                      className="w-full h-8 rounded px-1.5 bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500 text-xs"
                    >
                      {CLASS_LEVELS.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="border border-slate-200 p-0.5">
                    <select
                      value={row.section}
                      onChange={(e) => updateCell(rIdx, 'section', e.target.value)}
                      className="w-full h-8 rounded px-1.5 bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500 text-xs"
                    >
                      <option value="প্রযোজ্য নয়">প্রযোজ্য নয়</option>
                      <option value="ক শাখা">ক শাখা</option>
                      <option value="খ শাখা">খ শাখা</option>
                      <option value="গ শাখা">গ শাখা</option>
                    </select>
                  </td>
                  <td className="border border-slate-200 p-0.5">
                    <input
                      type="text"
                      value={row.roll}
                      onChange={(e) => updateCell(rIdx, 'roll', e.target.value)}
                      onPaste={(e) => handleCellPaste(rIdx, 'roll', e)}
                      placeholder="০১"
                      className="w-full h-8 rounded px-1.5 text-center bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500 tabular-nums"
                    />
                  </td>
                  <td className="border border-slate-200 p-0.5">
                    <input
                      type="text"
                      value={row.name}
                      onChange={(e) => updateCell(rIdx, 'name', e.target.value)}
                      onPaste={(e) => handleCellPaste(rIdx, 'name', e)}
                      placeholder="নাম লিখুন বা পেস্ট করুন"
                      className="w-full h-8 rounded px-2 font-medium bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500"
                    />
                  </td>
                  <td className="border border-slate-200 p-0.5">
                    <select
                      value={row.gender}
                      onChange={(e) => updateCell(rIdx, 'gender', e.target.value)}
                      className="w-full h-8 rounded px-1 bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500 text-xs"
                    >
                      <option value="ছাত্র">ছাত্র</option>
                      <option value="ছাত্রী">ছাত্রী</option>
                    </select>
                  </td>
                  <td className="border border-slate-200 p-0.5">
                    <select
                      value={row.religion}
                      onChange={(e) => updateCell(rIdx, 'religion', e.target.value)}
                      className="w-full h-8 rounded px-1 bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500 text-xs"
                    >
                      <option value="">নির্বাচন</option>
                      {STUDENT_RELIGIONS.map((rel) => (
                        <option key={rel} value={rel}>
                          {rel}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="border border-slate-200 p-0.5">
                    <input
                      type="text"
                      value={row.fatherName}
                      onChange={(e) => updateCell(rIdx, 'fatherName', e.target.value)}
                      onPaste={(e) => handleCellPaste(rIdx, 'fatherName', e)}
                      placeholder="বাবার নাম"
                      className="w-full h-8 rounded px-2 bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500"
                    />
                  </td>
                  <td className="border border-slate-200 p-0.5">
                    <input
                      type="text"
                      value={row.motherName}
                      onChange={(e) => updateCell(rIdx, 'motherName', e.target.value)}
                      onPaste={(e) => handleCellPaste(rIdx, 'motherName', e)}
                      placeholder="মাতার নাম"
                      className="w-full h-8 rounded px-2 bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500"
                    />
                  </td>
                  <td className="border border-slate-200 p-0.5">
                    <input
                      type="text"
                      value={row.guardianPhone}
                      onChange={(e) => updateCell(rIdx, 'guardianPhone', e.target.value)}
                      onPaste={(e) => handleCellPaste(rIdx, 'guardianPhone', e)}
                      placeholder="017..."
                      className="w-full h-8 rounded px-2 font-mono bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500"
                    />
                  </td>
                  <td className="border border-slate-200 p-0.5">
                    <input
                      type="text"
                      value={row.dob}
                      onChange={(e) => updateCell(rIdx, 'dob', e.target.value)}
                      onPaste={(e) => handleCellPaste(rIdx, 'dob', e)}
                      placeholder="১২/০৫/২০১৬"
                      className="w-full h-8 rounded px-2 bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500 tabular-nums"
                    />
                  </td>
                  <td className="border border-slate-200 p-0.5">
                    <input
                      type="text"
                      value={row.village}
                      onChange={(e) => updateCell(rIdx, 'village', e.target.value)}
                      onPaste={(e) => handleCellPaste(rIdx, 'village', e)}
                      placeholder="গ্রাম"
                      className="w-full h-8 rounded px-2 bg-transparent focus:bg-white focus:outline-1 focus:outline-blue-500"
                    />
                  </td>
                  <td className="border border-slate-200 p-0.5 text-center">
                    <button
                      type="button"
                      onClick={() =>
                        setRows((prev) =>
                          prev.length <= 1
                            ? [createEmptySheetRow(bulkClass, 0)]
                            : prev.filter((_, i) => i !== rIdx)
                        )
                      }
                      aria-label="সারি মুছুন"
                      className="inline-flex h-7 w-7 items-center justify-center rounded text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Save Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <p className="text-xs text-slate-600">
            সংরক্ষণের পর সব শিক্ষার্থী রেজিস্টারে ও পোর্ট্রেট আইডি কার্ডে স্বয়ংক্রিয়ভাবে যুক্ত হবে।
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={validStudentsCount === 0}
              onClick={() => handleSaveToRegister('replace')}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-amber-200 bg-amber-50 px-4 text-xs sm:text-sm font-semibold text-amber-800 hover:bg-amber-100 disabled:opacity-50"
            >
              <span>আগের তালিকা বদলে সেভ ({toBanglaDigit(validStudentsCount)})</span>
            </button>
            <button
              type="button"
              disabled={validStudentsCount === 0}
              onClick={() => handleSaveToRegister('append')}
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-700 px-4 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-800 disabled:opacity-50"
            >
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>তালিকায় যোগ করুন ({toBanglaDigit(validStudentsCount)} জন)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
