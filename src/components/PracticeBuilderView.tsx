import { useEffect, useMemo, useState } from 'react';
import type {
  ExamLaunchConfig,
  ExamSessionResult,
  PerQuestionTimerConfig,
  PracticeCategoryFilter,
  UniversalQuestion,
} from '../types/question';
import {
  buildEvenAllocation,
  buildPracticeQuestionIds,
  buildRandomAllocation,
  classifyQuestionSubtest,
  computeSubtestStocks,
  getAnsweredQuestionIds,
} from '../utils/practiceTaxonomy';
import {
  buildSessionTimerConfig,
  formatPerQuestionTimerSummary,
  getCategoriesForPracticeFilter,
  loadPerQuestionTimerPrefs,
  savePerQuestionTimerPrefs,
} from '../utils/perQuestionTimer';
import { CATEGORY_META, formatDuration } from '../utils/scoring';
import { PerQuestionTimerSetup } from './PerQuestionTimerSetup';

interface PracticeBuilderViewProps {
  initialCategory?: PracticeCategoryFilter;
  initialCount?: number;
  questions: UniversalQuestion[];
  sessions: ExamSessionResult[];
  bookmarkedQuestionIds: string[];
  onToggleBookmarkQuestion: (questionId: string) => void;
  onStartExam: (config: ExamLaunchConfig) => void;
}

const CATEGORY_TABS: { id: PracticeCategoryFilter; label: string; desc: string }[] = [
  { id: 'TWK', label: 'TWK', desc: '5 sub-tes wawasan kebangsaan' },
  { id: 'TIU', label: 'TIU', desc: '10 sub-tes verbal, numerik & figural' },
  { id: 'TKP', label: 'TKP', desc: '6 sub-tes karakteristik pribadi' },
  { id: 'CAMPUR', label: 'Campur SKD', desc: 'Gabungan TWK, TIU & TKP' },
  { id: 'SKB', label: 'SKB', desc: 'BPKP, Kemenkeu & CAATs' },
  { id: 'TOEFL', label: 'TOEFL ITP', desc: 'Listening, Structure & Reading' },
];

const QUESTION_COUNTS = [10, 20, 30, 50] as const;

export function PracticeBuilderView({
  initialCategory = 'CAMPUR',
  initialCount = 10,
  questions,
  sessions,
  bookmarkedQuestionIds,
  onToggleBookmarkQuestion,
  onStartExam,
}: PracticeBuilderViewProps) {
  const [category, setCategory] = useState<PracticeCategoryFilter>(initialCategory);
  const [count, setCount] = useState<number>(
    QUESTION_COUNTS.includes(initialCount as (typeof QUESTION_COUNTS)[number]) ? initialCount : 10
  );
  const [selectionMode, setSelectionMode] = useState<'random' | 'custom'>('random');
  const [examMode, setExamMode] = useState<'active' | 'cat'>('active');
  const [prioritizeUnseen, setPrioritizeUnseen] = useState(true);
  const [shuffleSeed, setShuffleSeed] = useState(1);
  const [customAllocation, setCustomAllocation] = useState<Record<string, number>>({});
  const [showSavedPanel, setShowSavedPanel] = useState(false);
  const [onlySelectedPreview, setOnlySelectedPreview] = useState(false);
  const [perQuestionTimer, setPerQuestionTimer] = useState<PerQuestionTimerConfig>(() =>
    loadPerQuestionTimerPrefs()
  );

  const visibleTimerCategories = useMemo(
    () => getCategoriesForPracticeFilter(category),
    [category]
  );

  const handleTimerPrefsChange = (next: PerQuestionTimerConfig) => {
    setPerQuestionTimer(next);
    savePerQuestionTimerPrefs(next);
  };

  const stocks = useMemo(
    () => computeSubtestStocks(questions, sessions, category),
    [questions, sessions, category]
  );

  const totalAvailable = useMemo(
    () => stocks.reduce((sum, s) => sum + s.totalCount, 0),
    [stocks]
  );
  const totalUnseen = useMemo(
    () => stocks.reduce((sum, s) => sum + s.unseenCount, 0),
    [stocks]
  );

  const effectiveTarget = Math.min(count, totalAvailable);

  const randomAllocation = useMemo(
    () => buildRandomAllocation(stocks, effectiveTarget, shuffleSeed * 97 + count),
    [stocks, effectiveTarget, shuffleSeed, count]
  );

  // Reset custom allocation whenever category changes
  useEffect(() => {
    setCustomAllocation({});
  }, [category]);

  const activeAllocation = selectionMode === 'random' ? randomAllocation : customAllocation;

  const selectedTotal = useMemo(
    () => Object.values(activeAllocation).reduce((sum, n) => sum + n, 0),
    [activeAllocation]
  );

  const selectedBucketCount = useMemo(
    () => Object.values(activeAllocation).filter((n) => n > 0).length,
    [activeAllocation]
  );

  const adjustBucket = (bucketId: string, maxForBucket: number, delta: number) => {
    setCustomAllocation((prev) => {
      const currentVal = prev[bucketId] ?? 0;
      const currentSum = Object.values(prev).reduce((a, b) => a + b, 0);
      if (delta > 0 && currentSum >= effectiveTarget) return prev;
      const nextVal = Math.max(0, Math.min(maxForBucket, currentVal + delta));
      return { ...prev, [bucketId]: nextVal };
    });
  };

  const handleEvenDistribute = () => {
    setCustomAllocation(buildEvenAllocation(stocks, effectiveTarget));
  };

  const handleLaunchPractice = () => {
    const ids = buildPracticeQuestionIds(
      stocks,
      activeAllocation,
      prioritizeUnseen,
      Date.now()
    );
    if (ids.length === 0) return;

    const catLabel = CATEGORY_TABS.find((c) => c.id === category)?.label ?? category;
    onStartExam({
      title: `Latihan ${catLabel} (${ids.length} Soal · ${selectedBucketCount} Sub-Tes)`,
      mode: examMode,
      shuffleOptions: category !== 'TOEFL',
      durationMin: Math.max(10, Math.round(ids.length * 1.1)),
      questionIds: ids,
      perQuestionTimer: buildSessionTimerConfig(perQuestionTimer, visibleTimerCategories),
    });
  };

  const bookmarkedQuestions = useMemo(() => {
    const idSet = new Set(bookmarkedQuestionIds);
    return questions.filter((q) => idSet.has(q.id));
  }, [questions, bookmarkedQuestionIds]);

  const visualHotsStats = useMemo(() => {
    const pool = questions.filter((q) => q.id.startsWith('pv-2026-') || Boolean(q.explanationVisual));
    const answered = getAnsweredQuestionIds(sessions);
    const unseen = pool.filter((q) => !answered.has(q.id));
    return { pool, unseen, total: pool.length, unseenCount: unseen.length };
  }, [questions, sessions]);

  const handleLaunchVisualHots = (targetCount: number) => {
    if (visualHotsStats.pool.length === 0) return;
    const answered = getAnsweredQuestionIds(sessions);
    const byBucket = new Map<string, UniversalQuestion[]>();
    for (const q of visualHotsStats.pool) {
      const bId = classifyQuestionSubtest(q).id;
      const list = byBucket.get(bId) ?? [];
      list.push(q);
      byBucket.set(bId, list);
    }
    // Round-robin pick across subtests, prioritizing unseen items first
    const queues = Array.from(byBucket.values()).map((items) => {
      const unseenItems = items.filter((q) => !answered.has(q.id));
      const seenItems = items.filter((q) => answered.has(q.id));
      return [...unseenItems, ...seenItems];
    });
    const pickedIds: string[] = [];
    let guard = 0;
    while (pickedIds.length < targetCount && guard < 300) {
      guard += 1;
      let progressed = false;
      for (const qList of queues) {
        if (pickedIds.length >= targetCount) break;
        const next = qList.shift();
        if (next) {
          pickedIds.push(next.id);
          progressed = true;
        }
      }
      if (!progressed) break;
    }
    if (pickedIds.length === 0) return;
    onStartExam({
      title: `Latihan Visual HOTS Baru (${pickedIds.length} Soal · Pembahasan Diagram)`,
      mode: 'active',
      shuffleOptions: true,
      durationMin: Math.max(15, Math.round(pickedIds.length * 1.2)),
      questionIds: pickedIds,
      perQuestionTimer: buildSessionTimerConfig(perQuestionTimer, ['TWK', 'TIU']),
    });
  };

  const recentPracticeSessions = useMemo(
    () => sessions.filter((s) => !s.officialType).slice(0, 6),
    [sessions]
  );

  const groupedStocks = useMemo(() => {
    const groups = new Map<string, typeof stocks>();
    for (const s of stocks) {
      const list = groups.get(s.bucket.group) ?? [];
      list.push(s);
      groups.set(s.bucket.group, list);
    }
    return Array.from(groups.entries());
  }, [stocks]);

  const canStart = selectedTotal > 0 && (selectionMode === 'random' || selectedTotal === effectiveTarget);

  return (
    <div className="pd-shell">
      <header className="ledger-panel">
        <div className="pd-panel-head" style={{ alignItems: 'flex-end', marginBottom: 0 }}>
          <div style={{ maxWidth: '680px' }}>
            <div className="section-kicker">Drill Adaptif · Bebas Batas Token</div>
            <h1 className="page-title" style={{ marginBottom: '6px' }}>
              Latihan Soal Per Sub-Tes
            </h1>
            <p style={{ fontSize: '14px', color: 'var(--ink-secondary)' }}>
              Pilih kategori, jumlah soal, dan sub-tes spesifik. Sistem otomatis memprioritaskan{' '}
              <strong>soal yang belum pernah kamu kerjakan</strong> lengkap dengan pembahasan langsung.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="tag tag-pass mono">
              {totalUnseen} soal baru / {totalAvailable} tersedia
            </span>
            <button
              type="button"
              className={`btn btn-sm ${showSavedPanel ? 'btn-lime' : 'btn-ghost'}`}
              onClick={() => setShowSavedPanel((v) => !v)}
            >
              Soal Tersimpan ({bookmarkedQuestions.length})
            </button>
          </div>
        </div>
      </header>

      {/* Quick Launch Spotlight: 100 New Visual HOTS Practice Pack */}
      {visualHotsStats.total > 0 && (
        <section className="ledger-panel lu-visual-spotlight" aria-label="Paket Latihan Visual HOTS Baru">
          <div className="lu-visual-spotlight-copy">
            <div className="lu-visual-spotlight-badges">
              <span className="tag tag-blue">BARU · PEMBAHASAN VISUAL</span>
              <span className="tag tag-pass mono">
                {visualHotsStats.unseenCount}/{visualHotsStats.total} belum dikerjakan
              </span>
            </div>
            <h2 className="lu-visual-spotlight-title">
              Latihan Visual HOTS 2026 ({visualHotsStats.total} Soal · 10 Sub-Tes SKD)
            </h2>
            <p className="lu-visual-spotlight-desc">
              Setiap soal dilengkapi <strong>diagram pola visual SVG</strong> (lompatan deret, grafik tren induktif,
              grid analitis, neraca X vs Y, 30 figural SVG A–E, dan peta konsep TWK) langsung di mode belajar.
            </p>
          </div>
          <div className="lu-visual-spotlight-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => handleLaunchVisualHots(15)}
            >
              Mulai 15 Soal Visual
            </button>
            <button
              type="button"
              className="btn btn-lime btn-sm"
              onClick={() => handleLaunchVisualHots(20)}
            >
              Drill 20 Soal Campur
            </button>
          </div>
        </section>
      )}

      {/* Optional Saved/Bookmarked Questions Drawer */}
      {showSavedPanel && (
        <section className="ledger-panel pd-panel">
          <div className="pd-panel-head">
            <div>
              <div className="section-kicker">Ulangi Sampai Paham</div>
              <h2 className="section-title">Soal Tersimpan ({bookmarkedQuestions.length})</h2>
            </div>
            {bookmarkedQuestions.length > 0 && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() =>
                  onStartExam({
                    title: `Latihan Ulang Soal Tersimpan (${bookmarkedQuestions.length} Soal)`,
                    mode: 'active',
                    shuffleOptions: true,
                    durationMin: Math.max(10, bookmarkedQuestions.length),
                    questionIds: bookmarkedQuestions.map((q) => q.id),
                  })
                }
              >
                Latih Ulang Semua ({bookmarkedQuestions.length})
              </button>
            )}
          </div>
          {bookmarkedQuestions.length === 0 ? (
            <div className="state-box">
              <p style={{ fontWeight: 600, marginBottom: '4px' }}>Belum ada soal tersimpan</p>
              <p style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>
                Tandai soal sulit saat mengerjakan ujian atau pembahasan agar mudah diulang di sini.
              </p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {bookmarkedQuestions.slice(0, 12).map((q) => (
                <div key={q.id} className="lu-saved-q-row">
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', gap: '6px', marginBottom: '4px', flexWrap: 'wrap' }}>
                      <span className="tag tag-blue">{q.category}</span>
                      <span className="tag">{q.subtopic}</span>
                    </div>
                    <p style={{ fontSize: '13.5px', color: 'var(--ink-primary)' }}>
                      {q.prompt.slice(0, 180)}
                      {q.prompt.length > 180 ? '…' : ''}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onToggleBookmarkQuestion(q.id)}
                  >
                    Hapus
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Main Configurator */}
      <div className="lu-practice-layout">
        {/* Left: Controls (Sticky on Desktop) */}
        <section className="ledger-panel pd-panel lu-practice-controls">
          <div className="lu-config-block">
            <div className="lu-config-label">1. Kategori</div>
            <div className="lu-pill-row">
              {CATEGORY_TABS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={category === item.id}
                  className={`lu-choice-pill ${category === item.id ? 'active' : ''}`}
                  onClick={() => setCategory(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lu-config-block lu-config-block-divided">
            <div className="lu-config-label">2. Jumlah Soal</div>
            <div className="lu-pill-row">
              {QUESTION_COUNTS.map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={count === n}
                  className={`lu-choice-pill mono ${count === n ? 'active' : ''}`}
                  onClick={() => setCount(n)}
                >
                  {n} soal
                </button>
              ))}
            </div>
          </div>

          <div className="lu-config-block lu-config-block-divided">
            <div className="lu-config-label">3. Susunan Sub-Tes</div>
            <div className="segmented-group" role="tablist" aria-label="Mode susunan sub-tes">
              <button
                type="button"
                role="tab"
                aria-selected={selectionMode === 'random'}
                className={`segmented-btn ${selectionMode === 'random' ? 'active' : ''}`}
                onClick={() => setSelectionMode('random')}
              >
                Acak Otomatis
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectionMode === 'custom'}
                className={`segmented-btn ${selectionMode === 'custom' ? 'active' : ''}`}
                onClick={() => setSelectionMode('custom')}
              >
                Pilih Sendiri
              </button>
            </div>
          </div>

          <div className="lu-config-block lu-config-block-divided">
            <div className="lu-config-label">4. Mode Pengerjaan</div>
            <div className="segmented-group" role="tablist" aria-label="Mode pengerjaan latihan">
              <button
                type="button"
                role="tab"
                aria-selected={examMode === 'active'}
                className={`segmented-btn ${examMode === 'active' ? 'active' : ''}`}
                onClick={() => setExamMode('active')}
              >
                Langsung Pembahasan
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={examMode === 'cat'}
                className={`segmented-btn ${examMode === 'cat' ? 'active' : ''}`}
                onClick={() => setExamMode('cat')}
              >
                Simulasi Timer
              </button>
            </div>
          </div>

          <div className="lu-config-block lu-config-block-divided">
            <div className="lu-config-label">5. Timer Per Soal (Opsional)</div>
            <PerQuestionTimerSetup
              value={perQuestionTimer}
              categories={visibleTimerCategories}
              onChange={handleTimerPrefsChange}
              compact
            />
          </div>

          <label className="shuffle-toggle lu-config-block-divided" style={{ fontSize: '13px', paddingTop: '12px' }}>
            <input
              type="checkbox"
              checked={prioritizeUnseen}
              onChange={(e) => setPrioritizeUnseen(e.target.checked)}
            />
            <span>Prioritaskan soal baru ({totalUnseen} belum dikerjakan)</span>
          </label>

          <div className="lu-practice-cta-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', flexWrap: 'wrap', gap: '8px' }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: '14.5px' }}>
                  {selectedTotal}/{effectiveTarget} soal siap dimulai
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--ink-secondary)' }}>
                  {selectedBucketCount} sub-tes ·{' '}
                  {examMode === 'active' ? 'Langsung pembahasan' : `Timer ~${Math.max(10, Math.round(selectedTotal * 1.1))} menit`}
                  {(() => {
                    const timerText = formatPerQuestionTimerSummary(
                      perQuestionTimer,
                      visibleTimerCategories,
                      (c) => CATEGORY_META[c]?.short ?? c
                    );
                    return timerText ? ` · Target ${timerText}` : '';
                  })()}
                </div>
              </div>
              <span className="tag tag-pass">Gratis VIP</span>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%' }}
              disabled={!canStart}
              onClick={handleLaunchPractice}
            >
              {canStart
                ? `Mulai Latihan (${selectedTotal} Soal)`
                : `Pilih ${Math.max(0, effectiveTarget - selectedTotal)} soal lagi di panel kanan`}
            </button>
          </div>
        </section>

        {/* Right: Compact Wrapping Subtest Matrix */}
        <section className="ledger-panel pd-panel">
          <div className="pd-panel-head" style={{ paddingBottom: '12px', borderBottom: '1px solid var(--border-hairline)' }}>
            <div>
              <div className="section-kicker">
                {selectionMode === 'random' ? 'Susunan Otomatis' : 'Atur Kuota Per Sub-Tes'}
              </div>
              <h2 className="section-title">
                {selectionMode === 'random' ? 'Pratinjau Komposisi Soal' : 'Pilih Sub-Tes Sendiri'}
              </h2>
            </div>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexWrap: 'wrap' }}>
              <span className="tag tag-blue mono">
                {selectedTotal}/{effectiveTarget}
              </span>
              {selectionMode === 'random' ? (
                <>
                  <button
                    type="button"
                    className={`btn btn-sm ${onlySelectedPreview ? 'btn-lime' : 'btn-ghost'}`}
                    onClick={() => setOnlySelectedPreview((v) => !v)}
                  >
                    {onlySelectedPreview ? `Terpilih (${selectedBucketCount})` : 'Filter Terpilih'}
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => setShuffleSeed((s) => s + 1)}
                  >
                    Acak Ulang
                  </button>
                </>
              ) : (
                <>
                  {selectedTotal > 0 && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => setCustomAllocation({})}
                    >
                      Reset
                    </button>
                  )}
                  <button
                    type="button"
                    className="btn btn-lime btn-sm"
                    onClick={handleEvenDistribute}
                  >
                    Bagi Rata
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="lu-subtest-groups">
            {groupedStocks.map(([groupName, groupItems]) => {
              const visibleItems =
                selectionMode === 'random' && onlySelectedPreview
                  ? groupItems.filter((s) => (activeAllocation[s.bucket.id] ?? 0) > 0)
                  : groupItems;
              if (visibleItems.length === 0) return null;

              const groupPicked = groupItems.reduce(
                (sum, s) => sum + (activeAllocation[s.bucket.id] ?? 0),
                0
              );
              return (
                <div key={groupName} className="lu-subtest-group-card">
                  <div className="lu-subtest-group-head">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <strong>{groupName}</strong>
                      <span className="lu-subtest-group-count mono">{visibleItems.length} sub-tes</span>
                    </div>
                    <span
                      className={`tag mono ${groupPicked > 0 ? 'tag-blue' : ''}`}
                      style={{ fontSize: '11.5px' }}
                    >
                      {groupPicked} soal terpilih
                    </span>
                  </div>
                  <div
                    className={`lu-subtest-list ${
                      selectionMode === 'custom' ? 'lu-subtest-list-custom' : ''
                    }`}
                  >
                    {visibleItems.map((stock) => {
                      const picked = activeAllocation[stock.bucket.id] ?? 0;
                      return (
                        <div
                          key={stock.bucket.id}
                          className={`lu-subtest-row ${picked > 0 ? 'has-picked' : ''}`}
                        >
                          <div className="lu-subtest-row-info">
                            <div className="lu-subtest-row-title">{stock.bucket.label}</div>
                            <div className="mono lu-subtest-row-meta">
                              {stock.unseenCount} baru · {stock.totalCount} total
                            </div>
                          </div>

                          {selectionMode === 'random' ? (
                            <span className={`lu-subtest-qty mono ${picked > 0 ? 'active' : ''}`}>
                              {picked > 0 ? `${picked}` : '0'}
                            </span>
                          ) : (
                            <div className="lu-stepper">
                              <button
                                type="button"
                                className="lu-step-btn"
                                aria-label={`Kurangi ${stock.bucket.label}`}
                                disabled={picked <= 0}
                                onClick={() => adjustBucket(stock.bucket.id, stock.totalCount, -1)}
                              >
                                −
                              </button>
                              <span className="mono lu-step-val">{picked}</span>
                              <button
                                type="button"
                                className="lu-step-btn"
                                aria-label={`Tambah ${stock.bucket.label}`}
                                disabled={picked >= stock.totalCount || selectedTotal >= effectiveTarget}
                                onClick={() => adjustBucket(stock.bucket.id, stock.totalCount, 1)}
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Recent Practice History */}
      {recentPracticeSessions.length > 0 && (
        <section className="ledger-panel pd-panel">
          <div className="pd-panel-head">
            <div>
              <div className="section-kicker">Riwayat Drill Terakhir</div>
              <h2 className="section-title">Sesi Latihan Soal ({recentPracticeSessions.length})</h2>
            </div>
          </div>
          <div className="lu-history-compact-list">
            {recentPracticeSessions.map((s) => {
              const pct = s.maxScore > 0 ? Math.round((s.totalScore / s.maxScore) * 100) : 0;
              return (
                <div key={s.id} className="lu-history-compact-row">
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '14px' }}>{s.title}</div>
                    <div className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                      {new Date(s.completedAt).toLocaleDateString('id-ID', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })}{' '}
                      · Durasi {formatDuration(s.durationSec)}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className={`tag mono ${pct >= 70 ? 'tag-pass' : 'tag-warn'}`}>
                      {s.totalScore}/{s.maxScore} ({pct}%)
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
