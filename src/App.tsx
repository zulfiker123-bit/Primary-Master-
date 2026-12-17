import React, { Suspense, lazy, useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { HomeDashboard } from './components/HomeDashboard';
import { ProfileModal, DesktopLinkModal } from './components/Modals';
import { OfflineIndicator } from './components/OfflineIndicator';
import { UpdateBanner } from './components/UpdateBanner';
import { DEFAULT_PROFILE } from './data/curriculum';
import { useLocalStorage } from './hooks/useLocalStorage';
import { RouteKey, TeacherProfile } from './types';

const loadEvaluation = () => import('./pages/EvaluationPage');
const loadCertificates = () => import('./pages/CertificatesPage');
const loadStudents = () => import('./pages/StudentsPage');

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

const PREFETCH_MAP: Partial<Record<RouteKey, () => Promise<unknown>>> = {
  mark_entry: loadEvaluation,
  exam_results: loadEvaluation,
  merit_list: loadEvaluation,
  marksheet: loadEvaluation,
  students: loadStudents,
  admit_cards: loadStudents,
  seat_plan: loadStudents,
  certificate_general: loadCertificates,
  certificate_testimonial: loadCertificates,
  certificate_tc: loadCertificates,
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
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [desktopModalOpen, setDesktopModalOpen] = useState(false);
  const [printReady, setPrintReady] = useState(false);

  const handleSaveProfile = useCallback(
    (nextProfile: TeacherProfile) => {
      setProfile(nextProfile);
    },
    [setProfile]
  );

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
    const loaders = [loadEvaluation, loadCertificates, loadStudents];
    let cancelled = false;
    const timer = window.setTimeout(async () => {
      for (const loader of loaders) {
        if (cancelled) break;
        await loader().catch(() => {});
        await new Promise((resolve) => window.setTimeout(resolve, 120));
      }
    }, 1500);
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

  const isEvaluationRoute =
    route === 'mark_entry' ||
    route === 'exam_results' ||
    route === 'merit_list' ||
    route === 'marksheet';

  const isStudentsRoute =
    route === 'students' || route === 'admit_cards' || route === 'seat_plan';

  const isCertificateRoute =
    route === 'certificate_general' ||
    route === 'certificate_testimonial' ||
    route === 'certificate_tc';

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F4] text-slate-900">
      {!printReady && (
        <Header
          currentRoute={route}
          onNavigate={handleNavigate}
          onPrefetch={handlePrefetch}
          onOpenProfile={() => setProfileModalOpen(true)}
          onOpenDesktopLink={() => setDesktopModalOpen(true)}
        />
      )}

      <main className="flex-1">
        {route === 'home' ? (
          <HomeDashboard
            profile={profile}
            onNavigate={handleNavigate}
            onPrefetch={handlePrefetch}
            onOpenProfile={() => setProfileModalOpen(true)}
            onOpenDesktopLink={() => setDesktopModalOpen(true)}
          />
        ) : (
          <Suspense fallback={<RouteSkeleton />}>
            {isEvaluationRoute && (
              <EvaluationPage
                key={route}
                profile={profile}
                onNavigate={handleNavigate}
                initialWorkspace={
                  route === 'exam_results'
                    ? 'results'
                    : route === 'merit_list'
                    ? 'merit'
                    : route === 'marksheet'
                    ? 'marksheet'
                    : 'continuous'
                }
              />
            )}
            {isCertificateRoute && (
              <CertificatesPage
                key={route}
                profile={profile}
                onNavigate={handleNavigate}
                initialCertType={
                  route === 'certificate_testimonial'
                    ? 'testimonial'
                    : route === 'certificate_tc'
                    ? 'tc'
                    : 'general'
                }
                printReady={printReady}
                onTogglePrintReady={() => setPrintReady((v) => !v)}
              />
            )}
            {isStudentsRoute && (
              <StudentsPage
                key={route}
                profile={profile}
                onNavigate={handleNavigate}
                initialViewMode={
                  route === 'admit_cards'
                    ? 'admit_cards'
                    : route === 'seat_plan'
                    ? 'seat_plan'
                    : 'register'
                }
              />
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

      <DesktopLinkModal
        isOpen={desktopModalOpen}
        onClose={() => setDesktopModalOpen(false)}
      />

      <UpdateBanner />
      <OfflineIndicator />
    </div>
  );
}
