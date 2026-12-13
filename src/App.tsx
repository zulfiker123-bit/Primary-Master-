import React, { Suspense, lazy, useState, useCallback, useEffect } from 'react';
import { AuthModal } from './components/AuthModal';
import { DashboardLoginGate } from './components/DashboardLoginGate';
import { Header } from './components/Header';
import { HomeDashboard } from './components/HomeDashboard';
import { DesktopLinkModal, ProfileModal } from './components/Modals';
import { LocalBackupModal } from './components/LocalBackupModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { UpdateBanner } from './components/UpdateBanner';
import { useAuth } from './contexts/AuthContext';
import { DEFAULT_PROFILE, INITIAL_NOTICES } from './data/curriculum';
import { DEFAULT_FEATURE_SETTINGS } from './data/featureSettings';
import { useLocalStorage } from './hooks/useLocalStorage';
import { migrateLegacyWorkspaceData } from './services/cloudSync';
import { FeatureSettings, NoticeItem, RouteKey, TeacherProfile } from './types';

// Lazy-loaded administrative feature chunks for ultra-fast initial load speed
const loadApplications = () => import('./pages/ApplicationsPage');
const loadMonthlyFln = () => import('./pages/MonthlyFlnPage');
const loadEvaluation = () => import('./pages/EvaluationPage');
const loadContinuousAttendance = () => import('./pages/ContinuousAttendancePage');
const loadSchoolRoutine = () => import('./pages/SchoolRoutinePage');
const loadSchoolPortal = () => import('./pages/SchoolPortalPage');
const loadCertificates = () => import('./pages/CertificatesPage');
const loadStudents = () => import('./pages/StudentsPage');
const loadNotices = () => import('./pages/NoticesPage');
const loadAdminDashboard = () => import('./pages/AdminDashboardPage');
const loadPortfolio = () => import('./pages/PortfolioPage');
const loadInfoPages = () => import('./pages/InfoPages');

type LazyModule<T extends React.ComponentType<any>> = { default: T };

function isDynamicImportError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err || '');
  return (
    msg.includes('Failed to fetch dynamically imported module') ||
    msg.includes('Importing a module script failed') ||
    msg.includes('Loading chunk') ||
    msg.includes('error loading dynamically imported module')
  );
}

function lazyWithRetry<T extends React.ComponentType<any>>(
  loader: () => Promise<LazyModule<T>>
): React.LazyExoticComponent<T> {
  return lazy(async () => {
    const retryDelays = [300, 800];
    let lastError: unknown;
    for (let attempt = 0; attempt <= retryDelays.length; attempt += 1) {
      try {
        return await loader();
      } catch (err) {
        lastError = err;
        if (!isDynamicImportError(err) || attempt === retryDelays.length) {
          break;
        }
        await new Promise((resolve) => window.setTimeout(resolve, retryDelays[attempt]));
      }
    }

    if (typeof window !== 'undefined' && isDynamicImportError(lastError)) {
      try {
        const key = 'pm_chunk_reload_guard';
        const lastReload = Number(window.sessionStorage.getItem(key) || '0');
        if (Date.now() - lastReload > 15000) {
          window.sessionStorage.setItem(key, String(Date.now()));
          window.location.reload();
          return new Promise<LazyModule<T>>(() => {});
        }
      } catch {
        // ignore storage access issues
      }
    }

    throw lastError;
  });
}

const ApplicationsPage = lazyWithRetry(loadApplications);
const MonthlyFlnPage = lazyWithRetry(loadMonthlyFln);
const EvaluationPage = lazyWithRetry(loadEvaluation);
const ContinuousAttendancePage = lazyWithRetry(loadContinuousAttendance);
const SchoolRoutinePage = lazyWithRetry(loadSchoolRoutine);
const SchoolPortalPage = lazyWithRetry(loadSchoolPortal);
const CertificatesPage = lazyWithRetry(loadCertificates);
const StudentsPage = lazyWithRetry(loadStudents);
const NoticesPage = lazyWithRetry(loadNotices);
const AdminDashboardPage = lazyWithRetry(loadAdminDashboard);
const PortfolioPage = lazyWithRetry(loadPortfolio);
const InfoPages = lazyWithRetry(loadInfoPages);

const PREFETCH_MAP: Partial<Record<RouteKey, () => Promise<unknown>>> = {
  applications: loadApplications,
  monthly_fln: loadMonthlyFln,
  evaluation: loadEvaluation,
  continuous_attendance: loadContinuousAttendance,
  school_routine: loadSchoolRoutine,
  school_portal: loadSchoolPortal,
  certificates: loadCertificates,
  students: loadStudents,
  notices: loadNotices,
  admin_dashboard: loadAdminDashboard,
  portfolio: loadPortfolio,
  about: loadInfoPages,
  contact: loadInfoPages,
  privacy_policy: loadInfoPages,
  terms: loadInfoPages,
  return_refund: loadInfoPages,
  delivery_policy: loadInfoPages,
  pricing: loadInfoPages,
};

function RouteSkeleton() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 pt-6 space-y-4">
      <div className="h-16 rounded-2xl bg-white border border-slate-200 animate-pulse" />
      <div className="h-64 rounded-2xl bg-white border border-slate-200 animate-pulse" />
    </div>
  );
}

export default function App() {
  const [route, setRoute] = useState<RouteKey>(() => {
    const raw = window.location.hash.replace('#', '') as RouteKey;
    return raw && (raw === 'home' || PREFETCH_MAP[raw]) ? raw : 'home';
  });

  const [profile, setProfile] = useLocalStorage<TeacherProfile>(
    'teacher_profile_data',
    DEFAULT_PROFILE
  );
  const [notices, setNotices] = useLocalStorage<NoticeItem[]>(
    'app_notices_v1',
    INITIAL_NOTICES
  );
  const [featureSettings, setFeatureSettings] = useLocalStorage<FeatureSettings>(
    'app_feature_settings_v1',
    DEFAULT_FEATURE_SETTINGS
  );
  const [seenNoticesCount, setSeenNoticesCount] = useLocalStorage<number>(
    'last_seen_notices_count',
    0
  );

  const { user, authReady, syncProfileMeta } = useAuth();
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [backupModalOpen, setBackupModalOpen] = useState(false);
  const [desktopModalOpen, setDesktopModalOpen] = useState(false);
  const [printReady, setPrintReady] = useState(false);

  const safeNotices = Array.isArray(notices) ? notices : INITIAL_NOTICES;
  const activeNoticesCount = safeNotices.filter((n) => n && n.isActive !== false).length;
  const unreadNotices = Math.max(0, activeNoticesCount - seenNoticesCount);

  const handleSaveProfile = useCallback(
    (nextProfile: TeacherProfile) => {
      setProfile(nextProfile);
      if (user) {
        void syncProfileMeta(nextProfile).catch(() => {});
      }
    },
    [setProfile, syncProfileMeta, user]
  );

  // One-time safe migration: replace previous sample defaults & legacy keys in localStorage
  useEffect(() => {
    void migrateLegacyWorkspaceData();
    if (user) return;
    try {
      const migrated = window.localStorage.getItem('default_profile_zulfikar_v1');
      if (migrated) return;

      const currentName = profile?.name || '';
      const isOldProfile =
        currentName.includes('আখতার হোসেন') ||
        profile?.school === 'আদর্শ সরকারি প্রাথমিক বিদ্যালয়' ||
        profile?.upazila === 'সেনবাগ' ||
        profile?.district === 'নোয়াখালী' ||
        profile?.phone === '01700000000';

      if (isOldProfile) {
        setProfile(DEFAULT_PROFILE);
      } else if (!profile?.villagePost) {
        setProfile({ ...DEFAULT_PROFILE, ...profile, villagePost: DEFAULT_PROFILE.villagePost });
      }

      const rawStudents = window.localStorage.getItem('students_list_v1');
      if (rawStudents) {
        const parsedStudents = JSON.parse(rawStudents);
        if (Array.isArray(parsedStudents)) {
          const updatedStudents = parsedStudents.map((s: { village?: string }) => {
            if (s?.village === 'ছাতারপাইয়া') return { ...s, village: 'কোলা' };
            if (s?.village === 'কানকিরহাট') return { ...s, village: 'মাড়িয়ালা' };
            return s;
          });
          window.localStorage.setItem('students_list_v1', JSON.stringify(updatedStudents));
        }
      }

      window.localStorage.setItem('default_profile_zulfikar_v1', '1');
    } catch {
      // Ignore storage errors safely
    }
  }, [profile, setProfile, user]);

  useEffect(() => {
    const onHashChange = () => {
      const raw = window.location.hash.replace('#', '') as RouteKey;
      setRoute(raw && (raw === 'home' || PREFETCH_MAP[raw]) ? raw : 'home');
      setPrintReady(false);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // In production, gently warm core lazy chunks during idle time without saturating connections
  useEffect(() => {
    if (!import.meta.env.PROD) return;
    const loaders = Object.values(PREFETCH_MAP).filter(Boolean) as Array<() => Promise<unknown>>;
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      for (const loader of loaders) {
        if (cancelled) break;
        await loader().catch(() => {});
        await new Promise((resolve) => window.setTimeout(resolve, 120));
      }
    }, 2000);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  const handleNavigate = useCallback((nextRoute: RouteKey) => {
    setPrintReady(false);
    setRoute(nextRoute);
    window.location.hash = nextRoute === 'home' ? '' : nextRoute;
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handlePrefetch = useCallback((target: RouteKey) => {
    const loader = PREFETCH_MAP[target];
    if (loader) {
      loader().catch(() => {});
    }
  }, []);

  const handleMarkAllRead = useCallback(() => {
    setSeenNoticesCount(activeNoticesCount);
  }, [activeNoticesCount, setSeenNoticesCount]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F4] text-slate-900">
      {!printReady && (
        <Header
          currentRoute={route}
          onNavigate={handleNavigate}
          onPrefetch={handlePrefetch}
          unreadNotices={unreadNotices}
          onOpenProfile={() => setProfileModalOpen(true)}
        />
      )}

      <main className="flex-1">
        {route === 'home' ? (
          <HomeDashboard
            profile={profile}
            notices={safeNotices}
            featureSettings={featureSettings}
            onNavigate={handleNavigate}
            onPrefetch={handlePrefetch}
            onOpenProfile={() => setProfileModalOpen(true)}
            onOpenBackup={() => setBackupModalOpen(true)}
            onOpenDesktop={() => setDesktopModalOpen(true)}
            onOpenAuth={(mode = 'login') => {
              setAuthModalMode(mode);
              setAuthModalOpen(true);
            }}
          />
        ) : (
          <Suspense fallback={<RouteSkeleton />}>
            {route === 'applications' && (
              <ApplicationsPage profile={profile} onNavigate={handleNavigate} />
            )}
            {route === 'monthly_fln' && (
              <MonthlyFlnPage profile={profile} onNavigate={handleNavigate} />
            )}
            {route === 'evaluation' && (
              <EvaluationPage profile={profile} onNavigate={handleNavigate} />
            )}
            {route === 'continuous_attendance' && (
              <ContinuousAttendancePage profile={profile} onNavigate={handleNavigate} />
            )}
            {route === 'school_routine' && (
              <SchoolRoutinePage profile={profile} onNavigate={handleNavigate} />
            )}
            {route === 'school_portal' && (
              <SchoolPortalPage profile={profile} onNavigate={handleNavigate} />
            )}
            {route === 'certificates' && (
              <CertificatesPage
                profile={profile}
                onNavigate={handleNavigate}
                printReady={printReady}
                onTogglePrintReady={() => setPrintReady((v) => !v)}
              />
            )}
            {route === 'students' && (
              <StudentsPage profile={profile} onNavigate={handleNavigate} />
            )}
            {route === 'notices' && (
              <NoticesPage
                notices={safeNotices}
                onNavigate={handleNavigate}
                onMarkAllRead={handleMarkAllRead}
              />
            )}
            {route === 'admin_dashboard' && (
              !authReady ? (
                <RouteSkeleton />
              ) : !user ? (
                <DashboardLoginGate onBackHome={() => handleNavigate('home')} />
              ) : (
                <AdminDashboardPage
                  profile={profile}
                  onSaveProfile={handleSaveProfile}
                  notices={safeNotices}
                  onUpdateNotices={setNotices}
                  featureSettings={featureSettings}
                  onUpdateFeatureSettings={setFeatureSettings}
                  onNavigate={handleNavigate}
                  onOpenAuth={(mode = 'login') => {
                    setAuthModalMode(mode);
                    setAuthModalOpen(true);
                  }}
                />
              )
            )}
            {route === 'portfolio' && <PortfolioPage onNavigate={handleNavigate} />}
            {(route === 'about' ||
              route === 'contact' ||
              route === 'privacy_policy' ||
              route === 'terms' ||
              route === 'return_refund' ||
              route === 'delivery_policy' ||
              route === 'pricing') && <InfoPages route={route} onNavigate={handleNavigate} />}
          </Suspense>
        )}
      </main>

      <ProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        profile={profile}
        onSave={handleSaveProfile}
      />

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authModalMode}
        onOpenDashboard={() => handleNavigate('admin_dashboard')}
      />

      <LocalBackupModal
        isOpen={backupModalOpen}
        onClose={() => setBackupModalOpen(false)}
      />

      <DesktopLinkModal
        isOpen={desktopModalOpen}
        onClose={() => setDesktopModalOpen(false)}
      />

      <UpdateBanner />
      <OfflineIndicator />
    </div>
  );
}
