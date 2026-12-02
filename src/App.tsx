import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { AuthModal } from './components/AuthModal';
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
  const [initialBlogSlug, setInitialBlogSlug] = useState<string | null>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('blog');
  });
  const [activeView, setActiveView] = useState<AppView>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('blog') ? 'blog' : 'dashboard';
  });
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

  // Google Auth + Neon Cloud Sync state
  const [user, setUser] = useState<CloudUser | null>(null);
  const [cloudConfigured, setCloudConfigured] = useState<boolean>(false);
  const [syncState, setSyncState] = useState<'idle' | 'syncing' | 'saved' | 'error'>('idle');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authNotice, setAuthNotice] = useState<{ type: 'success' | 'warn'; text: string } | null>(
    null
  );

  useEffect(() => {
    saveBank(questions);
  }, [questions]);

  useEffect(() => {
    saveSessions(sessions);
  }, [sessions]);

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
    if (authParam) {
      if (authParam === 'success') {
        setAuthNotice({
          type: 'success',
          text: 'Berhasil masuk dengan Google. Riwayat latihan kamu kini tersinkron otomatis ke Neon DB.',
        });
      } else if (authParam === 'cancelled') {
        setAuthNotice({
          type: 'warn',
          text: 'Login Google dibatalkan. Kamu tetap bisa berlatih bebas dengan penyimpanan lokal.',
        });
      } else {
        setAuthNotice({
          type: 'warn',
          text: 'Gagal memverifikasi login Google. Silakan coba masuk kembali beberapa saat lagi.',
        });
      }
      params.delete('auth');
      const nextUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}${window.location.hash}`;
      window.history.replaceState({}, '', nextUrl);
    }

    let cancelled = false;
    fetchAuthState().then((state) => {
      if (cancelled) return;
      setCloudConfigured(state.configured);
      setUser(state.user);
      if (state.user) {
        void hydrateAndMergeCloud();
      }
    });
    return () => {
      cancelled = true;
    };
  }, [hydrateAndMergeCloud]);

  const handleStartExam = (config: ExamLaunchConfig) => {
    clearActiveExamDraft();
    setActiveDraft(null);
    const stamped: ExamLaunchConfig = {
      ...config,
      sessionId: createExamSessionId(),
    };
    setActiveExam(stamped);
    setActiveView('exam');
  };

  const handleResumeExam = () => {
    if (!activeExam && activeDraft) {
      setActiveExam(activeDraft.config);
    }
    setActiveView('exam');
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
    setAuthNotice({
      type: 'success',
      text: 'Kamu sudah keluar dari akun Google. Riwayat baru akan disimpan lokal di browser ini.',
    });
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
    setActiveTrack(target.track);
    setActiveView(target.view);
    if (target.view !== 'blog') {
      const params = new URLSearchParams(window.location.search);
      if (params.has('blog')) {
        params.delete('blog');
        const nextUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}${window.location.hash}`;
        window.history.replaceState({}, '', nextUrl);
      }
      setInitialBlogSlug(null);
    }
    if (target.materialGroup) {
      setMaterialGroup(target.materialGroup);
    } else if (target.view === 'materials') {
      setMaterialGroup(target.track === 'TOEFL' ? 'TOEFL' : 'ALL');
    }
  };

  const handleBlogSlugChange = useCallback((slug: string | null) => {
    setInitialBlogSlug(slug);
    const params = new URLSearchParams(window.location.search);
    if (slug) {
      params.set('blog', slug);
    } else {
      params.delete('blog');
    }
    const nextUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}${window.location.hash}`;
    window.history.replaceState({}, '', nextUrl);
  }, []);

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
        onOpenLogin={() => setAuthModalOpen(true)}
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
            onOpenLogin={() => setAuthModalOpen(true)}
            onDeleteSession={handleDeleteSession}
            onStartExam={handleStartExam}
            onGoImport={() => setActiveView('import')}
            onGoBank={() => setActiveView('bank')}
            onGoMaterials={(group) => {
              setMaterialGroup(group ?? (activeTrack === 'TOEFL' ? 'TOEFL' : 'ALL'));
              setActiveView('materials');
            }}
            onGoTimeline={() => {
              setActiveTrack('CPNS');
              setActiveView('timeline');
            }}
            onGoBlog={() => {
              setActiveView('blog');
            }}
            onGoProgress={() => {
              setActiveView('progress');
            }}
            onGoMnemonics={() => {
              setActiveView('mnemonics');
            }}
          />
        )}

        {activeView === 'progress' && (
          <ParticipantDashboardView
            user={user}
            sessions={sessions}
            onDeleteSession={handleDeleteSession}
            onOpenLogin={() => setAuthModalOpen(true)}
            onGoTimeline={() => {
              setActiveTrack('CPNS');
              setActiveView('timeline');
            }}
            onGoBlogPlaybook={() => {
              setInitialBlogSlug('playbook-lulus-cpns-2026-1x-tes');
              setActiveView('blog');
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
                setActiveView('exam');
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
              setActiveView('exam');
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
                setActiveView('exam');
              } else if (actionType === 'toefl') {
                setActiveTrack('TOEFL');
                setActiveView('exam');
              } else if (actionType === 'timeline') {
                setActiveTrack('CPNS');
                setActiveView('timeline');
              } else if (actionType === 'materials_cpns') {
                setActiveTrack('CPNS');
                setMaterialGroup('SKD');
                setActiveView('materials');
              } else if (actionType === 'materials_toefl') {
                setActiveTrack('TOEFL');
                setMaterialGroup('TOEFL');
                setActiveView('materials');
              } else if (actionType === 'mnemonics') {
                setActiveView('mnemonics');
              }
            }}
          />
        )}

        {activeView === 'timeline' && (
          <TimelineView
            onGoExam={() => {
              setActiveTrack('CPNS');
              setActiveView('exam');
            }}
            onGoMaterials={() => {
              setActiveTrack('CPNS');
              setMaterialGroup('SKD');
              setActiveView('materials');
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
              setActiveView('dashboard');
            }}
            onGoMaterials={() => {
              if (!activeDraft) setActiveExam(null);
              setMaterialGroup(activeTrack === 'TOEFL' ? 'TOEFL' : 'ALL');
              setActiveView('materials');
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

        {activeView === 'import' && (
          <ImportView onImportQuestions={handleImportQuestions} />
        )}

        {activeView === 'bank' && (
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

      <AuthModal
        open={authModalOpen}
        cloudConfigured={cloudConfigured}
        localSessionsCount={sessions.length}
        onClose={() => setAuthModalOpen(false)}
      />
    </div>
  );
}
export default App;
