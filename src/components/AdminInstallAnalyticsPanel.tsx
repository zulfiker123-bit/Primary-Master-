import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Laptop,
  Lock,
  RefreshCw,
  ShieldCheck,
  Smartphone,
  TabletSmartphone,
  Users,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { AdminInstallStats, fetchAdminInstallStats, InstallPlatform } from '../services/installAnalytics';
import { toBanglaDigit } from '../utils/bangla';

function formatRelativeOrDateTime(ms: number): string {
  if (!ms) return '—';
  const diffMin = Math.floor((Date.now() - ms) / 60000);
  if (diffMin < 1) return 'এইমাত্র';
  if (diffMin < 60) return `${toBanglaDigit(diffMin)} মিনিট আগে`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${toBanglaDigit(diffHr)} ঘণ্টা আগে`;
  return new Date(ms).toLocaleDateString('bn-BD', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

function PlatformIcon({ platform }: { platform: InstallPlatform }) {
  if (platform === 'desktop') return <Laptop className="h-4 w-4 text-slate-600" aria-hidden="true" />;
  if (platform === 'ios') return <TabletSmartphone className="h-4 w-4 text-slate-600" aria-hidden="true" />;
  return <Smartphone className="h-4 w-4 text-emerald-700" aria-hidden="true" />;
}

export const AdminInstallAnalyticsPanel: React.FC = () => {
  const { user, accountMeta, isAdmin, adminEmail, loginWithGoogle } = useAuth();
  const [stats, setStats] = useState<AdminInstallStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);

  const loadStats = useCallback(async () => {
    if (!isAdmin) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const res = await fetchAdminInstallStats();
      setStats(res);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? 'লাইভ ডাটা লোড করতে সমস্যা হয়েছে। আপনার ইন্টারনেট সংযোগ ও অ্যাডমিন অনুমোদন যাচাই করুন।'
          : 'লাইভ ডাটা লোড করা যায়নি।'
      );
    } finally {
      setLoading(false);
    }
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin) {
      void loadStats();
    } else {
      setStats(null);
    }
  }, [isAdmin, loadStats]);

  const handleAdminGoogleLogin = async () => {
    setGoogleLoading(true);
    setErrorMsg('');
    try {
      await loginWithGoogle();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Google লগিন ব্যর্থ হয়েছে।');
    } finally {
      setGoogleLoading(false);
    }
  };

  if (!isAdmin) {
    const emailMatchesUnverified =
      Boolean(user?.email) &&
      user?.email?.toLowerCase() === adminEmail &&
      user?.emailVerified !== true;

    return (
      <section
        aria-label="অ্যাডমিন অনুমোদন প্রয়োজন"
        className="rounded-2xl border border-stone-200 bg-white p-6 space-y-5"
      >
        <div className="flex items-start gap-3.5 border-b border-stone-100 pb-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-50 border border-amber-200 text-amber-800">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              গ্লোবাল অ্যাপ ইন্সটল ও ব্যবহারকারী পরিসংখ্যান (শুধুমাত্র অ্যাডমিন)
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              কতজন শিক্ষক বা ব্যবহারকারী অ্যাপটি ইন্সটল করেছেন ও ব্যবহার করছেন, তা নিরাপত্তার কারণে কেবল যাচাইকৃত মূল অ্যাডমিন দেখতে পারেন।
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-4 space-y-2.5 text-xs sm:text-sm text-slate-700">
          <p className="font-bold text-slate-900">অ্যাপ কীভাবে আপনাকে অ্যাডমিন হিসেবে চিনবে?</p>
          <ol className="list-decimal list-inside space-y-1.5 leading-relaxed">
            <li>
              অ্যাপের ডাটাবেজ নিয়ম (Firestore Rules)-এ মূল অ্যাডমিন হিসেবে{' '}
              <span className="font-mono font-semibold text-slate-900">{adminEmail}</span> নির্ধারিত আছে।
            </li>
            <li>
              যেকোনো সাধারণ ইউজার আইডি (যেমন <span className="font-mono">zulfikar82</span>) নয়, বরং{' '}
              <strong>Google দিয়ে ১-ক্লিক লগিন</strong> করে উক্ত Gmail-এ প্রবেশ করলে আপনার ইমেইল{' '}
              <span className="font-semibold text-emerald-800">Verified</span> হিসেবে যাচাই হয় এবং সাথে সাথেই অ্যাডমিন ক্ষমতা সক্রিয় হয়।
            </li>
          </ol>

          <div className="pt-1 text-xs text-slate-500">
            বর্তমান লগিন:{' '}
            <span className="font-mono font-semibold text-slate-800">
              {accountMeta?.loginId || user?.email || 'অজানা'}
            </span>{' '}
            ({emailMatchesUnverified ? 'ইমেইল ভেরিফায়েড নয় — Google দিয়ে লগিন করুন' : 'সাধারণ শিক্ষক অ্যাকাউন্ট'})
          </div>
        </div>

        {errorMsg && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900 flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-rose-600 shrink-0" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={googleLoading}
            onClick={() => void handleAdminGoogleLogin()}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#0F2922] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-emerald-900 disabled:opacity-60 transition-colors"
          >
            <ShieldCheck className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            <span>
              {googleLoading
                ? 'Google লগিন হচ্ছে...'
                : `Google দিয়ে ${adminEmail} লগিন করুন`}
            </span>
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-5">
      {/* Verified Admin Identity Banner */}
      <section className="rounded-2xl border border-emerald-200 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F2922] text-emerald-300">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="space-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                অ্যাডমিন পরিচয় যাচাইকৃত (Verified Admin)
              </h3>
              <span className="inline-flex items-center gap-1 rounded-md bg-emerald-50 border border-emerald-200 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                <span>সক্রিয়</span>
              </span>
            </div>
            <p className="text-xs text-slate-600">
              যাচাইকৃত ইমেইল:{' '}
              <span className="font-mono font-semibold text-slate-900">
                {user?.email || adminEmail}
              </span>{' '}
              · Firestore Rules সরাসরি আপনার Verified Google Token থেকে অ্যাডমিন অধিকার নিশ্চিত করছে।
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void loadStats()}
          disabled={loading}
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-stone-50 px-4 py-2 text-xs font-semibold text-slate-800 hover:bg-stone-100 disabled:opacity-60 transition-colors shrink-0"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 text-emerald-700 ${loading ? 'animate-spin' : ''}`}
            aria-hidden="true"
          />
          <span>{loading ? 'তথ্য আনছে...' : 'লাইভ তথ্য রিফ্রেশ'}</span>
        </button>
      </section>

      {errorMsg && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs sm:text-sm text-rose-900 flex items-center gap-2">
          <AlertCircle className="h-4 w-4 text-rose-600 shrink-0" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Live KPI Strip */}
      <section
        aria-label="অ্যাপ ইন্সটল ও ব্যবহারকারী সংখ্যা"
        className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-stone-200 rounded-2xl border border-stone-200 bg-white"
      >
        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
            <Smartphone className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
            <span>মোট অ্যাপ ইন্সটল (PWA)</span>
          </p>
          <p className="mt-1.5 text-2xl sm:text-3xl font-bold text-emerald-800 tabular-nums">
            {stats ? toBanglaDigit(stats.totalPwaInstalls) : '—'}
            <span className="ml-1.5 text-xs font-normal text-slate-500">টি ডিভাইস</span>
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            হোম স্ক্রিনে ইন্সটলকৃত
          </p>
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
            <Laptop className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
            <span>মোট সক্রিয় ডিভাইস</span>
          </p>
          <p className="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
            {stats ? toBanglaDigit(stats.totalDevices) : '—'}
            <span className="ml-1.5 text-xs font-normal text-slate-500">টি</span>
          </p>
          <p className="mt-1 text-[11px] text-slate-500 tabular-nums">
            শুধু ব্রাউজার: {stats ? toBanglaDigit(stats.browserOnlyDevices) : '—'} টি
          </p>
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-indigo-700" aria-hidden="true" />
            <span>নিবন্ধিত শিক্ষক অ্যাকাউন্ট</span>
          </p>
          <p className="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
            {stats ? toBanglaDigit(stats.registeredTeachersCount) : '—'}
            <span className="ml-1.5 text-xs font-normal text-slate-500">জন</span>
          </p>
          <p className="mt-1 text-[11px] text-slate-500">
            ক্লাউড সিঙ্কযুক্ত ইউজার
          </p>
        </div>

        <div className="p-4 sm:p-5">
          <p className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
            <Activity className="h-3.5 w-3.5 text-amber-700" aria-hidden="true" />
            <span>সাম্প্রতিক সক্রিয়</span>
          </p>
          <p className="mt-1.5 text-2xl sm:text-3xl font-bold text-slate-900 tabular-nums">
            {stats ? toBanglaDigit(stats.activeLast24h) : '—'}
            <span className="ml-1.5 text-xs font-normal text-slate-500">জন (২৪ ঘণ্টা)</span>
          </p>
          <p className="mt-1 text-[11px] text-slate-500 tabular-nums">
            গত ৭ দিনে: {stats ? toBanglaDigit(stats.activeLast7d) : '—'} টি ডিভাইস
          </p>
        </div>
      </section>

      {stats && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Platform Breakdown */}
          <section className="lg:col-span-5 rounded-2xl border border-stone-200 bg-white p-5 space-y-4">
            <div className="border-b border-stone-100 pb-3">
              <h4 className="text-sm sm:text-base font-bold text-slate-900">
                ডিভাইস প্ল্যাটফর্ম বিভাজন
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                Android, Desktop ও iOS অনুযায়ী ইন্সটল ও ব্যবহারের সংখ্যা
              </p>
            </div>

            <div className="space-y-3.5">
              {stats.platformBreakdown.map((item) => {
                const pct =
                  stats.totalDevices > 0
                    ? Math.round((item.totalDevices / stats.totalDevices) * 100)
                    : 0;
                return (
                  <div key={item.platform} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-2 font-semibold text-slate-800">
                        <PlatformIcon platform={item.platform} />
                        <span>{item.label}</span>
                      </span>
                      <span className="text-slate-600 tabular-nums">
                        ইন্সটল: <strong className="text-emerald-800">{toBanglaDigit(item.pwaInstalls)}</strong> / মোট{' '}
                        <strong className="text-slate-900">{toBanglaDigit(item.totalDevices)}</strong> ({toBanglaDigit(pct)}%)
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-stone-100 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-700 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Recent Active Devices */}
          <section className="lg:col-span-7 rounded-2xl border border-stone-200 bg-white p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div>
                <h4 className="text-sm sm:text-base font-bold text-slate-900">
                  সাম্প্রতিক সক্রিয় ও ইন্সটলকৃত ডিভাইস
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  গোপনীয়তা রক্ষার্থে কেবল বেনামী ডিভাইস আইডি ও প্ল্যাটফর্ম দেখানো হচ্ছে
                </p>
              </div>
              <span className="text-[11px] text-slate-500 tabular-nums">
                আপডেট: {formatRelativeOrDateTime(stats.fetchedAtMs)}
              </span>
            </div>

            {stats.recentDevices.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">
                এখনো কোনো ডিভাইস ডাটা রেকর্ড হয়নি।
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-stone-200 text-slate-500">
                      <th className="py-2 pr-3 font-semibold">ডিভাইস</th>
                      <th className="py-2 pr-3 font-semibold">প্ল্যাটফর্ম</th>
                      <th className="py-2 pr-3 font-semibold">অবস্থা</th>
                      <th className="py-2 pr-3 font-semibold">ভার্সন</th>
                      <th className="py-2 font-semibold text-right">সর্বশেষ সক্রিয়</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {stats.recentDevices.map((dev) => (
                      <tr key={dev.deviceId} className="hover:bg-stone-50/70">
                        <td className="py-2.5 pr-3 font-mono text-[11px] text-slate-700">
                          {dev.deviceId.slice(0, 12)}…
                        </td>
                        <td className="py-2.5 pr-3 text-slate-800 capitalize">
                          {dev.platform}
                        </td>
                        <td className="py-2.5 pr-3">
                          <span
                            className={`inline-block font-semibold ${
                              dev.isPwaInstalled ? 'text-emerald-800' : 'text-slate-600'
                            }`}
                          >
                            {dev.isPwaInstalled ? 'অ্যাপ ইন্সটলকৃত' : 'ব্রাউজার ভিজিট'}
                          </span>
                        </td>
                        <td className="py-2.5 pr-3 font-mono text-slate-700 tabular-nums">
                          v{dev.appVersion}
                        </td>
                        <td className="py-2.5 text-right text-slate-600 tabular-nums">
                          {formatRelativeOrDateTime(dev.lastActiveMs)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>

          {/* Registered Teacher Accounts */}
          <section className="lg:col-span-12 rounded-2xl border border-stone-200 bg-white p-5 space-y-4">
            <div className="border-b border-stone-100 pb-3">
              <h4 className="text-sm sm:text-base font-bold text-slate-900">
                নিবন্ধিত শিক্ষক অ্যাকাউন্ট তালিকা ({toBanglaDigit(stats.registeredTeachersCount)} জন)
              </h4>
              <p className="text-xs text-slate-500 mt-0.5">
                যারা ড্যাশবোর্ড লগিন বা ক্লাউড সিঙ্ক ব্যবহার করছেন
              </p>
            </div>

            {stats.registeredTeachers.length === 0 ? (
              <p className="text-xs text-slate-500 py-4 text-center">
                এখনো কোনো নিবন্ধিত শিক্ষক অ্যাকাউন্ট পাওয়া যায়নি।
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {stats.registeredTeachers.map((t) => (
                  <div
                    key={t.uid}
                    className="rounded-xl border border-stone-200 bg-stone-50/50 p-3.5 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                        {t.displayName}
                      </p>
                      <span className="text-[10px] font-semibold text-slate-500 shrink-0">
                        {t.designation}
                      </span>
                    </div>
                    {t.schoolName && (
                      <p className="text-xs text-slate-600 truncate">{t.schoolName}</p>
                    )}
                    <p className="text-[11px] font-mono text-slate-500 truncate">{t.loginId}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
};
