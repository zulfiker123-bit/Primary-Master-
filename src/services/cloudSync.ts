import { User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Unsubscribe,
  updateDoc,
  where,
} from 'firebase/firestore';
import { DEFAULT_PROFILE, INITIAL_NOTICES } from '../data/curriculum';
import { DEFAULT_FEATURE_SETTINGS } from '../data/featureSettings';
import { auth, db, handleFirestoreError, OperationType } from '../firebase';
import { FeatureSettings, ManagedModuleKey, NoticeItem, TeacherProfile } from '../types';
import { idbDeleteItems, idbGetItem, idbSetItem } from '../utils/phoneStorage';

export const SYNCED_DATASET_KEYS = [
  'teacher_profile_data',
  'app_notices_v1',
  'app_feature_settings_v1',
  'last_seen_notices_count',
  'students_list_v1',
  'evaluation_records_v1',
  'monthly_fln_records_v1',
  'custom_portals_v1',
  'print_preferences_v1',
  'continuous_attendance_records_v1',
  'school_routine_data_v1',
  'school_portal_data_v1',
  'last_backup_at',
] as const;

export type SyncedDatasetKey = (typeof SYNCED_DATASET_KEYS)[number];

const LEGACY_REMOVED_DATASET_KEYS = [
  'teacher_forum_v1',
  'custom_lesson_plans_v1',
  'custom_lesson_plans_deleted_v1',
  'custom_questions_v1',
  'custom_questions_deleted_v1',
  'custom_book_notes_v1',
  'edu_videos_v1',
  'nctb_completed_parts_v1',
  'datewise_lp_overrides_v1',
  'annual_lp_selected_year_v1',
  'lesson_reminder_prefs_v1',
  'last_seen_lesson_reminder_date_v1',
  'custom_daily_stories_v1',
  'read_daily_stories_v1',
  'cocurricular_progress_v1',
  'school_club_members_v1',
  'school_club_activity_logs_v1',
  'english_learning_learned_v1',
] as const;

const TRANSIENT_SEED_FLAGS = [
  'annual_lp_seeded_v3',
  'lp_sessions_4435_compacted_v1',
  'custom_lesson_plans_deleted_v1',
  'rich_qb_seeded_v4',
  'rich_qb_compacted_v5',
  'custom_questions_deleted_v1',
  'default_profile_zulfikar_v1',
  ...LEGACY_REMOVED_DATASET_KEYS,
];

const ACTIVE_UID_STORAGE_KEY = 'pm_active_sync_uid';
const MAX_FIRESTORE_PAYLOAD_BYTES = 780_000;

export interface UserAccountMeta {
  uid: string;
  loginId: string;
  displayName: string;
  schoolName?: string;
  designation?: string;
  role: 'teacher' | 'admin';
}

export type CloudSyncState = 'idle' | 'syncing' | 'synced' | 'offline' | 'error';

const syncStateListeners = new Set<
  (state: CloudSyncState, lastSyncedAt: number | null, pendingCount: number) => void
>();
let currentSyncState: CloudSyncState = 'idle';
let lastSyncedTimestamp: number | null = null;
let currentPendingCount = 0;

function notifySyncListeners() {
  syncStateListeners.forEach((cb) =>
    cb(currentSyncState, lastSyncedTimestamp, currentPendingCount)
  );
}

function setCloudSyncState(state: CloudSyncState, syncedAt?: number) {
  currentSyncState = state;
  if (syncedAt) {
    lastSyncedTimestamp = syncedAt;
  }
  notifySyncListeners();
}

export function subscribeCloudSyncState(
  cb: (state: CloudSyncState, lastSyncedAt: number | null, pendingCount: number) => void
): () => void {
  syncStateListeners.add(cb);
  cb(currentSyncState, lastSyncedTimestamp, currentPendingCount);
  return () => {
    syncStateListeners.delete(cb);
  };
}

function isSyncedDatasetKey(key: string): key is SyncedDatasetKey {
  return (SYNCED_DATASET_KEYS as readonly string[]).includes(key);
}

function isTransientNetworkError(error: unknown): boolean {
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

function logFirestoreIssue(
  error: unknown,
  operationType: OperationType,
  path: string | null
): void {
  const errInfo = {
    error: error instanceof Error ? error.message : String(error),
    operationType,
    path,
    userId: auth.currentUser?.uid || null,
  };
  console.error('Firestore Sync Error: ', JSON.stringify(errInfo));
}

/**
 * Recursively strips `undefined` so Firestore writes never fail on optional properties.
 */
function stripUndefined<T>(input: T): T {
  if (Array.isArray(input)) {
    return input.map((item) => stripUndefined(item)) as unknown as T;
  }
  if (input && typeof input === 'object') {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(input as Record<string, unknown>)) {
      if (v !== undefined) {
        out[k] = stripUndefined(v);
      }
    }
    return out as T;
  }
  return input;
}

function getUtf8ByteSize(val: unknown): number {
  const str = JSON.stringify(val) || '';
  return new TextEncoder().encode(str).length;
}

function prepareCloudPayload(key: SyncedDatasetKey, rawValue: unknown): unknown | null {
  const clean = stripUndefined(rawValue);
  const bytes = getUtf8ByteSize(clean);
  if (bytes <= MAX_FIRESTORE_PAYLOAD_BYTES) {
    return clean;
  }

  return null;
}

// ==================== Persistent Offline Outbox & Cached Meta ====================

function getPendingOutboxStorageKey(uid: string): string {
  return `pm_pending_sync_outbox::${uid}`;
}

function getAccountMetaStorageKey(uid: string): string {
  return `pm_account_meta::${uid}`;
}

function readPendingOutbox(uid: string): Record<string, number> {
  if (!uid || uid === 'guest' || typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(getPendingOutboxStorageKey(uid));
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const clean: Record<string, number> = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (isSyncedDatasetKey(k) && typeof v === 'number') {
        clean[k] = v;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

function writePendingOutbox(uid: string, outbox: Record<string, number>): void {
  if (!uid || uid === 'guest' || typeof window === 'undefined') return;
  const serialized = JSON.stringify(outbox);
  const storageKey = getPendingOutboxStorageKey(uid);
  try {
    if (Object.keys(outbox).length === 0) {
      window.localStorage.removeItem(storageKey);
    } else {
      window.localStorage.setItem(storageKey, serialized);
    }
  } catch {
    // ignore quota error
  }
  void idbSetItem(storageKey, serialized);
  if (uid === activeCloudUid) {
    currentPendingCount = Object.keys(outbox).length;
    notifySyncListeners();
  }
}

async function hydratePendingOutbox(uid: string): Promise<Record<string, number>> {
  const localOutbox = readPendingOutbox(uid);
  const storageKey = getPendingOutboxStorageKey(uid);
  try {
    const idbRaw = await idbGetItem(storageKey);
    if (idbRaw) {
      const idbParsed = JSON.parse(idbRaw) as Record<string, number>;
      if (idbParsed && typeof idbParsed === 'object') {
        const merged: Record<string, number> = { ...localOutbox };
        for (const [k, v] of Object.entries(idbParsed)) {
          if (isSyncedDatasetKey(k) && typeof v === 'number') {
            merged[k] = Math.max(merged[k] || 0, v);
          }
        }
        writePendingOutbox(uid, merged);
        return merged;
      }
    }
  } catch {
    // ignore
  }
  currentPendingCount = Object.keys(localOutbox).length;
  notifySyncListeners();
  return localOutbox;
}

function markPendingOutboxKey(uid: string, key: SyncedDatasetKey): void {
  if (!uid || uid === 'guest') return;
  const outbox = readPendingOutbox(uid);
  outbox[key] = Date.now();
  writePendingOutbox(uid, outbox);
}

function clearPendingOutboxKey(uid: string, key: SyncedDatasetKey): void {
  if (!uid || uid === 'guest') return;
  const outbox = readPendingOutbox(uid);
  if (key in outbox) {
    delete outbox[key];
    writePendingOutbox(uid, outbox);
  }
}

export function getPendingOfflineSyncCount(uid?: string): number {
  const targetUid = uid || activeCloudUid || getActiveSyncUid();
  if (!targetUid || targetUid === 'guest') return 0;
  return Object.keys(readPendingOutbox(targetUid)).length;
}

function saveCachedAccountMeta(meta: UserAccountMeta): void {
  if (typeof window === 'undefined') return;
  const serialized = JSON.stringify(meta);
  const key = getAccountMetaStorageKey(meta.uid);
  try {
    window.localStorage.setItem(key, serialized);
  } catch {
    // ignore
  }
  void idbSetItem(key, serialized);
}

export async function readCachedAccountMeta(user: User): Promise<UserAccountMeta> {
  const key = getAccountMetaStorageKey(user.uid);
  try {
    const raw = window.localStorage.getItem(key) || (await idbGetItem(key));
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<UserAccountMeta>;
      if (parsed && parsed.uid === user.uid) {
        return {
          uid: user.uid,
          loginId: String(parsed.loginId || user.email || user.uid),
          displayName: String(parsed.displayName || user.displayName || 'শিক্ষক'),
          schoolName: parsed.schoolName || '',
          designation: parsed.designation || 'সহকারী শিক্ষক',
          role: parsed.role === 'admin' ? 'admin' : 'teacher',
        };
      }
    }
  } catch {
    // ignore
  }
  const localProfile = readLocalJson('teacher_profile_data') as Partial<TeacherProfile> | null;
  return {
    uid: user.uid,
    loginId: user.email || user.uid,
    displayName: localProfile?.name || user.displayName || 'শিক্ষক',
    schoolName: localProfile?.school || '',
    designation: localProfile?.designation || 'সহকারী শিক্ষক',
    role: 'teacher',
  };
}

// ==================== Local Vault Snapshots (Per-User Offline Isolation) ====================

export function getActiveSyncUid(): string {
  try {
    return window.localStorage.getItem(ACTIVE_UID_STORAGE_KEY) || 'guest';
  } catch {
    return 'guest';
  }
}

function setActiveSyncUid(uid: string) {
  try {
    window.localStorage.setItem(ACTIVE_UID_STORAGE_KEY, uid);
  } catch {
    // ignore
  }
}

export async function saveUserLocalVault(uid: string): Promise<void> {
  const snapshot: Record<string, string> = {};
  for (const key of SYNCED_DATASET_KEYS) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        snapshot[key] = raw;
      }
    } catch {
      // ignore
    }
  }
  await idbSetItem(`user_vault::${uid}`, JSON.stringify(snapshot));
}

export async function clearActiveWorkspaceKeys(): Promise<void> {
  const allToRemove = [...SYNCED_DATASET_KEYS, ...TRANSIENT_SEED_FLAGS];
  for (const key of allToRemove) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // ignore
    }
  }
  await idbDeleteItems(allToRemove);
  for (const key of SYNCED_DATASET_KEYS) {
    window.dispatchEvent(new CustomEvent('local-storage-sync', { detail: { key } }));
  }
}

export async function restoreUserLocalVault(uid: string): Promise<boolean> {
  const rawVault = await idbGetItem(`user_vault::${uid}`);
  if (!rawVault) return false;
  try {
    const parsed = JSON.parse(rawVault) as Record<string, string>;
    for (const [key, serialized] of Object.entries(parsed)) {
      if (!isSyncedDatasetKey(key) || typeof serialized !== 'string') continue;
      try {
        window.localStorage.setItem(key, serialized);
        await idbSetItem(key, serialized);
        window.dispatchEvent(new CustomEvent('local-storage-sync', { detail: { key } }));
      } catch {
        // ignore quota error
      }
    }
    return true;
  } catch {
    return false;
  }
}

function readLocalJson(key: SyncedDatasetKey): unknown | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

async function readLocalJsonWithIdbFallback(key: SyncedDatasetKey): Promise<unknown | null> {
  const fromLs = readLocalJson(key);
  if (fromLs !== null) return fromLs;
  try {
    const raw = await idbGetItem(key);
    return raw !== null ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function applyRemoteDatasetToLocal(key: SyncedDatasetKey, remoteData: unknown): void {
  // Never overwrite local offline changes that haven't synced to cloud yet
  if (activeCloudUid && key in readPendingOutbox(activeCloudUid)) {
    return;
  }

  // Handle custom-only compact payload for large seed banks
  let finalValue = remoteData;
  if (
    remoteData &&
    typeof remoteData === 'object' &&
    !Array.isArray(remoteData) &&
    (remoteData as { __customOnly?: boolean }).__customOnly === true
  ) {
    const customItems = Array.isArray((remoteData as { items?: unknown[] }).items)
      ? (remoteData as { items: unknown[] }).items
      : [];
    const currentLocal = readLocalJson(key);
    if (Array.isArray(currentLocal) && customItems.length > 0) {
      const existingIds = new Set(
        currentLocal.map((i) => (i as { id?: string })?.id).filter(Boolean)
      );
      const merged = [
        ...customItems.filter((i) => !existingIds.has((i as { id?: string })?.id)),
        ...currentLocal,
      ];
      finalValue = merged;
    } else if (customItems.length === 0) {
      return;
    } else {
      finalValue = customItems;
    }
  }

  const serialized = JSON.stringify(finalValue);
  try {
    const currentRaw = window.localStorage.getItem(key);
    if (currentRaw === serialized) return;
    window.localStorage.setItem(key, serialized);
  } catch {
    // ignore quota error
  }
  void idbSetItem(key, serialized);
  window.dispatchEvent(new CustomEvent('local-storage-sync', { detail: { key } }));
}

const OBSOLETE_NOTICE_KEYWORDS = [
  'পাঠ পরিকল্পনা',
  'প্রশ্ন ব্যাংক',
  'প্রশ্ন সাজেশন',
  'প্রশ্নপত্র',
  'দৈনিক গল্প',
  'গল্প ও সৃজনশীল',
  'সহপাঠ্যক্রম',
  'ক্লাব কার্যক্রম',
  'পাঠ্যবই নোট',
  'ইংরেজি শিখি',
  'ভিডিও ক্লাস',
  'v2.6',
  'v3.',
];

function isObsoleteSeedNotice(notice: Partial<NoticeItem>): boolean {
  const combined = `${notice.title || ''} ${notice.summary || ''} ${notice.body || ''}`;
  if (OBSOLETE_NOTICE_KEYWORDS.some((kw) => combined.includes(kw))) {
    return true;
  }
  const dateText = notice.date || '';
  if (dateText.includes('২০২৪') || dateText.includes('২০২৫')) {
    return true;
  }
  return false;
}

function writeMigratedLocalDataset(key: SyncedDatasetKey, value: unknown): void {
  const serialized = JSON.stringify(value);
  try {
    window.localStorage.setItem(key, serialized);
  } catch {
    // ignore quota error
  }
  void idbSetItem(key, serialized);
  window.dispatchEvent(new CustomEvent('local-storage-sync', { detail: { key } }));
}

/**
 * Upgrades legacy account datasets (old feature toggles, obsolete default notices,
 * old sample profile, and removed module keys) cleanly without touching real user data.
 */
export async function migrateLegacyWorkspaceData(pushUid?: string | null): Promise<void> {
  if (typeof window === 'undefined') return;

  // 1. Purge removed-feature keys from localStorage & IndexedDB
  for (const oldKey of LEGACY_REMOVED_DATASET_KEYS) {
    try {
      window.localStorage.removeItem(oldKey);
    } catch {
      // ignore
    }
  }
  await idbDeleteItems([...LEGACY_REMOVED_DATASET_KEYS]).catch(() => {});

  // 2. Sanitize app_feature_settings_v1 so removed modules are dropped and new admin modules are active
  const rawFeatures = readLocalJson('app_feature_settings_v1');
  if (rawFeatures && typeof rawFeatures === 'object' && !Array.isArray(rawFeatures)) {
    const parsed = rawFeatures as Partial<FeatureSettings> & {
      enabledModules?: Record<string, unknown>;
    };
    const rawEnabled: Record<string, unknown> =
      parsed.enabledModules && typeof parsed.enabledModules === 'object'
        ? (parsed.enabledModules as Record<string, unknown>)
        : {};
    const validModuleKeys = Object.keys(
      DEFAULT_FEATURE_SETTINGS.enabledModules
    ) as ManagedModuleKey[];
    const cleanedModules = { ...DEFAULT_FEATURE_SETTINGS.enabledModules };
    let changed = false;

    for (const k of validModuleKeys) {
      if (typeof rawEnabled[k] === 'boolean') {
        cleanedModules[k] = rawEnabled[k] as boolean;
      } else {
        changed = true;
      }
    }
    for (const existingKey of Object.keys(rawEnabled)) {
      if (!(existingKey in DEFAULT_FEATURE_SETTINGS.enabledModules)) {
        changed = true;
      }
    }
    if (parsed.showHeroVisual !== false) {
      changed = true;
    }

    if (changed) {
      const nextSettings: FeatureSettings = {
        showNoticeTicker: parsed.showNoticeTicker !== false,
        tickerLabel:
          typeof parsed.tickerLabel === 'string' && parsed.tickerLabel.trim()
            ? parsed.tickerLabel
            : DEFAULT_FEATURE_SETTINGS.tickerLabel,
        showHeroVisual: false,
        showDeveloperSpotlight: parsed.showDeveloperSpotlight !== false,
        apkDownloadUrl: typeof parsed.apkDownloadUrl === 'string' ? parsed.apkDownloadUrl : '',
        enabledModules: cleanedModules,
      };
      writeMigratedLocalDataset('app_feature_settings_v1', nextSettings);
      if (pushUid && pushUid !== 'guest') {
        void pushDatasetToCloud(pushUid, 'app_feature_settings_v1', nextSettings);
      }
    }
  }

  // 3. Refresh legacy default notices (`n-1`..`n-4` or obsolete-module announcements) while keeping custom notices
  const rawNotices = readLocalJson('app_notices_v1');
  if (Array.isArray(rawNotices)) {
    const seedById = new Map(INITIAL_NOTICES.map((n) => [n.id, n]));
    let changed = false;
    const cleanedCustom: NoticeItem[] = [];

    for (const item of rawNotices) {
      if (!item || typeof item !== 'object') {
        changed = true;
        continue;
      }
      const notice = item as NoticeItem;
      const seedMatch = seedById.get(notice.id);
      if (seedMatch) {
        if (isObsoleteSeedNotice(notice) && notice.title !== seedMatch.title) {
          changed = true;
          cleanedCustom.push(seedMatch);
        } else {
          cleanedCustom.push(notice);
        }
      } else if (isObsoleteSeedNotice(notice)) {
        changed = true;
      } else {
        cleanedCustom.push(notice);
      }
    }

    // Ensure any missing current default notices exist if obsolete ones were removed
    if (changed) {
      const presentIds = new Set(cleanedCustom.map((n) => n.id));
      for (const seed of INITIAL_NOTICES) {
        if (!presentIds.has(seed.id)) {
          cleanedCustom.push(seed);
        }
      }
      writeMigratedLocalDataset('app_notices_v1', cleanedCustom);
      if (pushUid && pushUid !== 'guest') {
        void pushDatasetToCloud(pushUid, 'app_notices_v1', cleanedCustom);
      }
    }
  }

  // 4. Replace legacy sample profile if the account still had old placeholder values
  const rawProfile = readLocalJson('teacher_profile_data');
  if (rawProfile && typeof rawProfile === 'object' && !Array.isArray(rawProfile)) {
    const prof = rawProfile as Partial<TeacherProfile>;
    const isOldSample =
      (prof.name || '').includes('আখতার হোসেন') ||
      prof.school === 'আদর্শ সরকারি প্রাথমিক বিদ্যালয়' ||
      prof.upazila === 'সেনবাগ' ||
      prof.district === 'নোয়াখালী' ||
      prof.phone === '01700000000';

    if (isOldSample) {
      writeMigratedLocalDataset('teacher_profile_data', DEFAULT_PROFILE);
      if (pushUid && pushUid !== 'guest') {
        void pushDatasetToCloud(pushUid, 'teacher_profile_data', DEFAULT_PROFILE);
      }
    } else if (!prof.villagePost) {
      const patched = { ...DEFAULT_PROFILE, ...prof, villagePost: DEFAULT_PROFILE.villagePost };
      writeMigratedLocalDataset('teacher_profile_data', patched);
    }
  }
}

// ==================== Firestore Account & Dataset Operations ====================

export async function ensureUserAccountDoc(
  user: User,
  overrides?: {
    loginId?: string;
    displayName?: string;
    schoolName?: string;
    designation?: string;
  }
): Promise<UserAccountMeta> {
  const userDocPath = `users/${user.uid}`;
  const userRef = doc(db, 'users', user.uid);

  try {
    const snap = await getDoc(userRef);
    if (snap.exists()) {
      const existing = snap.data() as Partial<UserAccountMeta>;
      const meta: UserAccountMeta = {
        uid: user.uid,
        loginId: String(
          existing.loginId || overrides?.loginId || user.email || user.uid
        ).slice(0, 120),
        displayName: String(
          existing.displayName || overrides?.displayName || user.displayName || 'শিক্ষক'
        ).slice(0, 150),
        schoolName: existing.schoolName || overrides?.schoolName || '',
        designation: existing.designation || overrides?.designation || 'সহকারী শিক্ষক',
        role: existing.role === 'admin' ? 'admin' : 'teacher',
      };
      saveCachedAccountMeta(meta);
      return meta;
    }

    const fallbackLoginId = (overrides?.loginId || user.email || user.uid)
      .trim()
      .slice(0, 120);
    const displayName = (
      overrides?.displayName ||
      user.displayName ||
      fallbackLoginId.split('@')[0] ||
      'শিক্ষক'
    )
      .trim()
      .slice(0, 150);
    const schoolName = (overrides?.schoolName || '').trim().slice(0, 200);
    const designation = (overrides?.designation || 'সহকারী শিক্ষক').trim().slice(0, 100);

    const payload = {
      uid: user.uid,
      loginId:
        fallbackLoginId.length >= 2 ? fallbackLoginId : `user_${user.uid.slice(0, 8)}`,
      displayName: displayName.length >= 1 ? displayName : 'শিক্ষক',
      schoolName,
      designation,
      role: 'teacher' as const,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    await setDoc(userRef, payload);

    const createdMeta: UserAccountMeta = {
      uid: user.uid,
      loginId: payload.loginId,
      displayName: payload.displayName,
      schoolName: payload.schoolName,
      designation: payload.designation,
      role: 'teacher',
    };
    saveCachedAccountMeta(createdMeta);
    return createdMeta;
  } catch (error) {
    if (isTransientNetworkError(error)) {
      return readCachedAccountMeta(user);
    }
    handleFirestoreError(error, OperationType.WRITE, userDocPath);
  }
}

export async function updateUserAccountMetadata(
  uid: string,
  profile: TeacherProfile,
  loginId?: string
): Promise<void> {
  const userDocPath = `users/${uid}`;
  const userRef = doc(db, 'users', uid);
  const safeDisplayName = ((profile.name || '').trim() || 'শিক্ষক').slice(0, 150);
  const safeSchoolName = (profile.school || '').trim().slice(0, 200);
  const safeDesignation = (profile.designation || 'সহকারী শিক্ষক').trim().slice(0, 100);
  const safeLoginId = loginId && loginId.trim().length >= 2 ? loginId.trim().slice(0, 120) : undefined;

  if (auth.currentUser?.uid === uid) {
    saveCachedAccountMeta({
      uid,
      loginId: safeLoginId || auth.currentUser.email || uid,
      displayName: safeDisplayName,
      schoolName: safeSchoolName,
      designation: safeDesignation,
      role: 'teacher',
    });
  }

  try {
    const updatePayload: Record<string, unknown> = {
      displayName: safeDisplayName,
      schoolName: safeSchoolName,
      designation: safeDesignation,
      updatedAt: serverTimestamp(),
    };
    if (safeLoginId) {
      updatePayload.loginId = safeLoginId;
    }
    await updateDoc(userRef, updatePayload);
  } catch (error) {
    const code =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code?: unknown }).code || '')
        : '';
    if (code === 'not-found' && auth.currentUser?.uid === uid) {
      try {
        await ensureUserAccountDoc(auth.currentUser, {
          loginId: safeLoginId,
          displayName: safeDisplayName,
          schoolName: safeSchoolName,
          designation: safeDesignation,
        });
      } catch (innerErr) {
        logFirestoreIssue(innerErr, OperationType.WRITE, userDocPath);
      }
      return;
    }
    if (isTransientNetworkError(error)) {
      return;
    }
    logFirestoreIssue(error, OperationType.UPDATE, userDocPath);
  }
}

export async function pushDatasetToCloud(
  uid: string,
  key: SyncedDatasetKey,
  value: unknown
): Promise<boolean> {
  if (!uid || uid === 'guest') return false;

  const prepared = prepareCloudPayload(key, value);
  if (prepared === null) {
    clearPendingOutboxKey(uid, key);
    return true;
  }

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    markPendingOutboxKey(uid, key);
    setCloudSyncState('offline');
    return false;
  }

  const docPath = `users/${uid}/datasets/${key}`;
  setCloudSyncState('syncing');

  try {
    await setDoc(doc(db, 'users', uid, 'datasets', key), {
      uid,
      datasetKey: key,
      payload: { data: prepared },
      clientUpdatedMs: Date.now(),
      updatedAt: serverTimestamp(),
    });
    clearPendingOutboxKey(uid, key);
    if (uid === activeCloudUid) {
      void saveUserLocalVault(uid);
    }
    const remaining = getPendingOfflineSyncCount(uid);
    if (remaining === 0) {
      setCloudSyncState('synced', Date.now());
    }
    return true;
  } catch (error) {
    if (isTransientNetworkError(error)) {
      markPendingOutboxKey(uid, key);
      setCloudSyncState('offline');
      return false;
    }
    const code =
      typeof error === 'object' && error !== null && 'code' in error
        ? String((error as { code?: unknown }).code || '')
        : '';
    if (code === 'permission-denied' || code === 'invalid-argument') {
      clearPendingOutboxKey(uid, key);
    }
    logFirestoreIssue(error, OperationType.WRITE, docPath);
    setCloudSyncState('error');
    return false;
  }
}

// ==================== Active Session Sync Manager ====================

let activeCloudUid: string | null = null;
let unsubscribeDatasets: Unsubscribe | null = null;
let pendingBootstrapUser: User | null = null;
let pendingBootstrapOptions:
  | {
      isBrandNewRegistration?: boolean;
      importCurrentGuestData?: boolean;
      initialProfileOverride?: TeacherProfile;
      loginId?: string;
    }
  | undefined;
let recoveryInFlight = false;

const pendingWrites = new Map<SyncedDatasetKey, { value: unknown; timer: number }>();

export function detachCloudSyncListener(): void {
  if (unsubscribeDatasets) {
    unsubscribeDatasets();
    unsubscribeDatasets = null;
  }
  activeCloudUid = null;
  pendingBootstrapUser = null;
  pendingBootstrapOptions = undefined;
  currentPendingCount = 0;
  notifySyncListeners();
}

async function flushPendingOutboxForUid(uid: string): Promise<void> {
  if (!uid || uid === 'guest') return;
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    setCloudSyncState('offline');
    return;
  }

  const outbox = readPendingOutbox(uid);
  const keys = Object.keys(outbox).filter(isSyncedDatasetKey);
  if (keys.length === 0) return;

  setCloudSyncState('syncing');
  for (const key of keys) {
    const val = await readLocalJsonWithIdbFallback(key);
    if (val === null) {
      clearPendingOutboxKey(uid, key);
      continue;
    }
    await pushDatasetToCloud(uid, key, val);
  }
}

export async function flushPendingCloudSync(): Promise<void> {
  const uid = activeCloudUid;
  if (!uid || uid === 'guest') {
    pendingWrites.clear();
    return;
  }

  const entries = Array.from(pendingWrites.entries());
  pendingWrites.clear();
  for (const [key, item] of entries) {
    window.clearTimeout(item.timer);
    markPendingOutboxKey(uid, key);
    if (typeof navigator === 'undefined' || navigator.onLine) {
      await pushDatasetToCloud(uid, key, item.value);
    }
  }

  if (typeof navigator !== 'undefined' && navigator.onLine) {
    await flushPendingOutboxForUid(uid);
  } else {
    setCloudSyncState('offline');
  }
}

export function scheduleCloudDatasetPush(key: string, value: unknown): void {
  if (!isSyncedDatasetKey(key)) return;
  const targetUid = activeCloudUid || getActiveSyncUid();
  if (!targetUid || targetUid === 'guest') return;

  // Persist pending marker IMMEDIATELY so offline edits survive tab/app close
  markPendingOutboxKey(targetUid, key);

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    setCloudSyncState('offline');
    return;
  }

  const existing = pendingWrites.get(key);
  if (existing) {
    window.clearTimeout(existing.timer);
  }
  const timer = window.setTimeout(() => {
    pendingWrites.delete(key);
    void pushDatasetToCloud(targetUid, key, value);
  }, 650);
  pendingWrites.set(key, { value, timer });
}

/**
 * Switches local workspace cleanly between users (or guest <-> user) and attaches
 * real-time Firestore dataset listener for the authenticated user.
 * Works offline seamlessly using local vault + persistent offline outbox.
 */
export async function activateAuthenticatedWorkspace(
  user: User,
  options?: {
    isBrandNewRegistration?: boolean;
    importCurrentGuestData?: boolean;
    initialProfileOverride?: TeacherProfile;
    loginId?: string;
  }
): Promise<UserAccountMeta> {
  const previousUid = getActiveSyncUid();

  // 0. Snapshot current guest data BEFORE clearing or switching workspace keys
  const guestImportSnapshot: Partial<Record<SyncedDatasetKey, unknown>> = {};
  if (options?.importCurrentGuestData) {
    for (const key of SYNCED_DATASET_KEYS) {
      const val = await readLocalJsonWithIdbFallback(key);
      if (val !== null) {
        guestImportSnapshot[key] = val;
      }
    }
  }

  // 1. If switching from another user/guest on this device, snapshot their local data first
  if (previousUid !== user.uid) {
    await flushPendingCloudSync();
    await saveUserLocalVault(previousUid);
  }

  // 2. Switch active local workspace to this user's vault immediately (works 100% offline!)
  if (previousUid !== user.uid) {
    await clearActiveWorkspaceKeys();
    await restoreUserLocalVault(user.uid);
    await migrateLegacyWorkspaceData();
    setActiveSyncUid(user.uid);
  }

  activeCloudUid = user.uid;
  await hydratePendingOutbox(user.uid);

  // 3. If currently offline at launch, use local vault + cached meta cleanly without error
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    pendingBootstrapUser = user;
    pendingBootstrapOptions = options;
    setCloudSyncState('offline');
    return readCachedAccountMeta(user);
  }

  // 4. Online: Ensure user document exists in Firestore BEFORE reading/writing subcollection
  pendingBootstrapUser = null;
  pendingBootstrapOptions = undefined;

  let accountMeta: UserAccountMeta;
  try {
    accountMeta = await ensureUserAccountDoc(user, {
      loginId: options?.loginId,
      displayName: options?.initialProfileOverride?.name,
      schoolName: options?.initialProfileOverride?.school,
      designation: options?.initialProfileOverride?.designation,
    });
  } catch (err) {
    logFirestoreIssue(err, OperationType.WRITE, `users/${user.uid}`);
    setCloudSyncState('error');
    return readCachedAccountMeta(user);
  }

  // 5. Push any pending offline edits from this device FIRST so they are never overwritten
  await flushPendingOutboxForUid(user.uid);

  // 6. Fetch all existing cloud datasets for this user
  const datasetsColPath = `users/${user.uid}/datasets`;
  const q = query(
    collection(db, 'users', user.uid, 'datasets'),
    where('uid', '==', user.uid)
  );

  let cloudDocsCount = 0;
  try {
    setCloudSyncState('syncing');
    const snap = await getDocs(q);
    cloudDocsCount = snap.size;
    snap.forEach((docSnap) => {
      const key = docSnap.id;
      if (!isSyncedDatasetKey(key)) return;
      const data = docSnap.data() as { payload?: { data?: unknown } };
      if (data?.payload && 'data' in data.payload) {
        applyRemoteDatasetToLocal(key, data.payload.data);
      }
    });
    await migrateLegacyWorkspaceData(user.uid);
    if (getPendingOfflineSyncCount(user.uid) === 0) {
      setCloudSyncState('synced', Date.now());
    }
  } catch (error) {
    if (isTransientNetworkError(error)) {
      pendingBootstrapUser = user;
      pendingBootstrapOptions = options;
      setCloudSyncState('offline');
      return accountMeta;
    }
    logFirestoreIssue(error, OperationType.LIST, datasetsColPath);
    setCloudSyncState('error');
    return accountMeta;
  }

  // 7. If brand new account OR cloud has zero datasets yet, seed initial profile & optional guest data
  if (cloudDocsCount === 0) {
    if (options?.importCurrentGuestData) {
      for (const [key, val] of Object.entries(guestImportSnapshot)) {
        if (!isSyncedDatasetKey(key)) continue;
        if (key === 'teacher_profile_data' && options.initialProfileOverride) {
          const mergedProfile = {
            ...(val as TeacherProfile),
            ...options.initialProfileOverride,
          };
          applyRemoteDatasetToLocal(key, mergedProfile);
          await pushDatasetToCloud(user.uid, key, mergedProfile);
        } else {
          applyRemoteDatasetToLocal(key, val);
          await pushDatasetToCloud(user.uid, key, val);
        }
      }
    } else if (options?.initialProfileOverride) {
      applyRemoteDatasetToLocal('teacher_profile_data', options.initialProfileOverride);
      await pushDatasetToCloud(
        user.uid,
        'teacher_profile_data',
        options.initialProfileOverride
      );
    }
  }

  // 8. Attach real-time Firestore listener so edits on any device reflect immediately
  if (unsubscribeDatasets) {
    unsubscribeDatasets();
  }
  unsubscribeDatasets = onSnapshot(
    q,
    (snapshot) => {
      snapshot.docChanges().forEach((change) => {
        if (change.type === 'added' || change.type === 'modified') {
          if (change.doc.metadata.hasPendingWrites) return;
          const key = change.doc.id;
          if (!isSyncedDatasetKey(key)) return;
          if (pendingWrites.has(key)) return;
          const data = docSnapData(change.doc);
          if (data?.payload && 'data' in data.payload) {
            applyRemoteDatasetToLocal(key, data.payload.data);
          }
        }
      });
      if (getPendingOfflineSyncCount(user.uid) === 0) {
        setCloudSyncState('synced', Date.now());
      }
    },
    (error) => {
      if (isTransientNetworkError(error)) {
        setCloudSyncState('offline');
        return;
      }
      logFirestoreIssue(error, OperationType.LIST, datasetsColPath);
      setCloudSyncState('error');
    }
  );

  // 10. Save updated local vault for this UID
  await saveUserLocalVault(user.uid);
  return accountMeta;
}

function docSnapData(docSnap: { data: () => unknown }): { payload?: { data?: unknown } } {
  return docSnap.data() as { payload?: { data?: unknown } };
}

/**
 * Automatically flushes queued offline edits & completes deferred cloud bootstrap
 * as soon as internet connectivity is restored.
 */
export async function handleNetworkOnlineRecovery(currentUser: User | null): Promise<void> {
  if (recoveryInFlight) return;
  if (typeof navigator !== 'undefined' && !navigator.onLine) return;

  recoveryInFlight = true;
  try {
    const targetUser = pendingBootstrapUser || currentUser;
    if (targetUser && (pendingBootstrapUser || !unsubscribeDatasets)) {
      await activateAuthenticatedWorkspace(targetUser, pendingBootstrapOptions);
      return;
    }

    if (activeCloudUid && activeCloudUid !== 'guest') {
      await flushPendingCloudSync();
    }
  } catch (err) {
    console.warn('Online recovery sync deferred:', err);
  } finally {
    recoveryInFlight = false;
  }
}

export async function switchToGuestWorkspace(): Promise<void> {
  const prevUid = getActiveSyncUid();
  await flushPendingCloudSync();
  detachCloudSyncListener();
  if (prevUid && prevUid !== 'guest') {
    await saveUserLocalVault(prevUid);
  }
  await clearActiveWorkspaceKeys();
  await restoreUserLocalVault('guest');
  setActiveSyncUid('guest');
  setCloudSyncState('idle');
}

export async function publishGlobalReleaseSignal(
  version: string,
  buildId: string,
  releaseNotes: string,
  forceReload = true
): Promise<void> {
  const path = 'appMeta/release';
  try {
    await setDoc(doc(db, 'appMeta', 'release'), {
      version: version.trim().slice(0, 32),
      buildId: buildId.trim().slice(0, 64),
      releaseNotes: releaseNotes.trim().slice(0, 500),
      forceReload,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
