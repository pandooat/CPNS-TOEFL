import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BLOG_ARTICLES, BLOG_CATEGORY_META } from '../data/blogArticles';
import { CPNS_2026_FORMATIONS } from '../data/cpnsFormations';
import {
  SSCASN_2026_REGISTRATION_FLOW,
  SSCASN_2026_STAGES,
  getActiveAndNextStages,
  getDaysUntil,
  getStageStatus,
} from '../data/sscasnTimeline';
import type { ExamLaunchConfig, ExamSessionResult, UniversalQuestion } from '../types/question';
import {
  hasGuestUsedFreeTryout,
  readPersistedGuestTryoutUsed,
  type GatedFeatureKey,
} from '../utils/accessControl';
import { computeLiveDraftTiming, countDraftAnswered, type ActiveExamDraft } from '../utils/examDraft';
import { analyzeFormationTightness } from '../utils/formationAdvisor';
import { formatDuration } from '../utils/scoring';
import { CheckCircleIcon, LockIcon } from './Icons';

const FLOW_CHECKLIST_STORAGE_KEY = 'lokauji_sscasn2026_flow_checklist_v1';

const CURATED_FORMATION_IDS = [
  'kkp-pembina-mutu',
  'kemenkum-paten',
  'bpkp-auditor',
  'kemenkeu-analis-apbn',
];

const KEY_TIMELINE_STAGE_STEPS = [1, 2, 3, 7, 10];

interface GuestLandingViewProps {
  questions: UniversalQuestion[];
  sessions: ExamSessionResult[];
  activeDraft: ActiveExamDraft | null;
  onResumeExam: () => void;
  onDiscardActiveExam: () => void;
  onStartExam: (config: ExamLaunchConfig) => void;
  onTriggerLockedFeature: (
    feature: Exclude<GatedFeatureKey, 'bank_manager' | 'import_questions'>
  ) => void;
  onGoFormations: () => void;
  onGoTimeline: () => void;
  onGoBlog: () => void;
  onOpenBlogArticle?: (slug: string) => void;
}

interface CpnsCategoryCard {
  code: string;
  title: string;
  meta: string;
  desc: string;
  feature: Exclude<GatedFeatureKey, 'bank_manager' | 'import_questions'>;
  limeCode?: boolean;
}

const CPNS_SUBTEST_CARDS: CpnsCategoryCard[] = [
  {
    code: 'TWK',
    title: 'Tes Wawasan Kebangsaan',
    meta: 'PG 65 · 30 soal',
    desc: 'Nasionalisme, integritas, bela negara, pilar negara, dan bahasa Indonesia.',
    feature: 'subtest_practice',
  },
  {
    code: 'TIU',
    title: 'Tes Intelegensia Umum',
    meta: 'PG 80 · 35 soal',
    desc: 'Kemampuan verbal, numerik, silogisme, figural serial, dan matriks 3x3.',
    feature: 'subtest_practice',
  },
  {
    code: 'TKP',
    title: 'Tes Karakteristik Pribadi',
    meta: 'PG 166 · 45 soal',
    desc: 'Pelayanan publik, jejaring kerja, sosial budaya, TIK, dan profesionalisme.',
    feature: 'subtest_practice',
  },
  {
    code: 'SKB',
    title: 'Seleksi Kompetensi Bidang',
    meta: 'Sesi 1-3',
    desc: 'Simulasi substansi jabatan instansi pusat dan daerah untuk tahap akhir.',
    feature: 'skb_pack',
    limeCode: true,
  },
];

interface ToeflStudyCard {
  tag: string;
  title: string;
  meta: string;
  desc: string;
  feature: Exclude<GatedFeatureKey, 'bank_manager' | 'import_questions'>;
}

const TOEFL_STUDY_CARDS: ToeflStudyCard[] = [
  {
    tag: 'TOEFL ITP',
    title: 'Latihan Subtes TOEFL ITP',
    meta: 'Listening · Structure · Reading',
    desc: 'Audio Listening, tata bahasa Structure & Written Expression, dan Reading Comprehension per sesi.',
    feature: 'subtest_practice',
  },
  {
    tag: '48 Topik',
    title: 'Materi Sering Keluar',
    meta: '36 CPNS · 12 TOEFL',
    desc: 'Ringkasan terstruktur materi TWK, TIU, TKP, SKB, serta kaidah inti TOEFL ITP.',
    feature: 'materials',
  },
  {
    tag: 'Rumus & Analitik',
    title: 'Rumus Cepat & Analisis Skor',
    meta: 'Target Formasi · Riwayat',
    desc: 'Pola cepat hitungan, jembatan keledai, grafik progres tryout, dan simpan riwayat skor.',
    feature: 'mnemonics',
  },
];

function loadChecklistIds(): string[] {
  try {
    const raw = localStorage.getItem(FLOW_CHECKLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function formatCountdownShort(days: number): string {
  if (days > 0) return `H-${days}`;
  if (days === 0) return 'Hari ini';
  return 'Selesai';
}

function tightnessMeterMeta(level: string): { pct: number; fillClass: string } {
  switch (level) {
    case 'PELUANG_BESAR':
      return { pct: 28, fillClass: 'meter-pass' };
    case 'SEDANG':
      return { pct: 52, fillClass: 'meter-blue' };
    case 'KETAT':
      return { pct: 76, fillClass: 'meter-flag' };
    default:
      return { pct: 94, fillClass: 'meter-err' };
  }
}

export function GuestLandingView({
  questions,
  sessions,
  activeDraft,
  onResumeExam,
  onDiscardActiveExam,
  onStartExam,
  onTriggerLockedFeature,
  onGoFormations,
  onGoTimeline,
  onGoBlog,
  onOpenBlogArticle,
}: GuestLandingViewProps) {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [formasiFilter, setFormasiFilter] = useState<'POPULER' | 'PELUANG' | 'TOEFL'>('POPULER');
  const [selectedFormationId, setSelectedFormationId] = useState<string>('kemenkum-paten');
  const [checkedFlowIds, setCheckedFlowIds] = useState<string[]>(() => loadChecklistIds());
  const blogSliderRef = useRef<HTMLDivElement | null>(null);
  const [blogScrollState, setBlogScrollState] = useState<{ canPrev: boolean; canNext: boolean }>({
    canPrev: false,
    canNext: true,
  });

  const updateBlogScrollState = useCallback(() => {
    const el = blogSliderRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setBlogScrollState({
      canPrev: el.scrollLeft > 8,
      canNext: el.scrollLeft < maxScroll - 8,
    });
  }, []);

  useEffect(() => {
    updateBlogScrollState();
    window.addEventListener('resize', updateBlogScrollState);
    return () => window.removeEventListener('resize', updateBlogScrollState);
  }, [updateBlogScrollState]);

  const scrollBlogSlider = (direction: 'prev' | 'next') => {
    const el = blogSliderRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.78));
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  useEffect(() => {
    if (!activeDraft || activeDraft.isPaused) return;
    setNowMs(Date.now());
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [activeDraft]);

  useEffect(() => {
    try {
      localStorage.setItem(FLOW_CHECKLIST_STORAGE_KEY, JSON.stringify(checkedFlowIds));
    } catch {
      // ignore storage errors
    }
  }, [checkedFlowIds]);

  const guestUsedTryout = useMemo(
    () => hasGuestUsedFreeTryout(sessions, readPersistedGuestTryoutUsed()),
    [sessions]
  );

  const latestSession = sessions[0] ?? null;

  const skdS1Questions = useMemo(() => {
    const inSet = questions.filter((q) => (q.examSet ?? 1) === 1);
    return [
      ...inSet.filter((q) => q.category === 'TWK').slice(0, 30),
      ...inSet.filter((q) => q.category === 'TIU').slice(0, 35),
      ...inSet.filter((q) => q.category === 'TKP').slice(0, 45),
    ];
  }, [questions]);

  const toeflS1Questions = useMemo(() => {
    const inSet = questions.filter((q) => (q.examSet ?? 1) === 1);
    return [
      ...inSet.filter((q) => q.category === 'TOEFL_LISTENING'),
      ...inSet.filter((q) => q.category === 'TOEFL_STRUCTURE'),
      ...inSet.filter((q) => q.category === 'TOEFL_READING'),
    ];
  }, [questions]);

  const allEnrichedFormations = useMemo(
    () =>
      CPNS_2026_FORMATIONS.map((f) => ({
        formation: f,
        report: analyzeFormationTightness(f),
      })),
    []
  );

  const previewFormations = useMemo(() => {
    if (formasiFilter === 'PELUANG') {
      return allEnrichedFormations
        .filter((x) => x.report.level === 'PELUANG_BESAR' || x.report.level === 'SEDANG')
        .sort((a, b) => a.report.ratioPerSeat - b.report.ratioPerSeat)
        .slice(0, 4);
    }
    if (formasiFilter === 'TOEFL') {
      return allEnrichedFormations
        .filter((x) => Boolean(x.formation.toeflMinScore))
        .slice(0, 4);
    }
    const curated = CURATED_FORMATION_IDS.map((id) =>
      allEnrichedFormations.find((x) => x.formation.id === id)
    ).filter((x): x is (typeof allEnrichedFormations)[number] => Boolean(x));
    return curated.length > 0 ? curated : allEnrichedFormations.slice(0, 4);
  }, [allEnrichedFormations, formasiFilter]);

  const activeFormationEntry = useMemo(() => {
    return (
      previewFormations.find((x) => x.formation.id === selectedFormationId) ??
      previewFormations[0] ??
      allEnrichedFormations[0]
    );
  }, [previewFormations, selectedFormationId, allEnrichedFormations]);

  const sscasnSnapshot = useMemo(() => {
    const today = new Date();
    const { activeStages, nextStage, completedCount } = getActiveAndNextStages(today);
    const primaryStage =
      activeStages.length > 0 ? activeStages[activeStages.length - 1] : nextStage ?? SSCASN_2026_STAGES[0];
    const daysToRegClose = getDaysUntil('2026-12-21', today);
    const daysToSkd = getDaysUntil('2027-02-02', today);
    const daysToNext = nextStage ? getDaysUntil(nextStage.startDate, today) : 0;
    const daysLeftInActive =
      activeStages.length > 0 ? Math.max(0, getDaysUntil(primaryStage.endDate, today)) : null;

    const keyStages = SSCASN_2026_STAGES.filter((s) => KEY_TIMELINE_STAGE_STEPS.includes(s.step)).map(
      (s) => ({
        stage: s,
        status: getStageStatus(s, today),
        daysToStart: getDaysUntil(s.startDate, today),
        daysToEnd: getDaysUntil(s.endDate, today),
      })
    );

    return {
      isActive: activeStages.length > 0,
      primaryStage,
      nextStage,
      completedCount,
      daysToRegClose,
      daysToSkd,
      daysToNext,
      daysLeftInActive,
      keyStages,
    };
  }, []);

  const quickChecklistSteps = useMemo(() => SSCASN_2026_REGISTRATION_FLOW.slice(0, 5), []);
  const checklistDoneTotal = checkedFlowIds.length;
  const checklistPct = Math.round(
    (checklistDoneTotal / SSCASN_2026_REGISTRATION_FLOW.length) * 100
  );

  const toggleChecklistStep = (id: string) => {
    setCheckedFlowIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allBlogArticles = BLOG_ARTICLES;

  const activeDraftAnswered = countDraftAnswered(activeDraft);
  const activeDraftTiming = activeDraft ? computeLiveDraftTiming(activeDraft, nowMs) : null;

  const launchSkdS1 = () => {
    onStartExam({
      title: `Tryout Akbar SKD CPNS 2026 Sesi 1 (${skdS1Questions.length} Soal · 100 Menit)`,
      mode: 'cat',
      officialType: 'skd_real',
      examSet: 1,
      shuffleOptions: true,
      durationMin: 100,
      questionIds: skdS1Questions.map((q) => q.id),
    });
  };

  const launchToeflS1 = () => {
    onStartExam({
      title: `TOEFL ITP Prediction Sesi 1 (${toeflS1Questions.length} Soal · 50 Menit)`,
      mode: 'cat',
      officialType: 'toefl_real',
      examSet: 1,
      shuffleOptions: false,
      durationMin: 50,
      questionIds: toeflS1Questions.map((q) => q.id),
    });
  };

  const activeMeter = tightnessMeterMeta(activeFormationEntry.report.level);

  return (
    <div className="guest-landing-shell">
      {/* Resume Banner if an exam draft is still active */}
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

      {/* ==================== 1. HERO SECTION (design.md 2-Column Asymmetric Split) ==================== */}
      <section className="edtech-hero" aria-labelledby="guest-hero-heading">
        <div className="edtech-hero-copy">
          <h1 id="guest-hero-heading" className="edtech-hero-title">
            <span className="edtech-hero-line1">Siap Lulus Tes</span>
            <span className="edtech-hero-line2">
              <span>CPNS &amp;</span>
              <span className="hero-lime-highlight">TOEFL</span>
            </span>
          </h1>

          <p className="edtech-hero-desc">
            Platform latihan soal berbasis CAT BKN dan simulasi TOEFL ITP dengan pembahasan
            lengkap, timer otomatis, standar passing grade 2026, dan analisis skor real-time.
          </p>

          <div className="edtech-hero-actions">
            <button
              type="button"
              className={`btn ${guestUsedTryout ? 'btn-locked' : 'btn-primary'}`}
              disabled={skdS1Questions.length === 0}
              aria-label={
                guestUsedTryout
                  ? 'Mulai Tryout SKD lagi, terkunci, klik untuk masuk'
                  : 'Mulai Tryout SKD CPNS 2026'
              }
              onClick={launchSkdS1}
            >
              {guestUsedTryout && <LockIcon size={15} />}
              <span>{guestUsedTryout ? 'Mulai Tryout SKD Lagi' : 'Mulai Tryout SKD'}</span>
            </button>

            <button
              type="button"
              className={`btn ${guestUsedTryout ? 'btn-locked' : 'btn-lime'}`}
              disabled={toeflS1Questions.length === 0}
              aria-label={
                guestUsedTryout
                  ? 'Mulai Tryout TOEFL lagi, terkunci, klik untuk masuk'
                  : 'Mulai Tryout TOEFL ITP'
              }
              onClick={launchToeflS1}
            >
              {guestUsedTryout ? (
                <>
                  <LockIcon size={15} />
                  <span>Mulai Tryout TOEFL Lagi</span>
                </>
              ) : (
                <>
                  <span>Mulai Tryout TOEFL</span>
                  <span className="btn-arrow-circle" aria-hidden="true">
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none" />
                    </svg>
                  </span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column: Live Exam Readiness Preview framed in design.md Neon Lime */}
        <div className="hero-lime-frame">
          <div className="hero-preview-card" aria-label="Ringkasan standar ujian CAT CPNS dan TOEFL">
            <div className="hero-preview-head">
              <span className="hero-preview-title">Standar Simulasi 2026</span>
              <span className="tag tag-blue mono">
                SKD {formatCountdownShort(sscasnSnapshot.daysToSkd)}
              </span>
            </div>

            <div className="hero-pg-list">
              <div className="hero-pg-row">
                <div className="hero-pg-top">
                  <strong>TWK · Wawasan Kebangsaan</strong>
                  <span className="mono" style={{ color: 'var(--ink-secondary)' }}>
                    PG 65 / 150
                  </span>
                </div>
                <div className="hero-pg-track" aria-hidden="true">
                  <div className="hero-pg-fill" style={{ width: '44%' }} />
                </div>
              </div>

              <div className="hero-pg-row">
                <div className="hero-pg-top">
                  <strong>TIU · Intelegensia Umum</strong>
                  <span className="mono" style={{ color: 'var(--ink-secondary)' }}>
                    PG 80 / 175
                  </span>
                </div>
                <div className="hero-pg-track" aria-hidden="true">
                  <div className="hero-pg-fill hero-pg-fill-pass" style={{ width: '46%' }} />
                </div>
              </div>

              <div className="hero-pg-row">
                <div className="hero-pg-top">
                  <strong>TKP · Karakteristik Pribadi</strong>
                  <span className="mono" style={{ color: 'var(--ink-secondary)' }}>
                    PG 166 / 225
                  </span>
                </div>
                <div className="hero-pg-track" aria-hidden="true">
                  <div className="hero-pg-fill" style={{ width: '74%' }} />
                </div>
              </div>

              <div className="hero-pg-row">
                <div className="hero-pg-top">
                  <strong>TOEFL ITP · Skala ETS</strong>
                  <span className="mono" style={{ color: 'var(--ink-secondary)' }}>
                    310 - 677
                  </span>
                </div>
                <div className="hero-pg-track" aria-hidden="true">
                  <div className="hero-pg-fill hero-pg-fill-ink" style={{ width: '68%' }} />
                </div>
              </div>
            </div>

            <div className="hero-preview-foot">
              {guestUsedTryout && latestSession ? (
                <>
                  <div className="hero-preview-stat">
                    <span className="hero-preview-stat-label">Skor terakhir</span>
                    <span className="hero-preview-stat-val mono">
                      {latestSession.toeflScore
                        ? `ETS ${latestSession.toeflScore.totalScaled}/677`
                        : `${latestSession.totalScore}/${latestSession.maxScore}`}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-locked btn-sm"
                    aria-label="Buka analisis skor dan riwayat, terkunci, klik untuk masuk"
                    onClick={() => onTriggerLockedFeature('participant_dashboard')}
                  >
                    <LockIcon size={14} />
                    <span>Buka Analisis</span>
                  </button>
                </>
              ) : (
                <>
                  <div className="hero-preview-stat">
                    <span className="hero-preview-stat-label">Tryout SKD</span>
                    <span className="hero-preview-stat-val mono">
                      {skdS1Questions.length} soal · 100 mnt
                    </span>
                  </div>
                  <div className="hero-preview-stat">
                    <span className="hero-preview-stat-label">TOEFL Prediction</span>
                    <span className="hero-preview-stat-val mono">
                      {toeflS1Questions.length} soal · 50 mnt
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. SEKSI UNGGULAN: TRYOUT UTAMA (design.md Vibrant Gradient Frame) ==================== */}
      <section className="featured-gradient-shell" aria-labelledby="featured-tryout-heading">
        <div className="featured-inner-card">
          <div className="featured-section-head">
            <h2 id="featured-tryout-heading" className="featured-pill-heading">
              <span>Tryout Utama</span>
            </h2>

            <div className="home-session-bar" role="group" aria-label="Pilihan sesi tryout">
              <button
                type="button"
                className="home-session-tab active"
                aria-pressed="true"
                onClick={() => {
                  if (guestUsedTryout) {
                    onTriggerLockedFeature('participant_dashboard');
                  }
                }}
              >
                {guestUsedTryout && <LockIcon size={14} />}
                <span>Sesi 1</span>
              </button>

              <button
                type="button"
                className="home-session-tab locked"
                aria-label="Sesi 2, terkunci, klik untuk masuk"
                onClick={() => onTriggerLockedFeature('session_2')}
              >
                <LockIcon size={14} />
                <span>Sesi 2</span>
              </button>

              <button
                type="button"
                className="home-session-tab locked"
                aria-label="Sesi 3, terkunci, klik untuk masuk"
                onClick={() => onTriggerLockedFeature('session_3')}
              >
                <LockIcon size={14} />
                <span>Sesi 3</span>
              </button>
            </div>
          </div>

          <div className="featured-3col-grid">
            <article className="edtech-package-card">
              <div className="edtech-package-card-head">
                <span className="tag tag-blue">CAT BKN · Sesi 1</span>
                <span className="edtech-card-meta">{skdS1Questions.length} soal · 100 mnt</span>
              </div>
              <h3 className="edtech-card-title">Tryout Akbar SKD CPNS 2026</h3>
              <p className="edtech-card-desc">
                Simulasi penuh TWK (PG 65), TIU (PG 80), dan TKP (PG 166) lengkap dengan timer
                otomatis dan pembahasan soal.
              </p>
              <div className="edtech-card-footer">
                <button
                  type="button"
                  className={`btn ${guestUsedTryout ? 'btn-locked' : 'btn-primary'}`}
                  style={{ width: '100%' }}
                  disabled={skdS1Questions.length === 0}
                  aria-label={
                    guestUsedTryout
                      ? 'Mulai Tryout SKD lagi, terkunci, klik untuk masuk'
                      : 'Mulai Tryout SKD'
                  }
                  onClick={launchSkdS1}
                >
                  {guestUsedTryout && <LockIcon size={15} />}
                  <span>{guestUsedTryout ? 'Mulai Tryout Lagi' : 'Mulai Tryout SKD'}</span>
                </button>
              </div>
            </article>

            <article className="edtech-package-card">
              <div className="edtech-package-card-head">
                <span className="tag tag-lime">ETS 310-677 · Sesi 1</span>
                <span className="edtech-card-meta">{toeflS1Questions.length} soal · 50 mnt</span>
              </div>
              <h3 className="edtech-card-title">TOEFL ITP Prediction Full Test</h3>
              <p className="edtech-card-desc">
                Simulasi Listening audio, Structure &amp; Written Expression, dan Reading dengan
                konversi skor otomatis.
              </p>
              <div className="edtech-card-footer">
                <button
                  type="button"
                  className={`btn ${guestUsedTryout ? 'btn-locked' : 'btn-ink'}`}
                  style={{ width: '100%' }}
                  disabled={toeflS1Questions.length === 0}
                  aria-label={
                    guestUsedTryout
                      ? 'Mulai Tryout TOEFL lagi, terkunci, klik untuk masuk'
                      : 'Mulai Tryout TOEFL'
                  }
                  onClick={launchToeflS1}
                >
                  {guestUsedTryout && <LockIcon size={15} />}
                  <span>{guestUsedTryout ? 'Mulai Tryout Lagi' : 'Mulai Tryout TOEFL'}</span>
                </button>
              </div>
            </article>

            <article className="edtech-package-card edtech-package-card-locked">
              <div className="edtech-package-card-head">
                <span className="tag">Pola 2026 · 30 soal</span>
                <span className="card-lock-badge" aria-hidden="true">
                  <LockIcon size={15} />
                </span>
              </div>
              <h3 className="edtech-card-title">Paket Khusus TIU 2026</h3>
              <p className="edtech-card-desc">
                Latihan terfokus penalaran induktif, figural serial, dan matriks 3x3 sesuai
                pembaruan kisi-kisi terbaru.
              </p>
              <div className="edtech-card-footer">
                <button
                  type="button"
                  className="btn btn-locked"
                  style={{ width: '100%' }}
                  aria-label="Paket Khusus TIU 2026, terkunci, klik untuk masuk"
                  onClick={() => onTriggerLockedFeature('tiu_2026_pack')}
                >
                  <LockIcon size={15} />
                  <span>Buka Paket TIU 2026</span>
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ==================== 3. SEKSI KATEGORI 1: LATIHAN SOAL CPNS (design.md 4-Col Blueprint Grid) ==================== */}
      <section className="cpns-section home-section" aria-labelledby="cpns-subtest-heading">
        <div className="guest-section-head">
          <div className="guest-section-head-copy">
            <h2 id="cpns-subtest-heading" className="section-title">
              Latihan Soal CPNS per Subtes
            </h2>
            <p className="home-section-sub">
              Latih setiap bidang SKD dan SKB secara terpisah untuk mengejar skor aman instansi.
            </p>
          </div>
        </div>

        <div className="cpns-4col-grid">
          {CPNS_SUBTEST_CARDS.map((card) => (
            <button
              key={card.code}
              type="button"
              className="cpns-portrait-btn"
              aria-label={`${card.title}, terkunci, klik untuk masuk`}
              onClick={() => onTriggerLockedFeature(card.feature)}
            >
              <div className="cpns-portrait-top">
                <span className={`cpns-code-pill ${card.limeCode ? 'cpns-code-pill-lime' : ''}`}>
                  {card.code}
                </span>
                <span className="card-lock-badge" aria-hidden="true">
                  <LockIcon size={15} />
                </span>
              </div>

              <h3 className="edtech-card-title">{card.title}</h3>
              <p className="edtech-card-desc">{card.desc}</p>

              <div className="cpns-portrait-foot">
                <span className="mono">{card.meta}</span>
                <span>Terkunci</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ==================== 4. SEKSI KATEGORI 2: PERSIAPAN TOEFL & MATERI (design.md Cyan-Lime Frame) ==================== */}
      <section className="toefl-gradient-shell" aria-labelledby="toefl-study-heading">
        <div className="toefl-gradient-head">
          <h2 id="toefl-study-heading" className="toefl-gradient-title">
            Persiapan TOEFL &amp; Materi Belajar
          </h2>
        </div>

        <div className="toefl-3col-grid">
          {TOEFL_STUDY_CARDS.map((item) => (
            <button
              key={item.title}
              type="button"
              className="toefl-card-btn"
              aria-label={`${item.title}, terkunci, klik untuk masuk`}
              onClick={() => onTriggerLockedFeature(item.feature)}
            >
              <div className="cpns-portrait-top">
                <span className="tag tag-blue">{item.tag}</span>
                <span className="card-lock-badge" aria-hidden="true">
                  <LockIcon size={15} />
                </span>
              </div>
              <h3 className="edtech-card-title">{item.title}</h3>
              <p className="edtech-card-desc">{item.desc}</p>
              <div className="cpns-portrait-foot">
                <span className="mono">{item.meta}</span>
                <span>Terkunci</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ==================== 5. SECTION MANDIRI: ANALISIS FORMASI CPNS 2026 (Gambaran Simple) ==================== */}
      <section className="home-section" aria-labelledby="home-formasi-heading">
        <div className="guest-section-head">
          <div className="guest-section-head-copy">
            <h2 id="home-formasi-heading" className="section-title">
              Analisis Formasi CPNS 2026
            </h2>
            <p className="home-section-sub">
              Pilih contoh instansi di bawah untuk melihat rasio keketatan, batas lolos SKB (3x
              kuota), dan target skor SKD aman.
            </p>
          </div>
          <button type="button" className="btn btn-ghost" onClick={onGoFormations}>
            Lihat Semua {CPNS_2026_FORMATIONS.length} Formasi
          </button>
        </div>

        <div className="home-formasi-panel">
          <div className="home-formasi-filter-row" role="tablist" aria-label="Filter contoh formasi">
            {(
              [
                { id: 'POPULER', label: 'Contoh Populer' },
                { id: 'PELUANG', label: 'Peluang Besar' },
                { id: 'TOEFL', label: 'Syarat TOEFL' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={formasiFilter === tab.id}
                className={`home-filter-pill ${formasiFilter === tab.id ? 'active' : ''}`}
                onClick={() => setFormasiFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="home-formasi-split">
            {/* Left: Interactive Formation Selector Rows */}
            <div className="home-formasi-list" role="listbox" aria-label="Daftar contoh formasi">
              {previewFormations.map(({ formation, report }) => {
                const isSelected = formation.id === activeFormationEntry.formation.id;
                return (
                  <button
                    key={formation.id}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    className={`home-formasi-row ${isSelected ? 'active' : ''}`}
                    onClick={() => setSelectedFormationId(formation.id)}
                  >
                    <div className="home-formasi-row-main">
                      <div className="home-formasi-row-top">
                        <span className="home-formasi-agency">{formation.agencyShort}</span>
                        <span className={`tag ${report.badgeClass}`}>{report.label}</span>
                      </div>
                      <span className="home-formasi-role">{formation.roleTitle}</span>
                    </div>
                    <div className="home-formasi-row-stats mono">
                      <strong>1 : {report.ratioPerSeat}</strong>
                      <span>Kuota {formation.quota}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Simple Formation Analysis Snapshot */}
            <div className="home-formasi-summary" aria-live="polite">
              <div className="home-formasi-summary-head">
                <div>
                  <span className="mono home-formasi-summary-kicker">
                    {activeFormationEntry.formation.agency}
                  </span>
                  <h3 className="home-formasi-summary-title">
                    {activeFormationEntry.formation.roleTitle}
                  </h3>
                  <p className="home-formasi-summary-loc">
                    {activeFormationEntry.formation.locationNote}
                  </p>
                </div>
                <span className={`tag ${activeFormationEntry.report.badgeClass}`}>
                  {activeFormationEntry.report.label}
                </span>
              </div>

              <div className="home-formasi-metrics">
                <div className="home-formasi-metric-box">
                  <span className="home-formasi-metric-label">Rasio pelamar</span>
                  <strong className="mono home-formasi-metric-val">
                    1 : {activeFormationEntry.report.ratioPerSeat}
                  </strong>
                  <span className="home-formasi-metric-sub">
                    ~{activeFormationEntry.formation.estimatedApplicants} pelamar
                  </span>
                </div>

                <div className="home-formasi-metric-box">
                  <span className="home-formasi-metric-label">Batas lolos SKB</span>
                  <strong className="mono home-formasi-metric-val">
                    {activeFormationEntry.report.skbCutoffSeats} orang
                  </strong>
                  <span className="home-formasi-metric-sub">
                    3x kuota ({activeFormationEntry.formation.quota})
                  </span>
                </div>

                <div className="home-formasi-metric-box">
                  <span className="home-formasi-metric-label">Target SKD aman</span>
                  <strong className="mono home-formasi-metric-val">
                    {activeFormationEntry.report.recommendedSkdTotal}
                  </strong>
                  <span className="home-formasi-metric-sub">
                    {activeFormationEntry.formation.toeflMinScore
                      ? `TOEFL min ${activeFormationEntry.formation.toeflMinScore}`
                      : 'Tanpa syarat TOEFL'}
                  </span>
                </div>
              </div>

              <div className="home-tightness-block">
                <div className="home-tightness-top">
                  <span>Tingkat persaingan</span>
                  <span className="mono">{activeFormationEntry.formation.skbFormat}</span>
                </div>
                <div className="home-tightness-track" aria-hidden="true">
                  <div
                    className={`home-tightness-fill ${activeMeter.fillClass}`}
                    style={{ width: `${activeMeter.pct}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%' }}
                onClick={onGoFormations}
              >
                Bandingkan di Katalog Formasi
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. SECTION MANDIRI: JADWAL CPNS 2026 & CHECKLIST ==================== */}
      <section className="home-section" aria-labelledby="home-jadwal-heading">
        <div className="guest-section-head">
          <div className="guest-section-head-copy">
            <h2 id="home-jadwal-heading" className="section-title">
              Jadwal CPNS 2026 &amp; Checklist Persiapan
            </h2>
            <p className="home-section-sub">
              Pantau tahap seleksi SSCASN yang sedang berjalan, sisa hari menuju tahap berikutnya,
              dan progres checklist berkasmu.
            </p>
          </div>
          <div className="home-jadwal-head-actions">
            <button type="button" className="btn btn-ghost" onClick={onGoTimeline}>
              Lihat 15 Tahap Lengkap
            </button>
            <a
              href="/api/jadwal/kalender.ics"
              className="btn btn-ghost"
              aria-label="Unduh pengingat kalender SSCASN 2026 format ICS"
            >
              Unduh .ics
            </a>
          </div>
        </div>

        <div className="home-jadwal-panel">
          {/* Top Live Stage Status + 3 Tabular Countdowns */}
          <div className="home-jadwal-top">
            <div className="home-jadwal-now">
              <span className="tag tag-lime">
                Tahap {sscasnSnapshot.primaryStage.step} dari {SSCASN_2026_STAGES.length} ·{' '}
                {sscasnSnapshot.isActive ? 'Sedang Berlangsung' : 'Tahap Berikutnya'}
              </span>
              <h3 className="home-jadwal-stage-title">{sscasnSnapshot.primaryStage.title}</h3>
              <span className="mono home-jadwal-stage-date">
                {sscasnSnapshot.primaryStage.dateLabel}
                {sscasnSnapshot.daysLeftInActive !== null
                  ? ` · Sisa ${sscasnSnapshot.daysLeftInActive} hari`
                  : ''}
              </span>
            </div>

            <div className="home-countdown-strip">
              <div className="home-countdown-chip">
                <span className="home-countdown-label">Tutup Daftar</span>
                <strong className="mono home-countdown-val">
                  {formatCountdownShort(sscasnSnapshot.daysToRegClose)}
                </strong>
              </div>
              {sscasnSnapshot.nextStage && (
                <div className="home-countdown-chip">
                  <span className="home-countdown-label">Tahap Berikutnya</span>
                  <strong className="mono home-countdown-val">
                    {formatCountdownShort(sscasnSnapshot.daysToNext)}
                  </strong>
                </div>
              )}
              <div className="home-countdown-chip home-countdown-chip-accent">
                <span className="home-countdown-label">Pelaksanaan SKD</span>
                <strong className="mono home-countdown-val">
                  {formatCountdownShort(sscasnSnapshot.daysToSkd)}
                </strong>
              </div>
            </div>
          </div>

          {/* 2-Column Body: Focused Stage Flow (Left) + Synced Simple Checklist (Right) */}
          <div className="home-jadwal-split">
            {/* Left: Alur Tahapan Kunci */}
            <div className="home-stage-rail-wrap">
              <div className="home-subblock-head">
                <strong>Alur Tahapan Kunci SSCASN 2026</strong>
                <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                  {sscasnSnapshot.completedCount}/15 selesai
                </span>
              </div>

              <ol className="home-stage-rail">
                {sscasnSnapshot.keyStages.map(({ stage, status, daysToStart, daysToEnd }) => {
                  const statusLabel =
                    status === 'DONE'
                      ? 'Selesai'
                      : status === 'ACTIVE'
                        ? daysToEnd >= 0
                          ? `Aktif · Sisa ${daysToEnd} hari`
                          : 'Aktif'
                        : formatCountdownShort(daysToStart);
                  return (
                    <li
                      key={stage.id}
                      className={`home-stage-node ${
                        status === 'DONE'
                          ? 'is-done'
                          : status === 'ACTIVE'
                            ? 'is-active'
                            : 'is-upcoming'
                      }`}
                    >
                      <span className="home-stage-dot mono" aria-hidden="true">
                        {status === 'DONE' ? <CheckCircleIcon size={14} /> : String(stage.step).padStart(2, '0')}
                      </span>
                      <div className="home-stage-body">
                        <div className="home-stage-row-top">
                          <span className="home-stage-name">{stage.title}</span>
                          <span
                            className={`tag ${
                              status === 'ACTIVE'
                                ? 'tag-lime'
                                : status === 'DONE'
                                  ? 'tag-pass'
                                  : 'tag-blue'
                            } mono`}
                          >
                            {statusLabel}
                          </span>
                        </div>
                        <span className="mono home-stage-dates">{stage.dateLabel}</span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Right: Simple Interactive Checklist (Synced 1:1 with /jadwal-cpns) */}
            <div className="home-checklist-card">
              <div className="home-subblock-head">
                <strong>Checklist Persiapan Awal</strong>
                <span className="mono home-checklist-count">
                  {checklistDoneTotal}/{SSCASN_2026_REGISTRATION_FLOW.length} selesai
                </span>
              </div>

              <div className="home-checklist-progress" aria-hidden="true">
                <div className="home-checklist-progress-fill" style={{ width: `${checklistPct}%` }} />
              </div>

              <div className="home-checklist-list" role="group" aria-label="Checklist persiapan pendaftaran CPNS">
                {quickChecklistSteps.map((step) => {
                  const isChecked = checkedFlowIds.includes(step.id);
                  return (
                    <label
                      key={step.id}
                      className={`home-checklist-item ${isChecked ? 'is-checked' : ''}`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleChecklistStep(step.id)}
                      />
                      <span className="home-checklist-text">
                        <span className="home-checklist-step-title">
                          {step.step}. {step.title}
                        </span>
                        <span className="home-checklist-step-note">{step.checklistNote}</span>
                      </span>
                    </label>
                  );
                })}
              </div>

              <button
                type="button"
                className="btn btn-ghost"
                style={{ width: '100%', marginTop: 'auto' }}
                onClick={onGoTimeline}
              >
                Kelola Semua 7 Checklist &amp; Jadwal
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 7. SECTION MANDIRI: BLOG & PANDUAN SELEKSI (Horizontal Slider Semua Artikel) ==================== */}
      <section className="home-section" aria-labelledby="home-blog-heading">
        <div className="guest-section-head">
          <div className="guest-section-head-copy">
            <h2 id="home-blog-heading" className="section-title">
              Blog &amp; Panduan Seleksi
            </h2>
            <p className="home-section-sub">
              Geser ke samping untuk melihat seluruh {allBlogArticles.length} panduan kisi-kisi SKD
              2026, checklist anti-TMS, dan strategi skor TOEFL.
            </p>
          </div>
          <div className="home-blog-head-actions">
            <div className="home-blog-slider-controls" role="group" aria-label="Navigasi slider artikel">
              <button
                type="button"
                className="btn btn-ghost home-slider-nav-btn"
                aria-label="Geser ke artikel sebelumnya"
                disabled={!blogScrollState.canPrev}
                onClick={() => scrollBlogSlider('prev')}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                type="button"
                className="btn btn-ghost home-slider-nav-btn"
                aria-label="Geser ke artikel berikutnya"
                disabled={!blogScrollState.canNext}
                onClick={() => scrollBlogSlider('next')}
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
            <button type="button" className="btn btn-ghost" onClick={onGoBlog}>
              Lihat Semua {allBlogArticles.length} Artikel
            </button>
          </div>
        </div>

        <div
          ref={blogSliderRef}
          className="home-blog-slider"
          role="region"
          aria-label="Daftar artikel panduan seleksi"
          onScroll={updateBlogScrollState}
        >
          {allBlogArticles.map((art) => {
            const catMeta = BLOG_CATEGORY_META[art.category];
            return (
              <article key={art.slug} className="home-blog-card home-blog-slide-card">
                <div className="home-blog-card-top">
                  <span className={`tag ${catMeta.tagClass}`}>{catMeta.label}</span>
                  <span className="mono home-blog-read">{art.readMinutes} mnt baca</span>
                </div>
                <h3 className="home-blog-title">{art.title}</h3>
                <p className="home-blog-excerpt">{art.excerpt}</p>
                <a
                  href={`/blog/${art.slug}`}
                  className="btn btn-ghost guest-ref-btn"
                  onClick={(e) => {
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                    e.preventDefault();
                    if (onOpenBlogArticle) {
                      onOpenBlogArticle(art.slug);
                    } else {
                      onGoBlog();
                    }
                  }}
                >
                  Baca Panduan
                </a>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
