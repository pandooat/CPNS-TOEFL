import { Suspense, lazy, useCallback, useEffect, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { AuthModal, type AuthGateContext } from './components/AuthModal';
import { DashboardView } from './components/DashboardView';
import { OnboardingProfileModal } from './components/OnboardingProfileModal';
import { ProUpgradeModal } from './components/ProUpgradeModal';
import { TopBar, type DropdownNavTarget, type MaterialGroupPreset } from './components/TopBar';
import { STARTER_QUESTIONS } from './data/starterQuestions';
import { TOEFL_STARTER_QUESTIONS } from './data/toeflQuestions';
import {
  deleteCloudSession,
  fetchAuthState,
  fetchCloudHistory,
  logoutCloud,
  mergeExamSessions,
  saveCloudSession,
  syncCloudBatch,
  type CloudUser,
} from './services/cloudAuth';
import {
  detectSessionTrack,
  evaluateExamLaunchAccess,
  evaluateFeatureAccess,
  isMemberVerified,
  readPersistedGuestUsage,
  recordGuestTrackUsed,
  type AccessDecision,
} from './utils/accessControl';
import {
  buildPathForView,
  getDocumentTitleForRoute,
  parseAppLocation,
  pushAppRoute,
  replaceAppRoute,
} from './utils/router';

const BankView = lazy(() => import('./components/BankView').then((m) => ({ default: m.BankView })));
const ExamView = lazy(() => import('./components/ExamView').then((m) => ({ default: m.ExamView })));
const ImportView = lazy(() => import('./components/ImportView').then((m) => ({ default: m.ImportView })));
const MaterialsView = lazy(() =>
  import('./components/MaterialsView').then((m) => ({ default: m.MaterialsView }))
);
const MnemonicHubView = lazy(() =>
  import('./components/MnemonicHubView').then((m) => ({ default: m.MnemonicHubView }))
);
const TimelineView = lazy(() =>
  import('./components/TimelineView').then((m) => ({ default: m.TimelineView }))
);
const BlogView = lazy(() =>
  import('./components/BlogView').then((m) => ({ default: m.BlogView }))
);
const ParticipantDashboardView = lazy(() =>
  import('./components/ParticipantDashboardView').then((m) => ({
    default: m.ParticipantDashboardView,
  }))
);
const ProfileView = lazy(() =>
  import('./components/ProfileView').then((m) => ({ default: m.ProfileView }))
);
const LegalView = lazy(() =>
  import('./components/LegalView').then((m) => ({ default: m.LegalView }))
);

import type {
  AppView,
  ExamLaunchConfig,
  ExamSessionResult,
  ExamTrack,
  UniversalQuestion,
} from './types/question';
import { CATEGORY_META, loadSavedBank, loadSavedSessions, saveBank, saveSessions } from './utils/scoring';
import {
  clearActiveExamDraft,
  createExamSessionId,
  loadActiveExamDraft,
  type ActiveExamDraft,
} from './utils/examDraft';

const ALL_STARTER_QUESTIONS: UniversalQuestion[] = [
  ...STARTER_QUESTIONS,
  ...TOEFL_STARTER_QUESTIONS,
];

const MASTERED_STORAGE_KEY = 'lokauji_mastered_materials_v1';
const SSCASN_CHECKLIST_KEY = 'lokauji_sscasn2026_flow_checklist_v1';

function readStringArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function writeStringArray(key: string, values: string[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(values));
  } catch {
    // ignore storage quota errors
  }
}

export function App() {
  const initialRoute = parseAppLocation(window.location.pathname, window.location.search);

  const [initialBlogSlug, setInitialBlogSlug] = useState<string | null>(initialRoute.blogSlug);
  const [activeView, setActiveView] = useState<AppView>(initialRoute.view);
  const [activeTrack, setActiveTrack] = useState<ExamTrack>('CPNS');
  const [materialGroup, setMaterialGroup] = useState<MaterialGroupPreset>('ALL');
  const [questions, setQuestions] = useState<UniversalQuestion[]>(() =>
    loadSavedBank(ALL_STARTER_QUESTIONS)
  );
  const [sessions, setSessions] = useState<ExamSessionResult[]>(() => loadSavedSessions());
  const [activeDraft, setActiveDraft] = useState<ActiveExamDraft | null>(() => loadActiveExamDraft());
  const [activeExam, setActiveExam] = useState<ExamLaunchConfig | null>(
    () => loadActiveExamDraft()?.config ?? null
  );
  const [isExamRunning, setIsExamRunning] = useState(false);

  // Google Auth + Neon Cloud Sync + Onboarding + Pro Gate state
  const [user, setUser] = useState<CloudUser | null>(null);
  const [authLoaded, setAuthLoaded] = useState(false);
  const [cloudConfigured, setCloudConfigured] = useState<boolean>(false);
  const [syncState, setSyncState] = useState<'idle' | 'syncing' | 'saved' | 'error'>('idle');

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authGateContext, setAuthGateContext] = useState<AuthGateContext | null>(null);
  const [onboardingModalOpen, setOnboardingModalOpen] = useState(false);
  const [onboardingContext, setOnboardingContext] = useState<{
    title: string;
    description: string;
  } | null>(null);
  const [proModalOpen, setProModalOpen] = useState(false);
  const [proContext, setProContext] = useState<{ title: string; description: string } | null>(null);
  const [pendingExamAfterOnboarding, setPendingExamAfterOnboarding] =
    useState<ExamLaunchConfig | null>(null);
  const [pendingViewAfterOnboarding, setPendingViewAfterOnboarding] = useState<AppView | null>(null);

  const [authNotice, setAuthNotice] = useState<{ type: 'success' | 'warn'; text: string } | null>(
    null
  );

  useEffect(() => {
    saveBank(questions);
  }, [questions]);

  useEffect(() => {
    saveSessions(sessions);
  }, [sessions]);

  // Keep browser document.title synced to active route
  useEffect(() => {
    document.title = getDocumentTitleForRoute(activeView);
  }, [activeView]);

  // Browser Back / Forward support for clean URLs
  useEffect(() => {
    const onPopState = () => {
      const parsed = parseAppLocation(window.location.pathname, window.location.search);
      setActiveView(parsed.view);
      setInitialBlogSlug(parsed.blogSlug);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigateToView = useCallback(
    (view: AppView, opts?: { blogSlug?: string | null; replace?: boolean }) => {
      const slug = opts?.blogSlug !== undefined ? opts.blogSlug : view === 'blog' ? initialBlogSlug : null;
      setActiveView(view);
      setInitialBlogSlug(view === 'blog' ? slug : null);
      if (opts?.replace) {
        replaceAppRoute(view, slug);
      } else {
        pushAppRoute(view, slug);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [initialBlogSlug]
  );

  const handleAccessDenied = useCallback(
    (decision: Extract<AccessDecision, { allowed: false }>) => {
      if (decision.reason === 'SUPERADMIN_ONLY') {
        navigateToView('dashboard', { replace: true });
        return;
      }
      if (decision.reason === 'LOGIN_REQUIRED') {
        setAuthGateContext({
          title: decision.title,
          description: decision.description,
          returnTo: decision.returnTo,
        });
        setAuthModalOpen(true);
        return;
      }
      if (decision.reason === 'PROFILE_INCOMPLETE') {
        setOnboardingContext({
          title: decision.title,
          description: decision.description,
        });
        setOnboardingModalOpen(true);
        return;
      }
      if (decision.reason === 'PRO_REQUIRED') {
        setProContext({
          title: decision.title,
          description: decision.description,
        });
        setProModalOpen(true);
      }
    },
    [navigateToView]
  );

  // Enforce hidden superadmin routes & member-gated direct URLs once auth state finishes loading
  useEffect(() => {
    if (!authLoaded) return;

    if ((activeView === 'bank' || activeView === 'import') && !user?.isSuperadmin) {
      navigateToView('dashboard', { replace: true });
      return;
    }

    if (activeView === 'progress' && !isMemberVerified(user)) {
      const decision = evaluateFeatureAccess('participant_dashboard', user);
      if (!decision.allowed) {
        navigateToView('dashboard', { replace: true });
        handleAccessDenied(decision);
      }
    }
  }, [authLoaded, activeView, user, navigateToView, handleAccessDenied]);

  const hydrateAndMergeCloud = useCallback(async () => {
    setSyncState('syncing');
    const cloudData = await fetchCloudHistory();
    if (!cloudData) {
      setSyncState('error');
      return;
    }

    const localSessions = loadSavedSessions();
    const { merged, localOnlyToUpload } = mergeExamSessions(cloudData.sessions, localSessions);
    setSessions(merged);

    // Merge materials mastery & SSCASN checklist symmetrically
    const localMastered = readStringArray(MASTERED_STORAGE_KEY);
    const mergedMastered = Array.from(
      new Set([...cloudData.progress.masteredMaterialIds, ...localMastered])
    );
    writeStringArray(MASTERED_STORAGE_KEY, mergedMastered);

    const localChecklist = readStringArray(SSCASN_CHECKLIST_KEY);
    const mergedChecklist = Array.from(
      new Set([...cloudData.progress.sscasnChecklistIds, ...localChecklist])
    );
    writeStringArray(SSCASN_CHECKLIST_KEY, mergedChecklist);

    const needsProgressUpload =
      mergedMastered.length !== cloudData.progress.masteredMaterialIds.length ||
      mergedChecklist.length !== cloudData.progress.sscasnChecklistIds.length;

    if (localOnlyToUpload.length > 0 || needsProgressUpload) {
      const ok = await syncCloudBatch({
        sessions: localOnlyToUpload.length > 0 ? localOnlyToUpload : undefined,
        masteredMaterialIds: mergedMastered,
        sscasnChecklistIds: mergedChecklist,
      });
      setSyncState(ok ? 'saved' : 'error');
    } else {
      setSyncState('saved');
    }
  }, []);

  // Check OAuth redirect notice + load active Google session on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const authParam = params.get('auth');
    const onboardingParam = params.get('onboarding');
    const legacyBlog = params.get('blog');

    if (legacyBlog) {
      replaceAppRoute('blog', legacyBlog);
    }

    if (authParam) {
      if (authParam === 'success') {
        setAuthNotice({
          type: 'success',
          text:
            onboardingParam === '1'
              ? 'Berhasil masuk dengan Google! Lengkapi biodata singkat untuk membuka Sesi 2 & fitur Member.'
              : 'Berhasil masuk dengan Google. Riwayat latihan kamu kini tersinkron otomatis ke Neon DB.',
        });
      } else if (authParam === 'cancelled') {
        setAuthNotice({
          type: 'warn',
          text: 'Login Google dibatalkan. Kamu tetap bisa mencoba 1× Sesi Gratis CPNS & TOEFL sebagai tamu.',
        });
      } else {
        setAuthNotice({
          type: 'warn',
          text: 'Gagal memverifikasi login Google. Silakan coba masuk kembali beberapa saat lagi.',
        });
      }
      params.delete('auth');
      params.delete('onboarding');
      const nextUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
    }

    let cancelled = false;
    fetchAuthState().then((state) => {
      if (cancelled) return;
      setCloudConfigured(state.configured);
      setUser(state.user);
      setAuthLoaded(true);

      if (state.user) {
        void hydrateAndMergeCloud();
        if (!state.user.profileCompleted && !state.user.isSuperadmin) {
          setOnboardingContext({
            title: 'Lengkapi Biodata Peserta LokaUji',
            description:
              'Masukkan Nama Lengkap, Nomor WhatsApp, Domisili, dan Tanggal Lahir untuk langsung membuka Tryout Sesi 2, ulangi Sesi 1 tanpa batas, dan Dashboard Analisis Formasi.',
          });
          setOnboardingModalOpen(true);
        }
      }
    });
    return () => {
      cancelled = true;
    };
  }, [hydrateAndMergeCloud]);

  const launchExamDirect = useCallback(
    (config: ExamLaunchConfig) => {
      clearActiveExamDraft();
      setActiveDraft(null);
      const stamped: ExamLaunchConfig = {
        ...config,
        sessionId: createExamSessionId(),
      };
      setActiveExam(stamped);
      navigateToView('exam');
    },
    [navigateToView]
  );

  const handleStartExam = useCallback(
    (config: ExamLaunchConfig) => {
      const decision = evaluateExamLaunchAccess(
        config,
        user,
        sessions,
        questions,
        readPersistedGuestUsage()
      );
      if (!decision.allowed) {
        if (decision.reason === 'PROFILE_INCOMPLETE') {
          setPendingExamAfterOnboarding(config);
        }
        handleAccessDenied(decision);
        return;
      }
      launchExamDirect(config);
    },
    [user, sessions, questions, handleAccessDenied, launchExamDirect]
  );

  const handleResumeExam = () => {
    if (!activeExam && activeDraft) {
      setActiveExam(activeDraft.config);
    }
    navigateToView('exam');
  };

  const handleDiscardActiveExam = () => {
    clearActiveExamDraft();
    setActiveDraft(null);
    setActiveExam(null);
    setIsExamRunning(false);
  };

  const handleCompleteSession = (result: ExamSessionResult) => {
    clearActiveExamDraft();
    setActiveDraft(null);
    setSessions((prev) => [result, ...prev]);

    // Persist 1x guest quota per track (CPNS / TOEFL) for non-warmup sessions
    const isWarmup = /latihan cepat|kartu hafalan|mini quiz/i.test(result.title) && !result.officialType;
    if (!user && !isWarmup) {
      recordGuestTrackUsed(detectSessionTrack(result));
    }

    if (user) {
      setSyncState('syncing');
      void saveCloudSession(result).then((ok) => {
        setSyncState(ok ? 'saved' : 'error');
      });
    }
  };

  const handleDeleteSession = (sessionId: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== sessionId));
    if (user) {
      setSyncState('syncing');
      void deleteCloudSession(sessionId).then((ok) => {
        setSyncState(ok ? 'saved' : 'error');
      });
    }
  };

  const handleLogout = async () => {
    await logoutCloud();
    setUser(null);
    setSyncState('idle');
    setOnboardingModalOpen(false);
    if (activeView === 'bank' || activeView === 'import' || activeView === 'progress' || activeView === 'profile') {
      navigateToView('dashboard', { replace: true });
    }
    setAuthNotice({
      type: 'success',
      text: 'Kamu sudah keluar dari akun Google. Riwayat baru akan disimpan lokal di browser ini.',
    });
  };

  const handleOnboardingCompleted = (updatedUser: CloudUser) => {
    setUser(updatedUser);
    setOnboardingModalOpen(false);
    setOnboardingContext(null);
    setAuthNotice({
      type: 'success',
      text: 'Profil lengkap tersimpan! Sesi 2 (CPNS & TOEFL), Dashboard Keketatan Formasi, dan sinkronisasi cloud kini aktif.',
    });

    if (pendingExamAfterOnboarding) {
      const nextExam = pendingExamAfterOnboarding;
      setPendingExamAfterOnboarding(null);
      const decision = evaluateExamLaunchAccess(
        nextExam,
        updatedUser,
        sessions,
        questions,
        readPersistedGuestUsage()
      );
      if (decision.allowed) {
        launchExamDirect(nextExam);
        return;
      }
      handleAccessDenied(decision);
      return;
    }

    if (pendingViewAfterOnboarding) {
      const nextView = pendingViewAfterOnboarding;
      setPendingViewAfterOnboarding(null);
      navigateToView(nextView);
    }
  };

  const handleImportQuestions = (
    incoming: UniversalQuestion[],
    replaceAll: boolean,
    startImmediately: boolean
  ) => {
    const nextBank = replaceAll ? incoming : [...incoming, ...questions];
    setQuestions(nextBank);
    if (startImmediately) {
      handleStartExam({
        title: `Latihan Import (${incoming.length} Soal)`,
        mode: 'active',
        durationMin: Math.max(10, Math.ceil(incoming.length * 1.2)),
        questionIds: incoming.map((q) => q.id),
      });
    }
  };

  const handleSaveQuestion = (updated: UniversalQuestion) => {
    setQuestions((prev) => {
      const exists = prev.some((q) => q.id === updated.id);
      if (exists) {
        return prev.map((q) => (q.id === updated.id ? updated : q));
      }
      return [updated, ...prev];
    });
  };

  const handleDeleteQuestion = (id: string) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const handleResetStarter = () => {
    setQuestions(ALL_STARTER_QUESTIONS);
  };

  const handleNavigateTarget = (target: DropdownNavTarget) => {
    // Superadmin-only guard for hidden Bank & Import pages
    if (target.view === 'bank' || target.view === 'import') {
      const decision = evaluateFeatureAccess(
        target.view === 'bank' ? 'bank_manager' : 'import_questions',
        user
      );
      if (!decision.allowed) {
        handleAccessDenied(decision);
        return;
      }
    }

    // Verified-member guard for Dashboard Peserta & Formasi
    if (target.view === 'progress') {
      const decision = evaluateFeatureAccess('participant_dashboard', user);
      if (!decision.allowed) {
        if (decision.reason === 'PROFILE_INCOMPLETE') {
          setPendingViewAfterOnboarding('progress');
        }
        handleAccessDenied(decision);
        return;
      }
    }

    setActiveTrack(target.track);
    if (target.materialGroup) {
      setMaterialGroup(target.materialGroup);
    } else if (target.view === 'materials') {
      setMaterialGroup(target.track === 'TOEFL' ? 'TOEFL' : 'ALL');
    }
    navigateToView(target.view, { blogSlug: target.view === 'blog' ? initialBlogSlug : null });
  };

  const handleBlogSlugChange = useCallback((slug: string | null) => {
    setInitialBlogSlug(slug);
    pushAppRoute('blog', slug);
  }, []);

  const handleFooterLink = (e: ReactMouseEvent<HTMLAnchorElement>, view: AppView) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    handleNavigateTarget({ view, track: activeTrack === 'TOEFL' ? 'TOEFL' : 'CPNS' });
  };

  const cpnsCount = questions.filter((q) => CATEGORY_META[q.category].track === 'CPNS').length;
  const toeflCount = questions.filter((q) => CATEGORY_META[q.category].track === 'TOEFL').length;

  return (
    <div className={`app-shell ${activeView === 'exam' ? 'app-shell-exam' : ''}`}>
      <TopBar
        activeView={activeView}
        activeTrack={activeTrack}
        activeMaterialGroup={materialGroup}
        onNavigateTarget={handleNavigateTarget}
        totalQuestions={questions.length}
        cpnsCount={cpnsCount}
        toeflCount={toeflCount}
        sessionsCount={sessions.length}
        hasActiveExam={Boolean(activeExam && activeDraft)}
        hideMobileBottomNav={activeView === 'exam' && isExamRunning}
        user={user}
        syncState={syncState}
        onOpenLogin={() => {
          setAuthGateContext(null);
          setAuthModalOpen(true);
        }}
        onOpenOnboarding={() => {
          setOnboardingContext(null);
          setOnboardingModalOpen(true);
        }}
        onLogout={handleLogout}
        onManualSync={hydrateAndMergeCloud}
      />

      <main className="main-container">
        {authNotice && (
          <div
            className={`auth-notice-bar ${
              authNotice.type === 'success' ? 'alert-success' : 'alert-warn'
            }`}
            role="status"
          >
            <span>{authNotice.text}</span>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => setAuthNotice(null)}
            >
              Tutup
            </button>
          </div>
        )}

        <Suspense
          fallback={
            <div className="state-box" role="status" aria-live="polite">
              <p style={{ fontWeight: 500 }}>Memuat halaman...</p>
            </div>
          }
        >
          {activeView === 'dashboard' && (
            <DashboardView
              activeTrack={activeTrack}
              onSelectTrack={setActiveTrack}
              questions={questions}
              sessions={sessions}
              activeDraft={activeDraft}
              onResumeExam={handleResumeExam}
              onDiscardActiveExam={handleDiscardActiveExam}
              user={user}
              syncState={syncState}
              onOpenLogin={() => {
                setAuthGateContext(null);
                setAuthModalOpen(true);
              }}
              onOpenOnboarding={() => {
                setOnboardingContext(null);
                setOnboardingModalOpen(true);
              }}
              onAccessDenied={handleAccessDenied}
              onDeleteSession={handleDeleteSession}
              onStartExam={handleStartExam}
              onGoImport={() =>
                handleNavigateTarget({ view: 'import', track: activeTrack === 'TOEFL' ? 'TOEFL' : 'CPNS' })
              }
              onGoBank={() =>
                handleNavigateTarget({ view: 'bank', track: activeTrack === 'TOEFL' ? 'TOEFL' : 'CPNS' })
              }
              onGoMaterials={(group) => {
                setMaterialGroup(group ?? (activeTrack === 'TOEFL' ? 'TOEFL' : 'ALL'));
                navigateToView('materials');
              }}
              onGoTimeline={() => {
                setActiveTrack('CPNS');
                navigateToView('timeline');
              }}
              onGoBlog={() => {
                navigateToView('blog', { blogSlug: null });
              }}
              onGoProgress={() =>
                handleNavigateTarget({
                  view: 'progress',
                  track: activeTrack === 'TOEFL' ? 'TOEFL' : 'CPNS',
                })
              }
              onGoMnemonics={() => {
                navigateToView('mnemonics');
              }}
            />
          )}

          {activeView === 'progress' && (
            <ParticipantDashboardView
              user={user}
              sessions={sessions}
              onDeleteSession={handleDeleteSession}
              onOpenLogin={() => {
                setAuthGateContext(null);
                setAuthModalOpen(true);
              }}
              onGoTimeline={() => {
                setActiveTrack('CPNS');
                navigateToView('timeline');
              }}
              onGoBlogPlaybook={() => {
                navigateToView('blog', { blogSlug: 'playbook-lulus-cpns-2026-1x-tes' });
              }}
              onStartSubtestPractice={(cat) => {
                if (cat === 'TOEFL') {
                  const toeflQs = questions.filter(
                    (q) => CATEGORY_META[q.category].track === 'TOEFL' && (q.examSet ?? 1) === 1
                  );
                  if (toeflQs.length > 0) {
                    handleStartExam({
                      title: `Simulasi TOEFL ITP Sesi 1 (${toeflQs.length} Soal · 50 Menit)`,
                      mode: 'active',
                      officialType: 'toefl_real',
                      examSet: 1,
                      shuffleOptions: false,
                      durationMin: 50,
                      questionIds: toeflQs.map((q) => q.id),
                    });
                    return;
                  }
                  setActiveTrack('TOEFL');
                  navigateToView('exam');
                  return;
                }
                if (cat === 'SKD') {
                  const inSet = questions.filter((q) => (q.examSet ?? 1) === 1);
                  const skdQs = [
                    ...inSet.filter((q) => q.category === 'TWK').slice(0, 30),
                    ...inSet.filter((q) => q.category === 'TIU').slice(0, 35),
                    ...inSet.filter((q) => q.category === 'TKP').slice(0, 45),
                  ];
                  if (skdQs.length > 0) {
                    handleStartExam({
                      title: `Simulasi SKD CPNS 2026 (${skdQs.length} Soal · 100 Menit)`,
                      mode: 'cat',
                      officialType: 'skd_real',
                      examSet: 1,
                      shuffleOptions: true,
                      durationMin: 100,
                      questionIds: skdQs.map((q) => q.id),
                    });
                    return;
                  }
                } else {
                  const subQs = questions
                    .filter((q) => q.category === cat && (q.examSet ?? 1) === 1)
                    .slice(0, 20);
                  if (subQs.length > 0) {
                    handleStartExam({
                      title: `Latihan Fokus ${cat} (${subQs.length} Soal)`,
                      mode: 'active',
                      examSet: 1,
                      shuffleOptions: true,
                      durationMin: Math.max(15, subQs.length),
                      questionIds: subQs.map((q) => q.id),
                    });
                    return;
                  }
                }
                setActiveTrack('CPNS');
                navigateToView('exam');
              }}
            />
          )}

          {activeView === 'blog' && (
            <BlogView
              initialSlug={initialBlogSlug}
              onActiveSlugChange={handleBlogSlugChange}
              onTriggerCta={(actionType) => {
                if (actionType === 'skd') {
                  setActiveTrack('CPNS');
                  navigateToView('dashboard');
                } else if (actionType === 'toefl') {
                  setActiveTrack('TOEFL');
                  navigateToView('dashboard');
                } else if (actionType === 'timeline') {
                  setActiveTrack('CPNS');
                  navigateToView('timeline');
                } else if (actionType === 'materials_cpns') {
                  setActiveTrack('CPNS');
                  setMaterialGroup('SKD');
                  navigateToView('materials');
                } else if (actionType === 'materials_toefl') {
                  setActiveTrack('TOEFL');
                  setMaterialGroup('TOEFL');
                  navigateToView('materials');
                } else if (actionType === 'mnemonics') {
                  navigateToView('mnemonics');
                }
              }}
            />
          )}

          {activeView === 'timeline' && (
            <TimelineView
              onGoExam={() => {
                setActiveTrack('CPNS');
                navigateToView('dashboard');
              }}
              onGoMaterials={() => {
                setActiveTrack('CPNS');
                setMaterialGroup('SKD');
                navigateToView('materials');
              }}
            />
          )}

          {activeView === 'materials' && (
            <MaterialsView
              activeTrack={activeTrack}
              initialGroup={materialGroup}
              onGroupChange={setMaterialGroup}
              onSelectTrack={(track) => {
                setActiveTrack(track);
                setMaterialGroup(track === 'TOEFL' ? 'TOEFL' : 'ALL');
              }}
              questions={questions}
              onStartExam={handleStartExam}
            />
          )}

          {activeView === 'exam' && (
            <ExamView
              activeTrack={activeTrack}
              allQuestions={questions}
              activeConfig={activeExam}
              onStartExam={handleStartExam}
              onCompleteSession={handleCompleteSession}
              onExitToDashboard={() => {
                if (!activeDraft) setActiveExam(null);
                navigateToView('dashboard');
              }}
              onGoMaterials={() => {
                if (!activeDraft) setActiveExam(null);
                setMaterialGroup(activeTrack === 'TOEFL' ? 'TOEFL' : 'ALL');
                navigateToView('materials');
              }}
              onRunningChange={setIsExamRunning}
              onDraftChange={setActiveDraft}
            />
          )}

          {activeView === 'mnemonics' && (
            <MnemonicHubView
              activeTrack={activeTrack}
              questions={questions}
              onStartExam={handleStartExam}
            />
          )}

          {activeView === 'profile' && (
            <ProfileView
              user={user}
              sessionsCount={sessions.length}
              syncState={syncState}
              onOpenLogin={() => {
                setAuthGateContext({
                  title: 'Masuk untuk Kelola Profil',
                  description: 'Login Google untuk mengakses halaman profil dan sinkronisasi cloud.',
                  returnTo: '/profil',
                });
                setAuthModalOpen(true);
              }}
              onUserUpdated={(updatedUser) => setUser(updatedUser)}
              onManualSync={hydrateAndMergeCloud}
              onLogout={handleLogout}
              onGoDashboard={() => navigateToView('dashboard')}
            />
          )}

          {(activeView === 'privacy' || activeView === 'terms') && (
            <LegalView
              mode={activeView}
              onSwitchMode={(nextMode) => navigateToView(nextMode)}
              onBackHome={() => navigateToView('dashboard')}
            />
          )}

          {activeView === 'import' && user?.isSuperadmin && (
            <ImportView onImportQuestions={handleImportQuestions} />
          )}

          {activeView === 'bank' && user?.isSuperadmin && (
            <BankView
              activeTrack={activeTrack}
              questions={questions}
              onSaveQuestion={handleSaveQuestion}
              onDeleteQuestion={handleDeleteQuestion}
              onResetStarter={handleResetStarter}
              onStartExam={handleStartExam}
            />
          )}
        </Suspense>
      </main>

      {!(activeView === 'exam' && isExamRunning) && (
        <footer className="footer-bar">
          <div className="footer-inner">
            <span>© 2026 LokaUji · Latihan CAT CPNS &amp; Simulasi TOEFL ITP</span>
            <nav className="footer-links" aria-label="Tautan bawah">
              <a href={buildPathForView('materials')} onClick={(e) => handleFooterLink(e, 'materials')}>
                Materi
              </a>
              <a href={buildPathForView('timeline')} onClick={(e) => handleFooterLink(e, 'timeline')}>
                Jadwal CPNS 2026
              </a>
              <a href="/api/jadwal/kalender.ics">Kalender .ics</a>
              <a href={buildPathForView('blog')} onClick={(e) => handleFooterLink(e, 'blog')}>
                Blog &amp; Playbook
              </a>
              <a href={buildPathForView('mnemonics')} onClick={(e) => handleFooterLink(e, 'mnemonics')}>
                Rumus Cepat
              </a>
              <a href={buildPathForView('privacy')} onClick={(e) => handleFooterLink(e, 'privacy')}>
                Kebijakan Privasi
              </a>
              <a href={buildPathForView('terms')} onClick={(e) => handleFooterLink(e, 'terms')}>
                Syarat &amp; Ketentuan
              </a>
            </nav>
          </div>
        </footer>
      )}

      <AuthModal
        open={authModalOpen}
        cloudConfigured={cloudConfigured}
        localSessionsCount={sessions.length}
        gateContext={authGateContext}
        onClose={() => {
          setAuthModalOpen(false);
          setAuthGateContext(null);
        }}
        onOpenPrivacy={() => navigateToView('privacy')}
        onOpenTerms={() => navigateToView('terms')}
      />

      <OnboardingProfileModal
        open={onboardingModalOpen}
        user={user}
        reasonTitle={onboardingContext?.title}
        reasonDescription={onboardingContext?.description}
        onCompleted={handleOnboardingCompleted}
        onCancel={() => {
          setOnboardingModalOpen(false);
          setOnboardingContext(null);
          setPendingExamAfterOnboarding(null);
          setPendingViewAfterOnboarding(null);
        }}
        onOpenPrivacy={() => {
          setOnboardingModalOpen(false);
          navigateToView('privacy');
        }}
        onOpenTerms={() => {
          setOnboardingModalOpen(false);
          navigateToView('terms');
        }}
      />

      <ProUpgradeModal
        open={proModalOpen}
        user={user}
        featureTitle={proContext?.title}
        featureDescription={proContext?.description}
        onClose={() => {
          setProModalOpen(false);
          setProContext(null);
        }}
      />
    </div>
  );
}
export default App;
