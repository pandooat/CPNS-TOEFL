import { useEffect, useMemo, useState } from 'react';
import {
  CPNS_HIGH_FREQ_MATERIALS,
  FREQUENCY_META,
  MATERIAL_CATEGORIES,
  OFFICIAL_BLUEPRINT_SUMMARY,
  matchQuestionsForMaterial,
} from '../data/cpnsMaterials';
import { TOEFL_BLUEPRINT_SUMMARY, TOEFL_HIGH_FREQ_MATERIALS } from '../data/toeflMaterials';
import type {
  ExamCategory,
  ExamLaunchConfig,
  ExamTrack,
  FrequencyTier,
  StudyMaterialItem,
  UniversalQuestion,
} from '../types/question';
import { CATEGORY_META } from '../utils/scoring';
import { FormattedFormulaText } from './FormattedFormulaText';

const STORAGE_KEY = 'lokauji_mastered_materials_v1';

const ALL_MATERIALS: StudyMaterialItem[] = [
  ...CPNS_HIGH_FREQ_MATERIALS.map((m) => ({ ...m, track: 'CPNS' as const })),
  ...TOEFL_HIGH_FREQ_MATERIALS,
];

const ALL_MATERIAL_CATEGORIES: ExamCategory[] = [
  ...MATERIAL_CATEGORIES,
  'TOEFL_LISTENING',
  'TOEFL_STRUCTURE',
  'TOEFL_READING',
];

interface MaterialsViewProps {
  activeTrack: ExamTrack;
  initialGroup?: 'ALL' | 'SKD' | 'SKB' | 'TOEFL';
  onGroupChange?: (group: 'ALL' | 'SKD' | 'SKB' | 'TOEFL') => void;
  onSelectTrack: (track: ExamTrack) => void;
  questions: UniversalQuestion[];
  onStartExam: (config: ExamLaunchConfig) => void;
}

function loadMasteredIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x): x is string => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function MaterialsView({
  activeTrack,
  initialGroup = 'ALL',
  onGroupChange,
  onSelectTrack,
  questions,
  onStartExam,
}: MaterialsViewProps) {
  const focusedTrack: 'CPNS' | 'TOEFL' = activeTrack === 'TOEFL' ? 'TOEFL' : 'CPNS';

  const [groupFilter, setGroupFilter] = useState<'ALL' | 'SKD' | 'SKB' | 'TOEFL'>(initialGroup);
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | ExamCategory>('ALL');
  const [freqFilter, setFreqFilter] = useState<'ALL' | FrequencyTier>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'UNMASTERED' | 'MASTERED'>('ALL');
  const [search, setSearch] = useState('');
  const [showBlueprint, setShowBlueprint] = useState(false);
  const [expandedIds, setExpandedIds] = useState<string[]>(() => [
    CPNS_HIGH_FREQ_MATERIALS[0]?.id ?? '',
    TOEFL_HIGH_FREQ_MATERIALS[0]?.id ?? '',
  ]);
  const [masteredIds, setMasteredIds] = useState<string[]>(() => loadMasteredIds());

  useEffect(() => {
    if (focusedTrack === 'TOEFL') {
      setGroupFilter('TOEFL');
    } else {
      setGroupFilter(initialGroup === 'SKD' || initialGroup === 'SKB' ? initialGroup : 'ALL');
    }
    setCategoryFilter('ALL');
  }, [focusedTrack, initialGroup]);

  const applyGroupFilter = (next: 'ALL' | 'SKD' | 'SKB' | 'TOEFL') => {
    setGroupFilter(next);
    setCategoryFilter('ALL');
    onGroupChange?.(next);
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(masteredIds));
    } catch {
      // ignore storage quota errors
    }
  }, [masteredIds]);

  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);
  const expandedSet = useMemo(() => new Set(expandedIds), [expandedIds]);

  const toggleMastered = (id: string) => {
    setMasteredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleExpanded = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const trackScopedMaterials = useMemo(
    () => ALL_MATERIALS.filter((m) => (m.track ?? 'CPNS') === focusedTrack),
    [focusedTrack]
  );

  const materialMatches = useMemo(() => {
    const map = new Map<string, UniversalQuestion[]>();
    for (const mat of ALL_MATERIALS) {
      map.set(mat.id, matchQuestionsForMaterial(mat, questions));
    }
    return map;
  }, [questions]);

  const visibleMaterials = useMemo(() => {
    const q = search.trim().toLowerCase();
    return trackScopedMaterials.filter((mat) => {
      if (focusedTrack === 'CPNS' && groupFilter !== 'ALL' && mat.group !== groupFilter) {
        return false;
      }
      if (categoryFilter !== 'ALL' && mat.category !== categoryFilter) return false;
      if (freqFilter !== 'ALL' && mat.frequency !== freqFilter) return false;
      const isMastered = masteredSet.has(mat.id);
      if (statusFilter === 'MASTERED' && !isMastered) return false;
      if (statusFilter === 'UNMASTERED' && isMastered) return false;
      if (!q) return true;
      return (
        mat.title.toLowerCase().includes(q) ||
        mat.subtopicTag.toLowerCase().includes(q) ||
        mat.summary.toLowerCase().includes(q) ||
        mat.hotsTrap.toLowerCase().includes(q) ||
        mat.fastStrategy.toLowerCase().includes(q) ||
        mat.keyPoints.some((p) => p.toLowerCase().includes(q)) ||
        (mat.formulasOrRules ?? []).some((f) => f.toLowerCase().includes(q))
      );
    });
  }, [
    trackScopedMaterials,
    focusedTrack,
    groupFilter,
    categoryFilter,
    freqFilter,
    statusFilter,
    search,
    masteredSet,
  ]);

  const skdMaterialCount = useMemo(
    () => CPNS_HIGH_FREQ_MATERIALS.filter((m) => m.group === 'SKD').length,
    []
  );
  const skbMaterialCount = useMemo(
    () => CPNS_HIGH_FREQ_MATERIALS.filter((m) => m.group === 'SKB').length,
    []
  );

  const totalMastered = trackScopedMaterials.filter((m) => masteredSet.has(m.id)).length;
  const masteryPct =
    trackScopedMaterials.length > 0
      ? Math.round((totalMastered / trackScopedMaterials.length) * 100)
      : 0;

  const unmasteredDrillIds = useMemo(() => {
    const seen = new Set<string>();
    const ids: string[] = [];
    for (const mat of visibleMaterials) {
      if (masteredSet.has(mat.id)) continue;
      for (const q of materialMatches.get(mat.id) ?? []) {
        if (!seen.has(q.id)) {
          seen.add(q.id);
          ids.push(q.id);
        }
      }
    }
    return ids.slice(0, 35);
  }, [visibleMaterials, masteredSet, materialMatches]);

  const visibleCategories = ALL_MATERIAL_CATEGORIES.filter((cat) => {
    const track = CATEGORY_META[cat].track;
    if (track !== focusedTrack) return false;
    if (groupFilter === 'SKD') return ['TWK', 'TIU', 'TKP'].includes(cat);
    if (groupFilter === 'SKB') return ['SKB_BPKP', 'SKB_KEMENKEU', 'CAATS'].includes(cat);
    return true;
  });

  const allVisibleExpanded =
    visibleMaterials.length > 0 && visibleMaterials.every((m) => expandedSet.has(m.id));

  const toggleExpandAllVisible = () => {
    if (allVisibleExpanded) {
      setExpandedIds([]);
    } else {
      setExpandedIds(visibleMaterials.map((m) => m.id));
    }
  };

  const resetAllFilters = () => {
    setCategoryFilter('ALL');
    setFreqFilter('ALL');
    setStatusFilter('ALL');
    setSearch('');
    if (focusedTrack === 'CPNS') applyGroupFilter('ALL');
  };

  const hasActiveFilters =
    search.trim().length > 0 ||
    categoryFilter !== 'ALL' ||
    freqFilter !== 'ALL' ||
    statusFilter !== 'ALL' ||
    (focusedTrack === 'CPNS' && groupFilter !== 'ALL');

  const blueprintItems =
    focusedTrack === 'CPNS' ? OFFICIAL_BLUEPRINT_SUMMARY : TOEFL_BLUEPRINT_SUMMARY;

  return (
    <div>
      {/* 1. Clean Workspace Header (Matches DashboardView, zero colliding buttons) */}
      <div className="workspace-header">
        <div>
          <h1 className="page-title">Materi Sering Keluar</h1>
          <p className="workspace-subtitle">
            Ringkasan topik inti {focusedTrack === 'CPNS' ? 'CPNS (SKD dan SKB)' : 'TOEFL ITP'},
            lengkap dengan jebakan soal dan latihan langsung.
          </p>
        </div>

        <div className="workspace-controls">
          <div className="track-tabs" role="tablist" aria-label="Pilih jalur materi">
            <button
              type="button"
              role="tab"
              aria-selected={focusedTrack === 'CPNS'}
              className={`track-tab-btn ${focusedTrack === 'CPNS' ? 'active' : ''}`}
              onClick={() => onSelectTrack('CPNS')}
            >
              CPNS ({CPNS_HIGH_FREQ_MATERIALS.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={focusedTrack === 'TOEFL'}
              className={`track-tab-btn ${focusedTrack === 'TOEFL' ? 'active' : ''}`}
              onClick={() => onSelectTrack('TOEFL')}
            >
              TOEFL ({TOEFL_HIGH_FREQ_MATERIALS.length})
            </button>
          </div>
        </div>
      </div>

      {/* 2. Compact Progress Bar + Primary Drill Action + Collapsible Blueprint */}
      <section className="ledger-panel materials-summary-bar" aria-label="Progres belajar materi">
        <div className="materials-summary-top">
          <div style={{ minWidth: 0, flex: '1 1 240px' }}>
            <div className="materials-progress-label">
              <span>Progres materi {focusedTrack}</span>
              <span className="mono">
                {totalMastered}/{trackScopedMaterials.length} dikuasai ({masteryPct}%)
              </span>
            </div>
            <div
              className="mastery-track"
              role="progressbar"
              aria-label="Persentase materi dikuasai"
              aria-valuenow={masteryPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div className="mastery-fill" style={{ width: `${masteryPct}%` }} />
            </div>
          </div>

          <div className="materials-summary-actions">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              aria-expanded={showBlueprint}
              onClick={() => setShowBlueprint((v) => !v)}
            >
              {showBlueprint ? 'Tutup Kisi-Kisi' : 'Lihat Kisi-Kisi Resmi'}
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              disabled={unmasteredDrillIds.length === 0}
              onClick={() =>
                onStartExam({
                  title: `Latihan Materi Belum Dikuasai (${unmasteredDrillIds.length} Soal)`,
                  mode: 'active',
                  shuffleOptions: focusedTrack === 'CPNS',
                  durationMin: Math.max(15, unmasteredDrillIds.length),
                  questionIds: unmasteredDrillIds,
                })
              }
            >
              Latih Belum Dikuasai ({unmasteredDrillIds.length} soal)
            </button>
          </div>
        </div>

        {showBlueprint && (
          <div className="materials-blueprint-drawer">
            <div className="section-kicker" style={{ marginBottom: '10px' }}>
              {focusedTrack === 'CPNS'
                ? 'Kisi-kisi resmi CPNS: SKD 110 soal (100 menit) dan SKB CAT 100 soal (90 menit)'
                : 'Kisi-kisi resmi TOEFL ITP Level 1 ETS: 140 soal (115 menit), skala 310-677'}
            </div>
            <div className="material-blueprint-grid">
              {blueprintItems.map((item) => (
                <div key={item.code} className="material-blueprint-item">
                  <div className="material-blueprint-head">
                    <span className="tag tag-blue">{item.code}</span>
                    <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-secondary)' }}>
                      {item.questionCount}
                    </span>
                  </div>
                  <div className="material-blueprint-title">{item.title}</div>
                  <div className="mono material-blueprint-pg">{item.passingGrade}</div>
                  <p className="material-blueprint-note">
                    {item.scoringRule} · {item.timeNote}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 3. Clean Single-Row Filter Toolbar (Replaces 20+ cluttered filter buttons) */}
      <section className="ledger-panel materials-filter-bar" aria-label="Filter dan pencarian materi">
        {focusedTrack === 'CPNS' && (
          <div className="materials-group-row" role="group" aria-label="Pilih kelompok CPNS">
            <button
              type="button"
              className={`session-selector-btn ${groupFilter === 'ALL' ? 'active' : ''}`}
              aria-pressed={groupFilter === 'ALL'}
              onClick={() => applyGroupFilter('ALL')}
            >
              Semua ({CPNS_HIGH_FREQ_MATERIALS.length})
            </button>
            <button
              type="button"
              className={`session-selector-btn ${groupFilter === 'SKD' ? 'active' : ''}`}
              aria-pressed={groupFilter === 'SKD'}
              onClick={() => applyGroupFilter('SKD')}
            >
              SKD ({skdMaterialCount})
            </button>
            <button
              type="button"
              className={`session-selector-btn ${groupFilter === 'SKB' ? 'active' : ''}`}
              aria-pressed={groupFilter === 'SKB'}
              onClick={() => applyGroupFilter('SKB')}
            >
              SKB ({skbMaterialCount})
            </button>
          </div>
        )}

        <div className="materials-filter-controls">
          <div className="field-group" style={{ marginBottom: 0 }}>
            <label htmlFor="material-search" className="field-label">
              Cari topik atau rumus
            </label>
            <input
              id="material-search"
              type="search"
              className="input"
              placeholder="Contoh: Pancasila, silogisme, atau inversion"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="field-group" style={{ marginBottom: 0 }}>
            <label htmlFor="material-subtest-filter" className="field-label">
              Subtes
            </label>
            <select
              id="material-subtest-filter"
              className="select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value as 'ALL' | ExamCategory)}
            >
              <option value="ALL">Semua subtes</option>
              {visibleCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_META[cat].short} ({trackScopedMaterials.filter((m) => m.category === cat).length})
                </option>
              ))}
            </select>
          </div>

          <div className="field-group" style={{ marginBottom: 0 }}>
            <label htmlFor="material-freq-filter" className="field-label">
              Prioritas
            </label>
            <select
              id="material-freq-filter"
              className="select"
              value={freqFilter}
              onChange={(e) => setFreqFilter(e.target.value as 'ALL' | FrequencyTier)}
            >
              <option value="ALL">Semua prioritas</option>
              <option value="WAJIB_KUASAI">Wajib kuasai</option>
              <option value="SERING_KELUAR">Sering keluar</option>
              <option value="LUMBUNG_POIN">Lumbung poin</option>
            </select>
          </div>

          <div className="field-group" style={{ marginBottom: 0 }}>
            <label htmlFor="material-status-filter" className="field-label">
              Status belajar
            </label>
            <select
              id="material-status-filter"
              className="select"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'ALL' | 'UNMASTERED' | 'MASTERED')}
            >
              <option value="ALL">Semua status</option>
              <option value="UNMASTERED">Belum dikuasai</option>
              <option value="MASTERED">Sudah dikuasai</option>
            </select>
          </div>
        </div>

        <div className="materials-toolbar-foot">
          <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
            Menampilkan {visibleMaterials.length} dari {trackScopedMaterials.length} topik
          </span>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {hasActiveFilters && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={resetAllFilters}>
                Reset filter
              </button>
            )}
            {visibleMaterials.length > 0 && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={toggleExpandAllVisible}>
                {allVisibleExpanded ? 'Ringkas semua' : 'Buka semua rincian'}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 4. Clean Expandable Study Cards (Readable, zero overflow, zero wall-of-text fatigue) */}
      {visibleMaterials.length === 0 ? (
        <div className="state-box">
          <p style={{ fontWeight: 600, marginBottom: '4px' }}>Tidak ada materi yang cocok</p>
          <p style={{ fontSize: '13px', color: 'var(--ink-secondary)', marginBottom: '12px' }}>
            Ubah kata kunci pencarian atau reset filter untuk melihat daftar lengkap materi{' '}
            {focusedTrack}.
          </p>
          <button type="button" className="btn btn-ghost btn-sm" onClick={resetAllFilters}>
            Reset filter
          </button>
        </div>
      ) : (
        <div className="materials-list">
          {visibleMaterials.map((mat) => {
            const freq = FREQUENCY_META[mat.frequency];
            const isMastered = masteredSet.has(mat.id);
            const isExpanded = expandedSet.has(mat.id);
            const matchedQuestions = materialMatches.get(mat.id) ?? [];

            return (
              <article
                key={mat.id}
                className={`material-card ${isMastered ? 'material-card-mastered' : ''}`}
              >
                <div className="material-card-top">
                  <div className="material-card-badges">
                    <span className="tag tag-blue">{CATEGORY_META[mat.category].short}</span>
                    <span className={`tag ${freq.badgeClass}`}>
                      {mat.frequency === 'WAJIB_KUASAI'
                        ? 'Wajib kuasai'
                        : mat.frequency === 'SERING_KELUAR'
                          ? 'Sering keluar'
                          : 'Lumbung poin'}
                    </span>
                    <span className="material-share-meta mono">{mat.estimatedShare}</span>
                  </div>

                  <button
                    type="button"
                    className={`btn btn-sm ${isMastered ? 'btn-ink' : 'btn-ghost'}`}
                    onClick={() => toggleMastered(mat.id)}
                    aria-pressed={isMastered}
                  >
                    {isMastered ? '✓ Sudah dikuasai' : 'Tandai dikuasai'}
                  </button>
                </div>

                <div className="material-card-head">
                  <h2 className="material-title">{mat.title}</h2>
                  <div className="material-submeta">
                    {mat.subtopicTag} · {mat.frCoverage}
                  </div>
                  <p className="material-summary">{mat.summary}</p>
                </div>

                {isExpanded && (
                  <div className="material-details-body">
                    <div className="material-section">
                      <div className="material-section-label">Inti materi</div>
                      <ul className="material-points">
                        {mat.keyPoints.map((pt, idx) => (
                          <li key={idx}>{pt}</li>
                        ))}
                      </ul>
                    </div>

                    {mat.formulasOrRules && mat.formulasOrRules.length > 0 && (
                      <div className="material-formula-box">
                        <div className="material-section-label">Rumus dan aturan cepat</div>
                        <ul className="material-formula-list">
                          {mat.formulasOrRules.map((rule, idx) => (
                            <li key={idx}>
                              <FormattedFormulaText text={rule} variant="inline" />
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="material-trap-grid">
                      <div className="material-trap-box">
                        <div className="material-mini-label" style={{ color: 'var(--status-err)' }}>
                          Perhatian: Jebakan soal
                        </div>
                        <p className="material-note-text">{mat.hotsTrap}</p>
                      </div>
                      <div className="material-strategy-box">
                        <div className="material-mini-label" style={{ color: 'var(--status-pass)' }}>
                          Strategi: Trik cepat
                        </div>
                        <div className="material-note-text">
                          <FormattedFormulaText text={mat.fastStrategy} variant="trick" />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="material-card-footer">
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    aria-expanded={isExpanded}
                    onClick={() => toggleExpanded(mat.id)}
                  >
                    {isExpanded ? 'Ringkas materi ▴' : 'Baca rincian & rumus ▾'}
                  </button>

                  <button
                    type="button"
                    className="btn btn-ink btn-sm"
                    disabled={matchedQuestions.length === 0}
                    onClick={() =>
                      onStartExam({
                        title: `Latihan Materi: ${mat.subtopicTag} (${matchedQuestions.length} Soal)`,
                        mode: 'active',
                        shuffleOptions: focusedTrack === 'CPNS',
                        durationMin: Math.max(10, matchedQuestions.length),
                        questionIds: matchedQuestions.map((q) => q.id),
                      })
                    }
                  >
                    Latih {matchedQuestions.length} soal
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
