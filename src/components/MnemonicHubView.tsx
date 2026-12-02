import { useMemo, useState } from 'react';
import type { ExamCategory, ExamLaunchConfig, ExamTrack, UniversalQuestion } from '../types/question';
import { CATEGORY_META, LEVEL_META, getEffectiveLevel } from '../utils/scoring';
import { FormattedFormulaText } from './FormattedFormulaText';

interface MnemonicHubViewProps {
  activeTrack: ExamTrack;
  questions: UniversalQuestion[];
  onStartExam: (config: ExamLaunchConfig) => void;
}

interface MnemonicCluster {
  key: string;
  category: ExamCategory;
  patternName: string;
  mnemonic: string;
  frYears: string[];
  sampleTrick?: string;
  questions: UniversalQuestion[];
}

const FEATURED_CATEGORIES: ExamCategory[] = [
  'TWK',
  'TIU',
  'TKP',
  'SKB_BPKP',
  'SKB_KEMENKEU',
  'CAATS',
  'TOEFL_LISTENING',
  'TOEFL_STRUCTURE',
  'TOEFL_READING',
];

export function MnemonicHubView({ activeTrack, questions, onStartExam }: MnemonicHubViewProps) {
  const [activeCategory, setActiveCategory] = useState<'ALL' | ExamCategory>('ALL');
  const [onlyMulti, setOnlyMulti] = useState(false);
  const [search, setSearch] = useState('');

  const scopedQuestions = useMemo(() => {
    if (activeTrack === 'ALL') return questions;
    return questions.filter((q) => CATEGORY_META[q.category].track === activeTrack);
  }, [questions, activeTrack]);

  // Group questions by shared (category + mnemonic) so 1 mnemonic pattern holds multiple FR variations
  const allClusters = useMemo(() => {
    const map = new Map<string, MnemonicCluster>();

    for (const q of scopedQuestions) {
      if (!q.mnemonic && !q.fastTrick) continue;
      // Normalize group key by category + mnemonic (or patternName fallback)
      const normMnemonic = (q.mnemonic ?? '').trim().toLowerCase();
      const normPattern = (q.patternName ?? q.subtopic).trim().toLowerCase();
      const key = normMnemonic
        ? `${q.category}::mnem::${normMnemonic}`
        : `${q.category}::pat::${normPattern}`;

      const existing = map.get(key);
      if (existing) {
        existing.questions.push(q);
        if (q.frYear && !existing.frYears.includes(q.frYear)) {
          existing.frYears.push(q.frYear);
        }
        if (!existing.sampleTrick && q.fastTrick) {
          existing.sampleTrick = q.fastTrick;
        }
      } else {
        map.set(key, {
          key,
          category: q.category,
          patternName: q.patternName ?? q.subtopic,
          mnemonic: q.mnemonic ?? q.fastTrick ?? '',
          frYears: q.frYear ? [q.frYear] : [],
          sampleTrick: q.fastTrick,
          questions: [q],
        });
      }
    }

    // Sort: multi-variation clusters first (descending count), then by category order
    return Array.from(map.values()).sort((a, b) => {
      if (b.questions.length !== a.questions.length) {
        return b.questions.length - a.questions.length;
      }
      return a.category.localeCompare(b.category);
    });
  }, [scopedQuestions]);

  const multiCount = useMemo(
    () => allClusters.filter((c) => c.questions.length >= 2).length,
    [allClusters]
  );

  const visibleClusters = useMemo(() => {
    const query = search.trim().toLowerCase();
    return allClusters.filter((cluster) => {
      if (onlyMulti && cluster.questions.length < 2) return false;
      if (activeCategory !== 'ALL' && cluster.category !== activeCategory) return false;
      if (!query) return true;
      return (
        cluster.mnemonic.toLowerCase().includes(query) ||
        cluster.patternName.toLowerCase().includes(query) ||
        cluster.questions.some(
          (q) =>
            q.subtopic.toLowerCase().includes(query) ||
            q.prompt.toLowerCase().includes(query) ||
            (q.fastTrick ?? '').toLowerCase().includes(query)
        )
      );
    });
  }, [allClusters, onlyMulti, activeCategory, search]);

  const totalVisibleQuestions = useMemo(
    () => visibleClusters.reduce((sum, c) => sum + c.questions.length, 0),
    [visibleClusters]
  );

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-kicker">Klaster Pola FR 2021-2025 (1 Mnemonik = Banyak Variasi Soal)</div>
          <h1 className="page-title">Pola Soal & Mnemonik Terklaster</h1>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-primary"
            disabled={totalVisibleQuestions === 0}
            onClick={() =>
              onStartExam({
                title:
                  activeCategory === 'ALL'
                    ? `Drill Klaster Mnemonik (${totalVisibleQuestions} Soal)`
                    : `Drill Mnemonik ${CATEGORY_META[activeCategory].short} (${totalVisibleQuestions} Soal)`,
                mode: 'active',
                durationMin: Math.max(10, totalVisibleQuestions),
                questionIds: visibleClusters.flatMap((c) => c.questions.map((q) => q.id)),
              })
            }
          >
            Latih Semua Klaster ({totalVisibleQuestions} Soal)
          </button>
        </div>
      </div>

      {/* Filter Strip: Multi-variation toggle + Category + Search */}
      <div className="ledger-panel" style={{ marginBottom: '1.35rem' }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            flexWrap: 'wrap',
            marginBottom: '0.85rem',
            paddingBottom: '0.8rem',
            borderBottom: '1px solid var(--border-hairline)',
          }}
        >
          <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn btn-sm ${onlyMulti ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setOnlyMulti(true)}
            >
              Klaster Multi-Soal ({multiCount} Pola · ≥2 Variasi FR)
            </button>
            <button
              type="button"
              className={`btn btn-sm ${!onlyMulti ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => setOnlyMulti(false)}
            >
              Semua Pola ({allClusters.length} Pola)
            </button>
          </div>
          <span style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
            Menampilkan <strong className="mono">{visibleClusters.length}</strong> pola mnemonik (
            <strong className="mono">{totalVisibleQuestions}</strong> soal FR)
          </span>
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
          <div
            style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}
            role="group"
            aria-label="Filter kategori pola"
          >
            <button
              type="button"
              className={`btn btn-sm ${activeCategory === 'ALL' ? 'btn-ink' : 'btn-ghost'}`}
              onClick={() => setActiveCategory('ALL')}
            >
              Semua
            </button>
            {FEATURED_CATEGORIES.map((cat) => {
              const count = allClusters.filter(
                (c) => c.category === cat && (!onlyMulti || c.questions.length >= 2)
              ).length;
              return (
                <button
                  key={cat}
                  type="button"
                  className={`btn btn-sm ${activeCategory === cat ? 'btn-ink' : 'btn-ghost'}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {CATEGORY_META[cat].short} ({count})
                </button>
              );
            })}
          </div>

          <div className="field-group" style={{ marginBottom: 0, minWidth: '250px', flex: '0 1 320px' }}>
            <label htmlFor="mnemonic-search" className="field-label">
              Cari Mnemonik / Rumus / Variasi Soal
            </label>
            <input
              id="mnemonic-search"
              type="search"
              className="input"
              placeholder="Contoh: SPIP, PAPASAN, K-4, Wa-Wa-Ti-Ti, 27-34..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </div>

      {visibleClusters.length === 0 ? (
        <div className="state-box">
          <p style={{ fontWeight: 600, marginBottom: '0.3rem' }}>Tidak ada klaster pola yang cocok</p>
          <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
            Ubah kata kunci pencarian atau pilih tab Semua Pola untuk melihat seluruh katalog mnemonik.
          </p>
        </div>
      ) : (
        <div className="mnemonic-grid">
          {visibleClusters.map((cluster) => (
            <article key={cluster.key} className="mnemonic-card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.45rem',
                  flexWrap: 'wrap',
                  marginBottom: '0.55rem',
                }}
              >
                <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                  <span className="tag">{CATEGORY_META[cluster.category].short}</span>
                  <span
                    className={`tag ${cluster.questions.length >= 2 ? 'tag-pass' : ''}`}
                  >
                    {cluster.questions.length} Variasi Soal
                  </span>
                  {cluster.frYears[0] && (
                    <span className="tag tag-flag">{cluster.frYears[0]}</span>
                  )}
                </div>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() =>
                    onStartExam({
                      title: `Drill Pola: ${cluster.patternName} (${cluster.questions.length} Variasi)`,
                      mode: 'active',
                      durationMin: Math.max(5, cluster.questions.length * 2),
                      questionIds: cluster.questions.map((q) => q.id),
                    })
                  }
                >
                  Latih {cluster.questions.length} Variasi Ini
                </button>
              </div>

              <h2 className="mnemonic-pattern-title">{cluster.patternName}</h2>

              <div className="mnemonic-banner">
                <div className="mnemonic-banner-label">Jembatan Keledai · 1 Pola untuk Semua Variasi</div>
                <div className="mnemonic-banner-code">
                  <FormattedFormulaText text={cluster.mnemonic} variant="mnemonic" />
                </div>
              </div>

              {cluster.sampleTrick && (
                <div className="trick-callout" style={{ marginTop: '10px' }}>
                  <div className="callout-head">
                    <span>Inti Trik Cepat</span>
                  </div>
                  <FormattedFormulaText text={cluster.sampleTrick} variant="trick" />
                </div>
              )}

              {/* List all distinct FR variations belonging to this mnemonic */}
              <div className="variation-list">
                <div className="variation-list-title">
                  Variasi Soal FR yang Memakai Mnemonik Ini:
                </div>
                {cluster.questions.map((q, idx) => {
                  const lvl = getEffectiveLevel(q);
                  const lvlMeta = LEVEL_META[lvl.difficultyLevel];
                  return (
                  <div key={q.id} className="variation-row">
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'wrap' }}>
                        <strong className="mono" style={{ fontSize: '0.78rem', color: 'var(--accent-seal)' }}>
                          V{idx + 1} · {q.subtopic}
                        </strong>
                        <span className={`tag ${lvlMeta.badgeClass}`} style={{ fontSize: '0.68rem', padding: '0.05rem 0.4rem' }}>
                          {lvlMeta.short} · {lvl.bloomCode}
                        </span>
                      </div>
                      <p style={{ fontSize: '0.81rem', color: 'var(--ink-secondary)', marginTop: '0.12rem' }}>
                        {q.prompt.length > 118 ? `${q.prompt.slice(0, 118)}...` : q.prompt}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ flexShrink: 0 }}
                      onClick={() =>
                        onStartExam({
                          title: `Uji Variasi: ${q.subtopic}`,
                          mode: 'active',
                          durationMin: 4,
                          questionIds: [q.id],
                        })
                      }
                    >
                      Coba V{idx + 1}
                    </button>
                  </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
