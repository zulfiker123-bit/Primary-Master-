import React from 'react';
import { ClipboardEdit, Pencil, Plus, RotateCcw, X } from 'lucide-react';
import { OfficialA4Letterhead, OfficialWatermark } from './OfficialEmblems';
import { SubjectEvalSchema2026 } from '../data/evaluationSchema2026';
import { EvaluationRecord, SubjectAssessmentDetail, TeacherProfile } from '../types';
import { toBanglaDigit } from '../utils/bangla';

export interface MarkEntrySubjectCell {
  schema: SubjectEvalSchema2026;
  detail: SubjectAssessmentDetail;
  total: number;
  passed: boolean;
}

export interface MarkEntryRowItem {
  record: EvaluationRecord;
  bySubject: MarkEntrySubjectCell[];
  grandTotal: number;
  maxTotal: number;
  percentage: number;
  passedAllSubjects: boolean;
  nctbGrade: string;
  gpaGrade: string;
  gpa: string;
  meritRank: number;
}

interface ContinuousAssessmentPanelProps {
  classLevel: string;
  term: string;
  isConsolidatedMode: boolean;
  schemas: SubjectEvalSchema2026[];
  rows: MarkEntryRowItem[];
  selectedSubjectName: string;
  onSelectSubjectName: (name: string) => void;
  profile: TeacherProfile;
  onUpdateSubjectTotal: (
    recordId: string,
    schema: SubjectEvalSchema2026,
    totalMarks: number
  ) => void;
  onUpdateSubjectCaSa: (
    recordId: string,
    schema: SubjectEvalSchema2026,
    caMarks: number,
    saMarks: number
  ) => void;
  onOpenDetailedModal: (record: EvaluationRecord, subjectName?: string) => void;
  removedSchemas?: SubjectEvalSchema2026[];
  hasSubjectCustomizations?: boolean;
  onRemoveSubjectColumn?: (schema: SubjectEvalSchema2026) => void;
  onEditSubjectColumn?: (schema: SubjectEvalSchema2026) => void;
  onAddCustomSubject?: () => void;
  onRestoreSubjectColumn?: (schemaId: string) => void;
  onResetClassSubjects?: () => void;
  sheetRef?: React.RefObject<HTMLDivElement | null>;
}

export const ContinuousAssessmentPanel: React.FC<ContinuousAssessmentPanelProps> = ({
  classLevel,
  term,
  isConsolidatedMode,
  schemas,
  rows,
  selectedSubjectName: _selectedSubjectName,
  onSelectSubjectName: _onSelectSubjectName,
  profile,
  onUpdateSubjectTotal,
  onUpdateSubjectCaSa: _onUpdateSubjectCaSa,
  onOpenDetailedModal: _onOpenDetailedModal,
  removedSchemas = [],
  hasSubjectCustomizations = false,
  onRemoveSubjectColumn,
  onEditSubjectColumn,
  onAddCustomSubject,
  onRestoreSubjectColumn,
  onResetClassSubjects,
  sheetRef,
}) => {
  const handleNumberInput = (
    rawVal: string,
    maxVal: number,
    commit: (clamped: number) => void
  ) => {
    const parsed = rawVal === '' ? 0 : Number(rawVal);
    if (!Number.isFinite(parsed)) return;
    commit(Math.max(0, Math.min(maxVal, Math.round(parsed))));
  };

  return (
    <div className="space-y-4">
      {/* Clean Header Bar */}
      <div className="no-print rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ClipboardEdit className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              সহজ মার্ক এন্ট্রি ফরম — {classLevel} ({term})
            </h2>
          </div>

          {onAddCustomSubject && (
            <button
              type="button"
              onClick={onAddCustomSubject}
              className="inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-900 hover:bg-emerald-100 transition-colors whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>বিষয় যোগ</span>
            </button>
          )}
        </div>

        {isConsolidatedMode && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-950 font-medium">
            সমন্বিত বার্ষিক ফলাফল ভিউ চালু আছে। নম্বর এন্ট্রি করতে উপরের ফিল্টার থেকে ১ম, ২য় বা ৩য় প্রান্তিক নির্বাচন করুন।
          </div>
        )}
      </div>

      {/* Printable Clean Mark Entry Table */}
      <div
        ref={sheetRef}
        className="relative overflow-hidden print-only-sheet rounded-2xl bg-white border border-slate-200 p-4 sm:p-6 shadow-xs text-slate-900"
      >
        <OfficialWatermark opacityClass="opacity-[0.04]" />

        <div className="relative z-10">
          <OfficialA4Letterhead
            schoolName={profile.school}
            addressLine={`${profile.villagePost ? profile.villagePost + ', ' : ''}${profile.upazila}, ${profile.district}`}
            documentTitle={`নম্বর এন্ট্রি ও প্রাপ্ত নম্বর তালিকা — ${classLevel} (${term})`}
            subtitle={`মোট শিক্ষার্থী: ${toBanglaDigit(rows.length)} জন`}
            compact
          />

          {hasSubjectCustomizations && (
            <div className="no-print mb-3 rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-amber-950">
              <div className="flex flex-wrap items-center gap-1.5">
                {removedSchemas.length > 0 ? (
                  <>
                    <span className="font-semibold">বাদ দেওয়া বিষয়:</span>
                    {removedSchemas.map((rs) => (
                      <button
                        key={rs.id}
                        type="button"
                        onClick={() => onRestoreSubjectColumn?.(rs.id)}
                        className="inline-flex items-center gap-1 rounded-md border border-emerald-300 bg-white px-2 py-0.5 text-[11px] font-semibold text-emerald-900 hover:bg-emerald-50"
                        title={`${rs.shortName} কলাম ফিরিয়ে আনুন`}
                      >
                        <Plus className="h-3 w-3" />
                        <span>{rs.shortName}</span>
                      </button>
                    ))}
                  </>
                ) : (
                  <span className="font-semibold">
                    বিষয়ের তালিকা বা পূর্ণমান কাস্টমাইজ করা হয়েছে।
                  </span>
                )}
              </div>
              {onResetClassSubjects && (
                <button
                  type="button"
                  onClick={onResetClassSubjects}
                  className="inline-flex items-center gap-1 rounded-md border border-amber-300 bg-white px-2 py-1 text-[11px] font-bold text-amber-950 hover:bg-amber-100"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>সব বিষয় রিসেট</span>
                </button>
              )}
            </div>
          )}

          {rows.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              এই শ্রেণিতে এখনো কোনো শিক্ষার্থী যোগ করা হয়নি। উপরের ফরম থেকে শিক্ষার্থী যোগ করুন অথবা তালিকা থেকে আনুন।
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-slate-300 text-xs sm:text-sm min-w-[820px] tabular-nums">
                <thead>
                  <tr className="bg-slate-100 text-slate-900">
                    <th className="border border-slate-300 p-2 text-center w-14">রোল</th>
                    <th className="border border-slate-300 p-2 text-left min-w-[155px]">
                      শিক্ষার্থীর নাম
                    </th>
                    {schemas.map((schema) => (
                      <th
                        key={schema.id}
                        className="relative border border-slate-300 p-1.5 pt-2.5 pr-4 text-center align-top min-w-[86px] group"
                      >
                        {onRemoveSubjectColumn && (
                          <button
                            type="button"
                            onClick={() => onRemoveSubjectColumn(schema)}
                            aria-label={`${schema.shortName} কলাম বাদ দিন`}
                            title={`${schema.shortName} কলাম বাদ দিন`}
                            className="no-print absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-100 text-rose-700 hover:bg-rose-600 hover:text-white transition-colors"
                          >
                            <X className="h-2.5 w-2.5 stroke-[2.75]" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onEditSubjectColumn?.(schema)}
                          disabled={!onEditSubjectColumn}
                          title="বিষয়ের নাম ও পূর্ণমান পরিবর্তন করুন"
                          className="w-full text-center rounded hover:bg-emerald-50/80 transition-colors px-0.5 disabled:cursor-default disabled:hover:bg-transparent"
                        >
                          <span className="inline-flex items-center justify-center gap-0.5 font-bold leading-tight">
                            <span>{schema.shortName}</span>
                            {onEditSubjectColumn && (
                              <Pencil className="no-print h-2.5 w-2.5 text-emerald-700 shrink-0 opacity-75 group-hover:opacity-100" />
                            )}
                          </span>
                          <span className="block text-[10px] font-normal text-slate-500 mt-0.5">
                            ({toBanglaDigit(schema.fullMarks)})
                          </span>
                        </button>
                      </th>
                    ))}
                    <th className="border border-slate-300 p-2 text-center w-20">মোট</th>
                    <th className="border border-slate-300 p-2 text-center w-24">গ্রেড ও ফল</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.record.id} className="hover:bg-slate-50/80">
                      <td className="border border-slate-300 p-2 text-center font-bold">
                        {toBanglaDigit(row.record.roll)}
                      </td>
                      <td className="border border-slate-300 p-2 font-semibold text-slate-900">
                        {row.record.studentName}
                      </td>
                      {row.bySubject.map(({ schema, total, passed }) => (
                        <td
                          key={schema.id}
                          className={`border border-slate-300 p-1.5 text-center ${
                            !passed ? 'bg-rose-50/70' : ''
                          }`}
                        >
                          {isConsolidatedMode ? (
                            <span className={`font-bold ${passed ? 'text-slate-900' : 'text-rose-700'}`}>
                              {toBanglaDigit(total)}
                            </span>
                          ) : (
                            <input
                              type="number"
                              inputMode="numeric"
                              min={0}
                              max={schema.fullMarks}
                              value={total}
                              onFocus={(e) => e.target.select()}
                              onChange={(e) =>
                                handleNumberInput(e.target.value, schema.fullMarks, (val) =>
                                  onUpdateSubjectTotal(row.record.id, schema, val)
                                )
                              }
                              aria-label={`${row.record.studentName} - ${schema.shortName}`}
                              className={`w-16 rounded-lg border px-1.5 py-1.5 text-center text-sm font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-emerald-600/30 ${
                                passed
                                  ? 'border-slate-300 bg-white text-slate-950 focus:border-emerald-700'
                                  : 'border-rose-300 bg-rose-50 text-rose-800 focus:border-rose-600'
                              }`}
                            />
                          )}
                        </td>
                      ))}
                      <td className="border border-slate-300 p-2 text-center font-extrabold text-slate-950">
                        {toBanglaDigit(row.grandTotal)}
                      </td>
                      <td className="border border-slate-300 p-1.5 text-center">
                        <span
                          className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-bold ${
                            row.passedAllSubjects
                              ? 'bg-emerald-100 text-emerald-900'
                              : 'bg-rose-100 text-rose-800'
                          }`}
                        >
                          {row.nctbGrade}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
