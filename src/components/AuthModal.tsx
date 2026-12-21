import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Cloud,
  ExternalLink,
  Eye,
  EyeOff,
  KeyRound,
  LogIn,
  LogOut,
  ShieldCheck,
  Smartphone,
  UserPlus,
  X,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { firebaseProjectId } from '../firebase';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
  onOpenDashboard?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'login',
  onOpenDashboard,
}) => {
  const {
    user,
    accountMeta,
    isNativeAndroid,
    syncState,
    lastSyncedAt,
    loginWithIdPassword,
    registerWithIdPassword,
    resetPassword,
    loginWithGoogle,
    logout,
    emailPasswordDisabledInConsole,
    clearEmailPasswordWarning,
  } = useAuth();

  const [mode, setMode] = useState<'login' | 'register' | 'reset'>(initialMode);
  const [loginId, setLoginId] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [designation, setDesignation] = useState('সহকারী শিক্ষক');
  const [importCurrentLocalData, setImportCurrentLocalData] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setErrorMsg('');
      setSuccessMsg('');
      clearEmailPasswordWarning();
    }
  }, [isOpen, initialMode, clearEmailPasswordWarning]);

  if (!isOpen) return null;

  const switchMode = (next: 'login' | 'register' | 'reset') => {
    setMode(next);
    setErrorMsg('');
    setSuccessMsg('');
    clearEmailPasswordWarning();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (mode === 'register' && password !== confirmPassword) {
      setErrorMsg('পাসওয়ার্ড এবং নিশ্চিত পাসওয়ার্ড এক হতে হবে।');
      return;
    }

    setLoading(true);
    try {
      if (mode === 'login') {
        await loginWithIdPassword(loginId, password);
        onClose();
      } else if (mode === 'register') {
        await registerWithIdPassword({
          loginId,
          password,
          displayName,
          schoolName,
          designation,
          importCurrentLocalData,
        });
        onClose();
      } else {
        const msg = await resetPassword(loginId);
        setSuccessMsg(msg);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'সমস্যা হয়েছে, আবার চেষ্টা করুন।');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setErrorMsg('');
    setSuccessMsg('');
    setLoading(true);
    try {
      await loginWithGoogle();
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Google লগিন ব্যর্থ হয়েছে।');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    setLoading(true);
    setErrorMsg('');
    try {
      await logout();
      setSuccessMsg('সফলভাবে লগআউট হয়েছে।');
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'লগআউট করতে সমস্যা হয়েছে।');
    } finally {
      setLoading(false);
    }
  };

  const consoleAuthProvidersUrl = `https://console.firebase.google.com/project/${firebaseProjectId}/authentication/providers`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <div className="w-full max-w-md rounded-3xl bg-white p-5 sm:p-6 shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto space-y-4">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3.5">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0F2922] text-emerald-300">
              {mode === 'register' ? (
                <UserPlus className="h-5 w-5" aria-hidden="true" />
              ) : mode === 'reset' ? (
                <KeyRound className="h-5 w-5" aria-hidden="true" />
              ) : (
                <LogIn className="h-5 w-5" aria-hidden="true" />
              )}
            </div>
            <div>
              <h3 id="auth-modal-title" className="text-base sm:text-lg font-bold text-slate-900">
                {mode === 'login'
                  ? 'ম্যানুয়াল লগইন'
                  : mode === 'register'
                    ? 'নতুন অ্যাকাউন্ট (সাইন আপ)'
                    : 'পাসওয়ার্ড রিসেট'}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                <Smartphone className="h-3.5 w-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                <span>Android ও Web উভয় অ্যাপে একই আইডিতে ক্লাউড সিঙ্ক</span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-700 shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Active Signed-In Session Card */}
        {user && (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-bold text-emerald-950 truncate">
                  লগিনকৃত: {accountMeta?.displayName || user.displayName || 'শিক্ষক অ্যাকাউন্ট'}
                </p>
                <p className="text-[11px] text-emerald-800 font-mono truncate">
                  আইডি: {accountMeta?.loginId || user.email || user.uid.slice(0, 10)}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 rounded-lg bg-white border border-emerald-200 px-2 py-1 text-[10px] font-bold text-emerald-800 shrink-0">
                <Cloud className="h-3 w-3" aria-hidden="true" />
                <span>
                  {syncState === 'offline'
                    ? 'অফলাইন'
                    : syncState === 'syncing'
                      ? 'সিঙ্ক হচ্ছে'
                      : 'সিঙ্কড'}
                </span>
              </span>
            </div>

            {lastSyncedAt && (
              <p className="text-[11px] text-emerald-800/80">
                সর্বশেষ ক্লাউড সিঙ্ক:{' '}
                {new Date(lastSyncedAt).toLocaleTimeString('bn-BD', {
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            )}

            <div className="flex flex-wrap gap-2">
              {onOpenDashboard && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenDashboard();
                  }}
                  className="flex-1 min-h-[38px] rounded-xl bg-[#0F2922] px-3 text-xs font-semibold text-white hover:bg-emerald-900"
                >
                  অ্যাকাউন্ট ও ব্যাকআপ
                </button>
              )}
              <button
                type="button"
                disabled={loading}
                onClick={() => void handleLogout()}
                className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-white px-3.5 text-xs font-semibold text-rose-700 hover:bg-rose-50 disabled:opacity-60"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span>লগআউট</span>
              </button>
            </div>
          </div>
        )}

        {/* Mode Switch Tabs */}
        <div
          role="tablist"
          aria-label="লগইন ও সাইন আপ মোড"
          className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'login'}
            onClick={() => switchMode('login')}
            className={`min-h-[40px] rounded-lg text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-1.5 ${
              mode === 'login'
                ? 'bg-[#0F2922] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
            <span>লগইন</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'register'}
            onClick={() => switchMode('register')}
            className={`min-h-[40px] rounded-lg text-xs sm:text-sm font-bold transition-colors flex items-center justify-center gap-1.5 ${
              mode === 'register'
                ? 'bg-[#0F2922] text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>নতুন সাইন আপ</span>
          </button>
        </div>

        {errorMsg && (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-xs text-rose-900 flex items-start gap-2">
            <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1.5">
              <p className="font-medium leading-relaxed">{errorMsg}</p>
              {emailPasswordDisabledInConsole && (
                <a
                  href={consoleAuthProvidersUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-800 font-semibold hover:underline"
                >
                  <span>Firebase Console-এ Email/Password চালু করুন</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>
        )}

        {successMsg && (
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-900 flex items-start gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="font-medium leading-relaxed">{successMsg}</p>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  শিক্ষকের পূর্ণ নাম
                </label>
                <input
                  type="text"
                  required
                  minLength={1}
                  maxLength={150}
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  placeholder="যেমন: জুলফিকার রহমান"
                  className="w-full h-11 rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">পদবি</label>
                  <input
                    type="text"
                    maxLength={100}
                    value={designation}
                    onChange={(e) => setDesignation(e.target.value)}
                    placeholder="সহকারী শিক্ষক"
                    className="w-full h-11 rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    বিদ্যালয়ের নাম
                  </label>
                  <input
                    type="text"
                    maxLength={200}
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    placeholder="যেমন: ৮২ নং কোলা সপ্রাবি"
                    className="w-full h-11 rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              ইউজার আইডি / মোবাইল নম্বর / ইমেইল
            </label>
            <input
              type="text"
              required
              minLength={2}
              maxLength={120}
              autoComplete="username"
              value={loginId}
              onChange={(e) => setLoginId(e.target.value)}
              placeholder="যেমন: 01767792249 বা zulfikar82 বা email@gmail.com"
              className="w-full h-11 rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
            />
          </div>

          {mode !== 'reset' && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-semibold text-slate-700">
                  পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => switchMode('reset')}
                    className="text-[11px] font-semibold text-emerald-700 hover:underline"
                  >
                    পাসওয়ার্ড ভুলে গেছেন?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="******"
                  className="w-full h-11 rounded-xl border border-slate-200 pl-3.5 pr-11 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? 'পাসওয়ার্ড লুকান' : 'পাসওয়ার্ড দেখুন'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
          )}

          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  পাসওয়ার্ড নিশ্চিত করুন
                </label>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="আবার পাসওয়ার্ড দিন"
                  className="w-full h-11 rounded-xl border border-slate-200 px-3.5 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
                />
              </div>

              <label className="flex items-start gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={importCurrentLocalData}
                  onChange={(e) => setImportCurrentLocalData(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-700"
                />
                <span className="leading-relaxed">
                  এই ডিভাইসে থাকা শিক্ষার্থী ও পরীক্ষার নম্বর নতুন অ্যাকাউন্টে যুক্ত করুন
                </span>
              </label>
            </>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#0F2922] px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-900 disabled:opacity-60 transition-colors"
          >
            {mode === 'login' ? (
              <LogIn className="h-4 w-4" aria-hidden="true" />
            ) : mode === 'register' ? (
              <UserPlus className="h-4 w-4" aria-hidden="true" />
            ) : (
              <KeyRound className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {loading
                ? 'অপেক্ষা করুন...'
                : mode === 'login'
                  ? 'লগইন করুন'
                  : mode === 'register'
                    ? 'সাইন আপ সম্পন্ন করুন'
                    : 'রিসেট লিংক পাঠান'}
            </span>
          </button>

          {mode === 'reset' && (
            <button
              type="button"
              onClick={() => switchMode('login')}
              className="w-full min-h-[40px] rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              লগইনে ফিরে যান
            </button>
          )}
        </form>

        {!isNativeAndroid && mode !== 'reset' && (
          <>
            <div className="relative flex items-center py-0.5">
              <div className="flex-grow border-t border-slate-200" />
              <span className="mx-3 shrink text-[11px] font-medium text-slate-400">অথবা</span>
              <div className="flex-grow border-t border-slate-200" />
            </div>

            <button
              type="button"
              disabled={loading}
              onClick={() => void handleGoogleSignIn()}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-60 transition-colors"
            >
              <ShieldCheck className="h-4 w-4 text-emerald-700" aria-hidden="true" />
              <span>ওয়েবে Google অ্যাকাউন্ট দিয়ে লগইন</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
};
