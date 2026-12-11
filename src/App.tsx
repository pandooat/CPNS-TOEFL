import { Suspense, lazy, useCallback, useEffect, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { AuthModal, type AuthGateContext } from './components/AuthModal';
import { ExamLaunchConfirmModal } from './components/ExamLaunchConfirmModal';
import { ThreeLoadingScreen } from './components/ThreeLoadingScreen';
import { TopBar, type DropdownNavTarget, type MaterialGroupPreset } from './components/TopBar';
import { VipPreviewGateView, type VipPreviewView } from './components/VipPreviewGateView';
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
  normalizePathname,
  parseAppLocation,
  parseRouteQuery,
  pushAppRoute,
  replaceAppRoute,
} from './utils/router';
import { applyRouteSeoMetadata } from './utils/seoManager';
import {
  BOOKMARKED_FORMATIONS_KEY,
  BOOKMARKED_QUESTIONS_KEY,
  loadBookmarkedIds,
  saveBookmarkedIds,
} from './utils/practiceTaxonomy';
import type { AnalyticsSubTab } from './components/AnalyticsView';
import type { TryoutTabType } from './components/TryoutCatalogView';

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
const TryoutCatalogView = lazy(() =>
  import('./components/TryoutCatalogView').then((m) => ({ default: m.TryoutCatalogView }))
);
const PracticeBuilderView = lazy(() =>
  import('./components/PracticeBuilderView').then((m) => ({ default: m.PracticeBuilderView }))
);
const AnalyticsView = lazy(() =>
  import('./components/AnalyticsView').then((m) => ({ default: m.AnalyticsView }))
);
const LeaderboardView = lazy(() =>
  import('./components/LeaderboardView').then((m) => ({ default: m.LeaderboardView }))
);
const IqTestView = lazy(() =>
  import('./components/IqTestView').then((m) => ({ default: m.IqTestView }))
);
const FlashcardsView = lazy(() =>
  import('./components/FlashcardsView').then((m) => ({ default: m.FlashcardsView }))
);
const KartasnLandingView = lazy(() =>
  import('./components/KartasnLandingView').then((m) => ({ default: m.KartasnLandingView }))
);
const SalaryCalculatorView = lazy(() =>
  import('./components/SalaryCalculatorView').then((m) => ({ default: m.SalaryCalculatorView }))
);

import type {
  AppView,
  ExamLaunchConfig,
  ExamSessionResult,
  ExamSetNumber,
  ExamTrack,
  PracticeCategoryFilter,
  UniversalQuestion,
} from './types/question';
import type { FlashcardStoreState } from './types/flashcard';
import { createEmptyFlashcardStore, mergeFlashcardStores } from './utils/fsrsEngine';
import { DEFAULT_CUSTOM_DECK_ID, questionToFlashcard } from './data/flashcardDecks';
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
const VIP_SIDEBAR_RAIL_KEY = 'lokauji_vip_sidebar_rail_v1';

function readInitialSidebarCollapsed(): boolean {
  try {
    return localStorage.getItem(VIP_SIDEBAR_RAIL_KEY) === '1';
  } catch {
    return false;
  }
}

const VIEW_TO_FEATURE_GATE: Partial<Record<AppView, GatedFeatureKey>> = {
  progress: 'participant_dashboard',
  tryout: 'tryout_catalog',
  practice: 'practice_builder',
  analytics: 'analytics_hub',
  leaderboard: 'leaderboard',
  materials: 'materials',
  mnemonics: 'mnemonics',
  bank: 'bank_manager',
  import: 'import_questions',
};

const VIP_PREVIEW_VIEWS: ReadonlySet<AppView> = new Set<AppView>([
  'progress',
  'tryout',
  'practice',
  'analytics',
  'leaderboard',
  'materials',
  'mnemonics',
]);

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

const FLASHCARD_STORE_KEY = 'lokauji_flashcard_srs_v1';

function loadFlashcardStore(): FlashcardStoreState {
  try {
    const raw = localStorage.getItem(FLASHCARD_STORE_KEY);
    if (!raw) return createEmptyFlashcardStore();
    const parsed = JSON.parse(raw) as Partial<FlashcardStoreState>;
    if (!parsed || typeof parsed !== 'object') return createEmptyFlashcardStore();
    return mergeFlashcardStores(parsed as FlashcardStoreState, createEmptyFlashcardStore(0));
  } catch {
    return createEmptyFlashcardStore();
  }
}

function saveFlashcardStore(state: FlashcardStoreState): void {
  try {
    localStorage.setItem(FLASHCARD_STORE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function App() {
  const initialRoute = parseAppLocation(window.location.pathname, window.location.search);
  const initialQuery = parseRouteQuery(window.location.search);

  const [initialBlogSlug, setInitialBlogSlug] = useState<string | null>(initialRoute.blogSlug);
  const [activeView, setActiveView] = useState<AppView>(initialRoute.view);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() =>
    readInitialSidebarCollapsed()
  );
  const [sidebarRailInstant, setSidebarRailInstant] = useState<boolean>(() =>
    readInitialSidebarCollapsed()
  );
  const [activeTrack, setActiveTrack] = useState<ExamTrack>('CPNS');
  const [materialGroup, setMaterialGroup] = useState<MaterialGroupPreset>('ALL');
  const [tryoutTabPreset, setTryoutTabPreset] = useState<TryoutTabType>(
    initialQuery.tab === 'skb' ? 'SKB' : initialQuery.tab === 'toefl' ? 'TOEFL' : 'SKD'
  );
  const [practicePreset, setPracticePreset] = useState<{
    category: PracticeCategoryFilter;
    count: number;
  }>({
    category: (['TWK', 'TIU', 'TKP', 'CAMPUR', 'SKB', 'TOEFL'].includes(
      (initialQuery.kategori ?? '').toUpperCase()
    )
      ? (initialQuery.kategori ?? 'CAMPUR').toUpperCase()
      : 'CAMPUR') as PracticeCategoryFilter,
    count: Number(initialQuery.jumlah) || 10,
  });
  const [analyticsTabPreset, setAnalyticsTabPreset] = useState<AnalyticsSubTab>(
    initialQuery.tab === 'materi' ? 'materi' : initialQuery.tab === 'latihan' ? 'latihan' : 'ringkasan'
  );
  const [leaderboardPreset, setLeaderboardPreset] = useState<{
    officialType: 'skd_real' | 'skb_real' | 'toefl_real';
    examSet: ExamSetNumber;
  }>({
    officialType:
      initialQuery.type === 'skb_real' || initialQuery.type === 'toefl_real'
        ? initialQuery.type
        : 'skd_real',
    examSet:
      initialQuery.set === '5'
        ? 5
        : initialQuery.set === '4'
          ? 4
          : initialQuery.set === '3'
            ? 3
            : initialQuery.set === '2'
              ? 2
              : 1,
  });
  const [formasiPreset, setFormasiPreset] = useState<{
    query: string;
    educationLevel: string;
  }>({
    query: initialQuery.q ?? '',
    educationLevel: initialQuery.jenjang ?? '',
  });
  const [bookmarkedFormationIds, setBookmarkedFormationIds] = useState<string[]>(() =>
    loadBookmarkedIds(BOOKMARKED_FORMATIONS_KEY)
  );
  const [bookmarkedQuestionIds, setBookmarkedQuestionIds] = useState<string[]>(() =>
    loadBookmarkedIds(BOOKMARKED_QUESTIONS_KEY)
  );
  const [flashcardStore, setFlashcardStore] = useState<FlashcardStoreState>(() =>
    loadFlashcardStore()
  );
  const [questions, setQuestions] = useState<UniversalQuestion[]>(() =>
    loadSavedBank(ALL_STARTER_QUESTIONS)
  );
  const [sessions, setSessions] = useState<ExamSessionResult[]>(() => loadSavedSessions());
  const [activeDraft, setActiveDraft] = useState<ActiveExamDraft | null>(() => loadActiveExamDraft());
  const [activeExam, setActiveExam] = useState<ExamLaunchConfig | null>(
    () => loadActiveExamDraft()?.config ?? null
  );
  const [pendingExamConfig, setPendingExamConfig] = useState<ExamLaunchConfig | null>(null);
  const [isExamRunning, setIsExamRunning] = useState(false);
  const [isIqRunning, setIsIqRunning] = useState(false);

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
  const [bootSplashPhase, setBootSplashPhase] = useState<'visible' | 'exiting' | 'hidden'>('visible');
  const [minBootDone, setMinBootDone] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const minMs = prefersReduced ? 180 : 620;
    const minTimer = window.setTimeout(() => setMinBootDone(true), minMs);
    const maxTimer = window.setTimeout(() => setBootSplashPhase('hidden'), 2200);
    return () => {
      window.clearTimeout(minTimer);
      window.clearTimeout(maxTimer);
    };
  }, []);

  useEffect(() => {
    if (!authLoaded || !minBootDone || bootSplashPhase !== 'visible') return;
    setBootSplashPhase('exiting');
    const hideTimer = window.setTimeout(() => setBootSplashPhase('hidden'), 280);
    return () => window.clearTimeout(hideTimer);
  }, [authLoaded, minBootDone, bootSplashPhase]);

  useEffect(() => {
    saveBank(questions);
  }, [questions]);

  useEffect(() => {
    saveSessions(sessions);
  }, [sessions]);

  useEffect(() => {
    applyRouteSeoMetadata(activeView, activeView === 'blog' ? initialBlogSlug : null);
  }, [activeView, initialBlogSlug]);

  useEffect(() => {
    const syncLegacyLandingPath = () => {
      if (normalizePathname(window.location.pathname) === '/landingpage') {
        const hash = window.location.hash || '';
        const search = window.location.search || '';
        window.history.replaceState({ view: 'dashboard', blogSlug: null }, '', `/${search}${hash}`);
      }
    };
    syncLegacyLandingPath();

    const onPopState = () => {
      syncLegacyLandingPath();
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

  // Enforce hidden superadmin routes, automatic post-Google-login biodata redirect, & VIP routes
  useEffect(() => {
    if (!authLoaded) return;

    if ((activeView === 'bank' || activeView === 'import') && !user?.isSuperadmin) {
      navigateToView('dashboard', { replace: true });
      return;
    }

    // Any Google-authenticated user who hasn't completed biodata yet is routed directly to /lengkapi-profil
    // (allowing only /lengkapi-profil, /kebijakan-privasi, /syarat-ketentuan so biodata is always completed right after Google login)
    if (
      user &&
      !isVipMember(user) &&
      activeView !== 'onboarding' &&
      activeView !== 'dashboard' &&
      activeView !== 'privacy' &&
      activeView !== 'terms'
    ) {
      navigateToView('onboarding', { replace: true });
      return;
    }

    // If user is already VIP and opens /lengkapi-profil, send straight to VIP Command Center (/dashboard)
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
        } else if (decision.reason === 'LOGIN_REQUIRED' && VIP_PREVIEW_VIEWS.has(activeView)) {
          // Guests stay on the VIP view to see the KartASN-style blurred preview + Google Login card
          return;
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

    const localFormations = loadBookmarkedIds(BOOKMARKED_FORMATIONS_KEY);
    const cloudFormations = cloudData.progress.bookmarkedFormationIds ?? [];
    const mergedFormations = Array.from(new Set([...cloudFormations, ...localFormations]));
    saveBookmarkedIds(BOOKMARKED_FORMATIONS_KEY, mergedFormations);
    setBookmarkedFormationIds(mergedFormations);

    const localQuestions = loadBookmarkedIds(BOOKMARKED_QUESTIONS_KEY);
    const cloudQuestions = cloudData.progress.bookmarkedQuestionIds ?? [];
    const mergedQuestions = Array.from(new Set([...cloudQuestions, ...localQuestions]));
    saveBookmarkedIds(BOOKMARKED_QUESTIONS_KEY, mergedQuestions);
    setBookmarkedQuestionIds(mergedQuestions);

    const localFlashcards = loadFlashcardStore();
    const cloudFlashcards = cloudData.progress.flashcardState ?? null;
    const mergedFlashcards = mergeFlashcardStores(cloudFlashcards, localFlashcards);
    saveFlashcardStore(mergedFlashcards);
    setFlashcardStore(mergedFlashcards);
    const flashcardChanged =
      !cloudFlashcards ||
      mergedFlashcards.updatedAt > (cloudFlashcards.updatedAt ?? 0) ||
      Object.keys(mergedFlashcards.cardStates).length !==
        Object.keys(cloudFlashcards.cardStates ?? {}).length;

    const needsProgressUpload =
      mergedMastered.length !== cloudData.progress.masteredMaterialIds.length ||
      mergedChecklist.length !== cloudData.progress.sscasnChecklistIds.length ||
      mergedFormations.length !== cloudFormations.length ||
      mergedQuestions.length !== cloudQuestions.length ||
      flashcardChanged;

    if (localOnlyToUpload.length > 0 || needsProgressUpload) {
      const ok = await syncCloudBatch({
        sessions: localOnlyToUpload.length > 0 ? localOnlyToUpload : undefined,
        masteredMaterialIds: mergedMastered,
        sscasnChecklistIds: mergedChecklist,
        bookmarkedFormationIds: mergedFormations,
        bookmarkedQuestionIds: mergedQuestions,
        flashcardState: mergedFlashcards,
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
              ? 'Akun Google terhubung. Lengkapi biodata singkat di bawah untuk membuka Dashboard Latihan.'
              : 'Berhasil masuk ke Dashboard Latihan. Seluruh paket CPNS, TOEFL, materi, dan rumus sudah terbuka.',
        });
      } else if (authParam === 'cancelled') {
        setAuthNotice({
          type: 'warn',
          text: 'Proses masuk Google dibatalkan. Kamu tetap dapat melanjutkan dari beranda.',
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
      setPendingExamConfig(config);
    },
    [user, sessions, handleAccessDenied]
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

  const handleToggleBookmarkFormation = useCallback(
    (formationId: string) => {
      setBookmarkedFormationIds((prev) => {
        const exists = prev.includes(formationId);
        const next = exists ? prev.filter((id) => id !== formationId) : [formationId, ...prev];
        saveBookmarkedIds(BOOKMARKED_FORMATIONS_KEY, next);
        if (user) {
          void syncCloudBatch({ bookmarkedFormationIds: next });
        }
        return next;
      });
    },
    [user]
  );

  const handleToggleBookmarkQuestion = useCallback(
    (questionId: string) => {
      setBookmarkedQuestionIds((prev) => {
        const exists = prev.includes(questionId);
        const next = exists ? prev.filter((id) => id !== questionId) : [questionId, ...prev];
        saveBookmarkedIds(BOOKMARKED_QUESTIONS_KEY, next);
        if (user) {
          void syncCloudBatch({ bookmarkedQuestionIds: next });
        }
        return next;
      });
    },
    [user]
  );

  const launchOfficialTryoutPackage = useCallback(
    (officialType: 'skd_real' | 'skb_real' | 'toefl_real', examSet: ExamSetNumber) => {
      const inSet = questions.filter((q) => q.examSet === examSet);
      if (officialType === 'skd_real') {
        const qs = [
          ...inSet.filter((q) => q.category === 'TWK').slice(0, 30),
          ...inSet.filter((q) => q.category === 'TIU').slice(0, 35),
          ...inSet.filter((q) => q.category === 'TKP').slice(0, 45),
        ];
        if (qs.length > 0) {
          handleStartExam({
            title: `Tryout Akbar SKD CPNS 2026 Sesi ${examSet} (${qs.length} Soal · 100 Menit)`,
            mode: 'cat',
            officialType: 'skd_real',
            examSet,
            shuffleOptions: true,
            durationMin: 100,
            questionIds: qs.map((q) => q.id),
          });
        }
        return;
      }
      if (officialType === 'skb_real') {
        const qs = [
          ...inSet.filter((q) => q.category === 'SKB_BPKP').slice(0, 45),
          ...inSet.filter((q) => q.category === 'SKB_KEMENKEU').slice(0, 40),
          ...inSet.filter((q) => q.category === 'CAATS').slice(0, 15),
        ];
        if (qs.length > 0) {
          handleStartExam({
            title: `Tryout Akbar SKB CPNS 2026 Sesi ${examSet} (${qs.length} Soal · 90 Menit)`,
            mode: 'cat',
            officialType: 'skb_real',
            examSet,
            shuffleOptions: true,
            durationMin: 90,
            questionIds: qs.map((q) => q.id),
          });
        }
        return;
      }
      const qs = [
        ...inSet.filter((q) => q.category === 'TOEFL_LISTENING'),
        ...inSet.filter((q) => q.category === 'TOEFL_STRUCTURE'),
        ...inSet.filter((q) => q.category === 'TOEFL_READING'),
      ];
      if (qs.length > 0) {
        handleStartExam({
          title: `Tryout Akbar TOEFL ITP Sesi ${examSet} (${qs.length} Soal · 50 Menit)`,
          mode: 'cat',
          officialType: 'toefl_real',
          examSet,
          shuffleOptions: false,
          durationMin: 50,
          questionIds: qs.map((q) => q.id),
        });
      }
    },
    [questions, handleStartExam]
  );

  const handleLogout = async () => {
    await logoutCloud();
    setUser(null);
    setSyncState('idle');
    if (
      activeView === 'bank' ||
      activeView === 'import' ||
      activeView === 'progress' ||
      activeView === 'tryout' ||
      activeView === 'practice' ||
      activeView === 'analytics' ||
      activeView === 'leaderboard' ||
      activeView === 'materials' ||
      activeView === 'mnemonics' ||
      activeView === 'profile' ||
      activeView === 'onboarding'
    ) {
      navigateToView('dashboard', { replace: true });
    }
    setAuthNotice({
      type: 'success',
      text: 'Kamu sudah keluar dari akun Google.',
    });
  };

  const handleOnboardingCompleted = (updatedUser: CloudUser) => {
    setUser(updatedUser);
    void hydrateAndMergeCloud();
    setAuthNotice({
      type: 'success',
      text: 'Profil tersimpan. Seluruh paket CPNS, TOEFL ITP, materi, dan rumus kini sudah terbuka.',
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
        if (decision.reason === 'LOGIN_REQUIRED' && VIP_PREVIEW_VIEWS.has(target.view)) {
          // Let guests land on the page and view the blurred VIP preview + Google Login card
          navigateToView(target.view, { blogSlug: null });
          return;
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
  const isDedicatedLanding = activeView === 'dashboard';
  const useDesktopSidebar =
    activeView !== 'exam' && activeView !== 'onboarding' && !isDedicatedLanding;

  useEffect(() => {
    if (!sidebarRailInstant) return;
    const raf = window.requestAnimationFrame(() => setSidebarRailInstant(false));
    return () => window.cancelAnimationFrame(raf);
  }, [sidebarRailInstant]);

  const toggleSidebarCollapsed = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(VIP_SIDEBAR_RAIL_KEY, next ? '1' : '0');
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  useEffect(() => {
    if (!useDesktopSidebar) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isEditable =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'b') {
        e.preventDefault();
        toggleSidebarCollapsed();
        return;
      }

      if (!isEditable && !e.metaKey && !e.ctrlKey && !e.altKey && e.key === '[') {
        e.preventDefault();
        toggleSidebarCollapsed();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [useDesktopSidebar]);

  return (
    <div
      className={`app-shell ${activeView === 'exam' ? 'app-shell-exam' : ''} ${
        useDesktopSidebar ? 'app-shell-sidebar' : ''
      } ${useDesktopSidebar && sidebarCollapsed ? 'is-rail' : ''} ${
        useDesktopSidebar && sidebarRailInstant ? 'is-rail-instant' : ''
      } ${isDedicatedLanding ? 'app-shell-landing' : ''}`}
    >
      <a href="#main-content" className="skip-to-main-link">
        Lewati ke konten utama
      </a>
      {bootSplashPhase !== 'hidden' && (
        <ThreeLoadingScreen
          variant="fullscreen"
          exiting={bootSplashPhase === 'exiting'}
          label="Memuat halaman…"
        />
      )}

      {!isDedicatedLanding && (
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
        hideMobileBottomNav={
          (activeView === 'exam' && isExamRunning) ||
          (activeView === 'iqtest' && isIqRunning)
        }
        useDesktopSidebar={useDesktopSidebar}
        sidebarCollapsed={sidebarCollapsed}
        onToggleSidebar={toggleSidebarCollapsed}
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
      )}

      <main id="main-content" tabIndex={-1} className="main-container">
        {authNotice && (
          <div
            className={`auth-notice-bar ${
              authNotice.type === 'success' ? 'alert-success' : 'alert-warn'
            }`}
            role="status"
            aria-live="polite"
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
          fallback={<ThreeLoadingScreen variant="inline" label="Memuat halaman…" />}
        >
          {activeView === 'dashboard' && (
            <KartasnLandingView
              user={user}
              questions={questions}
              activeDraft={activeDraft}
              onResumeExam={handleResumeExam}
              onDiscardActiveExam={handleDiscardActiveExam}
              onStartFreeTryout={launchDefaultFreeTryout}
              onStartExam={handleStartExam}
              onOpenLogin={() => {
                setAuthGateContext(null);
                setAuthModalOpen(true);
              }}
              onNavigateView={(view) => {
                if (
                  view === 'materials' ||
                  view === 'mnemonics' ||
                  view === 'tryout' ||
                  view === 'practice' ||
                  view === 'analytics' ||
                  view === 'leaderboard' ||
                  view === 'progress'
                ) {
                  handleNavigateTarget({ view, track: 'CPNS' });
                } else {
                  navigateToView(view);
                }
              }}
            />
          )}

          {activeView === 'formations' && (
            <FormasiView
              key={`${formasiPreset.query}-${formasiPreset.educationLevel}`}
              initialQuery={formasiPreset.query}
              initialEducationLevel={formasiPreset.educationLevel}
              user={user}
              hasUsedFreeTryout={guestUsedFree}
              bookmarkedFormationIds={bookmarkedFormationIds}
              onToggleBookmarkFormation={handleToggleBookmarkFormation}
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

          {activeView === 'salary' && (
            <SalaryCalculatorView
              user={user}
              onOpenLogin={() => {
                setAuthGateContext({
                  title: 'Masuk untuk membuka Kalkulator Gaji Penuh',
                  description:
                    'Masuk dengan akun Google (Gratis) untuk menghitung seluruh 17 golongan CPNS/PNS & PPPK, 30 instansi pusat, TPP pemda, dan bandingkan 2 instansi.',
                  returnTo: '/kalkulator-gaji',
                });
                setAuthModalOpen(true);
              }}
              onNavigateView={(view) => {
                if (
                  view === 'materials' ||
                  view === 'mnemonics' ||
                  view === 'tryout' ||
                  view === 'practice' ||
                  view === 'analytics' ||
                  view === 'leaderboard' ||
                  view === 'progress'
                ) {
                  handleNavigateTarget({ view, track: 'CPNS' });
                } else {
                  navigateToView(view);
                }
              }}
            />
          )}

          {!user && VIP_PREVIEW_VIEWS.has(activeView) && (
            <VipPreviewGateView
              view={activeView as VipPreviewView}
              onLogin={(ctx) => {
                setAuthGateContext(ctx);
                setAuthModalOpen(true);
              }}
              onStartFreeTryout={launchDefaultFreeTryout}
            />
          )}

          {activeView === 'progress' && isVipMember(user) && (
            <ParticipantDashboardView
              user={user}
              questions={questions}
              sessions={sessions}
              activeDraft={activeDraft}
              bookmarkedFormationIds={bookmarkedFormationIds}
              bookmarkedQuestionCount={bookmarkedQuestionIds.length}
              onResumeExam={handleResumeExam}
              onDiscardActiveExam={handleDiscardActiveExam}
              onDeleteSession={handleDeleteSession}
              onStartExam={handleStartExam}
              onOpenLogin={() => {
                setAuthGateContext(null);
                setAuthModalOpen(true);
              }}
              onGoTryout={(tab) => {
                if (tab) setTryoutTabPreset(tab);
                navigateToView('tryout');
              }}
              onGoPractice={(cat, cnt) => {
                setPracticePreset({ category: cat ?? 'CAMPUR', count: cnt ?? 10 });
                navigateToView('practice');
              }}
              onGoAnalytics={(tab) => {
                setAnalyticsTabPreset(tab ?? 'ringkasan');
                navigateToView('analytics');
              }}
              onGoLeaderboard={(officialType, examSet) => {
                setLeaderboardPreset({
                  officialType: officialType ?? 'skd_real',
                  examSet: examSet ?? 1,
                });
                navigateToView('leaderboard');
              }}
              onGoFormations={(preset) => {
                setFormasiPreset({
                  query: preset?.query ?? '',
                  educationLevel: preset?.educationLevel ?? '',
                });
                navigateToView('formations');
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
                setPracticePreset({
                  category: cat === 'SKD' ? 'CAMPUR' : cat,
                  count: 10,
                });
                navigateToView('practice');
              }}
            />
          )}

          {activeView === 'tryout' && isVipMember(user) && (
            <TryoutCatalogView
              key={tryoutTabPreset}
              initialTab={tryoutTabPreset}
              questions={questions}
              sessions={sessions}
              activeDraft={activeDraft}
              onResumeExam={handleResumeExam}
              onDiscardActiveExam={handleDiscardActiveExam}
              onStartExam={handleStartExam}
              onOpenLeaderboard={(officialType, examSet) => {
                setLeaderboardPreset({ officialType, examSet });
                navigateToView('leaderboard');
              }}
              onGoPractice={() => {
                setPracticePreset({ category: 'CAMPUR', count: 10 });
                navigateToView('practice');
              }}
            />
          )}

          {activeView === 'practice' && isVipMember(user) && (
            <PracticeBuilderView
              key={`${practicePreset.category}-${practicePreset.count}`}
              initialCategory={practicePreset.category}
              initialCount={practicePreset.count}
              questions={questions}
              sessions={sessions}
              bookmarkedQuestionIds={bookmarkedQuestionIds}
              onToggleBookmarkQuestion={handleToggleBookmarkQuestion}
              onStartExam={handleStartExam}
            />
          )}

          {activeView === 'flashcards' && (
            <FlashcardsView
              store={flashcardStore}
              onUpdateStore={(updater) => {
                setFlashcardStore((prev) => {
                  const next = updater(prev);
                  saveFlashcardStore(next);
                  if (user && cloudConfigured) {
                    void syncCloudBatch({ flashcardState: next });
                  }
                  return next;
                });
              }}
              questions={questions}
              sessions={sessions}
              bookmarkedQuestionIds={bookmarkedQuestionIds}
              isVip={isVipMember(user)}
              onRequestLogin={(title, description) => {
                setAuthGateContext({
                  title,
                  description,
                  returnTo: '/flashcard',
                });
                setAuthModalOpen(true);
              }}
            />
          )}

          {activeView === 'iqtest' && (
            <IqTestView
              user={user}
              onRequireLogin={(ctx) => {
                setAuthGateContext(ctx);
                setAuthModalOpen(true);
              }}
              onRunningChange={setIsIqRunning}
            />
          )}

          {activeView === 'analytics' && isVipMember(user) && (
            <AnalyticsView
              key={analyticsTabPreset}
              initialTab={analyticsTabPreset}
              questions={questions}
              sessions={sessions}
              onDeleteSession={handleDeleteSession}
              onGoTryout={() => {
                setTryoutTabPreset('SKD');
                navigateToView('tryout');
              }}
              onGoPractice={(cat, cnt) => {
                setPracticePreset({ category: cat ?? 'CAMPUR', count: cnt ?? 10 });
                navigateToView('practice');
              }}
              onGoLeaderboard={() => {
                setLeaderboardPreset({ officialType: 'skd_real', examSet: 1 });
                navigateToView('leaderboard');
              }}
            />
          )}

          {activeView === 'leaderboard' && isVipMember(user) && (
            <LeaderboardView
              key={`${leaderboardPreset.officialType}-${leaderboardPreset.examSet}`}
              initialOfficialType={leaderboardPreset.officialType}
              initialExamSet={leaderboardPreset.examSet}
              user={user}
              sessions={sessions}
              onStartTryoutPackage={launchOfficialTryoutPackage}
            />
          )}

          {activeView === 'blog' && (
            <BlogView
              initialSlug={initialBlogSlug}
              isVip={isVipMember(user)}
              hasUsedFreeTryout={guestUsedFree}
              onActiveSlugChange={handleBlogSlugChange}
              onNavigatePath={(targetPath) => {
                const parsed = parseAppLocation(targetPath);
                navigateToView(parsed.view, { blogSlug: parsed.blogSlug });
              }}
              onTriggerCta={(actionType) => {
                if (actionType === 'skd') {
                  setActiveTrack('CPNS');
                  navigateToView(isVipMember(user) ? 'progress' : 'dashboard');
                } else if (actionType === 'toefl') {
                  setActiveTrack('TOEFL');
                  navigateToView(isVipMember(user) ? 'progress' : 'dashboard');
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
                  title: 'Masuk untuk melanjutkan latihan berikutnya',
                  description:
                    'Masuk dengan akun Google untuk menyimpan skor ini dan membuka seluruh sesi CPNS, TOEFL ITP, materi, dan rumus.',
                  returnTo: '/dashboard',
                });
                setAuthModalOpen(true);
              }}
              onRunningChange={setIsExamRunning}
              onDraftChange={setActiveDraft}
              savedFlashcardQuestionIds={flashcardStore.customCards
                .map((c) => c.sourceQuestionId)
                .filter((id): id is string => Boolean(id))}
              onSaveToFlashcard={(q) => {
                if (!isVipMember(user)) {
                  setAuthGateContext({
                    title: 'Masuk untuk menyimpan soal ke Flashcard SRS',
                    description:
                      'Masuk dengan akun Google untuk menyimpan soal & pembahasan ke deck Flashcard FSRS pribadimu.',
                    returnTo: '/flashcard',
                  });
                  setAuthModalOpen(true);
                  return;
                }
                const card = questionToFlashcard(q, DEFAULT_CUSTOM_DECK_ID, ['Dari Pembahasan']);
                setFlashcardStore((prev) => {
                  if (prev.customCards.some((c) => c.sourceQuestionId === q.id)) return prev;
                  const next: FlashcardStoreState = {
                    ...prev,
                    customCards: [card, ...prev.customCards],
                    updatedAt: Date.now(),
                  };
                  saveFlashcardStore(next);
                  if (user && cloudConfigured) {
                    void syncCloudBatch({ flashcardState: next });
                  }
                  return next;
                });
              }}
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
                  title: 'Masuk untuk melengkapi profil',
                  description:
                    'Masuk dengan akun Google terlebih dahulu, lalu lengkapi biodata untuk membuka seluruh paket latihan.',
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

      {!isDedicatedLanding &&
        !useDesktopSidebar &&
        !isVipMember(user) &&
        !(activeView === 'exam' && isExamRunning) && (
        <footer className="footer-bar">
          <div className="footer-inner">
            <div className="footer-brand">
              <strong className="footer-brand-name">LokaUji</strong>
              <span className="footer-brand-desc">Latihan CAT CPNS 2026 &amp; Simulasi TOEFL ITP</span>
            </div>
            <nav className="footer-links" aria-label="Tautan bawah">
              <a href={buildPathForView('flashcards')} onClick={(e) => handleFooterLink(e, 'flashcards')}>
                Flashcard SRS
              </a>
              <a href={buildPathForView('iqtest')} onClick={(e) => handleFooterLink(e, 'iqtest')}>
                Tes IQ Real
              </a>
              <a href={buildPathForView('formations')} onClick={(e) => handleFooterLink(e, 'formations')}>
                Formasi 2026
              </a>
              <a href={buildPathForView('salary')} onClick={(e) => handleFooterLink(e, 'salary')}>
                Kalkulator Gaji
              </a>
              <a href={buildPathForView('timeline')} onClick={(e) => handleFooterLink(e, 'timeline')}>
                Jadwal CPNS
              </a>
              <a href={buildPathForView('blog')} onClick={(e) => handleFooterLink(e, 'blog')}>
                Blog &amp; Panduan
              </a>
              <a href="/api/jadwal/kalender.ics">Kalender .ics</a>
              <a href={buildPathForView('privacy')} onClick={(e) => handleFooterLink(e, 'privacy')}>
                Kebijakan Privasi
              </a>
              <a href={buildPathForView('terms')} onClick={(e) => handleFooterLink(e, 'terms')}>
                Syarat &amp; Ketentuan
              </a>
            </nav>
            <div className="footer-legal">© 2026 LokaUji</div>
          </div>
        </footer>
      )}

      <ExamLaunchConfirmModal
        config={pendingExamConfig}
        questions={questions}
        sessions={sessions}
        activeDraft={activeDraft}
        onCancel={() => setPendingExamConfig(null)}
        onConfirm={(cfg) => {
          setPendingExamConfig(null);
          launchExamDirect(cfg);
        }}
        onResumeExistingDraft={handleResumeExam}
      />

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
