import { useEffect, useMemo, useState } from 'react';
import { getActiveAndNextStages, getDaysUntil } from '../data/sscasnTimeline';
import type { CloudUser } from '../services/cloudAuth';
import type { ExamLaunchConfig, ExamSessionResult, UniversalQuestion } from '../types/question';
import { hasGuestUsedFreeTryout, readPersistedGuestTryoutUsed } from '../utils/accessControl';
import { computeLiveDraftTiming, countDraftAnswered, type ActiveExamDraft } from '../utils/examDraft';
import { formatDuration } from '../utils/scoring';
import { GoogleLogoIcon } from './AuthModal';

interface GuestLandingViewProps {
  questions: UniversalQuestion[];
  sessions: ExamSessionResult[];
  activeDraft: ActiveExamDraft | null;
  user: CloudUser | null;
  onResumeExam: () => void;
  onDiscardActiveExam: () => void;
  onStartExam: (config: ExamLaunchConfig) => void;
  onOpenLogin: () => void;
  onGoOnboarding: () => void;
  onGoFormations: () => void;
  onGoTimeline: () => void;
  onGoBlog: () => void;
}

export function GuestLandingView({
  questions,
  sessions,
  activeDraft,
  user,
  onResumeExam,
  onDiscardActiveExam,
  onStartExam,
  onOpenLogin,
  onGoOnboarding,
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

  const guestUsedFreeTryout = useMemo(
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
    const daysToRegClose = getDaysUntil('2026-12-21', today);
    const daysToSkd = getDaysUntil('2027-02-02', today);
    return {
      isActive: activeStages.length > 0,
      primaryStage,
      daysToRegClose,
      daysToSkd,
    };
  }, []);

  const activeDraftAnswered = countDraftAnswered(activeDraft);
  const activeDraftTiming = activeDraft ? computeLiveDraftTiming(activeDraft, nowMs) : null;

  const needsBiodata = Boolean(user && !user.profileCompleted && !user.isSuperadmin);

  return (
    <div className="guest-landing-shell">
      {/* Resume Banner if guest has an in-progress exam draft */}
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

      {/* ==================== SECTION 1: HERO & 1x TRYOUT GRATIS PICKER ==================== */}
      <section className="guest-hero-section" aria-labelledby="guest-hero-heading">
        <div className="guest-hero-head">
          <div className="guest-hero-kicker-row">
            <span className={`tag ${needsBiodata ? 'tag-warn' : guestUsedFreeTryout ? 'tag-blue' : 'tag-lime'}`}>
              {needsBiodata
                ? '1 Langkah Lagi · Isi Biodata VIP'
                : guestUsedFreeTryout
                  ? '1× Tryout Gratis Selesai · Lanjut di Dashboard CPNS VIP'
                  : 'Mode Tamu · 1× Tryout Gratis Tanpa Login'}
            </span>
            <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
              Tutup Daftar H-{Math.max(0, sscasnSnapshot.daysToRegClose)} · SKD H-{Math.max(0, sscasnSnapshot.daysToSkd)}
            </span>
          </div>

          <h1 id="guest-hero-heading" className="edtech-hero-title">
            <span className="edtech-hero-line1">Siap Lulus Tes</span>
            <span className="edtech-hero-line2">
              <span>CPNS &amp;</span>
              <span className="hero-lime-highlight">TOEFL</span>
            </span>
          </h1>

          <p className="guest-hero-sub">
            {needsBiodata
              ? `Halo ${user?.name}! Akun Google kamu sudah aktif. Lengkapi Nama, WhatsApp, Domisili & Tanggal Lahir untuk langsung masuk ke Dashboard Peserta CPNS VIP.`
              : guestUsedFreeTryout
                ? 'Kamu sudah menyelesaikan 1× Tryout Gratis. Masuk via Google & lengkapi biodata singkat untuk membuka Dashboard Peserta CPNS VIP dengan seluruh sesi CPNS & TOEFL tanpa batas.'
                : 'Langsung uji kesiapanmu dengan 1× Tryout Gratis berstandar CAT BKN atau skala ETS TOEFL ITP — tanpa perlu login dulu.'}
          </p>
        </div>

        {/* Dynamic Main Action Area */}
        {needsBiodata ? (
          <div className="ledger-panel guest-post-card">
            <div>
              <div className="section-kicker">Langkah Terakhir · Aktivasi Peserta CPNS VIP</div>
              <h2 className="section-title" style={{ marginBottom: '6px' }}>
                Lengkapi Biodata untuk Buka Semua Latihan CPNS &amp; TOEFL
              </h2>
              <p style={{ fontSize: '14px', color: 'var(--ink-secondary)' }}>
                Isi Nama, Nomor WhatsApp, Domisili (38 Provinsi + Kota/Kabupaten), dan Tanggal Lahir
                di halaman profil penuh — langsung masuk ke Dashboard Peserta CPNS VIP.
              </p>
            </div>
            <button type="button" className="btn btn-primary" onClick={onGoOnboarding}>
              Lengkapi Biodata Sekarang →
            </button>
          </div>
        ) : guestUsedFreeTryout ? (
          <div className="ledger-panel guest-post-card">
            <div style={{ flex: '1 1 320px' }}>
              <div className="section-kicker" style={{ color: 'var(--brand-blue-ink)' }}>
                Hasil Tryout Gratis Terakhirmu
              </div>
              <h2 className="section-title" style={{ marginBottom: '6px' }}>
                {latestSession ? latestSession.title : '1× Tryout Gratis Telah Selesai'}
              </h2>
              {latestSession && (
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '10px' }}>
                  <span className="tag tag-lime mono">
                    Skor:{' '}
                    {latestSession.toeflScore
                      ? `ETS ${latestSession.toeflScore.totalScaled} / 677`
                      : `${latestSession.totalScore} / ${latestSession.maxScore}`}
                  </span>
                  <span className="tag tag-blue mono">
                    Durasi: {formatDuration(latestSession.durationSec)}
                  </span>
                </div>
              )}
              <p style={{ fontSize: '14px', color: 'var(--ink-secondary)' }}>
                Masuk via Google lalu isi biodata singkat agar skor ini tersimpan di cloud dan kamu
                langsung masuk ke <strong>Dashboard Peserta CPNS VIP</strong> (akses penuh Sesi 1–3
                SKD/SKB, Paket TIU 2026, TOEFL ITP Sesi 1–3, Materi &amp; Rumus).
              </p>
            </div>
            <button
              type="button"
              className="google-signin-btn"
              style={{ width: 'auto', minWidth: '250px' }}
              onClick={onOpenLogin}
            >
              <GoogleLogoIcon />
              <span>Masuk Google → Dashboard VIP</span>
            </button>
          </div>
        ) : (
          <div className="guest-tryout-picker" role="region" aria-label="Pilih 1x Tryout Gratis">
            <article className="ledger-panel guest-tryout-card guest-tryout-card-cpns">
              <div className="edtech-package-card-head">
                <span className="tag tag-blue">CAT BKN · Sesi 1</span>
                <span className="tag tag-lime">Gratis 1×</span>
              </div>
              <h2 className="guest-tryout-title">Tryout Akbar SKD CPNS 2026</h2>
              <p className="guest-tryout-desc">
                Simulasi penuh <strong>{skdS1Questions.length} soal · 100 menit</strong> mencakup
                TWK (PG 65), TIU (PG 80), dan TKP (PG 166) dengan skor otomatis &amp; pembahasan
                lengkap.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: 'auto' }}
                disabled={skdS1Questions.length === 0}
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
                Mulai 1× Tryout CPNS
              </button>
            </article>

            <article className="ledger-panel guest-tryout-card guest-tryout-card-toefl">
              <div className="edtech-package-card-head">
                <span className="tag tag-blue">ETS 310–677 · Sesi 1</span>
                <span className="tag tag-lime">Gratis 1×</span>
              </div>
              <h2 className="guest-tryout-title">TOEFL ITP Prediction Full Test</h2>
              <p className="guest-tryout-desc">
                Simulasi penuh <strong>{toeflS1Questions.length} soal · 50 menit</strong> mencakup
                Listening audio 1× putar, Structure &amp; Written Expression, dan Reading dengan
                konversi skor ETS.
              </p>
              <button
                type="button"
                className="btn btn-ink"
                style={{ width: '100%', marginTop: 'auto' }}
                disabled={toeflS1Questions.length === 0}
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
                Mulai 1× Tryout TOEFL
              </button>
            </article>
          </div>
        )}
      </section>

      {/* ==================== SECTION 2: 3 AKSES PUBLIK GRATIS (TANPA LOGIN) ==================== */}
      <section aria-labelledby="guest-public-hub-heading">
        <div className="guest-section-head">
          <div>
            <div className="section-kicker">Akses Publik Gratis · Bebas Tanpa Login</div>
            <h2 id="guest-public-hub-heading" className="section-title">
              Cek Formasi, Jadwal Resmi &amp; Playbook CPNS 2026
            </h2>
          </div>
        </div>

        <div className="guest-public-grid">
          <article className="ledger-panel guest-public-card">
            <span className="tag tag-pass" style={{ alignSelf: 'flex-start' }}>
              Gratis · 15 Instansi Prioritas
            </span>
            <h3 className="edtech-card-title">Katalog &amp; Analisis Formasi</h3>
            <p className="edtech-card-desc">
              Bandingkan kuota, rasio keketatan, batas lolos SKB (3× kuota), syarat TOEFL ITP, dan
              target skor SKD aman.
            </p>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ width: '100%', marginTop: 'auto' }}
              onClick={onGoFormations}
            >
              Eksplorasi Formasi →
            </button>
          </article>

          <article className="ledger-panel guest-public-card">
            <span className="tag tag-pass" style={{ alignSelf: 'flex-start' }}>
              {sscasnSnapshot.primaryStage
                ? `Tahap ${sscasnSnapshot.primaryStage.step}/15`
                : 'Resmi BKN 2026'}
            </span>
            <h3 className="edtech-card-title">Jadwal CPNS 2026 &amp; Checklist</h3>
            <p className="edtech-card-desc">
              Pantau 15 tahapan seleksi SSCASN, checklist berkas anti-TMS, dan unduh pengingat
              kalender <span className="mono">.ics</span>.
            </p>
            <div style={{ display: 'flex', gap: '8px', marginTop: 'auto', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ flex: 1 }}
                onClick={onGoTimeline}
              >
                Buka Jadwal →
              </button>
              <a
                href="/api/jadwal/kalender.ics"
                className="btn btn-ghost btn-sm"
                style={{ textDecoration: 'none' }}
              >
                .ics
              </a>
            </div>
          </article>

          <article className="ledger-panel guest-public-card">
            <span className="tag tag-pass" style={{ alignSelf: 'flex-start' }}>
              Gratis · 9 Panduan
            </span>
            <h3 className="edtech-card-title">Blog &amp; Playbook 1× Tes Lolos</h3>
            <p className="edtech-card-desc">
              Bedah kisi-kisi SKD 2026, checklist administrasi anti-TMS, strategi TOEFL 500+, dan
              panduan CPNS/BUMN.
            </p>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ width: '100%', marginTop: 'auto' }}
              onClick={onGoBlog}
            >
              Baca Playbook →
            </button>
          </article>
        </div>
      </section>

      {/* ==================== SECTION 3: PREVIEW BENEFIT PESERTA CPNS VIP ==================== */}
      <section className="ledger-panel guest-vip-preview" aria-labelledby="guest-vip-heading">
        <div className="guest-vip-preview-copy">
          <span className="tag tag-lime" style={{ marginBottom: '8px', display: 'inline-flex' }}>
            PESERTA CPNS VIP · GRATIS DENGAN AKUN GOOGLE
          </span>
          <h2 id="guest-vip-heading" className="section-title" style={{ fontSize: '22px', marginBottom: '6px' }}>
            Buka Dashboard Peserta CPNS VIP &amp; Semua Latihan Tanpa Batas
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--ink-secondary)', marginBottom: '14px' }}>
            Cukup <strong>Login Google → Isi Biodata Profil</strong> (Nama, WhatsApp, Domisili &amp;
            Tanggal Lahir) untuk langsung membuka seluruh fasilitas belajar dalam 1 Dashboard:
          </p>
          <div className="guest-vip-checklist">
            <span>✓ Tryout Akbar CPNS SKD &amp; SKB (Sesi 1, 2, 3)</span>
            <span>✓ Simulasi TOEFL ITP Full Test (Sesi 1, 2, 3)</span>
            <span>✓ Paket Khusus TIU 2026 (Induktif &amp; Matriks 3×3)</span>
            <span>✓ Latihan Per Subtes (TWK, TIU, TKP, Listening, Structure, Reading)</span>
            <span>✓ 48 Topik Materi Sering Keluar &amp; Rumus Cepat</span>
            <span>✓ Analisis Target Skor, Keketatan Formasi &amp; Sync Cloud</span>
          </div>
        </div>

        <div className="guest-vip-preview-cta">
          {needsBiodata ? (
            <button type="button" className="btn btn-primary" onClick={onGoOnboarding}>
              Lengkapi Biodata → Dashboard VIP
            </button>
          ) : (
            <button type="button" className="google-signin-btn" onClick={onOpenLogin}>
              <GoogleLogoIcon />
              <span>Masuk Google → Akses CPNS VIP</span>
            </button>
          )}
          <span style={{ fontSize: '12px', color: 'var(--ink-muted)', textAlign: 'center' }}>
            OAuth 2.0 aman · Riwayat 1× tryout otomatis tersinkron ke cloud
          </span>
        </div>
      </section>
    </div>
  );
}
