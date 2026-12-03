import { useMemo, useState } from 'react';
import { TIU_2026_SOURCE_NAME } from '../data/tiu2026Expansion';
import {
  downloadTryoutReminderIcs,
  getUpcomingTryouts,
  loadTryoutReminders,
  toggleTryoutReminder,
} from '../data/tryoutSchedule';
import type {
  ExamLaunchConfig,
  ExamSessionResult,
  UniversalQuestion,
} from '../types/question';
import { summarizePackageAttempts } from '../utils/analyticsEngine';
import { computeLiveDraftTiming, countDraftAnswered, type ActiveExamDraft } from '../utils/examDraft';
import { formatDuration } from '../utils/scoring';

export type TryoutTabType = 'SKD' | 'SKB' | 'TOEFL';
type TryoutSectionKey = 'mingguan' | 'upcoming' | 'intensif';

interface IntensivePackageItem {
  id: string;
  partCode: string;
  title: string;
  description: string;
  badgeText: string;
  durationMin: number;
  shuffleOptions: boolean;
  questionIds: string[];
}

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

const TRACK_META: Record<
  TryoutTabType,
  { heading: string; subtitle: string; officialType: 'skd_real' | 'skb_real' | 'toefl_real'; durationMin: number; scopeLine: string }
> = {
  SKD: {
    heading: 'Try Out SKD',
    subtitle: 'Seleksi Kompetensi Dasar · TWK, TIU, TKP',
    officialType: 'skd_real',
    durationMin: 100,
    scopeLine: 'TWK · TIU · TKP',
  },
  SKB: {
    heading: 'Try Out SKB',
    subtitle: 'Seleksi Kompetensi Bidang · BPKP, Kemenkeu, CAATs',
    officialType: 'skb_real',
    durationMin: 90,
    scopeLine: 'BPKP · Kemenkeu · CAATs',
  },
  TOEFL: {
    heading: 'Try Out TOEFL ITP',
    subtitle: 'Simulasi ETS Prediction · Listening, Structure, Reading',
    officialType: 'toefl_real',
    durationMin: 50,
    scopeLine: 'Skala ETS 310–677',
  },
};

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
  const [remindedIds, setRemindedIds] = useState<string[]>(() => loadTryoutReminders());

  // Mobile defaults to Mingguan open (CPNSLab pattern); Desktop opens all 3 sections
  const [openSections, setOpenSections] = useState<Record<TryoutSectionKey, boolean>>(() => {
    const isNarrow = typeof window !== 'undefined' && window.innerWidth <= 820;
    return {
      mingguan: true,
      upcoming: !isNarrow,
      intensif: !isNarrow,
    };
  });

  const activeDraftAnswered = countDraftAnswered(activeDraft);
  const activeDraftTiming = activeDraft ? computeLiveDraftTiming(activeDraft, Date.now()) : null;

  const trackMeta = TRACK_META[tab];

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

  const upcomingItems = useMemo(() => getUpcomingTryouts(tab), [tab]);

  const intensiveItems = useMemo<IntensivePackageItem[]>(() => {
    if (tab === 'SKD') {
      const tiu2026 = questions.filter(
        (q) => q.sourceName === TIU_2026_SOURCE_NAME || q.id.startsWith('tiu2026-')
      );
      const tiuVerbal = tiu2026.filter((q) => !q.svgFigure);
      const tiuFigural = tiu2026.filter((q) => Boolean(q.svgFigure));
      const s1 = buildQuestionsForSet('SKD', 1);
      const miniSkd = [
        ...s1.filter((q) => q.category === 'TWK').slice(0, 5),
        ...s1.filter((q) => q.category === 'TIU').slice(0, 5),
        ...s1.filter((q) => q.category === 'TKP').slice(0, 5),
      ];
      return [
        {
          id: 'int-skd-tiu2026-all',
          partCode: '1',
          title: '[INTENSIF] TIU 2026 HOTS+ Lengkap',
          description:
            'Penalaran induktif, silogisme analitis mendalam, analogi figural & matriks 3×3 pola terbaru.',
          badgeText: 'HOTS+ 2026',
          durationMin: 30,
          shuffleOptions,
          questionIds: tiu2026.map((q) => q.id),
        },
        {
          id: 'int-skd-tiu-verbal',
          partCode: '2',
          title: '[INTENSIF] TIU Verbal & Penalaran Analitis',
          description:
            'Fokus silogisme, logika deduktif-induktif, dan penguatan argumen untuk dongkrak skor TIU.',
          badgeText: 'Fokus Verbal',
          durationMin: 15,
          shuffleOptions,
          questionIds: tiuVerbal.map((q) => q.id),
        },
        {
          id: 'int-skd-tiu-figural',
          partCode: '3',
          title: '[INTENSIF] TIU Figural & Matriks 3×3',
          description:
            'Drill visual pola rotasi, serial, ketidaksamaan, dan matriks 3×3 berbasis diagram SVG.',
          badgeText: 'Visual SVG',
          durationMin: 15,
          shuffleOptions: false,
          questionIds: tiuFigural.map((q) => q.id),
        },
        {
          id: 'int-skd-mini-daily',
          partCode: '4',
          title: '[INTENSIF] Mini Tryout SKD Harian',
          description:
            '5 TWK + 5 TIU + 5 TKP untuk menjaga ritme dan streak harian tanpa menyita 100 menit penuh.',
          badgeText: 'Pemanasan Cepat',
          durationMin: 15,
          shuffleOptions,
          questionIds: miniSkd.map((q) => q.id),
        },
      ].filter((p) => p.questionIds.length > 0);
    }

    if (tab === 'SKB') {
      const s1 = buildQuestionsForSet('SKB', 1);
      const bpkp = s1.filter((q) => q.category === 'SKB_BPKP');
      const kemenkeu = s1.filter((q) => q.category === 'SKB_KEMENKEU');
      const caats = s1.filter((q) => q.category === 'CAATS');
      return [
        {
          id: 'int-skb-bpkp',
          partCode: '1',
          title: '[INTENSIF] Audit & Pengawasan BPKP',
          description: 'Standar audit intern, SPIP, manajemen risiko, dan studi kasus pengawasan BPKP.',
          badgeText: 'Fokus BPKP',
          durationMin: 40,
          shuffleOptions,
          questionIds: bpkp.map((q) => q.id),
        },
        {
          id: 'int-skb-kemenkeu',
          partCode: '2',
          title: '[INTENSIF] Keuangan Negara & Kemenkeu',
          description: 'APBN, perbendaharaan negara, perpajakan, dan regulasi pengelolaan keuangan publik.',
          badgeText: 'Fokus Kemenkeu',
          durationMin: 35,
          shuffleOptions,
          questionIds: kemenkeu.map((q) => q.id),
        },
        {
          id: 'int-skb-caats',
          partCode: '3',
          title: '[INTENSIF] CAATs & Data Analytics Audit',
          description: 'Teknik audit berbantuan komputer, pengujian anomali data, dan kontrol TI.',
          badgeText: 'CAATs 2026',
          durationMin: 15,
          shuffleOptions,
          questionIds: caats.map((q) => q.id),
        },
      ].filter((p) => p.questionIds.length > 0);
    }

    const s1 = buildQuestionsForSet('TOEFL', 1);
    const listening = s1.filter((q) => q.category === 'TOEFL_LISTENING');
    const structure = s1.filter((q) => q.category === 'TOEFL_STRUCTURE');
    const reading = s1.filter((q) => q.category === 'TOEFL_READING');
    return [
      {
        id: 'int-toefl-listening',
        partCode: '1',
        title: '[INTENSIF] Section 1 · Listening Comprehension',
        description: 'Latihan dialog pendek, percakapan panjang & kuliah akademik dengan audio Web Speech.',
        badgeText: 'Audio ETS',
        durationMin: 20,
        shuffleOptions: false,
        questionIds: listening.map((q) => q.id),
      },
      {
        id: 'int-toefl-structure',
        partCode: '2',
        title: '[INTENSIF] Section 2 · Structure & Written Expression',
        description: 'Pola grammar klausa, inversi, paralelisme, dan deteksi error paling sering muncul.',
        badgeText: 'Grammar Focus',
        durationMin: 15,
        shuffleOptions: false,
        questionIds: structure.map((q) => q.id),
      },
      {
        id: 'int-toefl-reading',
        partCode: '3',
        title: '[INTENSIF] Section 3 · Reading Comprehension',
        description: 'Teks akademik berstandar ETS untuk melatih skimming, inference, dan vocabulary in context.',
        badgeText: 'Academic Text',
        durationMin: 20,
        shuffleOptions: false,
        questionIds: reading.map((q) => q.id),
      },
    ].filter((p) => p.questionIds.length > 0);
  }, [tab, questions, buildQuestionsForSet, shuffleOptions]);

  const toggleSection = (key: TryoutSectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const jumpToSection = (key: TryoutSectionKey) => {
    setOpenSections((prev) => ({ ...prev, [key]: true }));
    window.requestAnimationFrame(() => {
      const el = document.getElementById(`to-${key}`);
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  const launchWeeklyTryout = (setNum: 1 | 2 | 3, mode: 'cat' | 'active') => {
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
          ? `${titlePrefix} (${qs.length} Soal · ${trackMeta.durationMin} Menit)`
          : `Mode Belajar ${tab} Sesi ${setNum} (${qs.length} Soal)`,
      mode,
      officialType: trackMeta.officialType,
      examSet: setNum,
      shuffleOptions: tab === 'TOEFL' ? false : shuffleOptions,
      durationMin: trackMeta.durationMin,
      questionIds: qs.map((q) => q.id),
    });
  };

  const launchIntensive = (item: IntensivePackageItem, mode: 'active' | 'cat') => {
    onStartExam({
      title: `${item.title} (${item.questionIds.length} Soal · ${item.durationMin} Menit)`,
      mode,
      shuffleOptions: item.shuffleOptions,
      durationMin: item.durationMin,
      questionIds: item.questionIds,
    });
  };

  const handleToggleReminder = (tryoutId: string) => {
    setRemindedIds((prev) => toggleTryoutReminder(prev, tryoutId));
  };

  // Newest first (Sesi 3 -> Sesi 2 -> Sesi 1) matching CPNSLab Part 5 -> Part 1
  const weeklySets = [3, 2, 1] as const;

  return (
    <div className="pd-shell lu-to-shell">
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

      {/* Header Pita (Compact Mobile-First + Full Desktop) */}
      <header className="ledger-panel lu-to-header">
        <div className="lu-to-header-top">
          <div className="lu-to-header-copy">
            <div className="section-kicker">Katalog Simulasi CAT &amp; ETS · Gratis VIP</div>
            <h1 className="page-title lu-to-title">{trackMeta.heading}</h1>
            <p className="lu-to-subtitle">{trackMeta.subtitle}</p>
          </div>

          <div className="lu-to-header-controls">
            <div className="segmented-group lu-to-track-switch" role="tablist" aria-label="Kategori Try Out">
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
              <label className="shuffle-toggle lu-to-shuffle">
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

        {/* Quick-Jump Section Chips */}
        <div className="lu-to-jump-bar" role="navigation" aria-label="Lompat ke kategori try out">
          <button
            type="button"
            className={`lu-to-jump-chip ${openSections.mingguan ? 'active' : ''}`}
            onClick={() => jumpToSection('mingguan')}
          >
            <span>Mingguan</span>
            <span className="mono lu-to-jump-count">{weeklySets.length}</span>
          </button>
          <button
            type="button"
            className={`lu-to-jump-chip ${openSections.upcoming ? 'active' : ''}`}
            onClick={() => jumpToSection('upcoming')}
          >
            <span>Akan Datang</span>
            <span className="mono lu-to-jump-count">{upcomingItems.length}</span>
          </button>
          <button
            type="button"
            className={`lu-to-jump-chip ${openSections.intensif ? 'active' : ''}`}
            onClick={() => jumpToSection('intensif')}
          >
            <span>Intensif</span>
            <span className="mono lu-to-jump-count">{intensiveItems.length}</span>
          </button>
        </div>
      </header>

      {/* SECTION 1: Try Out Mingguan */}
      <section id="to-mingguan" className={`ledger-panel lu-to-section ${openSections.mingguan ? 'is-open' : ''}`}>
        <button
          type="button"
          className="lu-to-section-toggle"
          aria-expanded={openSections.mingguan}
          aria-controls="to-panel-mingguan"
          onClick={() => toggleSection('mingguan')}
        >
          <div className="lu-to-section-head-text">
            <div className="lu-to-section-title-row">
              <h2 className="section-title">Try Out Mingguan</h2>
              <span className="tag tag-lime mono">{weeklySets.length}</span>
            </div>
            <p className="lu-to-section-desc">
              Rilis paket resmi berkala · Percobaan ke-1 Mode CAT masuk Leaderboard Nasional
            </p>
          </div>
          <span className={`lu-to-chevron ${openSections.mingguan ? 'open' : ''}`} aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </button>

        {openSections.mingguan && (
          <div id="to-panel-mingguan" className="lu-to-section-body">
            <div className="lu-to-list">
              {weeklySets.map((setNum) => {
                const qs = buildQuestionsForSet(tab, setNum);
                const stats = summarizePackageAttempts(sessions, trackMeta.officialType, setNum);
                return (
                  <article key={`${tab}-weekly-${setNum}`} className="lu-to-card">
                    <div className="lu-to-card-head">
                      <div className="lu-part-badge lu-part-badge-mingguan">
                        <span className="lu-part-kicker">SESI</span>
                        <strong className="mono">{setNum}</strong>
                      </div>

                      <div className="lu-to-card-body">
                        <div className="lu-to-tag-row">
                          <span className="tag tag-blue">Mingguan</span>
                          {setNum === 3 && <span className="tag tag-lime">Terbaru</span>}
                          {tab === 'SKD' && <span className="tag">KepmenPANRB 2026</span>}
                          {stats && (
                            <span className={`tag ${stats.firstPassed ? 'tag-pass' : 'tag-warn'}`}>
                              {stats.firstPassed ? '✓ Lulus PG' : 'Belum PG'}
                            </span>
                          )}
                        </div>

                        <h3 className="lu-to-card-title">
                          {tab === 'SKD'
                            ? `TRYOUT SKD CPNS 2026 · SESI ${setNum}`
                            : tab === 'SKB'
                              ? `TRYOUT SKB CPNS 2026 · SESI ${setNum}`
                              : `TOEFL ITP FULL TEST · SESI ${setNum}`}
                        </h3>

                        <div className="mono lu-to-card-meta">
                          {qs.length} soal · {trackMeta.durationMin} menit · {trackMeta.scopeLine}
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
                            {stats.bestScore} (Ke-{stats.bestAttemptNumber} dari {stats.totalAttempts})
                          </strong>
                        </div>
                      </div>
                    ) : (
                      <div className="lu-attempt-strip lu-attempt-empty">
                        Belum dikerjakan Mode CAT · Percobaan ke-1 menentukan peringkat nasional.
                      </div>
                    )}

                    <div className="lu-to-card-actions">
                      <button
                        type="button"
                        className="btn btn-primary btn-sm lu-to-btn-main"
                        disabled={qs.length === 0}
                        onClick={() => launchWeeklyTryout(setNum, 'cat')}
                      >
                        {stats ? 'Ulangi CAT' : 'Mulai'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        disabled={qs.length === 0}
                        onClick={() => launchWeeklyTryout(setNum, 'active')}
                      >
                        Belajar
                      </button>
                      <button
                        type="button"
                        className="btn btn-lime btn-sm"
                        onClick={() => onOpenLeaderboard(trackMeta.officialType, setNum)}
                        title="Lihat Peringkat Tryout Akbar ini"
                      >
                        Rank
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* SECTION 2: Try Out Akan Datang */}
      <section id="to-upcoming" className={`ledger-panel lu-to-section ${openSections.upcoming ? 'is-open' : ''}`}>
        <button
          type="button"
          className="lu-to-section-toggle"
          aria-expanded={openSections.upcoming}
          aria-controls="to-panel-upcoming"
          onClick={() => toggleSection('upcoming')}
        >
          <div className="lu-to-section-head-text">
            <div className="lu-to-section-title-row">
              <h2 className="section-title">Try Out Akan Datang</h2>
              <span className="tag tag-blue mono">{upcomingItems.length}</span>
            </div>
            <p className="lu-to-section-desc">
              Jadwal rilis paket berikutnya · Aktifkan pengingat gratis &amp; simpan ke kalender
            </p>
          </div>
          <span className={`lu-to-chevron ${openSections.upcoming ? 'open' : ''}`} aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </button>

        {openSections.upcoming && (
          <div id="to-panel-upcoming" className="lu-to-section-body">
            <div className="lu-to-list">
              {upcomingItems.map((item) => {
                const isReminded = remindedIds.includes(item.id);
                return (
                  <article key={item.id} className="lu-to-card lu-to-card-upcoming">
                    <div className="lu-to-card-head">
                      <div className="lu-part-badge lu-part-badge-upcoming">
                        <span className="lu-part-kicker">SESI</span>
                        <strong className="mono">{item.sessionNumber}</strong>
                      </div>

                      <div className="lu-to-card-body">
                        <div className="lu-to-tag-row">
                          <span className="tag tag-warn mono">{item.countdownLabel}</span>
                          <span className="tag">{item.badgeText}</span>
                        </div>

                        <h3 className="lu-to-card-title">{item.title}</h3>

                        <div className="mono lu-to-card-meta">
                          {item.releaseLabel} · {item.questionCount} soal · {item.durationMin} mnt
                        </div>
                      </div>
                    </div>

                    <p className="lu-to-card-desc">{item.subtitle}</p>

                    <div className="lu-to-upcoming-foot">
                      <span className="tag tag-pass">Gratis VIP · Tanpa Token</span>
                      <div className="lu-to-upcoming-btns">
                        <button
                          type="button"
                          className={`btn btn-sm ${isReminded ? 'btn-lime' : 'btn-primary'}`}
                          aria-pressed={isReminded}
                          onClick={() => handleToggleReminder(item.id)}
                        >
                          {isReminded ? '✓ Pengingat Aktif' : 'Ingatkan Saya'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm mono"
                          title="Unduh pengingat kalender (.ics)"
                          onClick={() => downloadTryoutReminderIcs(item)}
                        >
                          +.ics
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* SECTION 3: Try Out Intensif */}
      <section id="to-intensif" className={`ledger-panel lu-to-section ${openSections.intensif ? 'is-open' : ''}`}>
        <button
          type="button"
          className="lu-to-section-toggle"
          aria-expanded={openSections.intensif}
          aria-controls="to-panel-intensif"
          onClick={() => toggleSection('intensif')}
        >
          <div className="lu-to-section-head-text">
            <div className="lu-to-section-title-row">
              <h2 className="section-title">Try Out Intensif</h2>
              <span className="tag tag-pass mono">{intensiveItems.length}</span>
            </div>
            <p className="lu-to-section-desc">
              Latihan ekstra &amp; HOTS+ di luar jadwal mingguan, siap dikerjakan kapan saja
            </p>
          </div>
          <span className={`lu-to-chevron ${openSections.intensif ? 'open' : ''}`} aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </span>
        </button>

        {openSections.intensif && (
          <div id="to-panel-intensif" className="lu-to-section-body">
            <div className="lu-to-list">
              {intensiveItems.map((item) => (
                <article key={item.id} className="lu-to-card">
                  <div className="lu-to-card-head">
                    <div className="lu-part-badge lu-part-badge-intensif">
                      <span className="lu-part-kicker">INT</span>
                      <strong className="mono">{item.partCode}</strong>
                    </div>

                    <div className="lu-to-card-body">
                      <div className="lu-to-tag-row">
                        <span className="tag tag-pass">Intensif</span>
                        <span className="tag tag-blue">{item.badgeText}</span>
                      </div>

                      <h3 className="lu-to-card-title">{item.title}</h3>

                      <div className="mono lu-to-card-meta">
                        {item.questionIds.length} soal · {item.durationMin} menit
                      </div>
                    </div>
                  </div>

                  <p className="lu-to-card-desc">{item.description}</p>

                  <div className="lu-to-card-actions">
                    <button
                      type="button"
                      className="btn btn-primary btn-sm lu-to-btn-main"
                      onClick={() => launchIntensive(item, 'active')}
                    >
                      Mulai Belajar
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => launchIntensive(item, 'cat')}
                    >
                      Mode Timer
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Bottom Shortcut to Custom Practice */}
      <div className="lu-to-custom-banner">
        <div>
          <strong>Butuh atur jumlah &amp; sub-tes spesifik sendiri?</strong>
          <span>Susun drill TWK, TIU, TKP, SKB, atau TOEFL dengan prioritas soal baru.</span>
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onGoPractice}>
          Buat Latihan Custom →
        </button>
      </div>
    </div>
  );
}
