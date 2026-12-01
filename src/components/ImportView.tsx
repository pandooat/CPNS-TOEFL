import { useRef, useState } from 'react';
import {
  parseFreeTextQuestions,
  parseUniversalFile,
  SAMPLE_TEMPLATES,
} from '../parsers/universalParser';
import type { ExamCategory, ImportReport, UniversalQuestion } from '../types/question';
import { CATEGORY_META } from '../utils/scoring';

interface ImportViewProps {
  onImportQuestions: (questions: UniversalQuestion[], replaceAll: boolean, startImmediately: boolean) => void;
}

function downloadTextFile(filename: string, content: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function ImportView({ onImportQuestions }: ImportViewProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [pasteText, setPasteText] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [report, setReport] = useState<ImportReport | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setErrorMsg(null);
    setSuccessMsg(null);
    setIsParsing(true);

    try {
      const allQuestions: UniversalQuestion[] = [];
      const allWarnings: string[] = [];
      const formats: string[] = [];
      const names: string[] = [];

      for (const file of Array.from(fileList)) {
        const res = await parseUniversalFile(file);
        allQuestions.push(...res.questions);
        allWarnings.push(...res.warnings.map((w) => `[${file.name}] ${w}`));
        formats.push(res.detectedFormat);
        names.push(file.name);
      }

      setReport({
        detectedFormat: Array.from(new Set(formats)).join(' + '),
        sourceName: names.join(', '),
        questions: allQuestions,
        warnings: allWarnings,
      });

      if (allQuestions.length === 0) {
        setErrorMsg(
          'File berhasil dibaca, tetapi tidak ditemukan pola soal yang dikenali. Cek format atau gunakan contoh templat di bawah.'
        );
      }
    } catch (err) {
      setReport(null);
      setErrorMsg(err instanceof Error ? err.message : 'Gagal membaca file soal.');
    } finally {
      setIsParsing(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleSmartPasteParse = () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    if (!pasteText.trim()) {
      setErrorMsg('Tempel teks soal, CSV, JSON, Aiken, GIFT, atau tabel Anki Cloze terlebih dahulu.');
      return;
    }
    try {
      const res = parseFreeTextQuestions(pasteText, 'Smart Paste', 'tempel-langsung.txt');
      setReport(res);
      if (res.questions.length === 0) {
        setErrorMsg(
          'Tidak ditemukan pola soal yang dapat diparsing. Pastikan soal memiliki opsi A./B. atau sintaks {{c1::...}} / JSON / CSV.'
        );
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Gagal memproses teks.');
    }
  };

  const updatePreviewQuestion = (id: string, patch: Partial<UniversalQuestion>) => {
    if (!report) return;
    setReport({
      ...report,
      questions: report.questions.map((q) => (q.id === id ? { ...q, ...patch } : q)),
    });
  };

  const removePreviewQuestion = (id: string) => {
    if (!report) return;
    setReport({
      ...report,
      questions: report.questions.filter((q) => q.id !== id),
    });
  };

  const commitImport = (replaceAll: boolean, startImmediately: boolean) => {
    if (!report || report.questions.length === 0) return;
    onImportQuestions(report.questions, replaceAll, startImmediately);
    setSuccessMsg(
      `${report.questions.length} soal dari ${report.sourceName} berhasil dimasukkan ke bank soal.`
    );
    if (!startImmediately) {
      setReport(null);
      setPasteText('');
    }
  };

  return (
    <div>
      <div className="section-header">
        <div>
          <div className="section-kicker">Parser Universal Lintas Format (100% Lokal di Browser)</div>
          <h1 className="page-title">Import Semua Format Bank Soal</h1>
        </div>
        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => downloadTextFile('template-soal-cpns.csv', SAMPLE_TEMPLATES.csv, 'text/csv')}
          >
            Unduh Templat CSV
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() =>
              downloadTextFile('template-soal-cpns.json', SAMPLE_TEMPLATES.json, 'application/json')
            }
          >
            Unduh Templat JSON
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => downloadTextFile('template-soal-cpns.txt', SAMPLE_TEMPLATES.txt)}
          >
            Unduh Templat TXT
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="alert-box alert-error" role="alert">
          <strong>Peringatan Parser:</strong> {errorMsg}
        </div>
      )}

      {successMsg && (
        <div className="alert-box alert-success" role="status">
          {successMsg}
        </div>
      )}

      <div className="import-grid">
        {/* Left Column: File Upload Dropzone + Smart Paste */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <section className="ledger-panel">
            <div className="section-kicker">Cara 1: Unggah File Dokumen</div>
            <h2 className="section-title" style={{ marginBottom: '0.85rem' }}>
              Seret atau Pilih File Soal
            </h2>

            <div
              className={`dropzone ${isDragging ? 'dragging' : ''}`}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                void handleFiles(e.dataTransfer.files);
              }}
            >
              <p style={{ fontWeight: 700, fontSize: '1rem' }}>
                {isParsing ? 'Sedang mengekstrak teks dan memetakan soal...' : 'Tarik file soal ke sini'}
              </p>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: '0.25rem' }}>
                Diproses langsung di browser tanpa mengirim file ke server luar.
              </p>

              <div className="format-pills" aria-label="Format yang didukung">
                {['.PDF', '.DOCX', '.XLSX', '.CSV', '.TSV', '.JSON', '.MD', '.TXT', 'Aiken', 'GIFT', 'Anki Cloze'].map(
                  (fmt) => (
                    <span key={fmt} className="tag">
                      {fmt}
                    </span>
                  )
                )}
              </div>

              <input
                ref={fileInputRef}
                id="universal-file-input"
                type="file"
                multiple
                accept=".pdf,.docx,.xlsx,.csv,.tsv,.json,.md,.txt,.gift,.aiken,.anki"
                style={{ display: 'none' }}
                onChange={(e) => void handleFiles(e.target.files)}
              />
              <button
                type="button"
                className="btn btn-primary"
                disabled={isParsing}
                onClick={() => fileInputRef.current?.click()}
              >
                {isParsing ? 'Memproses File...' : 'Pilih File dari Komputer'}
              </button>
            </div>
          </section>

          <section className="ledger-panel">
            <div className="section-kicker">Cara 2: Smart Paste Langsung</div>
            <h2 className="section-title" style={{ marginBottom: '0.5rem' }}>
              Tempel Teks Mentah dari PDF, Telegram, Word, atau Anki
            </h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginBottom: '0.8rem' }}>
              Mendukung soal bernomor (1. A. B. Kunci: C), kunci jawaban terpisah di bagian bawah,
              bobot TKP dalam kurung (5), CSV/TSV, JSON, Moodle GIFT, Aiken, serta tabel Anki Cloze.
            </p>

            <div className="field-group">
              <label htmlFor="smart-paste-area" className="field-label">
                Konten Soal Mentah
              </label>
              <textarea
                id="smart-paste-area"
                className="textarea mono"
                style={{ minHeight: '185px', fontSize: '0.82rem' }}
                placeholder="Tempel soal di sini atau klik salah satu contoh format di bawah..."
                value={pasteText}
                onChange={(e) => setPasteText(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap', marginBottom: '0.9rem' }}>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setPasteText(SAMPLE_TEMPLATES.txt)}
              >
                Muat Contoh TXT + TKP
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setPasteText(SAMPLE_TEMPLATES.csv)}
              >
                Muat Contoh CSV
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setPasteText(SAMPLE_TEMPLATES.anki)}
              >
                Muat Contoh Anki Cloze
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setPasteText(SAMPLE_TEMPLATES.json)}
              >
                Muat Contoh JSON
              </button>
            </div>

            <button type="button" className="btn btn-ink" onClick={handleSmartPasteParse}>
              Deteksi & Parse Teks Sekarang
            </button>
          </section>
        </div>

        {/* Right Column: Live Validation & Preview Workbench */}
        <section className="ledger-panel" aria-live="polite">
          <div className="section-kicker">Pratinjau & Validasi Sebelum Masuk Bank</div>
          <h2 className="section-title" style={{ marginBottom: '0.85rem' }}>
            Hasil Pembacaan Parser
          </h2>

          {isParsing ? (
            <div className="state-box">
              <p style={{ fontWeight: 600 }}>Sedang membaca dokumen...</p>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                Untuk PDF berukuran besar, ekstraksi halaman dapat memakan waktu beberapa detik.
              </p>
            </div>
          ) : !report ? (
            <div className="state-box">
              <p style={{ fontWeight: 600, marginBottom: '0.35rem' }}>Belum ada hasil pratinjau</p>
              <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                Unggah file atau klik tombol contoh format di sebelah kiri lalu tekan{' '}
                <strong>Deteksi & Parse Teks Sekarang</strong> untuk memeriksa hasil konversi soal.
              </p>
            </div>
          ) : (
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '0.5rem',
                  flexWrap: 'wrap',
                  marginBottom: '0.85rem',
                }}
              >
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  <span className="tag tag-pass">Format: {report.detectedFormat}</span>
                  <span className="tag">{report.questions.length} Soal Terbaca</span>
                </div>
                <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                  {report.sourceName}
                </span>
              </div>

              {report.warnings.length > 0 && (
                <div className="alert-box alert-warn">
                  <strong>Catatan Validasi ({report.warnings.length}):</strong>
                  <ul style={{ margin: '0.35rem 0 0', paddingLeft: '1.2rem' }}>
                    {report.warnings.slice(0, 5).map((w, i) => (
                      <li key={i}>{w}</li>
                    ))}
                  </ul>
                </div>
              )}

              {report.questions.length > 0 && (
                <>
                  <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => commitImport(false, true)}
                    >
                      Tambahkan & Langsung Latihan
                    </button>
                    <button
                      type="button"
                      className="btn btn-ink"
                      onClick={() => commitImport(false, false)}
                    >
                      Simpan ke Bank Soal
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost"
                      onClick={() => setReport(null)}
                    >
                      Batal
                    </button>
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '520px', overflowY: 'auto' }}>
                    {report.questions.map((q, idx) => (
                      <div
                        key={q.id}
                        style={{
                          padding: '0.85rem',
                          border: '1px solid var(--border-hairline)',
                          borderRadius: 'var(--radius-sm)',
                          background: 'var(--bg-paper)',
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '0.5rem',
                            marginBottom: '0.5rem',
                            flexWrap: 'wrap',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
                            <strong className="mono">#{idx + 1}</strong>
                            <select
                              aria-label={`Kategori soal ${idx + 1}`}
                              className="select"
                              style={{ width: 'auto', minHeight: '34px', padding: '0.2rem 0.5rem', fontSize: '0.8rem' }}
                              value={q.category}
                              onChange={(e) =>
                                updatePreviewQuestion(q.id, { category: e.target.value as ExamCategory })
                              }
                            >
                              {(Object.keys(CATEGORY_META) as ExamCategory[]).map((cat) => (
                                <option key={cat} value={cat}>
                                  {CATEGORY_META[cat].short}
                                </option>
                              ))}
                            </select>
                            {q.type !== 'cloze' && (
                              <select
                                aria-label={`Kunci jawaban soal ${idx + 1}`}
                                className="select"
                                style={{ width: 'auto', minHeight: '34px', padding: '0.2rem 0.5rem', fontSize: '0.8rem' }}
                                value={q.correctLabel ?? ''}
                                onChange={(e) =>
                                  updatePreviewQuestion(q.id, { correctLabel: e.target.value || undefined })
                                }
                              >
                                <option value="">Kunci: Belum</option>
                                {q.options.map((o) => (
                                  <option key={o.label} value={o.label}>
                                    Kunci: {o.label}
                                  </option>
                                ))}
                              </select>
                            )}
                            <span className="tag">{q.type === 'tkp_weighted' ? 'TKP 1-5' : q.type.toUpperCase()}</span>
                          </div>
                          <button
                            type="button"
                            className="btn btn-danger btn-sm"
                            onClick={() => removePreviewQuestion(q.id)}
                          >
                            Hapus
                          </button>
                        </div>

                        <p style={{ fontSize: '0.88rem', marginBottom: '0.4rem' }}>{q.prompt}</p>
                        {q.options.length > 0 && (
                          <div style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                            {q.options.map((o) => (
                              <span key={o.label} style={{ marginRight: '0.75rem', display: 'inline-block' }}>
                                <strong>{o.label}.</strong> {o.text}
                                {o.weight !== undefined ? ` (${o.weight})` : ''}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
