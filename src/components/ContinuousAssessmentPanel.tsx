import React, { useMemo, useState, useEffect } from 'react';
import {
  AlertCircle,
  Search,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { OfficialA4Letterhead } from './OfficialEmblems';
import {
  EVALUATION_TERMS,
  resolveSubjectDetail2026,
  SubjectEvalSchema2026,
} from '../data/evaluationSchema2026';
import {
  EvaluationRecord,
  SubjectAssessmentDetail,
  TeacherProfile,
} from '../types';
import {
  calculateGpaGrade,
  calculateNctbPrimaryGrade,
  getFormattedBanglaDate,
  getSubjectPassMarks,
  toBanglaDigit,
} from '../utils/bangla';

export type MarkEntryMode = 'all_subjects' | 'by_subject';

export interface CaRowItem {
  record: EvaluationRecord;
  detail: SubjectAssessmentDetail;
  meritRank: number;
  attendancePct: number | null;
}

interface MarkEntryPanelProps {
  classLevel: string;
  term: string;
  isConsolidatedMode: boolean;
  schemas: SubjectEvalSchema2026[];
  rows: CaRowItem[];
  selectedSubjectName: string;
  onSelectSubjectName: (subjectName: string) => void;
  profile: TeacherProfile;
  onSelectTerm: (term: string) => void;
  onUpdateTotalMark: (
    recordId: string,
    schema: SubjectEvalSchema2026,
    totalMarks: number
  ) => void;
  onUpdateCaTotal: (
    recordId: string,
    schema: SubjectEvalSchema2026,
    caMarks: number
  ) => void;
  onUpdateSaTotal: (
    recordId: string,
    schema: SubjectEvalSchema2026,
    saMarks: number
  ) => void;
  onDeleteRow: (recordId: string) => void;
  onOpenDetailedModal: (record: EvaluationRecord, subjectName: string) => void;
  sheetRef: React.RefObject<HTMLDivElement | null>;
}

function parseLocalizedNumber(raw: string): number | null {
  const cleaned = raw
    .trim()
    .replace(/[০-৯]/g, (d) => String('০১২৩৪৫৬৭৮৯'.indexOf(d)))
    .replace(/[^\d.]/g, '');
  if (!cleaned) return null;
  const num = Number(cleaned);
  return Number.isFinite(num) ? Math.round(num) : null;
}

interface MarkInputProps {
  value: number;
  max: number;
  isFailing: boolean;
  ariaLabel: string;
  rowIndex: number;
  colIndex: number;
  onCommit: (next: number) => void;
}

const MarkInput: React.FC<MarkInputProps> = ({
  value,
  max,
  isFailing,
  ariaLabel,
  rowIndex,
  colIndex,
  onCommit,
}) => {
  const [text, setText] = useState(String(value));
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) {
      setText(String(value));
    }
  }, [value, focused]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setText(raw);
    const parsed = parseLocalizedNumber(raw);
    if (parsed === null) return;
    const clamped = Math.max(0, Math.min(max, parsed));
    onCommit(clamped);
  };

  const handleBlur = () => {
    setFocused(false);
    const parsed = parseLocalizedNumber(text);
    const next = parsed === null ? 0 : Math.max(0, Math.min(max, parsed));
    setText(String(next));
    if (next !== value) {
      onCommit(next);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === 'ArrowDown') {
      e.preventDefault();
      const target = document.querySelector<HTMLInputElement>(
        `input[data-mark-row="${rowIndex + 1}"][data-mark-col="${colIndex}"]`
      );
      if (target) {
        target.focus();
        target.select();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const target = document.querySelector<HTMLInputElement>(
        `input[data-mark-row="${rowIndex - 1}"][data-mark-col="${colIndex}"]`
      );
      if (target) {
        target.focus();
        target.select();
      }
    }
  };

  return (
    <input
      type="text"
      inputMode="numeric"
      value={text}
      data-mark-row={rowIndex}
      data-mark-col={colIndex}
      onFocus={(e) => {
        setFocused(true);
        e.target.select();
      }}
      onChange={handleChange}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      aria-label={ariaLabel}
      className={`no-print w-14 h-9 rounded-lg border bg-white px-1.5 text-center text-sm font-semibold tabular-nums transition-colors focus:border-emerald-700 focus:ring-2 focus:ring-emerald-100 focus:outline-none ${
        isFailing
          ? 'border-rose-300 text-rose-700 bg-rose-50/40'
          : 'border-slate-200 text-slate-900 hover:border-slate-300'
      }`}
    />
  );
};

export const ContinuousAssessmentPanel: React.FC<MarkEntryPanelProps> = ({
  classLevel,
  term,
  isConsolidatedMode,
  schemas,
  rows,
  selectedSubjectName,
  onSelectSubjectName,
  profile,
  onSelectTerm,
  onUpdateTotalMark,
  onUpdateCaTotal,
  onUpdateSaTotal,
  onDeleteRow,
  onOpenDetailedModal,
  sheetRef,
}) => {
  const [entryMode, setEntryMode] = useState<MarkEntryMode>('all_subjects');
  const [searchQuery, setSearchQuery] = useState('');

  const activeSchema = useMemo(
    () => schemas.find((s) => s.name === selectedSubjectName) || schemas[0],
    [schemas, selectedSubjectName]
  );

  const grandMax = useMemo(
    () => schemas.reduce((sum, s) => sum + s.fullMarks, 0),
    [schemas]
  );

  const filteredRows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter(
      (item) =>
        item.record.studentName.toLowerCase().includes(q) ||
        item.record.roll.toLowerCase().includes(q)
    );
  }, [rows, searchQuery]);

  return (
    <div className="rounded-xl border border-slate-200 bg-white overflow-hidden">
      {/* Simple Single-Row Toolbar */}
      <div className="no-print border-b border-slate-200 px-4 py-3 sm:px-5 flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="মার্ক এন্ট্রির ধরন"
          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={entryMode === 'all_subjects'}
            onClick={() => setEntryMode('all_subjects')}
            className={`rounded-md px-3 py-1.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              entryMode === 'all_subjects'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            সব বিষয় একসাথে
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={entryMode === 'by_subject'}
            onClick={() => setEntryMode('by_subject')}
            className={`rounded-md px-3 py-1.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              entryMode === 'by_subject'
                ? 'bg-white text-slate-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ধারাবাহিক ও সামষ্টিক আলাদা
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-56">
            <Search
              className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="নাম বা রোল খুঁজুন..."
              className="w-full h-9 rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs sm:text-sm text-slate-900 focus:border-emerald-700 focus:bg-white focus:outline-none"
            />
          </div>
          <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
            {toBanglaDigit(rows.length)} জন শিক্ষার্থী · পূর্ণমান {toBanglaDigit(grandMax)}
          </span>
        </div>
      </div>

      {/* Subject Selector (only when entering subject-by-subject CA/SA) */}
      {entryMode === 'by_subject' && (
        <div className="no-print border-b border-slate-200 bg-slate-50/70 px-4 py-2 sm:px-5 overflow-x-auto">
          <div className="flex items-center gap-1 min-w-max">
            {schemas.map((schema) => {
              const active = schema.name === activeSchema.name;
              return (
                <button
                  key={schema.id}
                  type="button"
                  onClick={() => onSelectSubjectName(schema.name)}
                  className={`relative px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-emerald-900 text-white font-semibold'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900'
                  }`}
                >
                  {schema.shortName}{' '}
                  <span
                    className={`text-[11px] tabular-nums ${
                      active ? 'text-emerald-200' : 'text-slate-400'
                    }`}
                  >
                    ({toBanglaDigit(schema.fullMarks)})
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Consolidated Mode Notice */}
      {isConsolidatedMode && (
        <div className="no-print border-b border-amber-200 bg-amber-50 px-4 py-2.5 sm:px-5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-amber-700 shrink-0" aria-hidden="true" />
            <span>নম্বর পরিবর্তন করতে নির্দিষ্ট প্রান্তিক বেছে নিন:</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {EVALUATION_TERMS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => onSelectTerm(t)}
                className="rounded-md border border-amber-300 bg-white px-2.5 py-1 text-xs font-semibold text-amber-900 hover:bg-amber-100 whitespace-nowrap"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Printable Mark Sheet */}
      <div
        ref={sheetRef}
        className="print-only-sheet bg-white px-4 py-4 sm:px-6 sm:py-5 text-slate-900"
      >
        {/* Full Letterhead strictly for print */}
        <div className="hidden print:block">
          <OfficialA4Letterhead
            schoolName={profile.school}
            addressLine={`${profile.villagePost ? profile.villagePost + ', ' : ''}${profile.upazila}, ${profile.district}`}
            documentTitle={
              entryMode === 'all_subjects'
                ? `মার্ক এন্ট্রি শিট — ${term}`
                : `মার্ক এন্ট্রি শিট (${activeSchema.name}) — ${term}`
            }
            subtitle={`শ্রেণি: ${classLevel} · শিক্ষার্থী: ${toBanglaDigit(rows.length)} জন`}
            compact
          />
        </div>

        {/* Clean compact heading on screen */}
        <div className="print:hidden flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <div className="flex flex-wrap items-baseline gap-2">
            <h2 className="text-base font-bold text-slate-900">
              {entryMode === 'all_subjects' ? 'মার্ক এন্ট্রি তালিকা' : `${activeSchema.name} — নম্বর এন্ট্রি`}
            </h2>
            <span className="text-xs text-slate-500">
              {classLevel} · {term}
              {entryMode === 'by_subject' &&
                (activeSchema.saMax === 0
                  ? ` · ১০০% ধারাবাহিক (${toBanglaDigit(activeSchema.caMax)})`
                  : ` · ধারাবাহিক ${toBanglaDigit(activeSchema.caMax)} + সামষ্টিক ${toBanglaDigit(activeSchema.saMax)}`)}
            </span>
          </div>
          {!isConsolidatedMode && (
            <span className="text-xs text-slate-500">
              নম্বর লিখলেই স্বয়ংক্রিয় সেভ হবে · নিচের ঘরে যেতে Enter চাপুন
            </span>
          )}
        </div>

        {filteredRows.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-sm text-slate-500">
              {rows.length === 0
                ? 'এই শ্রেণিতে এখনো কোনো শিক্ষার্থী নেই। উপরে নাম ও রোল লিখে শিক্ষার্থী যোগ করুন অথবা তালিকা থেকে আনুন।'
                : 'অনুসন্ধানে কোনো শিক্ষার্থী পাওয়া যায়নি।'}
            </p>
          </div>
        ) : entryMode === 'all_subjects' ? (
          /* Mode 1: Simple All-Subjects Spreadsheet */
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <table className="w-full border-collapse text-sm tabular-nums min-w-[760px]">
              <thead>
                <tr className="border-y border-slate-200 bg-slate-50 text-slate-700">
                  <th className="sticky left-0 z-10 bg-slate-50 border-b border-slate-200 py-2.5 px-2 text-center font-semibold w-14">
                    রোল
                  </th>
                  <th className="sticky left-14 z-10 bg-slate-50 border-b border-r border-slate-200 py-2.5 px-3 text-left font-semibold min-w-[160px]">
                    শিক্ষার্থীর নাম
                  </th>
                  {schemas.map((schema) => (
                    <th
                      key={schema.id}
                      className="border-b border-slate-200 py-2 px-1.5 text-center font-semibold whitespace-nowrap"
                    >
                      <span className="block text-xs text-slate-800">{schema.shortName}</span>
                      <span className="block text-[11px] font-normal text-slate-500">
                        ({toBanglaDigit(schema.fullMarks)})
                      </span>
                    </th>
                  ))}
                  <th className="border-b border-l border-slate-200 py-2.5 px-2.5 text-center font-semibold w-20 whitespace-nowrap">
                    মোট
                  </th>
                  <th className="border-b border-slate-200 py-2.5 px-2 text-center font-semibold w-16 whitespace-nowrap">
                    গ্রেড
                  </th>
                  {!isConsolidatedMode && (
                    <th className="no-print border-b border-slate-200 py-2.5 px-2 text-center font-semibold w-12">
                      <span className="sr-only">মুছুন</span>
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRows.map(({ record }, rowIdx) => {
                  let studentTotal = 0;
                  let hasFail = false;

                  const subjectValues = schemas.map((schema) => {
                    const d = resolveSubjectDetail2026(record, schema);
                    const total = d.continuousMarks + d.summativeMarks;
                    const passMark = getSubjectPassMarks(
                      schema.fullMarks,
                      record.isSpecialNeeds
                    );
                    studentTotal += total;
                    if (total < passMark) hasFail = true;
                    return { schema, total, isFail: total < passMark };
                  });

                  const pct = grandMax > 0 ? (studentTotal / grandMax) * 100 : 0;
                  const nctb = calculateNctbPrimaryGrade(pct, Boolean(record.isSpecialNeeds));
                  const gpa = calculateGpaGrade(pct, Boolean(record.isSpecialNeeds));
                  const displayGrade = hasFail ? 'F' : nctb.grade;
                  const displayTitle = hasFail ? 'এক বা একাধিক বিষয়ে অকৃতকার্য' : gpa.grade;

                  return (
                    <tr
                      key={record.id}
                      className="group hover:bg-emerald-50/35 transition-colors"
                    >
                      <td className="sticky left-0 z-10 bg-white group-hover:bg-emerald-50/35 py-2 px-2 text-center font-semibold text-slate-700">
                        {toBanglaDigit(record.roll)}
                      </td>
                      <td className="sticky left-14 z-10 bg-white group-hover:bg-emerald-50/35 border-r border-slate-100 py-2 px-3 text-left">
                        <span className="font-semibold text-slate-900 block truncate max-w-[190px]">
                          {record.studentName}
                        </span>
                        {record.isSpecialNeeds && (
                          <span className="text-[11px] text-slate-500">বিশেষ চাহিদাসম্পন্ন</span>
                        )}
                      </td>

                      {subjectValues.map(({ schema, total, isFail }, colIdx) => (
                        <td key={schema.id} className="py-1.5 px-1 text-center">
                          {isConsolidatedMode ? (
                            <span
                              className={`font-semibold ${
                                isFail ? 'text-rose-700' : 'text-slate-800'
                              }`}
                            >
                              {toBanglaDigit(total)}
                            </span>
                          ) : (
                            <>
                              <MarkInput
                                value={total}
                                max={schema.fullMarks}
                                isFailing={isFail}
                                ariaLabel={`${record.studentName} ${schema.name}`}
                                rowIndex={rowIdx}
                                colIndex={colIdx}
                                onCommit={(next) =>
                                  onUpdateTotalMark(record.id, schema, next)
                                }
                              />
                              <span className="hidden print:inline font-semibold">
                                {toBanglaDigit(total)}
                              </span>
                            </>
                          )}
                        </td>
                      ))}

                      <td className="border-l border-slate-100 py-2 px-2.5 text-center font-bold text-slate-900">
                        {toBanglaDigit(studentTotal)}
                      </td>
                      <td
                        className={`py-2 px-2 text-center font-bold ${
                          hasFail ? 'text-rose-700' : 'text-emerald-800'
                        }`}
                        title={displayTitle}
                      >
                        {displayGrade}
                      </td>
                      {!isConsolidatedMode && (
                        <td className="no-print py-2 px-1.5 text-center">
                          <button
                            type="button"
                            onClick={() => onDeleteRow(record.id)}
                            title={`${record.studentName} তালিকা থেকে মুছুন`}
                            aria-label={`${record.studentName} মুছুন`}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 transition-colors"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          /* Mode 2: Subject-by-Subject (Simple Continuous + Summative) */
          <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
            <table className="w-full border-collapse text-sm tabular-nums min-w-[540px]">
              <thead>
                <tr className="border-y border-slate-200 bg-slate-50 text-slate-700">
                  <th className="border-b border-slate-200 py-2.5 px-3 text-center font-semibold w-16">
                    রোল
                  </th>
                  <th className="border-b border-slate-200 py-2.5 px-3 text-left font-semibold">
                    শিক্ষার্থীর নাম
                  </th>
                  <th className="border-b border-slate-200 py-2.5 px-3 text-center font-semibold w-32 whitespace-nowrap">
                    ধারাবাহিক ({toBanglaDigit(activeSchema.caMax)})
                  </th>
                  {activeSchema.saMax > 0 && (
                    <th className="border-b border-slate-200 py-2.5 px-3 text-center font-semibold w-32 whitespace-nowrap">
                      সামষ্টিক ({toBanglaDigit(activeSchema.saMax)})
                    </th>
                  )}
                  <th className="border-b border-slate-200 py-2.5 px-3 text-center font-semibold w-28 whitespace-nowrap">
                    মোট ({toBanglaDigit(activeSchema.fullMarks)})
                  </th>
                  <th className="border-b border-slate-200 py-2.5 px-3 text-center font-semibold w-20">
                    গ্রেড
                  </th>
                  {!isConsolidatedMode && (
                    <th className="no-print border-b border-slate-200 py-2.5 px-3 text-right font-semibold w-24">
                      অপশন
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredRows.map(({ record, detail }, rowIdx) => {
                  const ca = detail.continuousMarks;
                  const sa = detail.summativeMarks;
                  const total = ca + sa;
                  const passMark = getSubjectPassMarks(
                    activeSchema.fullMarks,
                    record.isSpecialNeeds
                  );
                  const isFail = total < passMark;
                  const pct =
                    activeSchema.fullMarks > 0
                      ? (total / activeSchema.fullMarks) * 100
                      : 0;
                  const grade = calculateNctbPrimaryGrade(pct, Boolean(record.isSpecialNeeds));
                  const displayGrade = isFail ? 'F' : grade.grade;

                  return (
                    <tr
                      key={record.id}
                      className="hover:bg-emerald-50/35 transition-colors"
                    >
                      <td className="py-2 px-3 text-center font-semibold text-slate-700">
                        {toBanglaDigit(record.roll)}
                      </td>
                      <td className="py-2 px-3 text-left">
                        <span className="font-semibold text-slate-900">
                          {record.studentName}
                        </span>
                        {record.isSpecialNeeds && (
                          <span className="ml-2 text-[11px] text-slate-500">
                            (বিশেষ চাহিদা)
                          </span>
                        )}
                      </td>
                      <td className="py-1.5 px-3 text-center">
                        {isConsolidatedMode ? (
                          <span className="font-semibold">{toBanglaDigit(ca)}</span>
                        ) : (
                          <>
                            <MarkInput
                              value={ca}
                              max={activeSchema.caMax}
                              isFailing={false}
                              ariaLabel={`${record.studentName} ${activeSchema.name} ধারাবাহিক`}
                              rowIndex={rowIdx}
                              colIndex={0}
                              onCommit={(next) =>
                                onUpdateCaTotal(record.id, activeSchema, next)
                              }
                            />
                            <span className="hidden print:inline font-semibold">
                              {toBanglaDigit(ca)}
                            </span>
                          </>
                        )}
                      </td>
                      {activeSchema.saMax > 0 && (
                        <td className="py-1.5 px-3 text-center">
                          {isConsolidatedMode ? (
                            <span className="font-semibold">{toBanglaDigit(sa)}</span>
                          ) : (
                            <>
                              <MarkInput
                                value={sa}
                                max={activeSchema.saMax}
                                isFailing={false}
                                ariaLabel={`${record.studentName} ${activeSchema.name} সামষ্টিক`}
                                rowIndex={rowIdx}
                                colIndex={1}
                                onCommit={(next) =>
                                  onUpdateSaTotal(record.id, activeSchema, next)
                                }
                              />
                              <span className="hidden print:inline font-semibold">
                                {toBanglaDigit(sa)}
                              </span>
                            </>
                          )}
                        </td>
                      )}
                      <td
                        className={`py-2 px-3 text-center font-bold ${
                          isFail ? 'text-rose-700' : 'text-slate-900'
                        }`}
                      >
                        {toBanglaDigit(total)}
                      </td>
                      <td
                        className={`py-2 px-3 text-center font-bold ${
                          isFail ? 'text-rose-700' : 'text-emerald-800'
                        }`}
                      >
                        {displayGrade}
                      </td>
                      {!isConsolidatedMode && (
                        <td className="no-print py-2 px-3 text-right">
                          <button
                            type="button"
                            onClick={() => onOpenDetailedModal(record, activeSchema.name)}
                            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-emerald-800 hover:bg-emerald-50 whitespace-nowrap"
                          >
                            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>বিস্তারিত</span>
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Print-only signatures */}
        <div className="hidden print:flex mt-10 pt-4 items-end justify-between text-xs text-slate-700">
          <div className="text-center">
            <p className="text-slate-500 mb-6">তারিখ: {getFormattedBanglaDate()}</p>
            <p className="border-t border-slate-600 pt-1 px-4">শ্রেণি শিক্ষকের স্বাক্ষর</p>
          </div>
          <div className="text-center">
            <p className="border-t border-slate-600 pt-1 px-5 font-semibold">
              প্রধান শিক্ষকের স্বাক্ষর ও সিল
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
