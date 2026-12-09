import { useEffect, useMemo, useState } from 'react';
import type {
  ExamCategory,
  ExamLaunchConfig,
  ExamSessionResult,
  PerQuestionTimerConfig,
  UniversalQuestion,
} from '../types/question';
import type { ActiveExamDraft } from '../utils/examDraft';
import { summarizePackageAttempts } from '../utils/analyticsEngine';
import {
  buildSessionTimerConfig,
  formatPerQuestionTimerSummary,
  loadPerQuestionTimerPrefs,
  savePerQuestionTimerPrefs,
} from '../utils/perQuestionTimer';
import { classifyQuestionSubtest, getAnsweredQuestionIds } from '../utils/practiceTaxonomy';
import { CATEGORY_META } from '../utils/scoring';
import { PerQuestionTimerSetup } from './PerQuestionTimerSetup';

interface ExamLaunchConfirmModalProps {
  config: ExamLaunchConfig | null;
  questions: UniversalQuestion[];
  sessions: ExamSessionResult[];
  activeDraft: ActiveExamDraft | null;
  onCancel: () => void;
  onConfirm: (config: ExamLaunchConfig) => void;
  onResumeExistingDraft?: () => void;
}

export function ExamLaunchConfirmModal({
  config,
  questions,
  sessions,
  activeDraft,
  onCancel,
  onConfirm,
  onResumeExistingDraft,
}: ExamLaunchConfirmModalProps) {
  const [timerConfig, setTimerConfig] = useState<PerQuestionTimerConfig>(() =>
    loadPerQuestionTimerPrefs()
  );

  useEffect(() => {
    if (!config) return;
    const saved = loadPerQuestionTimerPrefs();
    if (config.perQuestionTimer) {
      setTimerConfig({
        enabled: config.perQuestionTimer.enabled,
        defaultSec: config.perQuestionTimer.defaultSec,
        byCategory: {
          ...(saved.byCategory ?? {}),
          ...(config.perQuestionTimer.byCategory ?? {}),
        },
      });
    } else {
      setTimerConfig(saved);
    }
  }, [config]);

  const handleTimerChange = (next: PerQuestionTimerConfig) => {
    setTimerConfig(next);
    savePerQuestionTimerPrefs(next);
  };
  useEffect(() => {
    if (!config) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [config, onCancel]);

  const summary = useMemo(() => {
    if (!config) return null;

    const byId = new Map<string, UniversalQuestion>();
    for (const q of questions) byId.set(q.id, q);

    const resolved: UniversalQuestion[] = [];
    for (const id of config.questionIds) {
      const q = byId.get(id);
      if (q) resolved.push(q);
    }

    const totalQuestions = resolved.length > 0 ? resolved.length : config.questionIds.length;

    // Count per category
    const catMap = new Map<ExamCategory, number>();
    for (const q of resolved) {
      catMap.set(q.category, (catMap.get(q.category) ?? 0) + 1);
    }
    const categoryBreakdown = Array.from(catMap.entries()).map(([cat, count]) => ({
      category: cat,
      shortLabel: CATEGORY_META[cat]?.short ?? cat,
      count,
    }));

    // Count per sub-topic
    const subMap = new Map<string, { label: string; category: string; count: number }>();
    for (const q of resolved) {
      const bucket = classifyQuestionSubtest(q);
      const key = bucket.id;
      const cur = subMap.get(key);
      if (cur) {
        cur.count += 1;
      } else {
        subMap.set(key, {
          label: bucket.label,
          category: CATEGORY_META[q.category]?.short ?? q.category,
          count: 1,
        });
      }
    }
    const subtopicBreakdown = Array.from(subMap.values()).sort((a, b) => b.count - a.count);

    // Unseen question count
    const seenIds = getAnsweredQuestionIds(sessions);
    const unseenCount = resolved.filter((q) => !seenIds.has(q.id)).length;

    const isOfficialTryout = Boolean(config.officialType);
    const isCatMode = config.mode === 'cat';
    const isToefl =
      config.officialType === 'toefl_real' ||
      (categoryBreakdown.length > 0 &&
        categoryBreakdown.every((c) => CATEGORY_META[c.category]?.track === 'TOEFL'));
    const isSkdOfficial = config.officialType === 'skd_real';
    const isTkpOnly = categoryBreakdown.length === 1 && categoryBreakdown[0]?.category === 'TKP';

    const packageStats =
      config.officialType && config.examSet
        ? summarizePackageAttempts(sessions, config.officialType, config.examSet)
        : null;

    const avgSecPerQuestion =
      totalQuestions > 0 ? Math.round((config.durationMin * 60) / totalQuestions) : 0;

    // Scoring info
    let scoringTitle = 'Skala BKN (+5 / TKP 1–5)';
    let scoringHint = 'TWK/TIU benar +5, TKP bobot 1–5 · Tanpa pengurangan nilai';
    if (isToefl) {
      scoringTitle = 'Skala ETS 310–677';
      scoringHint = 'Konversi resmi Listening · Structure · Reading + CEFR';
    } else if (isSkdOfficial) {
      scoringTitle = 'PG: TWK 65 · TIU 80 · TKP 166';
      scoringHint = 'Maksimal 550 · Wajib penuhi ketiga ambang batas';
    } else if (isTkpOnly) {
      scoringTitle = 'Bobot Berjenjang 1–5';
      scoringHint = 'Setiap opsi memiliki skor 1 sampai 5 poin';
    } else if (config.officialType === 'skb_real') {
      scoringTitle = 'Benar +5 · Salah 0';
      scoringHint = 'Skor maksimum 500 · Pembobotan SKB instansi';
    }

    // Ranking / attempt status
    let rankTitle = 'Latihan Mandiri';
    let rankHint = 'Tidak memengaruhi peringkat Leaderboard Nasional';
    let rankTone: 'lime' | 'blue' | 'neutral' = 'neutral';

    if (isOfficialTryout && isCatMode) {
      if (!packageStats || packageStats.totalAttempts === 0) {
        rankTitle = 'Masuk Leaderboard (Ke-1)';
        rankHint = 'Percobaan ke-1 Mode CAT dicatat sebagai skor resmi nasional';
        rankTone = 'lime';
      } else {
        rankTitle = `Percobaan ke-${packageStats.totalAttempts + 1}`;
        rankHint = `Peringkat tetap pakai Ke-1 (${packageStats.firstScore}); sesi ini perbarui Skor Terbaik`;
        rankTone = 'blue';
      }
    } else if (isOfficialTryout && !isCatMode) {
      rankTitle = 'Mode Belajar Paket Resmi';
      rankHint = 'Pembahasan langsung per soal · Gunakan Mode CAT untuk masuk Leaderboard';
      rankTone = 'neutral';
    }

    // Context-aware rules
    const rules: string[] = [];
    if (isCatMode) {
      rules.push(
        `Timer ${config.durationMin} menit berjalan mundur otomatis (rata-rata ~${avgSecPerQuestion} detik/soal) dan ujian tersubmit otomatis saat waktu habis.`
      );
      if (isOfficialTryout) {
        rules.push(
          packageStats && packageStats.totalAttempts > 0
            ? `Kamu sudah mengerjakan paket ini ${packageStats.totalAttempts}× (Skor terbaik: ${packageStats.bestScore} pada percobaan ke-${packageStats.bestAttemptNumber}).`
            : 'Percobaan pertama dalam Mode CAT akan menentukan posisi resmimu di Leaderboard Nasional Tryout Akbar.'
        );
      }
      rules.push(
        'Kamu bisa menandai soal Ragu-Ragu, melompat antar nomor lewat navigasi, dan progres tersimpan otomatis jika tab tertutup.'
      );
    } else {
      rules.push(
        'Pembahasan lengkap, kunci jawaban, dan strategi cepat langsung muncul setiap kali kamu menjawab soal.'
      );
      rules.push(
        `Estimasi durasi ${config.durationMin} menit bersifat panduan ritme (~${avgSecPerQuestion} detik/soal) agar tetap terbiasa dengan tempo ujian.`
      );
      rules.push(
        'Hasil latihan tetap masuk ke Analisis Sub-Materi & Kalender Belajar 30 hari untuk memetakan topik lemahmu.'
      );
    }

    if (isToefl) {
      rules.push(
        'Pastikan volume audio/speaker aktif untuk memutar soal Section 1 Listening Comprehension.'
      );
    }

    const subtitle = isOfficialTryout
      ? isToefl
        ? 'Simulasi TOEFL ITP Prediction berstandar ETS (Listening, Structure & Written Expression, Reading).'
        : config.officialType === 'skb_real'
          ? 'Simulasi SKB CPNS 2026 bidang audit, keuangan negara, dan CAATs.'
          : 'Simulasi CAT BKN resmi sesuai kisi-kisi KepmenPANRB 2026.'
      : 'Periksa ringkasan kategori, jumlah soal, dan mode pengerjaan sebelum latihan dimulai.';

    return {
      totalQuestions,
      categoryBreakdown,
      subtopicBreakdown,
      unseenCount,
      isOfficialTryout,
      isCatMode,
      avgSecPerQuestion,
      scoringTitle,
      scoringHint,
      rankTitle,
      rankHint,
      rankTone,
      rules,
      subtitle,
    };
  }, [config, questions, sessions]);

  if (!config || !summary) return null;

  const sessionCategories = summary.categoryBreakdown.map((item) => item.category);
  const timerSummaryText = formatPerQuestionTimerSummary(
    timerConfig,
    sessionCategories,
    (cat) => CATEGORY_META[cat]?.short ?? cat
  );

  const visibleSubtopics = summary.subtopicBreakdown.slice(0, 8);
  const remainingSubtopics = Math.max(0, summary.subtopicBreakdown.length - visibleSubtopics.length);

  return (
    <div
      className="lu-modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div
        className="lu-modal-card lu-confirm-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="exam-confirm-title"
      >
        <div className="lu-modal-head">
          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '8px' }}>
              <span className={`tag ${summary.isOfficialTryout ? 'tag-lime' : 'tag-blue'}`}>
                {summary.isOfficialTryout ? 'Tryout Akbar Resmi' : 'Konfirmasi Latihan'}
              </span>
              <span className={`tag ${summary.isCatMode ? 'tag-blue' : 'tag-pass'}`}>
                {summary.isCatMode ? 'Mode CAT · Timer Ketat' : 'Langsung Pembahasan'}
              </span>
              {config.examSet && (
                <span className="tag mono">Sesi {config.examSet}</span>
              )}
              <span className="tag">
                {config.shuffleOptions ? 'Opsi A–E Diacak' : 'Urutan Opsi Standar'}
              </span>
            </div>
            <h2 id="exam-confirm-title" className="lu-confirm-title">
              {config.title}
            </h2>
            <p className="lu-confirm-sub">{summary.subtitle}</p>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{ flexShrink: 0, whiteSpace: 'nowrap' }}
            onClick={onCancel}
            aria-label="Tutup konfirmasi"
          >
            Tutup
          </button>
        </div>

        {/* 4-Box Summary Grid */}
        <div className="lu-confirm-metrics">
          <div className="lu-confirm-metric">
            <span className="lu-confirm-metric-label">Jumlah Soal</span>
            <strong className="mono">{summary.totalQuestions} Soal</strong>
            <span className="lu-confirm-metric-hint">
              {summary.unseenCount === summary.totalQuestions
                ? '100% soal baru belum dikerjakan'
                : summary.unseenCount > 0
                  ? `${summary.unseenCount} soal baru · ${summary.totalQuestions - summary.unseenCount} pengulangan`
                  : 'Mode pengulangan / pemantapan'}
            </span>
          </div>

          <div className="lu-confirm-metric">
            <span className="lu-confirm-metric-label">Durasi &amp; Ritme</span>
            <strong className="mono">{config.durationMin} Menit</strong>
            <span className="lu-confirm-metric-hint">
              {timerSummaryText
                ? `Target per soal: ${timerSummaryText}`
                : summary.isCatMode
                  ? `~${summary.avgSecPerQuestion} detik/soal · Auto-submit`
                  : `~${summary.avgSecPerQuestion} detik/soal · Fleksibel`}
            </span>
          </div>

          <div className="lu-confirm-metric">
            <span className="lu-confirm-metric-label">Sistem Penilaian</span>
            <strong>{summary.scoringTitle}</strong>
            <span className="lu-confirm-metric-hint">{summary.scoringHint}</span>
          </div>

          <div className={`lu-confirm-metric lu-confirm-metric-${summary.rankTone}`}>
            <span className="lu-confirm-metric-label">Status Peringkat</span>
            <strong>{summary.rankTitle}</strong>
            <span className="lu-confirm-metric-hint">{summary.rankHint}</span>
          </div>
        </div>

        {/* Selected Composition Breakdown */}
        {(summary.categoryBreakdown.length > 0 || visibleSubtopics.length > 0) && (
          <div className="lu-confirm-composition">
            <div className="lu-confirm-section-label">Komposisi Soal yang Dipilih</div>
            <div className="lu-confirm-cat-row">
              {summary.categoryBreakdown.map((item) => (
                <span key={item.category} className="lu-confirm-cat-pill">
                  <strong>{item.shortLabel}</strong>
                  <span className="mono">{item.count} soal</span>
                </span>
              ))}
            </div>

            {visibleSubtopics.length > 1 && (
              <div className="lu-confirm-subtopic-row">
                {visibleSubtopics.map((sub) => (
                  <span key={`${sub.category}-${sub.label}`} className="lu-confirm-subtopic-chip">
                    {sub.label} <strong className="mono">({sub.count})</strong>
                  </span>
                ))}
                {remainingSubtopics > 0 && (
                  <span className="lu-confirm-subtopic-chip">
                    +{remainingSubtopics} sub-tes lainnya
                  </span>
                )}
              </div>
            )}
          </div>
        )}

        {/* Custom Per-Question Timer Setup (Applies to Practice & All Tryouts) */}
        <PerQuestionTimerSetup
          value={timerConfig}
          categories={sessionCategories}
          onChange={handleTimerChange}
          compact
          heading="Timer Target Per Soal (Opsional)"
        />

        {/* Active Draft Overwrite Warning */}
        {activeDraft && (
          <div className="lu-confirm-draft-warn" role="alert">
            <div>
              <strong>Ada sesi ujian yang belum selesai</strong>
              <p>
                Sesi <em>{activeDraft.config.title}</em> masih tersimpan (soal ke-
                {activeDraft.currentIndex + 1}/{activeDraft.config.questionIds.length}). Memulai
                sesi baru akan menggantikan draf sebelumnya.
              </p>
            </div>
            {onResumeExistingDraft && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  onCancel();
                  onResumeExistingDraft();
                }}
              >
                Lanjutkan Sesi Lama
              </button>
            )}
          </div>
        )}

        {/* Rules / Briefing */}
        <ul className="lu-briefing-list">
          {summary.rules.map((rule, idx) => (
            <li key={idx}>{rule}</li>
          ))}
        </ul>

        {/* Footer Actions */}
        <div className="lu-modal-actions">
          <button type="button" className="btn btn-ghost" onClick={onCancel}>
            Kembali &amp; Ubah
          </button>
          <button
            type="button"
            className="btn btn-primary"
            autoFocus
            onClick={() =>
              onConfirm({
                ...config,
                perQuestionTimer: buildSessionTimerConfig(timerConfig, sessionCategories),
              })
            }
          >
            {summary.isOfficialTryout
              ? summary.isCatMode
                ? 'Mulai Try Out Sekarang →'
                : 'Mulai Mode Belajar →'
              : 'Mulai Latihan Sekarang →'}
          </button>
        </div>
      </div>
    </div>
  );
}
