import React, { useState, useEffect } from 'react';
import { Capacitor } from '@capacitor/core';
import { Share } from '@capacitor/share';
import { X, Check, Copy, ExternalLink, UserCheck, Monitor, Share2, Smartphone } from 'lucide-react';
import { TeacherProfile } from '../types';
import { DEFAULT_FEATURE_SETTINGS } from '../data/featureSettings';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: TeacherProfile;
  onSave: (profile: TeacherProfile) => void;
}

export const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  profile,
  onSave,
}) => {
  const [form, setForm] = useState<TeacherProfile>(profile);
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    setForm(profile);
  }, [profile, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(form);
    setSavedFeedback(true);
    setTimeout(() => {
      setSavedFeedback(false);
      onClose();
    }, 600);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl border border-slate-200 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <h3 id="profile-modal-title" className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <UserCheck className="h-5 w-5 text-blue-600" />
            <span>শিক্ষকের সাধারণ তথ্য</span>
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="text-xs text-slate-500 mb-4 leading-relaxed">
          আপনার তথ্য সম্পূর্ণ নিরাপদ। এটি কেবল আপনার ফোনের ডিফল্ট স্টোরেজে (IndexedDB ও লোকাল স্টোরেজ) সম্পূর্ণ অফলাইনে সংরক্ষিত থাকবে এবং মার্কশিট, এডমিট কার্ড, সিট প্লান ও সনদ ফর্মে স্বয়ংক্রিয়ভাবে পূরণ হবে।
        </p>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">শিক্ষকের নাম</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="আপনার নাম লিখুন"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">পদবি</label>
              <input
                type="text"
                required
                value={form.designation}
                onChange={(e) => setForm({ ...form, designation: e.target.value })}
                placeholder="যেমন: সহকারী শিক্ষক"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">মোবাইল নম্বর</label>
              <input
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="০১৭৬৭৭৯২২৪৯"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 tabular-nums focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">বিদ্যালয়ের নাম</label>
            <input
              type="text"
              required
              value={form.school}
              onChange={(e) => setForm({ ...form, school: e.target.value })}
              placeholder="আপনার বিদ্যালয়ের নাম"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">গ্রাম ও ডাকঘর</label>
            <input
              type="text"
              value={form.villagePost || ''}
              onChange={(e) => setForm({ ...form, villagePost: e.target.value })}
              placeholder="যেমন: কোলা, মাড়িয়ালা"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">উপজেলা</label>
              <input
                type="text"
                value={form.upazila}
                onChange={(e) => setForm({ ...form, upazila: e.target.value })}
                placeholder="আশাশুনি"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">জেলা</label>
              <input
                type="text"
                value={form.district}
                onChange={(e) => setForm({ ...form, district: e.target.value })}
                placeholder="সাতক্ষীরা"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              বাতিল
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              <Check className="h-4 w-4" />
              <span>{savedFeedback ? 'সংরক্ষিত হয়েছে' : 'সেভ করুন'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

interface DesktopModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FALLBACK_PUBLIC_APP_URL =
  'https://ais-pre-5y6graxufgsqaiii3oh6ft-251605963382.asia-northeast1.run.app';

export function getPublicAppShareUrl(): string {
  if (typeof window === 'undefined') return FALLBACK_PUBLIC_APP_URL;
  if (Capacitor.isNativePlatform()) return FALLBACK_PUBLIC_APP_URL;
  const { protocol, hostname, host } = window.location;
  if (
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    protocol === 'capacitor:' ||
    protocol === 'file:'
  ) {
    return FALLBACK_PUBLIC_APP_URL;
  }
  const normalizedHost = host.startsWith('ais-dev-')
    ? host.replace(/^ais-dev-/, 'ais-pre-')
    : host;
  return `${protocol}//${normalizedHost}`;
}

export function getAppApkShareUrl(): string {
  if (typeof window !== 'undefined') {
    try {
      const raw = window.localStorage.getItem('app_feature_settings_v1');
      if (raw) {
        const parsed = JSON.parse(raw) as { apkDownloadUrl?: string };
        if (parsed.apkDownloadUrl && parsed.apkDownloadUrl.trim()) {
          return parsed.apkDownloadUrl.trim();
        }
      }
    } catch {
      // ignore parse errors
    }
  }
  return DEFAULT_FEATURE_SETTINGS.apkDownloadUrl || '';
}

export async function copyTextSafely(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    try {
      const tempInput = document.createElement('input');
      tempInput.value = value;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      return true;
    } catch {
      return false;
    }
  }
}

export async function shareAppLinkNatively(
  title: string,
  text: string,
  url: string
): Promise<boolean> {
  if (Capacitor.isNativePlatform()) {
    try {
      await Share.share({ title, text, url, dialogTitle: title });
      return true;
    } catch {
      return false;
    }
  }
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url });
      return true;
    } catch {
      return false;
    }
  }
  return false;
}

export const DesktopLinkModal: React.FC<DesktopModalProps> = ({ isOpen, onClose }) => {
  const [copiedKey, setCopiedKey] = useState<'web' | 'apk' | null>(null);
  if (!isOpen) return null;

  const webUrl = getPublicAppShareUrl();
  const apkUrl = getAppApkShareUrl();

  const handleCopy = async (key: 'web' | 'apk', value: string) => {
    const ok = await copyTextSafely(value);
    if (ok) {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2200);
    }
  };

  const handleShare = async (key: 'web' | 'apk', url: string) => {
    const shared = await shareAppLinkNatively(
      'প্রাইমারি মাস্টার — পরীক্ষা ও সনদপত্র অ্যাপ',
      key === 'apk'
        ? 'প্রাইমারি মাস্টার অ্যান্ড্রয়েড APK ডাউনলোড ও ইনস্টল করুন:'
        : 'প্রাইমারি মাস্টার ওয়েব ও পিসি অ্যাপ খুলুন:',
      url
    );
    if (!shared) {
      await handleCopy(key, url);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="desktop-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl bg-white p-5 sm:p-6 shadow-xl border border-slate-200 max-h-[92vh] overflow-y-auto space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h3 id="desktop-modal-title" className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
            <Monitor className="h-5 w-5 text-emerald-700" />
            <span>পিসি লিংক ও অ্যাপ শেয়ার লিংক</span>
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="বন্ধ করুন"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 1. PC / Web App Link */}
        <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Monitor className="h-4 w-4 text-blue-600 shrink-0" />
            <span>পিসি ও ওয়েব অ্যাপ লিংক</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            ল্যাপটপ বা ডেস্কটপ কম্পিউটারে ব্রাউজার দিয়ে অ্যাপটি চালাতে বা অন্য শিক্ষকদের সাথে শেয়ার করতে এই লিংকটি ব্যবহার করুন:
          </p>
          <div className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white p-1.5">
            <input
              type="text"
              readOnly
              value={webUrl}
              onClick={(e) => e.currentTarget.select()}
              className="flex-1 min-w-0 bg-transparent px-2 py-1.5 text-xs font-mono text-slate-700 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => void handleCopy('web', webUrl)}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              {copiedKey === 'web' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedKey === 'web' ? 'কপি হয়েছে' : 'কপি'}</span>
            </button>
            <button
              type="button"
              onClick={() => void handleShare('web', webUrl)}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 whitespace-nowrap shrink-0"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>শেয়ার</span>
            </button>
          </div>
          <div className="flex justify-end">
            <a
              href={webUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
            >
              <span>নতুন ট্যাবে খুলুন</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* 2. Android APK Download & Share Link */}
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-4 space-y-2.5">
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-950">
            <Smartphone className="h-4 w-4 text-emerald-700 shrink-0" />
            <span>অ্যান্ড্রয়েড অ্যাপ (APK) শেয়ার লিংক</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            মোবাইলে সরাসরি অ্যান্ড্রয়েড APK ডাউনলোড বা সহকর্মীদের হোয়াটসঅ্যাপ/মেসেঞ্জারে পাঠাতে এই লিংকটি কপি বা শেয়ার করুন:
          </p>
          <div className="flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-white p-1.5">
            <input
              type="text"
              readOnly
              value={apkUrl}
              onClick={(e) => e.currentTarget.select()}
              className="flex-1 min-w-0 bg-transparent px-2 py-1.5 text-xs font-mono text-slate-700 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => void handleCopy('apk', apkUrl)}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-2.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              {copiedKey === 'apk' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copiedKey === 'apk' ? 'কপি হয়েছে' : 'কপি'}</span>
            </button>
            <button
              type="button"
              onClick={() => void handleShare('apk', apkUrl)}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-700 px-2.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800 whitespace-nowrap shrink-0"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>শেয়ার</span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-end pt-1">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            বন্ধ করুন
          </button>
        </div>
      </div>
    </div>
  );
};
