import React from 'react';
import { Plus, Trash2, Users } from 'lucide-react';
import { OfficialA4Letterhead } from './OfficialEmblems';
import { toBanglaDigit } from '../utils/bangla';

export interface AgeSurveyRow {
  id: string;
  ageLabel: string;
  boys: number;
  girls: number;
  enrolledGps: number;
  enrolledOther: number;
  specialNeeds: number;
  outOfSchool: number;
}

export interface OutOfSchoolSurveyChild {
  id: string;
  childName: string;
  ageOrDob: string;
  parentsName: string;
  address: string;
  remark: string;
}

export interface ChildSurveyState {
  surveyYear: string;
  catchmentArea: string;
  wardOrUnion: string;
  surveyDate: string;
  memoNo: string;
  blankMode: boolean;
  remarks: string;
  ageRows: AgeSurveyRow[];
  outOfSchoolList: OutOfSchoolSurveyChild[];
}

export const DEFAULT_CHILD_SURVEY_STATE: ChildSurveyState = {
  surveyYear: '২০২৬',
  catchmentArea: 'কোলা ও মাড়িয়ালা ক্যাচমেন্ট এলাকা',
  wardOrUnion: 'কোলা ইউনিয়ন, আশাশুনি',
  surveyDate: '১৫ নভেম্বর ২০২৬',
  memoNo: 'সপ্রাবি/জরিপ/২০২৬/০১',
  blankMode: false,
  remarks:
    'ক্যাচমেন্ট এলাকার ৬–১০+ বছর বয়সী সকল শিশুকে বিদ্যালয়ে শতভাগ ভর্তি নিশ্চিত করতে হোম ভিজিট ও মা-সমাবেশ কার্যক্রম চলমান রয়েছে।',
  ageRows: [
    {
      id: 'age-4',
      ageLabel: '৪+ বছর (প্রাক-প্রাথমিক)',
      boys: 14,
      girls: 15,
      enrolledGps: 24,
      enrolledOther: 4,
      specialNeeds: 1,
      outOfSchool: 1,
    },
    {
      id: 'age-5',
      ageLabel: '৫+ বছর (প্রাক-প্রাথমিক / ১ম)',
      boys: 16,
      girls: 18,
      enrolledGps: 29,
      enrolledOther: 5,
      specialNeeds: 0,
      outOfSchool: 0,
    },
    {
      id: 'age-6',
      ageLabel: '৬+ বছর (১ম শ্রেণি)',
      boys: 18,
      girls: 17,
      enrolledGps: 31,
      enrolledOther: 4,
      specialNeeds: 1,
      outOfSchool: 0,
    },
    {
      id: 'age-7',
      ageLabel: '৭+ বছর (২য় শ্রেণি)',
      boys: 17,
      girls: 19,
      enrolledGps: 32,
      enrolledOther: 4,
      specialNeeds: 0,
      outOfSchool: 0,
    },
    {
      id: 'age-8',
      ageLabel: '৮+ বছর (৩য় শ্রেণি)',
      boys: 15,
      girls: 16,
      enrolledGps: 28,
      enrolledOther: 3,
      specialNeeds: 1,
      outOfSchool: 0,
    },
    {
      id: 'age-9',
      ageLabel: '৯+ বছর (৪র্থ শ্রেণি)',
      boys: 16,
      girls: 14,
      enrolledGps: 26,
      enrolledOther: 3,
      specialNeeds: 0,
      outOfSchool: 1,
    },
    {
      id: 'age-10',
      ageLabel: '১০+ বছর (৫ম শ্রেণি)',
      boys: 15,
      girls: 15,
      enrolledGps: 27,
      enrolledOther: 3,
      specialNeeds: 0,
      outOfSchool: 0,
    },
  ],
  outOfSchoolList: [
    {
      id: 'oos-1',
      childName: 'আরিফুল ইসলাম',
      ageOrDob: '৯ বছর ২ মাস',
      parentsName: 'মো: রফিকুল ইসলাম ও আকলিমা বেগম',
      address: 'পূর্ব কোলা পাড়া',
      remark: 'ভর্তির জন্য অভিভাবকের সাথে যোগাযোগ সম্পন্ন',
    },
  ],
};

interface ChildSurveyFormProps {
  state: ChildSurveyState;
  onChange: React.Dispatch<React.SetStateAction<ChildSurveyState>>;
  registeredStudentCount: number;
  onSyncRegisteredCount: () => void;
}

export const ChildSurveyFormControls: React.FC<ChildSurveyFormProps> = ({
  state,
  onChange,
  registeredStudentCount,
  onSyncRegisteredCount,
}) => {
  const updateAgeRow = (id: string, field: keyof AgeSurveyRow, value: string | number) => {
    onChange((prev) => ({
      ...prev,
      ageRows: prev.ageRows.map((row) =>
        row.id === id
          ? {
              ...row,
              [field]: typeof value === 'number' ? Math.max(0, value) : value,
            }
          : row
      ),
    }));
  };

  const updateOosRow = (id: string, field: keyof OutOfSchoolSurveyChild, value: string) => {
    onChange((prev) => ({
      ...prev,
      outOfSchoolList: prev.outOfSchoolList.map((row) =>
        row.id === id ? { ...row, [field]: value } : row
      ),
    }));
  };

  return (
    <div className="space-y-3 border-t border-slate-100 pt-3">
      <div className="flex items-center justify-between gap-2 rounded-xl bg-emerald-50/70 border border-emerald-200 px-3 py-2">
        <span className="text-xs font-semibold text-emerald-950">রিপোর্ট প্রিন্টের ধরন:</span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => onChange((p) => ({ ...p, blankMode: false }))}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
              !state.blankMode
                ? 'bg-[#0F2922] text-white'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            পূরণকৃত
          </button>
          <button
            type="button"
            onClick={() => onChange((p) => ({ ...p, blankMode: true }))}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
              state.blankMode
                ? 'bg-[#0F2922] text-white'
                : 'bg-white text-slate-700 border border-slate-200'
            }`}
          >
            খালি ছক
          </button>
        </div>
      </div>

      {registeredStudentCount > 0 && !state.blankMode && (
        <button
          type="button"
          onClick={onSyncRegisteredCount}
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50/60 px-3 py-2 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 transition-colors"
        >
          <Users className="h-3.5 w-3.5" aria-hidden="true" />
          <span>
            নিবন্ধিত শিক্ষার্থী ({toBanglaDigit(registeredStudentCount)} জন) থেকে ভর্তিকৃত সংখ্যা সমন্বয় করুন
          </span>
        </button>
      )}

      {!state.blankMode && (
        <>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">জরিপ শিক্ষাবর্ষ</label>
              <input
                type="text"
                value={state.surveyYear}
                onChange={(e) => onChange((p) => ({ ...p, surveyYear: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">স্মারক / সূত্র নং</label>
              <input
                type="text"
                value={state.memoNo}
                onChange={(e) => onChange((p) => ({ ...p, memoNo: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">ক্যাচমেন্ট এলাকা</label>
              <input
                type="text"
                value={state.catchmentArea}
                onChange={(e) => onChange((p) => ({ ...p, catchmentArea: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">জরিপের তারিখ</label>
              <input
                type="text"
                value={state.surveyDate}
                onChange={(e) => onChange((p) => ({ ...p, surveyDate: e.target.value }))}
                className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
              />
            </div>
          </div>

          {/* Age-wise survey counts editor */}
          <div className="space-y-1.5 pt-1">
            <label className="block text-xs font-semibold text-slate-700">
              বয়স ভিত্তিক জরিপ সংখ্যা (ছেলে · মেয়ে · সরকারি · অন্যান্য · বহির্ভূত):
            </label>
            <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
              {state.ageRows.map((row) => (
                <div
                  key={row.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-2 space-y-1.5"
                >
                  <div className="text-[11px] font-bold text-slate-800">{row.ageLabel}</div>
                  <div className="grid grid-cols-5 gap-1.5">
                    <div>
                      <span className="block text-[10px] text-slate-500">ছেলে</span>
                      <input
                        type="number"
                        min={0}
                        value={row.boys}
                        onChange={(e) => updateAgeRow(row.id, 'boys', Number(e.target.value))}
                        className="w-full rounded-lg border border-slate-200 bg-white px-1.5 py-1 text-xs tabular-nums"
                      />
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-500">মেয়ে</span>
                      <input
                        type="number"
                        min={0}
                        value={row.girls}
                        onChange={(e) => updateAgeRow(row.id, 'girls', Number(e.target.value))}
                        className="w-full rounded-lg border border-slate-200 bg-white px-1.5 py-1 text-xs tabular-nums"
                      />
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-500">স.প্রা.বি</span>
                      <input
                        type="number"
                        min={0}
                        value={row.enrolledGps}
                        onChange={(e) =>
                          updateAgeRow(row.id, 'enrolledGps', Number(e.target.value))
                        }
                        className="w-full rounded-lg border border-slate-200 bg-white px-1.5 py-1 text-xs tabular-nums"
                      />
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-500">অন্যান্য</span>
                      <input
                        type="number"
                        min={0}
                        value={row.enrolledOther}
                        onChange={(e) =>
                          updateAgeRow(row.id, 'enrolledOther', Number(e.target.value))
                        }
                        className="w-full rounded-lg border border-slate-200 bg-white px-1.5 py-1 text-xs tabular-nums"
                      />
                    </div>
                    <div>
                      <span className="block text-[10px] text-slate-500">বহির্ভূত</span>
                      <input
                        type="number"
                        min={0}
                        value={row.outOfSchool}
                        onChange={(e) =>
                          updateAgeRow(row.id, 'outOfSchool', Number(e.target.value))
                        }
                        className="w-full rounded-lg border border-slate-200 bg-white px-1.5 py-1 text-xs tabular-nums"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Out-of-school children entries */}
          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold text-slate-700">
                বিদ্যালয় বহির্ভূত / ভর্তিযোগ্য শিশুর তালিকা:
              </label>
              {state.outOfSchoolList.length < 5 && (
                <button
                  type="button"
                  onClick={() =>
                    onChange((p) => ({
                      ...p,
                      outOfSchoolList: [
                        ...p.outOfSchoolList,
                        {
                          id: `oos-${Date.now()}`,
                          childName: '',
                          ageOrDob: '',
                          parentsName: '',
                          address: '',
                          remark: '',
                        },
                      ],
                    }))
                  }
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 hover:underline"
                >
                  <Plus className="h-3 w-3" /> আরও শিশু যোগ
                </button>
              )}
            </div>
            {state.outOfSchoolList.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-2 space-y-1.5"
              >
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    placeholder="শিশুর নাম"
                    value={item.childName}
                    onChange={(e) => updateOosRow(item.id, 'childName', e.target.value)}
                    className="flex-1 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="বয়স"
                    value={item.ageOrDob}
                    onChange={(e) => updateOosRow(item.id, 'ageOrDob', e.target.value)}
                    className="w-24 rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs"
                  />
                  {state.outOfSchoolList.length > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        onChange((p) => ({
                          ...p,
                          outOfSchoolList: p.outOfSchoolList.filter((x) => x.id !== item.id),
                        }))
                      }
                      aria-label="সারি মুছুন"
                      className="text-slate-400 hover:text-rose-600 p-1"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  <input
                    type="text"
                    placeholder="পিতা ও মাতার নাম"
                    value={item.parentsName}
                    onChange={(e) => updateOosRow(item.id, 'parentsName', e.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs"
                  />
                  <input
                    type="text"
                    placeholder="ঠিকানা ও মন্তব্য"
                    value={item.address}
                    onChange={(e) => updateOosRow(item.id, 'address', e.target.value)}
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs"
                  />
                </div>
              </div>
            ))}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              জরিপকারীর মন্তব্য ও করণীয়
            </label>
            <textarea
              rows={2}
              value={state.remarks}
              onChange={(e) => onChange((p) => ({ ...p, remarks: e.target.value }))}
              className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
            />
          </div>
        </>
      )}
    </div>
  );
};

interface ChildSurveyPreviewProps {
  state: ChildSurveyState;
  school: string;
  upazila: string;
  district: string;
  teacherName: string;
  designation: string;
}

export const ChildSurveyReportPreview: React.FC<ChildSurveyPreviewProps> = ({
  state,
  school,
  upazila,
  district,
  teacherName,
  designation,
}) => {
  const totals = state.ageRows.reduce(
    (acc, r) => ({
      boys: acc.boys + r.boys,
      girls: acc.girls + r.girls,
      total: acc.total + r.boys + r.girls,
      enrolledGps: acc.enrolledGps + r.enrolledGps,
      enrolledOther: acc.enrolledOther + r.enrolledOther,
      specialNeeds: acc.specialNeeds + r.specialNeeds,
      outOfSchool: acc.outOfSchool + r.outOfSchool,
    }),
    {
      boys: 0,
      girls: 0,
      total: 0,
      enrolledGps: 0,
      enrolledOther: 0,
      specialNeeds: 0,
      outOfSchool: 0,
    }
  );

  const blankRowsCount = 4;

  return (
    <div className="space-y-3 text-slate-900 leading-snug">
      <OfficialA4Letterhead
        schoolName={school}
        addressLine={`উপজেলা: ${upazila}, জেলা: ${district}`}
        documentTitle={`বার্ষিক শিশু জরিপ প্রতিবেদন — ${state.blankMode ? '..........' : state.surveyYear}`}
        subtitle={`ক্যাচমেন্ট এলাকা: ${state.blankMode ? '..........................' : state.catchmentArea} · জরিপের তারিখ: ${state.blankMode ? '....................' : state.surveyDate}`}
        compact
        className="mb-3"
      />

      <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-700 border-b border-slate-200 pb-2">
        <span>সূত্র: {state.memoNo || 'ডিপিই শিশু জরিপ ছক'}</span>
        <span>
          জরিপকারী: {state.blankMode ? '..................................' : `${teacherName} (${designation})`}
        </span>
      </div>

      {/* 1. Age-wise Catchment Survey Table */}
      <div className="space-y-1">
        <p className="font-bold text-xs sm:text-sm">
          ১. ক্যাচমেন্ট এলাকায় বয়স ভিত্তিক শিশুর জরিপ তথ্য ছক:
        </p>
        <table className="w-full border-collapse border border-slate-800 text-xs text-center">
          <thead>
            <tr className="bg-slate-100 font-bold">
              <th className="border border-slate-800 py-1.5 px-2 text-left">বয়সসীমা ও শ্রেণি</th>
              <th className="border border-slate-800 py-1.5 px-1.5">ছেলে</th>
              <th className="border border-slate-800 py-1.5 px-1.5">মেয়ে</th>
              <th className="border border-slate-800 py-1.5 px-1.5">মোট শিশু</th>
              <th className="border border-slate-800 py-1.5 px-1.5">স. প্রা. বি. ভর্তি</th>
              <th className="border border-slate-800 py-1.5 px-1.5">অন্যান্য প্রতিষ্ঠান</th>
              <th className="border border-slate-800 py-1.5 px-1.5">বিশেষ চাহিদাসম্পন্ন</th>
              <th className="border border-slate-800 py-1.5 px-1.5">বিদ্যালয় বহির্ভূত</th>
            </tr>
          </thead>
          <tbody>
            {state.ageRows.map((row) => {
              const rowTotal = row.boys + row.girls;
              return (
                <tr key={row.id}>
                  <td className="border border-slate-800 py-1 px-2 text-left font-medium">
                    {row.ageLabel}
                  </td>
                  <td className="border border-slate-800 py-1 px-1.5 tabular-nums">
                    {state.blankMode ? '\u00A0' : toBanglaDigit(row.boys)}
                  </td>
                  <td className="border border-slate-800 py-1 px-1.5 tabular-nums">
                    {state.blankMode ? '\u00A0' : toBanglaDigit(row.girls)}
                  </td>
                  <td className="border border-slate-800 py-1 px-1.5 font-bold tabular-nums">
                    {state.blankMode ? '\u00A0' : toBanglaDigit(rowTotal)}
                  </td>
                  <td className="border border-slate-800 py-1 px-1.5 tabular-nums">
                    {state.blankMode ? '\u00A0' : toBanglaDigit(row.enrolledGps)}
                  </td>
                  <td className="border border-slate-800 py-1 px-1.5 tabular-nums">
                    {state.blankMode ? '\u00A0' : toBanglaDigit(row.enrolledOther)}
                  </td>
                  <td className="border border-slate-800 py-1 px-1.5 tabular-nums">
                    {state.blankMode ? '\u00A0' : toBanglaDigit(row.specialNeeds)}
                  </td>
                  <td className="border border-slate-800 py-1 px-1.5 tabular-nums">
                    {state.blankMode ? '\u00A0' : toBanglaDigit(row.outOfSchool)}
                  </td>
                </tr>
              );
            })}
            <tr className="bg-slate-50 font-bold">
              <td className="border border-slate-800 py-1.5 px-2 text-left">সর্বমোট</td>
              <td className="border border-slate-800 py-1.5 px-1.5 tabular-nums">
                {state.blankMode ? '\u00A0' : toBanglaDigit(totals.boys)}
              </td>
              <td className="border border-slate-800 py-1.5 px-1.5 tabular-nums">
                {state.blankMode ? '\u00A0' : toBanglaDigit(totals.girls)}
              </td>
              <td className="border border-slate-800 py-1.5 px-1.5 tabular-nums">
                {state.blankMode ? '\u00A0' : toBanglaDigit(totals.total)}
              </td>
              <td className="border border-slate-800 py-1.5 px-1.5 tabular-nums">
                {state.blankMode ? '\u00A0' : toBanglaDigit(totals.enrolledGps)}
              </td>
              <td className="border border-slate-800 py-1.5 px-1.5 tabular-nums">
                {state.blankMode ? '\u00A0' : toBanglaDigit(totals.enrolledOther)}
              </td>
              <td className="border border-slate-800 py-1.5 px-1.5 tabular-nums">
                {state.blankMode ? '\u00A0' : toBanglaDigit(totals.specialNeeds)}
              </td>
              <td className="border border-slate-800 py-1.5 px-1.5 tabular-nums">
                {state.blankMode ? '\u00A0' : toBanglaDigit(totals.outOfSchool)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* 2. Out-of-School / New Admission Prospective List */}
      <div className="space-y-1 pt-1">
        <p className="font-bold text-xs sm:text-sm">
          ২. বিদ্যালয় বহির্ভূত / নতুন ভর্তিযোগ্য শিশুর বিস্তারিত তালিকা:
        </p>
        <table className="w-full border-collapse border border-slate-800 text-xs">
          <thead>
            <tr className="bg-slate-100 font-bold text-center">
              <th className="border border-slate-800 py-1.5 px-1.5 w-10">ক্রম</th>
              <th className="border border-slate-800 py-1.5 px-2 text-left">শিশুর নাম</th>
              <th className="border border-slate-800 py-1.5 px-2 w-24">বয়স/জন্ম তারিখ</th>
              <th className="border border-slate-800 py-1.5 px-2 text-left">পিতা ও মাতার নাম</th>
              <th className="border border-slate-800 py-1.5 px-2 text-left">ঠিকানা ও গৃহীত পদক্ষেপ</th>
            </tr>
          </thead>
          <tbody>
            {state.blankMode
              ? Array.from({ length: blankRowsCount }).map((_, idx) => (
                  <tr key={idx}>
                    <td className="border border-slate-800 py-2 px-1.5 text-center tabular-nums">
                      {toBanglaDigit(idx + 1)}.
                    </td>
                    <td className="border border-slate-800 py-2 px-2">&nbsp;</td>
                    <td className="border border-slate-800 py-2 px-2">&nbsp;</td>
                    <td className="border border-slate-800 py-2 px-2">&nbsp;</td>
                    <td className="border border-slate-800 py-2 px-2">&nbsp;</td>
                  </tr>
                ))
              : state.outOfSchoolList.length === 0
              ? (
                <tr>
                  <td
                    colSpan={5}
                    className="border border-slate-800 py-2.5 px-2 text-center text-slate-600"
                  >
                    ক্যাচমেন্ট এলাকায় বিদ্যালয় বহির্ভূত কোনো শিশু নেই (শতভাগ ভর্তি নিশ্চিত)।
                  </td>
                </tr>
              )
              : state.outOfSchoolList.map((item, idx) => (
                  <tr key={item.id}>
                    <td className="border border-slate-800 py-1.5 px-1.5 text-center tabular-nums">
                      {toBanglaDigit(idx + 1)}.
                    </td>
                    <td className="border border-slate-800 py-1.5 px-2 font-medium">
                      {item.childName || '\u00A0'}
                    </td>
                    <td className="border border-slate-800 py-1.5 px-2 text-center">
                      {item.ageOrDob || '\u00A0'}
                    </td>
                    <td className="border border-slate-800 py-1.5 px-2">
                      {item.parentsName || '\u00A0'}
                    </td>
                    <td className="border border-slate-800 py-1.5 px-2">
                      {[item.address, item.remark].filter(Boolean).join(' — ') || '\u00A0'}
                    </td>
                  </tr>
                ))}
          </tbody>
        </table>
      </div>

      {/* 3. Remarks & Signatures */}
      <div className="pt-1 text-xs leading-relaxed">
        <strong>৩. সার্বিক পর্যবেক্ষণ ও সুপারিশ:</strong>{' '}
        {state.blankMode
          ? '........................................................................................................................................'
          : state.remarks}
      </div>

      <div className="pt-10 flex justify-between items-end text-xs font-semibold">
        <span className="border-t border-slate-800 pt-1 px-4">
          জরিপকারীর স্বাক্ষর ও তারিখ
        </span>
        <span className="border-t border-slate-800 pt-1 px-4">
          প্রধান শিক্ষকের স্বাক্ষর ও সিল
        </span>
      </div>
    </div>
  );
};
