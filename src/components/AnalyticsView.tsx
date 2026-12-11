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
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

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
      })).filter((e) => e.count > 0),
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
    <div className="pd-shell an-root">
      {/* Compact Header & Clear 3-Tab Switcher */}
      <header className="ledger-panel an-header">
        <div className="an-header-top">
          <div className="an-header-copy">
            <h1 className="page-title an-title">Analisis Belajar</h1>
            <p className="an-subtitle">
              Pantau skor terakhir, sub-materi yang perlu diperkuat, dan konsistensi latihan harian.
            </p>
          </div>

          <div className="segmented-group an-tabs" role="tablist" aria-label="Bagian analisis">
            {(
              [
                { id: 'ringkasan', label: 'Ringkasan' },
                { id: 'materi', label: 'Sub-materi' },
                { id: 'latihan', label: 'Kalender' },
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
          {/* Compact 4-Metric KPI Strip */}
          <section className="an-kpi-strip" aria-label="Ringkasan skor utama">
            <article className="an-kpi-cell">
              <span className="an-kpi-label">Rerata SKD</span>
              <div className="an-kpi-val fi-num">
                {recentSkd3Avg ?? progress.projectedSkdTotal ?? '–'}
                <span>/550</span>
              </div>
              <span className="an-kpi-sub fi-num">Target {profile.targetSkdTotal}</span>
            </article>

            <article className="an-kpi-cell">
              <span className="an-kpi-label">Proyeksi TOEFL</span>
              <div className="an-kpi-val fi-num">
                {progress.projectedToeflTotal ?? '–'}
                <span>/677</span>
              </div>
              <span className="an-kpi-sub fi-num">Target {profile.targetToefl}</span>
            </article>

            <article className="an-kpi-cell">
              <span className="an-kpi-label">Lolos PG SKD</span>
              <div className="an-kpi-val fi-num">
                {pgPassRatio ? `${pgPassRatio.passed}/${pgPassRatio.total}` : '–'}
              </div>
              <span className="an-kpi-sub">
                {pgPassRatio ? 'TO SKD penuh' : 'Belum ada TO penuh'}
              </span>
            </article>

            <article className="an-kpi-cell">
              <span className="an-kpi-label">Streak belajar</span>
              <div className="an-kpi-val fi-num">
                {streak.currentStreakDays}
                <span> hari</span>
              </div>
              <span className="an-kpi-sub">
                {streak.studiedToday ? 'Aktif hari ini' : 'Belum latihan hari ini'}
              </span>
            </article>
          </section>

          {/* Posisi Nilai + Fokus Minggu Ini */}
          <div className="an-two-col">
            <section className="ledger-panel an-panel" aria-labelledby="an-score-heading">
              <div className="an-panel-head">
                <div>
                  <h2 id="an-score-heading" className="an-h2">Posisi nilai vs passing grade</h2>
                  <p className="an-panel-sub">Garis tipis menandai batas lulus minimal tiap sub-tes.</p>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm an-btn ${editingTarget ? 'btn-lime' : 'btn-ghost'}`}
                  onClick={() => setEditingTarget((v) => !v)}
                >
                  {editingTarget ? 'Selesai' : 'Atur target'}
                </button>
              </div>

              {editingTarget && (
                <div className="an-target-grid">
                  <label className="an-target-field">
                    <span>Target TWK</span>
                    <input
                      type="number"
                      className="form-input fi-num"
                      min={65}
                      max={150}
                      value={profile.targetTwk}
                      onChange={(e) => updateTarget('targetTwk', Number(e.target.value) || 65)}
                    />
                  </label>
                  <label className="an-target-field">
                    <span>Target TIU</span>
                    <input
                      type="number"
                      className="form-input fi-num"
                      min={80}
                      max={175}
                      value={profile.targetTiu}
                      onChange={(e) => updateTarget('targetTiu', Number(e.target.value) || 80)}
                    />
                  </label>
                  <label className="an-target-field">
                    <span>Target TKP</span>
                    <input
                      type="number"
                      className="form-input fi-num"
                      min={166}
                      max={225}
                      value={profile.targetTkp}
                      onChange={(e) => updateTarget('targetTkp', Number(e.target.value) || 166)}
                    />
                  </label>
                  <label className="an-target-field">
                    <span>Target TOEFL</span>
                    <input
                      type="number"
                      className="form-input fi-num"
                      min={310}
                      max={677}
                      value={profile.targetToefl}
                      onChange={(e) => updateTarget('targetToefl', Number(e.target.value) || 500)}
                    />
                  </label>
                </div>
              )}

              <div className="an-progress-list">
                {progress.subtestGaps.map((g) => {
                  const pct =
                    g.currentProjected !== null
                      ? Math.min(100, Math.round((g.currentProjected / g.maxScore) * 100))
                      : 0;
                  const pgPct = Math.min(96, Math.round((g.passingGrade / g.maxScore) * 100));
                  const passedPg = g.currentProjected !== null && g.currentProjected >= g.passingGrade;
                  return (
                    <div key={g.category} className="an-progress-item">
                      <div className="an-progress-head">
                        <div className="an-progress-left">
                          <strong>{g.category}</strong>
                          <span className="an-progress-meta fi-num">
                            PG {g.passingGrade} · Target {g.target}
                          </span>
                        </div>
                        <div className="an-progress-right">
                          <span
                            className={`an-score-pill fi-num ${
                              g.currentProjected === null ? 'empty' : passedPg ? 'pass' : 'warn'
                            }`}
                          >
                            {g.currentProjected ?? '–'} / {g.maxScore}
                          </span>
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm an-inline-btn"
                            onClick={() => onGoPractice(g.category, 10)}
                          >
                            Latih
                          </button>
                        </div>
                      </div>
                      <div className="an-bar-track" aria-hidden="true">
                        <div
                          className={`an-bar-fill ${passedPg ? 'pass' : ''}`}
                          style={{ width: `${pct}%` }}
                        />
                        <span
                          className="an-bar-pg-tick"
                          style={{ left: `${pgPct}%` }}
                          title={`Passing grade ${g.passingGrade}`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="ledger-panel an-panel an-reco-panel" aria-labelledby="an-reco-heading">
              <div className="an-panel-head">
                <div>
                  <h2 id="an-reco-heading" className="an-h2">Fokus minggu ini</h2>
                  <p className="an-panel-sub">Saran otomatis berdasarkan hasil latihan terakhirmu.</p>
                </div>
                <span className="tag tag-blue">{recommendation.badge}</span>
              </div>

              <div className="an-reco-body">
                <h3 className="an-reco-title">{recommendation.title}</h3>
                <p className="an-reco-desc">{recommendation.detail}</p>
              </div>

              <div className="an-reco-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm an-btn"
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
                <button type="button" className="btn btn-ghost btn-sm an-btn" onClick={onGoLeaderboard}>
                  Lihat peringkat
                </button>
              </div>
            </section>
          </div>

          {/* Tren Skor & Riwayat */}
          <section className="ledger-panel an-panel" aria-labelledby="an-history-heading">
            <div className="an-panel-head">
              <div>
                <h2 id="an-history-heading" className="an-h2">
                  Tren skor &amp; riwayat ({filteredSessions.length})
                </h2>
                <p className="an-panel-sub">Perkembangan skor dan daftar sesi yang sudah diselesaikan.</p>
              </div>
              <div className="segmented-group an-filter-seg" role="tablist" aria-label="Filter riwayat">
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

            {filteredSessions.length === 0 ? (
              <div className="an-empty">
                <p className="an-empty-title">Belum ada riwayat sesi</p>
                <p className="an-empty-desc">
                  Selesaikan minimal 2 sesi tryout atau latihan agar grafik tren dan riwayat skor muncul di sini.
                </p>
                <div className="an-empty-actions">
                  <button type="button" className="btn btn-primary btn-sm an-btn" onClick={onGoTryout}>
                    Mulai tryout
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm an-btn"
                    onClick={() => onGoPractice('CAMPUR', 10)}
                  >
                    Latihan 10 soal
                  </button>
                </div>
              </div>
            ) : (
              <>
                {trendSeries.length >= 2 ? (
                  <div className="an-trend-bars">
                    {trendSeries.map((pt) => (
                      <div key={pt.id} className="an-trend-col">
                        <span className="an-trend-score fi-num">{pt.score}</span>
                        <div className="an-trend-track">
                          <div
                            className={`an-trend-fill ${pt.isToefl ? 'toefl' : ''}`}
                            style={{ height: `${Math.max(12, pt.pct)}%` }}
                          />
                        </div>
                        <span className="an-trend-date fi-num">{pt.dateShort}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="an-inline-hint">
                    Selesaikan 1 sesi lagi agar grafik tren perkembangan skor mulai tampil.
                  </p>
                )}

                <div id="riwayat" className="an-history-list">
                  {filteredSessions.slice(0, 20).map((s) => (
                    <div key={s.id} className="an-history-row">
                      <div className="an-history-info">
                        <div className="an-history-title-line">
                          <span className="an-history-title">{s.title}</span>
                          <span className={`tag ${s.mode === 'cat' ? 'tag-blue' : 'tag-lime'}`}>
                            {s.mode === 'cat' ? 'CAT' : 'Belajar'}
                          </span>
                          {s.officialType && <span className="tag tag-pass">Resmi</span>}
                        </div>
                        <div className="an-history-meta fi-num">
                          {new Date(s.completedAt).toLocaleDateString('id-ID', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}{' '}
                          · {formatDuration(s.durationSec)}
                        </div>
                      </div>
                      <div className="an-history-right">
                        <strong className="an-history-score fi-num">
                          {s.toeflScore ? `${s.toeflScore.totalScaled} ETS` : `${s.totalScore}/${s.maxScore}`}
                        </strong>
                        {confirmDeleteId === s.id ? (
                          <div className="an-delete-confirm-group" role="group" aria-label={`Konfirmasi hapus sesi ${s.title}`}>
                            <button
                              type="button"
                              className="btn btn-danger btn-sm an-inline-btn"
                              onClick={() => {
                                onDeleteSession(s.id);
                                setConfirmDeleteId(null);
                              }}
                            >
                              Yakin Hapus
                            </button>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm an-inline-btn"
                              onClick={() => setConfirmDeleteId(null)}
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            className="btn btn-ghost btn-sm an-inline-btn"
                            onClick={() => setConfirmDeleteId(s.id)}
                          >
                            Hapus
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </section>
        </>
      )}

      {/* ==================== TAB 2: SUB-MATERI ==================== */}
      {subTab === 'materi' && (
        <>
          {/* Perlu Diperkuat (< 70%) */}
          <section className="ledger-panel an-panel" aria-labelledby="an-weak-heading">
            <div className="an-panel-head">
              <div>
                <h2 id="an-weak-heading" className="an-h2">Sub-materi perlu diperkuat (&lt; 70%)</h2>
                <p className="an-panel-sub">Prioritaskan topik dengan akurasi terendah lebih dulu.</p>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm an-btn"
                onClick={() => onGoPractice('CAMPUR', 10)}
              >
                Latihan campur
              </button>
            </div>

            {subtopicPerf.weak.length === 0 ? (
              <div className="an-empty">
                <p className="an-empty-title">
                  {subtopicPerf.all.length === 0
                    ? 'Belum ada data sub-materi'
                    : 'Tidak ada sub-materi di bawah 70%'}
                </p>
                <p className="an-empty-desc">
                  Kerjakan tryout atau latihan 10 soal untuk memetakan akurasi per topik.
                </p>
                <div className="an-empty-actions">
                  {(['TWK', 'TIU', 'TKP', 'TOEFL'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className="btn btn-ghost btn-sm an-btn"
                      onClick={() => onGoPractice(cat, 10)}
                    >
                      Latih {cat}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="an-subtopic-grid">
                {subtopicPerf.weak.slice(0, 8).map((item) => (
                  <article key={item.bucket.id} className="an-subtopic-card">
                    <div className="an-subtopic-top">
                      <span className="tag tag-blue">{item.bucket.group}</span>
                      <span className="an-subtopic-pct warn fi-num">{item.accuracyPct}%</span>
                    </div>
                    <h3 className="an-subtopic-title">{item.bucket.label}</h3>
                    <div className="an-subtopic-meta fi-num">
                      {item.answered} soal · rerata {item.avgTimeSec} dtk/soal
                    </div>
                    <div className="an-bar-track" aria-hidden="true">
                      <div className="an-bar-fill warn" style={{ width: `${item.accuracyPct}%` }} />
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm an-btn an-full-btn"
                      onClick={() => onGoPractice(item.bucket.group, 10)}
                    >
                      Latih {item.bucket.group} (10 soal)
                    </button>
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Sub-Materi Sudah Kuat (>= 70%) */}
          {subtopicPerf.strong.length > 0 && (
            <section className="ledger-panel an-panel" aria-labelledby="an-strong-heading">
              <div className="an-panel-head">
                <div>
                  <h2 id="an-strong-heading" className="an-h2">
                    Sub-materi sudah kuat ({subtopicPerf.strong.length})
                  </h2>
                  <p className="an-panel-sub">Topik dengan akurasi 70% ke atas.</p>
                </div>
              </div>
              <div className="an-strong-grid">
                {subtopicPerf.strong.map((item) => (
                  <div key={item.bucket.id} className="an-strong-item">
                    <div className="an-strong-left">
                      <span className="tag tag-pass">{item.bucket.group}</span>
                      <span className="an-strong-label">{item.bucket.label}</span>
                    </div>
                    <strong className="an-strong-pct fi-num">{item.accuracyPct}%</strong>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Pola TKP + Kecepatan & Ketepatan */}
          <div className="an-two-col">
            <section className="ledger-panel an-panel" aria-labelledby="an-tkp-heading">
              <div className="an-panel-head">
                <div>
                  <h2 id="an-tkp-heading" className="an-h2">Pola pilihan TKP</h2>
                  <p className="an-panel-sub">Sebaran bobot jawaban 1 sampai 5.</p>
                </div>
                {tkpPattern.totalTkpAnswered > 0 && (
                  <span className="tag tag-blue fi-num">
                    Rerata {tkpPattern.avgPointsPerQuestion} / 5
                  </span>
                )}
              </div>

              <p className="an-inline-hint">{tkpPattern.insight}</p>

              <div className="an-tkp-list">
                {([5, 4, 3, 2, 1] as const).map((w) => (
                  <div key={w} className="an-tkp-row">
                    <span className="an-tkp-label fi-num">Poin {w}</span>
                    <div className="an-bar-track" style={{ flex: 1 }}>
                      <div
                        className={`an-bar-fill ${w === 5 ? 'pass' : w === 4 ? '' : 'warn'}`}
                        style={{ width: `${tkpPattern.pcts[w]}%` }}
                      />
                    </div>
                    <span className="an-tkp-val fi-num">
                      {tkpPattern.counts[w]} ({tkpPattern.pcts[w]}%)
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="ledger-panel an-panel" aria-labelledby="an-speed-heading">
              <div className="an-panel-head">
                <div>
                  <h2 id="an-speed-heading" className="an-h2">Kecepatan &amp; ketepatan</h2>
                  <p className="an-panel-sub">Patokan CAT BKN sekitar 54 detik per soal.</p>
                </div>
              </div>

              {speedMetrics.length === 0 ? (
                <div className="an-empty">
                  <p className="an-empty-title">Belum cukup data waktu</p>
                  <p className="an-empty-desc">
                    Ringkasan kecepatan per soal muncul setelah kamu menyelesaikan tryout atau latihan.
                  </p>
                </div>
              ) : (
                <div className="an-speed-list">
                  {speedMetrics.map((m) => (
                    <div key={m.category} className="an-speed-row">
                      <div>
                        <strong className="an-speed-title">{m.label}</strong>
                        <div className="an-speed-meta fi-num">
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

              {totalErrors > 0 && (
                <div className="an-error-summary">
                  <div className="an-error-head fi-num">Catatan kesalahan ({totalErrors})</div>
                  <div className="an-error-tags">
                    {errorTotals.map((e) => (
                      <span key={e.tag} className="tag fi-num">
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

      {/* ==================== TAB 3: KALENDER ==================== */}
      {subTab === 'latihan' && (
        <section className="ledger-panel an-panel" aria-labelledby="an-cal-heading">
          <div className="an-panel-head">
            <div>
              <h2 id="an-cal-heading" className="an-h2">Kalender belajar 30 hari</h2>
              <p className="an-panel-sub">Rekam jejak latihan harian untuk menjaga ritme menuju ujian.</p>
            </div>
            <button
              type="button"
              className="btn btn-primary btn-sm an-btn"
              onClick={() => onGoPractice('CAMPUR', 10)}
            >
              Latihan hari ini
            </button>
          </div>

          <div className="an-cal-stats">
            <div className="an-cal-stat">
              <span>Hari aktif</span>
              <strong className="fi-num">{streak.activeDaysLast30} / 30 hari</strong>
            </div>
            <div className="an-cal-stat">
              <span>Streak terpanjang</span>
              <strong className="fi-num">{streak.longestStreakDays} hari</strong>
            </div>
            <div className="an-cal-stat">
              <span>Total durasi</span>
              <strong className="fi-num">{streak.totalMinutesLast30} menit</strong>
            </div>
          </div>

          <div className="an-heatmap-grid">
            {streak.last30Days.map((cell) => (
              <div
                key={cell.isoDate}
                className={`lu-heat-cell lvl-${cell.intensity} ${cell.isToday ? 'is-today' : ''}`}
                title={`${cell.isoDate}: ${cell.sessionsCount} sesi, ${cell.questionsAnswered} soal, ${cell.minutesStudied} menit`}
              >
                <span className="lu-heat-day">{cell.dayShort}</span>
                <strong className="fi-num">{cell.dayNum}</strong>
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
      )}
    </div>
  );
}
