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
  const [groupFilter, setGroupFilter] = useState<'ALL' | 'SKD' | 'SKB' | 'TOEFL'>(initialGroup);
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | ExamCategory>('ALL');
  const [freqFilter, setFreqFilter] = useState<'ALL' | FrequencyTier>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'UNMASTERED' | 'MASTERED'>('ALL');
  const [search, setSearch] = useState('');
  const [masteredIds, setMasteredIds] = useState<string[]>(() => loadMasteredIds());

  // Sync sub-filters cleanly whenever global CPNS/TOEFL track or dropdown preset changes
  useEffect(() => {
    setGroupFilter(initialGroup);
    setCategoryFilter('ALL');
  }, [activeTrack, initialGroup]);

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

  const toggleMastered = (id: string) => {
    setMasteredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const trackScopedMaterials = useMemo(() => {
    if (activeTrack === 'ALL') return ALL_MATERIALS;
    return ALL_MATERIALS.filter((m) => (m.track ?? 'CPNS') === activeTrack);
  }, [activeTrack]);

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
      if (groupFilter !== 'ALL' && mat.group !== groupFilter) return false;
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
  }, [trackScopedMaterials, groupFilter, categoryFilter, freqFilter, statusFilter, search, masteredSet]);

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
    if (activeTrack !== 'ALL' && track !== activeTrack) return false;
    if (groupFilter === 'SKD') return ['TWK', 'TIU', 'TKP'].includes(cat);
    if (groupFilter === 'SKB') return ['SKB_BPKP', 'SKB_KEMENKEU', 'CAATS'].includes(cat);
    if (groupFilter === 'TOEFL') return track === 'TOEFL';
    return true;
  });

  const showCpnsBlueprint = activeTrack === 'ALL' || activeTrack === 'CPNS';
  const showToeflBlueprint = activeTrack === 'ALL' || activeTrack === 'TOEFL';

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-kicker">
            Kisi-Kisi Resmi KepmenPANRB/BKN & Standar ETS TOEFL ITP / Update iBT 2026
          </div>
          <h1 className="page-title">
            {activeTrack === 'CPNS'
              ? 'Materi Sering Keluar Tes CPNS (SKD & SKB)'
              : activeTrack === 'TOEFL'
                ? 'Materi Sering Keluar Tes TOEFL ITP & Strategi 2026'
                : 'Materi Sering Keluar: Tes CPNS & Tes TOEFL'}
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <span className="tag tag-pass mono">
            {totalMastered}/{trackScopedMaterials.length} Materi Dikuasai ({masteryPct}%)
          </span>
          <button
            type="button"
            className="btn btn-primary"
            disabled={unmasteredDrillIds.length === 0}
            onClick={() =>
              onStartExam({
                title: `Drill Materi Belum Dikuasai (${unmasteredDrillIds.length} Soal)`,
                mode: 'active',
                shuffleOptions: true,
                durationMin: Math.max(15, unmasteredDrillIds.length),
                questionIds: unmasteredDrillIds,
              })
            }
          >
            Latih Materi Belum Dikuasai ({unmasteredDrillIds.length} Soal)
          </button>
        </div>
      </div>

      {/* Track Switcher + Mastery Progress */}
      <div className="ledger-panel" style={{ marginBottom: '1.15rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            flexWrap: 'wrap',
            marginBottom: '0.65rem',
          }}
        >
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }} role="group" aria-label="Pilih kategori utama ujian">
            <button
              type="button"
              className={`btn btn-sm ${activeTrack === 'ALL' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => onSelectTrack('ALL')}
            >
              Semua Jalur ({ALL_MATERIALS.length})
            </button>
            <button
              type="button"
              className={`btn btn-sm ${activeTrack === 'CPNS' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => onSelectTrack('CPNS')}
            >
              Tes CPNS · SKD & SKB ({CPNS_HIGH_FREQ_MATERIALS.length})
            </button>
            <button
              type="button"
              className={`btn btn-sm ${activeTrack === 'TOEFL' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => onSelectTrack('TOEFL')}
            >
              Tes TOEFL · ITP & Strategi 2026 ({TOEFL_HIGH_FREQ_MATERIALS.length})
            </button>
          </div>
          <span className="mono" style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
            Progres: {totalMastered}/{trackScopedMaterials.length} ({masteryPct}%)
          </span>
        </div>
        <div className="mastery-track" role="progressbar" aria-valuenow={masteryPct} aria-valuemin={0} aria-valuemax={100}>
          <div className="mastery-fill" style={{ width: `${masteryPct}%` }} />
        </div>
      </div>

      {/* Official CPNS Blueprint Strip */}
      {showCpnsBlueprint && (
        <div style={{ marginBottom: '1.1rem' }}>
          <div className="section-kicker" style={{ marginBottom: '0.45rem' }}>
            Blueprint Resmi Tes CPNS (SKD 110 Soal / 100m · SKB CAT 100 Soal / 90m)
          </div>
          <div className="material-blueprint-grid">
            {OFFICIAL_BLUEPRINT_SUMMARY.map((item) => (
              <div key={item.code} className="ledger-panel material-blueprint-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                  <span className="tag tag-err">{item.code}</span>
                  <span className="mono" style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                    {item.questionCount}
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.94rem', marginBottom: '0.2rem' }}>
                  {item.title}
                </div>
                <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--accent-seal)', fontWeight: 600 }}>
                  {item.passingGrade}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)', marginTop: '0.25rem' }}>
                  {item.scoringRule} · {item.timeNote}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Official TOEFL ITP Blueprint Strip */}
      {showToeflBlueprint && (
        <div style={{ marginBottom: '1.25rem' }}>
          <div className="section-kicker" style={{ marginBottom: '0.45rem' }}>
            Blueprint Resmi Tes TOEFL ITP Level 1 ETS (140 Soal · 115 Menit · Skala 310–677)
          </div>
          <div className="material-blueprint-grid">
            {TOEFL_BLUEPRINT_SUMMARY.map((item) => (
              <div key={item.code} className="ledger-panel material-blueprint-card material-blueprint-toefl">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                  <span className="tag tag-toefl">{item.code}</span>
                  <span className="mono" style={{ fontSize: '0.8rem', fontWeight: 600 }}>
                    {item.questionCount}
                  </span>
                </div>
                <div style={{ fontWeight: 700, fontSize: '0.94rem', marginBottom: '0.2rem' }}>
                  {item.title}
                </div>
                <div className="mono" style={{ fontSize: '0.82rem', color: 'var(--status-pass)', fontWeight: 600 }}>
                  {item.passingGrade}
                </div>
                <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)', marginTop: '0.25rem' }}>
                  {item.scoringRule} · {item.timeNote}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filter Panel */}
      <div className="ledger-panel" style={{ marginBottom: '1.35rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            flexWrap: 'wrap',
            marginBottom: '0.8rem',
            paddingBottom: '0.75rem',
            borderBottom: '1px solid var(--border-hairline)',
          }}
        >
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }} role="group" aria-label="Filter kelompok materi">
            <button
              type="button"
              className={`btn btn-sm ${groupFilter === 'ALL' ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => applyGroupFilter('ALL')}
            >
              Semua Kelompok ({trackScopedMaterials.length})
            </button>
            {showCpnsBlueprint && (
              <>
                <button
                  type="button"
                  className={`btn btn-sm ${groupFilter === 'SKD' ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => applyGroupFilter('SKD')}
                >
                  CPNS · SKD (18)
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${groupFilter === 'SKB' ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => applyGroupFilter('SKB')}
                >
                  CPNS · SKB (6)
                </button>
              </>
            )}
            {showToeflBlueprint && (
              <button
                type="button"
                className={`btn btn-sm ${groupFilter === 'TOEFL' ? 'btn-primary' : 'btn-ghost'}`}
                onClick={() => applyGroupFilter('TOEFL')}
              >
                TOEFL ITP (12)
              </button>
            )}
          </div>

          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }} role="group" aria-label="Filter frekuensi">
            <button
              type="button"
              className={`btn btn-sm ${freqFilter === 'ALL' ? 'btn-ink' : 'btn-ghost'}`}
              onClick={() => setFreqFilter('ALL')}
            >
              Semua Prioritas
            </button>
            {(['WAJIB_KUASAI', 'SERING_KELUAR', 'LUMBUNG_POIN'] as FrequencyTier[]).map((f) => (
              <button
                key={f}
                type="button"
                className={`btn btn-sm ${freqFilter === f ? 'btn-ink' : 'btn-ghost'}`}
                onClick={() => setFreqFilter(f)}
              >
                {f === 'WAJIB_KUASAI'
                  ? 'Wajib Kuasai'
                  : f === 'SERING_KELUAR'
                    ? 'Sering Keluar'
                    : 'Lumbung Poin'}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }} role="group" aria-label="Filter subtes">
            <button
              type="button"
              className={`btn btn-sm ${categoryFilter === 'ALL' ? 'btn-ink' : 'btn-ghost'}`}
              onClick={() => setCategoryFilter('ALL')}
            >
              Semua Subtes
            </button>
            {visibleCategories.map((cat) => {
              const count = trackScopedMaterials.filter((m) => m.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  className={`btn btn-sm ${categoryFilter === cat ? 'btn-ink' : 'btn-ghost'}`}
                  onClick={() => setCategoryFilter(cat)}
                >
                  {CATEGORY_META[cat].short} ({count})
                </button>
              );
            })}
          </div>

          <div
            style={{
              display: 'flex',
              gap: '0.6rem',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              flex: '1 1 320px',
              justifyContent: 'flex-end',
            }}
          >
            <div className="field-group" style={{ marginBottom: 0, minWidth: '150px' }}>
              <label htmlFor="material-status-filter" className="field-label">
                Status Belajar
              </label>
              <select
                id="material-status-filter"
                className="input"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as 'ALL' | 'UNMASTERED' | 'MASTERED')}
              >
                <option value="ALL">Semua Status</option>
                <option value="UNMASTERED">Belum Dikuasai</option>
                <option value="MASTERED">Sudah Dikuasai</option>
              </select>
            </div>

            <div className="field-group" style={{ marginBottom: 0, minWidth: '220px', flex: '0 1 280px' }}>
              <label htmlFor="material-search" className="field-label">
                Cari materi
              </label>
              <input
                id="material-search"
                type="search"
                className="input"
                placeholder="Cari topik, pasal, atau rumus"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Materials Grid */}
      {visibleMaterials.length === 0 ? (
        <div className="state-box">
          <p style={{ fontWeight: 600, marginBottom: '0.3rem' }}>Tidak ada materi yang cocok dengan filter</p>
          <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
            Ubah kata kunci pencarian atau reset filter untuk melihat seluruh daftar materi CPNS & TOEFL.
          </p>
        </div>
      ) : (
        <div className="materials-grid">
          {visibleMaterials.map((mat) => {
            const freq = FREQUENCY_META[mat.frequency];
            const isMastered = masteredSet.has(mat.id);
            const matchedQuestions = materialMatches.get(mat.id) ?? [];
            const isToefl = (mat.track ?? 'CPNS') === 'TOEFL';

            return (
              <article
                key={mat.id}
                className={`material-card ${isMastered ? 'material-card-mastered' : ''}`}
              >
                <div className="material-card-top">
                  <div className="preset-meta-line" style={{ marginBottom: 0 }}>
                    <span>{isToefl ? 'TOEFL' : 'CPNS'} · {CATEGORY_META[mat.category].short}</span>
                    <span>·</span>
                    <span>{mat.estimatedShare}</span>
                    <span className={`tag ${freq.badgeClass}`}>
                      {mat.frequency === 'WAJIB_KUASAI'
                        ? 'Wajib kuasai'
                        : mat.frequency === 'SERING_KELUAR'
                          ? 'Sering keluar'
                          : 'Lumbung poin'}
                    </span>
                  </div>

                  <button
                    type="button"
                    className={`btn btn-sm ${isMastered ? 'btn-ink' : 'btn-ghost'}`}
                    onClick={() => toggleMastered(mat.id)}
                    aria-pressed={isMastered}
                  >
                    {isMastered ? 'Dikuasai' : 'Tandai dikuasai'}
                  </button>
                </div>

                <div style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                  {mat.subtopicTag} · {mat.frCoverage}
                </div>
                <h2 className="material-title">{mat.title}</h2>
                <p className="material-summary">{mat.summary}</p>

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
                    <div className="material-section-label" style={{ marginBottom: '4px' }}>
                      Rumus dan aturan cepat
                    </div>
                    {mat.formulasOrRules.map((rule, idx) => (
                      <div key={idx} className="mono" style={{ fontSize: '12px', lineHeight: 1.5 }}>
                        {rule}
                      </div>
                    ))}
                  </div>
                )}

                <div className="material-trap-grid">
                  <div className="material-trap-box">
                    <div className="material-mini-label" style={{ color: 'var(--status-err)' }}>
                      Jebakan soal
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>{mat.hotsTrap}</p>
                  </div>
                  <div className="material-strategy-box">
                    <div className="material-mini-label" style={{ color: 'var(--status-pass)' }}>
                      Trik cepat
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}>{mat.fastStrategy}</p>
                  </div>
                </div>

                <div className="material-card-footer">
                  <span className="mono" style={{ fontSize: '12px', color: 'var(--ink-muted)' }}>
                    {matchedQuestions.length} soal terkait di bank
                  </span>
                  <button
                    type="button"
                    className="btn btn-ink btn-sm"
                    disabled={matchedQuestions.length === 0}
                    onClick={() =>
                      onStartExam({
                        title: `Drill Materi: ${mat.subtopicTag} (${matchedQuestions.length} Soal)`,
                        mode: 'active',
                        shuffleOptions: true,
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
