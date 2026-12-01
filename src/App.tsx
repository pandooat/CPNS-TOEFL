import { Suspense, lazy, useEffect, useState } from 'react';
import { DashboardView } from './components/DashboardView';
import { TopBar, type DropdownNavTarget, type MaterialGroupPreset } from './components/TopBar';
import { STARTER_QUESTIONS } from './data/starterQuestions';
import { TOEFL_STARTER_QUESTIONS } from './data/toeflQuestions';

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
import type {
  AppView,
  ExamLaunchConfig,
  ExamSessionResult,
  ExamTrack,
  UniversalQuestion,
} from './types/question';
import { CATEGORY_META, loadSavedBank, loadSavedSessions, saveBank, saveSessions } from './utils/scoring';

const ALL_STARTER_QUESTIONS: UniversalQuestion[] = [
  ...STARTER_QUESTIONS,
  ...TOEFL_STARTER_QUESTIONS,
];

export function App() {
  const [activeView, setActiveView] = useState<AppView>('dashboard');
  const [activeTrack, setActiveTrack] = useState<ExamTrack>('ALL');
  const [materialGroup, setMaterialGroup] = useState<MaterialGroupPreset>('ALL');
  const [questions, setQuestions] = useState<UniversalQuestion[]>(() =>
    loadSavedBank(ALL_STARTER_QUESTIONS)
  );
  const [sessions, setSessions] = useState<ExamSessionResult[]>(() => loadSavedSessions());
  const [activeExam, setActiveExam] = useState<ExamLaunchConfig | null>(null);

  useEffect(() => {
    saveBank(questions);
  }, [questions]);

  useEffect(() => {
    saveSessions(sessions);
  }, [sessions]);

  const handleStartExam = (config: ExamLaunchConfig) => {
    setActiveExam({ ...config });
    setActiveView('exam');
  };

  const handleCompleteSession = (result: ExamSessionResult) => {
    setSessions((prev) => [result, ...prev]);
  };

  const handleImportQuestions = (
    incoming: UniversalQuestion[],
    replaceAll: boolean,
    startImmediately: boolean
  ) => {
    const nextBank = replaceAll ? incoming : [...incoming, ...questions];
    setQuestions(nextBank);
    if (startImmediately) {
      setActiveExam({
        title: `Latihan Import (${incoming.length} Soal)`,
        mode: 'active',
        durationMin: Math.max(10, Math.ceil(incoming.length * 1.2)),
        questionIds: incoming.map((q) => q.id),
      });
      setActiveView('exam');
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
    if (target.materialGroup) {
      setMaterialGroup(target.materialGroup);
    } else if (target.view === 'materials') {
      setMaterialGroup(target.track === 'TOEFL' ? 'TOEFL' : 'ALL');
    }
  };

  const cpnsCount = questions.filter((q) => CATEGORY_META[q.category].track === 'CPNS').length;
  const toeflCount = questions.filter((q) => CATEGORY_META[q.category].track === 'TOEFL').length;

  return (
    <div className="app-shell">
      <TopBar
        activeView={activeView}
        activeTrack={activeTrack}
        activeMaterialGroup={materialGroup}
        onNavigateTarget={handleNavigateTarget}
        totalQuestions={questions.length}
        cpnsCount={cpnsCount}
        toeflCount={toeflCount}
        hasActiveExam={Boolean(activeExam)}
      />

      <main className="main-container">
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
            onExitToDashboard={() => setActiveView('dashboard')}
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

      <footer className="footer-bar">
        <div className="footer-inner">
          <span>LokaUji 2026 · CPNS (KepmenPANRB 2026) & TOEFL ITP (Skala ETS 310–677)</span>
          <span className="mono">Tersimpan lokal di browser</span>
        </div>
      </footer>
    </div>
  );
}
export default App;
