import { useEffect, useMemo, useState } from 'react';
import { CPNS_2026_FORMATIONS } from '../data/cpnsFormations';
import { getDaysUntil } from '../data/sscasnTimeline';
import type { CloudUser } from '../services/cloudAuth';
import type { ExamSessionResult } from '../types/question';
import {
  analyzeFormationTightness,
  computeParticipantProgress,
  loadParticipantProfile,
  resolveActiveFormation,
  saveParticipantProfile,
  type ParticipantProfile,
} from '../utils/formationAdvisor';
import { ALL_ERROR_TAGS, formatDuration } from '../utils/scoring';

interface ParticipantDashboardViewProps {
  user: CloudUser | null;
  sessions: ExamSessionResult[];
  onDeleteSession: (sessionId: string) => void;
  onStartSubtestPractice: (category: 'TWK' | 'TIU' | 'TKP' | 'SKD' | 'TOEFL') => void;
  onGoTimeline: () => void;
  onGoBlogPlaybook: () => void;
  onOpenLogin: () => void;
}

export function ParticipantDashboardView({
  user,
  sessions,
  onDeleteSession,
  onStartSubtestPractice,
  onGoTimeline,
  onGoBlogPlaybook,
  onOpenLogin,
}: ParticipantDashboardViewProps) {
  const [profile, setProfile] = useState<ParticipantProfile>(() => loadParticipantProfile());
  const [editingTarget, setEditingTarget] = useState(false);
  const [historyTab, setHistoryTab] = useState<'history' | 'errors'>('history');
  const [historyFilter, setHistoryFilter] = useState<'ALL' | 'CPNS' | 'TOEFL'>('ALL');
  const [targetNotice, setTargetNotice] = useState<string | null>(null);

  useEffect(() => {
    saveParticipantProfile(profile);
  }, [profile]);

  const activeFormation = useMemo(() => resolveActiveFormation(profile), [profile]);
  const tightnessReport = useMemo(
    () => analyzeFormationTightness(activeFormation, CPNS_2026_FORMATIONS),
    [activeFormation]
  );
  const progress = useMemo(
    () => computeParticipantProgress(profile, sessions),
    [profile, sessions]
  );

  const daysToSkd = useMemo(() => getDaysUntil('2027-02-02', new Date()), []);
  const daysToRegClose = useMemo(() => getDaysUntil('2026-12-21', new Date()), []);

  const filteredSessions = useMemo(() => {
    if (historyFilter === 'TOEFL') return sessions.filter((s) => Boolean(s.toeflScore));
    if (historyFilter === 'CPNS') return sessions.filter((s) => !s.toeflScore);
    return sessions;
  }, [sessions, historyFilter]);

  const errorTotals = useMemo(
    () =>
      ALL_ERROR_TAGS.map((tag) => ({
        tag,
        count: sessions.reduce((acc, s) => acc + (s.errorCounts[tag] ?? 0), 0),
      })),
    [sessions]
  );
  const totalTaggedErrors = errorTotals.reduce((sum, item) => sum + item.count, 0);

  const applyTargetPreset = (twk: number, tiu: number, tkp: number, label: string) => {
    setProfile((prev) => ({
      ...prev,
      targetTwk: twk,
      targetTiu: tiu,
      targetTkp: tkp,
      targetSkdTotal: twk + tiu + tkp,
      targetToefl:
        activeFormation.toeflMinScore && activeFormation.toeflMinScore > prev.targetToefl
          ? activeFormation.toeflMinScore
          : prev.targetToefl,
    }));
    setTargetNotice(`Target diperbarui ke ${label} (Total SKD ${twk + tiu + tkp}).`);
    window.setTimeout(() => setTargetNotice(null), 3000);
  };

  const updateSubtestTarget = (key: 'targetTwk' | 'targetTiu' | 'targetTkp', val: number) => {
    setProfile((prev) => {
      const next = { ...prev, [key]: val };
      next.targetSkdTotal = next.targetTwk + next.targetTiu + next.targetTkp;
      return next;
    });
  };

  const skdPctOfTarget =
    progress.projectedSkdTotal !== null && profile.targetSkdTotal > 0
      ? Math.min(100, Math.round((progress.projectedSkdTotal / profile.targetSkdTotal) * 100))
      : 0;
  const toeflPctOfTarget =
    progress.projectedToeflTotal !== null && profile.targetToefl > 0
      ? Math.min(100, Math.round((progress.projectedToeflTotal / profile.targetToefl) * 100))
      : 0;
  const weeklyPct = Math.min(
    100,
    Math.round((progress.sessionsLast7Days / Math.max(1, profile.weeklySessionGoal)) * 100)
  );

  const trendSeries =
    historyFilter === 'TOEFL'
      ? progress.toeflTrend
      : progress.cpnsTrend.length > 0
        ? progress.cpnsTrend
        : progress.toeflTrend;

  const showApplySafeTarget = profile.targetSkdTotal < tightnessReport.recommendedSkdTotal;

  return (
    <div className="pd-shell">
      {/* Header */}
      <header className="pd-header">
        <div className="pd-header-copy">
          <div className="section-kicker">
            {user ? `Profil Peserta · ${user.name}` : 'Dashboard Analitik Peserta'}
          </div>
          <h1 className="page-title">Target, Formasi &amp; Progres Latihan</h1>
          <p className="pd-header-sub">
            Pantau selisih skor terhadap target pribadimu, ukur tingkat keketatan formasi pilihan, dan kelola riwayat latihan dari satu tempat.
          </p>
        </div>

        <div className="pd-header-actions">
          <div className="pd-countdown-pill mono">
            <span>Tutup Daftar H-{Math.max(0, daysToRegClose)}</span>
            <span>·</span>
            <strong>SKD H-{Math.max(0, daysToSkd)}</strong>
          </div>
          <button
            type="button"
            className={`btn btn-sm ${editingTarget ? 'btn-lime' : 'btn-primary'}`}
            onClick={() => setEditingTarget((v) => !v)}
          >
            <span>{editingTarget ? 'Selesai Atur Target' : 'Atur Target'}</span>
          </button>
        </div>
      </header>

      {targetNotice && (
        <div className="alert-success auth-notice-bar" role="status" style={{ marginBottom: 0 }}>
          <span>{targetNotice}</span>
        </div>
      )}

      {/* ==================== 1. TARGET PESERTA & GAP ANALYSIS ==================== */}
      <section className="ledger-panel pd-panel" aria-labelledby="pd-target-heading">
        <div className="pd-panel-head">
          <div>
            <div className="section-kicker">1 · Target Pribadi</div>
            <h2 id="pd-target-heading" className="section-title">
              Proyeksi Skor vs Target Peserta
            </h2>
          </div>
          {!user && (
            <button type="button" className="btn btn-ghost btn-sm" onClick={onOpenLogin}>
              Sinkronkan Akun Google
            </button>
          )}
        </div>

        {editingTarget && (
          <div className="pd-target-editor">
            <div className="pd-preset-row">
              <span className="pd-editor-label">Preset cepat:</span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => applyTargetPreset(65, 80, 166, 'Passing Grade Umum')}
              >
                PG Umum (311)
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => applyTargetPreset(110, 140, 195, 'Target Aman Mentor')}
              >
                Aman Mentor (445)
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => applyTargetPreset(115, 145, 200, 'Formasi Ketat')}
              >
                Formasi Ketat (460)
              </button>
            </div>

            <div className="pd-editor-grid">
              <div className="field-group" style={{ marginBottom: 0 }}>
                <label htmlFor="target-twk" className="field-label">
                  Target TWK (Maks 150)
                </label>
                <input
                  id="target-twk"
                  type="number"
                  min={65}
                  max={150}
                  step={5}
                  className="input"
                  value={profile.targetTwk}
                  onChange={(e) =>
                    updateSubtestTarget('targetTwk', Math.min(150, Math.max(65, Number(e.target.value) || 65)))
                  }
                />
              </div>
              <div className="field-group" style={{ marginBottom: 0 }}>
                <label htmlFor="target-tiu" className="field-label">
                  Target TIU (Maks 175)
                </label>
                <input
                  id="target-tiu"
                  type="number"
                  min={80}
                  max={175}
                  step={5}
                  className="input"
                  value={profile.targetTiu}
                  onChange={(e) =>
                    updateSubtestTarget('targetTiu', Math.min(175, Math.max(80, Number(e.target.value) || 80)))
                  }
                />
              </div>
              <div className="field-group" style={{ marginBottom: 0 }}>
                <label htmlFor="target-tkp" className="field-label">
                  Target TKP (Maks 225)
                </label>
                <input
                  id="target-tkp"
                  type="number"
                  min={166}
                  max={225}
                  step={5}
                  className="input"
                  value={profile.targetTkp}
                  onChange={(e) =>
                    updateSubtestTarget('targetTkp', Math.min(225, Math.max(166, Number(e.target.value) || 166)))
                  }
                />
              </div>
              <div className="field-group" style={{ marginBottom: 0 }}>
                <label htmlFor="target-toefl" className="field-label">
                  Target TOEFL ITP (310–677)
                </label>
                <input
                  id="target-toefl"
                  type="number"
                  min={310}
                  max={677}
                  step={10}
                  className="input"
                  value={profile.targetToefl}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      targetToefl: Math.min(677, Math.max(310, Number(e.target.value) || 450)),
                    }))
                  }
                />
              </div>
              <div className="field-group" style={{ marginBottom: 0 }}>
                <label htmlFor="target-weekly" className="field-label">
                  Target Sesi / Minggu
                </label>
                <input
                  id="target-weekly"
                  type="number"
                  min={1}
                  max={21}
                  className="input"
                  value={profile.weeklySessionGoal}
                  onChange={(e) =>
                    setProfile((prev) => ({
                      ...prev,
                      weeklySessionGoal: Math.min(21, Math.max(1, Number(e.target.value) || 3)),
                    }))
                  }
                />
              </div>
            </div>
          </div>
        )}

        {/* 4 Summary KPI Cards */}
        <div className="pd-kpi-grid">
          <div className="pd-kpi-card">
            <div className="pd-kpi-top">
              <span className="pd-kpi-label">Proyeksi SKD</span>
              <span
                className={`tag tag-nowrap ${
                  progress.projectedSkdTotal !== null &&
                  progress.projectedSkdTotal >= profile.targetSkdTotal
                    ? 'tag-pass'
                    : 'tag-blue'
                }`}
              >
                Target {profile.targetSkdTotal}
              </span>
            </div>
            <div className="pd-kpi-val mono">
              {progress.projectedSkdTotal !== null ? progress.projectedSkdTotal : '--'}
              <span className="pd-kpi-denom"> / 550</span>
            </div>
            <div className="meter-bar" aria-hidden="true">
              <div
                className={`meter-fill ${skdPctOfTarget >= 100 ? 'passed' : ''}`}
                style={{ width: `${skdPctOfTarget}%` }}
              />
            </div>
            <div className="pd-kpi-sub">
              {progress.projectedSkdTotal === null
                ? 'Mulai 1 latihan SKD untuk melihat proyeksi'
                : progress.projectedSkdTotal >= profile.targetSkdTotal
                  ? 'Target SKD sudah tercapai'
                  : `Kurang ${profile.targetSkdTotal - progress.projectedSkdTotal} poin dari target`}
            </div>
          </div>

          <div className="pd-kpi-card">
            <div className="pd-kpi-top">
              <span className="pd-kpi-label">Proyeksi TOEFL ITP</span>
              <span
                className={`tag tag-nowrap ${
                  progress.projectedToeflTotal !== null &&
                  progress.projectedToeflTotal >= profile.targetToefl
                    ? 'tag-pass'
                    : 'tag-blue'
                }`}
              >
                Target {profile.targetToefl}
              </span>
            </div>
            <div className="pd-kpi-val mono">
              {progress.projectedToeflTotal !== null ? progress.projectedToeflTotal : '--'}
              <span className="pd-kpi-denom"> / 677</span>
            </div>
            <div className="meter-bar" aria-hidden="true">
              <div
                className={`meter-fill ${toeflPctOfTarget >= 100 ? 'passed' : ''}`}
                style={{ width: `${toeflPctOfTarget}%` }}
              />
            </div>
            <div className="pd-kpi-sub">
              {progress.projectedToeflTotal === null
                ? 'Belum ada simulasi TOEFL tersimpan'
                : progress.projectedToeflTotal >= profile.targetToefl
                  ? 'Target TOEFL sudah tercapai'
                  : `Kurang ${profile.targetToefl - progress.projectedToeflTotal} poin ETS`}
            </div>
          </div>

          <div className="pd-kpi-card">
            <div className="pd-kpi-top">
              <span className="pd-kpi-label">Target Mingguan</span>
              <span className={`tag tag-nowrap ${weeklyPct >= 100 ? 'tag-pass' : 'tag-lime'}`}>
                {weeklyPct}%
              </span>
            </div>
            <div className="pd-kpi-val mono">
              {progress.sessionsLast7Days}
              <span className="pd-kpi-denom"> / {profile.weeklySessionGoal} sesi</span>
            </div>
            <div className="meter-bar" aria-hidden="true">
              <div
                className={`meter-fill ${weeklyPct >= 100 ? 'passed' : ''}`}
                style={{ width: `${weeklyPct}%` }}
              />
            </div>
            <div className="pd-kpi-sub">Aktivitas 7 hari terakhir</div>
          </div>

          <div className="pd-kpi-card">
            <div className="pd-kpi-top">
              <span className="pd-kpi-label">Total Latihan</span>
              <span className="tag tag-nowrap">Akumulasi</span>
            </div>
            <div className="pd-kpi-val mono">
              {progress.totalSessions}
              <span className="pd-kpi-denom"> sesi</span>
            </div>
            <div className="pd-kpi-sub" style={{ marginTop: 'auto' }}>
              {progress.totalQuestionsAnswered} soal dijawab
              {progress.bestSkdScore !== null ? ` · Terbaik ${progress.bestSkdScore}` : ''}
            </div>
          </div>
        </div>

        {/* Subtest Gap Breakdown */}
        <div className="pd-subtest-grid">
          {progress.subtestGaps.map((item) => {
            const reached = item.currentProjected !== null && item.currentProjected >= item.target;
            return (
              <div key={item.category} className="pd-subtest-card">
                <div className="pd-subtest-head">
                  <strong>{item.category}</strong>
                  <span className="mono pd-subtest-meta">
                    {item.currentProjected !== null ? item.currentProjected : '--'} / Target {item.target}
                  </span>
                </div>
                <div className="meter-bar" aria-hidden="true">
                  <div
                    className={`meter-fill ${reached ? 'passed' : ''}`}
                    style={{ width: `${item.pctOfTarget}%` }}
                  />
                </div>
                <div className="pd-subtest-foot">
                  <span>
                    {item.currentProjected === null
                      ? `PG ${item.passingGrade}`
                      : reached
                        ? 'Target terpenuhi'
                        : `Selisih -${item.gap} poin`}
                  </span>
                  <button
                    type="button"
                    className="pd-mini-link"
                    onClick={() => onStartSubtestPractice(item.category)}
                  >
                    Latih {item.category} →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==================== 2. FORMASI PILIHAN & ANALISIS KEKETATAN + SARAN ==================== */}
      <section className="ledger-panel pd-panel" aria-labelledby="pd-formation-heading">
        <div className="pd-panel-head">
          <div>
            <div className="section-kicker">2 · Strategi Formasi CPNS 2026</div>
            <h2 id="pd-formation-heading" className="section-title">
              Formasi Pilihan &amp; Analisis Keketatan
            </h2>
          </div>

          <div className="segmented-group" role="tablist" aria-label="Mode pilih formasi">
            <button
              type="button"
              role="tab"
              aria-selected={profile.formationMode === 'preset'}
              className={`segmented-btn ${profile.formationMode === 'preset' ? 'active' : ''}`}
              onClick={() => setProfile((prev) => ({ ...prev, formationMode: 'preset' }))}
            >
              Katalog 2026
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={profile.formationMode === 'custom'}
              className={`segmented-btn ${profile.formationMode === 'custom' ? 'active' : ''}`}
              onClick={() => setProfile((prev) => ({ ...prev, formationMode: 'custom' }))}
            >
              Input Sendiri
            </button>
          </div>
        </div>

        {profile.formationMode === 'preset' ? (
          <div className="pd-formation-picker">
            <label htmlFor="pd-formation-select" className="field-label">
              Pilih instansi &amp; jabatan tujuanmu
            </label>
            <select
              id="pd-formation-select"
              className="select pd-formation-select"
              value={profile.selectedFormationId}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, selectedFormationId: e.target.value }))
              }
            >
              {CPNS_2026_FORMATIONS.map((f) => {
                const rep = analyzeFormationTightness(f);
                return (
                  <option key={f.id} value={f.id}>
                    {f.agencyShort} — {f.roleTitle} (Kuota {f.quota} · {rep.label})
                  </option>
                );
              })}
            </select>
          </div>
        ) : (
          <div className="pd-custom-form">
            <div className="field-group" style={{ marginBottom: 0 }}>
              <label htmlFor="cf-agency" className="field-label">
                Nama Instansi
              </label>
              <input
                id="cf-agency"
                type="text"
                className="input"
                value={profile.customFormation.agency}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    customFormation: { ...prev.customFormation, agency: e.target.value },
                  }))
                }
              />
            </div>
            <div className="field-group" style={{ marginBottom: 0 }}>
              <label htmlFor="cf-role" className="field-label">
                Jabatan / Formasi
              </label>
              <input
                id="cf-role"
                type="text"
                className="input"
                value={profile.customFormation.roleTitle}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    customFormation: { ...prev.customFormation, roleTitle: e.target.value },
                  }))
                }
              />
            </div>
            <div className="field-group" style={{ marginBottom: 0 }}>
              <label htmlFor="cf-quota" className="field-label">
                Jumlah Kuota
              </label>
              <input
                id="cf-quota"
                type="number"
                min={1}
                max={10000}
                className="input"
                value={profile.customFormation.quota}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    customFormation: {
                      ...prev.customFormation,
                      quota: Math.max(1, Number(e.target.value) || 1),
                    },
                  }))
                }
              />
            </div>
            <div className="field-group" style={{ marginBottom: 0 }}>
              <label htmlFor="cf-applicants" className="field-label">
                Estimasi Pelamar
              </label>
              <input
                id="cf-applicants"
                type="number"
                min={1}
                max={500000}
                className="input"
                value={profile.customFormation.estimatedApplicants}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    customFormation: {
                      ...prev.customFormation,
                      estimatedApplicants: Math.max(1, Number(e.target.value) || 1),
                    },
                  }))
                }
              />
            </div>
            <div className="field-group" style={{ marginBottom: 0 }}>
              <label htmlFor="cf-majors" className="field-label">
                Jumlah Prodi Pesaing
              </label>
              <input
                id="cf-majors"
                type="number"
                min={1}
                max={500}
                className="input"
                value={profile.customFormation.competingMajorsCount}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    customFormation: {
                      ...prev.customFormation,
                      competingMajorsCount: Math.max(1, Number(e.target.value) || 1),
                    },
                  }))
                }
              />
            </div>
            <div className="field-group" style={{ marginBottom: 0 }}>
              <label htmlFor="cf-toefl" className="field-label">
                Syarat TOEFL (0 jika tidak ada)
              </label>
              <input
                id="cf-toefl"
                type="number"
                min={0}
                max={677}
                step={25}
                className="input"
                value={profile.customFormation.toeflMinScore}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    customFormation: {
                      ...prev.customFormation,
                      toeflMinScore: Math.max(0, Number(e.target.value) || 0),
                    },
                  }))
                }
              />
            </div>
            <label className="shuffle-toggle pd-custom-check">
              <input
                type="checkbox"
                checked={profile.customFormation.hasExtraSkb}
                onChange={(e) =>
                  setProfile((prev) => ({
                    ...prev,
                    customFormation: { ...prev.customFormation, hasExtraSkb: e.target.checked },
                  }))
                }
              />
              <span>Memiliki tes SKB Tambahan (wawancara / psikotes / praktik / fisik)</span>
            </label>
          </div>
        )}

        {/* Active Formation Tightness Summary Card */}
        <div className={`pd-formation-card tightness-${tightnessReport.level.toLowerCase()}`}>
          <div className="pd-formation-top">
            <div style={{ minWidth: 0 }}>
              <div className="pd-formation-agency">{activeFormation.agency}</div>
              <h3 className="pd-formation-role">{activeFormation.roleTitle}</h3>
            </div>
            <span className={`tag tag-nowrap pd-tightness-badge ${tightnessReport.badgeClass}`}>
              {tightnessReport.label}
            </span>
          </div>

          <p className="pd-formation-summary">{tightnessReport.summary}</p>

          <div className="pd-formation-stats">
            <div className="pd-fstat">
              <span>Rasio Persaingan</span>
              <strong className="mono">1 : {tightnessReport.ratioPerSeat}</strong>
            </div>
            <div className="pd-fstat">
              <span>Lolos SKB (3×)</span>
              <strong className="mono">{tightnessReport.skbCutoffSeats} orang</strong>
            </div>
            <div className="pd-fstat">
              <span>Prodi Pesaing</span>
              <strong className="mono">~{activeFormation.competingMajorsCount} prodi</strong>
            </div>
            <div className="pd-fstat">
              <span>Skor SKD Aman</span>
              <strong className="mono">≥ {tightnessReport.recommendedSkdTotal}</strong>
            </div>
          </div>

          <div className="pd-formation-meta-tags">
            {activeFormation.locationNote && (
              <span className="tag">Lokasi: {activeFormation.locationNote}</span>
            )}
            {activeFormation.salaryRange && (
              <span className="tag">Gaji: {activeFormation.salaryRange}</span>
            )}
            {activeFormation.skbFormat && (
              <span className="tag">SKB: {activeFormation.skbFormat}</span>
            )}
            {activeFormation.toeflMinScore && (
              <span className="tag tag-blue">TOEFL ≥ {activeFormation.toeflMinScore}</span>
            )}
          </div>

          {activeFormation.mentorNote && (
            <p className="pd-mentor-note">
              <strong>Catatan Formasi:</strong> {activeFormation.mentorNote}
            </p>
          )}
        </div>

        {/* Mentor Strategic Advice Box (Expanded & Highlighted when Tight!) */}
        <div className={`pd-advice-box ${tightnessReport.isTight ? 'is-tight' : 'is-open'}`}>
          <div className="pd-advice-head">
            <div>
              <div className="section-kicker" style={{ marginBottom: '2px' }}>
                {tightnessReport.isTight
                  ? 'Peringatan Keketatan & Rencana Aksi'
                  : 'Strategi Mengunci Kelulusan'}
              </div>
              <h3 className="pd-advice-title">
                {tightnessReport.isTight
                  ? `Saran Mentor untuk Formasi ${tightnessReport.label}`
                  : 'Langkah Taktis Menjaga Peluang Lolos 1x Tes'}
              </h3>
            </div>
            {showApplySafeTarget && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() =>
                  applyTargetPreset(
                    tightnessReport.recommendedTwk,
                    tightnessReport.recommendedTiu,
                    tightnessReport.recommendedTkp,
                    `Skor Aman ${tightnessReport.label}`
                  )
                }
              >
                Terapkan Target ≥ {tightnessReport.recommendedSkdTotal}
              </button>
            )}
          </div>

          <ul className="pd-advice-list">
            {tightnessReport.adviceList.map((adv, idx) => (
              <li key={idx} className={`pd-advice-item ${adv.priority === 'high' ? 'is-high' : ''}`}>
                <div className="pd-advice-item-head">
                  <strong>{adv.title}</strong>
                  {adv.priority === 'high' && (
                    <span className="tag tag-err tag-nowrap">Prioritas</span>
                  )}
                </div>
                <p>{adv.detail}</p>
              </li>
            ))}
          </ul>

          <div className="pd-advice-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() =>
                onStartSubtestPractice(progress.weakestSubtest?.category ?? 'SKD')
              }
            >
              {progress.weakestSubtest
                ? `Latih Subtes Terlemah (${progress.weakestSubtest.category})`
                : 'Mulai Simulasi SKD'}
            </button>
            {activeFormation.toeflMinScore && (
              <button
                type="button"
                className="btn btn-lime btn-sm"
                onClick={() => onStartSubtestPractice('TOEFL')}
              >
                Latih TOEFL ≥ {activeFormation.toeflMinScore}
              </button>
            )}
            <button type="button" className="btn btn-ghost btn-sm" onClick={onGoBlogPlaybook}>
              Baca Playbook 1x Lolos
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onGoTimeline}>
              Cek Jadwal 15 Tahap
            </button>
          </div>

          {/* Looser Alternatives shown automatically when selected formation is Tight/Very Tight */}
          {tightnessReport.alternatives.length > 0 && (
            <div className="pd-alt-section">
              <div className="pd-alt-head">
                Alternatif Formasi Lebih Realistis / Longgar (Prodi Pesaing Sempit &amp; Kuota Lebar)
              </div>
              <div className="pd-alt-grid">
                {tightnessReport.alternatives.map((alt) => {
                  const altReport = analyzeFormationTightness(alt);
                  return (
                    <div key={alt.id} className="pd-alt-card">
                      <div className="pd-alt-top">
                        <strong>{alt.agencyShort}</strong>
                        <span className={`tag tag-nowrap ${altReport.badgeClass}`}>
                          {altReport.label}
                        </span>
                      </div>
                      <div className="pd-alt-role">{alt.roleTitle}</div>
                      <div className="mono pd-alt-meta">
                        Kuota {alt.quota} · Rasio 1:{altReport.ratioPerSeat} · ~{alt.competingMajorsCount} prodi
                      </div>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm pd-alt-btn"
                        onClick={() =>
                          setProfile((prev) => ({
                            ...prev,
                            formationMode: 'preset',
                            selectedFormationId: alt.id,
                          }))
                        }
                      >
                        Bandingkan Formasi Ini
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ==================== 3. TREN SKOR, RIWAYAT LATIHAN & ERROR LOG ==================== */}
      <section className="ledger-panel pd-panel" aria-labelledby="pd-history-heading">
        <div className="pd-panel-head">
          <div>
            <div className="section-kicker">3 · Evaluasi &amp; Riwayat</div>
            <h2 id="pd-history-heading" className="section-title">
              Riwayat Latihan &amp; Tren Skor ({sessions.length})
            </h2>
          </div>

          <div className="segmented-group" role="tablist" aria-label="Tab riwayat peserta">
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
              Error Log ({totalTaggedErrors})
            </button>
          </div>
        </div>

        {/* Lightweight SVG Trend Visualization */}
        {historyTab === 'history' && trendSeries.length >= 2 && (
          <div className="pd-trend-box">
            <div className="pd-trend-head">
              <span>Tren Capaian {trendSeries.length} Sesi Terakhir (%)</span>
              <span className="mono pd-trend-legend">
                Garis putus: Target {Math.round((profile.targetSkdTotal / 550) * 100)}%
              </span>
            </div>
            <div className="pd-trend-bars" role="img" aria-label="Grafik tren persentase skor sesi latihan">
              <div
                className="pd-trend-target-line"
                style={{ bottom: `${Math.min(95, Math.round((profile.targetSkdTotal / 550) * 100))}%` }}
                aria-hidden="true"
              />
              {trendSeries.map((pt) => (
                <div key={pt.id} className="pd-trend-col">
                  <span className="mono pd-trend-val">{pt.pct}%</span>
                  <div className="pd-trend-track">
                    <div
                      className={`pd-trend-fill ${pt.pct >= 75 ? 'is-pass' : ''}`}
                      style={{ height: `${Math.max(8, pt.pct)}%` }}
                    />
                  </div>
                  <span className="mono pd-trend-date">{pt.dateShort}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {historyTab === 'history' ? (
          <>
            <div className="pd-filter-pills" role="group" aria-label="Filter jalur riwayat">
              {(
                [
                  { id: 'ALL', label: `Semua (${sessions.length})` },
                  { id: 'CPNS', label: `CPNS (${sessions.filter((s) => !s.toeflScore).length})` },
                  { id: 'TOEFL', label: `TOEFL (${sessions.filter((s) => Boolean(s.toeflScore)).length})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`blog-cat-pill ${historyFilter === f.id ? 'active' : ''}`}
                  onClick={() => setHistoryFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {filteredSessions.length === 0 ? (
              <div className="state-box">
                <p style={{ fontWeight: 600, marginBottom: '4px' }}>Belum ada riwayat pada filter ini</p>
                <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginBottom: '12px' }}>
                  Selesaikan satu sesi latihan untuk melihat progres skor terhadap target pribadimu.
                </p>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onStartSubtestPractice(historyFilter === 'TOEFL' ? 'TOEFL' : 'SKD')}
                >
                  Mulai Latihan Sekarang
                </button>
              </div>
            ) : (
              <>
                <div className="pd-history-desktop">
                  <table className="ledger-table">
                    <thead>
                      <tr>
                        <th>Paket Latihan</th>
                        <th>Skor</th>
                        <th>Capaian</th>
                        <th>Durasi</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {filteredSessions.slice(0, 15).map((s) => {
                        const pct = s.maxScore > 0 ? Math.round((s.totalScore / s.maxScore) * 100) : 0;
                        return (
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
                            <td className="mono nowrap-cell">
                              {s.toeflScore ? `ETS ${s.toeflScore.totalScaled}` : `${s.totalScore}/${s.maxScore}`}
                            </td>
                            <td className="nowrap-cell">
                              <span className={`tag tag-nowrap ${pct >= 70 ? 'tag-pass' : 'tag-err'}`}>
                                {pct}%
                              </span>
                            </td>
                            <td className="mono nowrap-cell">{formatDuration(s.durationSec)}</td>
                            <td style={{ textAlign: 'right' }}>
                              <button
                                type="button"
                                className="btn btn-danger btn-icon-only"
                                aria-label={`Hapus riwayat ${s.title}`}
                                title="Hapus riwayat"
                                onClick={() => onDeleteSession(s.id)}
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
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Zero-Overflow Mobile History Cards */}
                <div className="pd-history-mobile">
                  {filteredSessions.slice(0, 15).map((s) => {
                    const pct = s.maxScore > 0 ? Math.round((s.totalScore / s.maxScore) * 100) : 0;
                    return (
                      <div key={`m-${s.id}`} className="pd-history-mcard">
                        <div className="pd-history-mtop">
                          <div style={{ minWidth: 0 }}>
                            <strong className="pd-history-mtitle">{s.title}</strong>
                            <div className="mono pd-history-mdate">
                              {new Date(s.completedAt).toLocaleDateString('id-ID', {
                                day: '2-digit',
                                month: 'short',
                                year: 'numeric',
                              })}{' '}
                              · {formatDuration(s.durationSec)}
                            </div>
                          </div>
                          <button
                            type="button"
                            className="btn btn-danger btn-icon-only"
                            aria-label={`Hapus riwayat ${s.title}`}
                            onClick={() => onDeleteSession(s.id)}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                              <path d="M10 11v6M14 11v6" />
                              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                            </svg>
                          </button>
                        </div>
                        <div className="pd-history-mfoot">
                          <span className="mono pd-history-mscore">
                            Skor:{' '}
                            <strong>
                              {s.toeflScore ? `ETS ${s.toeflScore.totalScaled}` : `${s.totalScore}/${s.maxScore}`}
                            </strong>
                          </span>
                          <span className={`tag tag-nowrap ${pct >= 70 ? 'tag-pass' : 'tag-err'}`}>
                            Capaian {pct}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </>
        ) : totalTaggedErrors === 0 ? (
          <div className="state-box">
            <p style={{ fontWeight: 600, marginBottom: '4px' }}>Belum ada catatan Error Log</p>
            <p style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>
              Saat membuka pembahasan soal yang salah di Mode Belajar Aktif, pilih kategori penyebab salah agar pola kelemahan terkumpul di sini.
            </p>
          </div>
        ) : (
          <div className="pd-error-list">
            {errorTotals.map((item) => {
              const pct = totalTaggedErrors > 0 ? Math.round((item.count / totalTaggedErrors) * 100) : 0;
              return (
                <div key={item.tag} className="pd-error-row">
                  <div className="pd-error-top">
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
    </div>
  );
}
