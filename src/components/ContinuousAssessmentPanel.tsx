import React, { useMemo, useState } from 'react';
import { ClipboardEdit, Grid, Layers, SlidersHorizontal } from 'lucide-react';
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
  sheetRef?: React.RefObject<HTMLDivElement | null>;
}

export const ContinuousAssessmentPanel: React.FC<ContinuousAssessmentPanelProps> = ({
  classLevel,
  term,
  isConsolidatedMode,
  schemas,
  rows,
  selectedSubjectName,
  onSelectSubjectName,
  profile,
  onUpdateSubjectTotal,
  onUpdateSubjectCaSa,
  onOpenDetailedModal,
  sheetRef,
}) => {
  const [entryMode, setEntryMode] = useState<'all_subjects' | 'ca_sa_split'>('all_subjects');

  const activeSchema = useMemo(
    () => schemas.find((s) => s.name === selectedSubjectName) || schemas[0],
    [schemas, selectedSubjectName]
  );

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
      {/* Clean Mode & Subject Selector Card */}
      <div className="no-print rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ClipboardEdit className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              সহজ মার্ক এন্ট্রি ফরম — {classLevel} ({term})
            </h2>
          </div>

          <div className="inline-flex rounded-xl bg-slate-100 p-1 gap-1">
            <button
              type="button"
              onClick={() => setEntryMode('all_subjects')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                entryMode === 'all_subjects'
                  ? 'bg-emerald-900 text-white shadow-2xs'
                  : 'text-slate-700 hover:bg-white/80'
              }`}
            >
              <Grid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>সব বিষয় একসাথে</span>
            </button>
            <button
              type="button"
              onClick={() => setEntryMode('ca_sa_split')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap ${
                entryMode === 'ca_sa_split'
                  ? 'bg-emerald-900 text-white shadow-2xs'
                  : 'text-slate-700 hover:bg-white/80'
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ধারাবাহিক ও সামষ্টিক আলাদা</span>
            </button>
          </div>
        </div>

        {entryMode === 'ca_sa_split' && (
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-100">
            {schemas.map((schema) => {
              const active = activeSchema?.id === schema.id;
              return (
                <button
                  key={schema.id}
                  type="button"
                  onClick={() => onSelectSubjectName(schema.name)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold border transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-emerald-900 text-white border-emerald-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {schema.shortName} ({toBanglaDigit(schema.fullMarks)})
                </button>
              );
            })}
          </div>
        )}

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
            documentTitle={
              entryMode === 'all_subjects'
                ? `নম্বর এন্ট্রি ও প্রাপ্ত নম্বর তালিকা — ${classLevel} (${term})`
                : `বিষয়ভিত্তিক নম্বর এন্ট্রি — ${activeSchema?.name || ''} (${term})`
            }
            subtitle={
              entryMode === 'all_subjects'
                ? `মোট শিক্ষার্থী: ${toBanglaDigit(rows.length)} জন`
                : `পূর্ণমান: ${toBanglaDigit(activeSchema?.fullMarks ?? 0)} · ধারাবাহিক: ${toBanglaDigit(
                    activeSchema?.caMax ?? 0
                  )}${
                    (activeSchema?.saMax ?? 0) > 0
                      ? ` · সামষ্টিক: ${toBanglaDigit(activeSchema?.saMax ?? 0)}`
                      : ' (১০০% ধারাবাহিক)'
                  }`
            }
            compact
          />

          {rows.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              এই শ্রেণিতে এখনো কোনো শিক্ষার্থী যোগ করা হয়নি। উপরের ফরম থেকে শিক্ষার্থী যোগ করুন অথবা তালিকা থেকে আনুন।
            </div>
          ) : entryMode === 'all_subjects' ? (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-slate-300 text-xs sm:text-sm min-w-[820px] tabular-nums">
                <thead>
                  <tr className="bg-slate-100 text-slate-900">
                    <th className="border border-slate-300 p-2 text-center w-14">রোল</th>
                    <th className="border border-slate-300 p-2 text-left min-w-[155px]">
                      শিক্ষার্থীর নাম
                    </th>
                    {schemas.map((schema) => (
                      <th key={schema.id} className="border border-slate-300 p-1.5 text-center min-w-[78px]">
                        <span className="block font-bold leading-tight">{schema.shortName}</span>
                        <span className="block text-[10px] font-normal text-slate-500">
                          ({toBanglaDigit(schema.fullMarks)})
                        </span>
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
                          {row.gpaGrade} ({toBanglaDigit(row.gpa)})
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            activeSchema && (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse border border-slate-300 text-xs sm:text-sm min-w-[660px] tabular-nums">
                  <thead>
                    <tr className="bg-slate-100 text-slate-900">
                      <th className="border border-slate-300 p-2 text-center w-16">রোল</th>
                      <th className="border border-slate-300 p-2 text-left">শিক্ষার্থীর নাম</th>
                      <th className="border border-slate-300 p-2 text-center w-36">
                        ধারাবাহিক ({toBanglaDigit(activeSchema.caMax)})
                      </th>
                      {activeSchema.saMax > 0 && (
                        <th className="border border-slate-300 p-2 text-center w-36">
                          সামষ্টিক ({toBanglaDigit(activeSchema.saMax)})
                        </th>
                      )}
                      <th className="border border-slate-300 p-2 text-center w-24">
                        মোট ({toBanglaDigit(activeSchema.fullMarks)})
                      </th>
                      <th className="border border-slate-300 p-2 text-center w-24">অবস্থা</th>
                      <th className="no-print border border-slate-300 p-2 text-center w-24">বিস্তারিত</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => {
                      const subjCell = row.bySubject.find(
                        (s) => s.schema.id === activeSchema.id
                      );
                      const caVal = subjCell?.detail.continuousMarks ?? 0;
                      const saVal = subjCell?.detail.summativeMarks ?? 0;
                      const totalVal = subjCell?.total ?? 0;
                      const passed = subjCell?.passed ?? true;

                      return (
                        <tr key={row.record.id} className="hover:bg-slate-50/80">
                          <td className="border border-slate-300 p-2 text-center font-bold">
                            {toBanglaDigit(row.record.roll)}
                          </td>
                          <td className="border border-slate-300 p-2 font-semibold text-slate-900">
                            {row.record.studentName}
                          </td>
                          <td className="border border-slate-300 p-1.5 text-center">
                            {isConsolidatedMode ? (
                              <span className="font-bold">{toBanglaDigit(caVal)}</span>
                            ) : (
                              <input
                                type="number"
                                inputMode="numeric"
                                min={0}
                                max={activeSchema.caMax}
                                value={caVal}
                                onFocus={(e) => e.target.select()}
                                onChange={(e) =>
                                  handleNumberInput(e.target.value, activeSchema.caMax, (val) =>
                                    onUpdateSubjectCaSa(
                                      row.record.id,
                                      activeSchema,
                                      val,
                                      saVal
                                    )
                                  )
                                }
                                aria-label={`${row.record.studentName} - ধারাবাহিক`}
                                className="w-20 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-center text-sm font-bold tabular-nums focus:border-emerald-700 focus:outline-none"
                              />
                            )}
                          </td>
                          {activeSchema.saMax > 0 && (
                            <td className="border border-slate-300 p-1.5 text-center">
                              {isConsolidatedMode ? (
                                <span className="font-bold">{toBanglaDigit(saVal)}</span>
                              ) : (
                                <input
                                  type="number"
                                  inputMode="numeric"
                                  min={0}
                                  max={activeSchema.saMax}
                                  value={saVal}
                                  onFocus={(e) => e.target.select()}
                                  onChange={(e) =>
                                    handleNumberInput(e.target.value, activeSchema.saMax, (val) =>
                                      onUpdateSubjectCaSa(
                                        row.record.id,
                                        activeSchema,
                                        caVal,
                                        val
                                      )
                                    )
                                  }
                                  aria-label={`${row.record.studentName} - সামষ্টিক`}
                                  className="w-20 rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-center text-sm font-bold tabular-nums focus:border-emerald-700 focus:outline-none"
                                />
                              )}
                            </td>
                          )}
                          <td className="border border-slate-300 p-2 text-center font-extrabold text-slate-950">
                            {toBanglaDigit(totalVal)}
                          </td>
                          <td className="border border-slate-300 p-1.5 text-center">
                            <span
                              className={`inline-block rounded-md px-2 py-0.5 text-[11px] font-bold ${
                                passed
                                  ? 'bg-emerald-100 text-emerald-900'
                                  : 'bg-rose-100 text-rose-800'
                              }`}
                            >
                              {passed ? 'উত্তীর্ণ' : 'ফেল'}
                            </span>
                          </td>
                          <td className="no-print border border-slate-300 p-1.5 text-center">
                            <button
                              type="button"
                              disabled={isConsolidatedMode}
                              onClick={() => onOpenDetailedModal(row.record, activeSchema.name)}
                              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-emerald-50 hover:border-emerald-200 disabled:opacity-40"
                            >
                              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>বিস্তারিত</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};
