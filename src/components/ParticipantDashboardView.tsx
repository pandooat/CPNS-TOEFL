import { useEffect, useMemo, useState } from 'react';
import { CPNS_2026_FORMATIONS } from '../data/cpnsFormations';
import { calculateAgeFromIso } from '../data/indonesiaProvinces';
import { getDaysUntil } from '../data/sscasnTimeline';
import { TIU_2026_SOURCE_NAME } from '../data/tiu2026Expansion';
import type { CloudUser } from '../services/cloudAuth';
import type {
  ExamLaunchConfig,
  ExamSessionResult,
  UniversalQuestion,
} from '../types/question';
import { computeLiveDraftTiming, countDraftAnswered, type ActiveExamDraft } from '../utils/examDraft';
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
  questions: UniversalQuestion[];
  sessions: ExamSessionResult[];
  activeDraft?: ActiveExamDraft | null;
  onResumeExam?: () => void;
  onDiscardActiveExam?: () => void;
  onDeleteSession: (sessionId: string) => void;
  onStartExam: (config: ExamLaunchConfig) => void;
  onStartSubtestPractice: (category: 'TWK' | 'TIU' | 'TKP' | 'SKD' | 'TOEFL') => void;
  onGoMaterials: (group?: 'ALL' | 'SKD' | 'SKB' | 'TOEFL') => void;
  onGoMnemonics: () => void;
  onGoProfile: () => void;
  onGoTimeline: () => void;
  onGoBlogPlaybook: () => void;
  onOpenLogin: () => void;
}

export function ParticipantDashboardView({
  user,
  questions,
  sessions,
  activeDraft = null,
  onResumeExam,
  onDiscardActiveExam,
  onDeleteSession,
  onStartExam,
  onStartSubtestPractice,
  onGoMaterials,
  onGoMnemonics,
  onGoProfile,
  onGoTimeline,
  onGoBlogPlaybook,
  onOpenLogin,
}: ParticipantDashboardViewProps) {
  const [vipTrack, setVipTrack] = useState<'ALL' | 'CPNS' | 'TOEFL'>('ALL');
  const [vipSet, setVipSet] = useState<1 | 2 | 3>(1);
  const [shuffleOptions, setShuffleOptions] = useState(true);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [profile, setProfile] = useState<ParticipantProfile>(() => loadParticipantProfile());
  const [editingTarget, setEditingTarget] = useState(false);
  const [historyTab, setHistoryTab] = useState<'history' | 'errors'>('history');
  const [historyFilter, setHistoryFilter] = useState<'ALL' | 'CPNS' | 'TOEFL'>('ALL');
  const [targetNotice, setTargetNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!activeDraft || activeDraft.isPaused) return;
    setNowMs(Date.now());
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [activeDraft]);

  const activeDraftAnswered = countDraftAnswered(activeDraft);
  const activeDraftTiming = activeDraft ? computeLiveDraftTiming(activeDraft, nowMs) : null;

  const userAge = useMemo(
    () => (user?.birthDate ? calculateAgeFromIso(user.birthDate) : null),
    [user?.birthDate]
  );

  const vipSkdQuestions = useMemo(() => {
    const inSet = questions.filter((q) => (q.examSet ?? 1) === vipSet);
    return [
      ...inSet.filter((q) => q.category === 'TWK').slice(0, 30),
      ...inSet.filter((q) => q.category === 'TIU').slice(0, 35),
      ...inSet.filter((q) => q.category === 'TKP').slice(0, 45),
    ];
  }, [questions, vipSet]);

  const vipSkbQuestions = useMemo(() => {
    const inSet = questions.filter((q) => (q.examSet ?? 1) === vipSet);
    return [
      ...inSet.filter((q) => q.category === 'SKB_BPKP').slice(0, 45),
      ...inSet.filter((q) => q.category === 'SKB_KEMENKEU').slice(0, 40),
      ...inSet.filter((q) => q.category === 'CAATS').slice(0, 15),
    ];
  }, [questions, vipSet]);

  const vipToeflQuestions = useMemo(() => {
    const inSet = questions.filter((q) => (q.examSet ?? 1) === vipSet);
    return [
      ...inSet.filter((q) => q.category === 'TOEFL_LISTENING'),
      ...inSet.filter((q) => q.category === 'TOEFL_STRUCTURE'),
      ...inSet.filter((q) => q.category === 'TOEFL_READING'),
    ];
  }, [questions, vipSet]);

  const vipToeflListening = useMemo(
    () => vipToeflQuestions.filter((q) => q.category === 'TOEFL_LISTENING'),
    [vipToeflQuestions]
  );
  const vipToeflStructure = useMemo(
    () => vipToeflQuestions.filter((q) => q.category === 'TOEFL_STRUCTURE'),
    [vipToeflQuestions]
  );
  const vipToeflReading = useMemo(
    () => vipToeflQuestions.filter((q) => q.category === 'TOEFL_READING'),
    [vipToeflQuestions]
  );

  const vipTiu2026Questions = useMemo(
    () =>
      questions.filter(
        (q) => q.sourceName === TIU_2026_SOURCE_NAME || q.id.startsWith('tiu2026-')
      ),
    [questions]
  );
  const vipTiu2026Verbal = useMemo(
    () => vipTiu2026Questions.filter((q) => !q.svgFigure),
    [vipTiu2026Questions]
  );
  const vipTiu2026Figural = useMemo(
    () => vipTiu2026Questions.filter((q) => Boolean(q.svgFigure)),
    [vipTiu2026Questions]
  );
  const vipClozeQuestions = useMemo(
    () => questions.filter((q) => q.type === 'cloze'),
    [questions]
  );
  const vipCpnsMiniQuiz = useMemo(() => {
    const twk = vipSkdQuestions.filter((q) => q.category === 'TWK').slice(0, 5);
    const tiu = vipSkdQuestions.filter((q) => q.category === 'TIU').slice(0, 5);
    const tkp = vipSkdQuestions.filter((q) => q.category === 'TKP').slice(0, 5);
    return [...twk, ...tiu, ...tkp].slice(0, 15);
  }, [vipSkdQuestions]);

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

  const showCpnsCards = vipTrack === 'ALL' || vipTrack === 'CPNS';
  const showToeflCards = vipTrack === 'ALL' || vipTrack === 'TOEFL';

  return (
    <div className="pd-shell">
      {/* Resume Exam Banner for VIP */}
      {activeDraft && activeDraftTiming && onResumeExam && onDiscardActiveExam && (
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

      {/* Header: Dashboard Peserta CPNS VIP */}
      <header className="pd-header">
        <div className="pd-header-copy">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
            <span className="tag tag-lime">PESERTA CPNS VIP</span>
            {user?.domicileCity && user?.domicileProvince && (
              <span className="tag tag-blue">
                {user.domicileCity}, {user.domicileProvince}
              </span>
            )}
            {userAge !== null && (
              <span className="tag tag-pass">{userAge} Tahun</span>
            )}
          </div>
          <h1 className="page-title">
            Dashboard Peserta CPNS VIP{user ? ` · ${user.name.split(' ')[0]}` : ''}
          </h1>
          <p className="pd-header-sub">
            Pusat latihan tunggal untuk seluruh paket CPNS (SKD, SKB, TIU 2026), TOEFL ITP (Sesi 1–3),
            Materi Lengkap, Rumus Cepat, serta analisis target &amp; keketatan formasi.
          </p>
        </div>

        <div className="pd-header-actions">
          <div className="pd-countdown-pill mono">
            <span>Tutup Daftar H-{Math.max(0, daysToRegClose)}</span>
            <span>·</span>
            <strong>SKD H-{Math.max(0, daysToSkd)}</strong>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onGoProfile}>
            Edit Biodata
          </button>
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

      {/* ==================== 0. PUSAT AKSES LATIHAN PESERTA CPNS VIP ==================== */}
      <section className="ledger-panel pd-panel" aria-labelledby="vip-hub-heading">
        <div className="pd-panel-head" style={{ alignItems: 'flex-end' }}>
          <div>
            <div className="section-kicker">Akses Penuh VIP · Semua Sesi Terbuka</div>
            <h2 id="vip-hub-heading" className="section-title">
              Pusat Latihan CPNS &amp; TOEFL ITP Lengkap
            </h2>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <div className="segmented-group" role="tablist" aria-label="Filter jalur latihan">
              {(
                [
                  { id: 'ALL', label: 'Semua' },
                  { id: 'CPNS', label: 'CPNS 2026' },
                  { id: 'TOEFL', label: 'TOEFL ITP' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={vipTrack === tab.id}
                  className={`segmented-btn ${vipTrack === tab.id ? 'active' : ''}`}
                  onClick={() => setVipTrack(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="session-selector" role="group" aria-label="Pilih sesi latihan VIP">
              {([1, 2, 3] as const).map((s) => (
                <button
                  key={`vip-s-${s}`}
                  type="button"
                  className={`session-selector-btn ${vipSet === s ? 'active' : ''}`}
                  aria-pressed={vipSet === s}
                  onClick={() => setVipSet(s)}
                >
                  Sesi {s}
                </button>
              ))}
            </div>

            <label className="shuffle-toggle" style={{ fontSize: '12.5px' }}>
              <input
                type="checkbox"
                checked={shuffleOptions}
                onChange={(e) => setShuffleOptions(e.target.checked)}
              />
              <span>Acak A–E</span>
            </label>
          </div>
        </div>

        <div className={`vip-practice-grid ${vipTrack !== 'ALL' ? 'vip-practice-grid-filtered' : ''}`}>
          {showCpnsCards && (
            <>
              <article className="vip-practice-card">
                <div className="edtech-package-card-head">
                  <span className="tag tag-blue">CAT BKN · Sesi {vipSet}</span>
                  <span className="edtech-card-meta">{vipSkdQuestions.length} soal · 100 mnt</span>
                </div>
                <h3 className="edtech-card-title">Tryout Akbar SKD CPNS</h3>
                <p className="edtech-card-desc">
                  Simulasi penuh TWK (30), TIU (35), TKP (45) sesuai passing grade resmi KemenPAN-RB.
                </p>
                <div style={{ display: 'flex', gap: '6px', marginTop: 'auto' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1 }}
                    disabled={vipSkdQuestions.length === 0}
                    onClick={() =>
                      onStartExam({
                        title: `Tryout Akbar SKD CPNS 2026 Sesi ${vipSet} (${vipSkdQuestions.length} Soal · 100 Menit)`,
                        mode: 'cat',
                        officialType: 'skd_real',
                        examSet: vipSet,
                        shuffleOptions,
                        durationMin: 100,
                        questionIds: vipSkdQuestions.map((q) => q.id),
                      })
                    }
                  >
                    Mode CAT
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    disabled={vipSkdQuestions.length === 0}
                    onClick={() =>
                      onStartExam({
                        title: `Mode Belajar SKD Sesi ${vipSet} (${vipSkdQuestions.length} Soal)`,
                        mode: 'active',
                        officialType: 'skd_real',
                        examSet: vipSet,
                        shuffleOptions,
                        durationMin: 100,
                        questionIds: vipSkdQuestions.map((q) => q.id),
                      })
                    }
                  >
                    Belajar
                  </button>
                </div>
              </article>

              <article className="vip-practice-card">
                <div className="edtech-package-card-head">
                  <span className="tag tag-lime">SKB · Sesi {vipSet}</span>
                  <span className="edtech-card-meta">{vipSkbQuestions.length} soal · 90 mnt</span>
                </div>
                <h3 className="edtech-card-title">Simulasi CAT SKB</h3>
                <p className="edtech-card-desc">
                  Auditor BPKP, Kemenkeu, akuntansi pemerintahan, pengawasan intern &amp; CAATs.
                </p>
                <button
                  type="button"
                  className="btn btn-ink btn-sm"
                  style={{ width: '100%', marginTop: 'auto' }}
                  disabled={vipSkbQuestions.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `Simulasi SKB Sesi ${vipSet} (${vipSkbQuestions.length} Soal · 90 Menit)`,
                      mode: 'cat',
                      officialType: 'skb_real',
                      examSet: vipSet,
                      shuffleOptions,
                      durationMin: 90,
                      questionIds: vipSkbQuestions.map((q) => q.id),
                    })
                  }
                >
                  Mulai SKB Sesi {vipSet}
                </button>
              </article>

              <article className="vip-practice-card">
                <div className="edtech-package-card-head">
                  <span className="tag tag-lime">HOTS+ 2026</span>
                  <span className="edtech-card-meta">{vipTiu2026Questions.length} soal · 30 mnt</span>
                </div>
                <h3 className="edtech-card-title">Paket Khusus TIU 2026</h3>
                <p className="edtech-card-desc">
                  Penalaran Induktif, Silogisme Analitis mendalam, Figural Serial &amp; Matriks 3×3.
                </p>
                <div style={{ display: 'flex', gap: '6px', marginTop: 'auto', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1 }}
                    disabled={vipTiu2026Questions.length === 0}
                    onClick={() =>
                      onStartExam({
                        title: `Paket Khusus TIU CPNS 2026 (${vipTiu2026Questions.length} Soal · 30 Menit)`,
                        mode: 'active',
                        shuffleOptions,
                        durationMin: 30,
                        questionIds: vipTiu2026Questions.map((q) => q.id),
                      })
                    }
                  >
                    Semua ({vipTiu2026Questions.length})
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    disabled={vipTiu2026Verbal.length === 0}
                    onClick={() =>
                      onStartExam({
                        title: `TIU 2026 Verbal & Induktif (${vipTiu2026Verbal.length} Soal)`,
                        mode: 'active',
                        shuffleOptions,
                        durationMin: 18,
                        questionIds: vipTiu2026Verbal.map((q) => q.id),
                      })
                    }
                  >
                    Verbal
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    disabled={vipTiu2026Figural.length === 0}
                    onClick={() =>
                      onStartExam({
                        title: `TIU 2026 Figural & Matriks 3x3 (${vipTiu2026Figural.length} Soal)`,
                        mode: 'active',
                        shuffleOptions: false,
                        durationMin: 15,
                        questionIds: vipTiu2026Figural.map((q) => q.id),
                      })
                    }
                  >
                    Matriks
                  </button>
                </div>
              </article>
            </>
          )}

          {showToeflCards && (
            <article className="vip-practice-card">
              <div className="edtech-package-card-head">
                <span className="tag tag-blue">ETS · Sesi {vipSet}</span>
                <span className="edtech-card-meta">{vipToeflQuestions.length} soal · 50 mnt</span>
              </div>
              <h3 className="edtech-card-title">TOEFL ITP Full Test</h3>
              <p className="edtech-card-desc">
                Listening audio 1× putar, Structure &amp; Reading akademik dengan skala skor ETS 310–677.
              </p>
              <div style={{ display: 'flex', gap: '6px', marginTop: 'auto' }}>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ flex: 1 }}
                  disabled={vipToeflQuestions.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `TOEFL ITP Prediction Sesi ${vipSet} (${vipToeflQuestions.length} Soal · 50 Menit)`,
                      mode: 'cat',
                      officialType: 'toefl_real',
                      examSet: vipSet,
                      shuffleOptions: false,
                      durationMin: 50,
                      questionIds: vipToeflQuestions.map((q) => q.id),
                    })
                  }
                >
                  Real ETS
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={vipToeflQuestions.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `TOEFL ITP Mode Belajar + Transkrip Sesi ${vipSet} (${vipToeflQuestions.length} Soal)`,
                      mode: 'active',
                      officialType: 'toefl_real',
                      examSet: vipSet,
                      shuffleOptions: false,
                      durationMin: 50,
                      questionIds: vipToeflQuestions.map((q) => q.id),
                    })
                  }
                >
                  + Transkrip
                </button>
              </div>
            </article>
          )}
        </div>

        <div className="vip-quick-links">
          {showCpnsCards && (
            <>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => onStartSubtestPractice('TWK')}>
                Latih TWK
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => onStartSubtestPractice('TIU')}>
                Latih TIU
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => onStartSubtestPractice('TKP')}>
                Latih TKP
              </button>
              {vipCpnsMiniQuiz.length > 0 && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() =>
                    onStartExam({
                      title: `Mini Quiz CPNS Sesi ${vipSet} (${vipCpnsMiniQuiz.length} Soal · 15 Menit)`,
                      mode: 'active',
                      examSet: vipSet,
                      shuffleOptions,
                      durationMin: 15,
                      questionIds: vipCpnsMiniQuiz.map((q) => q.id),
                    })
                  }
                >
                  Mini Quiz CPNS (15)
                </button>
              )}
              {vipClozeQuestions.length > 0 && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() =>
                    onStartExam({
                      title: 'Kartu Hafalan Regulasi',
                      mode: 'active',
                      durationMin: 10,
                      questionIds: vipClozeQuestions.map((q) => q.id),
                    })
                  }
                >
                  Kartu Hafalan ({vipClozeQuestions.length})
                </button>
              )}
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => onGoMaterials('SKD')}>
                Materi CPNS (36 Topik)
              </button>
            </>
          )}

          {showToeflCards && (
            <>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                disabled={vipToeflListening.length === 0}
                onClick={() =>
                  onStartExam({
                    title: `Latihan TOEFL Listening Sesi ${vipSet} (${vipToeflListening.length} Soal)`,
                    mode: 'active',
                    examSet: vipSet,
                    shuffleOptions: false,
                    durationMin: 18,
                    questionIds: vipToeflListening.map((q) => q.id),
                  })
                }
              >
                Listening ({vipToeflListening.length})
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                disabled={vipToeflStructure.length === 0}
                onClick={() =>
                  onStartExam({
                    title: `Latihan TOEFL Structure Sesi ${vipSet} (${vipToeflStructure.length} Soal)`,
                    mode: 'active',
                    examSet: vipSet,
                    shuffleOptions: false,
                    durationMin: 15,
                    questionIds: vipToeflStructure.map((q) => q.id),
                  })
                }
              >
                Structure ({vipToeflStructure.length})
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                disabled={vipToeflReading.length === 0}
                onClick={() =>
                  onStartExam({
                    title: `Latihan TOEFL Reading Sesi ${vipSet} (${vipToeflReading.length} Soal)`,
                    mode: 'active',
                    examSet: vipSet,
                    shuffleOptions: false,
                    durationMin: 22,
                    questionIds: vipToeflReading.map((q) => q.id),
                  })
                }
              >
                Reading ({vipToeflReading.length})
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => onGoMaterials('TOEFL')}>
                Materi TOEFL (12 Topik)
              </button>
            </>
          )}

          <button type="button" className="btn btn-ghost btn-sm" onClick={onGoMnemonics}>
            Rumus &amp; Jembatan Keledai
          </button>
        </div>
      </section>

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
