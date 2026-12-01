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
import {
  getActiveAndNextStages,
  getDaysUntil,
} from '../data/sscasnTimeline';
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
  LOTS: 'Dasar (Mudah)',
  MOTS: 'Menengah',
  HOTS: 'Sulit (Analisis)',
  'HOTS+': 'Tantangan Tinggi',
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
  const [progressTab, setProgressTab] = useState<'scores' | 'history' | 'errors'>('scores');
  const [showAdvancedPractice, setShowAdvancedPractice] = useState(false);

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

  // 15-question beginner-friendly daily warm-up quiz (mixes CPNS & TOEFL from selected session)
  const miniQuizQuestions = useMemo(() => {
    const picks = [
      ...activeTwk.slice(0, 3),
      ...activeTiu.slice(0, 3),
      ...activeTkp.slice(0, 3),
      ...activeToeflStructure.slice(0, 3),
      ...activeToeflReading.slice(0, 3),
    ];
    return picks.slice(0, 15);
  }, [activeTwk, activeTiu, activeTkp, activeToeflStructure, activeToeflReading]);

  const clozeQuestions = questions.filter((q) => q.type === 'cloze');
  const importedCustom = questions.filter(
    (q) => q.sourceFormat && q.sourceFormat !== 'STARTER' && q.sourceFormat !== 'ANKI'
  );

  // Real SKD Stats from local session history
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

    return {
      cat,
      meta,
      bankCount: questions.filter((q) => q.category === cat).length,
      pct,
      projectedOfficial,
      passed,
    };
  });

  // Real TOEFL Stats from local session history
  const toeflStats = (
    [
      { cat: 'TOEFL_LISTENING' as const, label: 'Listening', scaleRange: '31-68' },
      { cat: 'TOEFL_STRUCTURE' as const, label: 'Structure & WE', scaleRange: '31-68' },
      { cat: 'TOEFL_READING' as const, label: 'Reading', scaleRange: '31-67' },
    ] as const
  ).map(({ cat, label, scaleRange }) => {
    let correct = 0;
    let total = 0;
    for (const s of sessions) {
      const b = s.breakdown.find((x) => x.category === cat);
      if (b) {
        correct += b.correctCount;
        total += b.total;
      }
    }
    const pct = total > 0 ? Math.round((correct / total) * 100) : null;
    const scaled = total > 0 ? convertToeflSectionScore(cat, correct, total) : null;
    return {
      cat,
      label,
      scaleRange,
      bankCount: questions.filter((q) => q.category === cat).length,
      pct,
      scaled,
    };
  });

  const toeflSessions = sessions.filter((s) => Boolean(s.toeflScore));
  const latestToeflSession = toeflSessions[0];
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

  // Cognitive difficulty breakdown (for advanced collapsible)
  const levelStats = ALL_COGNITIVE_LEVELS.map((lvl) => {
    const matched = questions.filter((q) => getEffectiveLevel(q).difficultyLevel === lvl);
    const pct = questions.length > 0 ? Math.round((matched.length / questions.length) * 100) : 0;
    return {
      level: lvl,
      meta: LEVEL_META[lvl],
      friendlyName: FRIENDLY_LEVEL_LABEL[lvl] ?? lvl,
      count: matched.length,
      pct,
      questionIds: matched.map((q) => q.id),
    };
  });

  const errorTotals = ALL_ERROR_TAGS.map((tag) => ({
    tag,
    count: sessions.reduce((acc, s) => acc + (s.errorCounts[tag] ?? 0), 0),
  }));
  const totalTaggedErrors = errorTotals.reduce((a, b) => a + b.count, 0);

  // Live SSCASN 2026 Timeline Snapshot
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

  const showCpns = activeTrack === 'ALL' || activeTrack === 'CPNS';
  const showToefl = activeTrack === 'ALL' || activeTrack === 'TOEFL';

  const launchMiniQuiz = () => {
    if (miniQuizQuestions.length === 0) return;
    onStartExam({
      title: `Mini Quiz Harian Campuran Sesi ${selectedSet} (${miniQuizQuestions.length} Soal · 15 Menit)`,
      mode: 'active',
      examSet: selectedSet,
      shuffleOptions,
      durationMin: 15,
      questionIds: miniQuizQuestions.map((q) => q.id),
    });
  };

  return (
    <div>
      {/* ===================== 1. HERO SECTION (design.md 4.2) ===================== */}
      <section className="edtech-hero blueprint-surface" aria-labelledby="hero-main-heading">
        <div className="edtech-hero-copy">
          <h1 id="hero-main-heading" className="hero-headline">
            <span className="hero-headline-blue">
              {activeTrack === 'CPNS'
                ? 'Siap Lulus Tes'
                : activeTrack === 'TOEFL'
                  ? 'Raih Skor Tinggi'
                  : 'Siap Lulus Tes'}
            </span>
            <span>
              {activeTrack === 'CPNS' ? (
                <>
                  CPNS <span className="hero-highlight-word">2026</span>
                </>
              ) : activeTrack === 'TOEFL' ? (
                <>
                  Tes <span className="hero-highlight-word">TOEFL ITP</span>
                </>
              ) : (
                <>
                  CPNS &amp; <span className="hero-highlight-word">TOEFL</span>
                </>
              )}
            </span>
          </h1>

          <p className="hero-subtitle">
            Platform latihan soal berbasis CAT dan simulasi TOEFL ITP dengan pembahasan lengkap,
            timer otomatis, dan proyeksi skor langsung. Gratis, tanpa login, dan progres tersimpan
            otomatis di perangkatmu.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                document.getElementById('tryout-populer')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Mulai Latihan
            </button>
            <button
              type="button"
              className="btn btn-lime"
              onClick={() => {
                document.getElementById('progres-saya')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span>Lihat Skor Saya</span>
              <span className="btn-lime-arrow" aria-hidden="true">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </span>
            </button>
          </div>

          {/* Friendly Live SSCASN 2026 Strip */}
          {showCpns && (
            <div className="hero-sscasn-bar">
              <div className="hero-sscasn-info">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span className={sscasnSnapshot.isActive ? 'tag tag-pass' : 'tag tag-blue'}>
                    {sscasnSnapshot.isActive ? 'Sedang Berlangsung' : 'Jadwal SSCASN 2026'}
                  </span>
                  <span className="hero-sscasn-title">
                    {sscasnSnapshot.primaryStage
                      ? `Tahap ${sscasnSnapshot.primaryStage.step}/15: ${sscasnSnapshot.primaryStage.title}`
                      : 'Seleksi CASN Nasional 2026'}
                  </span>
                </div>
                <div className="hero-sscasn-meta mono">
                  Tutup daftar 21 Des 2026 ({formatDayBadge(sscasnSnapshot.daysToRegClose)}) · SKD 2 Feb 2027 ({formatDayBadge(sscasnSnapshot.daysToSkd)})
                </div>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={onGoTimeline}>
                Cek 15 Jadwal BKN
              </button>
            </div>
          )}
        </div>

        {/* Right: Live Score Preview Card framed in Neon Lime (design.md 4.2) */}
        <div className="hero-preview-stage" aria-label="Ringkasan kesiapan skor saat ini">
          <div className="hero-preview-backdrop" aria-hidden="true" />
          <div className="hero-preview-card">
            <div className="hero-preview-top">
              <div>
                <div className="hero-preview-title">Papan Skor Kamu</div>
                <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                  {sessions.length > 0
                    ? `Diperbarui dari ${sessions.length} sesi latihan`
                    : 'Belum ada tes selesai. Coba paket pertama di bawah'}
                </div>
              </div>
              <span className="tag tag-lime mono">{questions.length} soal</span>
            </div>

            <div className="hero-preview-metrics">
              {skdStats.map(({ cat, meta, projectedOfficial, passed }) => (
                <div key={cat} className="hero-metric-box">
                  <div className="hero-metric-label">{cat}</div>
                  <div className="hero-metric-val">
                    {projectedOfficial !== null ? projectedOfficial : '--'}
                  </div>
                  <div className="hero-metric-pg">
                    {projectedOfficial !== null
                      ? passed
                        ? 'Lulus PG'
                        : `Target ${meta.passingGrade}`
                      : `Target ${meta.passingGrade}`}
                  </div>
                </div>
              ))}
            </div>

            <div className="hero-preview-toefl">
              <div>
                <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--brand-blue-ink)' }}>
                  Proyeksi TOEFL ITP (310-677)
                </div>
                <div className="mono" style={{ fontSize: '20px', fontWeight: 700, color: 'var(--ink-primary)' }}>
                  {projectedToeflTotal !== null ? `${projectedToeflTotal} / 677` : 'Belum diuji'}
                </div>
              </div>
              <span className="tag tag-blue">
                {latestToeflSession?.toeflScore
                  ? `CEFR ${latestToeflSession.toeflScore.cefrLevel}`
                  : 'Target >= 500'}
              </span>
            </div>

            <div className="hero-preview-foot">
              <span>Baru pertama kali? Mulai pemanasan ringan</span>
              <button type="button" className="btn btn-ink btn-sm" onClick={launchMiniQuiz}>
                Coba 15 Soal
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== 2. TRYOUT POPULER (design.md 4.3) ===================== */}
      <section id="tryout-populer" className="featured-gradient-shell" aria-labelledby="tryout-populer-heading">
        <div className="featured-white-canvas">
          <div className="featured-header-row">
            <h2 id="tryout-populer-heading" className="section-pill-heading">
              <span>Tryout Populer</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </h2>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--ink-secondary)' }}>
                Pilih paket soal:
              </span>
              <div className="session-inline-switcher" role="group" aria-label="Pilih sesi paket soal">
                {EXAM_SETS.map((setNum) => (
                  <button
                    key={`main-set-${setNum}`}
                    type="button"
                    className={`session-tab-btn ${selectedSet === setNum ? 'active' : ''}`}
                    aria-pressed={selectedSet === setNum}
                    onClick={() => setSelectedSet(setNum)}
                  >
                    Sesi {setNum}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="tryout-grid-3">
            {/* Card 1: Tryout Akbar SKD CPNS 2026 */}
            <article className="tryout-card">
              <div className="tryout-card-top">
                <span className="tag tag-blue">CAT BKN</span>
                <span className="tag">Sesi {selectedSet}</span>
              </div>
              <h3 className="tryout-card-title">Tryout Akbar SKD CPNS 2026</h3>
              <div className="tryout-card-meta">
                {activeSkdQuestions.length} Soal · 100 Menit
              </div>
              <p className="tryout-card-desc">
                Simulasi penuh seperti ujian asli BKN ({activeTwk.length} TWK, {activeTiu.length} TIU,{' '}
                {activeTkp.length} TKP) lengkap dengan cek kelulusan nilai ambang batas 65, 80, dan 166.
              </p>
              <div className="tryout-card-actions">
                <button
                  type="button"
                  className="btn btn-primary"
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
                  Mulai Tryout SKD
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={activeSkdQuestions.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `Belajar Santai SKD Sesi ${selectedSet} (${activeSkdQuestions.length} Soal)`,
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
            </article>

            {/* Card 2: TOEFL ITP Prediction Full Test */}
            <article className="tryout-card">
              <div className="tryout-card-top">
                <span className="tag tag-blue">SKALA ETS</span>
                <span className="tag">Sesi {selectedSet}</span>
              </div>
              <h3 className="tryout-card-title">TOEFL ITP Prediction Full Test</h3>
              <div className="tryout-card-meta">
                {activeToeflQuestions.length} Soal · 50 Menit · Skor 310-677
              </div>
              <p className="tryout-card-desc">
                Paket lengkap Listening ({activeToeflListening.length} soal dengan pemutar audio),
                Structure ({activeToeflStructure.length} soal), dan Reading ({activeToeflReading.length} soal).
              </p>
              <div className="tryout-card-actions">
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={activeToeflQuestions.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `Simulasi Real TOEFL ITP Sesi ${selectedSet} (${activeToeflQuestions.length} Soal · 50 Menit)`,
                      mode: 'cat',
                      officialType: 'toefl_real',
                      examSet: selectedSet,
                      shuffleOptions: false,
                      durationMin: 50,
                      questionIds: activeToeflQuestions.map((q) => q.id),
                    })
                  }
                >
                  Mulai Tes TOEFL
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={activeToeflQuestions.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `Belajar Aktif TOEFL Sesi ${selectedSet} + Transkrip (${activeToeflQuestions.length} Soal)`,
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
            </article>

            {/* Card 3: Mini Quiz Harian (Campuran) */}
            <article className="tryout-card">
              <div className="tryout-card-top">
                <span className="tag tag-lime">COCOK PEMULA</span>
                <span className="tag">Gratis</span>
              </div>
              <h3 className="tryout-card-title">Mini Quiz Harian (Campuran)</h3>
              <div className="tryout-card-meta">
                {miniQuizQuestions.length} Soal · 15 Menit
              </div>
              <p className="tryout-card-desc">
                Latihan singkat untuk pemanasan setiap hari. Menggabungkan soal pilihan TWK, TIU,
                TKP, Structure, dan Reading dengan pembahasan langsung di tiap nomor.
              </p>
              <div className="tryout-card-actions">
                <button
                  type="button"
                  className="btn btn-lime"
                  style={{ justifyContent: 'space-between', paddingLeft: '20px' }}
                  disabled={miniQuizQuestions.length === 0}
                  onClick={launchMiniQuiz}
                >
                  <span>Mulai Quiz 15 Menit</span>
                  <span className="btn-lime-arrow" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => onGoMaterials(activeTrack === 'TOEFL' ? 'TOEFL' : 'ALL')}
                >
                  Baca Materi Dulu (36 Topik)
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ===================== 3. LATIHAN SOAL CPNS (SKD & SKB) (design.md 4.4) ===================== */}
      {showCpns && (
        <section className="category-grid-section blueprint-surface" aria-labelledby="cpns-cat-heading">
          <div className="category-section-head">
            <div>
              <div className="section-kicker">Latihan per bagian tes (Sesi {selectedSet})</div>
              <h2 id="cpns-cat-heading" className="section-title">
                Latihan Soal CPNS (SKD &amp; SKB)
              </h2>
              <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', marginTop: '4px' }}>
                Fokus perbaiki bagian yang masih lemah tanpa harus mengerjakan 110 soal sekaligus.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => onGoMaterials('SKD')}
              >
                Materi Sering Keluar CPNS
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={onGoTimeline}>
                Jadwal SSCASN 2026
              </button>
            </div>
          </div>

          <div className="cpns-grid-4">
            {/* 1. TWK */}
            <article className="portrait-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="portrait-card-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </span>
                <span className="tag">PG 65</span>
              </div>
              <div>
                <div className="portrait-card-code">TWK</div>
                <div className="portrait-card-name">Tes Wawasan Kebangsaan</div>
              </div>
              <p className="portrait-card-desc">
                Pancasila, UUD 1945, pilar negara, nasionalisme, integritas, dan bahasa Indonesia.
              </p>
              <div className="portrait-card-stat mono">
                <span>{activeTwk.length} soal</span>
                <span>25 menit</span>
              </div>
              <div className="portrait-card-foot">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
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
            </article>

            {/* 2. TIU */}
            <article className="portrait-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="portrait-card-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M9 9h.01M15 9h.01M9 15h6" />
                  </svg>
                </span>
                <span className="tag">PG 80</span>
              </div>
              <div>
                <div className="portrait-card-code">TIU</div>
                <div className="portrait-card-name">Tes Intelegensia Umum</div>
              </div>
              <p className="portrait-card-desc">
                Analogi kata, logika silogisme, deret angka, soal cerita hitung cepat, dan figural.
              </p>
              <div className="portrait-card-stat mono">
                <span>{activeTiu.length} soal</span>
                <span>35 menit</span>
              </div>
              <div className="portrait-card-foot">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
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
            </article>

            {/* 3. TKP */}
            <article className="portrait-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="portrait-card-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </span>
                <span className="tag">PG 166</span>
              </div>
              <div>
                <div className="portrait-card-code">TKP</div>
                <div className="portrait-card-name">Tes Karakteristik Pribadi</div>
              </div>
              <p className="portrait-card-desc">
                Pelayanan publik, jejaring kerja, sosial budaya, teknologi kerja, dan anti-radikalisme.
              </p>
              <div className="portrait-card-stat mono">
                <span>{activeTkp.length} soal</span>
                <span>40 menit</span>
              </div>
              <div className="portrait-card-foot">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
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
            </article>

            {/* 4. SKB */}
            <article className="portrait-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="portrait-card-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="7" width="20" height="14" rx="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                </span>
                <span className="tag tag-blue">CAT BKN</span>
              </div>
              <div>
                <div className="portrait-card-code">SKB</div>
                <div className="portrait-card-name">Seleksi Kompetensi Bidang</div>
              </div>
              <p className="portrait-card-desc">
                Paket bidang BPKP, Kemenkeu, APBN, pengadaan barang/jasa, dan audit berbasis komputer.
              </p>
              <div className="portrait-card-stat mono">
                <span>{activeSkbQuestions.length} soal</span>
                <span>90 menit</span>
              </div>
              <div className="portrait-card-foot">
                <button
                  type="button"
                  className="btn btn-ink btn-sm"
                  disabled={activeSkbQuestions.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `Simulasi Real SKB Sesi ${selectedSet} (${activeSkbQuestions.length} Soal · 90 Menit)`,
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
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={activeSkbQuestions.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `Belajar Aktif SKB Sesi ${selectedSet} (${activeSkbQuestions.length} Soal)`,
                      mode: 'active',
                      officialType: 'skb_real',
                      examSet: selectedSet,
                      shuffleOptions,
                      durationMin: 90,
                      questionIds: activeSkbQuestions.map((q) => q.id),
                    })
                  }
                >
                  Mode Belajar
                </button>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* ===================== 4. PERSIAPAN TOEFL (design.md 4.5) ===================== */}
      {showToefl && (
        <section className="toefl-featured-box" aria-labelledby="toefl-cat-heading">
          <div className="toefl-featured-head">
            <h2 id="toefl-cat-heading" className="toefl-heading-pill">
              Persiapan TOEFL ITP
            </h2>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => onGoMaterials('TOEFL')}
              >
                Baca 12 Materi TOEFL
              </button>
              <button
                type="button"
                className="btn btn-ink btn-sm"
                onClick={() => {
                  onSelectTrack('TOEFL');
                  onGoMnemonics();
                }}
              >
                Rumus Cepat Grammar
              </button>
            </div>
          </div>

          <div className="toefl-grid-3">
            {/* Section 1: Listening */}
            <article className="toefl-section-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="portrait-card-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 14v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H4a1 1 0 0 1-1-1v-1a9 9 0 0 1 18 0v1a1 1 0 0 1-1 1h-2a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3" />
                  </svg>
                </span>
                <span className="tag tag-blue">Section 1 · Audio</span>
              </div>
              <h3 className="tryout-card-title">Listening Comprehension</h3>
              <p className="tryout-card-desc">
                Dilengkapi pemutar audio otomatis untuk dialog pendek, percakapan kampus, dan kuliah
                akademik (Part A, B, dan C).
              </p>
              <div className="portrait-card-stat mono">
                <span>{activeToeflListening.length} soal (Sesi {selectedSet})</span>
                <span>18 menit</span>
              </div>
              <div className="portrait-card-foot">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={activeToeflListening.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `Latihan TOEFL Listening Sesi ${selectedSet} (${activeToeflListening.length} Soal · Audio)`,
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

            {/* Section 2: Structure */}
            <article className="toefl-section-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="portrait-card-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                  </svg>
                </span>
                <span className="tag tag-blue">Section 2 · Grammar</span>
              </div>
              <h3 className="tryout-card-title">Structure &amp; Written Expression</h3>
              <p className="tryout-card-desc">
                Latihan melengkapi kalimat dan menemukan kata yang salah struktur dengan pembahasan
                tata bahasa yang mudah dipahami.
              </p>
              <div className="portrait-card-stat mono">
                <span>{activeToeflStructure.length} soal (Sesi {selectedSet})</span>
                <span>15 menit</span>
              </div>
              <div className="portrait-card-foot">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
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

            {/* Section 3: Reading */}
            <article className="toefl-section-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="portrait-card-icon" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                  </svg>
                </span>
                <span className="tag tag-blue">Section 3 · 4 Teks</span>
              </div>
              <h3 className="tryout-card-title">Reading Comprehension</h3>
              <p className="tryout-card-desc">
                4 bacaan akademik lengkap dengan nomor paragraf untuk melatih ide utama, kosakata
                konteks, dan kesimpulan cepat.
              </p>
              <div className="portrait-card-stat mono">
                <span>{activeToeflReading.length} soal (Sesi {selectedSet})</span>
                <span>22 menit</span>
              </div>
              <div className="portrait-card-foot">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={activeToeflReading.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `Latihan TOEFL Reading Sesi ${selectedSet} (${activeToeflReading.length} Soal · 4 Teks)`,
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
      )}

      {/* ===================== 5. PROGRES SAYA & ALAT BELAJAR (Progressive Disclosure) ===================== */}
      <div id="progres-saya" className="progress-tools-section">
        {/* Left: Progress & History with Clear Tabs */}
        <section className="ledger-panel" aria-labelledby="progres-heading">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '12px',
              flexWrap: 'wrap',
              marginBottom: '16px',
            }}
          >
            <div>
              <div className="section-kicker">Rekam Jejak Belajarmu</div>
              <h2 id="progres-heading" className="section-title">
                Progres &amp; Riwayat Nilai
              </h2>
            </div>

            <div className="segmented-group" role="tablist" aria-label="Pilih tab progres">
              <button
                type="button"
                role="tab"
                aria-selected={progressTab === 'scores'}
                className={`segmented-btn ${progressTab === 'scores' ? 'active' : ''}`}
                onClick={() => setProgressTab('scores')}
              >
                Skor
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={progressTab === 'history'}
                className={`segmented-btn ${progressTab === 'history' ? 'active' : ''}`}
                onClick={() => setProgressTab('history')}
              >
                Riwayat ({sessions.length})
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={progressTab === 'errors'}
                className={`segmented-btn ${progressTab === 'errors' ? 'active' : ''}`}
                onClick={() => setProgressTab('errors')}
              >
                Evaluasi
              </button>
            </div>
          </div>

          {/* Cloud Sync Banner (Beginner-Friendly Google Auth Prompt) */}
          <div className="cloud-sync-bar">
            {user ? (
              <>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--ink-primary)' }}>
                    Tersimpan otomatis ke akun {user.name}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                    {user.email} · Database Neon PostgreSQL
                  </div>
                </div>
                <span className={`tag ${syncState === 'error' ? 'tag-err' : 'tag-pass'}`}>
                  {syncState === 'syncing'
                    ? 'Menyimpan...'
                    : syncState === 'error'
                      ? 'Gagal sinkron'
                      : 'Tersinkron'}
                </span>
              </>
            ) : (
              <>
                <div style={{ minWidth: 0, flex: '1 1 220px' }}>
                  <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--ink-primary)' }}>
                    Simpan riwayat skor lintas perangkat
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                    Masuk dengan Google agar riwayat latihan aman di cloud dan tidak hilang saat
                    ganti HP atau browser.
                  </div>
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

          {progressTab === 'scores' && (
            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--ink-secondary)', marginBottom: '8px' }}>
                Proyeksi Ambang Batas SKD CPNS
              </div>
              <div className="telemetry-strip" style={{ marginTop: 0 }}>
                {skdStats.map(({ cat, meta, bankCount, pct, projectedOfficial, passed }) => (
                  <div key={cat} className="telemetry-cell">
                    <div className="telemetry-label">
                      <span>{cat}</span>
                      <span>PG {meta.passingGrade}</span>
                    </div>
                    <div className="telemetry-value">
                      {projectedOfficial !== null ? projectedOfficial : 'Belum diuji'}
                    </div>
                    <div className="telemetry-sub">
                      {pct !== null
                        ? `Akurasi ${pct}% (${passed ? 'Lulus PG' : 'Perlu naik'})`
                        : `${bankCount} soal siap latih`}
                    </div>
                    <div className="meter-bar" aria-hidden="true">
                      <div
                        className={`meter-fill ${passed ? 'passed' : ''}`}
                        style={{ width: `${pct ?? 0}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div
                style={{
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'var(--ink-secondary)',
                  marginTop: '18px',
                  marginBottom: '8px',
                }}
              >
                Proyeksi Skor TOEFL ITP (Skala ETS 310-677)
              </div>
              <div className="telemetry-strip" style={{ marginTop: 0 }}>
                {toeflStats.map(({ cat, label, scaleRange, bankCount, pct, scaled }) => (
                  <div key={cat} className="telemetry-cell">
                    <div className="telemetry-label">
                      <span>{label}</span>
                      <span>{scaleRange}</span>
                    </div>
                    <div className="telemetry-value">{scaled !== null ? scaled : 'Belum diuji'}</div>
                    <div className="telemetry-sub">
                      {pct !== null ? `Akurasi ${pct}%` : `${bankCount} soal siap latih`}
                    </div>
                    <div className="meter-bar" aria-hidden="true">
                      <div
                        className={`meter-fill ${(scaled ?? 0) >= 50 ? 'passed' : ''}`}
                        style={{ width: `${pct ?? 0}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {progressTab === 'history' && (
            <>
              {sessions.length === 0 ? (
                <div className="state-box">
                  <p style={{ fontWeight: 700, marginBottom: '6px' }}>Belum ada riwayat ujian tersimpan</p>
                  <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', marginBottom: '14px' }}>
                    Mulai dari Mini Quiz 15 menit atau Tryout SKD/TOEFL untuk melihat riwayat skor kamu di sini.
                  </p>
                  <button type="button" className="btn btn-primary btn-sm" onClick={launchMiniQuiz}>
                    Mulai Mini Quiz 15 Menit
                  </button>
                </div>
              ) : (
                <div className="table-wrap">
                  <table className="ledger-table">
                    <thead>
                      <tr>
                        <th>Paket Ujian</th>
                        <th>Skor</th>
                        <th>Durasi</th>
                        <th>Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {sessions.slice(0, 8).map((s) => (
                        <tr key={s.id}>
                          <td>
                            <div style={{ fontWeight: 600 }}>{s.title}</div>
                            <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                              {new Date(s.completedAt).toLocaleDateString('id-ID', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric',
                              })}
                            </div>
                          </td>
                          <td className="mono">
                            {s.toeflScore ? (
                              <span className="tag tag-blue">ETS {s.toeflScore.totalScaled}</span>
                            ) : (
                              `${s.totalScore}/${s.maxScore}`
                            )}
                          </td>
                          <td className="mono">{formatDuration(s.durationSec)}</td>
                          <td>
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
              )}
            </>
          )}

          {progressTab === 'errors' && (
            <>
              {totalTaggedErrors === 0 ? (
                <div className="state-box">
                  <p style={{ fontWeight: 700, marginBottom: '6px' }}>Belum ada catatan pola kesalahan</p>
                  <p style={{ fontSize: '14px', color: 'var(--ink-secondary)' }}>
                    Saat berlatih dengan Mode Belajar atau meninjau hasil ujian, tandai alasan
                    kesalahanmu (lupa aturan, terkecoh soal, salah hitung, atau kurang teliti) agar
                    terlihat bagian mana yang perlu diperbaiki.
                  </p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {errorTotals.map((item) => {
                    const pct =
                      totalTaggedErrors > 0 ? Math.round((item.count / totalTaggedErrors) * 100) : 0;
                    return (
                      <div key={item.tag}>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            fontSize: '14px',
                            fontWeight: 600,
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
            </>
          )}
        </section>

        {/* Right: Beginner-Friendly Tools Hub + Collapsible Advanced Drills */}
        <section className="ledger-panel" aria-labelledby="tools-heading">
          <div className="section-kicker">Semua Fitur Tetap Lengkap</div>
          <h2 id="tools-heading" className="section-title">
            Alat Belajar Pendukung
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', marginTop: '4px' }}>
            Buka ringkasan materi, jadwal resmi BKN, rumus cepat, atau kelola soal milikmu sendiri.
          </p>

          <div className="tools-shortcut-grid">
            <button
              type="button"
              className="tool-tile-btn"
              onClick={() => onGoMaterials(activeTrack === 'TOEFL' ? 'TOEFL' : 'ALL')}
            >
              <strong>Materi Sering Keluar</strong>
              <span>36 ringkasan materi CPNS (SKD/SKB) dan TOEFL lengkap</span>
            </button>

            <button type="button" className="tool-tile-btn" onClick={onGoTimeline}>
              <strong>Jadwal SSCASN 2026</strong>
              <span>15 tahap resmi BKN, tautan 12 instansi, dan sesi CAT</span>
            </button>

            <button type="button" className="tool-tile-btn" onClick={onGoMnemonics}>
              <strong>Rumus &amp; Jembatan Keledai</strong>
              <span>Cara cepat menghafal pasal, hitung cepat, dan grammar</span>
            </button>

            <button type="button" className="tool-tile-btn" onClick={onGoBank}>
              <strong>Bank Soal ({questions.length})</strong>
              <span>Cari, tambah, edit, atau ekspor semua paket soal</span>
            </button>
          </div>

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onGoImport}>
              Import Soal (PDF / Word / Excel / CSV)
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              disabled={clozeQuestions.length === 0}
              onClick={() =>
                onStartExam({
                  title: 'Kartu Hafalan Cepat (Isian Regulasi)',
                  mode: 'active',
                  durationMin: 10,
                  questionIds: clozeQuestions.map((q) => q.id),
                })
              }
            >
              Kartu Hafalan ({clozeQuestions.length})
            </button>
            {importedCustom.length > 0 && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() =>
                  onStartExam({
                    title: `Latihan Soal Import (${importedCustom.length} Soal)`,
                    mode: 'active',
                    durationMin: Math.max(10, importedCustom.length),
                    questionIds: importedCustom.map((q) => q.id),
                  })
                }
              >
                Latih Soal Import ({importedCustom.length})
              </button>
            )}
          </div>

          {/* Progressive Disclosure for Advanced Settings & Difficulty Drills */}
          <button
            type="button"
            className="advanced-drawer-toggle"
            aria-expanded={showAdvancedPractice}
            onClick={() => setShowAdvancedPractice((v) => !v)}
          >
            <span>Latihan Berdasarkan Tingkat Kesulitan &amp; Pengaturan Acak Opsi</span>
            <span>{showAdvancedPractice ? 'Tutup ▴' : 'Buka ▾'}</span>
          </button>

          {showAdvancedPractice && (
            <div style={{ marginTop: '14px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '8px',
                  flexWrap: 'wrap',
                  marginBottom: '10px',
                }}
              >
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--ink-secondary)' }}>
                  Pilih level soal (klik untuk langsung berlatih 35 soal):
                </span>
                <label className="shuffle-toggle">
                  <input
                    type="checkbox"
                    checked={shuffleOptions}
                    onChange={(e) => setShuffleOptions(e.target.checked)}
                  />
                  <span>Acak pilihan jawaban A-E</span>
                </label>
              </div>

              <div className="level-strip" role="group" aria-label="Pilih latihan berdasarkan tingkat kesulitan">
                {levelStats.map(({ level, meta, friendlyName, count, pct, questionIds }) => (
                  <button
                    key={level}
                    type="button"
                    className="level-tile"
                    disabled={count === 0}
                    title={`${meta.label}: ${meta.description}`}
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
                    <span className={`tag ${meta.badgeClass}`}>{friendlyName}</span>
                    <span className="level-tile-count">{count} soal</span>
                    <span className="level-tile-meta">
                      {meta.short} · {pct}%
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
