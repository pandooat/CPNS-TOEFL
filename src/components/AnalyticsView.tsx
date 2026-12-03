import { useMemo, useState } from 'react';
import type {
  ExamSessionResult,
  PracticeCategoryFilter,
  UniversalQuestion,
} from '../types/question';
import {
  computeSpeedAccuracyMetrics,
  computeStudyStreakAndHeatmap,
  computeSubtopicPerformance,
  computeTkpChoicePattern,
  generateWeeklyRecommendation,
} from '../utils/analyticsEngine';
import {
  computeParticipantProgress,
  loadParticipantProfile,
  saveParticipantProfile,
  type ParticipantProfile,
} from '../utils/formationAdvisor';
import { ALL_ERROR_TAGS, formatDuration } from '../utils/scoring';

export type AnalyticsSubTab = 'ringkasan' | 'materi' | 'latihan';

interface AnalyticsViewProps {
  initialTab?: AnalyticsSubTab;
  questions: UniversalQuestion[];
  sessions: ExamSessionResult[];
  onDeleteSession: (sessionId: string) => void;
  onGoTryout: () => void;
  onGoPractice: (category?: PracticeCategoryFilter, count?: number) => void;
  onGoLeaderboard: () => void;
}

export function AnalyticsView({
  initialTab = 'ringkasan',
  questions,
  sessions,
  onDeleteSession,
  onGoTryout,
  onGoPractice,
  onGoLeaderboard,
}: AnalyticsViewProps) {
  const [subTab, setSubTab] = useState<AnalyticsSubTab>(initialTab);
  const [historyFilter, setHistoryFilter] = useState<'ALL' | 'CPNS' | 'TOEFL'>('ALL');
  const [profile, setProfile] = useState<ParticipantProfile>(() => loadParticipantProfile());
  const [editingTarget, setEditingTarget] = useState(false);

  const progress = useMemo(() => computeParticipantProgress(profile, sessions), [profile, sessions]);
  const streak = useMemo(() => computeStudyStreakAndHeatmap(sessions), [sessions]);
  const subtopicPerf = useMemo(
    () => computeSubtopicPerformance(sessions, questions),
    [sessions, questions]
  );
  const tkpPattern = useMemo(
    () => computeTkpChoicePattern(sessions, questions),
    [sessions, questions]
  );
  const speedMetrics = useMemo(
    () => computeSpeedAccuracyMetrics(sessions, questions),
    [sessions, questions]
  );
  const recommendation = useMemo(
    () => generateWeeklyRecommendation(progress, subtopicPerf.weak, sessions),
    [progress, subtopicPerf.weak, sessions]
  );

  const recentSkd3Avg = useMemo(() => {
    const skd = sessions.filter((s) => s.officialType === 'skd_real').slice(0, 3);
    if (skd.length === 0) return null;
    return Math.round(skd.reduce((sum, s) => sum + s.totalScore, 0) / skd.length);
  }, [sessions]);

  const pgPassRatio = useMemo(() => {
    const skd = sessions.filter((s) => s.officialType === 'skd_real');
    if (skd.length === 0) return null;
    const passed = skd.filter((s) => {
      const list = s.breakdown ?? [];
      const twk = list.find((b) => b.category === 'TWK')?.score ?? 0;
      const tiu = list.find((b) => b.category === 'TIU')?.score ?? 0;
      const tkp = list.find((b) => b.category === 'TKP')?.score ?? 0;
      return twk >= 65 && tiu >= 80 && tkp >= 166;
    }).length;
    return { passed, total: skd.length };
  }, [sessions]);

  const errorTotals = useMemo(
    () =>
      ALL_ERROR_TAGS.map((tag) => ({
        tag,
        count: sessions.reduce((acc, s) => acc + (s.errorCounts?.[tag] ?? 0), 0),
      })),
    [sessions]
  );
  const totalErrors = errorTotals.reduce((s, e) => s + e.count, 0);

  const filteredSessions = useMemo(() => {
    if (historyFilter === 'TOEFL') return sessions.filter((s) => Boolean(s.toeflScore));
    if (historyFilter === 'CPNS') return sessions.filter((s) => !s.toeflScore);
    return sessions;
  }, [sessions, historyFilter]);

  const trendSeries =
    historyFilter === 'TOEFL'
      ? progress.toeflTrend
      : progress.cpnsTrend.length > 0
        ? progress.cpnsTrend
        : progress.toeflTrend;

  const updateTarget = (key: 'targetTwk' | 'targetTiu' | 'targetTkp' | 'targetToefl', val: number) => {
    setProfile((prev) => {
      const next = { ...prev, [key]: val };
      next.targetSkdTotal = next.targetTwk + next.targetTiu + next.targetTkp;
      saveParticipantProfile(next);
      return next;
    });
  };

  return (
    <div className="pd-shell">
      <header className="ledger-panel">
        <div className="pd-panel-head" style={{ alignItems: 'flex-end', marginBottom: 0 }}>
          <div>
            <div className="section-kicker">Diagnostik Performa CPNS &amp; TOEFL</div>
            <h1 className="page-title" style={{ marginBottom: '6px' }}>
              Analisis Skor &amp; Sub-Materi
            </h1>
            <p style={{ fontSize: '14px', color: 'var(--ink-secondary)' }}>
              Pantau kelemahan per sub-tes, pola pilihan TKP, kecepatan pengerjaan, tren skor, dan kalender belajar 30 hari.
            </p>
          </div>

          <div className="segmented-group" role="tablist" aria-label="Sub-tab Analisis">
            {(
              [
                { id: 'ringkasan', label: 'Ringkasan' },
                { id: 'materi', label: 'Materi & Strategi' },
                { id: 'latihan', label: 'Latihan & Kalender' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={subTab === t.id}
                className={`segmented-btn ${subTab === t.id ? 'active' : ''}`}
                onClick={() => setSubTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* ==================== TAB 1: RINGKASAN ==================== */}
      {subTab === 'ringkasan' && (
        <>
          {/* Hero KPI Strip */}
          <section className="lu-kpi-grid">
            <article className="ledger-panel lu-kpi-card">
              <div className="lu-kpi-label">Rata-rata 3 TO SKD Terakhir</div>
              <div className="lu-kpi-value mono">
                {recentSkd3Avg ?? progress.projectedSkdTotal ?? '–'}
                <span> / 550</span>
              </div>
              <div className="lu-kpi-sub">
                Target pribadi: {profile.targetSkdTotal}
              </div>
            </article>

            <article className="ledger-panel lu-kpi-card">
              <div className="lu-kpi-label">Proyeksi TOEFL ITP</div>
              <div className="lu-kpi-value mono">
                {progress.projectedToeflTotal ?? '–'}
                <span> / 677</span>
              </div>
              <div className="lu-kpi-sub">
                Target ETS: {profile.targetToefl}
              </div>
            </article>

            <article className="ledger-panel lu-kpi-card">
              <div className="lu-kpi-label">Ambang Batas SKD</div>
              <div className="lu-kpi-value mono">
                {pgPassRatio ? `${pgPassRatio.passed}/${pgPassRatio.total}` : '–'}
              </div>
              <div className="lu-kpi-sub">
                {pgPassRatio ? 'Lolos PG TWK·TIU·TKP' : 'Belum ada TO SKD penuh'}
              </div>
            </article>

            <article className="ledger-panel lu-kpi-card">
              <div className="lu-kpi-label">Beruntun (Streak)</div>
              <div className="lu-kpi-value mono">
                {streak.currentStreakDays} <span>hari</span>
              </div>
              <div className="lu-kpi-sub">
                {streak.studiedToday ? 'Sudah belajar hari ini' : 'Mulai latihan hari ini'}
              </div>
            </article>
          </section>

          {/* Posisi Nilai + Rekomendasi */}
          <div className="lu-two-col">
            <section className="ledger-panel pd-panel">
              <div className="pd-panel-head">
                <div>
                  <div className="section-kicker">Ambang Batas vs Target</div>
                  <h2 className="section-title">Posisi Nilaimu</h2>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${editingTarget ? 'btn-lime' : 'btn-ghost'}`}
                  onClick={() => setEditingTarget((v) => !v)}
                >
                  {editingTarget ? 'Selesai' : 'Ubah Target'}
                </button>
              </div>

              {editingTarget && (
                <div className="lu-inline-target-grid">
                  <label>
                    <span>Target TWK</span>
                    <input
                      type="number"
                      className="form-input"
                      min={65}
                      max={150}
                      value={profile.targetTwk}
                      onChange={(e) => updateTarget('targetTwk', Number(e.target.value) || 65)}
                    />
                  </label>
                  <label>
                    <span>Target TIU</span>
                    <input
                      type="number"
                      className="form-input"
                      min={80}
                      max={175}
                      value={profile.targetTiu}
                      onChange={(e) => updateTarget('targetTiu', Number(e.target.value) || 80)}
                    />
                  </label>
                  <label>
                    <span>Target TKP</span>
                    <input
                      type="number"
                      className="form-input"
                      min={166}
                      max={225}
                      value={profile.targetTkp}
                      onChange={(e) => updateTarget('targetTkp', Number(e.target.value) || 166)}
                    />
                  </label>
                  <label>
                    <span>Target TOEFL</span>
                    <input
                      type="number"
                      className="form-input"
                      min={310}
                      max={677}
                      value={profile.targetToefl}
                      onChange={(e) => updateTarget('targetToefl', Number(e.target.value) || 500)}
                    />
                  </label>
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {progress.subtestGaps.map((g) => {
                  const pct = g.currentProjected !== null ? Math.min(100, Math.round((g.currentProjected / g.maxScore) * 100)) : 0;
                  const passedPg = g.currentProjected !== null && g.currentProjected >= g.passingGrade;
                  return (
                    <div key={g.category} className="lu-progress-row">
                      <div className="lu-progress-row-head">
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <strong>{g.category}</strong>
                          <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                            PG {g.passingGrade} · Target {g.target}
                          </span>
                        </div>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <span className={`tag mono ${passedPg ? 'tag-pass' : 'tag-warn'}`}>
                            {g.currentProjected ?? '–'} / {g.maxScore}
                          </span>
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm"
                            onClick={() => onGoPractice(g.category, 10)}
                          >
                            Latih
                          </button>
                        </div>
                      </div>
                      <div className="lu-bar-track">
                        <div className="lu-bar-fill" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="ledger-panel pd-panel">
              <div className="pd-panel-head">
                <div>
                  <div className="section-kicker">Rekomendasi Minggu Ini</div>
                  <h2 className="section-title">Langkah Paling Berdampak</h2>
                </div>
                <span className="tag tag-lime">{recommendation.badge}</span>
              </div>

              <div className="lu-reco-card">
                <h3 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '6px' }}>
                  {recommendation.title}
                </h3>
                <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', marginBottom: '14px' }}>
                  {recommendation.detail}
                </p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      if (recommendation.targetView === 'practice') {
                        onGoPractice(recommendation.practiceCategory ?? 'CAMPUR', 10);
                      } else {
                        onGoTryout();
                      }
                    }}
                  >
                    {recommendation.ctaLabel}
                  </button>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={onGoLeaderboard}>
                    Lihat Peringkat Nasional
                  </button>
                </div>
              </div>
            </section>
          </div>

          {/* Tren Skor */}
          <section className="ledger-panel pd-panel">
            <div className="pd-panel-head">
              <div>
                <div className="section-kicker">Perkembangan Dari Waktu ke Waktu</div>
                <h2 className="section-title">Tren Skor &amp; Riwayat ({filteredSessions.length})</h2>
              </div>
              <div className="segmented-group" role="tablist" aria-label="Filter riwayat">
                {(['ALL', 'CPNS', 'TOEFL'] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={historyFilter === f}
                    className={`segmented-btn ${historyFilter === f ? 'active' : ''}`}
                    onClick={() => setHistoryFilter(f)}
                  >
                    {f === 'ALL' ? 'Semua' : f}
                  </button>
                ))}
              </div>
            </div>

            {trendSeries.length >= 2 ? (
              <div className="lu-trend-bars">
                {trendSeries.map((pt) => (
                  <div key={pt.id} className="lu-trend-col">
                    <span className="mono lu-trend-score">{pt.score}</span>
                    <div className="lu-trend-track">
                      <div
                        className={`lu-trend-fill ${pt.isToefl ? 'toefl' : ''}`}
                        style={{ height: `${Math.max(12, pt.pct)}%` }}
                      />
                    </div>
                    <span className="mono lu-trend-date">{pt.dateShort}</span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="state-box" style={{ marginBottom: '14px' }}>
                <p style={{ fontWeight: 600 }}>Tren grafik muncul setelah minimal 2 sesi selesai</p>
                <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginTop: '4px' }}>
                  Kerjakan Tryout Akbar atau latihan untuk melihat grafik kenaikan skor kamu.
                </p>
              </div>
            )}

            {/* Riwayat List (#riwayat) */}
            <div id="riwayat" className="lu-history-compact-list">
              {filteredSessions.length === 0 ? (
                <div className="state-box">
                  <p style={{ fontWeight: 600, marginBottom: '8px' }}>Belum ada riwayat try out atau latihan</p>
                  <button type="button" className="btn btn-primary btn-sm" onClick={onGoTryout}>
                    Mulai Tryout Akbar Pertama
                  </button>
                </div>
              ) : (
                filteredSessions.slice(0, 20).map((s) => (
                  <div key={s.id} className="lu-history-compact-row">
                    <div>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '4px' }}>
                        <span className={`tag ${s.mode === 'cat' ? 'tag-blue' : 'tag-lime'}`}>
                          {s.mode === 'cat' ? 'Mode CAT' : 'Belajar'}
                        </span>
                        {s.officialType && <span className="tag tag-pass">Tryout Akbar</span>}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '14px' }}>{s.title}</div>
                      <div className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                        {new Date(s.completedAt).toLocaleDateString('id-ID', {
                          day: '2-digit',
                          month: 'short',
                          year: 'numeric',
                        })}{' '}
                        · {formatDuration(s.durationSec)}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      <strong className="mono" style={{ fontSize: '16px', color: 'var(--brand-blue-ink)' }}>
                        {s.toeflScore ? `${s.toeflScore.totalScaled} ETS` : `${s.totalScore}/${s.maxScore}`}
                      </strong>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => onDeleteSession(s.id)}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        </>
      )}

      {/* ==================== TAB 2: MATERI & STRATEGI ==================== */}
      {subTab === 'materi' && (
        <>
          {/* Perlu Diperkuat */}
          <section className="ledger-panel pd-panel">
            <div className="pd-panel-head">
              <div>
                <div className="section-kicker">Prioritas Belajar</div>
                <h2 className="section-title">Sub-Materi Perlu Diperkuat (&lt; 70%)</h2>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => onGoPractice('CAMPUR', 10)}>
                Pilih Sendiri →
              </button>
            </div>

            {subtopicPerf.weak.length === 0 ? (
              <div className="state-box">
                <p style={{ fontWeight: 600, marginBottom: '4px' }}>
                  {subtopicPerf.all.length === 0
                    ? 'Belum ada data sub-materi'
                    : 'Mantap! Belum ada sub-materi di bawah 70%'}
                </p>
                <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginBottom: '12px' }}>
                  Kerjakan Try Out atau latihan cepat 10 soal untuk memetakan akurasi setiap sub-tes.
                </p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', justifyContent: 'center' }}>
                  {(['TWK', 'TIU', 'TKP', 'TOEFL'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => onGoPractice(cat, 10)}
                    >
                      Latih {cat} (10 Soal)
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="lu-subtopic-perf-grid">
                {subtopicPerf.weak.slice(0, 8).map((item) => (
                  <div key={item.bucket.id} className="lu-subtopic-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                      <span className="tag tag-blue">{item.bucket.group}</span>
                      <span className="tag tag-err mono">{item.accuracyPct}%</span>
                    </div>
                    <strong style={{ fontSize: '14.5px', marginTop: '6px', display: 'block' }}>
                      {item.bucket.label}
                    </strong>
                    <div className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)', margin: '4px 0 8px' }}>
                      {item.answered} soal · rata-rata {item.avgTimeSec} dtk/soal
                    </div>
                    <div className="lu-bar-track" style={{ marginBottom: '10px' }}>
                      <div className="lu-bar-fill warn" style={{ width: `${item.accuracyPct}%` }} />
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ width: '100%' }}
                      onClick={() => onGoPractice(item.bucket.group, 10)}
                    >
                      Latih {item.bucket.group} 10 Soal
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Pola TKP + Kecepatan & Ketepatan */}
          <div className="lu-two-col">
            <section className="ledger-panel pd-panel">
              <div className="pd-panel-head">
                <div>
                  <div className="section-kicker">Distribusi Bobot 1–5</div>
                  <h2 className="section-title">Pola Pilihan TKP</h2>
                </div>
                {tkpPattern.totalTkpAnswered > 0 && (
                  <span className="tag tag-blue mono">
                    Rata-rata {tkpPattern.avgPointsPerQuestion} / 5
                  </span>
                )}
              </div>

              <p style={{ fontSize: '13.5px', color: 'var(--ink-secondary)', marginBottom: '14px' }}>
                {tkpPattern.insight}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {([5, 4, 3, 2, 1] as const).map((w) => (
                  <div key={w} className="lu-tkp-bar-row">
                    <span className="mono" style={{ width: '56px', fontSize: '12.5px', fontWeight: 700 }}>
                      Poin {w}
                    </span>
                    <div className="lu-bar-track" style={{ flex: 1 }}>
                      <div
                        className={`lu-bar-fill ${w === 5 ? 'pass' : w === 4 ? '' : 'warn'}`}
                        style={{ width: `${tkpPattern.pcts[w]}%` }}
                      />
                    </div>
                    <span className="mono" style={{ width: '72px', textAlign: 'right', fontSize: '12px' }}>
                      {tkpPattern.counts[w]} ({tkpPattern.pcts[w]}%)
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="ledger-panel pd-panel">
              <div className="pd-panel-head">
                <div>
                  <div className="section-kicker">Patokan CAT BKN: 54 dtk/soal</div>
                  <h2 className="section-title">Kecepatan &amp; Ketepatan</h2>
                </div>
              </div>

              {speedMetrics.length === 0 ? (
                <div className="state-box">
                  <p style={{ fontWeight: 600 }}>Belum cukup data waktu pengerjaan</p>
                  <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginTop: '4px' }}>
                    Diagnostik kecepatan per soal muncul setelah kamu menyelesaikan try out atau latihan.
                  </p>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {speedMetrics.map((m) => (
                    <div key={m.category} className="lu-speed-row">
                      <div>
                        <strong style={{ fontSize: '14px' }}>{m.label}</strong>
                        <div className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                          {m.avgSecPerQuestion} dtk/soal (target ≤ {m.benchmarkSec} dtk) · Akurasi {m.accuracyPct}%
                        </div>
                      </div>
                      <span
                        className={`tag ${
                          m.quadrant === 'CEPAT_TEPAT'
                            ? 'tag-pass'
                            : m.quadrant === 'LAMBAT_TEPAT'
                              ? 'tag-blue'
                              : m.quadrant === 'TERBURU_BURU'
                                ? 'tag-warn'
                                : 'tag-err'
                        }`}
                      >
                        {m.quadrantLabel}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Error Tag Summary */}
              {totalErrors > 0 && (
                <div style={{ marginTop: '16px', paddingTop: '14px', borderTop: '1px solid var(--border-hairline)' }}>
                  <div style={{ fontSize: '12.5px', fontWeight: 700, marginBottom: '8px' }}>
                    Pola Kesalahan Ditandai ({totalErrors} catatan)
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    {errorTotals.map((e) => (
                      <span key={e.tag} className="tag mono">
                        {e.tag}: {e.count}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </section>
          </div>
        </>
      )}

      {/* ==================== TAB 3: LATIHAN & KALENDER ==================== */}
      {subTab === 'latihan' && (
        <>
          <section className="ledger-panel pd-panel">
            <div className="pd-panel-head">
              <div>
                <div className="section-kicker">Akurasi ≥ 70%</div>
                <h2 className="section-title">Sub-Materi Sudah Kuat ({subtopicPerf.strong.length})</h2>
              </div>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => onGoPractice('CAMPUR', 10)}>
                Latihan 10 Soal Baru
              </button>
            </div>

            {subtopicPerf.strong.length === 0 ? (
              <div className="state-box">
                <p style={{ fontWeight: 600 }}>Belum ada sub-materi di atas 70%</p>
                <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginTop: '4px' }}>
                  Sub-tes yang kamu kuasai dengan akurasi ≥ 70% akan tercatat di sini.
                </p>
              </div>
            ) : (
              <div className="lu-strong-chip-grid">
                {subtopicPerf.strong.map((item) => (
                  <div key={item.bucket.id} className="lu-strong-chip">
                    <div>
                      <span className="tag tag-pass" style={{ marginBottom: '4px' }}>
                        {item.bucket.group}
                      </span>
                      <div style={{ fontWeight: 700, fontSize: '13.5px' }}>{item.bucket.label}</div>
                    </div>
                    <strong className="mono" style={{ color: 'var(--status-pass)', fontSize: '16px' }}>
                      {item.accuracyPct}%
                    </strong>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Kalender Belajar 30 Hari */}
          <section className="ledger-panel pd-panel">
            <div className="pd-panel-head">
              <div>
                <div className="section-kicker">Konsistensi 30 Hari Terakhir</div>
                <h2 className="section-title">Kalender Belajar</h2>
              </div>
              <div className="mono" style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', fontSize: '12.5px' }}>
                <span>
                  <strong>{streak.activeDaysLast30}/30</strong> hari aktif
                </span>
                <span>
                  <strong>{streak.longestStreakDays}</strong> hari beruntun terpanjang
                </span>
                <span>
                  <strong>{streak.totalMinutesLast30}</strong> mnt belajar
                </span>
              </div>
            </div>

            <div className="lu-heatmap-grid">
              {streak.last30Days.map((cell) => (
                <div
                  key={cell.isoDate}
                  className={`lu-heat-cell lvl-${cell.intensity} ${cell.isToday ? 'is-today' : ''}`}
                  title={`${cell.isoDate}: ${cell.sessionsCount} sesi, ${cell.questionsAnswered} soal, ${cell.minutesStudied} menit`}
                >
                  <span className="lu-heat-day">{cell.dayShort}</span>
                  <strong className="mono">{cell.dayNum}</strong>
                </div>
              ))}
            </div>

            <div className="lu-heatmap-legend">
              <span>Sedikit</span>
              <span className="lu-heat-dot lvl-0" />
              <span className="lu-heat-dot lvl-1" />
              <span className="lu-heat-dot lvl-2" />
              <span className="lu-heat-dot lvl-3" />
              <span>Banyak</span>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
