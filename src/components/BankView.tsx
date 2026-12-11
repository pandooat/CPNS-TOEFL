import { useEffect, useMemo, useState } from 'react';
import {
  exportQuestionsToAnkiTsv,
  exportQuestionsToCsv,
  exportQuestionsToJson,
} from '../parsers/universalParser';
import type {
  BloomLevel,
  CognitiveLevel,
  ExamCategory,
  ExamLaunchConfig,
  ExamTrack,
  UniversalQuestion,
} from '../types/question';
import {
  ALL_COGNITIVE_LEVELS,
  CATEGORY_META,
  LEVEL_META,
  getEffectiveLevel,
} from '../utils/scoring';
import { FormattedFormulaText } from './FormattedFormulaText';
import { TIU_2026_SOURCE_NAME } from '../data/tiu2026Expansion';

interface BankViewProps {
  activeTrack: ExamTrack;
  questions: UniversalQuestion[];
  onSaveQuestion: (question: UniversalQuestion) => void;
  onDeleteQuestion: (id: string) => void;
  onResetStarter: () => void;
  onStartExam: (config: ExamLaunchConfig) => void;
}

function triggerDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

const EMPTY_DRAFT: UniversalQuestion = {
  id: '',
  category: 'SKB_BPKP',
  subtopic: '',
  difficultyLevel: 'MOTS',
  bloomCode: 'C3',
  type: 'mcq',
  prompt: '',
  options: [
    { label: 'A', text: '' },
    { label: 'B', text: '' },
    { label: 'C', text: '' },
    { label: 'D', text: '' },
    { label: 'E', text: '' },
  ],
  correctLabel: 'A',
  fastTrick: '',
  explanation: '',
  sourceFormat: 'MANUAL',
  sourceName: 'Editor Bank Soal',
};

export function BankView({
  activeTrack,
  questions,
  onSaveQuestion,
  onDeleteQuestion,
  onResetStarter,
  onStartExam,
}: BankViewProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | ExamCategory>('ALL');
  const [selectedSet, setSelectedSet] = useState<'ALL' | '1' | '2' | '3' | '4' | '5' | 'TIU2026'>('ALL');
  const [selectedLevel, setSelectedLevel] = useState<'ALL' | CognitiveLevel>('ALL');
  const [editing, setEditing] = useState<UniversalQuestion | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmDeleteQId, setConfirmDeleteQId] = useState<string | null>(null);

  useEffect(() => {
    setSelectedCategory('ALL');
  }, [activeTrack]);

  useEffect(() => {
    if (!editing) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEditing(null);
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, [editing]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return questions.filter((item) => {
      if (activeTrack !== 'ALL' && CATEGORY_META[item.category].track !== activeTrack) return false;
      if (selectedCategory !== 'ALL' && item.category !== selectedCategory) return false;
      if (selectedSet === 'TIU2026') {
        if (item.sourceName !== TIU_2026_SOURCE_NAME && !item.id.startsWith('tiu2026-')) return false;
      } else if (selectedSet !== 'ALL' && String(item.examSet ?? '') !== selectedSet) {
        return false;
      }
      const lvl = getEffectiveLevel(item);
      if (selectedLevel !== 'ALL' && lvl.difficultyLevel !== selectedLevel) return false;
      if (!q) return true;
      return (
        item.prompt.toLowerCase().includes(q) ||
        item.subtopic.toLowerCase().includes(q) ||
        lvl.difficultyLevel.toLowerCase().includes(q) ||
        LEVEL_META[lvl.difficultyLevel].short.toLowerCase().includes(q) ||
        lvl.bloomCode.toLowerCase().includes(q) ||
        (item.patternName ?? '').toLowerCase().includes(q) ||
        (item.mnemonic ?? '').toLowerCase().includes(q) ||
        (item.frYear ?? '').toLowerCase().includes(q) ||
        (item.fastTrick ?? '').toLowerCase().includes(q) ||
        (item.sourceName ?? '').toLowerCase().includes(q)
      );
    });
  }, [questions, search, selectedCategory, selectedSet, selectedLevel]);

  const openCreateModal = () => {
    setFormError(null);
    setEditing({
      ...EMPTY_DRAFT,
      id: `manual-${Date.now()}`,
      options: EMPTY_DRAFT.options.map((o) => ({ ...o })),
    });
  };

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    if (!editing.prompt.trim()) {
      setFormError('Teks pertanyaan wajib diisi.');
      return;
    }
    if (editing.type !== 'cloze') {
      const filledOpts = editing.options.filter((o) => o.text.trim().length > 0);
      if (filledOpts.length < 2) {
        setFormError('Isi minimal 2 opsi jawaban untuk soal pilihan ganda.');
        return;
      }
      onSaveQuestion({
        ...editing,
        subtopic: editing.subtopic.trim() || 'Umum',
        options: filledOpts,
      });
    } else {
      const ans = (editing.clozeAnswers ?? []).filter(Boolean);
      if (ans.length === 0) {
        setFormError('Isi minimal 1 jawaban kunci untuk kartu Cloze.');
        return;
      }
      onSaveQuestion({
        ...editing,
        subtopic: editing.subtopic.trim() || 'Active Recall',
        options: [],
        clozeAnswers: ans,
      });
    }
    setEditing(null);
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-kicker">Kurasi & Ekspor Bank Soal</div>
          <h1 className="page-title">Bank Soal ({filtered.length} Ditampilkan)</h1>
        </div>
        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-primary btn-sm" onClick={openCreateModal}>
            + Tambah Soal Manual
          </button>
          <button
            type="button"
            className="btn btn-ink btn-sm"
            disabled={filtered.length === 0}
            onClick={() =>
              onStartExam({
                title:
                  selectedCategory === 'ALL'
                    ? 'Latihan Bank Soal Terfilter'
                    : `Latihan ${CATEGORY_META[selectedCategory].short}`,
                mode: 'active',
                durationMin: Math.max(10, filtered.length),
                questionIds: filtered.map((q) => q.id),
              })
            }
          >
            Latih Filter Ini ({filtered.length})
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            disabled={filtered.length === 0}
            onClick={() =>
              triggerDownload(
                'bank-soal-cpns-2026.json',
                exportQuestionsToJson(filtered),
                'application/json'
              )
            }
          >
            Ekspor JSON
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            disabled={filtered.length === 0}
            onClick={() =>
              triggerDownload('bank-soal-cpns-2026.csv', exportQuestionsToCsv(filtered), 'text/csv')
            }
          >
            Ekspor CSV
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            disabled={filtered.length === 0}
            onClick={() =>
              triggerDownload(
                'bank-soal-anki.tsv',
                exportQuestionsToAnkiTsv(filtered),
                'text/tab-separated-values'
              )
            }
          >
            Ekspor Anki TSV
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="ledger-panel" style={{ marginBottom: '1.25rem' }}>
        <div className="bank-filter-grid">
          <div className="field-group" style={{ marginBottom: 0 }}>
            <label htmlFor="bank-search" className="field-label">
              Cari Soal, Level, atau Trik Cepat
            </label>
            <input
              id="bank-search"
              name="bankSearch"
              type="search"
              autoComplete="off"
              className="input"
              placeholder="Contoh: HOTS, C5, SPIP, Benford, silogisme…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="field-group" style={{ marginBottom: 0 }}>
            <label htmlFor="bank-cat-filter" className="field-label">
              Filter Kategori
            </label>
            <select
              id="bank-cat-filter"
              className="select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as 'ALL' | ExamCategory)}
            >
              <option value="ALL">Semua Kategori ({questions.length})</option>
              {(Object.keys(CATEGORY_META) as ExamCategory[]).map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_META[cat].short} ({questions.filter((q) => q.category === cat).length})
                </option>
              ))}
            </select>
          </div>

          <div className="field-group" style={{ marginBottom: 0 }}>
            <label htmlFor="bank-set-filter" className="field-label">
              Filter Sesi
            </label>
            <select
              id="bank-set-filter"
              className="select"
              value={selectedSet}
              onChange={(e) =>
                setSelectedSet(e.target.value as 'ALL' | '1' | '2' | '3' | '4' | '5' | 'TIU2026')
              }
            >
              <option value="ALL">Semua Sesi</option>
              <option value="1">Sesi 1</option>
              <option value="2">Sesi 2</option>
              <option value="3">Sesi 3</option>
              <option value="4">Sesi 4 (SKD, SKB &amp; TOEFL)</option>
              <option value="5">Sesi 5 (SKD HOTS 2026)</option>
              <option value="TIU2026">Update TIU 2026 (30 Soal)</option>
            </select>
          </div>

          <div className="field-group" style={{ marginBottom: 0 }}>
            <label htmlFor="bank-level-filter" className="field-label">
              Filter Level
            </label>
            <select
              id="bank-level-filter"
              className="select"
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value as 'ALL' | CognitiveLevel)}
            >
              <option value="ALL">Semua Level</option>
              {ALL_COGNITIVE_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {LEVEL_META[lvl].short} ({LEVEL_META[lvl].bloomRange}) ·{' '}
                  {questions.filter((q) => getEffectiveLevel(q).difficultyLevel === lvl).length}
                </option>
              ))}
            </select>
          </div>

          {confirmReset ? (
            <div className="an-delete-confirm-group" role="group" aria-label="Konfirmasi reset bank soal">
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  onResetStarter();
                  setConfirmReset(false);
                }}
              >
                Yakin Reset?
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setConfirmReset(false)}
              >
                Batal
              </button>
            </div>
          ) : (
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmReset(true)}>
              Reset Bank Awal
            </button>
          )}
        </div>
      </div>

      {/* Table */}
      <section className="ledger-panel">
        {filtered.length === 0 ? (
          <div className="state-box">
            <p style={{ fontWeight: 600, marginBottom: '0.3rem' }}>Tidak ada soal yang cocok</p>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
              Ubah kata kunci pencarian, pilih kategori lain, atau tambah soal baru.
            </p>
          </div>
        ) : (
          <div className="table-wrap">
            <table className="ledger-table">
              <thead>
                <tr>
                  <th>Kategori</th>
                  <th>Pertanyaan & Trik Cepat</th>
                  <th>Kunci</th>
                  <th>Sumber</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((q) => {
                  const lvl = getEffectiveLevel(q);
                  const lvlMeta = LEVEL_META[lvl.difficultyLevel];
                  return (
                  <tr key={q.id}>
                    <td>
                      <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap' }}>
                        <span className="tag">{CATEGORY_META[q.category].short}</span>
                        {q.examSet ? (
                          <span className="tag">Sesi {q.examSet}</span>
                        ) : q.sourceName === TIU_2026_SOURCE_NAME || q.id.startsWith('tiu2026-') ? (
                          <span className="tag tag-lime">TIU 2026</span>
                        ) : null}
                        <span className={`tag ${lvlMeta.badgeClass}`} title={lvlMeta.description}>
                          {lvlMeta.short} · {lvl.bloomCode}
                        </span>
                      </div>
                      {q.frYear && (
                        <div style={{ marginTop: '0.25rem' }}>
                          <span className="tag tag-flag">{q.frYear}</span>
                        </div>
                      )}
                      <div style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)', marginTop: '0.25rem' }}>
                        {q.patternName ?? q.subtopic}
                      </div>
                    </td>
                    <td style={{ maxWidth: '540px' }}>
                      <div style={{ fontWeight: 500 }}>{q.prompt}</div>
                      {q.svgFigure && (
                        <div
                          className="bank-inline-svg"
                          dangerouslySetInnerHTML={{ __html: q.svgFigure }}
                        />
                      )}
                      {q.mnemonic && (
                        <div className="bank-inline-note bank-inline-mnemonic">
                          <strong>Mnemonik:</strong>{' '}
                          <FormattedFormulaText text={q.mnemonic} variant="inline" />
                        </div>
                      )}
                      {q.fastTrick && (
                        <div className="bank-inline-note bank-inline-trick">
                          <strong>Trik:</strong>{' '}
                          <FormattedFormulaText text={q.fastTrick} variant="inline" />
                        </div>
                      )}
                    </td>
                    <td className="mono">
                      <strong>
                        {q.type === 'cloze'
                          ? (q.clozeAnswers ?? []).join(' / ')
                          : q.correctLabel ?? '-'}
                      </strong>
                    </td>
                    <td>
                      <span className="tag">{q.sourceFormat ?? 'BANK'}</span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button
                          type="button"
                          className="btn btn-ghost btn-icon-only"
                          aria-label="Edit soal"
                          title="Edit soal"
                          onClick={() => {
                            setFormError(null);
                            setEditing({
                              ...q,
                              options:
                                q.options.length >= 2
                                  ? q.options.map((o) => ({ ...o }))
                                  : EMPTY_DRAFT.options.map((o) => ({ ...o })),
                            });
                          }}
                        >
                          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                          </svg>
                        </button>
                        {confirmDeleteQId === q.id ? (
                          <div className="an-delete-confirm-group" role="group" aria-label="Konfirmasi hapus soal">
                            <button
                              type="button"
                              className="btn btn-danger btn-sm"
                              onClick={() => {
                                onDeleteQuestion(q.id);
                                setConfirmDeleteQId(null);
                              }}
                            >
                              Hapus
                            </button>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => setConfirmDeleteQId(null)}
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            className="btn btn-danger btn-icon-only"
                            aria-label="Hapus soal"
                            title="Hapus soal"
                            onClick={() => setConfirmDeleteQId(q.id)}
                          >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                              <path d="M10 11v6M14 11v6" />
                              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                            </svg>
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Edit / Create Modal (Closable with Escape) */}
      {editing && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-question-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditing(null);
          }}
        >
          <div className="modal-dialog">
            <div className="section-header" style={{ marginBottom: '0.9rem' }}>
              <h2 id="modal-question-title" className="section-title">
                Editor Soal
              </h2>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditing(null)}>
                Tutup (Esc)
              </button>
            </div>

            {formError && (
              <div className="alert-box alert-error" role="alert">
                {formError}
              </div>
            )}

            <form onSubmit={handleModalSubmit}>
              <div className="modal-meta-grid">
                <div className="field-group">
                  <label htmlFor="ed-cat" className="field-label">
                    Kategori
                  </label>
                  <select
                    id="ed-cat"
                    className="select"
                    value={editing.category}
                    onChange={(e) =>
                      setEditing({ ...editing, category: e.target.value as ExamCategory })
                    }
                  >
                    {(Object.keys(CATEGORY_META) as ExamCategory[]).map((c) => (
                      <option key={c} value={c}>
                        {CATEGORY_META[c].short}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-group">
                  <label htmlFor="ed-type" className="field-label">
                    Tipe Soal
                  </label>
                  <select
                    id="ed-type"
                    className="select"
                    value={editing.type}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        type: e.target.value as UniversalQuestion['type'],
                      })
                    }
                  >
                    <option value="mcq">Pilihan Ganda (+5/0)</option>
                    <option value="tkp_weighted">TKP Bobot 1-5</option>
                    <option value="cloze">Anki Cloze / Isian</option>
                  </select>
                </div>

                <div className="field-group">
                  <label htmlFor="ed-subtopic" className="field-label">
                    Subtopik
                  </label>
                  <input
                    id="ed-subtopic"
                    className="input"
                    value={editing.subtopic}
                    onChange={(e) => setEditing({ ...editing, subtopic: e.target.value })}
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="ed-prompt" className="field-label">
                  Teks Pertanyaan {editing.type === 'cloze' ? '(gunakan {{c1::jawaban}})' : ''}
                </label>
                <textarea
                  id="ed-prompt"
                  className="textarea"
                  value={editing.prompt}
                  onChange={(e) => setEditing({ ...editing, prompt: e.target.value })}
                />
              </div>

              {editing.type === 'cloze' ? (
                <div className="field-group">
                  <label htmlFor="ed-cloze-ans" className="field-label">
                    Jawaban Benar (pisahkan alternatif dengan koma)
                  </label>
                  <input
                    id="ed-cloze-ans"
                    className="input"
                    value={(editing.clozeAnswers ?? []).join(', ')}
                    onChange={(e) =>
                      setEditing({
                        ...editing,
                        clozeAnswers: e.target.value
                          .split(',')
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                  />
                </div>
              ) : (
                <>
                  {editing.options.map((opt, idx) => (
                    <div
                      key={opt.label}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: editing.type === 'tkp_weighted' ? '1fr 90px' : '1fr',
                        gap: '0.5rem',
                        marginBottom: '0.5rem',
                      }}
                    >
                      <input
                        aria-label={`Opsi ${opt.label}`}
                        className="input"
                        placeholder={`Opsi ${opt.label}`}
                        value={opt.text}
                        onChange={(e) => {
                          const next = [...editing.options];
                          next[idx] = { ...next[idx], text: e.target.value };
                          setEditing({ ...editing, options: next });
                        }}
                      />
                      {editing.type === 'tkp_weighted' && (
                        <input
                          aria-label={`Bobot skor opsi ${opt.label}`}
                          type="number"
                          min={1}
                          max={5}
                          className="input mono"
                          placeholder="1-5"
                          value={opt.weight ?? ''}
                          onChange={(e) => {
                            const next = [...editing.options];
                            next[idx] = {
                              ...next[idx],
                              weight: e.target.value ? Number(e.target.value) : undefined,
                            };
                            setEditing({ ...editing, options: next });
                          }}
                        />
                      )}
                    </div>
                  ))}

                  <div className="field-group">
                    <label htmlFor="ed-correct" className="field-label">
                      Kunci Jawaban
                    </label>
                    <select
                      id="ed-correct"
                      className="select"
                      value={editing.correctLabel ?? 'A'}
                      onChange={(e) => setEditing({ ...editing, correctLabel: e.target.value })}
                    >
                      {editing.options.map((o) => (
                        <option key={o.label} value={o.label}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div className="field-group">
                  <label htmlFor="ed-level" className="field-label">
                    Level Kognitif
                  </label>
                  <select
                    id="ed-level"
                    className="select"
                    value={editing.difficultyLevel ?? getEffectiveLevel(editing).difficultyLevel}
                    onChange={(e) => {
                      const nextLevel = e.target.value as CognitiveLevel;
                      const defaultBloom: Record<CognitiveLevel, BloomLevel> = {
                        LOTS: 'C2',
                        MOTS: 'C3',
                        HOTS: 'C4',
                        HOTS_PLUS: 'C5',
                      };
                      setEditing({
                        ...editing,
                        difficultyLevel: nextLevel,
                        bloomCode: defaultBloom[nextLevel],
                      });
                    }}
                  >
                    {ALL_COGNITIVE_LEVELS.map((lvl) => (
                      <option key={lvl} value={lvl}>
                        {LEVEL_META[lvl].label} ({LEVEL_META[lvl].bloomRange})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="field-group">
                  <label htmlFor="ed-bloom" className="field-label">
                    Kode Bloom (C1-C6)
                  </label>
                  <select
                    id="ed-bloom"
                    className="select"
                    value={editing.bloomCode ?? getEffectiveLevel(editing).bloomCode}
                    onChange={(e) =>
                      setEditing({ ...editing, bloomCode: e.target.value as BloomLevel })
                    }
                  >
                    <option value="C1">C1 - Mengingat (LOTS)</option>
                    <option value="C2">C2 - Memahami (LOTS)</option>
                    <option value="C3">C3 - Menerapkan (MOTS)</option>
                    <option value="C4">C4 - Menganalisis (HOTS)</option>
                    <option value="C5">C5 - Mengevaluasi (HOTS+)</option>
                    <option value="C6">C6 - Mencipta / Sintesis (HOTS+)</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                <div className="field-group">
                  <label htmlFor="ed-pattern" className="field-label">
                    Nama Pola Soal
                  </label>
                  <input
                    id="ed-pattern"
                    className="input"
                    placeholder="Contoh: Pola Berpapasan / Pola 3E Audit"
                    value={editing.patternName ?? ''}
                    onChange={(e) => setEditing({ ...editing, patternName: e.target.value })}
                  />
                </div>
                <div className="field-group">
                  <label htmlFor="ed-fr" className="field-label">
                    Tahun FR / Rujukan
                  </label>
                  <input
                    id="ed-fr"
                    className="input"
                    placeholder="Contoh: FR 2023-2024"
                    value={editing.frYear ?? ''}
                    onChange={(e) => setEditing({ ...editing, frYear: e.target.value })}
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="ed-mnemonic" className="field-label">
                  Mnemonik / Jembatan Keledai
                </label>
                <input
                  id="ed-mnemonic"
                  className="input mono"
                  placeholder="Contoh: PAPASAN = TAMBAH -> t = J / (V1 + V2)"
                  value={editing.mnemonic ?? ''}
                  onChange={(e) => setEditing({ ...editing, mnemonic: e.target.value })}
                />
              </div>

              <div className="field-group">
                <label htmlFor="ed-trick" className="field-label">
                  Trik Cepat Menjawab
                </label>
                <input
                  id="ed-trick"
                  className="input"
                  value={editing.fastTrick ?? ''}
                  onChange={(e) => setEditing({ ...editing, fastTrick: e.target.value })}
                />
              </div>

              <div className="field-group">
                <label htmlFor="ed-exp" className="field-label">
                  Pembahasan
                </label>
                <textarea
                  id="ed-exp"
                  className="textarea"
                  style={{ minHeight: '76px' }}
                  value={editing.explanation ?? ''}
                  onChange={(e) => setEditing({ ...editing, explanation: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem' }}>
                <button type="button" className="btn btn-ghost" onClick={() => setEditing(null)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
