import { useMemo, useState } from 'react';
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
import type { CloudUser } from '../services/cloudAuth';
import { GoogleLogoIcon } from './AuthModal';

interface DashboardViewProps {
  activeTrack: ExamTrack;
  onSelectTrack: (track: ExamTrack) => void;
  questions: UniversalQuestion[];
  sessions: ExamSessionResult[];
  user: CloudUser | null;
  syncState: 'idle' | 'syncing' | 'saved' | 'error';
  onOpenLogin: () => void;
  onDeleteSession: (sessionId: string) => void;
  onStartExam: (config: ExamLaunchConfig) => void;
  onGoImport: () => void;
  onGoBank: () => void;
  onGoMaterials: (group?: 'ALL' | 'SKD' | 'SKB' | 'TOEFL') => void;
  onGoTimeline: () => void;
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
  user,
  syncState,
  onOpenLogin,
  onDeleteSession,
  onStartExam,
  onGoImport,
  onGoBank,
  onGoMaterials,
  onGoTimeline,
  onGoMnemonics,
}: DashboardViewProps) {
  const [selectedSet, setSelectedSet] = useState<1 | 2 | 3>(1);
  const [shuffleOptions, setShuffleOptions] = useState(true);
  const [historyTab, setHistoryTab] = useState<'history' | 'errors'>('history');
  const [showAdvanced, setShowAdvanced] = useState(false);

  // Keep workspace focused on one track at a time (CPNS or TOEFL)
  const focusedTrack: 'CPNS' | 'TOEFL' = activeTrack === 'TOEFL' ? 'TOEFL' : 'CPNS';

  const getSkdSetQuestions = (setNum: 1 | 2 | 3) => {
    const inSet = questions.filter((q) => (q.examSet ?? 1) === setNum);
    return [
      ...inSet.filter((q) => q.category === 'TWK').slice(0, 30),
      ...inSet.filter((q) => q.category === 'TIU').slice(0, 35),
      ...inSet.filter((q) => q.category === 'TKP').slice(0, 45),
    ];
  };

  const getSkbSetQuestions = (setNum: 1 | 2 | 3) => {
    const inSet = questions.filter((q) => (q.examSet ?? 1) === setNum);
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

  return (
    <div>
      {/* 1. Clean Workspace Header: Pick Track (CPNS / TOEFL) & Session (1 / 2 / 3) */}
      <div className="workspace-header">
        <div>
          <h1 className="page-title">Latihan Ujian</h1>
          <p className="workspace-subtitle">
            Pilih jalur tes dan paket soal, lalu mulai simulasi CAT atau latihan per bagian.
          </p>
        </div>

        <div className="workspace-controls">
          <div className="track-tabs" role="tablist" aria-label="Pilih jalur ujian">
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
            {EXAM_SETS.map((setNum) => (
              <button
                key={`sess-${setNum}`}
                type="button"
                className={`session-selector-btn ${selectedSet === setNum ? 'active' : ''}`}
                aria-pressed={selectedSet === setNum}
                onClick={() => setSelectedSet(setNum)}
              >
                Sesi {setNum}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Primary Focus Split: Main Simulation Card + Quiet Readiness Box */}
      <div className="workspace-primary-grid">
        {focusedTrack === 'CPNS' ? (
          <section className="sim-primary-card" aria-labelledby="main-sim-heading">
            <div className="sim-primary-meta">
              <span className="tag tag-blue">Simulasi CAT BKN</span>
              <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                Sesi {selectedSet} dari 3
              </span>
            </div>

            <div>
              <h2 id="main-sim-heading" className="sim-primary-title">
                Simulasi Penuh SKD CPNS 2026
              </h2>
              <p className="sim-primary-desc" style={{ marginTop: '6px' }}>
                Kerjakan soal TWK, TIU, dan TKP dengan batas waktu 100 menit dan penilaian ambang
                batas resmi BKN.
              </p>
            </div>

            <div className="sim-specs-row">
              <div className="sim-spec-item">
                <span className="sim-spec-label">Jumlah soal</span>
                <span className="sim-spec-value">{activeSkdQuestions.length} soal</span>
              </div>
              <div className="sim-spec-item">
                <span className="sim-spec-label">Waktu</span>
                <span className="sim-spec-value">100 menit</span>
              </div>
              <div className="sim-spec-item">
                <span className="sim-spec-label">Ambang batas</span>
                <span className="sim-spec-value">65 / 80 / 166</span>
              </div>
            </div>

            <div className="sim-primary-actions">
              <button
                type="button"
                className="btn btn-primary"
                disabled={activeSkdQuestions.length === 0}
                onClick={() =>
                  onStartExam({
                    title: `Simulasi SKD CPNS 2026 Sesi ${selectedSet} (${activeSkdQuestions.length} Soal · 100 Menit)`,
                    mode: 'cat',
                    officialType: 'skd_real',
                    examSet: selectedSet,
                    shuffleOptions,
                    durationMin: 100,
                    questionIds: activeSkdQuestions.map((q) => q.id),
                  })
                }
              >
                Mulai Simulasi CAT
              </button>
              <button
                type="button"
                className="btn btn-ghost"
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
                Mode Belajar + Pembahasan
              </button>
            </div>
          </section>
        ) : (
          <section className="sim-primary-card" aria-labelledby="main-sim-heading">
            <div className="sim-primary-meta">
              <span className="tag tag-blue">Skala ETS 310-677</span>
              <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                Sesi {selectedSet} dari 3
              </span>
            </div>

            <div>
              <h2 id="main-sim-heading" className="sim-primary-title">
                Simulasi Penuh TOEFL ITP
              </h2>
              <p className="sim-primary-desc" style={{ marginTop: '6px' }}>
                Mencakup Listening (audio 1x putar), Structure &amp; Written Expression, dan Reading
                Comprehension dengan konversi skor skala ETS.
              </p>
            </div>

            <div className="sim-specs-row">
              <div className="sim-spec-item">
                <span className="sim-spec-label">Jumlah soal</span>
                <span className="sim-spec-value">{activeToeflQuestions.length} soal</span>
              </div>
              <div className="sim-spec-item">
                <span className="sim-spec-label">Waktu</span>
                <span className="sim-spec-value">50 menit</span>
              </div>
              <div className="sim-spec-item">
                <span className="sim-spec-label">Target CPNS</span>
                <span className="sim-spec-value">450 - 500+</span>
              </div>
            </div>

            <div className="sim-primary-actions">
              <button
                type="button"
                className="btn btn-primary"
                disabled={activeToeflQuestions.length === 0}
                onClick={() =>
                  onStartExam({
                    title: `Simulasi TOEFL ITP Sesi ${selectedSet} (${activeToeflQuestions.length} Soal · 50 Menit)`,
                    mode: 'cat',
                    officialType: 'toefl_real',
                    examSet: selectedSet,
                    shuffleOptions: false,
                    durationMin: 50,
                    questionIds: activeToeflQuestions.map((q) => q.id),
                  })
                }
              >
                Mulai Simulasi TOEFL
              </button>
              <button
                type="button"
                className="btn btn-ghost"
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
                Mode Belajar + Transkrip
              </button>
            </div>
          </section>
        )}

        {/* Right: Calm Readiness Card */}
        <aside className="sim-readiness-card" aria-label="Ringkasan kesiapan skor">
          <div>
            <div className="section-kicker">Proyeksi skor saat ini</div>
            <h2 className="section-title">
              {focusedTrack === 'CPNS' ? 'Ambang Batas SKD' : 'Skor Skala ETS'}
            </h2>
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
                <span className="mono" style={{ fontSize: '26px', fontWeight: 600 }}>
                  {projectedToeflTotal !== null ? `${projectedToeflTotal}` : '--'}
                  <span style={{ fontSize: '14px', color: 'var(--ink-muted)' }}> / 677</span>
                </span>
                <span className="tag">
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
            <div>
              <div style={{ fontSize: '13px', fontWeight: 600 }}>Latihan cepat 15 menit</div>
              <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                15 soal {focusedTrack} dengan pembahasan langsung
              </div>
            </div>
            <button type="button" className="btn btn-ghost btn-sm" onClick={launchWarmup}>
              Mulai
            </button>
          </div>
        </aside>
      </div>

      {/* 3. Subtest Practice List (Clean rows instead of heavy multi-button card grids) */}
      <section className="subtest-section" aria-labelledby="subtest-heading">
        <div className="subtest-section-head">
          <div>
            <h2 id="subtest-heading" className="section-title">
              {focusedTrack === 'CPNS' ? 'Latihan per Subtes CPNS' : 'Latihan per Section TOEFL'}
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onGoMaterials(focusedTrack === 'TOEFL' ? 'TOEFL' : 'SKD')}
          >
            Baca Materi {focusedTrack}
          </button>
        </div>

        <div className="subtest-list">
          {focusedTrack === 'CPNS' ? (
            <>
              <div className="subtest-row">
                <div className="subtest-row-main">
                  <div className="subtest-row-title">
                    <span>TWK</span>
                    <span style={{ fontWeight: 400, color: 'var(--ink-secondary)' }}>
                      Tes Wawasan Kebangsaan
                    </span>
                  </div>
                  <div className="subtest-row-desc">
                    Pancasila, UUD 1945, pilar negara, nasionalisme, integritas, dan bahasa Indonesia.
                  </div>
                </div>
                <div className="subtest-row-meta">
                  <span className="subtest-row-specs">
                    {activeTwk.length} soal · 25 mnt · PG 65
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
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
                </div>
              </div>

              <div className="subtest-row">
                <div className="subtest-row-main">
                  <div className="subtest-row-title">
                    <span>TIU</span>
                    <span style={{ fontWeight: 400, color: 'var(--ink-secondary)' }}>
                      Tes Intelegensia Umum
                    </span>
                  </div>
                  <div className="subtest-row-desc">
                    Analogi, silogisme, deret angka, soal cerita hitung cepat, dan figural.
                  </div>
                </div>
                <div className="subtest-row-meta">
                  <span className="subtest-row-specs">
                    {activeTiu.length} soal · 35 mnt · PG 80
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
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
                </div>
              </div>

              <div className="subtest-row">
                <div className="subtest-row-main">
                  <div className="subtest-row-title">
                    <span>TKP</span>
                    <span style={{ fontWeight: 400, color: 'var(--ink-secondary)' }}>
                      Tes Karakteristik Pribadi
                    </span>
                  </div>
                  <div className="subtest-row-desc">
                    Pelayanan publik, jejaring kerja, sosial budaya, teknologi kerja, dan anti-radikalisme.
                  </div>
                </div>
                <div className="subtest-row-meta">
                  <span className="subtest-row-specs">
                    {activeTkp.length} soal · 40 mnt · PG 166
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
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
                </div>
              </div>

              <div className="subtest-row">
                <div className="subtest-row-main">
                  <div className="subtest-row-title">
                    <span>SKB</span>
                    <span style={{ fontWeight: 400, color: 'var(--ink-secondary)' }}>
                      Seleksi Kompetensi Bidang (BPKP, Kemenkeu, CAATs)
                    </span>
                  </div>
                  <div className="subtest-row-desc">
                    Simulasi bidang akuntansi pemerintahan, pengawasan intern, APBN, dan audit berbantuan komputer.
                  </div>
                </div>
                <div className="subtest-row-meta">
                  <span className="subtest-row-specs">
                    {activeSkbQuestions.length} soal · 90 mnt
                  </span>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      type="button"
                      className="btn btn-ink btn-sm"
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
                      CAT SKB
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      disabled={activeSkbQuestions.length === 0}
                      onClick={() =>
                        onStartExam({
                          title: `Belajar SKB Sesi ${selectedSet} (${activeSkbQuestions.length} Soal)`,
                          mode: 'active',
                          officialType: 'skb_real',
                          examSet: selectedSet,
                          shuffleOptions,
                          durationMin: 90,
                          questionIds: activeSkbQuestions.map((q) => q.id),
                        })
                      }
                    >
                      Belajar
                    </button>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="subtest-row">
                <div className="subtest-row-main">
                  <div className="subtest-row-title">
                    <span>Section 1 · Listening Comprehension</span>
                  </div>
                  <div className="subtest-row-desc">
                    Pemutar audio untuk dialog pendek (Part A), percakapan kampus (Part B), dan kuliah singkat (Part C).
                  </div>
                </div>
                <div className="subtest-row-meta">
                  <span className="subtest-row-specs">
                    {activeToeflListening.length} soal · 18 mnt
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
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
              </div>

              <div className="subtest-row">
                <div className="subtest-row-main">
                  <div className="subtest-row-title">
                    <span>Section 2 · Structure &amp; Written Expression</span>
                  </div>
                  <div className="subtest-row-desc">
                    Melengkapi kalimat dan mencari bagian kalimat yang salah secara tata bahasa.
                  </div>
                </div>
                <div className="subtest-row-meta">
                  <span className="subtest-row-specs">
                    {activeToeflStructure.length} soal · 15 mnt
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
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
              </div>

              <div className="subtest-row">
                <div className="subtest-row-main">
                  <div className="subtest-row-title">
                    <span>Section 3 · Reading Comprehension</span>
                  </div>
                  <div className="subtest-row-desc">
                    4 bacaan akademik lengkap untuk melatih ide utama, kosakata konteks, dan kesimpulan.
                  </div>
                </div>
                <div className="subtest-row-meta">
                  <span className="subtest-row-specs">
                    {activeToeflReading.length} soal · 22 mnt
                  </span>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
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
              </div>
            </>
          )}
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
              <>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '13px', fontWeight: 600 }}>{user.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                    Riwayat tersimpan di akun Google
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
            ) : (
              <>
                <div style={{ fontSize: '13px', color: 'var(--ink-secondary)', flex: '1 1 200px' }}>
                  Riwayat saat ini tersimpan di browser ini. Masuk dengan Google agar tetap aman di
                  perangkat lain.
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
                            className="btn btn-ghost btn-sm"
                            onClick={() => onDeleteSession(s.id)}
                          >
                            Hapus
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
              <div style={{ marginTop: '12px' }}>
                <button type="button" className="btn btn-ghost btn-sm" onClick={onGoTimeline}>
                  Lihat 15 Tahap &amp; Sesi CAT
                </button>
              </div>
            </section>
          )}

          <section className="ledger-panel" aria-labelledby="tools-mini-heading">
            <h2 id="tools-mini-heading" className="section-title">
              Alat Belajar Lainnya
            </h2>
            <div className="quiet-link-list">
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
              <button type="button" className="quiet-link-row" onClick={onGoBank}>
                <span>Kelola Bank Soal</span>
                <span className="quiet-link-meta">{questions.length} soal</span>
              </button>
              <button type="button" className="quiet-link-row" onClick={onGoImport}>
                <span>Import Soal Sendiri</span>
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
