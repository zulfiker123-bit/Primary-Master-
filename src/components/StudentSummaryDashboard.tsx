import React, { useMemo } from 'react';
import { Users } from 'lucide-react';
import { Student } from '../types';
import { toBanglaDigit } from '../utils/bangla';

interface StudentSummaryDashboardProps {
  allStudents: Student[];
  filteredStudents: Student[];
  selectedClass: string;
  selectedSection: string;
}

export const StudentSummaryDashboard: React.FC<StudentSummaryDashboardProps> = ({
  allStudents,
  filteredStudents,
  selectedClass,
  selectedSection,
}) => {
  const stats = useMemo(() => {
    const totalAll = allStudents.length;
    const totalBoysAll = allStudents.filter((s) => s.gender === 'ছাত্র').length;
    const totalGirlsAll = allStudents.filter((s) => s.gender === 'ছাত্রী').length;

    const totalFiltered = filteredStudents.length;
    const boysFiltered = filteredStudents.filter((s) => s.gender === 'ছাত্র').length;
    const girlsFiltered = filteredStudents.filter((s) => s.gender === 'ছাত্রী').length;
    const withPhotoCount = filteredStudents.filter((s) => Boolean(s.photoDataUrl)).length;

    return {
      totalAll,
      totalBoysAll,
      totalGirlsAll,
      totalFiltered,
      boysFiltered,
      girlsFiltered,
      withPhotoCount,
    };
  }, [allStudents, filteredStudents]);

  const boysPct =
    stats.totalFiltered > 0 ? Math.round((stats.boysFiltered / stats.totalFiltered) * 100) : 0;
  const girlsPct = stats.totalFiltered > 0 ? 100 - boysPct : 0;

  return (
    <div className="no-print mb-5 grid grid-cols-1 md:grid-cols-3 gap-3">
      {/* Card 1: Total School Students */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-2xs flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-slate-500">বিদ্যালয়ের মোট শিক্ষার্থী</p>
          <p className="text-2xl font-extrabold text-slate-900 mt-1 tabular-nums">
            {toBanglaDigit(stats.totalAll)} জন
          </p>
          <p className="text-[11px] text-slate-600 mt-1 tabular-nums">
            ছাত্র: {toBanglaDigit(stats.totalBoysAll)} · ছাত্রী: {toBanglaDigit(stats.totalGirlsAll)}
          </p>
        </div>
        <div className="h-11 w-11 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center shrink-0">
          <Users className="h-5 w-5 text-emerald-700" aria-hidden="true" />
        </div>
      </div>

      {/* Card 2: Active Class/Filter Students */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-2xs">
        <p className="text-xs font-semibold text-slate-500">
          নির্বাচিত তালিকা ({selectedClass}
          {selectedSection !== 'সকল শাখা' ? ` · ${selectedSection}` : ''})
        </p>
        <p className="text-2xl font-extrabold text-emerald-900 mt-1 tabular-nums">
          {toBanglaDigit(stats.totalFiltered)} জন
        </p>
        <p className="text-[11px] text-slate-600 mt-1 tabular-nums">
          ছবি যুক্ত: {toBanglaDigit(stats.withPhotoCount)} জন (এডমিট কার্ডের জন্য)
        </p>
      </div>

      {/* Card 3: Boys vs Girls Ratio Bar */}
      <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-2xs flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
          <span>ছাত্র-ছাত্রী অনুপাত</span>
          <span className="tabular-nums text-[11px] text-slate-500">
            ছাত্র {toBanglaDigit(boysPct)}% · ছাত্রী {toBanglaDigit(girlsPct)}%
          </span>
        </div>
        <div className="my-2.5 h-3 w-full rounded-full bg-slate-100 overflow-hidden flex">
          <div
            className="h-full bg-emerald-700 transition-all"
            style={{ width: `${boysPct}%` }}
          />
          <div
            className="h-full bg-amber-500 transition-all"
            style={{ width: `${girlsPct}%` }}
          />
        </div>
        <div className="flex items-center justify-between text-[11px] text-slate-600 tabular-nums">
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-xs bg-emerald-700" />
            ছাত্র: {toBanglaDigit(stats.boysFiltered)} জন
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-xs bg-amber-500" />
            ছাত্রী: {toBanglaDigit(stats.girlsFiltered)} জন
          </span>
        </div>
      </div>
    </div>
  );
};
