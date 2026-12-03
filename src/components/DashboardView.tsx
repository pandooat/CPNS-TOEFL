import { useEffect, useMemo, useState } from 'react';
import type {
  ExamLaunchConfig,
  ExamSessionResult,
  ExamTrack,
  UniversalQuestion,
} from '../types/question';
import {
  ALL_COGNITIVE_LEVELS,
  ALL_ERROR_TAGS,
  CATEGORY_META,
  LEVEL_META,
  convertToeflSectionScore,
  formatDuration,
  getEffectiveLevel,
} from '../utils/scoring';
import { getActiveAndNextStages, getDaysUntil } from '../data/sscasnTimeline';
import { TIU_2026_SOURCE_NAME } from '../data/tiu2026Expansion';
import type { CloudUser } from '../services/cloudAuth';
import {
  evaluateFeatureAccess,
  getGuestTrackUsage,
  isMemberVerified,
  isProUser,
  readPersistedGuestUsage,
  type AccessDecision,
} from '../utils/accessControl';
import { computeLiveDraftTiming, countDraftAnswered, type ActiveExamDraft } from '../utils/examDraft';
import { GoogleLogoIcon } from './AuthModal';

interface DashboardViewProps {
  activeTrack: ExamTrack;
  onSelectTrack: (track: ExamTrack) => void;
  questions: UniversalQuestion[];
  sessions: ExamSessionResult[];
  activeDraft: ActiveExamDraft | null;
  onResumeExam: () => void;
  onDiscardActiveExam: () => void;
  user: CloudUser | null;
  syncState: 'idle' | 'syncing' | 'saved' | 'error';
  onOpenLogin: () => void;
  onOpenOnboarding: () => void;
  onAccessDenied: (decision: Extract<AccessDecision, { allowed: false }>) => void;
  onDeleteSession: (sessionId: string) => void;
  onStartExam: (config: ExamLaunchConfig) => void;
  onGoImport: () => void;
  onGoBank: () => void;
  onGoMaterials: (group?: 'ALL' | 'SKD' | 'SKB' | 'TOEFL') => void;
  onGoTimeline: () => void;
  onGoBlog: () => void;
  onGoProgress: () => void;
  onGoMnemonics: () => void;
}

const EXAM_SETS: (1 | 2 | 3)[] = [1, 2, 3];

const FRIENDLY_LEVEL_LABEL: Record<string, string> = {
  LOTS: 'Dasar',
  MOTS: 'Menengah',
  HOTS: 'Analisis',
  HOTS_PLUS: 'Lanjutan',
};

export function DashboardView({
  activeTrack,
  onSelectTrack,
  questions,
  sessions,
  activeDraft,
  onResumeExam,
  onDiscardActiveExam,
  user,
  syncState,
  onOpenLogin,
  onOpenOnboarding,
  onAccessDenied,
  onDeleteSession,
  onStartExam,
  onGoImport,
  onGoBank,
  onGoMaterials,
  onGoTimeline,
  onGoBlog,
  onGoProgress,
  onGoMnemonics,
}: DashboardViewProps) {
  const [selectedSet, setSelectedSet] = useState<1 | 2 | 3>(1);
  const [shuffleOptions, setShuffleOptions] = useState(true);
  const [historyTab, setHistoryTab] = useState<'history' | 'errors'>('history');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());

  const verifiedMember = isMemberVerified(user);
  const proMember = isProUser(user);
  const isSuperadmin = Boolean(user?.isSuperadmin);
  const guestUsage = useMemo(
    () => getGuestTrackUsage(sessions, readPersistedGuestUsage()),
    [sessions]
  );

  // If user logs out while viewing Sesi 2/3, revert cleanly to Sesi 1
  useEffect(() => {
    if (selectedSet === 3 && !proMember) {
      setSelectedSet(verifiedMember ? 2 : 1);
    } else if (selectedSet === 2 && !verifiedMember) {
      setSelectedSet(1);
    }
  }, [selectedSet, verifiedMember, proMember]);

  const handleSelectSessionSet = (setNum: 1 | 2 | 3) => {
    if (setNum === 2) {
      const decision = evaluateFeatureAccess('session_2', user);
      if (!decision.allowed) {
        onAccessDenied(decision);
        return;
      }
    }
    if (setNum === 3) {
      const decision = evaluateFeatureAccess('session_3', user);
      if (!decision.allowed) {
        onAccessDenied(decision);
        return;
      }
    }
    setSelectedSet(setNum);
  };

  // Tick live on Dashboard while an unpaused exam draft is running
  useEffect(() => {
    if (!activeDraft || activeDraft.isPaused) return;
    setNowMs(Date.now());
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [activeDraft]);

  // Keep workspace focused on one track at a time (CPNS or TOEFL)
  const focusedTrack: 'CPNS' | 'TOEFL' = activeTrack === 'TOEFL' ? 'TOEFL' : 'CPNS';

  const getSkdSetQuestions = (setNum: 1 | 2 | 3) => {
    const inSet = questions.filter((q) => q.examSet === setNum);
    return [
      ...inSet.filter((q) => q.category === 'TWK').slice(0, 30),
      ...inSet.filter((q) => q.category === 'TIU').slice(0, 35),
      ...inSet.filter((q) => q.category === 'TKP').slice(0, 45),
    ];
  };

  const getSkbSetQuestions = (setNum: 1 | 2 | 3) => {
    const inSet = questions.filter((q) => q.examSet === setNum);
    return [
      ...inSet.filter((q) => q.category === 'SKB_BPKP').slice(0, 45),
      ...inSet.filter((q) => q.category === 'SKB_KEMENKEU').slice(0, 40),
      ...inSet.filter((q) => q.category === 'CAATS').slice(0, 15),
    ];
  };

  const getToeflSetQuestions = (setNum: 1 | 2 | 3) => {
    const inSet = questions.filter((q) => (q.examSet ?? 1) === setNum);
    return [
      ...inSet.filter((q) => q.category === 'TOEFL_LISTENING'),
      ...inSet.filter((q) => q.category === 'TOEFL_STRUCTURE'),
      ...inSet.filter((q) => q.category === 'TOEFL_READING'),
    ];
  };

  const activeSkdQuestions = getSkdSetQuestions(selectedSet);
  const activeSkbQuestions = getSkbSetQuestions(selectedSet);
  const activeToeflQuestions = getToeflSetQuestions(selectedSet);

  const activeTwk = activeSkdQuestions.filter((q) => q.category === 'TWK');
  const activeTiu = activeSkdQuestions.filter((q) => q.category === 'TIU');
  const activeTkp = activeSkdQuestions.filter((q) => q.category === 'TKP');

  const activeToeflListening = activeToeflQuestions.filter((q) => q.category === 'TOEFL_LISTENING');
  const activeToeflStructure = activeToeflQuestions.filter((q) => q.category === 'TOEFL_STRUCTURE');
  const activeToeflReading = activeToeflQuestions.filter((q) => q.category === 'TOEFL_READING');

  // 15-question beginner warm-up tailored to the active track
  const warmupQuestions = useMemo(() => {
    if (focusedTrack === 'TOEFL') {
      return [
        ...activeToeflListening.slice(0, 5),
        ...activeToeflStructure.slice(0, 5),
        ...activeToeflReading.slice(0, 5),
      ].slice(0, 15);
    }
    return [...activeTwk.slice(0, 5), ...activeTiu.slice(0, 5), ...activeTkp.slice(0, 5)].slice(
      0,
      15
    );
  }, [
    focusedTrack,
    activeTwk,
    activeTiu,
    activeTkp,
    activeToeflListening,
    activeToeflStructure,
    activeToeflReading,
  ]);

  const clozeQuestions = questions.filter((q) => q.type === 'cloze');
  const tiu2026Questions = useMemo(
    () =>
      questions.filter(
        (q) => q.sourceName === TIU_2026_SOURCE_NAME || q.id.startsWith('tiu2026-')
      ),
    [questions]
  );
  const tiu2026Verbal = useMemo(
    () => tiu2026Questions.filter((q) => !q.svgFigure),
    [tiu2026Questions]
  );
  const tiu2026Figural = useMemo(
    () => tiu2026Questions.filter((q) => Boolean(q.svgFigure)),
    [tiu2026Questions]
  );
  const importedCustom = questions.filter(
    (q) => q.sourceFormat && q.sourceFormat !== 'STARTER' && q.sourceFormat !== 'ANKI'
  );

  const skdStats = (['TWK', 'TIU', 'TKP'] as const).map((cat) => {
    const meta = CATEGORY_META[cat];
    let earned = 0;
    let possible = 0;
    for (const s of sessions) {
      const b = s.breakdown.find((x) => x.category === cat);
      if (b) {
        earned += b.score;
        possible += b.maxScore;
      }
    }
    const pct = possible > 0 ? Math.round((earned / possible) * 100) : null;
    const projectedOfficial =
      pct !== null && meta.officialCount ? Math.round((pct / 100) * meta.officialCount * 5) : null;
    const passed =
      projectedOfficial !== null && meta.passingGrade ? projectedOfficial >= meta.passingGrade : false;

    return { cat, meta, pct, projectedOfficial, passed };
  });

  const toeflStats = (
    [
      { cat: 'TOEFL_LISTENING' as const, short: 'Listening' },
      { cat: 'TOEFL_STRUCTURE' as const, short: 'Structure' },
      { cat: 'TOEFL_READING' as const, short: 'Reading' },
    ] as const
  ).map(({ cat, short }) => {
    let correct = 0;
    let total = 0;
    for (const s of sessions) {
      const b = s.breakdown.find((x) => x.category === cat);
      if (b) {
        correct += b.correctCount;
        total += b.total;
      }
    }
    const scaled = total > 0 ? convertToeflSectionScore(cat, correct, total) : null;
    return { cat, short, scaled };
  });

  const latestToeflSession = sessions.find((s) => Boolean(s.toeflScore));
  const projectedToeflTotal =
    toeflStats.every((t) => t.scaled !== null)
      ? Math.round(
          (((toeflStats[0].scaled ?? 31) +
            (toeflStats[1].scaled ?? 31) +
            (toeflStats[2].scaled ?? 31)) *
            10) /
            3
        )
      : latestToeflSession?.toeflScore?.totalScaled ?? null;

  const levelStats = ALL_COGNITIVE_LEVELS.map((lvl) => {
    const matched = questions.filter((q) => getEffectiveLevel(q).difficultyLevel === lvl);
    return {
      level: lvl,
      meta: LEVEL_META[lvl],
      friendlyName: FRIENDLY_LEVEL_LABEL[lvl] ?? lvl,
      count: matched.length,
      questionIds: matched.map((q) => q.id),
    };
  });

  const errorTotals = ALL_ERROR_TAGS.map((tag) => ({
    tag,
    count: sessions.reduce((acc, s) => acc + (s.errorCounts[tag] ?? 0), 0),
  }));
  const totalTaggedErrors = errorTotals.reduce((a, b) => a + b.count, 0);

  const sscasnSnapshot = useMemo(() => {
    const today = new Date();
    const { activeStages, nextStage } = getActiveAndNextStages(today);
    const primaryStage =
      activeStages.length > 0 ? activeStages[activeStages.length - 1] : nextStage;
    const daysToRegClose = getDaysUntil('2026-12-21', today);
    const daysToSkd = getDaysUntil('2027-02-02', today);
    return {
      isActive: activeStages.length > 0,
      primaryStage,
      daysToRegClose,
      daysToSkd,
    };
  }, []);

  const formatDayBadge = (days: number) =>
    days > 0 ? `H-${days}` : days === 0 ? 'Hari ini' : 'Selesai';

  const launchWarmup = () => {
    if (warmupQuestions.length === 0) return;
    onStartExam({
      title: `Latihan Cepat ${focusedTrack} Sesi ${selectedSet} (${warmupQuestions.length} Soal · 15 Menit)`,
      mode: 'active',
      examSet: selectedSet,
      shuffleOptions: focusedTrack === 'CPNS' ? shuffleOptions : false,
      durationMin: 15,
      questionIds: warmupQuestions.map((q) => q.id),
    });
  };

  const activeDraftAnswered = countDraftAnswered(activeDraft);
  const activeDraftTiming = activeDraft ? computeLiveDraftTiming(activeDraft, nowMs) : null;

  return (
    <div>
      {/* Active Exam Resume Banner (ticks live unless user explicitly paused) */}
      {activeDraft && activeDraftTiming && (
        <section className="resume-exam-banner" role="region" aria-label="Lanjutkan sesi ujian aktif">
          <div className="resume-exam-info">
            <div className="resume-exam-badges">
              <span className={`tag ${activeDraft.isPaused ? 'tag-blue' : 'tag-lime'}`}>
                {activeDraft.isPaused
                  ? 'Sesi Dijeda'
                  : activeDraftTiming.secondsLeft === 0
                    ? 'Waktu Habis'
                    : 'Timer Berjalan'}
              </span>
              <span className="mono resume-exam-meta">
                Soal {activeDraft.currentIndex + 1}/{activeDraft.config.questionIds.length} ·{' '}
                {activeDraftAnswered} dijawab · Sisa {formatDuration(activeDraftTiming.secondsLeft)}
              </span>
            </div>
            <div className="resume-exam-title">{activeDraft.config.title}</div>
          </div>
          <div className="resume-exam-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={onResumeExam}>
              {activeDraftTiming.secondsLeft === 0 ? 'Lihat Hasil Ujian' : 'Lanjutkan Ujian'}
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onDiscardActiveExam}>
              Batalkan Sesi
            </button>
          </div>
        </section>
      )}

      {/* 1. Hero Section (design.md Section 4.2 — Vibrant Modern EdTech + Clean Focus) */}
      <section className="edtech-hero" aria-labelledby="hero-heading">
        <div className="edtech-hero-copy">
          <div className="workspace-controls">
            <div className="track-tabs" role="tablist" aria-label="Pilih jalur fokus skor">
              <button
                type="button"
                role="tab"
                aria-selected={focusedTrack === 'CPNS'}
                className={`track-tab-btn ${focusedTrack === 'CPNS' ? 'active' : ''}`}
                onClick={() => onSelectTrack('CPNS')}
              >
                CPNS 2026
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={focusedTrack === 'TOEFL'}
                className={`track-tab-btn ${focusedTrack === 'TOEFL' ? 'active' : ''}`}
                onClick={() => onSelectTrack('TOEFL')}
              >
                TOEFL ITP
              </button>
            </div>

            <div className="session-selector" role="group" aria-label="Pilih sesi paket soal">
              {EXAM_SETS.map((setNum) => {
                const locked =
                  (setNum === 2 && !verifiedMember) || (setNum === 3 && !proMember);
                return (
                  <button
                    key={`sess-${setNum}`}
                    type="button"
                    className={`session-selector-btn ${selectedSet === setNum ? 'active' : ''} ${locked ? 'locked' : ''}`}
                    aria-pressed={selectedSet === setNum}
                    onClick={() => handleSelectSessionSet(setNum)}
                    title={
                      setNum === 1
                        ? 'Gratis 1x sesi CPNS & 1x sesi TOEFL untuk tamu'
                        : setNum === 2
                          ? verifiedMember
                            ? 'Sesi 2 aktif untuk Member'
                            : 'Login Google & lengkapi profil untuk membuka Sesi 2'
                          : proMember
                            ? 'Sesi 3 aktif untuk Member Pro'
                            : 'Tersedia untuk Member Pro'
                    }
                  >
                    <span>
                      Sesi {setNum}
                      {setNum === 3 && !proMember ? ' Pro' : ''}
                    </span>
                    {locked && (
                      <span className="session-lock-icon" aria-hidden="true">
                        🔒
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <h1 id="hero-heading" className="edtech-hero-title">
            <span className="edtech-hero-line1">Siap Lulus Tes</span>
            <span className="edtech-hero-line2">
              <span>CPNS &amp;</span>
              <span className="hero-lime-highlight">TOEFL</span>
              <span className="hero-cursor-badge" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 3l7.5 18 2.6-6.9L21 11.5 4 3z" />
                </svg>
              </span>
            </span>
          </h1>

          <p className="edtech-hero-desc">
            Platform latihan soal berbasis CAT BKN dan simulasi TOEFL ITP Prediction dengan
            pembahasan lengkap, timer otomatis, dan analisis skor real-time.
          </p>

          <div className="edtech-hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              disabled={
                focusedTrack === 'CPNS'
                  ? activeSkdQuestions.length === 0
                  : activeToeflQuestions.length === 0
              }
              onClick={() => {
                if (focusedTrack === 'CPNS') {
                  onStartExam({
                    title: `Tryout Akbar SKD CPNS 2026 Sesi ${selectedSet} (${activeSkdQuestions.length} Soal · 100 Menit)`,
                    mode: 'cat',
                    officialType: 'skd_real',
                    examSet: selectedSet,
                    shuffleOptions,
                    durationMin: 100,
                    questionIds: activeSkdQuestions.map((q) => q.id),
                  });
                } else {
                  onStartExam({
                    title: `TOEFL ITP Prediction Sesi ${selectedSet} (${activeToeflQuestions.length} Soal · 50 Menit)`,
                    mode: 'cat',
                    officialType: 'toefl_real',
                    examSet: selectedSet,
                    shuffleOptions: false,
                    durationMin: 50,
                    questionIds: activeToeflQuestions.map((q) => q.id),
                  });
                }
              }}
            >
              Mulai Latihan {focusedTrack}
            </button>

            <button type="button" className="btn btn-lime" onClick={onGoProgress}>
              <span>Lihat Skor Saya</span>
              <span className="btn-arrow-circle" aria-hidden="true">
                →
              </span>
            </button>
          </div>
        </div>

        {/* Hero Right: Live Exam Readiness Card inside Neon Lime-Yellow Frame (#E6F000) */}
        <div className="hero-lime-frame">
          <aside className="sim-readiness-card" aria-label="Ringkasan kesiapan skor">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <div>
                <div className="section-kicker" style={{ marginBottom: '2px' }}>
                  Proyeksi skor real-time
                </div>
                <h2 className="section-title" style={{ fontSize: '18px' }}>
                  {focusedTrack === 'CPNS' ? 'Ambang Batas SKD' : 'Skor Skala ETS'}
                </h2>
              </div>
              <span className="tag tag-blue">Sesi {selectedSet}</span>
            </div>

            {focusedTrack === 'CPNS' ? (
              <div className="readiness-score-grid">
                {skdStats.map(({ cat, meta, projectedOfficial, passed }) => (
                  <div key={cat} className="readiness-cell">
                    <div className="readiness-cell-label">{cat}</div>
                    <div className="readiness-cell-val">
                      {projectedOfficial !== null ? projectedOfficial : '--'}
                    </div>
                    <div
                      className="readiness-cell-sub"
                      style={{ color: passed ? 'var(--status-pass)' : undefined }}
                    >
                      {projectedOfficial !== null
                        ? passed
                          ? 'Lulus PG'
                          : `PG ${meta.passingGrade}`
                        : `PG ${meta.passingGrade}`}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    marginBottom: '10px',
                  }}
                >
                  <span className="mono" style={{ fontSize: '26px', fontWeight: 700 }}>
                    {projectedToeflTotal !== null ? `${projectedToeflTotal}` : '--'}
                    <span style={{ fontSize: '14px', color: 'var(--ink-muted)' }}> / 677</span>
                  </span>
                  <span className="tag tag-blue">
                    {latestToeflSession?.toeflScore
                      ? `CEFR ${latestToeflSession.toeflScore.cefrLevel}`
                      : 'Belum diuji'}
                  </span>
                </div>
                <div className="readiness-score-grid">
                  {toeflStats.map(({ cat, short, scaled }) => (
                    <div key={cat} className="readiness-cell">
                      <div className="readiness-cell-label">{short}</div>
                      <div className="readiness-cell-val">{scaled !== null ? scaled : '--'}</div>
                      <div className="readiness-cell-sub">31-68</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="warmup-row">
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '13px', fontWeight: 700 }}>Mini Quiz Harian 15 menit</div>
                <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                  15 soal {focusedTrack} dengan pembahasan langsung
                </div>
              </div>
              <button
                type="button"
                className="btn btn-ink btn-sm btn-mobile-icon"
                onClick={launchWarmup}
                aria-label="Mulai Mini Quiz Harian 15 menit"
                title="Mulai Mini Quiz Harian"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ marginLeft: '1px' }}>
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
                <span className="btn-label-desktop">Mulai</span>
              </button>
            </div>
          </aside>
        </div>
      </section>

      {/* 2. Seksi Unggulan: "Tryout Populer" (design.md Section 4.3 — Vibrant Gradient Container) */}
      <section className="featured-gradient-shell" aria-labelledby="featured-tryout-heading">
        <div className="featured-inner-card">
          <div className="featured-section-head">
            <h2 id="featured-tryout-heading" className="featured-pill-heading">
              <span>Tryout Populer</span>
              <span className="featured-pill-arrow" aria-hidden="true">
                →
              </span>
            </h2>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
              Paket aktif: Sesi {selectedSet} dari 3 · Timer CAT &amp; Skor Otomatis
            </span>
          </div>

          <div className="featured-3col-grid">
            <article className="edtech-package-card">
              <div className="edtech-package-card-head">
                <span className="tag tag-blue">CAT BKN</span>
                <span className="edtech-card-meta">
                  {activeSkdQuestions.length} Soal · 100 Menit
                </span>
              </div>
              <h3 className="edtech-card-title">Tryout Akbar SKD CPNS 2026</h3>
              <p className="edtech-card-desc">
                Simulasi penuh TWK (30), TIU (35), dan TKP (45) sesuai ambang batas KemenPAN-RB
                65 / 80 / 166.
              </p>
              <div className="edtech-card-footer">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={activeSkdQuestions.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `Tryout Akbar SKD CPNS 2026 Sesi ${selectedSet} (${activeSkdQuestions.length} Soal · 100 Menit)`,
                      mode: 'cat',
                      officialType: 'skd_real',
                      examSet: selectedSet,
                      shuffleOptions,
                      durationMin: 100,
                      questionIds: activeSkdQuestions.map((q) => q.id),
                    })
                  }
                >
                  Mulai Tryout
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={activeSkdQuestions.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `Belajar SKD Sesi ${selectedSet} (${activeSkdQuestions.length} Soal)`,
                      mode: 'active',
                      officialType: 'skd_real',
                      examSet: selectedSet,
                      shuffleOptions,
                      durationMin: 100,
                      questionIds: activeSkdQuestions.map((q) => q.id),
                    })
                  }
                >
                  Mode Belajar
                </button>
              </div>
            </article>

            <article className="edtech-package-card">
              <div className="edtech-package-card-head">
                <span className="tag tag-blue">ETS 310-677</span>
                <span className="edtech-card-meta">
                  {activeToeflQuestions.length} Soal · 50 Menit
                </span>
              </div>
              <h3 className="edtech-card-title">TOEFL ITP Prediction Full Test</h3>
              <p className="edtech-card-desc">
                Listening audio 1x putar, Structure &amp; Written Expression, dan Reading akademik
                dengan konversi skor ETS.
              </p>
              <div className="edtech-card-footer">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={activeToeflQuestions.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `TOEFL ITP Prediction Sesi ${selectedSet} (${activeToeflQuestions.length} Soal · 50 Menit)`,
                      mode: 'cat',
                      officialType: 'toefl_real',
                      examSet: selectedSet,
                      shuffleOptions: false,
                      durationMin: 50,
                      questionIds: activeToeflQuestions.map((q) => q.id),
                    })
                  }
                >
                  Mulai TOEFL
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={activeToeflQuestions.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `Belajar TOEFL Sesi ${selectedSet} + Transkrip (${activeToeflQuestions.length} Soal)`,
                      mode: 'active',
                      officialType: 'toefl_real',
                      examSet: selectedSet,
                      shuffleOptions: false,
                      durationMin: 60,
                      questionIds: activeToeflQuestions.map((q) => q.id),
                    })
                  }
                >
                  + Transkrip
                </button>
              </div>
            </article>

            <article className="edtech-package-card">
              <div className="edtech-package-card-head">
                <span className="tag tag-lime">HOTS HARIAN</span>
                <span className="edtech-card-meta">15 Soal · 15 Menit</span>
              </div>
              <h3 className="edtech-card-title">Mini Quiz Harian ({focusedTrack})</h3>
              <p className="edtech-card-desc">
                Pemanasan cepat campuran subtes dengan pembahasan instan agar konsisten latihan
                setiap hari.
              </p>
              <div className="edtech-card-footer">
                <button type="button" className="btn btn-lime btn-sm" onClick={launchWarmup}>
                  <span>Kerjakan Quiz</span>
                  <span className="btn-arrow-circle" style={{ width: '24px', height: '24px', fontSize: '12px' }} aria-hidden="true">
                    →
                  </span>
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. Seksi Kategori 1: "Latihan Soal CPNS (SKD & SKB)" (design.md Section 4.4 — 4-Col Grid) */}
      <section className="cpns-section" aria-labelledby="cpns-section-heading">
        <div className="subtest-section-head">
          <div>
            <h2 id="cpns-section-heading" className="section-title">
              Latihan Soal CPNS (SKD &amp; SKB)
            </h2>
            <p className="workspace-subtitle">
              Pilih subtes spesifik untuk melatih kecepatan dan ketepatan sesuai kisi-kisi BKN.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onGoMaterials('SKD')}
          >
            Baca Materi CPNS
          </button>
        </div>

        <div className="cpns-4col-grid">
          <article className="cpns-portrait-card">
            <div className="edtech-package-card-head">
              <span className="tag tag-blue">TWK</span>
              <span className="edtech-card-meta">PG 65</span>
            </div>
            <h3 className="edtech-card-title">Tes Wawasan Kebangsaan</h3>
            <p className="edtech-card-desc">
              Pancasila, UUD 1945, pilar negara, nasionalisme, integritas, dan bahasa Indonesia.
            </p>
            <div className="edtech-card-meta" style={{ marginTop: 'auto' }}>
              {activeTwk.length} soal · 25 menit
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ width: '100%' }}
              disabled={activeTwk.length === 0}
              onClick={() =>
                onStartExam({
                  title: `Latihan TWK Sesi ${selectedSet} (${activeTwk.length} Soal)`,
                  mode: 'active',
                  examSet: selectedSet,
                  shuffleOptions,
                  durationMin: 25,
                  questionIds: activeTwk.map((q) => q.id),
                })
              }
            >
              Latih TWK
            </button>
          </article>

          <article className="cpns-portrait-card">
            <div className="edtech-package-card-head">
              <span className="tag tag-blue">TIU</span>
              <span className="edtech-card-meta">PG 80</span>
            </div>
            <h3 className="edtech-card-title">Tes Intelegensia Umum</h3>
            <p className="edtech-card-desc">
              Silogisme, analitis, penalaran induktif 2026, deret hitung, serta figural &amp;
              matriks 3×3.
            </p>
            <div className="edtech-card-meta" style={{ marginTop: 'auto' }}>
              {activeTiu.length} soal · 35 menit
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ width: '100%' }}
              disabled={activeTiu.length === 0}
              onClick={() =>
                onStartExam({
                  title: `Latihan TIU Sesi ${selectedSet} (${activeTiu.length} Soal)`,
                  mode: 'active',
                  examSet: selectedSet,
                  shuffleOptions,
                  durationMin: 35,
                  questionIds: activeTiu.map((q) => q.id),
                })
              }
            >
              Latih TIU
            </button>
          </article>

          <article className="cpns-portrait-card">
            <div className="edtech-package-card-head">
              <span className="tag tag-blue">TKP</span>
              <span className="edtech-card-meta">PG 166</span>
            </div>
            <h3 className="edtech-card-title">Tes Karakteristik Pribadi</h3>
            <p className="edtech-card-desc">
              Pelayanan publik, jejaring kerja, sosial budaya, TIK kerja, dan anti-radikalisme.
            </p>
            <div className="edtech-card-meta" style={{ marginTop: 'auto' }}>
              {activeTkp.length} soal · 40 menit
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              style={{ width: '100%' }}
              disabled={activeTkp.length === 0}
              onClick={() =>
                onStartExam({
                  title: `Latihan TKP Sesi ${selectedSet} (${activeTkp.length} Soal)`,
                  mode: 'active',
                  examSet: selectedSet,
                  shuffleOptions,
                  durationMin: 40,
                  questionIds: activeTkp.map((q) => q.id),
                })
              }
            >
              Latih TKP
            </button>
          </article>

          <article className="cpns-portrait-card">
            <div className="edtech-package-card-head">
              <span className="tag tag-lime">SKB</span>
              <span className="edtech-card-meta">Bobot 60%</span>
            </div>
            <h3 className="edtech-card-title">Seleksi Kompetensi Bidang</h3>
            <p className="edtech-card-desc">
              Auditor BPKP, Kemenkeu, akuntansi pemerintahan, pengawasan intern, dan CAATs.
            </p>
            <div className="edtech-card-meta" style={{ marginTop: 'auto' }}>
              {activeSkbQuestions.length} soal · 90 menit
            </div>
            <button
              type="button"
              className="btn btn-ink btn-sm"
              style={{ width: '100%' }}
              disabled={activeSkbQuestions.length === 0}
              onClick={() =>
                onStartExam({
                  title: `Simulasi SKB Sesi ${selectedSet} (${activeSkbQuestions.length} Soal · 90 Menit)`,
                  mode: 'cat',
                  officialType: 'skb_real',
                  examSet: selectedSet,
                  shuffleOptions,
                  durationMin: 90,
                  questionIds: activeSkbQuestions.map((q) => q.id),
                })
              }
            >
              Mulai CAT SKB
            </button>
          </article>
        </div>

        {tiu2026Questions.length > 0 && (
          <article className="tiu2026-spotlight" aria-labelledby="tiu2026-spotlight-heading">
            <div className="tiu2026-spotlight-copy">
              <div className="tiu2026-spotlight-badges">
                <span className="tag tag-lime">UPDATE KISI-KISI 2026</span>
                <span className="tag tag-blue">{tiu2026Questions.length} Soal Baru · HOTS/HOTS+</span>
                {!proMember && <span className="tag tag-warn">Member Pro 🔒</span>}
              </div>
              <h3 id="tiu2026-spotlight-heading" className="tiu2026-spotlight-title">
                Paket Khusus TIU CPNS 2026: Induktif, Matriks 3×3 &amp; Penalaran Mendalam
              </h3>
              <p className="tiu2026-spotlight-desc">
                Mencakup Silogisme &amp; Analitis yang diperdalam, model baru{' '}
                <strong>Penalaran Induktif</strong> (pola, tren, generalisasi), serta Figural
                Analogi, Serial 4 langkah, dan model baru <strong>Penalaran Matriks 3×3</strong>{' '}
                multi-perspektif dengan ilustrasi SVG tajam.
              </p>
            </div>
            <div className="tiu2026-spotlight-actions">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() =>
                  onStartExam({
                    title: `Paket Khusus TIU CPNS 2026 (${tiu2026Questions.length} Soal · 30 Menit)`,
                    mode: 'active',
                    shuffleOptions,
                    durationMin: 30,
                    questionIds: tiu2026Questions.map((q) => q.id),
                  })
                }
              >
                Latih Semua ({tiu2026Questions.length} Soal)
              </button>
              <button
                type="button"
                className="btn btn-lime btn-sm"
                disabled={tiu2026Verbal.length === 0}
                onClick={() =>
                  onStartExam({
                    title: `TIU 2026 Verbal: Silogisme, Analitis & Induktif (${tiu2026Verbal.length} Soal)`,
                    mode: 'active',
                    shuffleOptions,
                    durationMin: 18,
                    questionIds: tiu2026Verbal.map((q) => q.id),
                  })
                }
              >
                Verbal &amp; Induktif ({tiu2026Verbal.length})
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                disabled={tiu2026Figural.length === 0}
                onClick={() =>
                  onStartExam({
                    title: `TIU 2026 Figural: Analogi, Serial & Matriks 3x3 (${tiu2026Figural.length} Soal)`,
                    mode: 'active',
                    shuffleOptions: false,
                    durationMin: 15,
                    questionIds: tiu2026Figural.map((q) => q.id),
                  })
                }
              >
                Figural &amp; Matriks ({tiu2026Figural.length})
              </button>
            </div>
          </article>
        )}
      </section>

      {/* 4. Seksi Kategori 2: "Persiapan TOEFL" (design.md Section 4.5 — Cyan-to-Lime Gradient Container) */}
      <section className="toefl-gradient-shell" aria-labelledby="toefl-section-heading">
        <div className="toefl-gradient-head">
          <h2 id="toefl-section-heading" className="toefl-gradient-title">
            Persiapan TOEFL ITP
          </h2>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onGoMaterials('TOEFL')}
          >
            Baca Materi TOEFL (12 Topik)
          </button>
        </div>

        <div className="toefl-3col-grid">
          <article className="toefl-white-card">
            <div className="edtech-package-card-head">
              <span className="tag tag-blue">Section 1</span>
              <span className="edtech-card-meta">{activeToeflListening.length} soal · 18 mnt</span>
            </div>
            <h3 className="edtech-card-title">Listening Comprehension</h3>
            <p className="edtech-card-desc">
              Pemutar audio interaktif untuk dialog pendek (Part A), percakapan kampus (Part B), dan
              kuliah akademik (Part C).
            </p>
            <div className="edtech-card-footer">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ width: '100%' }}
                disabled={activeToeflListening.length === 0}
                onClick={() =>
                  onStartExam({
                    title: `Latihan TOEFL Listening Sesi ${selectedSet} (${activeToeflListening.length} Soal)`,
                    mode: 'active',
                    officialType: 'toefl_real',
                    examSet: selectedSet,
                    durationMin: 18,
                    questionIds: activeToeflListening.map((q) => q.id),
                  })
                }
              >
                Latih Listening
              </button>
            </div>
          </article>

          <article className="toefl-white-card">
            <div className="edtech-package-card-head">
              <span className="tag tag-blue">Section 2</span>
              <span className="edtech-card-meta">{activeToeflStructure.length} soal · 15 mnt</span>
            </div>
            <h3 className="edtech-card-title">Structure &amp; Written Expression</h3>
            <p className="edtech-card-desc">
              Fokus tata bahasa: melengkapi klausa akademik, inversion, parallelism, dan deteksi
              kesalahan struktur kalimat.
            </p>
            <div className="edtech-card-footer">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ width: '100%' }}
                disabled={activeToeflStructure.length === 0}
                onClick={() =>
                  onStartExam({
                    title: `Latihan TOEFL Structure Sesi ${selectedSet} (${activeToeflStructure.length} Soal)`,
                    mode: 'active',
                    officialType: 'toefl_real',
                    examSet: selectedSet,
                    durationMin: 15,
                    questionIds: activeToeflStructure.map((q) => q.id),
                  })
                }
              >
                Latih Structure
              </button>
            </div>
          </article>

          <article className="toefl-white-card">
            <div className="edtech-package-card-head">
              <span className="tag tag-blue">Section 3</span>
              <span className="edtech-card-meta">{activeToeflReading.length} soal · 22 mnt</span>
            </div>
            <h3 className="edtech-card-title">Reading Comprehension</h3>
            <p className="edtech-card-desc">
              Bacaan akademik terstruktur untuk melatih ide utama, kosakata konteks, inferensi, dan
              referensi pronomina.
            </p>
            <div className="edtech-card-footer">
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ width: '100%' }}
                disabled={activeToeflReading.length === 0}
                onClick={() =>
                  onStartExam({
                    title: `Latihan TOEFL Reading Sesi ${selectedSet} (${activeToeflReading.length} Soal)`,
                    mode: 'active',
                    officialType: 'toefl_real',
                    examSet: selectedSet,
                    durationMin: 22,
                    questionIds: activeToeflReading.map((q) => q.id),
                  })
                }
              >
                Latih Reading
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* 4. Lower Split: History + Compact Schedule / Extra Tools */}
      <div id="progres-saya" className="workspace-lower-grid">
        <section className="ledger-panel" aria-labelledby="history-heading">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              flexWrap: 'wrap',
              marginBottom: '14px',
            }}
          >
            <h2 id="history-heading" className="section-title">
              Riwayat Latihan
            </h2>

            <div className="segmented-group" role="tablist" aria-label="Tab riwayat">
              <button
                type="button"
                role="tab"
                aria-selected={historyTab === 'history'}
                className={`segmented-btn ${historyTab === 'history' ? 'active' : ''}`}
                onClick={() => setHistoryTab('history')}
              >
                Riwayat ({sessions.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={historyTab === 'errors'}
                className={`segmented-btn ${historyTab === 'errors' ? 'active' : ''}`}
                onClick={() => setHistoryTab('errors')}
              >
                Catatan Salah
              </button>
            </div>
          </div>

          <div className="cloud-sync-bar">
            {user ? (
              !verifiedMember ? (
                <>
                  <div style={{ minWidth: 0, flex: '1 1 200px' }}>
                    <div style={{ fontSize: '13px', fontWeight: 600 }}>
                      Halo {user.name} — 1 langkah lagi!
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--ink-secondary)' }}>
                      Lengkapi Nama, WhatsApp, Domisili &amp; Tanggal Lahir untuk buka Sesi 2 &amp; Dashboard Formasi.
                    </div>
                  </div>
                  <button type="button" className="btn btn-primary btn-sm" onClick={onOpenOnboarding}>
                    Lengkapi Profil
                  </button>
                </>
              ) : (
                <>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '13px', fontWeight: 600 }}>{user.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                      {isSuperadmin
                        ? 'Superadmin · Semua fitur terbuka'
                        : proMember
                          ? 'Member Pro · Sesi 1–3 & TIU 2026 aktif'
                          : 'Member Terverifikasi · Sesi 1–2 & Cloud aktif'}
                    </div>
                  </div>
                  <span className={`tag ${syncState === 'error' ? 'tag-err' : 'tag-pass'}`}>
                    {syncState === 'syncing'
                      ? 'Menyimpan'
                      : syncState === 'error'
                        ? 'Gagal sinkron'
                        : 'Tersinkron'}
                  </span>
                </>
              )
            ) : (
              <>
                <div style={{ fontSize: '13px', color: 'var(--ink-secondary)', flex: '1 1 200px' }}>
                  {guestUsage.cpnsUsed || guestUsage.toeflUsed
                    ? `Kuota gratis 1× sesi (${[
                        guestUsage.cpnsUsed ? 'CPNS' : null,
                        guestUsage.toeflUsed ? 'TOEFL' : null,
                      ]
                        .filter(Boolean)
                        .join(' & ')}) sudah terpakai. Masuk Google & lengkapi profil untuk buka Sesi 2 + Dashboard Formasi.`
                    : 'Mode tamu: gratis 1× Sesi CPNS & 1× Sesi TOEFL. Masuk Google + isi biodata untuk buka Sesi 2 & sinkron cloud.'}
                </div>
                <button
                  type="button"
                  className="google-signin-btn google-signin-btn-sm"
                  style={{ width: 'auto' }}
                  onClick={onOpenLogin}
                >
                  <GoogleLogoIcon />
                  <span>Masuk Google</span>
                </button>
              </>
            )}
          </div>

          {historyTab === 'history' ? (
            sessions.length === 0 ? (
              <div className="state-box">
                <p style={{ fontWeight: 600, marginBottom: '4px' }}>Belum ada riwayat ujian</p>
                <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginBottom: '12px' }}>
                  Selesaikan satu sesi latihan untuk melihat skor dan riwayat pengerjaan di sini.
                </p>
                <button type="button" className="btn btn-primary btn-sm" onClick={launchWarmup}>
                  Coba 15 Soal {focusedTrack}
                </button>
              </div>
            ) : (
              <div className="table-wrap">
                <table className="ledger-table">
                  <thead>
                    <tr>
                      <th>Paket</th>
                      <th>Skor</th>
                      <th>Waktu</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {sessions.slice(0, 8).map((s) => (
                      <tr key={s.id}>
                        <td>
                          <div style={{ fontWeight: 500 }}>{s.title}</div>
                          <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                            {new Date(s.completedAt).toLocaleDateString('id-ID', {
                              day: '2-digit',
                              month: 'short',
                              year: 'numeric',
                            })}
                          </div>
                        </td>
                        <td className="mono">
                          {s.toeflScore ? `ETS ${s.toeflScore.totalScaled}` : `${s.totalScore}/${s.maxScore}`}
                        </td>
                        <td className="mono">{formatDuration(s.durationSec)}</td>
                        <td style={{ textAlign: 'right' }}>
                          <button
                            type="button"
                            className="btn btn-danger btn-icon-only"
                            onClick={() => onDeleteSession(s.id)}
                            aria-label={`Hapus riwayat ${s.title}`}
                            title="Hapus riwayat"
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                              <path d="M10 11v6M14 11v6" />
                              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          ) : totalTaggedErrors === 0 ? (
            <div className="state-box">
              <p style={{ fontWeight: 600, marginBottom: '4px' }}>Belum ada catatan kesalahan</p>
              <p style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>
                Saat memeriksa jawaban di Mode Belajar, pilih alasan kesalahan agar pola kelemahan
                terkumpul di sini.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {errorTotals.map((item) => {
                const pct =
                  totalTaggedErrors > 0 ? Math.round((item.count / totalTaggedErrors) * 100) : 0;
                return (
                  <div key={item.tag}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '13px',
                        fontWeight: 500,
                      }}
                    >
                      <span>{item.tag}</span>
                      <span className="mono">
                        {item.count} ({pct}%)
                      </span>
                    </div>
                    <div className="meter-bar" aria-hidden="true">
                      <div className="meter-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Right: Compact Schedule + Quiet Extra Tools */}
        <div className="compact-info-stack">
          {focusedTrack === 'CPNS' && (
            <section className="ledger-panel" aria-labelledby="sscasn-mini-heading">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  marginBottom: '6px',
                }}
              >
                <span className="section-kicker" style={{ marginBottom: 0 }}>
                  Jadwal Resmi BKN
                </span>
                <span className={sscasnSnapshot.isActive ? 'tag tag-pass' : 'tag'}>
                  {sscasnSnapshot.isActive ? 'Berlangsung' : '2026'}
                </span>
              </div>
              <h2 id="sscasn-mini-heading" className="section-title">
                {sscasnSnapshot.primaryStage
                  ? `Tahap ${sscasnSnapshot.primaryStage.step}/15: ${sscasnSnapshot.primaryStage.title}`
                  : 'Seleksi SSCASN 2026'}
              </h2>
              <p className="mono" style={{ fontSize: '12px', color: 'var(--ink-secondary)', marginTop: '6px' }}>
                Tutup daftar 21 Des 2026 ({formatDayBadge(sscasnSnapshot.daysToRegClose)}) · SKD 2
                Feb 2027 ({formatDayBadge(sscasnSnapshot.daysToSkd)})
              </p>
              <div style={{ marginTop: '12px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-ghost btn-sm" onClick={onGoTimeline}>
                  Lihat 15 Tahap &amp; Sesi CAT
                </button>
                <a
                  href="/api/jadwal/kalender.ics"
                  className="btn btn-ghost btn-sm"
                  style={{ textDecoration: 'none' }}
                >
                  Unduh Kalender .ics
                </a>
              </div>
            </section>
          )}

          <section className="ledger-panel" aria-labelledby="tools-mini-heading">
            <h2 id="tools-mini-heading" className="section-title">
              Alat Belajar Lainnya
            </h2>
            <div className="quiet-link-list">
              <button type="button" className="quiet-link-row" onClick={onGoProgress}>
                <span>Dashboard Peserta &amp; Formasi</span>
                <span className="quiet-link-meta">
                  {verifiedMember ? 'Target & analisis' : 'Member 🔒'}
                </span>
              </button>
              <button type="button" className="quiet-link-row" onClick={onGoBlog}>
                <span>Blog &amp; Playbook 1x Tes Lolos</span>
                <span className="quiet-link-meta">9 panduan</span>
              </button>
              <button
                type="button"
                className="quiet-link-row"
                onClick={() => onGoMaterials(focusedTrack === 'TOEFL' ? 'TOEFL' : 'ALL')}
              >
                <span>Materi Sering Keluar</span>
                <span className="quiet-link-meta">36 topik</span>
              </button>
              <button type="button" className="quiet-link-row" onClick={onGoMnemonics}>
                <span>Rumus &amp; Jembatan Keledai</span>
                <span className="quiet-link-meta">Pola cepat</span>
              </button>
              <button
                type="button"
                className="quiet-link-row"
                disabled={clozeQuestions.length === 0}
                onClick={() =>
                  onStartExam({
                    title: 'Kartu Hafalan Regulasi',
                    mode: 'active',
                    durationMin: 10,
                    questionIds: clozeQuestions.map((q) => q.id),
                  })
                }
              >
                <span>Kartu Hafalan Cepat</span>
                <span className="quiet-link-meta">{clozeQuestions.length} kartu</span>
              </button>
              {isSuperadmin && (
                <>
                  <button type="button" className="quiet-link-row" onClick={onGoBank}>
                    <span>Kelola Bank Soal (Admin)</span>
                    <span className="quiet-link-meta">{questions.length} soal</span>
                  </button>
                  <button type="button" className="quiet-link-row" onClick={onGoImport}>
                    <span>Import Soal Sendiri (Admin)</span>
                    <span className="quiet-link-meta">PDF / DOCX / XLSX</span>
                  </button>
                  {importedCustom.length > 0 && (
                    <button
                      type="button"
                      className="quiet-link-row"
                      onClick={() =>
                        onStartExam({
                          title: `Latihan Soal Import (${importedCustom.length} Soal)`,
                          mode: 'active',
                          durationMin: Math.max(10, importedCustom.length),
                          questionIds: importedCustom.map((q) => q.id),
                        })
                      }
                    >
                      <span>Latih Soal Import</span>
                      <span className="quiet-link-meta">{importedCustom.length} soal</span>
                    </button>
                  )}
                </>
              )}
            </div>

            <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--border-hairline)' }}>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ width: '100%', justifyContent: 'space-between' }}
                aria-expanded={showAdvanced}
                onClick={() => setShowAdvanced((v) => !v)}
              >
                <span>Opsi Lanjutan (Level Soal &amp; Acak Opsi)</span>
                <span>{showAdvanced ? 'Tutup' : 'Buka'}</span>
              </button>

              {showAdvanced && (
                <div style={{ marginTop: '12px' }}>
                  <label className="shuffle-toggle">
                    <input
                      type="checkbox"
                      checked={shuffleOptions}
                      onChange={(e) => setShuffleOptions(e.target.checked)}
                    />
                    <span>Acak urutan pilihan jawaban A-E</span>
                  </label>

                  <div className="level-strip" role="group" aria-label="Drill berdasarkan tingkat kesulitan">
                    {levelStats.map(({ level, meta, friendlyName, count, questionIds }) => (
                      <button
                        key={level}
                        type="button"
                        className="level-tile"
                        disabled={count === 0}
                        onClick={() => {
                          const drillIds = questionIds.slice(0, 35);
                          onStartExam({
                            title: `Latihan Level ${friendlyName} (${drillIds.length} Soal)`,
                            mode: 'active',
                            shuffleOptions,
                            durationMin: Math.max(15, drillIds.length),
                            questionIds: drillIds,
                          });
                        }}
                      >
                        <span className="level-tile-count">{friendlyName}</span>
                        <span className="level-tile-meta mono">
                          {count} soal · {meta.short}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
