import { Suspense, lazy, useCallback, useEffect, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { AuthModal, type AuthGateContext } from './components/AuthModal';
import { DashboardView } from './components/DashboardView';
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
  evaluateExamLaunchAccess,
  evaluateFeatureAccess,
  hasGuestUsedFreeTryout,
  isVipMember,
  readPersistedGuestTryoutUsed,
  recordGuestFreeTryoutUsed,
  type AccessDecision,
  type GatedFeatureKey,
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
const FormasiView = lazy(() =>
  import('./components/FormasiView').then((m) => ({ default: m.FormasiView }))
);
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

const VIEW_TO_FEATURE_GATE: Partial<Record<AppView, GatedFeatureKey>> = {
  progress: 'participant_dashboard',
  materials: 'materials',
  mnemonics: 'mnemonics',
  bank: 'bank_manager',
  import: 'import_questions',
};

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

  // Google Auth + Neon Cloud Sync state (No biodata popup, no Pro popup)
  const [user, setUser] = useState<CloudUser | null>(null);
  const [authLoaded, setAuthLoaded] = useState(false);
  const [cloudConfigured, setCloudConfigured] = useState<boolean>(false);
  const [syncState, setSyncState] = useState<'idle' | 'syncing' | 'saved' | 'error'>('idle');

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authGateContext, setAuthGateContext] = useState<AuthGateContext | null>(null);
  const [authNotice, setAuthNotice] = useState<{ type: 'success' | 'warn'; text: string } | null>(
    null
  );

  useEffect(() => {
    saveBank(questions);
  }, [questions]);

  useEffect(() => {
    saveSessions(sessions);
  }, [sessions]);

  useEffect(() => {
    document.title = getDocumentTitleForRoute(activeView);
  }, [activeView]);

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
        // Full-page biodata onboarding (no popup)
        navigateToView('onboarding');
      }
    },
    [navigateToView]
  );

  // Enforce hidden superadmin routes & VIP-gated direct URLs once auth state loads
  useEffect(() => {
    if (!authLoaded) return;

    if ((activeView === 'bank' || activeView === 'import') && !user?.isSuperadmin) {
      navigateToView('dashboard', { replace: true });
      return;
    }

    // If user is already VIP and opens /lengkapi-profil, send straight to Dashboard Peserta CPNS VIP
    if (activeView === 'onboarding' && isVipMember(user)) {
      navigateToView('progress', { replace: true });
      return;
    }

    const requiredFeature = VIEW_TO_FEATURE_GATE[activeView];
    if (requiredFeature) {
      const decision = evaluateFeatureAccess(requiredFeature, user);
      if (!decision.allowed) {
        if (decision.reason === 'PROFILE_INCOMPLETE') {
          navigateToView('onboarding', { replace: true });
        } else {
          navigateToView('dashboard', { replace: true });
          handleAccessDenied(decision);
        }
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
    const legacyBlog = params.get('blog');

    if (legacyBlog) {
      replaceAppRoute('blog', legacyBlog);
    }

    if (authParam) {
      if (authParam === 'success') {
        setAuthNotice({
          type: 'success',
          text:
            window.location.pathname === '/lengkapi-profil'
              ? 'Login Google berhasil! Lengkapi biodata singkat di bawah untuk masuk Dashboard Peserta CPNS VIP.'
              : 'Berhasil masuk ke Dashboard Peserta CPNS VIP. Seluruh latihan CPNS & TOEFL terbuka penuh.',
        });
      } else if (authParam === 'cancelled') {
        setAuthNotice({
          type: 'warn',
          text: 'Login Google dibatalkan. Kamu tetap dapat mengakses 1× Tryout gratis, Formasi, Jadwal & Blog.',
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
        // If user just finished Google login and biodata is incomplete, route straight to full-page /lengkapi-profil
        if (!isVipMember(state.user) && authParam === 'success') {
          navigateToView('onboarding', { replace: true });
        }
      }
    });
    return () => {
      cancelled = true;
    };
  }, [hydrateAndMergeCloud, navigateToView]);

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
        readPersistedGuestTryoutUsed()
      );
      if (!decision.allowed) {
        handleAccessDenied(decision);
        return;
      }
      launchExamDirect(config);
    },
    [user, sessions, handleAccessDenied, launchExamDirect]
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

    // Guest free quota = 1x tryout total
    if (!user) {
      recordGuestFreeTryoutUsed();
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
    if (
      activeView === 'bank' ||
      activeView === 'import' ||
      activeView === 'progress' ||
      activeView === 'materials' ||
      activeView === 'mnemonics' ||
      activeView === 'profile' ||
      activeView === 'onboarding'
    ) {
      navigateToView('dashboard', { replace: true });
    }
    setAuthNotice({
      type: 'success',
      text: 'Kamu sudah keluar dari akun Google. Akses tamu mencakup 1× Tryout, Formasi, Jadwal & Blog.',
    });
  };

  const handleOnboardingCompleted = (updatedUser: CloudUser) => {
    setUser(updatedUser);
    void hydrateAndMergeCloud();
    setAuthNotice({
      type: 'success',
      text: 'Selamat datang di Dashboard Peserta CPNS VIP! Semua latihan CPNS (SKD/SKB/TIU 2026), TOEFL ITP, Materi & Rumus kini terbuka penuh.',
    });
    navigateToView('progress', { replace: true });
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
    const gate = VIEW_TO_FEATURE_GATE[target.view];
    if (gate) {
      const decision = evaluateFeatureAccess(gate, user);
      if (!decision.allowed) {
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

  const launchDefaultFreeTryout = () => {
    const inSet = questions.filter((q) => (q.examSet ?? 1) === 1);
    const skdQs = [
      ...inSet.filter((q) => q.category === 'TWK').slice(0, 30),
      ...inSet.filter((q) => q.category === 'TIU').slice(0, 35),
      ...inSet.filter((q) => q.category === 'TKP').slice(0, 45),
    ];
    if (skdQs.length > 0) {
      handleStartExam({
        title: `Tryout Akbar SKD CPNS 2026 Sesi 1 (${skdQs.length} Soal · 100 Menit)`,
        mode: 'cat',
        officialType: 'skd_real',
        examSet: 1,
        shuffleOptions: true,
        durationMin: 100,
        questionIds: skdQs.map((q) => q.id),
      });
    } else {
      navigateToView('dashboard');
    }
  };

  const cpnsCount = questions.filter((q) => CATEGORY_META[q.category].track === 'CPNS').length;
  const toeflCount = questions.filter((q) => CATEGORY_META[q.category].track === 'TOEFL').length;
  const guestUsedFree = hasGuestUsedFreeTryout(sessions, readPersistedGuestTryoutUsed());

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
        onGoOnboarding={() => navigateToView('onboarding')}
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
              onGoOnboarding={() => navigateToView('onboarding')}
              onAccessDenied={handleAccessDenied}
              onDeleteSession={handleDeleteSession}
              onStartExam={handleStartExam}
              onGoImport={() =>
                handleNavigateTarget({ view: 'import', track: activeTrack === 'TOEFL' ? 'TOEFL' : 'CPNS' })
              }
              onGoBank={() =>
                handleNavigateTarget({ view: 'bank', track: activeTrack === 'TOEFL' ? 'TOEFL' : 'CPNS' })
              }
              onGoFormations={() => navigateToView('formations')}
              onGoMaterials={(group) =>
                handleNavigateTarget({
                  view: 'materials',
                  track: group === 'TOEFL' ? 'TOEFL' : activeTrack === 'TOEFL' ? 'TOEFL' : 'CPNS',
                  materialGroup: group ?? (activeTrack === 'TOEFL' ? 'TOEFL' : 'ALL'),
                })
              }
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
              onGoMnemonics={() =>
                handleNavigateTarget({
                  view: 'mnemonics',
                  track: activeTrack === 'TOEFL' ? 'TOEFL' : 'CPNS',
                })
              }
            />
          )}

          {activeView === 'formations' && (
            <FormasiView
              user={user}
              hasUsedFreeTryout={guestUsedFree}
              onStartFreeTryout={launchDefaultFreeTryout}
              onOpenVipDashboard={() =>
                handleNavigateTarget({ view: 'progress', track: 'CPNS' })
              }
              onGoTimeline={() => {
                setActiveTrack('CPNS');
                navigateToView('timeline');
              }}
              onGoBlog={() => navigateToView('blog', { blogSlug: null })}
            />
          )}

          {activeView === 'progress' && isVipMember(user) && (
            <ParticipantDashboardView
              user={user}
              questions={questions}
              sessions={sessions}
              onDeleteSession={handleDeleteSession}
              onStartExam={handleStartExam}
              onOpenLogin={() => {
                setAuthGateContext(null);
                setAuthModalOpen(true);
              }}
              onGoMaterials={(group) =>
                handleNavigateTarget({
                  view: 'materials',
                  track: group === 'TOEFL' ? 'TOEFL' : 'CPNS',
                  materialGroup: group ?? 'ALL',
                })
              }
              onGoMnemonics={() =>
                handleNavigateTarget({ view: 'mnemonics', track: 'CPNS' })
              }
              onGoProfile={() => navigateToView('profile')}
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
                  navigateToView('dashboard');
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
                navigateToView('dashboard');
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
                  handleNavigateTarget({
                    view: 'materials',
                    track: 'CPNS',
                    materialGroup: 'SKD',
                  });
                } else if (actionType === 'materials_toefl') {
                  handleNavigateTarget({
                    view: 'materials',
                    track: 'TOEFL',
                    materialGroup: 'TOEFL',
                  });
                } else if (actionType === 'mnemonics') {
                  handleNavigateTarget({ view: 'mnemonics', track: 'CPNS' });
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
              onGoMaterials={() =>
                handleNavigateTarget({
                  view: 'materials',
                  track: 'CPNS',
                  materialGroup: 'SKD',
                })
              }
            />
          )}

          {activeView === 'materials' && isVipMember(user) && (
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
              user={user}
              onStartExam={handleStartExam}
              onCompleteSession={handleCompleteSession}
              onExitToDashboard={() => {
                if (!activeDraft) setActiveExam(null);
                navigateToView(isVipMember(user) ? 'progress' : 'dashboard');
              }}
              onGoMaterials={() => {
                if (!activeDraft) setActiveExam(null);
                handleNavigateTarget({
                  view: 'materials',
                  track: activeTrack === 'TOEFL' ? 'TOEFL' : 'CPNS',
                  materialGroup: activeTrack === 'TOEFL' ? 'TOEFL' : 'ALL',
                });
              }}
              onOpenLogin={() => {
                setAuthGateContext({
                  title: '1× Tryout Gratis Selesai — Lanjut di Dashboard CPNS VIP',
                  description:
                    'Masuk via Google lalu lengkapi biodata singkat untuk masuk Dashboard Peserta CPNS VIP dan mengakses semua latihan CPNS (SKD/SKB/TIU 2026), TOEFL ITP (Sesi 1–3), Materi & Rumus.',
                  returnTo: '/dashboard',
                });
                setAuthModalOpen(true);
              }}
              onRunningChange={setIsExamRunning}
              onDraftChange={setActiveDraft}
            />
          )}

          {activeView === 'mnemonics' && isVipMember(user) && (
            <MnemonicHubView
              activeTrack={activeTrack}
              questions={questions}
              onStartExam={handleStartExam}
            />
          )}

          {(activeView === 'onboarding' || activeView === 'profile') && (
            <ProfileView
              user={user}
              onboardingMode={activeView === 'onboarding'}
              sessionsCount={sessions.length}
              syncState={syncState}
              onOpenLogin={() => {
                setAuthGateContext({
                  title: 'Masuk Google untuk Aktivasi Peserta CPNS VIP',
                  description:
                    'Login Google terlebih dahulu, lalu lengkapi biodata profilmu untuk masuk Dashboard Peserta CPNS VIP.',
                  returnTo: '/dashboard',
                });
                setAuthModalOpen(true);
              }}
              onUserUpdated={(updatedUser) => setUser(updatedUser)}
              onOnboardingCompleted={handleOnboardingCompleted}
              onManualSync={hydrateAndMergeCloud}
              onLogout={handleLogout}
              onGoDashboard={() =>
                handleNavigateTarget({ view: 'progress', track: 'CPNS' })
              }
              onOpenPrivacy={() => navigateToView('privacy')}
              onOpenTerms={() => navigateToView('terms')}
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
              <a href={buildPathForView('formations')} onClick={(e) => handleFooterLink(e, 'formations')}>
                Formasi 2026
              </a>
              <a href={buildPathForView('timeline')} onClick={(e) => handleFooterLink(e, 'timeline')}>
                Jadwal CPNS 2026
              </a>
              <a href="/api/jadwal/kalender.ics">Kalender .ics</a>
              <a href={buildPathForView('blog')} onClick={(e) => handleFooterLink(e, 'blog')}>
                Blog &amp; Playbook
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
    </div>
  );
}
export default App;
