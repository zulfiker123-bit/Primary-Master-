import React from 'react';
import { ExternalLink } from 'lucide-react';
import { OfficialA4Letterhead } from './OfficialEmblems';
import { FLN_MONTHS } from '../data/flnFramework';
import { FlnSchoolSummary } from '../utils/flnStudentSync';
import { RouteKey } from '../types';
import { getFormattedBanglaDate, toBanglaDigit } from '../utils/bangla';

export interface FlnOfficialReportConfig {
  monthIndex: number;
  scope: 'all' | 'fln_3_5';
  recipient: string;
  memoNo: string;
  remedialNote: string;
}

export const DEFAULT_FLN_REPORT_CONFIG: FlnOfficialReportConfig = {
  monthIndex: new Date().getMonth(),
  scope: 'all',
  recipient: 'উপজেলা শিক্ষা অফিসার',
  memoNo: 'সপ্রাবি/FLN/২০২৬/০৪',
  remedialNote:
    'নিরাময়মূলক তালিকার শিক্ষার্থীদের জন্য প্রতিদিন শ্রেণি শেষে অতিরিক্ত ১৫ মিনিট ধ্বনি, বর্ণ শনাক্তকরণ, সাবলীল পঠন ও মৌলিক সংখ্যা ধারণার অনুশীলন পরিচালনা করা হচ্ছে।',
};

interface FlnFormControlsProps {
  config: FlnOfficialReportConfig;
  onChange: React.Dispatch<React.SetStateAction<FlnOfficialReportConfig>>;
  summary: FlnSchoolSummary;
  onNavigate: (route: RouteKey) => void;
}

export const FlnReportFormControls: React.FC<FlnFormControlsProps> = ({
  config,
  onChange,
  summary,
  onNavigate,
}) => {
  return (
    <div className="space-y-3 border-t border-slate-100 pt-3">
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 space-y-1.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold text-emerald-950">
            লাইভ মাসিক FLN সারসংক্ষেপ ({FLN_MONTHS[config.monthIndex]?.name})
          </span>
          <button
            type="button"
            onClick={() => onNavigate('monthly_fln')}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 hover:underline"
          >
            <span>নম্বর আপডেট করুন</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </button>
        </div>
        <p className="text-[11px] text-slate-700 tabular-nums">
          মোট শিক্ষার্থী: {toBanglaDigit(summary.totals.totalStudents)} জন · মূল্যায়িত:{' '}
          {toBanglaDigit(summary.totals.assessedCount)} জন · সার্বিক FLN:{' '}
          {toBanglaDigit(summary.totals.overallFlnPct)}%
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">প্রতিবেদনের মাস</label>
          <select
            value={config.monthIndex}
            onChange={(e) => onChange((p) => ({ ...p, monthIndex: Number(e.target.value) }))}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-800"
          >
            {FLN_MONTHS.map((m, idx) => (
              <option key={m.name} value={idx}>
                {m.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">শ্রেণি পরিসর</label>
          <select
            value={config.scope}
            onChange={(e) =>
              onChange((p) => ({ ...p, scope: e.target.value as FlnOfficialReportConfig['scope'] }))
            }
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 text-xs text-slate-800"
          >
            <option value="all">সকল শ্রেণি (প্রাক–৫ম)</option>
            <option value="fln_3_5">বিশেষ FLN (৩য়–৫ম শ্রেণি)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">প্রাপক / কর্তৃপক্ষ</label>
          <input
            type="text"
            value={config.recipient}
            onChange={(e) => onChange((p) => ({ ...p, recipient: e.target.value }))}
            className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">স্মারক নং</label>
          <input
            type="text"
            value={config.memoNo}
            onChange={(e) => onChange((p) => ({ ...p, memoNo: e.target.value }))}
            className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-600 mb-1">
          নিরাময়মূলক পদক্ষেপ ও মন্তব্য
        </label>
        <textarea
          rows={3}
          value={config.remedialNote}
          onChange={(e) => onChange((p) => ({ ...p, remedialNote: e.target.value }))}
          className="w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs"
        />
      </div>
    </div>
  );
};

interface FlnReportPreviewProps {
  config: FlnOfficialReportConfig;
  summary: FlnSchoolSummary;
  school: string;
  upazila: string;
  district: string;
  teacherName: string;
  designation: string;
}

export const FlnOfficialReportPreview: React.FC<FlnReportPreviewProps> = ({
  config,
  summary,
  school,
  upazila,
  district,
  teacherName,
  designation,
}) => {
  const monthName = FLN_MONTHS[config.monthIndex]?.name || 'নভেম্বর';
  const rowsToShow =
    config.scope === 'fln_3_5'
      ? summary.classes.filter((c) =>
          ['তৃতীয় শ্রেণি', 'চতুর্থ শ্রেণি', 'পঞ্চম শ্রেণি'].includes(c.classLevel)
        )
      : summary.classes;

  const scopeTotals = rowsToShow.reduce(
    (acc, c) => ({
      totalStudents: acc.totalStudents + c.totalStudents,
      assessedCount: acc.assessedCount + c.assessedCount,
      masteredCount: acc.masteredCount + c.masteredCount,
      developingCount: acc.developingCount + c.developingCount,
      remedialCount: acc.remedialCount + c.remedialCount,
      weightedOverall: acc.weightedOverall + c.overallFlnPct * c.assessedCount,
      weightedBangla: acc.weightedBangla + c.banglaAvgPct * c.assessedCount,
      weightedEnglish: acc.weightedEnglish + c.englishAvgPct * c.assessedCount,
      weightedMath: acc.weightedMath + c.mathIndicatorAvgPct * c.assessedCount,
    }),
    {
      totalStudents: 0,
      assessedCount: 0,
      masteredCount: 0,
      developingCount: 0,
      remedialCount: 0,
      weightedOverall: 0,
      weightedBangla: 0,
      weightedEnglish: 0,
      weightedMath: 0,
    }
  );

  const avgOverallPct =
    scopeTotals.assessedCount > 0
      ? Math.round(scopeTotals.weightedOverall / scopeTotals.assessedCount)
      : 0;
  const avgBanglaPct =
    scopeTotals.assessedCount > 0
      ? Math.round(scopeTotals.weightedBangla / scopeTotals.assessedCount)
      : 0;
  const avgEnglishPct =
    scopeTotals.assessedCount > 0
      ? Math.round(scopeTotals.weightedEnglish / scopeTotals.assessedCount)
      : 0;
  const avgMathPct =
    scopeTotals.assessedCount > 0
      ? Math.round(scopeTotals.weightedMath / scopeTotals.assessedCount)
      : 0;

  return (
    <div className="space-y-3 text-slate-900 leading-snug">
      <OfficialA4Letterhead
        schoolName={school}
        addressLine={`উপজেলা: ${upazila}, জেলা: ${district}`}
        documentTitle={`মাসিক FLN (Foundational Literacy & Numeracy) অগ্রগতি প্রতিবেদন`}
        subtitle={`${monthName} ২০২৬ · ${config.scope === 'fln_3_5' ? '৩য়–৫ম শ্রেণি' : 'প্রাক-প্রাথমিক থেকে ৫ম শ্রেণি'}`}
        compact
        className="mb-3"
      />

      <div className="flex flex-wrap justify-between gap-2 text-xs text-slate-700 border-b border-slate-200 pb-2">
        <span>স্মারক নং: {config.memoNo}</span>
        <span>তারিখ: {getFormattedBanglaDate()}</span>
      </div>

      <div className="text-xs space-y-1">
        <p>
          <strong>বরাবর:</strong> {config.recipient}, {upazila}, {district}।
        </p>
        <p>
          <strong>বিষয়:</strong> {monthName} ২০২৬ মাসের শ্রেণিভিত্তিক মৌলিক সাক্ষরতা ও গাণিতিক দক্ষতা (FLN) মূল্যায়ন প্রতিবেদন দাখিল প্রসঙ্গে।
        </p>
      </div>

      {/* Executive Summary Metrics Grid */}
      <table className="w-full border-collapse border border-slate-800 text-xs text-center">
        <tbody>
          <tr className="bg-slate-100 font-bold">
            <td className="border border-slate-800 py-1.5 px-2">মোট শিক্ষার্থী</td>
            <td className="border border-slate-800 py-1.5 px-2">মূল্যায়িত শিক্ষার্থী</td>
            <td className="border border-slate-800 py-1.5 px-2">বাংলা দক্ষতা</td>
            <td className="border border-slate-800 py-1.5 px-2">English দক্ষতা</td>
            <td className="border border-slate-800 py-1.5 px-2">গণিত দক্ষতা</td>
            <td className="border border-slate-800 py-1.5 px-2">সার্বিক FLN অর্জন</td>
          </tr>
          <tr className="font-bold tabular-nums">
            <td className="border border-slate-800 py-1.5 px-2">
              {toBanglaDigit(scopeTotals.totalStudents)} জন
            </td>
            <td className="border border-slate-800 py-1.5 px-2">
              {toBanglaDigit(scopeTotals.assessedCount)} জন
            </td>
            <td className="border border-slate-800 py-1.5 px-2">{toBanglaDigit(avgBanglaPct)}%</td>
            <td className="border border-slate-800 py-1.5 px-2">{toBanglaDigit(avgEnglishPct)}%</td>
            <td className="border border-slate-800 py-1.5 px-2">{toBanglaDigit(avgMathPct)}%</td>
            <td className="border border-slate-800 py-1.5 px-2 text-emerald-900">
              {toBanglaDigit(avgOverallPct)}%
            </td>
          </tr>
        </tbody>
      </table>

      {/* Class-wise FLN Table */}
      <div className="space-y-1">
        <p className="font-bold text-xs">শ্রেণিভিত্তিক বিস্তারিত FLN মূল্যায়ন সারণি ({monthName}):</p>
        <table className="w-full border-collapse border border-slate-800 text-[11px] sm:text-xs text-center">
          <thead>
            <tr className="bg-slate-100 font-bold">
              <th className="border border-slate-800 py-1.5 px-2 text-left">শ্রেণি</th>
              <th className="border border-slate-800 py-1.5 px-1">মোট</th>
              <th className="border border-slate-800 py-1.5 px-1">মূল্যায়িত</th>
              <th className="border border-slate-800 py-1.5 px-1">অর্জন (সবুজ)</th>
              <th className="border border-slate-800 py-1.5 px-1">চলমান (হলুদ)</th>
              <th className="border border-slate-800 py-1.5 px-1">নিরাময় (লাল)</th>
              <th className="border border-slate-800 py-1.5 px-1">গড় WPM</th>
              <th className="border border-slate-800 py-1.5 px-1">গণিত গড়</th>
              <th className="border border-slate-800 py-1.5 px-1">FLN %</th>
            </tr>
          </thead>
          <tbody>
            {rowsToShow.map((c) => (
              <tr key={c.classLevel}>
                <td className="border border-slate-800 py-1 px-2 text-left font-semibold">
                  {c.classLevel}
                </td>
                <td className="border border-slate-800 py-1 px-1 tabular-nums">
                  {toBanglaDigit(c.totalStudents)}
                </td>
                <td className="border border-slate-800 py-1 px-1 tabular-nums">
                  {toBanglaDigit(c.assessedCount)}
                </td>
                <td className="border border-slate-800 py-1 px-1 tabular-nums">
                  {toBanglaDigit(c.masteredCount)}
                </td>
                <td className="border border-slate-800 py-1 px-1 tabular-nums">
                  {toBanglaDigit(c.developingCount)}
                </td>
                <td className="border border-slate-800 py-1 px-1 tabular-nums">
                  {toBanglaDigit(c.remedialCount)}
                </td>
                <td className="border border-slate-800 py-1 px-1 tabular-nums">
                  {toBanglaDigit(c.avgWpm)}
                </td>
                <td className="border border-slate-800 py-1 px-1 tabular-nums">
                  {toBanglaDigit(c.avgMathScore)}
                </td>
                <td className="border border-slate-800 py-1 px-1 font-bold tabular-nums">
                  {toBanglaDigit(c.overallFlnPct)}%
                </td>
              </tr>
            ))}
            <tr className="bg-slate-50 font-bold">
              <td className="border border-slate-800 py-1.5 px-2 text-left">সর্বমোট / গড়</td>
              <td className="border border-slate-800 py-1.5 px-1 tabular-nums">
                {toBanglaDigit(scopeTotals.totalStudents)}
              </td>
              <td className="border border-slate-800 py-1.5 px-1 tabular-nums">
                {toBanglaDigit(scopeTotals.assessedCount)}
              </td>
              <td className="border border-slate-800 py-1.5 px-1 tabular-nums">
                {toBanglaDigit(scopeTotals.masteredCount)}
              </td>
              <td className="border border-slate-800 py-1.5 px-1 tabular-nums">
                {toBanglaDigit(scopeTotals.developingCount)}
              </td>
              <td className="border border-slate-800 py-1.5 px-1 tabular-nums">
                {toBanglaDigit(scopeTotals.remedialCount)}
              </td>
              <td className="border border-slate-800 py-1.5 px-1 tabular-nums">—</td>
              <td className="border border-slate-800 py-1.5 px-1 tabular-nums">—</td>
              <td className="border border-slate-800 py-1.5 px-1 tabular-nums">
                {toBanglaDigit(avgOverallPct)}%
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Remedial Actions */}
      <div className="text-xs leading-relaxed pt-1">
        <strong>নিরাময়মূলক পদক্ষেপ ও বিশেষ পর্যবেক্ষণ:</strong> {config.remedialNote}
      </div>

      {/* Signatures */}
      <div className="pt-10 flex justify-between items-end text-xs font-semibold">
        <span className="border-t border-slate-800 pt-1 px-4">
          প্রতিবেদন প্রস্তুতকারীর স্বাক্ষর ({teacherName}, {designation})
        </span>
        <span className="border-t border-slate-800 pt-1 px-4">
          প্রধান শিক্ষকের স্বাক্ষর ও সিল
        </span>
      </div>
    </div>
  );
};
