import { useEffect, useMemo, useState } from 'react';
import {
  TIU_FAST_FORMULAS,
  TIU_FORMULA_GROUP_META,
  matchQuestionsForFormula,
  type TiuFormulaGroup,
} from '../data/tiuFastFormulas';
import {
  TOEFL_FAST_FORMULAS,
  TOEFL_FORMULA_GROUP_META,
  matchQuestionsForToeflFormula,
  type ToeflFormulaGroup,
} from '../data/toeflFastFormulas';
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

const TIU_FORMULA_GROUPS: TiuFormulaGroup[] = [
  'NUMERIK_HITUNG',
  'NUMERIK_CERITA',
  'VERBAL',
  'FIGURAL',
];

const TOEFL_FORMULA_GROUPS: ToeflFormulaGroup[] = [
  'TOEFL_LISTENING',
  'TOEFL_STRUCTURE',
  'TOEFL_READING',
];

type HubTab = 'tiu_formulas' | 'toefl_formulas' | 'clusters';

export function MnemonicHubView({ activeTrack, questions, onStartExam }: MnemonicHubViewProps) {
  const [activeTab, setActiveTab] = useState<HubTab>(() =>
    activeTrack === 'TOEFL' ? 'toefl_formulas' : 'tiu_formulas'
  );
  const [formulaGroup, setFormulaGroup] = useState<'ALL' | TiuFormulaGroup>('ALL');
  const [formulaSearch, setFormulaSearch] = useState('');

  const [toeflGroup, setToeflGroup] = useState<'ALL' | ToeflFormulaGroup>('ALL');
  const [toeflSearch, setToeflSearch] = useState('');

  const [activeCategory, setActiveCategory] = useState<'ALL' | ExamCategory>('ALL');
  const [onlyMulti, setOnlyMulti] = useState(false);
  const [search, setSearch] = useState('');

  // Auto-focus matching formula cheat-sheet when user switches global track (CPNS <-> TOEFL)
  useEffect(() => {
    if (activeTrack === 'TOEFL') {
      setActiveTab('toefl_formulas');
    } else if (activeTrack === 'CPNS' && activeTab === 'toefl_formulas') {
      setActiveTab('tiu_formulas');
    }
  }, [activeTrack]);

  // Precompute matched TIU questions per formula card
  const formulaMatches = useMemo(() => {
    const map = new Map<string, UniversalQuestion[]>();
    for (const card of TIU_FAST_FORMULAS) {
      map.set(card.id, matchQuestionsForFormula(card, questions));
    }
    return map;
  }, [questions]);

  const visibleFormulas = useMemo(() => {
    const q = formulaSearch.trim().toLowerCase();
    return TIU_FAST_FORMULAS.filter((card) => {
      if (formulaGroup !== 'ALL' && card.group !== formulaGroup) return false;
      if (!q) return true;
      return (
        card.title.toLowerCase().includes(q) ||
        card.formula.toLowerCase().includes(q) ||
        (card.subFormula ?? '').toLowerCase().includes(q) ||
        card.whenToUse.toLowerCase().includes(q) ||
        card.exampleProblem.toLowerCase().includes(q) ||
        card.trapWarning.toLowerCase().includes(q) ||
        card.matchKeywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [formulaGroup, formulaSearch]);

  const allVisibleFormulaQuestionIds = useMemo(() => {
    const seen = new Set<string>();
    const ids: string[] = [];
    for (const card of visibleFormulas) {
      for (const q of formulaMatches.get(card.id) ?? []) {
        if (!seen.has(q.id)) {
          seen.add(q.id);
          ids.push(q.id);
        }
      }
    }
    return ids.slice(0, 35);
  }, [visibleFormulas, formulaMatches]);

  // Precompute matched TOEFL questions per formula card
  const toeflFormulaMatches = useMemo(() => {
    const map = new Map<string, UniversalQuestion[]>();
    for (const card of TOEFL_FAST_FORMULAS) {
      map.set(card.id, matchQuestionsForToeflFormula(card, questions));
    }
    return map;
  }, [questions]);

  const visibleToeflFormulas = useMemo(() => {
    const q = toeflSearch.trim().toLowerCase();
    return TOEFL_FAST_FORMULAS.filter((card) => {
      if (toeflGroup !== 'ALL' && card.group !== toeflGroup) return false;
      if (!q) return true;
      return (
        card.title.toLowerCase().includes(q) ||
        card.formula.toLowerCase().includes(q) ||
        (card.subFormula ?? '').toLowerCase().includes(q) ||
        card.whenToUse.toLowerCase().includes(q) ||
        card.exampleProblem.toLowerCase().includes(q) ||
        card.exampleSteps.toLowerCase().includes(q) ||
        card.trapWarning.toLowerCase().includes(q) ||
        card.matchKeywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [toeflGroup, toeflSearch]);

  const allVisibleToeflQuestionIds = useMemo(() => {
    const seen = new Set<string>();
    const ids: string[] = [];
    for (const card of visibleToeflFormulas) {
      for (const q of toeflFormulaMatches.get(card.id) ?? []) {
        if (!seen.has(q.id)) {
          seen.add(q.id);
          ids.push(q.id);
        }
      }
    }
    return ids.slice(0, 35);
  }, [visibleToeflFormulas, toeflFormulaMatches]);

  const scopedQuestions = useMemo(() => {
    if (activeTrack === 'ALL') return questions;
    return questions.filter((q) => CATEGORY_META[q.category].track === activeTrack);
  }, [questions, activeTrack]);

  // Group questions by shared (category + mnemonic) so 1 mnemonic pattern holds multiple FR variations
  const allClusters = useMemo(() => {
    const map = new Map<string, MnemonicCluster>();

    for (const q of scopedQuestions) {
      if (!q.mnemonic && !q.fastTrick) continue;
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
          <div className="section-kicker">
            Bank Rumus Cepat TIU 2026, TOEFL ITP (Listening · Structure · Reading) &amp; Klaster Mnemonik
          </div>
          <h1 className="page-title">Rumus Cepat &amp; Pola Mnemonik</h1>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {activeTab === 'tiu_formulas' ? (
            <button
              type="button"
              className="btn btn-primary"
              disabled={allVisibleFormulaQuestionIds.length === 0}
              onClick={() =>
                onStartExam({
                  title:
                    formulaGroup === 'ALL'
                      ? `Drill Rumus Cepat TIU 2026 (${allVisibleFormulaQuestionIds.length} Soal)`
                      : `Drill TIU · ${TIU_FORMULA_GROUP_META[formulaGroup].short} (${allVisibleFormulaQuestionIds.length} Soal)`,
                  mode: 'active',
                  shuffleOptions: true,
                  durationMin: Math.max(15, allVisibleFormulaQuestionIds.length),
                  questionIds: allVisibleFormulaQuestionIds,
                })
              }
            >
              Latih Soal Rumus TIU ({allVisibleFormulaQuestionIds.length} Soal)
            </button>
          ) : activeTab === 'toefl_formulas' ? (
            <button
              type="button"
              className="btn btn-primary"
              disabled={allVisibleToeflQuestionIds.length === 0}
              onClick={() =>
                onStartExam({
                  title:
                    toeflGroup === 'ALL'
                      ? `Drill Rumus Cepat TOEFL ITP (${allVisibleToeflQuestionIds.length} Soal)`
                      : `Drill TOEFL ${TOEFL_FORMULA_GROUP_META[toeflGroup].short} (${allVisibleToeflQuestionIds.length} Soal)`,
                  mode: 'active',
                  shuffleOptions: false,
                  durationMin: Math.max(15, allVisibleToeflQuestionIds.length),
                  questionIds: allVisibleToeflQuestionIds,
                })
              }
            >
              Latih Soal Rumus TOEFL ({allVisibleToeflQuestionIds.length} Soal)
            </button>
          ) : (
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
          )}
        </div>
      </div>

      {/* Primary View Switcher: TIU Fast Formulas vs TOEFL ITP Fast Formulas vs All-Subtest Clusters */}
      <div className="tiu-formula-mode-tabs" role="tablist" aria-label="Pilih tampilan rumus cepat">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'tiu_formulas'}
          className={`tiu-formula-mode-tab ${activeTab === 'tiu_formulas' ? 'active' : ''}`}
          onClick={() => setActiveTab('tiu_formulas')}
        >
          <span>Kartu Rumus Cepat TIU 2026</span>
          <span className="tag tag-blue mono">{TIU_FAST_FORMULAS.length} Rumus</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'toefl_formulas'}
          className={`tiu-formula-mode-tab ${activeTab === 'toefl_formulas' ? 'active' : ''}`}
          onClick={() => setActiveTab('toefl_formulas')}
        >
          <span>Kartu Rumus Cepat TOEFL ITP</span>
          <span className="tag tag-pass mono">{TOEFL_FAST_FORMULAS.length} Rumus</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'clusters'}
          className={`tiu-formula-mode-tab ${activeTab === 'clusters' ? 'active' : ''}`}
          onClick={() => setActiveTab('clusters')}
        >
          <span>Klaster Pola &amp; Mnemonik Semua Subtes</span>
          <span className="tag mono">{allClusters.length} Pola</span>
        </button>
      </div>

      {activeTab === 'tiu_formulas' ? (
        <>
          <div className="ledger-panel" style={{ marginBottom: '1.35rem' }}>
            <div className="tiu-formula-filter-top">
              <div
                style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}
                role="group"
                aria-label="Filter kelompok rumus TIU"
              >
                <button
                  type="button"
                  className={`btn btn-sm ${formulaGroup === 'ALL' ? 'btn-ink' : 'btn-ghost'}`}
                  onClick={() => setFormulaGroup('ALL')}
                >
                  Semua TIU ({TIU_FAST_FORMULAS.length})
                </button>
                {TIU_FORMULA_GROUPS.map((grp) => {
                  const count = TIU_FAST_FORMULAS.filter((f) => f.group === grp).length;
                  return (
                    <button
                      key={grp}
                      type="button"
                      className={`btn btn-sm ${formulaGroup === grp ? 'btn-ink' : 'btn-ghost'}`}
                      onClick={() => setFormulaGroup(grp)}
                    >
                      {TIU_FORMULA_GROUP_META[grp].short} ({count})
                    </button>
                  );
                })}
              </div>

              <div className="field-group" style={{ marginBottom: 0, minWidth: '240px', flex: '0 1 320px' }}>
                <label htmlFor="tiu-formula-search" className="field-label">
                  Cari Rumus Cepat TIU
                </label>
                <input
                  id="tiu-formula-search"
                  type="search"
                  name="tiuFormulaSearch"
                  autoComplete="off"
                  className="input"
                  placeholder="Contoh: diskon, 3 variabel, jungkat, venn, matriks…"
                  value={formulaSearch}
                  onChange={(e) => setFormulaSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="tiu-formula-filter-note">
              Menampilkan <strong className="mono">{visibleFormulas.length}</strong> dari{' '}
              <strong className="mono">{TIU_FAST_FORMULAS.length}</strong> kartu rumus TIU siap pakai — lengkap dengan contoh hitung 10 detik, jebakan soal, dan tombol latihan langsung.
            </div>
          </div>

          {visibleFormulas.length === 0 ? (
            <div className="state-box">
              <p style={{ fontWeight: 600, marginBottom: '0.3rem' }}>Tidak ada rumus TIU yang cocok</p>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                Ubah kata kunci pencarian atau pilih tab Semua TIU untuk melihat seluruh 20 kartu rumus cepat.
              </p>
            </div>
          ) : (
            <div className="tiu-formula-grid">
              {visibleFormulas.map((card) => {
                const matched = formulaMatches.get(card.id) ?? [];
                const grpMeta = TIU_FORMULA_GROUP_META[card.group];
                return (
                  <article key={card.id} className="tiu-formula-card">
                    <div className="tiu-formula-card-head">
                      <div className="tiu-formula-badges">
                        <span className="tag tag-blue">{grpMeta.short}</span>
                        <span className="tag tag-flag">{card.badge}</span>
                        <span className="tag tag-pass mono">{card.targetTime}</span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        disabled={matched.length === 0}
                        onClick={() =>
                          onStartExam({
                            title: `Drill Rumus: ${card.title} (${matched.length} Soal)`,
                            mode: 'active',
                            shuffleOptions: true,
                            durationMin: Math.max(8, matched.length),
                            questionIds: matched.map((q) => q.id),
                          })
                        }
                      >
                        Latih {matched.length} Soal
                      </button>
                    </div>

                    <h2 className="tiu-formula-title">{card.title}</h2>
                    <p className="tiu-formula-when">{card.whenToUse}</p>

                    <div className="tiu-formula-box">
                      <div className="tiu-formula-box-label">Rumus / Pola Inti</div>
                      <div className="tiu-formula-main mono">
                        <FormattedFormulaText text={card.formula} variant="mnemonic" />
                      </div>
                      {card.subFormula && (
                        <div className="tiu-formula-sub mono">
                          <FormattedFormulaText text={card.subFormula} variant="inline" />
                        </div>
                      )}
                    </div>

                    <div className="tiu-formula-example">
                      <div className="tiu-formula-ex-label">Contoh Penerapan Cepat</div>
                      <div className="tiu-formula-ex-q">{card.exampleProblem}</div>
                      <div className="tiu-formula-ex-steps">
                        <FormattedFormulaText text={card.exampleSteps} variant="trick" />
                      </div>
                      <div className="tiu-formula-ex-ans">
                        <span>Hasil:</span>
                        <strong className="mono">{card.exampleAnswer}</strong>
                      </div>
                    </div>

                    <div className="tiu-formula-trap">
                      <strong>Jebakan:</strong> {card.trapWarning}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      ) : activeTab === 'toefl_formulas' ? (
        <>
          <div className="ledger-panel" style={{ marginBottom: '1.35rem' }}>
            <div className="tiu-formula-filter-top">
              <div
                style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}
                role="group"
                aria-label="Filter section rumus TOEFL ITP"
              >
                <button
                  type="button"
                  className={`btn btn-sm ${toeflGroup === 'ALL' ? 'btn-ink' : 'btn-ghost'}`}
                  onClick={() => setToeflGroup('ALL')}
                >
                  Semua TOEFL ({TOEFL_FAST_FORMULAS.length})
                </button>
                {TOEFL_FORMULA_GROUPS.map((grp) => {
                  const count = TOEFL_FAST_FORMULAS.filter((f) => f.group === grp).length;
                  return (
                    <button
                      key={grp}
                      type="button"
                      className={`btn btn-sm ${toeflGroup === grp ? 'btn-ink' : 'btn-ghost'}`}
                      onClick={() => setToeflGroup(grp)}
                    >
                      {TOEFL_FORMULA_GROUP_META[grp].short} ({count})
                    </button>
                  );
                })}
              </div>

              <div className="field-group" style={{ marginBottom: 0, minWidth: '240px', flex: '0 1 320px' }}>
                <label htmlFor="toefl-formula-search" className="field-label">
                  Cari Rumus Cepat TOEFL ITP
                </label>
                <input
                  id="toefl-formula-search"
                  type="search"
                  name="toeflFormulaSearch"
                  autoComplete="off"
                  className="input"
                  placeholder="Contoh: inversion, appositive, idiom, except, pronoun…"
                  value={toeflSearch}
                  onChange={(e) => setToeflSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="tiu-formula-filter-note">
              Menampilkan <strong className="mono">{visibleToeflFormulas.length}</strong> dari{' '}
              <strong className="mono">{TOEFL_FAST_FORMULAS.length}</strong> kartu rumus cepat ETS TOEFL ITP — mencakup <strong>Listening (Part A/B/C)</strong>, <strong>Structure &amp; Written Expression</strong>, dan <strong>Reading Comprehension</strong> untuk target skor 550–600+.
            </div>
          </div>

          {visibleToeflFormulas.length === 0 ? (
            <div className="state-box">
              <p style={{ fontWeight: 600, marginBottom: '0.3rem' }}>Tidak ada rumus TOEFL yang cocok</p>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                Ubah kata kunci pencarian atau pilih tab Semua TOEFL untuk melihat seluruh 18 kartu rumus cepat.
              </p>
            </div>
          ) : (
            <div className="tiu-formula-grid">
              {visibleToeflFormulas.map((card) => {
                const matched = toeflFormulaMatches.get(card.id) ?? [];
                const grpMeta = TOEFL_FORMULA_GROUP_META[card.group];
                return (
                  <article key={card.id} className="tiu-formula-card">
                    <div className="tiu-formula-card-head">
                      <div className="tiu-formula-badges">
                        <span className="tag tag-blue">{grpMeta.short}</span>
                        <span className="tag tag-flag">{card.badge}</span>
                        <span className="tag tag-pass mono">{card.targetTime}</span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        disabled={matched.length === 0}
                        onClick={() =>
                          onStartExam({
                            title: `Drill TOEFL: ${card.title} (${matched.length} Soal)`,
                            mode: 'active',
                            shuffleOptions: false,
                            durationMin: Math.max(8, matched.length),
                            questionIds: matched.map((q) => q.id),
                          })
                        }
                      >
                        Latih {matched.length} Soal
                      </button>
                    </div>

                    <h2 className="tiu-formula-title">{card.title}</h2>
                    <p className="tiu-formula-when">{card.whenToUse}</p>

                    <div className="tiu-formula-box">
                      <div className="tiu-formula-box-label">Rumus / Pola ETS</div>
                      <div className="tiu-formula-main mono">
                        <FormattedFormulaText text={card.formula} variant="mnemonic" />
                      </div>
                      {card.subFormula && (
                        <div className="tiu-formula-sub mono">
                          <FormattedFormulaText text={card.subFormula} variant="inline" />
                        </div>
                      )}
                    </div>

                    <div className="tiu-formula-example">
                      <div className="tiu-formula-ex-label">Contoh Penerapan Cepat</div>
                      <div className="tiu-formula-ex-q">{card.exampleProblem}</div>
                      <div className="tiu-formula-ex-steps">
                        <FormattedFormulaText text={card.exampleSteps} variant="trick" />
                      </div>
                      <div className="tiu-formula-ex-ans">
                        <span>Kunci:</span>
                        <strong className="mono">{card.exampleAnswer}</strong>
                      </div>
                    </div>

                    <div className="tiu-formula-trap">
                      <strong>Jebakan ETS:</strong> {card.trapWarning}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </>
      ) : (
        <>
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
                  name="mnemonicSearch"
                  autoComplete="off"
                  placeholder="Contoh: SPIP, PAPASAN, K-4, Wa-Wa-Ti-Ti, 27-34…"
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
                              <span
                                className={`tag ${lvlMeta.badgeClass}`}
                                style={{ fontSize: '0.68rem', padding: '0.05rem 0.4rem' }}
                              >
                                {lvlMeta.short} · {lvl.bloomCode}
                              </span>
                            </div>
                            <p style={{ fontSize: '0.81rem', color: 'var(--ink-secondary)', marginTop: '0.12rem' }}>
                              {q.prompt.length > 118 ? `${q.prompt.slice(0, 118)}…` : q.prompt}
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
        </>
      )}
    </div>
  );
}
