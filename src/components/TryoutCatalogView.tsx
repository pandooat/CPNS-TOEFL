import { useMemo, useState } from 'react';
import { TIU_2026_SOURCE_NAME } from '../data/tiu2026Expansion';
import type {
  ExamLaunchConfig,
  ExamSessionResult,
  UniversalQuestion,
} from '../types/question';
import { computeLiveDraftTiming, countDraftAnswered, type ActiveExamDraft } from '../utils/examDraft';
import { summarizePackageAttempts } from '../utils/analyticsEngine';
import { formatDuration } from '../utils/scoring';

export type TryoutTabType = 'SKD' | 'SKB' | 'TOEFL';

interface TryoutCatalogViewProps {
  initialTab?: TryoutTabType;
  questions: UniversalQuestion[];
  sessions: ExamSessionResult[];
  activeDraft: ActiveExamDraft | null;
  onResumeExam: () => void;
  onDiscardActiveExam: () => void;
  onStartExam: (config: ExamLaunchConfig) => void;
  onOpenLeaderboard: (officialType: 'skd_real' | 'skb_real' | 'toefl_real', examSet: 1 | 2 | 3) => void;
  onGoPractice: () => void;
}

export function TryoutCatalogView({
  initialTab = 'SKD',
  questions,
  sessions,
  activeDraft,
  onResumeExam,
  onDiscardActiveExam,
  onStartExam,
  onOpenLeaderboard,
  onGoPractice,
}: TryoutCatalogViewProps) {
  const [tab, setTab] = useState<TryoutTabType>(initialTab);
  const [shuffleOptions, setShuffleOptions] = useState(true);

  const activeDraftAnswered = countDraftAnswered(activeDraft);
  const activeDraftTiming = activeDraft ? computeLiveDraftTiming(activeDraft, Date.now()) : null;

  const buildQuestionsForSet = useMemo(() => {
    return (type: TryoutTabType, setNum: 1 | 2 | 3): UniversalQuestion[] => {
      const inSet = questions.filter((q) => (q.examSet ?? 1) === setNum);
      if (type === 'SKD') {
        return [
          ...inSet.filter((q) => q.category === 'TWK').slice(0, 30),
          ...inSet.filter((q) => q.category === 'TIU').slice(0, 35),
          ...inSet.filter((q) => q.category === 'TKP').slice(0, 45),
        ];
      }
      if (type === 'SKB') {
        return [
          ...inSet.filter((q) => q.category === 'SKB_BPKP').slice(0, 45),
          ...inSet.filter((q) => q.category === 'SKB_KEMENKEU').slice(0, 40),
          ...inSet.filter((q) => q.category === 'CAATS').slice(0, 15),
        ];
      }
      return [
        ...inSet.filter((q) => q.category === 'TOEFL_LISTENING'),
        ...inSet.filter((q) => q.category === 'TOEFL_STRUCTURE'),
        ...inSet.filter((q) => q.category === 'TOEFL_READING'),
      ];
    };
  }, [questions]);

  const tiu2026Questions = useMemo(
    () =>
      questions.filter(
        (q) => q.sourceName === TIU_2026_SOURCE_NAME || q.id.startsWith('tiu2026-')
      ),
    [questions]
  );
  const tiu2026Verbal = useMemo(() => tiu2026Questions.filter((q) => !q.svgFigure), [tiu2026Questions]);
  const tiu2026Figural = useMemo(() => tiu2026Questions.filter((q) => Boolean(q.svgFigure)), [tiu2026Questions]);

  const miniQuizSkd = useMemo(() => {
    const s1 = buildQuestionsForSet('SKD', 1);
    return [
      ...s1.filter((q) => q.category === 'TWK').slice(0, 5),
      ...s1.filter((q) => q.category === 'TIU').slice(0, 5),
      ...s1.filter((q) => q.category === 'TKP').slice(0, 5),
    ];
  }, [buildQuestionsForSet]);

  const officialTypeForTab: 'skd_real' | 'skb_real' | 'toefl_real' =
    tab === 'SKD' ? 'skd_real' : tab === 'SKB' ? 'skb_real' : 'toefl_real';

  const durationForTab = tab === 'SKD' ? 100 : tab === 'SKB' ? 90 : 50;

  const openPreStartBriefing = (setNum: 1 | 2 | 3, mode: 'cat' | 'active') => {
    const qs = buildQuestionsForSet(tab, setNum);
    if (qs.length === 0) return;

    const titlePrefix =
      tab === 'SKD'
        ? `Tryout Akbar SKD CPNS 2026 Sesi ${setNum}`
        : tab === 'SKB'
          ? `Tryout Akbar SKB CPNS 2026 Sesi ${setNum}`
          : `Tryout Akbar TOEFL ITP Sesi ${setNum}`;

    onStartExam({
      title:
        mode === 'cat'
          ? `${titlePrefix} (${qs.length} Soal · ${durationForTab} Menit)`
          : `Mode Belajar ${tab} Sesi ${setNum} (${qs.length} Soal)`,
      mode,
      officialType: officialTypeForTab,
      examSet: setNum,
      shuffleOptions: tab === 'TOEFL' ? false : shuffleOptions,
      durationMin: durationForTab,
      questionIds: qs.map((q) => q.id),
    });
  };

  return (
    <div className="pd-shell">
      {activeDraft && activeDraftTiming && (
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

      {/* Header */}
      <header className="ledger-panel">
        <div className="pd-panel-head" style={{ alignItems: 'flex-end', marginBottom: 0 }}>
          <div style={{ maxWidth: '660px' }}>
            <div className="section-kicker">Katalog Simulasi CAT &amp; ETS</div>
            <h1 className="page-title" style={{ marginBottom: '6px' }}>
              Tryout Akbar CPNS 2026 &amp; TOEFL ITP
            </h1>
            <p style={{ fontSize: '14px', color: 'var(--ink-secondary)' }}>
              Semua paket Sesi 1–3 terbuka penuh untuk peserta terdaftar. Kerjakan dalam{' '}
              <strong>Mode CAT</strong> untuk masuk ke <strong>Leaderboard Nasional Tryout Akbar</strong>.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <div className="segmented-group" role="tablist" aria-label="Kategori Try Out">
              {(
                [
                  { id: 'SKD', label: 'SKD CPNS' },
                  { id: 'SKB', label: 'SKB CPNS' },
                  { id: 'TOEFL', label: 'TOEFL ITP' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === item.id}
                  className={`segmented-btn ${tab === item.id ? 'active' : ''}`}
                  onClick={() => setTab(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {tab !== 'TOEFL' && (
              <label className="shuffle-toggle" style={{ fontSize: '12.5px' }}>
                <input
                  type="checkbox"
                  checked={shuffleOptions}
                  onChange={(e) => setShuffleOptions(e.target.checked)}
                />
                <span>Acak Opsi A–E</span>
              </label>
            )}
          </div>
        </div>
      </header>

      {/* Section 1: Tryout Akbar Sesi 1 - 3 */}
      <section className="ledger-panel pd-panel">
        <div className="pd-panel-head">
          <div>
            <div className="section-kicker">Masuk Peringkat Nasional</div>
            <h2 className="section-title">
              Tryout Akbar {tab === 'SKD' ? 'SKD CPNS 2026' : tab === 'SKB' ? 'SKB CPNS 2026' : 'TOEFL ITP Prediction'}
            </h2>
          </div>
          <span className="tag tag-lime mono">3 Paket Sesi Resmi</span>
        </div>

        <div className="lu-tryout-grid">
          {([1, 2, 3] as const).map((setNum) => {
            const qs = buildQuestionsForSet(tab, setNum);
            const stats = summarizePackageAttempts(sessions, officialTypeForTab, setNum);
            return (
              <article key={`${tab}-${setNum}`} className="lu-tryout-card">
                <div className="lu-tryout-card-top">
                  <div className="lu-part-badge">
                    <span className="lu-part-kicker">SESI</span>
                    <strong className="mono">{setNum}</strong>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '6px' }}>
                      <span className="tag tag-blue">Tryout Akbar</span>
                      {tab === 'SKD' && <span className="tag tag-lime">KepmenPANRB 2026</span>}
                      {stats && (
                        <span className={`tag ${stats.firstPassed ? 'tag-pass' : 'tag-warn'}`}>
                          {stats.firstPassed ? '✓ Lulus PG' : 'Belum PG'}
                        </span>
                      )}
                    </div>
                    <h3 className="edtech-card-title" style={{ marginBottom: '4px' }}>
                      {tab === 'SKD'
                        ? `Tryout Akbar SKD Sesi ${setNum}`
                        : tab === 'SKB'
                          ? `Tryout Akbar SKB Sesi ${setNum}`
                          : `TOEFL ITP Full Test Sesi ${setNum}`}
                    </h3>
                    <div className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                      {qs.length} soal · {durationForTab} menit ·{' '}
                      {tab === 'SKD' ? 'TWK · TIU · TKP' : tab === 'SKB' ? 'BPKP · Kemenkeu · CAATs' : 'Skala ETS 310–677'}
                    </div>
                  </div>
                </div>

                {stats ? (
                  <div className="lu-attempt-strip mono">
                    <div>
                      <span>Skor Peringkat (Ke-1): </span>
                      <strong>
                        {stats.firstScore}/{stats.maxScore}
                      </strong>
                    </div>
                    <div>
                      <span>Terbaik: </span>
                      <strong style={{ color: 'var(--brand-blue-ink)' }}>
                        {stats.bestScore} (Percobaan ke-{stats.bestAttemptNumber} dari {stats.totalAttempts})
                      </strong>
                    </div>
                  </div>
                ) : (
                  <div className="lu-attempt-strip lu-attempt-empty">
                    Belum dikerjakan dalam Mode CAT. Percobaan ke-1 akan menentukan peringkatmu.
                  </div>
                )}

                <div className="lu-tryout-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    style={{ flex: 1 }}
                    disabled={qs.length === 0}
                    onClick={() => openPreStartBriefing(setNum, 'cat')}
                  >
                    {stats ? 'Ulangi Mode CAT' : 'Mulai Tryout Akbar'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    disabled={qs.length === 0}
                    onClick={() => openPreStartBriefing(setNum, 'active')}
                  >
                    Belajar
                  </button>
                  <button
                    type="button"
                    className="btn btn-lime btn-sm"
                    onClick={() => onOpenLeaderboard(officialTypeForTab, setNum)}
                    title="Lihat Peringkat Tryout Akbar ini"
                  >
                    Peringkat
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 2: Paket Khusus & Latihan Cepat */}
      <section className="ledger-panel pd-panel">
        <div className="pd-panel-head">
          <div>
            <div className="section-kicker">Penguatan HOTS+ &amp; Pemanasan</div>
            <h2 className="section-title">Paket Khusus &amp; Mini Simulasi</h2>
          </div>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onGoPractice}>
            Buat Latihan Custom →
          </button>
        </div>

        <div className="lu-special-grid">
          <article className="vip-practice-card">
            <div className="edtech-package-card-head">
              <span className="tag tag-warn">HOTS+ 2026</span>
              <span className="edtech-card-meta mono">{tiu2026Questions.length} soal · 30 mnt</span>
            </div>
            <h3 className="edtech-card-title">Paket Khusus TIU 2026 (Penalaran &amp; Matriks 3×3)</h3>
            <p className="edtech-card-desc">
              Soal penalaran induktif, silogisme analitis mendalam, analogi figural, dan matriks 3×3 sesuai pola soal terbaru.
            </p>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: 'auto' }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ flex: 1 }}
                disabled={tiu2026Questions.length === 0}
                onClick={() =>
                  onStartExam({
                    title: `Paket Khusus TIU 2026 (${tiu2026Questions.length} Soal · 30 Menit)`,
                    mode: 'active',
                    shuffleOptions,
                    durationMin: 30,
                    questionIds: tiu2026Questions.map((q) => q.id),
                  })
                }
              >
                Semua ({tiu2026Questions.length})
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                disabled={tiu2026Verbal.length === 0}
                onClick={() =>
                  onStartExam({
                    title: `TIU 2026 Verbal (${tiu2026Verbal.length} Soal)`,
                    mode: 'active',
                    shuffleOptions,
                    durationMin: 15,
                    questionIds: tiu2026Verbal.map((q) => q.id),
                  })
                }
              >
                Verbal ({tiu2026Verbal.length})
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                disabled={tiu2026Figural.length === 0}
                onClick={() =>
                  onStartExam({
                    title: `TIU 2026 Figural & Matriks (${tiu2026Figural.length} Soal)`,
                    mode: 'active',
                    shuffleOptions: false,
                    durationMin: 15,
                    questionIds: tiu2026Figural.map((q) => q.id),
                  })
                }
              >
                Figural ({tiu2026Figural.length})
              </button>
            </div>
          </article>

          <article className="vip-practice-card">
            <div className="edtech-package-card-head">
              <span className="tag tag-pass">Pemanasan Cepat</span>
              <span className="edtech-card-meta mono">{miniQuizSkd.length} soal · 15 mnt</span>
            </div>
            <h3 className="edtech-card-title">Mini Tryout SKD Harian (Campuran)</h3>
            <p className="edtech-card-desc">
              5 TWK + 5 TIU + 5 TKP untuk menjaga ritme dan streak harian tanpa menyita 100 menit penuh.
            </p>
            <div style={{ display: 'flex', gap: '6px', marginTop: 'auto' }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ flex: 1 }}
                disabled={miniQuizSkd.length === 0}
                onClick={() =>
                  onStartExam({
                    title: `Mini Tryout SKD Harian (${miniQuizSkd.length} Soal · 15 Menit)`,
                    mode: 'active',
                    shuffleOptions,
                    durationMin: 15,
                    questionIds: miniQuizSkd.map((q) => q.id),
                  })
                }
              >
                Mulai Mini Quiz
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={onGoPractice}>
                Pilih Sub-Tes
              </button>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
