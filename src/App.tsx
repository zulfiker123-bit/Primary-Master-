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
import { DEFAULT_PROFILE } from './data/curriculum';
import { DEFAULT_FEATURE_SETTINGS } from './data/featureSettings';
import { useLocalStorage } from './hooks/useLocalStorage';
import { FeatureSettings, RouteKey, TeacherProfile } from './types';

const loadEvaluation = () => import('./pages/EvaluationPage');
const loadCertificates = () => import('./pages/CertificatesPage');
const loadStudents = () => import('./pages/StudentsPage');
const loadAdminDashboard = () => import('./pages/AdminDashboardPage');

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

const EvaluationPage = lazyWithRetry(loadEvaluation);
const CertificatesPage = lazyWithRetry(loadCertificates);
const StudentsPage = lazyWithRetry(loadStudents);
const AdminDashboardPage = lazyWithRetry(loadAdminDashboard);

const PREFETCH_MAP: Partial<Record<RouteKey, () => Promise<unknown>>> = {
  evaluation: loadEvaluation,
  certificates: loadCertificates,
  students: loadStudents,
  admin_dashboard: loadAdminDashboard,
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

  const [evalInitialTab, setEvalInitialTab] = useState<
    'mark_entry' | 'results' | 'merit' | 'marksheet'
  >('mark_entry');
  const [certInitialType, setCertInitialType] = useState<
    'general' | 'testimonial' | 'tc'
  >('general');
  const [studentsInitialView, setStudentsInitialView] = useState<
    'register' | 'admit_cards' | 'seat_plan'
  >('register');

  const [profile, setProfile] = useLocalStorage<TeacherProfile>(
    'teacher_profile_data',
    DEFAULT_PROFILE
  );
  const [featureSettings, setFeatureSettings] = useLocalStorage<FeatureSettings>(
    'app_feature_settings_v1',
    DEFAULT_FEATURE_SETTINGS
  );

  const { user, authReady, syncProfileMeta } = useAuth();
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [backupModalOpen, setBackupModalOpen] = useState(false);
  const [desktopModalOpen, setDesktopModalOpen] = useState(false);
  const [printReady, setPrintReady] = useState(false);

  const handleSaveProfile = useCallback(
    (nextProfile: TeacherProfile) => {
      setProfile(nextProfile);
      if (user) {
        void syncProfileMeta(nextProfile).catch(() => {});
      }
    },
    [setProfile, syncProfileMeta, user]
  );

  useEffect(() => {
    if (user) return;
    try {
      const migrated = window.localStorage.getItem('default_profile_zulfikar_v1');
      if (migrated) return;

      const isOldProfile =
        profile.name.includes('আখতার হোসেন') ||
        profile.school === 'আদর্শ সরকারি প্রাথমিক বিদ্যালয়' ||
        profile.upazila === 'সেনবাগ' ||
        profile.district === 'নোয়াখালী' ||
        profile.phone === '01700000000';

      if (isOldProfile) {
        setProfile(DEFAULT_PROFILE);
      } else if (!profile.villagePost) {
        setProfile({ ...profile, villagePost: DEFAULT_PROFILE.villagePost });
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

  const handleNavigate = useCallback((nextRoute: RouteKey, subTarget?: string) => {
    setPrintReady(false);
    if (
      nextRoute === 'evaluation' &&
      (subTarget === 'mark_entry' ||
        subTarget === 'results' ||
        subTarget === 'merit' ||
        subTarget === 'marksheet')
    ) {
      setEvalInitialTab(subTarget);
    } else if (
      nextRoute === 'certificates' &&
      (subTarget === 'general' || subTarget === 'testimonial' || subTarget === 'tc')
    ) {
      setCertInitialType(subTarget);
    } else if (
      nextRoute === 'students' &&
      (subTarget === 'register' || subTarget === 'admit_cards' || subTarget === 'seat_plan')
    ) {
      setStudentsInitialView(subTarget);
    }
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

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F4] text-slate-900">
      {!printReady && (
        <Header
          currentRoute={route}
          currentSubTarget={
            route === 'evaluation'
              ? evalInitialTab
              : route === 'certificates'
              ? certInitialType
              : route === 'students'
              ? studentsInitialView
              : undefined
          }
          onNavigate={handleNavigate}
          onPrefetch={handlePrefetch}
          onOpenProfile={() => setProfileModalOpen(true)}
          onOpenAuth={(mode = 'login') => {
            setAuthModalMode(mode);
            setAuthModalOpen(true);
          }}
        />
      )}

      <main className="flex-1">
        {route === 'home' ? (
          <HomeDashboard
            profile={profile}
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
            {route === 'evaluation' && (
              <EvaluationPage
                profile={profile}
                onNavigate={handleNavigate}
                initialTab={evalInitialTab}
              />
            )}
            {route === 'certificates' && (
              <CertificatesPage
                profile={profile}
                onNavigate={handleNavigate}
                printReady={printReady}
                onTogglePrintReady={() => setPrintReady((v) => !v)}
                initialCertType={certInitialType}
              />
            )}
            {route === 'students' && (
              <StudentsPage
                profile={profile}
                onNavigate={handleNavigate}
                initialViewMode={studentsInitialView}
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
