import React from 'react';
import {
  Home,
  FileSpreadsheet,
  Award,
  Users,
  UserCheck,
  LogIn,
  UserPlus,
  ClipboardCheck,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { RouteKey } from '../types';
import { PWAInstallButton } from './PWAInstallButton';
import { DPE_LOGO_SRC } from './OfficialEmblems';

interface HeaderProps {
  currentRoute: RouteKey;
  currentSubTarget?: string;
  onNavigate: (route: RouteKey, subTarget?: string) => void;
  onPrefetch: (route: RouteKey) => void;
  onOpenProfile: () => void;
  onOpenAuth: (mode?: 'login' | 'register') => void;
}

const NAV_LINKS: { route: RouteKey; subTarget?: string; label: string }[] = [
  { route: 'home', label: 'হোম' },
  { route: 'attendance', label: 'হাজিরা' },
  { route: 'evaluation', subTarget: 'mark_entry', label: 'মার্ক এন্ট্রি' },
  { route: 'evaluation', subTarget: 'marksheet', label: 'ফলাফল ও মার্কশিট' },
  { route: 'certificates', subTarget: 'general', label: 'সনদ ও ছাড়পত্র' },
  { route: 'students', subTarget: 'register', label: 'শিক্ষার্থী ও সিট প্লান' },
];

export const Header: React.FC<HeaderProps> = ({
  currentRoute,
  currentSubTarget,
  onNavigate,
  onPrefetch,
  onOpenProfile,
  onOpenAuth,
}) => {
  const { user, accountMeta } = useAuth();

  const isEvaluationResultsMode =
    currentRoute === 'evaluation' &&
    currentSubTarget !== undefined &&
    currentSubTarget !== 'mark_entry';

  return (
    <>
      <header className="no-print sticky top-0 z-40 h-14 md:h-16 bg-[#0F2922] text-white border-b border-emerald-950/60">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 sm:gap-3 lg:gap-4 px-3 sm:px-5 xl:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex min-w-0 items-center gap-2 sm:gap-2.5 text-left font-bold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 rounded-lg py-1"
          >
            <img
              src={DPE_LOGO_SRC}
              alt="প্রাইমারি মাস্টার"
              className="h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 rounded-xl object-contain ring-1 ring-amber-300/60 shrink-0 bg-white p-0.5"
            />
            <span className="truncate text-sm sm:text-base md:text-lg font-display">
              প্রাইমারি মাস্টার
            </span>
          </button>

          {/* Zone 2: Concise single-line nav links (desktop) */}
          <nav
            className="hidden lg:flex items-center gap-3 xl:gap-5 text-xs xl:text-sm font-medium text-emerald-100/85"
            aria-label="প্রধান নেভিগেশন"
          >
            {NAV_LINKS.map((item) => {
              const active =
                currentRoute === item.route &&
                (item.route !== 'evaluation'
                  ? true
                  : item.subTarget === 'marksheet'
                  ? isEvaluationResultsMode
                  : !isEvaluationResultsMode);
              return (
                <button
                  key={`${item.route}-${item.subTarget || 'main'}`}
                  type="button"
                  onClick={() => onNavigate(item.route, item.subTarget)}
                  onMouseEnter={() => onPrefetch(item.route)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 rounded ${
                    active ? 'text-white font-semibold' : 'text-emerald-100/80 hover:text-white'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-emerald-400 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Manual Login / Sign Up + Profile + Install */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <PWAInstallButton />

            {user ? (
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                title={`অ্যাকাউন্ট: ${accountMeta?.displayName || user.displayName || 'শিক্ষক'}`}
                className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl bg-white/10 hover:bg-white/20 px-2.5 sm:px-3 text-xs font-semibold text-emerald-100 transition-colors whitespace-nowrap shrink-0"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                <span className="max-w-[90px] truncate">
                  {accountMeta?.displayName || user.displayName || 'অ্যাকাউন্ট'}
                </span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => onOpenAuth('login')}
                  className="inline-flex h-9 sm:h-10 items-center gap-1 rounded-xl border border-white/20 bg-white/10 hover:bg-white/20 px-2.5 sm:px-3 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <LogIn className="h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                  <span>লগইন</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenAuth('register')}
                  className="inline-flex h-9 sm:h-10 items-center gap-1 rounded-xl bg-amber-400 hover:bg-amber-300 px-2.5 sm:px-3 text-xs font-bold text-slate-950 transition-colors whitespace-nowrap shrink-0"
                >
                  <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>সাইন আপ</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={onOpenProfile}
              className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 px-3 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300"
            >
              <UserCheck className="h-3.5 w-3.5 text-emerald-200" aria-hidden="true" />
              <span>প্রোফাইল</span>
            </button>
          </div>
        </div>
      </header>

      {/* Compact mobile thumb-zone bottom bar (48px) */}
      <nav
        aria-label="মোবাইল নেভিগেশন"
        className="no-print md:hidden fixed bottom-0 left-0 right-0 z-40 h-12 bg-white/95 backdrop-blur-md border-t border-stone-200 grid grid-cols-5 items-center px-1"
      >
        {[
          { route: 'home' as RouteKey, label: 'হোম', fullLabel: 'হোম', icon: Home },
          {
            route: 'evaluation' as RouteKey,
            subTarget: 'mark_entry',
            label: 'মার্ক এন্ট্রি',
            fullLabel: 'মার্ক এন্ট্রি',
            icon: FileSpreadsheet,
          },
          {
            route: 'evaluation' as RouteKey,
            subTarget: 'results',
            label: 'ফলাফল',
            fullLabel: 'পরীক্ষার ফলাফল ও মার্কশিট',
            icon: ClipboardCheck,
          },
          {
            route: 'certificates' as RouteKey,
            subTarget: 'general',
            label: 'সনদপত্র',
            fullLabel: 'প্রত্যয়ন, প্রশংসা ও ছাড়পত্র',
            icon: Award,
          },
          {
            route: 'students' as RouteKey,
            subTarget: 'register',
            label: 'শিক্ষার্থী',
            fullLabel: 'শিক্ষার্থী, এডমিট ও সিট প্লান',
            icon: Users,
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const active =
            currentRoute === tab.route &&
            (tab.route !== 'evaluation'
              ? true
              : tab.subTarget === 'results'
              ? isEvaluationResultsMode
              : !isEvaluationResultsMode);
          return (
            <button
              key={`${tab.route}-${tab.label}`}
              type="button"
              onClick={() => onNavigate(tab.route, tab.subTarget)}
              onTouchStart={() => onPrefetch(tab.route)}
              aria-label={tab.fullLabel}
              title={tab.fullLabel}
              className={`flex flex-col items-center justify-center h-full text-[10px] font-medium transition-colors whitespace-nowrap ${
                active ? 'text-emerald-800 font-bold' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Icon className="h-4 w-4 mb-0.5" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
