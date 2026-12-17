import React, { useEffect, useMemo, useState } from 'react';
import {
  ClipboardCheck,
  FileSpreadsheet,
  Trophy,
  FileText,
  FileBadge2,
  Award,
  FileOutput,
  Users,
  FileCheck2,
  LayoutGrid,
  ArrowUpRight,
  UserCheck,
  Monitor,
} from 'lucide-react';
import { RouteKey, TeacherProfile } from '../types';
import { toBanglaDigit } from '../utils/bangla';
import { GOVT_MONOGRAM_SRC, DPE_LOGO_SRC } from './OfficialEmblems';

interface HomeDashboardProps {
  profile: TeacherProfile;
  onNavigate: (route: RouteKey) => void;
  onPrefetch: (route: RouteKey) => void;
  onOpenProfile: () => void;
  onOpenDesktopLink: () => void;
}

interface ExamModuleDef {
  route: RouteKey;
  indexNo: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  toneClass: string;
}

const EXAM_MODULES: ExamModuleDef[] = [
  {
    route: 'mark_entry',
    indexNo: '০১',
    title: 'মার্ক এন্ট্রি',
    subtitle: 'বিষয়ভিত্তিক নম্বর ও ধারাবাহিক/সামষ্টিক মূল্যায়ন এন্ট্রি',
    icon: ClipboardCheck,
    toneClass: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
  },
  {
    route: 'exam_results',
    indexNo: '০২',
    title: 'পরীক্ষার ফলাফল',
    subtitle: 'শ্রেণিভিত্তিক ফলাফল বিবরণী, গ্রেড, জিপিএ ও প্রিন্ট',
    icon: FileSpreadsheet,
    toneClass: 'bg-blue-50 text-blue-800 border-blue-200/80',
  },
  {
    route: 'merit_list',
    indexNo: '০৩',
    title: 'মেধাক্রম',
    subtitle: 'প্রাপ্ত নম্বর ও উত্তীর্ণের ভিত্তিতে ক্রমানুসারে মেধাতালিকা',
    icon: Trophy,
    toneClass: 'bg-amber-50 text-amber-800 border-amber-200/80',
  },
  {
    route: 'marksheet',
    indexNo: '০৪',
    title: 'মার্কশিট',
    subtitle: 'প্রতিটি শিক্ষার্থীর আলাদা মার্কশিট প্রিভিউ, প্রিন্ট ও PDF',
    icon: FileText,
    toneClass: 'bg-rose-50 text-rose-800 border-rose-200/80',
  },
  {
    route: 'certificate_general',
    indexNo: '০৫',
    title: 'প্রত্যয়ন পত্র',
    subtitle: 'অধ্যয়নরত শিক্ষার্থীর প্রত্যয়ন পত্র প্রিন্ট ও PDF',
    icon: FileBadge2,
    toneClass: 'bg-teal-50 text-teal-800 border-teal-200/80',
  },
  {
    route: 'certificate_testimonial',
    indexNo: '০৬',
    title: 'প্রশংসা পত্র',
    subtitle: 'শিক্ষার্থীর প্রশংসা পত্র (Testimonial) প্রিন্ট ও PDF',
    icon: Award,
    toneClass: 'bg-indigo-50 text-indigo-800 border-indigo-200/80',
  },
  {
    route: 'certificate_tc',
    indexNo: '০৭',
    title: 'ছাড়পত্র',
    subtitle: 'বিদ্যালয় ছাড়পত্র (TC) তৈরি, প্রিন্ট ও PDF',
    icon: FileOutput,
    toneClass: 'bg-slate-100 text-slate-800 border-slate-200/90',
  },
  {
    route: 'students',
    indexNo: '০৮',
    title: 'শিক্ষার্থী তথ্য',
    subtitle: 'শ্রেণিভিত্তিক শিক্ষার্থী তালিকা, যোগ/সম্পাদনা ও Excel',
    icon: Users,
    toneClass: 'bg-cyan-50 text-cyan-800 border-cyan-200/80',
  },
  {
    route: 'admit_cards',
    indexNo: '০৯',
    title: 'এডমিট কার্ড',
    subtitle: 'পরীক্ষার প্রবেশপত্র (Admit Card) তৈরি ও A4 প্রিন্ট',
    icon: FileCheck2,
    toneClass: 'bg-lime-50 text-lime-800 border-lime-200/80',
  },
  {
    route: 'seat_plan',
    indexNo: '১০',
    title: 'সিট প্লান',
    subtitle: 'কক্ষ ও বেঞ্চভিত্তিক পরীক্ষার আসন বিন্যাস ও প্রিন্ট',
    icon: LayoutGrid,
    toneClass: 'bg-orange-50 text-orange-800 border-orange-200/80',
  },
];

function safeCount(storageKey: string): number {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.length : 0;
  } catch {
    return 0;
  }
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  profile,
  onNavigate,
  onPrefetch,
  onOpenProfile,
  onOpenDesktopLink,
}) => {
  const [storageTick, setStorageTick] = useState(0);

  useEffect(() => {
    const onSync = () => setStorageTick((t) => t + 1);
    window.addEventListener('local-storage-sync', onSync);
    return () => window.removeEventListener('local-storage-sync', onSync);
  }, []);

  const counts = useMemo(
    () => ({
      students: safeCount('students_list_v1'),
      evaluations: safeCount('evaluation_records_v1'),
    }),
    [storageTick]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-6 pb-20 md:pb-12 space-y-7">
      {/* Clean School Exam Masthead */}
      <section className="rounded-3xl bg-[#102A23] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex items-center gap-3.5 sm:gap-5 min-w-0">
          <img
            src={GOVT_MONOGRAM_SRC}
            alt="গণপ্রজাতন্ত্রী বাংলাদেশ সরকার মনোগ্রাম"
            className="h-14 w-14 sm:h-16 sm:w-16 rounded-full object-contain ring-2 ring-amber-300/50 bg-white p-0.5 shrink-0"
          />
          <div className="min-w-0">
            <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-white leading-snug">
              {profile.school || '৮২ নং কোলা সরকারি প্রাথমিক বিদ্যালয়'}
            </h1>
            <p className="text-xs sm:text-sm text-emerald-100/90 mt-1">
              {profile.villagePost ? `${profile.villagePost}, ` : ''}
              {profile.upazila || 'আশাশুনি'}, {profile.district || 'সাতক্ষীরা'}
            </p>
            <p className="text-xs text-emerald-200/80 mt-1">
              পরীক্ষা ব্যবস্থাপনা ও সনদপত্র
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div className="flex items-center divide-x divide-white/15 rounded-2xl bg-white/10 overflow-hidden">
            <button
              type="button"
              onClick={() => onNavigate('students')}
              className="px-4 py-2.5 text-left hover:bg-white/10 transition-colors"
            >
              <p className="text-[11px] text-emerald-200/80">শিক্ষার্থী</p>
              <p className="text-lg font-bold text-white tabular-nums">
                {toBanglaDigit(counts.students)}
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('exam_results')}
              className="px-4 py-2.5 text-left hover:bg-white/10 transition-colors"
            >
              <p className="text-[11px] text-emerald-200/80">ফলাফল রেকর্ড</p>
              <p className="text-lg font-bold text-white tabular-nums">
                {toBanglaDigit(counts.evaluations)}
              </p>
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenProfile}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-500 transition-colors whitespace-nowrap"
          >
            <UserCheck className="h-4 w-4" aria-hidden="true" />
            <span>বিদ্যালয় তথ্য</span>
          </button>

          <button
            type="button"
            onClick={onOpenDesktopLink}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap"
          >
            <Monitor className="h-4 w-4 text-emerald-200" aria-hidden="true" />
            <span>পিসি লিংক</span>
          </button>

          <img
            src={DPE_LOGO_SRC}
            alt="প্রাথমিক শিক্ষা অধিদপ্তর লোগো"
            className="hidden sm:block h-14 w-14 rounded-xl object-contain ring-2 ring-emerald-300/40 bg-white p-0.5 shrink-0"
          />
        </div>
      </section>

      {/* Exactly 10 Requested Exam & Certificate Features */}
      <section aria-labelledby="exam-modules-heading" className="space-y-4">
        <div className="border-b border-stone-200 pb-3">
          <h2
            id="exam-modules-heading"
            className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight"
          >
            পরীক্ষা সংক্রান্ত সেবাসমূহ
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 sm:gap-4">
          {EXAM_MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.route}
                type="button"
                onClick={() => onNavigate(mod.route)}
                onMouseEnter={() => onPrefetch(mod.route)}
                onTouchStart={() => onPrefetch(mod.route)}
                className="card-interactive group w-full text-left rounded-2xl bg-white border border-stone-200/90 p-4 sm:p-5 hover:border-emerald-700 hover:bg-emerald-50/35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700/30 flex flex-col justify-between gap-4 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${mod.toneClass} transition-transform duration-150 group-hover:scale-105`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-slate-400 tabular-nums">
                    {mod.indexNo}
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-emerald-900 transition-colors">
                      {mod.title}
                    </h3>
                    <ArrowUpRight
                      className="h-4 w-4 text-slate-300 group-hover:text-emerald-700 shrink-0 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed">{mod.subtitle}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
