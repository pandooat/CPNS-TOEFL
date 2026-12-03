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
  onTriggerLockedFeature: (feature: Exclude<GatedFeatureKey, 'bank_manager' | 'import_questions'>) => void;
  onGoFormations: () => void;
  onGoTimeline: () => void;
  onGoBlog: () => void;
}

interface LockedModuleItem {
  key: Exclude<GatedFeatureKey, 'bank_manager' | 'import_questions'>;
  title: string;
  meta: string;
  description: string;
}

const LOCKED_MODULES: LockedModuleItem[] = [
  {
    key: 'skb_pack',
    title: 'Simulasi CAT SKB',
    meta: 'Sesi 1-3',
    description: 'Latihan soal kompetensi bidang sesuai rumpun jabatan instansi.',
  },
  {
    key: 'tiu_2026_pack',
    title: 'Paket Khusus TIU 2026',
    meta: '30 soal',
    description: 'Penalaran induktif, figural serial, dan matriks 3x3 pola terbaru.',
  },
  {
    key: 'subtest_practice',
    title: 'Latihan Per Subtes',
    meta: '6 subtes',
    description: 'Fokus per bagian TWK, TIU, TKP, Listening, Structure, dan Reading.',
  },
  {
    key: 'materials',
    title: 'Materi Sering Keluar',
    meta: '48 topik',
    description: 'Ringkasan inti materi SKD, SKB, dan tata bahasa TOEFL ITP.',
  },
  {
    key: 'mnemonics',
    title: 'Rumus & Jembatan Keledai',
    meta: 'Ringkas',
    description: 'Pola cepat berhitung, silogisme, dan struktur kalimat ujian.',
  },
  {
    key: 'participant_dashboard',
    title: 'Analisis Skor & Riwayat',
    meta: 'Sinkron',
    description: 'Grafik progres tryout, target skor formasi, dan simpan riwayat.',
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

      {/* ==================== SECTION 1: HERO & TRYOUT WORKSPACE ==================== */}
      <section className="guest-hero-section" aria-labelledby="guest-hero-heading">
        <div className="guest-hero-head">
          <h1 id="guest-hero-heading" className="home-hero-title">
            Latihan CAT CPNS &amp; Simulasi TOEFL ITP
          </h1>

          <p className="guest-hero-sub">
            Kerjakan simulasi ujian dengan timer otomatis, standar passing grade BKN 2026, dan
            konversi skor skala ETS.
          </p>
        </div>

        {/* Session Switcher: Sesi 1 active, Sesi 2 & 3 visibly locked */}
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

        {/* Last Session Summary Strip (shown quietly after 1st completed tryout) */}
        {guestUsedTryout && latestSession && (
          <div className="home-last-score-strip" role="region" aria-label="Ringkasan hasil tryout terakhir">
            <div className="home-last-score-info">
              <span className="home-last-score-label">Hasil terakhir</span>
              <strong className="home-last-score-title">{latestSession.title}</strong>
              <span className="mono home-last-score-meta">
                Skor{' '}
                {latestSession.toeflScore
                  ? `ETS ${latestSession.toeflScore.totalScaled}/677`
                  : `${latestSession.totalScore}/${latestSession.maxScore}`}{' '}
                · Durasi {formatDuration(latestSession.durationSec)}
              </span>
            </div>
            <button
              type="button"
              className="btn btn-locked"
              aria-label="Buka analisis skor dan riwayat, terkunci, klik untuk masuk"
              onClick={() => onTriggerLockedFeature('participant_dashboard')}
            >
              <LockIcon size={15} />
              <span>Buka Analisis &amp; Riwayat</span>
            </button>
          </div>
        )}

        {/* Primary 2 Tryout Cards */}
        <div className="guest-tryout-picker" role="region" aria-label="Paket tryout utama">
          <article className={`ledger-panel guest-tryout-card ${guestUsedTryout ? 'is-locked-card' : ''}`}>
            <div className="guest-card-meta-row">
              <span className="tag tag-blue">CAT BKN · Sesi 1</span>
              <span className="mono guest-card-metric">
                {skdS1Questions.length} soal · 100 menit
              </span>
            </div>
            <h2 className="guest-tryout-title">Tryout Akbar SKD CPNS 2026</h2>
            <p className="guest-tryout-desc">
              Simulasi penuh mencakup TWK (PG 65), TIU (PG 80), dan TKP (PG 166) dengan koreksi
              otomatis serta pembahasan per soal.
            </p>
            <button
              type="button"
              className={`btn ${guestUsedTryout ? 'btn-locked' : 'btn-primary'} guest-tryout-cta`}
              disabled={skdS1Questions.length === 0}
              aria-label={
                guestUsedTryout
                  ? 'Mulai Tryout SKD lagi, terkunci, klik untuk masuk'
                  : 'Mulai Tryout SKD CPNS 2026'
              }
              onClick={() =>
                onStartExam({
                  title: `Tryout Akbar SKD CPNS 2026 Sesi 1 (${skdS1Questions.length} Soal · 100 Menit)`,
                  mode: 'cat',
                  officialType: 'skd_real',
                  examSet: 1,
                  shuffleOptions: true,
                  durationMin: 100,
                  questionIds: skdS1Questions.map((q) => q.id),
                })
              }
            >
              {guestUsedTryout && <LockIcon size={15} />}
              <span>{guestUsedTryout ? 'Mulai Tryout SKD Lagi' : 'Mulai Tryout SKD'}</span>
            </button>
          </article>

          <article className={`ledger-panel guest-tryout-card ${guestUsedTryout ? 'is-locked-card' : ''}`}>
            <div className="guest-card-meta-row">
              <span className="tag">ETS 310-677 · Sesi 1</span>
              <span className="mono guest-card-metric">
                {toeflS1Questions.length} soal · 50 menit
              </span>
            </div>
            <h2 className="guest-tryout-title">TOEFL ITP Prediction Full Test</h2>
            <p className="guest-tryout-desc">
              Simulasi Listening audio, Structure &amp; Written Expression, dan Reading
              Comprehension dengan konversi skor otomatis.
            </p>
            <button
              type="button"
              className={`btn ${guestUsedTryout ? 'btn-locked' : 'btn-ink'} guest-tryout-cta`}
              disabled={toeflS1Questions.length === 0}
              aria-label={
                guestUsedTryout
                  ? 'Mulai Tryout TOEFL lagi, terkunci, klik untuk masuk'
                  : 'Mulai Tryout TOEFL ITP'
              }
              onClick={() =>
                onStartExam({
                  title: `TOEFL ITP Prediction Sesi 1 (${toeflS1Questions.length} Soal · 50 Menit)`,
                  mode: 'cat',
                  officialType: 'toefl_real',
                  examSet: 1,
                  shuffleOptions: false,
                  durationMin: 50,
                  questionIds: toeflS1Questions.map((q) => q.id),
                })
              }
            >
              {guestUsedTryout && <LockIcon size={15} />}
              <span>{guestUsedTryout ? 'Mulai Tryout TOEFL Lagi' : 'Mulai Tryout TOEFL'}</span>
            </button>
          </article>
        </div>
      </section>

      {/* ==================== SECTION 2: LOCKED MODULES & STUDY CATALOG ==================== */}
      <section className="home-section" aria-labelledby="home-locked-catalog-heading">
        <div className="guest-section-head">
          <h2 id="home-locked-catalog-heading" className="section-title">
            Latihan lanjutan &amp; materi belajar
          </h2>
          <p className="home-section-sub">
            Paket sesi tambahan, latihan per subtes, ringkasan materi, dan rumus cepat.
          </p>
        </div>

        <div className="locked-module-grid">
          {LOCKED_MODULES.map((item) => (
            <button
              key={item.key}
              type="button"
              className="locked-module-row"
              aria-label={`${item.title}, terkunci, klik untuk masuk`}
              onClick={() => onTriggerLockedFeature(item.key)}
            >
              <div className="locked-module-body">
                <div className="locked-module-top">
                  <span className="locked-module-title">{item.title}</span>
                  <span className="mono locked-module-meta">{item.meta}</span>
                </div>
                <span className="locked-module-desc">{item.description}</span>
              </div>
              <span className="locked-module-icon" aria-hidden="true">
                <LockIcon size={16} />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* ==================== SECTION 3: PUBLIC SELECTION REFERENCES ==================== */}
      <section className="home-section" aria-labelledby="guest-public-hub-heading">
        <div className="guest-section-head">
          <h2 id="guest-public-hub-heading" className="section-title">
            Referensi seleksi CPNS 2026
          </h2>
          <p className="home-section-sub">
            Data formasi instansi, jadwal resmi SSCASN, dan panduan strategi seleksi.
          </p>
        </div>

        <div className="guest-public-grid">
          <article className="ledger-panel guest-public-card">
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

          <article className="ledger-panel guest-public-card">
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

          <article className="ledger-panel guest-public-card">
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
