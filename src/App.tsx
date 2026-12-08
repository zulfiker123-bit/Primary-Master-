import React, { Suspense, lazy, useState, useCallback, useEffect, useMemo } from 'react';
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
import { FeatureSettings, NoticeItem, RouteKey, TeacherProfile } from './types';
import {
  DATEWISE_LP_OVERRIDES_KEY,
  DateRowOverrideLike,
  DEFAULT_LESSON_REMINDER_PREFS,
  getLessonRemindersForDate,
  getLocalIsoDate,
  LAST_SEEN_REMINDER_DATE_KEY,
  LESSON_REMINDER_PREFS_KEY,
  LessonReminderPrefs,
} from './utils/lessonReminders';

// Lazy-loaded feature chunks for ultra-fast initial load speed
const loadLessonPlan = () => import('./pages/LessonPlanPage');
const loadTextbooks = () => import('./pages/TextbooksPage');
const loadSuggestions = () => import('./pages/SuggestionsPage');
const loadQuestionStructure = () => import('./pages/QuestionStructurePage');
const loadApplications = () => import('./pages/ApplicationsPage');
const loadMonthlyFln = () => import('./pages/MonthlyFlnPage');
const loadTerminalCompetencies = () => import('./pages/TerminalCompetenciesPage');
const loadEvaluation = () => import('./pages/EvaluationPage');
const loadContinuousAttendance = () => import('./pages/ContinuousAttendancePage');
const loadSchoolRoutine = () => import('./pages/SchoolRoutinePage');
const loadSchoolPortal = () => import('./pages/SchoolPortalPage');
const loadCertificates = () => import('./pages/CertificatesPage');
const loadStudents = () => import('./pages/StudentsPage');
const loadDailyStories = () => import('./pages/DailyStoriesPage');
const loadCoCurricular = () => import('./pages/CoCurricularPage');
const loadClubManagement = () => import('./pages/ClubManagementPage');
const loadEnglishLearning = () => import('./pages/EnglishLearningPage');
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

const LessonPlanPage = lazyWithRetry(loadLessonPlan);
const TextbooksPage = lazyWithRetry(loadTextbooks);
const SuggestionsPage = lazyWithRetry(loadSuggestions);
const QuestionStructurePage = lazyWithRetry(loadQuestionStructure);
const ApplicationsPage = lazyWithRetry(loadApplications);
const MonthlyFlnPage = lazyWithRetry(loadMonthlyFln);
const TerminalCompetenciesPage = lazyWithRetry(loadTerminalCompetencies);
const EvaluationPage = lazyWithRetry(loadEvaluation);
const ContinuousAttendancePage = lazyWithRetry(loadContinuousAttendance);
const SchoolRoutinePage = lazyWithRetry(loadSchoolRoutine);
const SchoolPortalPage = lazyWithRetry(loadSchoolPortal);
const CertificatesPage = lazyWithRetry(loadCertificates);
const StudentsPage = lazyWithRetry(loadStudents);
const DailyStoriesPage = lazyWithRetry(loadDailyStories);
const CoCurricularPage = lazyWithRetry(loadCoCurricular);
const ClubManagementPage = lazyWithRetry(loadClubManagement);
const EnglishLearningPage = lazyWithRetry(loadEnglishLearning);
const NoticesPage = lazyWithRetry(loadNotices);
const AdminDashboardPage = lazyWithRetry(loadAdminDashboard);
const PortfolioPage = lazyWithRetry(loadPortfolio);
const InfoPages = lazyWithRetry(loadInfoPages);

const PREFETCH_MAP: Partial<Record<RouteKey, () => Promise<unknown>>> = {
  lesson_plan: loadLessonPlan,
  textbooks: loadTextbooks,
  questions: loadSuggestions,
  question_structure: loadQuestionStructure,
  suggestions: loadSuggestions,
  applications: loadApplications,
  monthly_fln: loadMonthlyFln,
  terminal_competencies: loadTerminalCompetencies,
  evaluation: loadEvaluation,
  continuous_attendance: loadContinuousAttendance,
  school_routine: loadSchoolRoutine,
  school_portal: loadSchoolPortal,
  certificates: loadCertificates,
  students: loadStudents,
  daily_stories: loadDailyStories,
  cocurricular: loadCoCurricular,
  club_management: loadClubManagement,
  english_learning: loadEnglishLearning,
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
  const [lpInitialMode, setLpInitialMode] = useState<'daily' | 'textbooks' | undefined>(undefined);
  const [route, setRoute] = useState<RouteKey>(() => {
    const raw = window.location.hash.replace('#', '');
    if (raw === 'books') return 'textbooks';
    const hash = raw as RouteKey;
    return hash && (hash === 'home' || PREFETCH_MAP[hash]) ? hash : 'home';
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
  const [reminderPrefs, setReminderPrefs] = useLocalStorage<LessonReminderPrefs>(
    LESSON_REMINDER_PREFS_KEY,
    DEFAULT_LESSON_REMINDER_PREFS
  );
  const [lastSeenReminderDate, setLastSeenReminderDate] = useLocalStorage<string>(
    LAST_SEEN_REMINDER_DATE_KEY,
    ''
  );
  const [dateOverrides] = useLocalStorage<Record<string, DateRowOverrideLike>>(
    DATEWISE_LP_OVERRIDES_KEY,
    {}
  );

  const { user, authReady, syncProfileMeta } = useAuth();
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const [backupModalOpen, setBackupModalOpen] = useState(false);
  const [desktopModalOpen, setDesktopModalOpen] = useState(false);
  const [printReady, setPrintReady] = useState(false);

  const todayIso = getLocalIsoDate();
  const todayReminderSummary = useMemo(
    () => getLessonRemindersForDate(todayIso, reminderPrefs, dateOverrides),
    [todayIso, reminderPrefs, dateOverrides]
  );

  const activeNoticesCount = notices.filter((n) => n.isActive !== false).length;
  const unreadNotices = Math.max(0, activeNoticesCount - seenNoticesCount);
  const unreadLessonReminders =
    lastSeenReminderDate === todayIso ? 0 : todayReminderSummary.scheduledLessons.length;
  const totalUnreadBellCount = unreadNotices + unreadLessonReminders;

  const handleSaveProfile = useCallback(
    (nextProfile: TeacherProfile) => {
      setProfile(nextProfile);
      if (user) {
        void syncProfileMeta(nextProfile).catch(() => {});
      }
    },
    [setProfile, syncProfileMeta, user]
  );

  // One-time safe migration: replace previous sample defaults in localStorage with new defaults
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
  }, [profile, setProfile]);

  useEffect(() => {
    const onHashChange = () => {
      const raw = window.location.hash.replace('#', '');
      setLpInitialMode(undefined);
      if (raw === 'books') {
        setRoute('textbooks');
      } else {
        const hash = raw as RouteKey;
        setRoute(hash && (hash === 'home' || PREFETCH_MAP[hash]) ? hash : 'home');
      }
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
    setLpInitialMode(undefined);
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
    setLastSeenReminderDate(todayIso);
  }, [activeNoticesCount, setLastSeenReminderDate, setSeenNoticesCount, todayIso]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F4] text-slate-900">
      {!printReady && (
        <Header
          currentRoute={route}
          onNavigate={handleNavigate}
          onPrefetch={handlePrefetch}
          unreadNotices={totalUnreadBellCount}
          onOpenProfile={() => setProfileModalOpen(true)}
        />
      )}

      <main className="flex-1">
        {route === 'home' ? (
          <HomeDashboard
            profile={profile}
            notices={notices}
            featureSettings={featureSettings}
            todayReminderSummary={todayReminderSummary}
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
            {route === 'lesson_plan' && (
              <LessonPlanPage
                profile={profile}
                onNavigate={handleNavigate}
                printReady={printReady}
                onTogglePrintReady={() => setPrintReady((v) => !v)}
                initialViewMode={lpInitialMode}
              />
            )}
            {route === 'textbooks' && (
              <TextbooksPage profile={profile} onNavigate={handleNavigate} />
            )}
            {(route === 'questions' || route === 'suggestions') && (
              <SuggestionsPage
                profile={profile}
                onNavigate={handleNavigate}
                initialTab="bank"
              />
            )}
            {route === 'question_structure' && (
              <QuestionStructurePage profile={profile} onNavigate={handleNavigate} />
            )}
            {route === 'applications' && (
              <ApplicationsPage profile={profile} onNavigate={handleNavigate} />
            )}
            {route === 'monthly_fln' && (
              <MonthlyFlnPage profile={profile} onNavigate={handleNavigate} />
            )}
            {route === 'terminal_competencies' && (
              <TerminalCompetenciesPage profile={profile} onNavigate={handleNavigate} />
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
            {route === 'daily_stories' && (
              <DailyStoriesPage
                profile={profile}
                onNavigate={handleNavigate}
                printReady={printReady}
                onTogglePrintReady={() => setPrintReady((v) => !v)}
              />
            )}
            {route === 'cocurricular' && (
              <CoCurricularPage
                profile={profile}
                onNavigate={handleNavigate}
                printReady={printReady}
                onTogglePrintReady={() => setPrintReady((v) => !v)}
              />
            )}
            {route === 'club_management' && (
              <ClubManagementPage
                profile={profile}
                onNavigate={handleNavigate}
                printReady={printReady}
                onTogglePrintReady={() => setPrintReady((v) => !v)}
              />
            )}
            {route === 'english_learning' && (
              <EnglishLearningPage
                profile={profile}
                onNavigate={handleNavigate}
                printReady={printReady}
                onTogglePrintReady={() => setPrintReady((v) => !v)}
              />
            )}
            {route === 'notices' && (
              <NoticesPage
                notices={notices}
                onNavigate={handleNavigate}
                onMarkAllRead={handleMarkAllRead}
                reminderPrefs={reminderPrefs}
                onUpdateReminderPrefs={setReminderPrefs}
                dateOverrides={dateOverrides}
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
                  notices={notices}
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
