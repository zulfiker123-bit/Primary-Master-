import React, { useEffect, useRef, useState } from 'react';
import { WifiOff, HardDrive, RefreshCw, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { toBanglaDigit } from '../utils/bangla';

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();
  const { user, syncState, pendingSyncCount } = useAuth();
  const [justSyncedBanner, setJustSyncedBanner] = useState(false);
  const hadOfflineOrPendingRef = useRef(false);

  useEffect(() => {
    if (!isOnline || pendingSyncCount > 0 || syncState === 'offline') {
      hadOfflineOrPendingRef.current = true;
    } else if (
      isOnline &&
      user &&
      syncState === 'synced' &&
      pendingSyncCount === 0 &&
      hadOfflineOrPendingRef.current
    ) {
      hadOfflineOrPendingRef.current = false;
      setJustSyncedBanner(true);
      const timer = window.setTimeout(() => setJustSyncedBanner(false), 4000);
      return () => window.clearTimeout(timer);
    }
  }, [isOnline, user, syncState, pendingSyncCount]);

  if (!isOnline) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="no-print fixed bottom-14 md:bottom-4 left-4 right-4 sm:right-auto z-40 inline-flex items-center gap-2 rounded-xl bg-amber-600 px-3.5 py-2 text-xs font-semibold text-white shadow-lg ring-1 ring-amber-400/50"
      >
        <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          অফলাইন মোড — ফোনে সেভ হচ্ছে
          {user && pendingSyncCount > 0
            ? ` (নেট পেলেই ${toBanglaDigit(pendingSyncCount)}টি পরিবর্তন আপডেট হবে)`
            : ' · সম্পূর্ণ কাজ করছে'}
        </span>
        <HardDrive className="h-3.5 w-3.5 shrink-0 opacity-85 hidden sm:inline" aria-hidden="true" />
      </div>
    );
  }

  if (user && (syncState === 'syncing' || pendingSyncCount > 0)) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="no-print fixed bottom-14 md:bottom-4 left-4 right-4 sm:right-auto z-40 inline-flex items-center gap-2 rounded-xl bg-[#0F2922] px-3.5 py-2 text-xs font-semibold text-emerald-50 shadow-lg ring-1 ring-emerald-400/50"
      >
        <RefreshCw className="h-4 w-4 animate-spin text-emerald-300 shrink-0" aria-hidden="true" />
        <span>
          নেট সংযোগ পাওয়া গেছে —{' '}
          {pendingSyncCount > 0
            ? `${toBanglaDigit(pendingSyncCount)}টি পরিবর্তন ক্লাউডে আপডেট হচ্ছে...`
            : 'তথ্য ক্লাউডে আপডেট হচ্ছে...'}
        </span>
      </div>
    );
  }

  if (justSyncedBanner) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="no-print fixed bottom-14 md:bottom-4 left-4 right-4 sm:right-auto z-40 inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white shadow-lg ring-1 ring-emerald-400/50"
      >
        <CheckCircle2 className="h-4 w-4 text-emerald-200 shrink-0" aria-hidden="true" />
        <span>সকল অফলাইন পরিবর্তন ক্লাউডে আপডেট হয়েছে!</span>
      </div>
    );
  }

  return null;
};
