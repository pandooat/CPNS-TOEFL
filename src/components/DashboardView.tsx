import { useMemo, useState } from 'react';
import type {
  ExamLaunchConfig,
  ExamSessionResult,
  ExamTrack,
  UniversalQuestion,
} from '../types/question';
import {
  ALL_COGNITIVE_LEVELS,
  ALL_ERROR_TAGS,
  CATEGORY_META,
  LEVEL_META,
  convertToeflSectionScore,
  formatDuration,
  getEffectiveLevel,
} from '../utils/scoring';
import {
  SSCASN_2026_METADATA,
  getActiveAndNextStages,
  getDaysUntil,
} from '../data/sscasnTimeline';

interface DashboardViewProps {
  activeTrack: ExamTrack;
  onSelectTrack: (track: ExamTrack) => void;
  questions: UniversalQuestion[];
  sessions: ExamSessionResult[];
  onStartExam: (config: ExamLaunchConfig) => void;
  onGoImport: () => void;
  onGoBank: () => void;
  onGoMaterials: (group?: 'ALL' | 'SKD' | 'SKB' | 'TOEFL') => void;
  onGoTimeline: () => void;
}

const EXAM_SETS: (1 | 2 | 3)[] = [1, 2, 3];

export function DashboardView({
  activeTrack,
  onSelectTrack,
  questions,
  sessions,
  onStartExam,
  onGoImport,
  onGoBank,
  onGoMaterials,
  onGoTimeline,
}: DashboardViewProps) {
  const [selectedSkdSet, setSelectedSkdSet] = useState<1 | 2 | 3>(1);
  const [selectedSkbSet, setSelectedSkbSet] = useState<1 | 2 | 3>(1);
  const [selectedToeflSet, setSelectedToeflSet] = useState<1 | 2 | 3>(1);
  const [shuffleOptions, setShuffleOptions] = useState(true);

  const getSkdSetQuestions = (setNum: 1 | 2 | 3) => {
    const inSet = questions.filter((q) => (q.examSet ?? 1) === setNum);
    return [
      ...inSet.filter((q) => q.category === 'TWK').slice(0, 30),
      ...inSet.filter((q) => q.category === 'TIU').slice(0, 35),
      ...inSet.filter((q) => q.category === 'TKP').slice(0, 45),
    ];
  };

  const getSkbSetQuestions = (setNum: 1 | 2 | 3) => {
    const inSet = questions.filter((q) => (q.examSet ?? 1) === setNum);
    return [
      ...inSet.filter((q) => q.category === 'SKB_BPKP').slice(0, 45),
      ...inSet.filter((q) => q.category === 'SKB_KEMENKEU').slice(0, 40),
      ...inSet.filter((q) => q.category === 'CAATS').slice(0, 15),
    ];
  };

  const activeSkdQuestions = getSkdSetQuestions(selectedSkdSet);
  const activeSkbQuestions = getSkbSetQuestions(selectedSkbSet);

  const totalSkbBank = questions.filter((q) =>
    ['SKB_BPKP', 'SKB_KEMENKEU', 'CAATS'].includes(q.category)
  ).length;
  const clozeQuestions = questions.filter((q) => q.type === 'cloze');
  const importedCustom = questions.filter(
    (q) => q.sourceFormat && q.sourceFormat !== 'STARTER' && q.sourceFormat !== 'ANKI'
  );

  const getLastSessionForSet = (
    type: 'skd_real' | 'skb_real' | 'toefl_real',
    setNum: 1 | 2 | 3
  ) => sessions.find((s) => s.officialType === type && (s.examSet ?? 1) === setNum);

  const getToeflSetQuestions = (setNum: 1 | 2 | 3) => {
    const inSet = questions.filter((q) => (q.examSet ?? 1) === setNum);
    return [
      ...inSet.filter((q) => q.category === 'TOEFL_LISTENING'),
      ...inSet.filter((q) => q.category === 'TOEFL_STRUCTURE'),
      ...inSet.filter((q) => q.category === 'TOEFL_READING'),
    ];
  };

  const activeToeflQuestions = getToeflSetQuestions(selectedToeflSet);
  const activeToeflListening = activeToeflQuestions.filter((q) => q.category === 'TOEFL_LISTENING');
  const activeToeflStructure = activeToeflQuestions.filter((q) => q.category === 'TOEFL_STRUCTURE');
  const activeToeflReading = activeToeflQuestions.filter((q) => q.category === 'TOEFL_READING');

  // Aggregate real historical accuracy per SKD pillar from completed sessions
  const skdStats = (['TWK', 'TIU', 'TKP'] as const).map((cat) => {
    const meta = CATEGORY_META[cat];
    let earned = 0;
    let possible = 0;
    for (const s of sessions) {
      const b = s.breakdown.find((x) => x.category === cat);
      if (b) {
        earned += b.score;
        possible += b.maxScore;
      }
    }
    const pct = possible > 0 ? Math.round((earned / possible) * 100) : null;
    const projectedOfficial =
      pct !== null && meta.officialCount ? Math.round((pct / 100) * meta.officialCount * 5) : null;
    const passed =
      projectedOfficial !== null && meta.passingGrade ? projectedOfficial >= meta.passingGrade : false;

    return {
      cat,
      meta,
      bankCount: questions.filter((q) => q.category === cat).length,
      pct,
      projectedOfficial,
      passed,
    };
  });

  // Aggregate real cognitive level counts across the bank (LOTS / MOTS / HOTS / HOTS+)
  const levelStats = ALL_COGNITIVE_LEVELS.map((lvl) => {
    const matched = questions.filter((q) => getEffectiveLevel(q).difficultyLevel === lvl);
    const pct = questions.length > 0 ? Math.round((matched.length / questions.length) * 100) : 0;
    return {
      level: lvl,
      meta: LEVEL_META[lvl],
      count: matched.length,
      pct,
      questionIds: matched.map((q) => q.id),
    };
  });

  // Aggregate real error log from sessions
  const errorTotals = ALL_ERROR_TAGS.map((tag) => ({
    tag,
    count: sessions.reduce((acc, s) => acc + (s.errorCounts[tag] ?? 0), 0),
  }));
  const totalTaggedErrors = errorTotals.reduce((a, b) => a + b.count, 0);

  const toeflListeningQs = questions.filter((q) => q.category === 'TOEFL_LISTENING');
  const toeflStructureQs = questions.filter((q) => q.category === 'TOEFL_STRUCTURE');
  const toeflReadingQs = questions.filter((q) => q.category === 'TOEFL_READING');
  const allToeflQuestions = [...toeflListeningQs, ...toeflStructureQs, ...toeflReadingQs];
  const cpnsQuestionCount = questions.length - allToeflQuestions.length;

  const toeflSessions = sessions.filter((s) => Boolean(s.toeflScore));
  const latestToeflSession = toeflSessions[0];

  const toeflStats = (
    [
      { cat: 'TOEFL_LISTENING' as const, label: 'Sec 1 · Listening', scaleRange: '31–68' },
      { cat: 'TOEFL_STRUCTURE' as const, label: 'Sec 2 · Structure & WE', scaleRange: '31–68' },
      { cat: 'TOEFL_READING' as const, label: 'Sec 3 · Reading', scaleRange: '31–67' },
    ] as const
  ).map(({ cat, label, scaleRange }) => {
    let correct = 0;
    let total = 0;
    for (const s of sessions) {
      const b = s.breakdown.find((x) => x.category === cat);
      if (b) {
        correct += b.correctCount;
        total += b.total;
      }
    }
    const pct = total > 0 ? Math.round((correct / total) * 100) : null;
    const scaled = total > 0 ? convertToeflSectionScore(cat, correct, total) : null;
    return {
      cat,
      label,
      scaleRange,
      bankCount: questions.filter((q) => q.category === cat).length,
      pct,
      scaled,
    };
  });

  const projectedToeflTotal =
    toeflStats.every((t) => t.scaled !== null)
      ? Math.round(
          (((toeflStats[0].scaled ?? 31) +
            (toeflStats[1].scaled ?? 31) +
            (toeflStats[2].scaled ?? 31)) *
            10) /
            3
        )
      : latestToeflSession?.toeflScore?.totalScaled ?? null;

  const showCpns = activeTrack === 'ALL' || activeTrack === 'CPNS';
  const showToefl = activeTrack === 'ALL' || activeTrack === 'TOEFL';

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

  const formatDayBadge = (days: number) =>
    days > 0 ? `H-${days}` : days === 0 ? 'Hari ini' : `Selesai`;

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-kicker">
            {activeTrack === 'CPNS'
              ? 'KepmenPANRB 2026 · 3 sesi SKD & 3 sesi SKB'
              : activeTrack === 'TOEFL'
                ? 'ETS TOEFL ITP · 3 sesi simulasi real · skala 310–677'
                : 'Simulasi CAT CPNS 2026 dan TOEFL ITP ETS'}
          </div>
          <h1 className="page-title">
            {activeTrack === 'CPNS'
              ? 'Beranda Latihan CPNS'
              : activeTrack === 'TOEFL'
                ? 'Beranda Latihan TOEFL ITP'
                : 'Meja Latihan CPNS & TOEFL'}
          </h1>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-ghost" onClick={onGoImport}>
            Import Soal
          </button>
          <button type="button" className="btn btn-primary" onClick={onGoBank}>
            Kelola Bank ({questions.length})
          </button>
        </div>
      </div>

      {/* Quiet Single-Row Track Bar (brings score ledgers cleanly above the fold) */}
      <div className="track-inline-bar">
        <div className="segmented-group" role="group" aria-label="Pilih jalur ujian">
          <button
            type="button"
            className={`segmented-btn ${activeTrack === 'ALL' ? 'active' : ''}`}
            aria-pressed={activeTrack === 'ALL'}
            onClick={() => onSelectTrack('ALL')}
          >
            <span>Semua</span>
            <span className="segmented-count">{questions.length}</span>
          </button>
          <button
            type="button"
            className={`segmented-btn ${activeTrack === 'CPNS' ? 'active' : ''}`}
            aria-pressed={activeTrack === 'CPNS'}
            onClick={() => onSelectTrack('CPNS')}
          >
            <span>CPNS</span>
            <span className="segmented-count">{cpnsQuestionCount}</span>
          </button>
          <button
            type="button"
            className={`segmented-btn ${activeTrack === 'TOEFL' ? 'active' : ''}`}
            aria-pressed={activeTrack === 'TOEFL'}
            onClick={() => onSelectTrack('TOEFL')}
          >
            <span>TOEFL</span>
            <span className="segmented-count">{allToeflQuestions.length}</span>
          </button>
        </div>

        <button
          type="button"
          className="btn btn-ghost btn-sm track-bar-cta"
          onClick={() => onGoMaterials(activeTrack === 'TOEFL' ? 'TOEFL' : 'ALL')}
        >
          Materi Sering Keluar (36)
        </button>
      </div>

      {/* ===================== TRACK 1: TES CPNS ===================== */}
      {showCpns && (
        <section
          className="dashboard-timeline-strip"
          aria-label="Pantauan langsung jadwal SSCASN Nasional 2026"
        >
          <div className="dashboard-timeline-main">
            <div className="dashboard-timeline-head">
              <span className={sscasnSnapshot.isActive ? 'tag tag-pass' : 'tag'}>
                {sscasnSnapshot.isActive ? 'Berlangsung' : 'Jadwal SSCASN 2026'}
              </span>
              <span className="mono dashboard-timeline-meta">
                {SSCASN_2026_METADATA.legalBasis}
              </span>
            </div>
            <div className="dashboard-timeline-title">
              {sscasnSnapshot.primaryStage
                ? `Tahap ${sscasnSnapshot.primaryStage.step}/15: ${sscasnSnapshot.primaryStage.title} (${sscasnSnapshot.primaryStage.dateLabel})`
                : 'Seleksi CASN Nasional 2026 · 15 Tahap Resmi BKN'}
            </div>
            <div className="dashboard-timeline-counters mono">
              <span>
                Tutup daftar 21 Des 2026: <strong>{formatDayBadge(sscasnSnapshot.daysToRegClose)}</strong>
              </span>
              <span>
                SKD 2 Feb 2027: <strong>{formatDayBadge(sscasnSnapshot.daysToSkd)}</strong>
              </span>
              <span>SKB CAT: 30 Mar 2027</span>
            </div>
          </div>

          <div className="dashboard-timeline-actions">
            <button type="button" className="btn btn-ink btn-sm" onClick={onGoTimeline}>
              Pantau Timeline & Alur (15 Tahap)
            </button>
            <a
              href={SSCASN_2026_METADATA.officialPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
            >
              sscasn.bkn.go.id
            </a>
          </div>
        </section>
      )}

      {showCpns && (
      <div className="dashboard-hero">
        <section className="ledger-panel" aria-labelledby="pg-heading">
          <div className="section-kicker">Kesiapan Ambang Batas SKD (Formasi Umum)</div>
          <h2 id="pg-heading" className="section-title">
            Proyeksi Nilai TWK, TIU, dan TKP
          </h2>
          <p style={{ color: 'var(--ink-secondary)', fontSize: '0.88rem', marginTop: '0.35rem' }}>
            Dihitung langsung dari riwayat sesi latihan lokalmu. Tersedia 3 paket simulasi berbeda
            (Sesi 1, Sesi 2, Sesi 3) masing-masing 110 soal SKD dan 100 soal SKB tanpa soal berulang.
          </p>

          <div className="telemetry-strip">
            {skdStats.map(({ cat, meta, bankCount, pct, projectedOfficial, passed }) => (
              <div key={cat} className="telemetry-cell">
                <div className="telemetry-label">
                  {cat} (PG {meta.passingGrade})
                </div>
                <div className="telemetry-value">
                  {projectedOfficial !== null ? `${projectedOfficial}` : 'Belum Diuji'}
                </div>
                <div className="telemetry-sub">
                  {pct !== null
                    ? `Akurasi ${pct}% (${passed ? 'Di atas PG' : 'Di bawah PG'})`
                    : `${bankCount} soal (3 sesi x ${meta.officialCount})`}
                </div>
                <div className="meter-bar" aria-hidden="true">
                  <div
                    className={`meter-fill ${passed ? 'passed' : ''}`}
                    style={{ width: `${pct ?? 0}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '1.15rem', paddingTop: '0.9rem', borderTop: '1px solid var(--border-hairline)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <div className="section-kicker" style={{ marginBottom: 0 }}>
                Distribusi Level Kognitif (Taksonomi Bloom) · Klik untuk Drill
              </div>
              <span className="mono" style={{ fontSize: '0.75rem', color: 'var(--ink-secondary)' }}>
                {questions.length} soal bertag level
              </span>
            </div>
            <div className="level-strip" role="group" aria-label="Distribusi level kognitif soal">
              {levelStats.map(({ level, meta, count, pct, questionIds }) => (
                <button
                  key={level}
                  type="button"
                  className="level-tile"
                  disabled={count === 0}
                  title={`${meta.label}: ${meta.description}`}
                  onClick={() => {
                    const drillIds = questionIds.slice(0, 35);
                    onStartExam({
                      title: `Drill Level ${meta.short} (${meta.bloomRange} · ${drillIds.length} Soal)`,
                      mode: 'active',
                      shuffleOptions,
                      durationMin: Math.max(15, drillIds.length),
                      questionIds: drillIds,
                    });
                  }}
                >
                  <span className={`tag ${meta.badgeClass}`}>
                    {meta.short} · {meta.bloomRange}
                  </span>
                  <span className="level-tile-count">{count} soal</span>
                  <span className="level-tile-meta">{pct}% bank</span>
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              marginTop: '1rem',
              paddingTop: '0.85rem',
              borderTop: '1px solid var(--border-hairline)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.6rem',
              fontSize: '0.84rem',
              color: 'var(--ink-secondary)',
            }}
          >
            <span>
              Total sesi selesai: <strong className="mono">{sessions.length}</strong>
            </span>
            <span>
              Bank SKB (3 Sesi): <strong className="mono">{totalSkbBank}</strong> soal
            </span>
            <span>
              Kartu Anki Cloze: <strong className="mono">{clozeQuestions.length}</strong> kartu
            </span>
          </div>
        </section>

        <section className="ledger-panel" aria-labelledby="launch-heading">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '0.5rem',
              flexWrap: 'wrap',
              marginBottom: '0.75rem',
            }}
          >
            <div>
              <div className="section-kicker">Simulasi Standar Ujian Asli BKN</div>
              <h2 id="launch-heading" className="section-title">
                Pilih Paket & Sesi Ujian (1 / 2 / 3)
              </h2>
            </div>
            <label className="shuffle-toggle">
              <input
                type="checkbox"
                checked={shuffleOptions}
                onChange={(e) => setShuffleOptions(e.target.checked)}
              />
              <span>Acak Opsi A-E</span>
            </label>
          </div>

          <div className="preset-list">
            {/* REAL SKD Sesi 1 / 2 / 3 */}
            <div className="preset-row preset-official" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
              <div className="preset-info">
                <div className="preset-meta-line">
                  <span>Ujian Real SKD</span>
                  <span>·</span>
                  <span>{activeSkdQuestions.length} soal</span>
                  <span>·</span>
                  <span>100 menit</span>
                  <span>·</span>
                  <span>Sesi {selectedSkdSet}</span>
                </div>
                <h3>Simulasi Real SKD CPNS 2026 (Sesi {selectedSkdSet})</h3>
                <p>
                  {activeSkdQuestions.filter((q) => q.category === 'TWK').length} TWK ·{' '}
                  {activeSkdQuestions.filter((q) => q.category === 'TIU').length} TIU ·{' '}
                  {activeSkdQuestions.filter((q) => q.category === 'TKP').length} TKP · PG 65 / 80 / 166
                </p>
              </div>

              <div className="session-picker" role="group" aria-label="Pilih sesi simulasi SKD">
                {EXAM_SETS.map((setNum) => {
                  const setCount = getSkdSetQuestions(setNum).length;
                  const last = getLastSessionForSet('skd_real', setNum);
                  return (
                    <button
                      key={`skd-set-${setNum}`}
                      type="button"
                      className={`session-pill ${selectedSkdSet === setNum ? 'active' : ''}`}
                      onClick={() => setSelectedSkdSet(setNum)}
                    >
                      <span>Sesi {setNum}</span>
                      <span className="mono" style={{ fontSize: '0.72rem', opacity: 0.85 }}>
                        {last ? `Skor ${last.totalScore}/${last.maxScore}` : `${setCount} soal`}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="preset-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  disabled={activeSkdQuestions.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `Simulasi Real SKD Sesi ${selectedSkdSet} (${activeSkdQuestions.length} Soal · 100 Menit)`,
                      mode: 'cat',
                      officialType: 'skd_real',
                      examSet: selectedSkdSet,
                      shuffleOptions,
                      durationMin: 100,
                      questionIds: activeSkdQuestions.map((q) => q.id),
                    })
                  }
                >
                  Mulai CAT SKD Sesi {selectedSkdSet} (100m)
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={activeSkdQuestions.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `Belajar Aktif SKD Sesi ${selectedSkdSet} (${activeSkdQuestions.length} Soal)`,
                      mode: 'active',
                      officialType: 'skd_real',
                      examSet: selectedSkdSet,
                      shuffleOptions,
                      durationMin: 100,
                      questionIds: activeSkdQuestions.map((q) => q.id),
                    })
                  }
                >
                  Belajar Aktif
                </button>
              </div>
            </div>

            {/* REAL SKB Sesi 1 / 2 / 3 */}
            <div className="preset-row preset-official" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
              <div className="preset-info">
                <div className="preset-meta-line">
                  <span>Ujian Real SKB</span>
                  <span>·</span>
                  <span>{activeSkbQuestions.length} soal</span>
                  <span>·</span>
                  <span>90 menit</span>
                  <span>·</span>
                  <span>Sesi {selectedSkbSet}</span>
                </div>
                <h3>Simulasi Real SKB BPKP & Kemenkeu (Sesi {selectedSkbSet})</h3>
                <p>
                  {activeSkbQuestions.filter((q) => q.category === 'SKB_BPKP').length} BPKP ·{' '}
                  {activeSkbQuestions.filter((q) => q.category === 'SKB_KEMENKEU').length} Kemenkeu ·{' '}
                  {activeSkbQuestions.filter((q) => q.category === 'CAATS').length} CAATs
                </p>
              </div>

              <div className="session-picker" role="group" aria-label="Pilih sesi simulasi SKB">
                {EXAM_SETS.map((setNum) => {
                  const setCount = getSkbSetQuestions(setNum).length;
                  const last = getLastSessionForSet('skb_real', setNum);
                  return (
                    <button
                      key={`skb-set-${setNum}`}
                      type="button"
                      className={`session-pill ${selectedSkbSet === setNum ? 'active' : ''}`}
                      onClick={() => setSelectedSkbSet(setNum)}
                    >
                      <span>Sesi {setNum}</span>
                      <span className="mono" style={{ fontSize: '0.72rem', opacity: 0.85 }}>
                        {last ? `Skor ${last.totalScore}/${last.maxScore}` : `${setCount} soal`}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="preset-actions">
                <button
                  type="button"
                  className="btn btn-ink btn-sm"
                  disabled={activeSkbQuestions.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `Simulasi Real SKB Sesi ${selectedSkbSet} (${activeSkbQuestions.length} Soal · 90 Menit)`,
                      mode: 'cat',
                      officialType: 'skb_real',
                      examSet: selectedSkbSet,
                      shuffleOptions,
                      durationMin: 90,
                      questionIds: activeSkbQuestions.map((q) => q.id),
                    })
                  }
                >
                  Mulai CAT SKB Sesi {selectedSkbSet} (90m)
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={activeSkbQuestions.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: `Belajar Aktif SKB Sesi ${selectedSkbSet} (${activeSkbQuestions.length} Soal)`,
                      mode: 'active',
                      officialType: 'skb_real',
                      examSet: selectedSkbSet,
                      shuffleOptions,
                      durationMin: 90,
                      questionIds: activeSkbQuestions.map((q) => q.id),
                    })
                  }
                >
                  Belajar Aktif
                </button>
              </div>
            </div>

            <div className="preset-row">
              <div className="preset-info">
                <h3>Active Recall Anki Cloze & Kustom</h3>
                <p>
                  {clozeQuestions.length} kartu isian regulasi
                  {importedCustom.length > 0 ? ` · ${importedCustom.length} soal hasil import` : ''}.
                </p>
              </div>
              <div className="preset-actions">
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={clozeQuestions.length === 0}
                  onClick={() =>
                    onStartExam({
                      title: 'Active Recall Anki Cloze',
                      mode: 'active',
                      durationMin: 10,
                      questionIds: clozeQuestions.map((q) => q.id),
                    })
                  }
                >
                  Latih Cloze
                </button>
                {importedCustom.length > 0 && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() =>
                      onStartExam({
                        title: `Latihan Soal Import (${importedCustom.length} Soal)`,
                        mode: 'active',
                        durationMin: Math.max(10, importedCustom.length),
                        questionIds: importedCustom.map((q) => q.id),
                      })
                    }
                  >
                    Latih Import ({importedCustom.length})
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
      )}

      {/* ===================== TRACK 2: TES TOEFL ITP REAL ===================== */}
      {showToefl && (
        <div className="dashboard-hero" style={{ marginTop: showCpns ? '1.35rem' : 0 }}>
          <section className="ledger-panel toefl-panel" aria-labelledby="toefl-score-heading">
            <div className="section-kicker">Proyeksi Skor Skala ETS TOEFL ITP (310–677)</div>
            <h2 id="toefl-score-heading" className="section-title">
              Kesiapan Skor TOEFL ITP & Syarat CPNS
            </h2>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.88rem', marginTop: '0.35rem' }}>
              Konversi psikometrik resmi ETS per section (31–68) dengan rumus{' '}
              <span className="mono">((S1 + S2 + S3) × 10) / 3</span>. Syarat mayoritas CPNS umum ≥
              450 dan kementerian pusat (Kemlu/Kemenkeu/BPKP/LPDP) ≥ 500–550.
            </p>

            <div className="toefl-score-hero">
              <div>
                <div className="telemetry-label">Proyeksi Skor Total TOEFL ITP</div>
                <div className="telemetry-value" style={{ fontSize: '1.85rem' }}>
                  {projectedToeflTotal !== null ? `${projectedToeflTotal} / 677` : 'Belum Diuji'}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <span className="tag tag-toefl">
                  {latestToeflSession?.toeflScore
                    ? `CEFR ${latestToeflSession.toeflScore.cefrLevel}`
                    : 'Target CPNS ≥ 500 (B1/B2)'}
                </span>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)', marginTop: '0.25rem' }}>
                  {latestToeflSession?.toeflScore
                    ? latestToeflSession.toeflScore.cpnsEligibility
                    : 'Kerjakan Simulasi Real TOEFL ITP untuk proyeksi skor resmi'}
                </div>
              </div>
            </div>

            <div className="telemetry-strip">
              {toeflStats.map(({ cat, label, scaleRange, bankCount, pct, scaled }) => (
                <div key={cat} className="telemetry-cell">
                  <div className="telemetry-label">
                    {label} ({scaleRange})
                  </div>
                  <div className="telemetry-value">
                    {scaled !== null ? `${scaled}` : 'Belum Diuji'}
                  </div>
                  <div className="telemetry-sub">
                    {pct !== null
                      ? `Akurasi ${pct}% · Skala ${scaled}/68`
                      : `${bankCount} soal siap latih`}
                  </div>
                  <div className="meter-bar" aria-hidden="true">
                    <div
                      className={`meter-fill ${(scaled ?? 0) >= 50 ? 'passed' : ''}`}
                      style={{ width: `${pct ?? 0}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                marginTop: '1rem',
                paddingTop: '0.85rem',
                borderTop: '1px solid var(--border-hairline)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '0.6rem',
                fontSize: '0.83rem',
                color: 'var(--ink-secondary)',
              }}
            >
              <span>
                Listening Audio: <strong className="mono">{toeflListeningQs.length}</strong> soal (Part A/B/C)
              </span>
              <span>
                Structure & WE: <strong className="mono">{toeflStructureQs.length}</strong> soal
              </span>
              <span>
                Reading Akademik: <strong className="mono">{toeflReadingQs.length}</strong> soal (4 teks)
              </span>
            </div>
          </section>

          <section className="ledger-panel toefl-panel" aria-labelledby="toefl-launch-heading">
            <div style={{ marginBottom: '0.75rem' }}>
              <div className="section-kicker">Simulasi Standar ETS TOEFL ITP · 3 Sesi Soal Berbeda</div>
              <h2 id="toefl-launch-heading" className="section-title">
                Pilih Paket & Sesi TOEFL ITP (1 / 2 / 3)
              </h2>
            </div>

            <div className="preset-list">
              {/* REAL TOEFL ITP COMPLETE SIMULATION (Sesi 1 / 2 / 3) */}
              <div className="preset-row preset-official" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
                <div className="preset-info">
                  <div className="preset-meta-line">
                    <span>Ujian Real TOEFL ITP</span>
                    <span>·</span>
                    <span>{activeToeflQuestions.length} soal</span>
                    <span>·</span>
                    <span>50 menit</span>
                    <span>·</span>
                    <span>Sesi {selectedToeflSet}</span>
                    <span>·</span>
                    <span>Skor 310–677</span>
                  </div>
                  <h3>Simulasi Real TOEFL ITP Lengkap (Sesi {selectedToeflSet})</h3>
                  <p>
                    {activeToeflListening.length} Listening (audio 1x) · {activeToeflStructure.length} Structure & WE · {activeToeflReading.length} Reading (4 teks)
                  </p>
                </div>

                <div className="session-picker" role="group" aria-label="Pilih sesi simulasi TOEFL ITP">
                  {EXAM_SETS.map((setNum) => {
                    const setCount = getToeflSetQuestions(setNum).length;
                    const last = getLastSessionForSet('toefl_real', setNum);
                    return (
                      <button
                        key={`toefl-set-${setNum}`}
                        type="button"
                        className={`session-pill ${selectedToeflSet === setNum ? 'active' : ''}`}
                        onClick={() => setSelectedToeflSet(setNum)}
                      >
                        <span>Sesi {setNum}</span>
                        <span className="mono" style={{ fontSize: '0.72rem', opacity: 0.85 }}>
                          {last?.toeflScore ? `Skor ${last.toeflScore.totalScaled}` : `${setCount} soal`}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="preset-actions">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    disabled={activeToeflQuestions.length === 0}
                    onClick={() =>
                      onStartExam({
                        title: `Simulasi Real TOEFL ITP Sesi ${selectedToeflSet} (${activeToeflQuestions.length} Soal · 50 Menit)`,
                        mode: 'cat',
                        officialType: 'toefl_real',
                        examSet: selectedToeflSet,
                        shuffleOptions: false,
                        durationMin: 50,
                        questionIds: activeToeflQuestions.map((q) => q.id),
                      })
                    }
                  >
                    Mulai Real TOEFL Sesi {selectedToeflSet} (50m · Audio 1x)
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    disabled={activeToeflQuestions.length === 0}
                    onClick={() =>
                      onStartExam({
                        title: `Belajar Aktif TOEFL Sesi ${selectedToeflSet} + Transkrip (${activeToeflQuestions.length} Soal)`,
                        mode: 'active',
                        officialType: 'toefl_real',
                        examSet: selectedToeflSet,
                        shuffleOptions: false,
                        durationMin: 60,
                        questionIds: activeToeflQuestions.map((q) => q.id),
                      })
                    }
                  >
                    Belajar Aktif + Transkrip
                  </button>
                </div>
              </div>

              {/* Per-Section TOEFL Drills (Scoped to selected session) */}
              <div className="preset-row">
                <div className="preset-info">
                  <h3>Section 1 · Listening Comprehension (Sesi {selectedToeflSet})</h3>
                  <p>Part A Short Dialogues, Part B Campus Conversations, Part C Academic Lectures.</p>
                </div>
                <div className="preset-actions">
                  <button
                    type="button"
                    className="btn btn-ink btn-sm"
                    disabled={activeToeflListening.length === 0}
                    onClick={() =>
                      onStartExam({
                        title: `Drill TOEFL Listening Sesi ${selectedToeflSet} (${activeToeflListening.length} Soal · Audio)`,
                        mode: 'active',
                        officialType: 'toefl_real',
                        examSet: selectedToeflSet,
                        durationMin: 18,
                        questionIds: activeToeflListening.map((q) => q.id),
                      })
                    }
                  >
                    Latih Listening ({activeToeflListening.length})
                  </button>
                </div>
              </div>

              <div className="preset-row">
                <div className="preset-info">
                  <h3>Section 2 · Structure & Written Expression (Sesi {selectedToeflSet})</h3>
                  <p>10 Sentence Completion (Inversion, Clauses, Subjunctive) + 10 Error Identification.</p>
                </div>
                <div className="preset-actions">
                  <button
                    type="button"
                    className="btn btn-ink btn-sm"
                    disabled={activeToeflStructure.length === 0}
                    onClick={() =>
                      onStartExam({
                        title: `Drill TOEFL Structure & WE Sesi ${selectedToeflSet} (${activeToeflStructure.length} Soal)`,
                        mode: 'active',
                        officialType: 'toefl_real',
                        examSet: selectedToeflSet,
                        durationMin: 15,
                        questionIds: activeToeflStructure.map((q) => q.id),
                      })
                    }
                  >
                    Latih Structure ({activeToeflStructure.length})
                  </button>
                </div>
              </div>

              <div className="preset-row">
                <div className="preset-info">
                  <h3>Section 3 · Reading Comprehension (Sesi {selectedToeflSet})</h3>
                  <p>4 teks akademik lengkap (Main Idea, EXCEPT, Vocab-in-Context, Pronoun, Inference).</p>
                </div>
                <div className="preset-actions">
                  <button
                    type="button"
                    className="btn btn-ink btn-sm"
                    disabled={activeToeflReading.length === 0}
                    onClick={() =>
                      onStartExam({
                        title: `Drill TOEFL Reading Sesi ${selectedToeflSet} (${activeToeflReading.length} Soal · 4 Teks)`,
                        mode: 'active',
                        officialType: 'toefl_real',
                        examSet: selectedToeflSet,
                        durationMin: 22,
                        questionIds: activeToeflReading.map((q) => q.id),
                      })
                    }
                  >
                    Latih Reading ({activeToeflReading.length})
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Lower Asymmetric Row: Error Log Diagnostics + Session History */}
      <div className="dashboard-lower">
        <section className="ledger-panel" aria-labelledby="error-log-heading">
          <div className="section-kicker">Diagnostik Cognitive Mirror</div>
          <h2 id="error-log-heading" className="section-title" style={{ marginBottom: '0.8rem' }}>
            Klasifikasi Kesalahan (Error Log)
          </h2>

          {totalTaggedErrors === 0 ? (
            <div className="state-box">
              <p style={{ fontWeight: 600, marginBottom: '0.3rem' }}>Belum ada catatan kesalahan</p>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                Saat berlatih di Mode Belajar Aktif atau meninjau hasil CAT, tandai penyebab salah
                (Lupa Regulasi, Jebakan Soal, Logika Audit/Hitungan, atau Kurang Teliti) agar pola
                kelemahanmu terlihat di sini.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
              {errorTotals.map((item) => {
                const pct = totalTaggedErrors > 0 ? Math.round((item.count / totalTaggedErrors) * 100) : 0;
                return (
                  <div key={item.tag}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.86rem',
                        fontWeight: 600,
                      }}
                    >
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

        <section className="ledger-panel" aria-labelledby="history-heading">
          <div className="section-kicker">Arsip Hasil</div>
          <h2 id="history-heading" className="section-title" style={{ marginBottom: '0.8rem' }}>
            Riwayat Sesi Terakhir
          </h2>

          {sessions.length === 0 ? (
            <div className="state-box">
              <p style={{ fontWeight: 600, marginBottom: '0.3rem' }}>Belum ada riwayat ujian</p>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginBottom: '0.85rem' }}>
                Pilih Sesi 1, Sesi 2, atau Sesi 3 pada paket Simulasi Real SKD (110 soal) atau SKB
                (100 soal) di atas untuk merekam progresmu.
              </p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() =>
                  onStartExam({
                    title: `Simulasi Real SKD Sesi ${selectedSkdSet} (${activeSkdQuestions.length} Soal · 100 Menit)`,
                    mode: 'cat',
                    officialType: 'skd_real',
                    examSet: selectedSkdSet,
                    shuffleOptions,
                    durationMin: 100,
                    questionIds: activeSkdQuestions.map((q) => q.id),
                  })
                }
              >
                Mulai Simulasi Real SKD Sesi {selectedSkdSet}
              </button>
            </div>
          ) : (
            <div className="table-wrap">
              <table className="ledger-table">
                <thead>
                  <tr>
                    <th>Sesi</th>
                    <th>Mode</th>
                    <th>Skor</th>
                    <th>Durasi</th>
                    <th>Tanggal</th>
                  </tr>
                </thead>
                <tbody>
                  {sessions.slice(0, 8).map((s) => {
                    const ratio = s.maxScore > 0 ? Math.round((s.totalScore / s.maxScore) * 100) : 0;
                    return (
                      <tr key={s.id}>
                        <td>
                          <strong>{s.title}</strong>
                        </td>
                        <td>
                          <span className="tag">{s.mode === 'cat' ? 'CAT' : 'Aktif'}</span>
                        </td>
                        <td className="mono">
                          <strong>
                            {s.totalScore}/{s.maxScore}
                          </strong>{' '}
                          ({ratio}%)
                        </td>
                        <td className="mono">{formatDuration(s.durationSec)}</td>
                        <td className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                          {new Date(s.completedAt).toLocaleDateString('id-ID', {
                            day: '2-digit',
                            month: 'short',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
