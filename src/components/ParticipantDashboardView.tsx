import { useEffect, useMemo, useState } from 'react';
import { CPNS_2026_FORMATIONS, type EducationLevel } from '../data/cpnsFormations';
import { calculateAgeFromIso } from '../data/indonesiaProvinces';
import { getDaysUntil } from '../data/sscasnTimeline';
import type { CloudUser } from '../services/cloudAuth';
import type {
  ExamLaunchConfig,
  ExamSessionResult,
  ExamSetNumber,
  PracticeCategoryFilter,
  UniversalQuestion,
} from '../types/question';
import { computeStudyStreakAndHeatmap } from '../utils/analyticsEngine';
import { computeLiveDraftTiming, countDraftAnswered, type ActiveExamDraft } from '../utils/examDraft';
import {
  analyzeFormationTightness,
  computeParticipantProgress,
  loadParticipantProfile,
  resolveActiveFormation,
  saveParticipantProfile,
  type ParticipantProfile,
} from '../utils/formationAdvisor';
import { computeSubtestStocks } from '../utils/practiceTaxonomy';
import { formatDuration } from '../utils/scoring';

interface ParticipantDashboardViewProps {
  user: CloudUser | null;
  questions: UniversalQuestion[];
  sessions: ExamSessionResult[];
  activeDraft?: ActiveExamDraft | null;
  bookmarkedFormationIds: string[];
  bookmarkedQuestionCount: number;
  onResumeExam?: () => void;
  onDiscardActiveExam?: () => void;
  onDeleteSession: (sessionId: string) => void;
  onStartExam: (config: ExamLaunchConfig) => void;
  onStartSubtestPractice: (category: 'TWK' | 'TIU' | 'TKP' | 'SKD' | 'TOEFL') => void;
  onGoTryout: (tab?: 'SKD' | 'SKB' | 'TOEFL') => void;
  onGoPractice: (category?: PracticeCategoryFilter, count?: number) => void;
  onGoAnalytics: (tab?: 'ringkasan' | 'materi' | 'latihan') => void;
  onGoLeaderboard: (officialType?: 'skd_real' | 'skb_real' | 'toefl_real', examSet?: ExamSetNumber) => void;
  onGoFormations: (preset?: { query?: string; educationLevel?: string }) => void;
  onGoMaterials: (group?: 'ALL' | 'SKD' | 'SKB' | 'TOEFL') => void;
  onGoMnemonics: () => void;
  onGoProfile: () => void;
  onGoTimeline: () => void;
  onGoBlogPlaybook: () => void;
  onOpenLogin: () => void;
}

const EDU_QUICK_PILLS: EducationLevel[] = ['SLTA', 'D-III', 'D-IV / S-1', 'S-2'];

export function ParticipantDashboardView({
  user,
  questions,
  sessions,
  activeDraft = null,
  bookmarkedFormationIds,
  bookmarkedQuestionCount,
  onResumeExam,
  onDiscardActiveExam,
  onStartExam,
  onGoTryout,
  onGoPractice,
  onGoAnalytics,
  onGoLeaderboard,
  onGoFormations,
  onGoMaterials,
  onGoMnemonics,
  onGoProfile,
  onGoTimeline,
}: ParticipantDashboardViewProps) {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [profile, setProfile] = useState<ParticipantProfile>(() => loadParticipantProfile());
  const [editingTarget, setEditingTarget] = useState(false);
  const [quickFormationQuery, setQuickFormationQuery] = useState('');
  const [quickEdu, setQuickEdu] = useState<string>('');
  const [targetNotice, setTargetNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!activeDraft || activeDraft.isPaused) return;
    setNowMs(Date.now());
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [activeDraft]);

  useEffect(() => {
    saveParticipantProfile(profile);
  }, [profile]);

  const activeDraftAnswered = countDraftAnswered(activeDraft);
  const activeDraftTiming = activeDraft ? computeLiveDraftTiming(activeDraft, nowMs) : null;
  const userAge = useMemo(
    () => (user?.birthDate ? calculateAgeFromIso(user.birthDate) : null),
    [user?.birthDate]
  );

  const progress = useMemo(() => computeParticipantProgress(profile, sessions), [profile, sessions]);
  const streak = useMemo(() => computeStudyStreakAndHeatmap(sessions), [sessions]);
  const activeFormation = useMemo(() => resolveActiveFormation(profile), [profile]);
  const tightnessReport = useMemo(
    () => analyzeFormationTightness(activeFormation, CPNS_2026_FORMATIONS),
    [activeFormation]
  );

  const daysToSkd = useMemo(() => getDaysUntil('2027-02-02', new Date()), []);
  const daysToRegClose = useMemo(() => getDaysUntil('2026-12-21', new Date()), []);

  // Unseen question counts per quick practice card
  const unseenCounts = useMemo(() => {
    const countFor = (cat: PracticeCategoryFilter) =>
      computeSubtestStocks(questions, sessions, cat).reduce((s, x) => s + x.unseenCount, 0);
    return {
      TWK: countFor('TWK'),
      TIU: countFor('TIU'),
      TKP: countFor('TKP'),
      CAMPUR: countFor('CAMPUR'),
      TOEFL: countFor('TOEFL'),
    };
  }, [questions, sessions]);

  const bookmarkedFormations = useMemo(() => {
    const set = new Set(bookmarkedFormationIds);
    return CPNS_2026_FORMATIONS.filter((f) => set.has(f.id));
  }, [bookmarkedFormationIds]);

  const totalCatalogQuota = useMemo(
    () => CPNS_2026_FORMATIONS.reduce((sum, f) => sum + f.quota, 0),
    []
  );

  // Onboarding checklist (Langkah Awal — adaptasi CPNSLab)
  const hasAnyTryout = sessions.some((s) => Boolean(s.officialType));
  const hasAnyPractice = sessions.some((s) => !s.officialType);
  const hasCustomTarget =
    profile.targetSkdTotal !== 445 || profile.selectedFormationId !== 'kemenkum-paten';

  const onboardingSteps = [
    {
      step: 1,
      title: 'Lengkapi biodata peserta',
      desc: 'Nama, domisili provinsi, dan tanggal lahir untuk Leaderboard.',
      done: Boolean(user?.profileCompleted || user?.isSuperadmin),
      cta: 'Profil',
      onClick: onGoProfile,
    },
    {
      step: 2,
      title: 'Pasang target skor & formasi',
      desc: 'Tentukan target pribadi TWK, TIU, TKP, dan TOEFL ITP.',
      done: hasCustomTarget || bookmarkedFormations.length > 0,
      cta: 'Pasang',
      onClick: () => setEditingTarget(true),
    },
    {
      step: 3,
      title: 'Kerjakan Tryout Akbar pertama',
      desc: 'Masuk Leaderboard Nasional & buka analisis sub-materi.',
      done: hasAnyTryout,
      cta: 'Mulai',
      onClick: () => onGoTryout('SKD'),
    },
    {
      step: 4,
      title: 'Coba latihan 10 soal adaptif',
      desc: 'Soal baru lengkap dengan pembahasan instan.',
      done: hasAnyPractice,
      cta: 'Coba',
      onClick: () => onGoPractice('CAMPUR', 10),
    },
  ];
  const completedSteps = onboardingSteps.filter((s) => s.done).length;

  const spotlightSkdSet = useMemo<ExamSetNumber>(() => {
    const completedSets = new Set(
      sessions
        .filter((s) => s.officialType === 'skd_real' && s.examSet)
        .map((s) => s.examSet as ExamSetNumber)
    );
    const ordered: ExamSetNumber[] = [5, 4, 3, 2, 1];
    return ordered.find((n) => !completedSets.has(n)) ?? 5;
  }, [sessions]);

  const spotlightToeflSet = useMemo<ExamSetNumber>(() => {
    const completedSets = new Set(
      sessions
        .filter((s) => s.officialType === 'toefl_real' && s.examSet)
        .map((s) => s.examSet as ExamSetNumber)
    );
    const ordered: ExamSetNumber[] = [4, 3, 2, 1];
    return ordered.find((n) => !completedSets.has(n)) ?? 4;
  }, [sessions]);

  const launchSpotlightSkd = (setNum: ExamSetNumber = spotlightSkdSet) => {
    const inSet = questions.filter((q) => (q.examSet ?? 1) === setNum);
    const qs = [
      ...inSet.filter((q) => q.category === 'TWK').slice(0, 30),
      ...inSet.filter((q) => q.category === 'TIU').slice(0, 35),
      ...inSet.filter((q) => q.category === 'TKP').slice(0, 45),
    ];
    if (qs.length === 0) {
      onGoTryout('SKD');
      return;
    }
    onStartExam({
      title: `Tryout Akbar SKD CPNS 2026 Sesi ${setNum} (${qs.length} Soal · 100 Menit)`,
      mode: 'cat',
      officialType: 'skd_real',
      examSet: setNum,
      shuffleOptions: true,
      durationMin: 100,
      questionIds: qs.map((q) => q.id),
    });
  };

  const launchToeflSet = (setNum: ExamSetNumber = spotlightToeflSet) => {
    const inSet = questions.filter((q) => (q.examSet ?? 1) === setNum);
    const qs = [
      ...inSet.filter((q) => q.category === 'TOEFL_LISTENING'),
      ...inSet.filter((q) => q.category === 'TOEFL_STRUCTURE'),
      ...inSet.filter((q) => q.category === 'TOEFL_READING'),
    ];
    if (qs.length === 0) {
      onGoTryout('TOEFL');
      return;
    }
    onStartExam({
      title: `Tryout Akbar TOEFL ITP Sesi ${setNum} (${qs.length} Soal · 50 Menit)`,
      mode: 'cat',
      officialType: 'toefl_real',
      examSet: setNum,
      shuffleOptions: false,
      durationMin: 50,
      questionIds: qs.map((q) => q.id),
    });
  };

  const updateSubtestTarget = (key: 'targetTwk' | 'targetTiu' | 'targetTkp' | 'targetToefl', val: number) => {
    setProfile((prev) => {
      const next = { ...prev, [key]: val };
      next.targetSkdTotal = next.targetTwk + next.targetTiu + next.targetTkp;
      return next;
    });
    setTargetNotice('Target skor diperbarui dan langsung sinkron ke Analisis.');
    window.setTimeout(() => setTargetNotice(null), 2600);
  };

  const todayLabel = useMemo(
    () =>
      new Date().toLocaleDateString('id-ID', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }),
    []
  );

  return (
    <div className="pd-shell">
      {/* Resume Active Draft Banner */}
      {activeDraft && activeDraftTiming && onResumeExam && onDiscardActiveExam && (
        <section className="resume-exam-banner" role="region" aria-label="Lanjutkan sesi ujian aktif">
          <div className="resume-exam-info">
            <div className="resume-exam-badges">
              <span className={`tag ${activeDraft.isPaused ? 'tag-blue' : 'tag-lime'}`}>
                {activeDraft.isPaused ? 'Sesi Dijeda' : 'Timer Berjalan'}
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
              Lanjutkan Ujian
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onDiscardActiveExam}>
              Batalkan
            </button>
          </div>
        </section>
      )}

      {/* Compact Greeting Header */}
      <header className="pd-header">
        <div className="pd-header-copy">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
            <span className="tag tag-lime mono">{todayLabel}</span>
            {user?.domicileCity && user?.domicileProvince && (
              <span className="tag tag-blue">
                {user.domicileCity}, {user.domicileProvince}
              </span>
            )}
            {userAge !== null && <span className="tag tag-pass">{userAge} Tahun</span>}
          </div>
          <h1 className="page-title">
            Halo, {user ? user.name.split(' ')[0] : 'Pejuang ASN'}
          </h1>
          <p className="pd-header-sub">
            Ringkasan progres harian CPNS 2026 &amp; TOEFL ITP kamu — pilih Tryout Akbar, drill sub-tes, atau pantau formasi incaran.
          </p>
        </div>

        <div className="pd-header-actions">
          <button
            type="button"
            className="pd-countdown-pill mono"
            onClick={onGoTimeline}
            title="Buka Jadwal Resmi CPNS 2026"
          >
            <span>Daftar H-{Math.max(0, daysToRegClose)}</span>
            <span>·</span>
            <strong>SKD H-{Math.max(0, daysToSkd)}</strong>
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onGoProfile}>
            Profil
          </button>
          <button
            type="button"
            className={`btn btn-sm ${editingTarget ? 'btn-lime' : 'btn-primary'}`}
            onClick={() => setEditingTarget((v) => !v)}
          >
            {editingTarget ? 'Tutup Target' : 'Atur Target'}
          </button>
        </div>
      </header>

      {targetNotice && (
        <div className="alert-success auth-notice-bar" role="status" style={{ marginBottom: 0 }}>
          <span>{targetNotice}</span>
        </div>
      )}

      {/* Optional Inline Target Editor */}
      {editingTarget && (
        <section className="ledger-panel pd-panel">
          <div className="pd-panel-head">
            <div>
              <div className="section-kicker">Target Skor Pribadi</div>
              <h2 className="section-title">
                Target SKD: {profile.targetSkdTotal}/550 · TOEFL ITP: {profile.targetToefl}/677
              </h2>
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => {
                updateSubtestTarget('targetTwk', tightnessReport.recommendedTwk);
                updateSubtestTarget('targetTiu', tightnessReport.recommendedTiu);
                updateSubtestTarget('targetTkp', tightnessReport.recommendedTkp);
              }}
            >
              Samakan Rekomendasi Formasi ({tightnessReport.recommendedSkdTotal})
            </button>
          </div>
          <div className="lu-inline-target-grid">
            <label>
              <span>TWK (PG 65 · Maks 150)</span>
              <input
                type="number"
                className="form-input"
                min={65}
                max={150}
                value={profile.targetTwk}
                onChange={(e) => updateSubtestTarget('targetTwk', Number(e.target.value) || 65)}
              />
            </label>
            <label>
              <span>TIU (PG 80 · Maks 175)</span>
              <input
                type="number"
                className="form-input"
                min={80}
                max={175}
                value={profile.targetTiu}
                onChange={(e) => updateSubtestTarget('targetTiu', Number(e.target.value) || 80)}
              />
            </label>
            <label>
              <span>TKP (PG 166 · Maks 225)</span>
              <input
                type="number"
                className="form-input"
                min={166}
                max={225}
                value={profile.targetTkp}
                onChange={(e) => updateSubtestTarget('targetTkp', Number(e.target.value) || 166)}
              />
            </label>
            <label>
              <span>TOEFL ITP (310 – 677)</span>
              <input
                type="number"
                className="form-input"
                min={310}
                max={677}
                value={profile.targetToefl}
                onChange={(e) => updateSubtestTarget('targetToefl', Number(e.target.value) || 500)}
              />
            </label>
          </div>
        </section>
      )}

      {/* 1. HERO SPOTLIGHT BANNER (Vibrant LokaUji Gradient Frame) */}
      <section className="lu-spotlight-frame" aria-label="Tryout Akbar Unggulan">
        <div className="lu-spotlight-inner">
          <div className="lu-spotlight-copy">
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
              <span className="tag tag-lime">Terbaru · Sesuai KepmenPANRB 2026</span>
              <span className="tag tag-blue">Masuk Leaderboard Nasional</span>
            </div>
            <h2 className="lu-spotlight-title">TRYOUT AKBAR SKD CPNS 2026 · SESI {spotlightSkdSet}</h2>
            <p className="lu-spotlight-desc">
              Simulasi CAT BKN 110 soal (TWK 30 · TIU 35 · TKP 45) dalam 100 menit. Percobaan ke-1 Mode CAT menentukan peringkat nasionalmu.
            </p>
            <div className="lu-spotlight-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => launchSpotlightSkd(spotlightSkdSet)}
              >
                Kerjakan Sesi {spotlightSkdSet}
              </button>
              <button
                type="button"
                className="btn btn-lime"
                onClick={() => onGoTryout('SKD')}
              >
                Semua Try Out →
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => launchToeflSet(spotlightToeflSet)}
              >
                TOEFL ITP Sesi {spotlightToeflSet}
              </button>
            </div>
          </div>

          <div className="lu-spotlight-badge-box mono">
            <span className="lu-spotlight-kicker">TRYOUT AKBAR</span>
            <strong>110</strong>
            <span>SOAL · 100 MENIT</span>
          </div>
        </div>
      </section>

      {/* 2. HARI INI (STREAK) + 5 CLICKABLE KPI CARDS */}
      <div className="lu-hub-top-grid">
        <section className="ledger-panel pd-panel">
          <div className="pd-panel-head" style={{ marginBottom: '12px' }}>
            <div>
              <div className="section-kicker">Hari Ini</div>
              <h2 className="section-title">
                {streak.currentStreakDays} hari{' '}
                <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--ink-secondary)' }}>
                  {streak.studiedToday ? '· sudah belajar hari ini' : '· mulai beruntun hari ini'}
                </span>
              </h2>
            </div>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => onGoAnalytics('latihan')}
            >
              Kalender 30 hr →
            </button>
          </div>

          <div className="lu-week-strip">
            {streak.last7Days.map((d) => (
              <div
                key={d.isoDate}
                className={`lu-week-pill ${d.sessionsCount > 0 ? 'done' : ''} ${d.isToday ? 'today' : ''}`}
                title={`${d.isoDate}: ${d.sessionsCount} sesi`}
              >
                <span>{d.dayShort}</span>
                <strong className="mono">{d.sessionsCount > 0 ? '✓' : d.dayNum}</strong>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="btn btn-primary btn-sm"
            style={{ width: '100%', marginTop: '12px' }}
            onClick={() => onGoPractice('CAMPUR', 10)}
          >
            Latihan 10 Soal Campuran Sekarang
          </button>
        </section>

        <section className="lu-kpi-mini-grid" aria-label="Ringkasan performa cepat">
          <button
            type="button"
            className="ledger-panel lu-kpi-btn"
            onClick={() => onGoAnalytics('ringkasan')}
          >
            <span className="lu-kpi-label">Proyeksi SKD</span>
            <strong className="mono lu-kpi-num">
              {progress.projectedSkdTotal ?? '–'}
              <span>/550</span>
            </strong>
            <span className="lu-kpi-foot">Target {profile.targetSkdTotal} · Analisis →</span>
          </button>

          <button
            type="button"
            className="ledger-panel lu-kpi-btn"
            onClick={() => onGoAnalytics('ringkasan')}
          >
            <span className="lu-kpi-label">Proyeksi TOEFL ITP</span>
            <strong className="mono lu-kpi-num">
              {progress.projectedToeflTotal ?? '–'}
              <span>/677</span>
            </strong>
            <span className="lu-kpi-foot">Target {profile.targetToefl} ETS →</span>
          </button>

          <button
            type="button"
            className="ledger-panel lu-kpi-btn"
            onClick={() => onGoLeaderboard('skd_real', 1)}
          >
            <span className="lu-kpi-label">Leaderboard Akbar</span>
            <strong className="mono lu-kpi-num" style={{ color: 'var(--brand-blue-ink)' }}>
              {progress.bestSkdScore ?? '–'}
            </strong>
            <span className="lu-kpi-foot">Lihat Peringkat Nasional →</span>
          </button>

          <button
            type="button"
            className="ledger-panel lu-kpi-btn"
            onClick={() => onGoAnalytics('latihan')}
          >
            <span className="lu-kpi-label">Aktivitas 7 Hari</span>
            <strong className="mono lu-kpi-num">
              {progress.sessionsLast7Days}
              <span>/{profile.weeklySessionGoal}</span>
            </strong>
            <span className="lu-kpi-foot">{progress.totalQuestionsAnswered} soal dijawab →</span>
          </button>
        </section>
      </div>

      {/* 3. FORMASI CASN 2026 QUICK SEARCH + FORMASI INCARANMU */}
      <section className="ledger-panel pd-panel">
        <div className="pd-panel-head">
          <div>
            <div className="section-kicker">Strategi Formasi &amp; Keketatan</div>
            <h2 className="section-title">Formasi CASN 2026 &amp; Incaranmu</h2>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onGoFormations()}>
            Lihat Semua Formasi →
          </button>
        </div>

        <div className="lu-formasi-stat-pills mono">
          <span className="tag tag-blue">{CPNS_2026_FORMATIONS.length} formasi analisis keketatan</span>
          <span className="tag tag-lime">{totalCatalogQuota.toLocaleString('id-ID')}+ alokasi sampel</span>
          <span className="tag">Database SSCASN siap cari</span>
        </div>

        <form
          className="lu-quick-search-row"
          onSubmit={(e) => {
            e.preventDefault();
            onGoFormations({
              query: quickFormationQuery.trim() || undefined,
              educationLevel: quickEdu || undefined,
            });
          }}
        >
          <input
            type="search"
            className="form-input"
            name="quickFormationQuery"
            autoComplete="off"
            placeholder="Cari jabatan, instansi, atau jurusan (mis. Auditor, Kemenkeu, S-1 Akuntansi)…"
            value={quickFormationQuery}
            onChange={(e) => setQuickFormationQuery(e.target.value)}
            aria-label="Cari formasi cepat"
          />
          <button type="submit" className="btn btn-primary btn-sm">
            Cari Formasi
          </button>
        </form>

        <div className="lu-pill-row" style={{ marginTop: '10px' }}>
          <span style={{ fontSize: '11.5px', fontWeight: 700, color: 'var(--ink-muted)', alignSelf: 'center' }}>
            JENJANG:
          </span>
          {EDU_QUICK_PILLS.map((edu) => (
            <button
              key={edu}
              type="button"
              className={`lu-choice-pill sm ${quickEdu === edu ? 'active' : ''}`}
              onClick={() => {
                const next = quickEdu === edu ? '' : edu;
                setQuickEdu(next);
              }}
            >
              {edu}
            </button>
          ))}
        </div>

        {/* Formasi Incaranmu */}
        <div className="lu-incaran-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px', flexWrap: 'wrap', gap: '8px' }}>
            <strong style={{ fontSize: '12.5px', letterSpacing: '0.04em', textTransform: 'uppercase', color: 'var(--brand-blue-ink)' }}>
              ★ Formasi Incaranmu ({bookmarkedFormations.length})
            </strong>
            <span style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
              Target aktif: <strong>{activeFormation.roleTitle}</strong> (Skor aman ≥ {tightnessReport.recommendedSkdTotal})
            </span>
          </div>

          {bookmarkedFormations.length === 0 ? (
            <p style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>
              Tandai <strong>★ Incaran</strong> pada formasi di halaman <button type="button" className="lu-inline-link" onClick={() => onGoFormations()}>Formasi 2026</button> agar ringkasan kuota, rasio keketatan, dan perkiraan gajinya tampil di sini.
            </p>
          ) : (
            <div className="lu-incaran-grid">
              {bookmarkedFormations.slice(0, 3).map((f) => {
                const rep = analyzeFormationTightness(f, CPNS_2026_FORMATIONS);
                return (
                  <button
                    key={f.id}
                    type="button"
                    className="lu-incaran-item"
                    onClick={() => onGoFormations({ query: f.roleTitle })}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '6px' }}>
                      <span className="tag tag-blue">{f.agencyShort}</span>
                      <span className={`tag ${rep.badgeClass}`}>{rep.label}</span>
                    </div>
                    <strong style={{ fontSize: '13.5px', textAlign: 'left', marginTop: '6px' }}>
                      {f.roleTitle}
                    </strong>
                    <div className="mono" style={{ fontSize: '11.5px', color: 'var(--ink-muted)', marginTop: '4px' }}>
                      Kuota {f.quota} · 1:{rep.ratioPerSeat} · {f.salaryRange}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 4. LANGKAH AWAL (hanya tampil jika belum 4/4 selesai) */}
      {completedSteps < onboardingSteps.length && (
        <section className="ledger-panel pd-panel">
          <div className="pd-panel-head">
            <div>
              <div className="section-kicker">Panduan Memulai</div>
              <h2 className="section-title">
                Langkah Awal ({completedSteps} dari {onboardingSteps.length} selesai)
              </h2>
            </div>
          </div>

          <div className="lu-onboarding-grid">
            {onboardingSteps.map((st) => (
              <div key={st.step} className={`lu-onboarding-item ${st.done ? 'done' : ''}`}>
                <span className="lu-step-num mono">{st.done ? '✓' : st.step}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 700, fontSize: '14px' }}>{st.title}</div>
                  <div style={{ fontSize: '12.5px', color: 'var(--ink-secondary)' }}>{st.desc}</div>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${st.done ? 'btn-ghost' : 'btn-primary'}`}
                  onClick={st.onClick}
                >
                  {st.cta}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5. LATIHAN SOAL BARU + TRYOUT TERSEDIA */}
      <div className="lu-two-col">
        <section className="ledger-panel pd-panel">
          <div className="pd-panel-head">
            <div>
              <div className="section-kicker">Pembahasan Instan · Tanpa Timer</div>
              <h2 className="section-title">Latihan Soal Baru</h2>
            </div>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => onGoPractice()}>
              Semua →
            </button>
          </div>

          <div className="lu-quick-practice-grid">
            {(
              [
                { id: 'TWK', label: 'TWK', count: unseenCounts.TWK },
                { id: 'TIU', label: 'TIU', count: unseenCounts.TIU },
                { id: 'TKP', label: 'TKP', count: unseenCounts.TKP },
                { id: 'CAMPUR', label: 'Campuran SKD', count: unseenCounts.CAMPUR },
                { id: 'TOEFL', label: 'TOEFL ITP', count: unseenCounts.TOEFL },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                className="lu-quick-practice-card"
                onClick={() => onGoPractice(item.id, 10)}
              >
                <strong>{item.label}</strong>
                <span className="mono">{item.count} soal baru</span>
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="lu-inline-link"
              onClick={() => onGoPractice('CAMPUR', 10)}
            >
              Soal tersimpan: {bookmarkedQuestionCount} soal ditandai →
            </button>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => onGoMaterials('ALL')}>
                Materi (48)
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={onGoMnemonics}>
                Rumus Cepat
              </button>
            </div>
          </div>
        </section>

        <section className="ledger-panel pd-panel">
          <div className="pd-panel-head">
            <div>
              <div className="section-kicker">Simulasi Penuh Sesi 1–3</div>
              <h2 className="section-title">Tryout Akbar Tersedia</h2>
            </div>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => onGoTryout('SKD')}>
              Semua →
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div className="lu-to-mini-group">
              <div>
                <strong>SKD CPNS 2026</strong>
                <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>110 soal · 100 mnt · Masuk Leaderboard</div>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                {([1, 2, 3] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="btn btn-ghost btn-sm mono"
                    onClick={() => launchSpotlightSkd(s)}
                  >
                    Sesi {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="lu-to-mini-group">
              <div>
                <strong>SKB CPNS (BPKP · Kemenkeu · CAATs)</strong>
                <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>100 soal · 90 mnt</div>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => onGoTryout('SKB')}
              >
                Pilih Sesi →
              </button>
            </div>

            <div className="lu-to-mini-group">
              <div>
                <strong>TOEFL ITP Prediction (ETS)</strong>
                <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>60 soal · 50 mnt · Audio Listening</div>
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                {([1, 2, 3] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    className="btn btn-ghost btn-sm mono"
                    onClick={() => launchToeflSet(s)}
                  >
                    Sesi {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
