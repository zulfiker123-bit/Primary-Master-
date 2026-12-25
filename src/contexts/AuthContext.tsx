import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { Capacitor } from '@capacitor/core';
import {
  browserPopupRedirectResolver,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  User,
} from 'firebase/auth';
import { DEFAULT_PROFILE } from '../data/curriculum';
import { auth } from '../firebase';
import {
  activateAuthenticatedWorkspace,
  CloudSyncState,
  detachCloudSyncListener,
  handleNetworkOnlineRecovery,
  subscribeCloudSyncState,
  switchToGuestWorkspace,
  updateUserAccountMetadata,
  UserAccountMeta,
} from '../services/cloudSync';
import { TeacherProfile } from '../types';

export const ADMIN_EMAIL = 'zulfikerhossain278@gmail.com';
const SYNTHETIC_AUTH_DOMAIN = 'primarymaster.app';

const BN_TO_EN_DIGITS: Record<string, string> = {
  '০': '0',
  '১': '1',
  '২': '2',
  '৩': '3',
  '৪': '4',
  '৫': '5',
  '৬': '6',
  '৭': '7',
  '৮': '8',
  '৯': '9',
};

function toAsciiDigits(input: string): string {
  return input.replace(/[০-৯]/g, (ch) => BN_TO_EN_DIGITS[ch] ?? ch);
}

function hashUnicodeString(input: string): string {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

export function normalizeLoginIdToAuthEmail(rawLoginId: string): {
  email: string;
  displayLoginId: string;
  isRealEmail: boolean;
} {
  const trimmed = rawLoginId.trim();
  const ascii = toAsciiDigits(trimmed).toLowerCase();

  if (ascii.includes('@')) {
    return {
      email: ascii,
      displayLoginId: trimmed,
      isRealEmail: true,
    };
  }

  const slug = ascii.replace(/[^a-z0-9._-]/g, '');
  const safeLocalPart =
    slug.length >= 2 ? slug.slice(0, 64) : `teacher_${hashUnicodeString(ascii)}`;

  return {
    email: `${safeLocalPart}@${SYNTHETIC_AUTH_DOMAIN}`,
    displayLoginId: trimmed,
    isRealEmail: false,
  };
}

function readCurrentLocalProfile(): TeacherProfile {
  try {
    const raw = window.localStorage.getItem('teacher_profile_data');
    if (raw) {
      return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
    }
  } catch {
    // ignore storage errors
  }
  return { ...DEFAULT_PROFILE };
}

function getAuthErrorCode(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    return String((error as { code?: unknown }).code || '');
  }
  return '';
}

function mapFirebaseAuthError(
  error: unknown,
  provider: 'google' | 'password' = 'password'
): {
  message: string;
  emailPasswordDisabled: boolean;
} {
  const code = getAuthErrorCode(error);
  const currentHost =
    typeof window !== 'undefined' && window.location?.hostname
      ? window.location.hostname
      : '';

  switch (code) {
    case 'auth/operation-not-allowed':
      if (provider === 'google') {
        return {
          message:
            'Firebase Console-এ Google Sign-In চালু করা নেই। Authentication → Sign-in method থেকে Google Enable করুন।',
          emailPasswordDisabled: false,
        };
      }
      return {
        message:
          'Firebase Console-এ Email/Password লগইন চালু করা নেই। নিচের লিংক থেকে Enable করুন।',
        emailPasswordDisabled: true,
      };
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return {
        message: 'ইউজার আইডি বা পাসওয়ার্ড সঠিক নয়। আবার যাচাই করে চেষ্টা করুন।',
        emailPasswordDisabled: false,
      };
    case 'auth/email-already-in-use':
      return {
        message:
          'এই ইউজার আইডি / মোবাইল / ইমেইল দিয়ে আগেই অ্যাকাউন্ট খোলা আছে। অনুগ্রহ করে লগইন করুন।',
        emailPasswordDisabled: false,
      };
    case 'auth/weak-password':
      return {
        message: 'পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।',
        emailPasswordDisabled: false,
      };
    case 'auth/invalid-email':
      return {
        message: 'সঠিক ইউজার আইডি, মোবাইল নম্বর বা ইমেইল ঠিকানা লিখুন।',
        emailPasswordDisabled: false,
      };
    case 'auth/too-many-requests':
      return {
        message: 'অনেকবার ভুল চেষ্টা হয়েছে। কিছুক্ষণ অপেক্ষা করে আবার চেষ্টা করুন।',
        emailPasswordDisabled: false,
      };
    case 'auth/network-request-failed':
      return {
        message: 'ইন্টারনেট সংযোগ পাওয়া যাচ্ছে না। নেট চালু করে আবার চেষ্টা করুন।',
        emailPasswordDisabled: false,
      };
    case 'auth/popup-closed-by-user':
      return {
        message: 'Google লগইন পপআপ বন্ধ করা হয়েছে।',
        emailPasswordDisabled: false,
      };
    case 'auth/cancelled-popup-request':
      return {
        message: 'আগের Google লগইন অনুরোধ বাতিল হয়েছে। আবার চেষ্টা করুন।',
        emailPasswordDisabled: false,
      };
    case 'auth/popup-blocked':
      return {
        message:
          'ব্রাউজারে পপআপ ব্লক করা আছে। পপআপ অনুমতি দিন অথবা ম্যানুয়াল আইডি দিয়ে লগইন করুন।',
        emailPasswordDisabled: false,
      };
    case 'auth/unauthorized-domain':
      return {
        message: `এই ডোমেইনটি (${currentHost || 'বর্তমান ডোমেইন'}) Firebase Authorized Domains-এ যুক্ত নেই। Firebase Console → Authentication → Settings → Authorized domains-এ এটি যোগ করুন।`,
        emailPasswordDisabled: false,
      };
    case 'auth/argument-error':
      return {
        message:
          'Google লগইন সেটআপে সমস্যা পাওয়া গেছে। অনুগ্রহ করে পেজটি রিফ্রেশ করে আবার চেষ্টা করুন।',
        emailPasswordDisabled: false,
      };
    case 'auth/operation-not-supported-in-this-environment':
    case 'auth/web-storage-unsupported':
      return {
        message:
          'এই ব্রাউজার পরিবেশে Google পপআপ লগইন সমর্থিত নয়। অনুগ্রহ করে Chrome/Safari-তে খুলুন অথবা ম্যানুয়াল আইডি ও পাসওয়ার্ড ব্যবহার করুন।',
        emailPasswordDisabled: false,
      };
    default:
      return {
        message:
          error instanceof Error && error.message
            ? error.message
            : 'অ্যাকাউন্ট যাচাই করতে সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।',
        emailPasswordDisabled: false,
      };
  }
}

export interface RegisterWithIdPasswordInput {
  loginId: string;
  password: string;
  displayName: string;
  schoolName?: string;
  designation?: string;
  importCurrentLocalData?: boolean;
}

interface AuthContextValue {
  user: User | null;
  accountMeta: UserAccountMeta | null;
  authReady: boolean;
  isAdmin: boolean;
  adminEmail: string;
  isNativeAndroid: boolean;
  syncState: CloudSyncState;
  lastSyncedAt: number | null;
  pendingSyncCount: number;
  emailPasswordDisabledInConsole: boolean;
  clearEmailPasswordWarning: () => void;
  loginWithIdPassword: (loginId: string, password: string) => Promise<void>;
  registerWithIdPassword: (input: RegisterWithIdPasswordInput) => Promise<void>;
  resetPassword: (loginId: string) => Promise<string>;
  loginWithGoogle: () => Promise<void>;
  syncProfileMeta: (profile: TeacherProfile) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [accountMeta, setAccountMeta] = useState<UserAccountMeta | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [syncState, setSyncState] = useState<CloudSyncState>('idle');
  const [lastSyncedAt, setLastSyncedAt] = useState<number | null>(null);
  const [pendingSyncCount, setPendingSyncCount] = useState(0);
  const [emailPasswordDisabledInConsole, setEmailPasswordDisabledInConsole] = useState(false);
  const explicitAuthActionInFlightRef = useRef(false);

  const isNativeAndroid =
    typeof window !== 'undefined' &&
    Capacitor.isNativePlatform() &&
    Capacitor.getPlatform() === 'android';

  useEffect(() => {
    return subscribeCloudSyncState((state, syncedAt, pendingCount) => {
      setSyncState(state);
      setLastSyncedAt(syncedAt);
      setPendingSyncCount(pendingCount);
    });
  }, []);

  useEffect(() => {
    let active = true;
    const unsubscribe = onAuthStateChanged(auth, async (nextUser) => {
      if (!active) return;
      setUser(nextUser);

      if (!nextUser) {
        setAccountMeta(null);
        detachCloudSyncListener();
        setAuthReady(true);
        return;
      }

      if (!explicitAuthActionInFlightRef.current) {
        try {
          const meta = await activateAuthenticatedWorkspace(nextUser);
          if (active) {
            setAccountMeta(meta);
          }
        } catch (err) {
          console.warn('Workspace activation deferred:', err);
        }
      }

      if (active) {
        setAuthReady(true);
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    const onOnline = () => {
      void handleNetworkOnlineRecovery(auth.currentUser);
    };
    window.addEventListener('online', onOnline);
    return () => window.removeEventListener('online', onOnline);
  }, []);

  const clearEmailPasswordWarning = useCallback(() => {
    setEmailPasswordDisabledInConsole(false);
  }, []);

  const loginWithIdPassword = useCallback(async (loginId: string, password: string) => {
    const trimmed = loginId.trim();
    if (trimmed.length < 2) {
      throw new Error('অন্তত ২ অক্ষরের ইউজার আইডি, মোবাইল নম্বর বা ইমেইল লিখুন।');
    }
    if (password.length < 6) {
      throw new Error('পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।');
    }

    const { email, displayLoginId } = normalizeLoginIdToAuthEmail(trimmed);
    setEmailPasswordDisabledInConsole(false);
    explicitAuthActionInFlightRef.current = true;
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      const meta = await activateAuthenticatedWorkspace(cred.user, {
        loginId: displayLoginId,
      });
      setUser(cred.user);
      setAccountMeta(meta);
    } catch (err) {
      const mapped = mapFirebaseAuthError(err, 'password');
      if (mapped.emailPasswordDisabled) {
        setEmailPasswordDisabledInConsole(true);
      }
      throw new Error(mapped.message);
    } finally {
      explicitAuthActionInFlightRef.current = false;
    }
  }, []);

  const registerWithIdPassword = useCallback(async (input: RegisterWithIdPasswordInput) => {
    const trimmedId = input.loginId.trim();
    const trimmedName = input.displayName.trim();
    if (trimmedId.length < 2) {
      throw new Error('অন্তত ২ অক্ষরের ইউজার আইডি, মোবাইল নম্বর বা ইমেইল লিখুন।');
    }
    if (trimmedName.length < 1) {
      throw new Error('শিক্ষকের পূর্ণ নাম লিখুন।');
    }
    if (input.password.length < 6) {
      throw new Error('পাসওয়ার্ড অন্তত ৬ অক্ষরের হতে হবে।');
    }

    const { email, displayLoginId } = normalizeLoginIdToAuthEmail(trimmedId);
    setEmailPasswordDisabledInConsole(false);
    explicitAuthActionInFlightRef.current = true;
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, input.password);
      await updateProfile(cred.user, { displayName: trimmedName }).catch(() => {});

      const baseProfile = readCurrentLocalProfile();
      const initialProfileOverride: TeacherProfile = {
        ...baseProfile,
        name: trimmedName,
        school: input.schoolName?.trim() || baseProfile.school,
        designation: input.designation?.trim() || baseProfile.designation,
        phone:
          /^(\+?88)?0?1[3-9]\d{8}$/.test(toAsciiDigits(trimmedId).replace(/\s|-/g, ''))
            ? trimmedId
            : baseProfile.phone,
      };

      const meta = await activateAuthenticatedWorkspace(cred.user, {
        isBrandNewRegistration: true,
        importCurrentGuestData: Boolean(input.importCurrentLocalData),
        initialProfileOverride,
        loginId: displayLoginId,
      });
      setUser(cred.user);
      setAccountMeta(meta);
    } catch (err) {
      const mapped = mapFirebaseAuthError(err, 'password');
      if (mapped.emailPasswordDisabled) {
        setEmailPasswordDisabledInConsole(true);
      }
      throw new Error(mapped.message);
    } finally {
      explicitAuthActionInFlightRef.current = false;
    }
  }, []);

  const resetPassword = useCallback(async (loginId: string): Promise<string> => {
    const { email, isRealEmail } = normalizeLoginIdToAuthEmail(loginId);
    if (!isRealEmail) {
      throw new Error(
        'পাসওয়ার্ড রিসেট লিংক কেবল প্রকৃত ইমেইল ঠিকানায় পাঠানো যায়। মোবাইল বা কাস্টম আইডির ক্ষেত্রে নতুন সাইন আপ ব্যবহার করুন।'
      );
    }
    try {
      await sendPasswordResetEmail(auth, email);
      return `${email} ঠিকানায় পাসওয়ার্ড রিসেট লিংক পাঠানো হয়েছে। ইনবক্স বা Spam ফোল্ডার দেখুন।`;
    } catch (err) {
      const mapped = mapFirebaseAuthError(err);
      throw new Error(mapped.message);
    }
  }, []);

  const loginWithGoogle = useCallback(async () => {
    if (isNativeAndroid) {
      throw new Error(
        'Android অ্যাপে Google পপআপের পরিবর্তে উপরের ম্যানুয়াল সাইন আপ ও লগইন (ইউজার আইডি / মোবাইল / ইমেইল ও পাসওয়ার্ড) ব্যবহার করুন।'
      );
    }

    explicitAuthActionInFlightRef.current = true;
    try {
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      const cred = await signInWithPopup(auth, provider, browserPopupRedirectResolver);
      const meta = await activateAuthenticatedWorkspace(cred.user, {
        loginId: cred.user.email || cred.user.uid,
      });
      setUser(cred.user);
      setAccountMeta(meta);
    } catch (err) {
      const mapped = mapFirebaseAuthError(err, 'google');
      throw new Error(mapped.message);
    } finally {
      explicitAuthActionInFlightRef.current = false;
    }
  }, [isNativeAndroid]);

  const syncProfileMeta = useCallback(
    async (profile: TeacherProfile) => {
      const current = auth.currentUser;
      if (!current) return;
      await updateUserAccountMetadata(current.uid, profile, accountMeta?.loginId);
      setAccountMeta((prev) =>
        prev
          ? {
              ...prev,
              displayName: profile.name || prev.displayName,
              schoolName: profile.school || prev.schoolName,
              designation: profile.designation || prev.designation,
            }
          : prev
      );
    },
    [accountMeta?.loginId]
  );

  const logout = useCallback(async () => {
    explicitAuthActionInFlightRef.current = true;
    try {
      await switchToGuestWorkspace();
      await signOut(auth);
      setUser(null);
      setAccountMeta(null);
    } finally {
      explicitAuthActionInFlightRef.current = false;
    }
  }, []);

  const isAdmin =
    Boolean(user?.email && user.email.toLowerCase() === ADMIN_EMAIL && user.emailVerified) ||
    accountMeta?.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        accountMeta,
        authReady,
        isAdmin,
        adminEmail: ADMIN_EMAIL,
        isNativeAndroid,
        syncState,
        lastSyncedAt,
        pendingSyncCount,
        emailPasswordDisabledInConsole,
        clearEmailPasswordWarning,
        loginWithIdPassword,
        registerWithIdPassword,
        resetPassword,
        loginWithGoogle,
        syncProfileMeta,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
