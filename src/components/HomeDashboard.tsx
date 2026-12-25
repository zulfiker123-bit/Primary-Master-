import React, { useEffect, useMemo, useState } from 'react';
import {
  FileSpreadsheet,
  Award,
  Users,
  ArrowUpRight,
  Database,
  SlidersHorizontal,
  ShieldCheck,
  Monitor,
  UserCheck,
  Trophy,
  ClipboardCheck,
  ScrollText,
  FileCheck2,
  FileOutput,
  IdCard,
  LayoutGrid,
  LogIn,
  UserPlus,
  Share2,
  CalendarCheck2,
} from 'lucide-react';
import { getPublicAppShareUrl, shareAppLinkNatively } from './Modals';
import { useAuth } from '../contexts/AuthContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { FeatureSettings, ManagedModuleKey, RouteKey, TeacherProfile } from '../types';
import { getFormattedBanglaDate, toBanglaDigit } from '../utils/bangla';
import { GOVT_MONOGRAM_SRC, DPE_LOGO_SRC } from './OfficialEmblems';

interface HomeDashboardProps {
  profile: TeacherProfile;
  featureSettings: FeatureSettings;
  onNavigate: (route: RouteKey, subTarget?: string) => void;
  onPrefetch: (route: RouteKey) => void;
  onOpenProfile: () => void;
  onOpenBackup: () => void;
  onOpenDesktop: () => void;
  onOpenAuth: (mode?: 'login' | 'register') => void;
}

interface ExamFeatureCardDef {
  id: string;
  route: RouteKey;
  subTarget: string;
  moduleKey: ManagedModuleKey;
  title: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  icon3dGradient: string;
  icon3dDepthShadow: string;
}

const EXAM_FEATURES: ExamFeatureCardDef[] = [
  {
    id: 'attendance',
    route: 'attendance',
    subTarget: 'daily',
    moduleKey: 'students',
    title: 'দৈনিক হাজিরা ও মেসেজ',
    icon: CalendarCheck2,
    icon3dGradient: 'from-green-400 via-emerald-500 to-green-700',
    icon3dDepthShadow: 'shadow-[0_6px_0_0_#15803d,0_12px_20px_-4px_rgba(34,197,94,0.45)]',
  },
  {
    id: 'mark_entry',
    route: 'evaluation',
    subTarget: 'mark_entry',
    moduleKey: 'evaluation',
    title: 'মার্ক এন্ট্রি',
    icon: FileSpreadsheet,
    icon3dGradient: 'from-emerald-400 via-emerald-500 to-teal-700',
    icon3dDepthShadow: 'shadow-[0_6px_0_0_#065f46,0_12px_20px_-4px_rgba(16,185,129,0.45)]',
  },
  {
    id: 'results',
    route: 'evaluation',
    subTarget: 'results',
    moduleKey: 'evaluation',
    title: 'পরীক্ষার ফলাফল',
    icon: ClipboardCheck,
    icon3dGradient: 'from-teal-400 via-cyan-500 to-teal-700',
    icon3dDepthShadow: 'shadow-[0_6px_0_0_#115e59,0_12px_20px_-4px_rgba(20,184,166,0.45)]',
  },
  {
    id: 'merit',
    route: 'evaluation',
    subTarget: 'merit',
    moduleKey: 'evaluation',
    title: 'মেধাক্রম',
    icon: Trophy,
    icon3dGradient: 'from-amber-300 via-amber-500 to-orange-600',
    icon3dDepthShadow: 'shadow-[0_6px_0_0_#b45309,0_12px_20px_-4px_rgba(245,158,11,0.45)]',
  },
  {
    id: 'marksheet',
    route: 'evaluation',
    subTarget: 'marksheet',
    moduleKey: 'evaluation',
    title: 'মার্কশিট',
    icon: ScrollText,
    icon3dGradient: 'from-rose-400 via-rose-500 to-pink-700',
    icon3dDepthShadow: 'shadow-[0_6px_0_0_#9f1239,0_12px_20px_-4px_rgba(244,63,94,0.45)]',
  },
  {
    id: 'cert_general',
    route: 'certificates',
    subTarget: 'general',
    moduleKey: 'certificates',
    title: 'প্রত্যয়ন পত্র',
    icon: FileCheck2,
    icon3dGradient: 'from-indigo-400 via-indigo-500 to-blue-700',
    icon3dDepthShadow: 'shadow-[0_6px_0_0_#3730a3,0_12px_20px_-4px_rgba(99,102,241,0.45)]',
  },
  {
    id: 'cert_testimonial',
    route: 'certificates',
    subTarget: 'testimonial',
    moduleKey: 'certificates',
    title: 'প্রশংসা পত্র',
    icon: Award,
    icon3dGradient: 'from-purple-400 via-violet-500 to-purple-700',
    icon3dDepthShadow: 'shadow-[0_6px_0_0_#5b21b6,0_12px_20px_-4px_rgba(139,92,246,0.45)]',
  },
  {
    id: 'cert_tc',
    route: 'certificates',
    subTarget: 'tc',
    moduleKey: 'certificates',
    title: 'ছাড়পত্র',
    icon: FileOutput,
    icon3dGradient: 'from-orange-400 via-orange-500 to-red-600',
    icon3dDepthShadow: 'shadow-[0_6px_0_0_#9a3412,0_12px_20px_-4px_rgba(249,115,22,0.45)]',
  },
  {
    id: 'student_info',
    route: 'students',
    subTarget: 'register',
    moduleKey: 'students',
    title: 'শিক্ষার্থী তথ্য',
    icon: Users,
    icon3dGradient: 'from-cyan-400 via-sky-500 to-blue-700',
    icon3dDepthShadow: 'shadow-[0_6px_0_0_#075985,0_12px_20px_-4px_rgba(14,165,233,0.45)]',
  },
  {
    id: 'admit_card',
    route: 'students',
    subTarget: 'admit_cards',
    moduleKey: 'students',
    title: 'এডমিট কার্ড',
    icon: IdCard,
    icon3dGradient: 'from-sky-400 via-blue-500 to-indigo-700',
    icon3dDepthShadow: 'shadow-[0_6px_0_0_#1e40af,0_12px_20px_-4px_rgba(59,130,246,0.45)]',
  },
  {
    id: 'seat_plan',
    route: 'students',
    subTarget: 'seat_plan',
    moduleKey: 'students',
    title: 'সিট প্লান',
    icon: LayoutGrid,
    icon3dGradient: 'from-slate-500 via-slate-600 to-slate-800',
    icon3dDepthShadow: 'shadow-[0_6px_0_0_#1e293b,0_12px_20px_-4px_rgba(71,85,105,0.42)]',
  },
];

function safeCount(storageKey: string, fallbackCount: number): number {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return fallbackCount;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.length : fallbackCount;
  } catch {
    return fallbackCount;
  }
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  profile,
  featureSettings,
  onNavigate,
  onPrefetch,
  onOpenProfile,
  onOpenBackup,
  onOpenDesktop,
  onOpenAuth,
}) => {
  const { user, accountMeta, syncState, pendingSyncCount } = useAuth();
  const isOnline = useOnlineStatus();
  const todayBangla = getFormattedBanglaDate();
  const [storageTick, setStorageTick] = useState(0);

  useEffect(() => {
    const onSync = () => setStorageTick((t) => t + 1);
    window.addEventListener('local-storage-sync', onSync);
    return () => window.removeEventListener('local-storage-sync', onSync);
  }, []);

  const counts = useMemo(
    () => ({
      students: safeCount('students_list_v1', 0),
      evaluations: safeCount('evaluation_records_v1', 0),
    }),
    [storageTick]
  );

  const visibleFeatures = useMemo(
    () =>
      EXAM_FEATURES.filter(
        (item) => featureSettings.enabledModules?.[item.moduleKey] !== false
      ),
    [featureSettings.enabledModules]
  );

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-5 pb-20 md:pb-12 space-y-7">
      {/* SECTION 1: Teacher Command Desk + Exam & Account Summary */}
      <section
        aria-label="শিক্ষক কর্মক্ষেত্র ও পরীক্ষা সারসংক্ষেপ"
        className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
      >
        {/* Left: Dark Botanical Charcoal Command Masthead */}
        <div className="lg:col-span-8 rounded-3xl bg-[#102A23] text-white p-6 sm:p-7 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-emerald-200/85">
              <span>{todayBangla}</span>
              {(profile.upazila || profile.district) && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>
                    {[profile.upazila, profile.district].filter(Boolean).join(', ')}
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>
                {!user
                  ? isOnline
                    ? 'অফলাইন পরীক্ষা ব্যবস্থাপনা'
                    : 'অফলাইন মোড (ফোনে সংরক্ষিত)'
                  : !isOnline || syncState === 'offline'
                    ? pendingSyncCount > 0
                      ? `অফলাইন (${toBanglaDigit(pendingSyncCount)}টি পরিবর্তন নেট পেলে আপডেট হবে)`
                      : `অফলাইন মোড (${accountMeta?.loginId || user.displayName || 'লগিনকৃত'})`
                    : syncState === 'syncing'
                      ? 'ক্লাউডে আপডেট হচ্ছে...'
                      : `ক্লাউড সিঙ্কড (${accountMeta?.loginId || user.displayName || 'লগিনকৃত'})`}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 sm:gap-4">
              <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                <img
                  src={GOVT_MONOGRAM_SRC}
                  alt="গণপ্রজাতন্ত্রী বাংলাদেশ সরকার মনোগ্রাম"
                  className="h-14 w-14 sm:h-16 sm:w-16 rounded-full object-contain ring-2 ring-amber-300/50 bg-white p-0.5 shrink-0"
                />
                <div className="min-w-0">
                  <h1 className="text-xl sm:text-3xl font-bold tracking-tight text-white leading-snug">
                    {profile.name || 'প্রাইমারি মাস্টার'}
                  </h1>
                  <p className="text-xs sm:text-sm text-emerald-100/90 mt-1 leading-relaxed">
                    {profile.designation || profile.school ? (
                      <>
                        {profile.designation || 'শিক্ষক'}
                        {profile.school ? ` · ${profile.school}` : ''}
                      </>
                    ) : (
                      'প্রোফাইল থেকে আপনার নাম ও বিদ্যালয়ের তথ্য যুক্ত করুন'
                    )}
                  </p>
                  {(profile.villagePost || profile.phone) && (
                    <p className="text-xs text-emerald-200/75 mt-1 tabular-nums">
                      {[
                        profile.villagePost,
                        profile.phone ? `মোবাইল: ${profile.phone}` : '',
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  )}
                </div>
              </div>
              <img
                src={DPE_LOGO_SRC}
                alt="প্রাথমিক শিক্ষা অধিদপ্তর লোগো"
                className="h-14 w-14 sm:h-16 sm:w-16 rounded-xl object-contain ring-2 ring-emerald-300/40 bg-white p-0.5 shrink-0"
              />
            </div>
          </div>

          <div className="border-t border-white/15 pt-4 flex flex-wrap items-center gap-2.5">
            {!user ? (
              <>
                <button
                  type="button"
                  onClick={() => onOpenAuth('register')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-amber-400 px-4 py-2 text-xs sm:text-sm font-bold text-slate-950 hover:bg-amber-300 transition-colors whitespace-nowrap shrink-0"
                >
                  <UserPlus className="h-4 w-4" aria-hidden="true" />
                  <span>সাইন আপ</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-500 transition-colors whitespace-nowrap shrink-0"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  <span>লগইন</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-500 transition-colors whitespace-nowrap shrink-0"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>অ্যাকাউন্ট ({accountMeta?.displayName || 'লগইনকৃত'})</span>
              </button>
            )}

            <button
              type="button"
              onClick={onOpenProfile}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0"
            >
              <UserCheck className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              <span>বিদ্যালয় তথ্য</span>
            </button>
            <button
              type="button"
              onClick={onOpenBackup}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0"
            >
              <Database className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              <span>ব্যাকআপ</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('admin_dashboard')}
              onMouseEnter={() => onPrefetch('admin_dashboard')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap shrink-0"
            >
              <SlidersHorizontal className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              <span>সেটিংস</span>
            </button>
            <button
              type="button"
              onClick={onOpenDesktop}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 text-xs sm:text-sm font-semibold text-emerald-100 hover:bg-white/20 transition-colors whitespace-nowrap shrink-0"
            >
              <Monitor className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              <span>পিসি লিংক</span>
            </button>
            <button
              type="button"
              onClick={async () => {
                const url = getPublicAppShareUrl();
                const shared = await shareAppLinkNatively(
                  'প্রাইমারি মাস্টার — পরীক্ষা ও সনদপত্র অ্যাপ',
                  'প্রাথমিক বিদ্যালয় পরীক্ষা, মার্ক এন্ট্রি, ফলাফল, মার্কশিট ও সনদপত্র অ্যাপ:',
                  url
                );
                if (!shared) {
                  onOpenDesktop();
                }
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2 text-xs sm:text-sm font-semibold text-amber-200 hover:bg-white/20 transition-colors whitespace-nowrap shrink-0"
            >
              <Share2 className="h-4 w-4 text-amber-300" aria-hidden="true" />
              <span>অ্যাপ শেয়ার</span>
            </button>
          </div>
        </div>

        {/* Right: Exam & Student Quick Ledger */}
        <div className="lg:col-span-4 rounded-3xl bg-white border border-stone-200/90 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-slate-900">পরীক্ষা ও শিক্ষার্থী সারসংক্ষেপ</h2>
            <button
              type="button"
              onClick={() => onNavigate('evaluation', 'mark_entry')}
              onMouseEnter={() => onPrefetch('evaluation')}
              className="text-xs font-semibold text-emerald-800 hover:underline underline-offset-4 whitespace-nowrap"
            >
              মার্ক এন্ট্রি খুলুন
            </button>
          </div>

          <div className="grid grid-cols-2 border border-stone-200/80 rounded-2xl overflow-hidden divide-x divide-y divide-stone-200/80">
            <button
              type="button"
              onClick={() => onNavigate('students', 'register')}
              onMouseEnter={() => onPrefetch('students')}
              className="p-3.5 text-left hover:bg-stone-50 transition-colors"
            >
              <p className="text-xs text-slate-500">শিক্ষার্থী সংখ্যা</p>
              <p className="text-xl font-bold text-slate-900 tabular-nums mt-0.5">
                {toBanglaDigit(counts.students)}
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('evaluation', 'results')}
              onMouseEnter={() => onPrefetch('evaluation')}
              className="p-3.5 text-left hover:bg-stone-50 transition-colors"
            >
              <p className="text-xs text-slate-500">মার্ক এন্ট্রি রেকর্ড</p>
              <p className="text-xl font-bold text-emerald-800 tabular-nums mt-0.5">
                {toBanglaDigit(counts.evaluations)}
              </p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('evaluation', 'marksheet')}
              onMouseEnter={() => onPrefetch('evaluation')}
              className="p-3.5 text-left hover:bg-stone-50 transition-colors"
            >
              <p className="text-xs text-slate-500">মার্কশিট ও মেধাক্রম</p>
              <p className="text-xs font-bold text-slate-900 mt-1">A4 রেডি</p>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('certificates', 'general')}
              onMouseEnter={() => onPrefetch('certificates')}
              className="p-3.5 text-left hover:bg-stone-50 transition-colors"
            >
              <p className="text-xs text-slate-500">সনদ ও ছাড়পত্র</p>
              <p className="text-xs font-bold text-indigo-800 mt-1">৩টি ফরম্যাট</p>
            </button>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('students', 'admit_cards')}
            onMouseEnter={() => onPrefetch('students')}
            className="w-full rounded-xl border border-emerald-200 bg-emerald-50/70 px-4 py-2.5 text-xs font-bold text-emerald-900 hover:bg-emerald-100 transition-colors flex items-center justify-between"
          >
            <span>এডমিট কার্ড ও সিট প্লান তৈরি করুন</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* SECTION 2: 10 Core Exam & Certificate Features — 3D Icon Grid (Title Only) */}
      <section aria-labelledby="exam-features-heading" className="space-y-4">
        <div className="border-b border-stone-200 pb-2.5">
          <h2
            id="exam-features-heading"
            className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight"
          >
            পরীক্ষা ও সনদপত্র সেবাসমূহ
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {visibleFeatures.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.route, item.subTarget)}
                onMouseEnter={() => onPrefetch(item.route)}
                onTouchStart={() => onPrefetch(item.route)}
                className="group w-full rounded-3xl bg-white border border-stone-200/90 px-3 py-5 sm:p-5 hover:border-emerald-600/60 hover:-translate-y-1 active:translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700/35 flex flex-col items-center justify-center text-center gap-3.5 shadow-[0_6px_18px_-6px_rgba(15,23,42,0.08)] transition-all duration-150"
              >
                <div
                  className={`relative flex h-16 w-16 sm:h-[72px] sm:w-[72px] items-center justify-center rounded-[22px] bg-gradient-to-br ${item.icon3dGradient} ${item.icon3dDepthShadow} ring-1 ring-inset ring-white/40 transition-transform duration-150 group-hover:scale-105 group-active:scale-95`}
                >
                  {/* Top 3D Specular Gloss Highlight */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-2 top-1.5 h-5 rounded-full bg-gradient-to-b from-white/55 to-transparent"
                  />
                  {/* Subtle 3D Icon Shadow Layer */}
                  <Icon
                    aria-hidden="true"
                    strokeWidth={2.2}
                    className="absolute h-8 w-8 sm:h-9 sm:w-9 text-black/25 translate-y-[2.5px] translate-x-[1px]"
                  />
                  {/* Foreground Crisp White 3D Icon */}
                  <Icon
                    aria-hidden="true"
                    strokeWidth={2.1}
                    className="relative h-8 w-8 sm:h-9 sm:w-9 text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.22)]"
                  />
                </div>

                <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-emerald-900 transition-colors leading-snug">
                  {item.title}
                </h3>
              </button>
            );
          })}
        </div>
      </section>

      {/* SECTION 3: Minimal Exam Platform Footer */}
      <footer className="rounded-2xl bg-white border border-stone-200/90 px-5 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <img
            src={DPE_LOGO_SRC}
            alt="প্রাইমারি মাস্টার"
            className="h-8 w-8 rounded-lg object-contain border border-stone-200 bg-white p-0.5 shrink-0"
          />
          <div>
            <p className="text-sm font-bold text-slate-900">প্রাইমারি মাস্টার</p>
            <p className="text-xs text-slate-500">
              প্রাথমিক বিদ্যালয় পরীক্ষা, ফলাফল, মার্কশিট ও সনদপত্র ব্যবস্থাপনা
            </p>
          </div>
        </div>
        <p className="text-xs text-slate-500">
          © ২০২৬ · {profile.school || 'সরকারি প্রাথমিক বিদ্যালয়'}
        </p>
      </footer>
    </div>
  );
};
