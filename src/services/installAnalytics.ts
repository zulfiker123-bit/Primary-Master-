import {
  collection,
  doc,
  getDocs,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { APP_VERSION } from '../utils/appUpdater';
import { idbGetItem, idbSetItem } from '../utils/phoneStorage';

export type InstallPlatform = 'android' | 'ios' | 'desktop' | 'other';
export type InstallMode = 'pwa' | 'browser';

export interface AppInstallRecordSummary {
  deviceId: string;
  platform: InstallPlatform;
  installMode: InstallMode;
  isPwaInstalled: boolean;
  appVersion: string;
  hasAccount: boolean;
  lastActiveMs: number;
  createdAtMs: number;
}

export interface RegisteredTeacherSummary {
  uid: string;
  loginId: string;
  displayName: string;
  schoolName: string;
  designation: string;
  role: 'teacher' | 'admin';
  updatedAtMs: number;
}

export interface PlatformBreakdownItem {
  platform: InstallPlatform;
  label: string;
  totalDevices: number;
  pwaInstalls: number;
}

export interface AdminInstallStats {
  totalDevices: number;
  totalPwaInstalls: number;
  browserOnlyDevices: number;
  activeLast24h: number;
  activeLast7d: number;
  registeredTeachersCount: number;
  platformBreakdown: PlatformBreakdownItem[];
  recentDevices: AppInstallRecordSummary[];
  registeredTeachers: RegisteredTeacherSummary[];
  fetchedAtMs: number;
}

const DEVICE_ID_KEY = 'pm_device_install_id_v1';
const PWA_INSTALLED_FLAG_KEY = 'pm_pwa_installed_flag_v1';
const DOC_REGISTERED_KEY = 'pm_install_doc_registered_v1';
const LAST_HEARTBEAT_KEY = 'pm_install_last_heartbeat_ms_v1';
const HEARTBEAT_MIN_INTERVAL_MS = 15 * 60 * 1000;

function isTransientError(error: unknown): boolean {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return true;
  }
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code?: unknown }).code || '').toLowerCase()
      : '';
  const msg = error instanceof Error ? error.message.toLowerCase() : String(error).toLowerCase();
  return (
    code === 'unavailable' ||
    code === 'failed-precondition' ||
    code === 'deadline-exceeded' ||
    code === 'aborted' ||
    msg.includes('offline') ||
    msg.includes('network') ||
    msg.includes('unavailable') ||
    msg.includes('failed to fetch')
  );
}

function generateDeviceId(): string {
  const bytes = new Uint8Array(12);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  return `dev_${hex}`;
}

export async function getOrCreateDeviceId(): Promise<string> {
  if (typeof window === 'undefined') return 'dev_ssr_fallback_0001';

  let existing: string | null = null;
  try {
    existing = window.localStorage.getItem(DEVICE_ID_KEY);
  } catch {
    existing = null;
  }

  if (!existing) {
    try {
      existing = await idbGetItem(DEVICE_ID_KEY);
    } catch {
      existing = null;
    }
  }

  if (existing && /^[a-zA-Z0-9_-]{8,64}$/.test(existing)) {
    try {
      window.localStorage.setItem(DEVICE_ID_KEY, existing);
    } catch {
      // ignore quota
    }
    return existing;
  }

  const nextId = generateDeviceId();
  try {
    window.localStorage.setItem(DEVICE_ID_KEY, nextId);
  } catch {
    // ignore quota
  }
  try {
    await idbSetItem(DEVICE_ID_KEY, nextId);
  } catch {
    // ignore idb
  }
  return nextId;
}

export function detectStandalonePwaNow(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(display-mode: standalone)').matches ||
    window.matchMedia('(display-mode: minimal-ui)').matches ||
    window.matchMedia('(display-mode: fullscreen)').matches ||
    (window.navigator as unknown as { standalone?: boolean }).standalone === true
  );
}

export function detectClientPlatform(): InstallPlatform {
  if (typeof window === 'undefined') return 'other';
  const ua = window.navigator.userAgent.toLowerCase();
  if (/android/.test(ua)) return 'android';
  if (/iphone|ipad|ipod/.test(ua)) return 'ios';
  if (/windows|macintosh|linux|cros|x11/.test(ua)) return 'desktop';
  return 'other';
}

async function readPersistentPwaFlag(): Promise<boolean> {
  if (detectStandalonePwaNow()) {
    try {
      window.localStorage.setItem(PWA_INSTALLED_FLAG_KEY, '1');
      void idbSetItem(PWA_INSTALLED_FLAG_KEY, '1');
    } catch {
      // ignore
    }
    return true;
  }
  try {
    if (window.localStorage.getItem(PWA_INSTALLED_FLAG_KEY) === '1') {
      return true;
    }
    const idbVal = await idbGetItem(PWA_INSTALLED_FLAG_KEY);
    if (idbVal === '1') {
      window.localStorage.setItem(PWA_INSTALLED_FLAG_KEY, '1');
      return true;
    }
  } catch {
    // ignore
  }
  return false;
}

let inFlightSync = false;

export async function recordInstallOrHeartbeat(options?: {
  force?: boolean;
  forcePwaInstalled?: boolean;
}): Promise<void> {
  if (typeof window === 'undefined') return;
  if (typeof navigator !== 'undefined' && !navigator.onLine) return;
  if (inFlightSync) return;

  if (options?.forcePwaInstalled) {
    try {
      window.localStorage.setItem(PWA_INSTALLED_FLAG_KEY, '1');
      void idbSetItem(PWA_INSTALLED_FLAG_KEY, '1');
    } catch {
      // ignore
    }
  }

  const now = Date.now();
  if (!options?.force && !options?.forcePwaInstalled) {
    try {
      const last = Number(window.localStorage.getItem(LAST_HEARTBEAT_KEY) || '0');
      if (now - last < HEARTBEAT_MIN_INTERVAL_MS) {
        return;
      }
    } catch {
      // ignore
    }
  }

  inFlightSync = true;
  try {
    const deviceId = await getOrCreateDeviceId();
    const isStandalone = detectStandalonePwaNow();
    const isPwaInstalled = Boolean(options?.forcePwaInstalled) || (await readPersistentPwaFlag());
    const installMode: InstallMode = isStandalone ? 'pwa' : 'browser';
    const platform = detectClientPlatform();
    const appVersion = String(APP_VERSION || '4.1.5').slice(0, 32);
    const currentUid = auth.currentUser?.uid || '';

    const docRef = doc(db, 'appInstalls', deviceId);
    const docPath = `appInstalls/${deviceId}`;

    let alreadyRegistered = false;
    try {
      alreadyRegistered = window.localStorage.getItem(DOC_REGISTERED_KEY) === '1';
      if (!alreadyRegistered) {
        alreadyRegistered = (await idbGetItem(DOC_REGISTERED_KEY)) === '1';
        if (alreadyRegistered) {
          window.localStorage.setItem(DOC_REGISTERED_KEY, '1');
        }
      }
    } catch {
      alreadyRegistered = false;
    }

    const writeAsCreate = async () => {
      await setDoc(docRef, {
        deviceId,
        platform,
        installMode,
        isPwaInstalled,
        appVersion,
        uid: currentUid,
        createdAt: serverTimestamp(),
        lastActiveAt: serverTimestamp(),
      });
    };

    const writeAsUpdate = async () => {
      const patch: Record<string, unknown> = {
        platform,
        installMode,
        isPwaInstalled,
        appVersion,
        lastActiveAt: serverTimestamp(),
      };
      if (currentUid) {
        patch.uid = currentUid;
      }
      await updateDoc(docRef, patch);
    };

    try {
      if (alreadyRegistered) {
        try {
          await writeAsUpdate();
        } catch (err) {
          const code =
            typeof err === 'object' && err !== null && 'code' in err
              ? String((err as { code?: unknown }).code)
              : '';
          if (code === 'not-found') {
            await writeAsCreate();
          } else {
            throw err;
          }
        }
      } else {
        try {
          await writeAsCreate();
        } catch (err) {
          const code =
            typeof err === 'object' && err !== null && 'code' in err
              ? String((err as { code?: unknown }).code)
              : '';
          if (code === 'permission-denied') {
            await writeAsUpdate();
          } else {
            throw err;
          }
        }
      }

      try {
        window.localStorage.setItem(DOC_REGISTERED_KEY, '1');
        window.localStorage.setItem(LAST_HEARTBEAT_KEY, String(now));
        void idbSetItem(DOC_REGISTERED_KEY, '1');
      } catch {
        // ignore
      }
    } catch (err) {
      if (isTransientError(err)) {
        return;
      }
      console.warn('Install telemetry sync skipped:', docPath, err);
    }
  } finally {
    inFlightSync = false;
  }
}

export async function markPwaInstalledInAnalytics(): Promise<void> {
  await recordInstallOrHeartbeat({ force: true, forcePwaInstalled: true });
}

let analyticsInitialized = false;

export function initInstallAnalytics(): void {
  if (analyticsInitialized || typeof window === 'undefined') return;
  analyticsInitialized = true;

  window.setTimeout(() => {
    void recordInstallOrHeartbeat();
  }, 2000);

  window.addEventListener('online', () => {
    void recordInstallOrHeartbeat({ force: true });
  });

  window.addEventListener('appinstalled', () => {
    void markPwaInstalledInAnalytics();
  });

  window.addEventListener('pwa-app-installed', () => {
    void markPwaInstalledInAnalytics();
  });
}

function timestampToMs(val: unknown): number {
  if (val instanceof Timestamp) {
    return val.toMillis();
  }
  if (
    val &&
    typeof val === 'object' &&
    'toMillis' in val &&
    typeof (val as { toMillis?: unknown }).toMillis === 'function'
  ) {
    return (val as { toMillis: () => number }).toMillis();
  }
  return 0;
}

const PLATFORM_LABELS: Record<InstallPlatform, string> = {
  android: 'Android মোবাইল / ট্যাব',
  desktop: 'পিসি / ল্যাপটপ (Desktop)',
  ios: 'iPhone / iPad (iOS)',
  other: 'অন্যান্য ডিভাইস',
};

export async function fetchAdminInstallStats(): Promise<AdminInstallStats> {
  const installsPath = 'appInstalls';
  const usersPath = 'users';

  let installDocs;
  try {
    installDocs = await getDocs(collection(db, 'appInstalls'));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, installsPath);
  }

  let userDocs;
  try {
    userDocs = await getDocs(collection(db, 'users'));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, usersPath);
  }

  const now = Date.now();
  const oneDayMs = 24 * 60 * 60 * 1000;
  const sevenDaysMs = 7 * oneDayMs;

  let totalPwaInstalls = 0;
  let activeLast24h = 0;
  let activeLast7d = 0;

  const platformBuckets: Record<InstallPlatform, { totalDevices: number; pwaInstalls: number }> = {
    android: { totalDevices: 0, pwaInstalls: 0 },
    desktop: { totalDevices: 0, pwaInstalls: 0 },
    ios: { totalDevices: 0, pwaInstalls: 0 },
    other: { totalDevices: 0, pwaInstalls: 0 },
  };

  const devices: AppInstallRecordSummary[] = [];

  installDocs.forEach((docSnap) => {
    const raw = docSnap.data() as Record<string, unknown>;
    const platformRaw = String(raw.platform || 'other') as InstallPlatform;
    const platform: InstallPlatform =
      platformRaw in platformBuckets ? platformRaw : 'other';
    const isPwaInstalled = raw.isPwaInstalled === true;
    const installMode: InstallMode = raw.installMode === 'pwa' ? 'pwa' : 'browser';
    const lastActiveMs = timestampToMs(raw.lastActiveAt);
    const createdAtMs = timestampToMs(raw.createdAt);

    platformBuckets[platform].totalDevices += 1;
    if (isPwaInstalled) {
      totalPwaInstalls += 1;
      platformBuckets[platform].pwaInstalls += 1;
    }

    if (lastActiveMs > 0) {
      if (now - lastActiveMs <= oneDayMs) activeLast24h += 1;
      if (now - lastActiveMs <= sevenDaysMs) activeLast7d += 1;
    }

    devices.push({
      deviceId: String(raw.deviceId || docSnap.id),
      platform,
      installMode,
      isPwaInstalled,
      appVersion: String(raw.appVersion || '—'),
      hasAccount: Boolean(raw.uid),
      lastActiveMs,
      createdAtMs,
    });
  });

  devices.sort((a, b) => b.lastActiveMs - a.lastActiveMs);

  const teachers: RegisteredTeacherSummary[] = [];
  userDocs.forEach((docSnap) => {
    const raw = docSnap.data() as Record<string, unknown>;
    teachers.push({
      uid: String(raw.uid || docSnap.id),
      loginId: String(raw.loginId || ''),
      displayName: String(raw.displayName || 'শিক্ষক'),
      schoolName: String(raw.schoolName || ''),
      designation: String(raw.designation || 'সহকারী শিক্ষক'),
      role: raw.role === 'admin' ? 'admin' : 'teacher',
      updatedAtMs: timestampToMs(raw.updatedAt) || timestampToMs(raw.createdAt),
    });
  });
  teachers.sort((a, b) => b.updatedAtMs - a.updatedAtMs);

  const platformBreakdown: PlatformBreakdownItem[] = (
    ['android', 'desktop', 'ios', 'other'] as InstallPlatform[]
  ).map((platform) => ({
    platform,
    label: PLATFORM_LABELS[platform],
    totalDevices: platformBuckets[platform].totalDevices,
    pwaInstalls: platformBuckets[platform].pwaInstalls,
  }));

  return {
    totalDevices: devices.length,
    totalPwaInstalls,
    browserOnlyDevices: Math.max(0, devices.length - totalPwaInstalls),
    activeLast24h,
    activeLast7d,
    registeredTeachersCount: teachers.length,
    platformBreakdown,
    recentDevices: devices.slice(0, 15),
    registeredTeachers: teachers.slice(0, 15),
    fetchedAtMs: now,
  };
}
