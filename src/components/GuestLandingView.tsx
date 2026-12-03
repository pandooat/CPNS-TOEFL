import { useEffect, useMemo, useState } from 'react';
import { getActiveAndNextStages, getDaysUntil } from '../data/sscasnTimeline';
import type { ExamLaunchConfig, ExamSessionResult, UniversalQuestion } from '../types/question';
import {
  hasGuestUsedFreeTryout,
  readPersistedGuestTryoutUsed,
  type GatedFeatureKey,
} from '../utils/accessControl';
import { computeLiveDraftTiming, countDraftAnswered, type ActiveExamDraft } from '../utils/examDraft';
import { formatDuration } from '../utils/scoring';
import { LockIcon } from './Icons';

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
}: GuestLandingViewProps) {
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (!activeDraft || activeDraft.isPaused) return;
    setNowMs(Date.now());
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [activeDraft]);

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

  const sscasnSnapshot = useMemo(() => {
    const today = new Date();
    const { activeStages, nextStage } = getActiveAndNextStages(today);
    const primaryStage =
      activeStages.length > 0 ? activeStages[activeStages.length - 1] : nextStage;
    const daysToSkd = getDaysUntil('2027-02-02', today);
    return {
      primaryStage,
      daysToSkd,
    };
  }, []);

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
                SKD H-{Math.max(0, sscasnSnapshot.daysToSkd)}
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
            {/* Card 1: SKD CPNS 2026 */}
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

            {/* Card 2: TOEFL ITP Prediction */}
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

            {/* Card 3: Paket Khusus TIU 2026 (Locked) */}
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

      {/* ==================== 5. REFERENSI SELEKSI CPNS 2026 (Terbuka Langsung) ==================== */}
      <section className="home-section" aria-labelledby="guest-public-hub-heading">
        <div className="guest-section-head">
          <div className="guest-section-head-copy">
            <h2 id="guest-public-hub-heading" className="section-title">
              Referensi Seleksi CPNS 2026
            </h2>
            <p className="home-section-sub">
              Cek keketatan formasi instansi, jadwal tahapan resmi SSCASN, dan panduan seleksi.
            </p>
          </div>
        </div>

        <div className="guest-public-grid">
          <article className="guest-public-card">
            <span className="mono guest-ref-meta">15 instansi</span>
            <h3 className="edtech-card-title">Katalog &amp; Analisis Formasi</h3>
            <p className="edtech-card-desc">
              Bandingkan kuota, rasio keketatan, batas lolos SKB (3x kuota), syarat TOEFL ITP, dan
              target skor SKD aman.
            </p>
            <button
              type="button"
              className="btn btn-ghost guest-ref-btn"
              onClick={onGoFormations}
            >
              Lihat Formasi
            </button>
          </article>

          <article className="guest-public-card">
            <span className="mono guest-ref-meta">
              {sscasnSnapshot.primaryStage
                ? `Tahap ${sscasnSnapshot.primaryStage.step}/15 · SKD H-${Math.max(0, sscasnSnapshot.daysToSkd)}`
                : 'Resmi BKN 2026'}
            </span>
            <h3 className="edtech-card-title">Jadwal CPNS 2026 &amp; Checklist</h3>
            <p className="edtech-card-desc">
              Pantau 15 tahapan seleksi SSCASN, checklist berkas administrasi, dan unduh pengingat
              kalender <span className="mono">.ics</span>.
            </p>
            <div className="guest-ref-actions">
              <button
                type="button"
                className="btn btn-ghost guest-ref-btn"
                style={{ flex: 1 }}
                onClick={onGoTimeline}
              >
                Buka Jadwal
              </button>
              <a
                href="/api/jadwal/kalender.ics"
                className="btn btn-ghost guest-ref-btn"
                aria-label="Unduh file kalender SSCASN format ICS"
              >
                Unduh .ics
              </a>
            </div>
          </article>

          <article className="guest-public-card">
            <span className="mono guest-ref-meta">9 artikel</span>
            <h3 className="edtech-card-title">Blog &amp; Panduan Seleksi</h3>
            <p className="edtech-card-desc">
              Bedah kisi-kisi SKD 2026, checklist administrasi anti-TMS, strategi TOEFL 500+, dan
              panduan persiapan tes.
            </p>
            <button
              type="button"
              className="btn btn-ghost guest-ref-btn"
              onClick={onGoBlog}
            >
              Baca Panduan
            </button>
          </article>
        </div>
      </section>
    </div>
  );
}
