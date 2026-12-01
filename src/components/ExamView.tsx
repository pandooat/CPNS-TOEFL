import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  CognitiveLevel,
  ErrorTag,
  ExamCategory,
  ExamLaunchConfig,
  ExamSessionResult,
  ExamTrack,
  UniversalQuestion,
  UserAnswerRecord,
} from '../types/question';
import {
  ALL_COGNITIVE_LEVELS,
  ALL_ERROR_TAGS,
  CATEGORY_META,
  LEVEL_META,
  evaluateExamSession,
  formatDuration,
  getEffectiveLevel,
  scoreSingleQuestion,
  shuffleQuestionOptions,
} from '../utils/scoring';

interface ExamViewProps {
  activeTrack: ExamTrack;
  allQuestions: UniversalQuestion[];
  activeConfig: ExamLaunchConfig | null;
  onStartExam: (config: ExamLaunchConfig) => void;
  onCompleteSession: (result: ExamSessionResult) => void;
  onExitToDashboard: () => void;
}

function renderClozePrompt(prompt: string, revealed: boolean): string {
  if (revealed) {
    return prompt.replace(/\{\{c\d+::([^:}]+)(?:::[^}]+)?\}\}/g, '[$1]');
  }
  return prompt.replace(/\{\{c\d+::([^:}]+)(?:::([^}]+))?\}\}/g, (_m, _ans, hint) =>
    hint ? `[ _____ (${hint}) ]` : '[ _____ ]'
  );
}

export function ExamView({
  activeTrack,
  allQuestions,
  activeConfig,
  onStartExam,
  onCompleteSession,
  onExitToDashboard,
}: ExamViewProps) {
  const questions = useMemo(() => {
    if (!activeConfig) return [];
    const byId = new Map(allQuestions.map((q) => [q.id, q]));
    const ordered = activeConfig.questionIds
      .map((id) => byId.get(id))
      .filter((q): q is UniversalQuestion => Boolean(q));
    return activeConfig.shuffleOptions ? ordered.map(shuffleQuestionOptions) : ordered;
  }, [allQuestions, activeConfig]);

  // Build section ranges for quick-jumping across 100-110 question real CAT exams
  const sectionRanges = useMemo(() => {
    const groups: { category: ExamCategory; startIdx: number; endIdx: number }[] = [];
    questions.forEach((q, idx) => {
      const last = groups[groups.length - 1];
      if (last && last.category === q.category) {
        last.endIdx = idx;
      } else {
        groups.push({ category: q.category, startIdx: idx, endIdx: idx });
      }
    });
    return groups;
  }, [questions]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, UserAnswerRecord>>({});
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState((activeConfig?.durationMin ?? 15) * 60);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [completedResult, setCompletedResult] = useState<ExamSessionResult | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'flagged'>('all');
  const [reviewCategory, setReviewCategory] = useState<'ALL' | ExamCategory>('ALL');
  const [reviewLevel, setReviewLevel] = useState<'ALL' | CognitiveLevel>('ALL');

  // TOEFL Listening Web Speech API audio engine state
  const [audioPlays, setAudioPlays] = useState<Record<string, number>>({});
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activeSpeaker, setActiveSpeaker] = useState<string>('');
  const [audioRate, setAudioRate] = useState<number>(1.0);
  const [showTranscript, setShowTranscript] = useState(false);
  const audioRunIdRef = useRef(0);

  const stopAudio = useCallback(() => {
    audioRunIdRef.current += 1;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
    setActiveSpeaker('');
  }, []);

  const playAudioScript = useCallback(
    (questionId: string, script: string, rate: number) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      stopAudio();
      const runId = audioRunIdRef.current;
      const lines = script
        .split('\n')
        .map((l) => l.trim())
        .filter(Boolean);
      if (lines.length === 0) return;

      setAudioPlays((prev) => ({ ...prev, [questionId]: (prev[questionId] ?? 0) + 1 }));
      setIsPlayingAudio(true);

      const voices = window.speechSynthesis.getVoices();
      const enVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
      const preferredVoice =
        enVoices.find((v) => v.lang.toLowerCase() === 'en-us') ?? enVoices[0] ?? null;

      let idx = 0;
      const speakNext = () => {
        if (audioRunIdRef.current !== runId || idx >= lines.length) {
          if (audioRunIdRef.current === runId) {
            setIsPlayingAudio(false);
            setActiveSpeaker('');
          }
          return;
        }
        const rawLine = lines[idx];
        idx += 1;
        const match = rawLine.match(/^(Man|Woman|Narrator|Professor|Student):\s*(.+)$/i);
        const speaker = match ? match[1] : 'Narrator';
        const spokenText = match ? match[2] : rawLine;
        setActiveSpeaker(speaker);

        const utter = new SpeechSynthesisUtterance(spokenText);
        utter.lang = 'en-US';
        utter.rate = rate;
        if (preferredVoice) utter.voice = preferredVoice;
        const spLower = speaker.toLowerCase();
        utter.pitch = spLower === 'woman' ? 1.14 : spLower === 'man' ? 0.88 : 1.0;

        utter.onend = () => {
          if (audioRunIdRef.current === runId) {
            window.setTimeout(speakNext, 260);
          }
        };
        utter.onerror = () => {
          if (audioRunIdRef.current === runId) {
            setIsPlayingAudio(false);
            setActiveSpeaker('');
          }
        };
        window.speechSynthesis.speak(utter);
      };

      speakNext();
    },
    [stopAudio]
  );

  // Stop audio on unmount or question switch
  useEffect(() => {
    stopAudio();
    setShowTranscript(false);
  }, [currentIndex, stopAudio]);

  useEffect(() => () => stopAudio(), [stopAudio]);

  // Reset state whenever a new exam config starts
  useEffect(() => {
    if (!activeConfig) return;
    stopAudio();
    setCurrentIndex(0);
    setAnswers({});
    setRevealedIds({});
    setAudioPlays({});
    setShowTranscript(false);
    setSecondsLeft(activeConfig.durationMin * 60);
    setElapsedSec(0);
    setIsPaused(false);
    setConfirmOpen(false);
    setCompletedResult(null);
    setReviewFilter('all');
    setReviewCategory('ALL');
    setReviewLevel('ALL');
  }, [activeConfig, stopAudio]);

  const finalizeExam = useCallback(() => {
    if (!activeConfig || completedResult) return;
    stopAudio();
    setConfirmOpen(false);
    const result = evaluateExamSession(
      activeConfig.title,
      activeConfig.mode,
      elapsedSec,
      questions,
      answers,
      activeConfig.officialType,
      activeConfig.examSet
    );
    setCompletedResult(result);
    onCompleteSession(result);
  }, [activeConfig, answers, completedResult, elapsedSec, onCompleteSession, questions, stopAudio]);

  // Countdown timer
  useEffect(() => {
    if (!activeConfig || completedResult || isPaused || questions.length === 0) return;
    const timer = window.setInterval(() => {
      setElapsedSec((e) => e + 1);
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [activeConfig, completedResult, isPaused, questions.length]);

  useEffect(() => {
    if (activeConfig && !completedResult && questions.length > 0 && secondsLeft === 0) {
      finalizeExam();
    }
  }, [activeConfig, completedResult, finalizeExam, questions.length, secondsLeft]);

  const currentQuestion = questions[currentIndex];
  const currentRecord: UserAnswerRecord = currentQuestion
    ? answers[currentQuestion.id] ?? {
        questionId: currentQuestion.id,
        flagged: false,
        hintUsed: false,
        timeSpentSec: 0,
      }
    : { questionId: '', flagged: false, hintUsed: false, timeSpentSec: 0 };

  const updateAnswer = useCallback(
    (patch: Partial<UserAnswerRecord>) => {
      if (!currentQuestion) return;
      setAnswers((prev) => {
        const base = prev[currentQuestion.id] ?? {
          questionId: currentQuestion.id,
          flagged: false,
          hintUsed: false,
          timeSpentSec: 0,
        };
        return {
          ...prev,
          [currentQuestion.id]: { ...base, ...patch },
        };
      });
    },
    [currentQuestion]
  );

  // Close confirm modal with Escape + keyboard shortcuts during live exam
  useEffect(() => {
    if (!activeConfig || completedResult || !currentQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (confirmOpen) {
        if (e.key === 'Escape') setConfirmOpen(false);
        return;
      }
      const target = e.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCurrentIndex((i) => Math.max(0, i - 1));
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        updateAnswer({ flagged: !currentRecord.flagged });
      } else if (currentQuestion.type !== 'cloze') {
        const keyMap: Record<string, string> = {
          a: 'A',
          b: 'B',
          c: 'C',
          d: 'D',
          e: 'E',
          '1': 'A',
          '2': 'B',
          '3': 'C',
          '4': 'D',
          '5': 'E',
        };
        const chosen = keyMap[e.key.toLowerCase()];
        if (chosen && currentQuestion.options.some((o) => o.label === chosen)) {
          e.preventDefault();
          updateAnswer({ selectedLabel: chosen });
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeConfig, completedResult, confirmOpen, currentQuestion, currentRecord.flagged, questions.length, updateAnswer]);

  // Empty state if user navigates to Exam tab directly without picking a preset
  if (!activeConfig || questions.length === 0) {
    const getSkdSetIds = (setNum: 1 | 2 | 3) => {
      const inSet = allQuestions.filter((q) => (q.examSet ?? 1) === setNum);
      return [
        ...inSet.filter((q) => q.category === 'TWK').slice(0, 30),
        ...inSet.filter((q) => q.category === 'TIU').slice(0, 35),
        ...inSet.filter((q) => q.category === 'TKP').slice(0, 45),
      ].map((q) => q.id);
    };

    const getSkbSetIds = (setNum: 1 | 2 | 3) => {
      const inSet = allQuestions.filter((q) => (q.examSet ?? 1) === setNum);
      return [
        ...inSet.filter((q) => q.category === 'SKB_BPKP').slice(0, 45),
        ...inSet.filter((q) => q.category === 'SKB_KEMENKEU').slice(0, 40),
        ...inSet.filter((q) => q.category === 'CAATS').slice(0, 15),
      ].map((q) => q.id);
    };

    const getToeflSetIds = (setNum: 1 | 2 | 3) => {
      const inSet = allQuestions.filter((q) => (q.examSet ?? 1) === setNum);
      return [
        ...inSet.filter((q) => q.category === 'TOEFL_LISTENING'),
        ...inSet.filter((q) => q.category === 'TOEFL_STRUCTURE'),
        ...inSet.filter((q) => q.category === 'TOEFL_READING'),
      ].map((q) => q.id);
    };

    const showCpnsLaunch = activeTrack === 'ALL' || activeTrack === 'CPNS';
    const showToeflLaunch = activeTrack === 'ALL' || activeTrack === 'TOEFL';

    return (
      <section className="ledger-panel">
        <div className="section-kicker">
          {activeTrack === 'CPNS'
            ? 'Ruang Ujian Real · Tes CPNS (SKD & SKB · 3 Sesi)'
            : activeTrack === 'TOEFL'
              ? 'Ruang Ujian Real · Tes TOEFL ITP ETS (3 Sesi · Skor 310–677)'
              : 'Ruang Ujian Real · CAT CPNS (3 Sesi) & TOEFL ITP (3 Sesi)'}
        </div>
        <h1 className="page-title" style={{ marginBottom: '0.6rem' }}>
          Pilih Simulasi Ujian Real untuk Memulai
        </h1>
        <p style={{ color: 'var(--ink-secondary)', marginBottom: '1.25rem' }}>
          Tersedia 3 sesi soal berbeda tanpa pengulangan untuk simulasi standar CAT BKN (SKD 110
          soal & SKB 100 soal) serta 3 sesi Simulasi Real TOEFL ITP (Listening Audio 1x + Structure
          & WE + Reading Akademik) dengan konversi skor skala ETS 310–677.
        </p>

        <div style={{ display: 'grid', gap: '1rem', marginBottom: '1.15rem' }}>
          {showCpnsLaunch && (
            <>
              <div>
                <div className="section-kicker" style={{ marginBottom: '0.45rem' }}>
                  Simulasi Real SKD CPNS 2026 (110 Soal · 100 Menit · 3 Sesi)
                </div>
                <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                  {([1, 2, 3] as const).map((setNum) => {
                    const ids = getSkdSetIds(setNum);
                    return (
                      <button
                        key={`skd-${setNum}`}
                        type="button"
                        className={setNum === 1 ? 'btn btn-primary' : 'btn btn-ghost'}
                        disabled={ids.length === 0}
                        onClick={() =>
                          onStartExam({
                            title: `Simulasi Real SKD CPNS 2026 · Sesi ${setNum} (${ids.length} Soal · 100 Menit)`,
                            mode: 'cat',
                            officialType: 'skd_real',
                            examSet: setNum,
                            shuffleOptions: true,
                            durationMin: 100,
                            questionIds: ids,
                          })
                        }
                      >
                        SKD Sesi {setNum} ({ids.length} Soal)
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="section-kicker" style={{ marginBottom: '0.45rem' }}>
                  Simulasi Real SKB BPKP & Kemenkeu (100 Soal · 90 Menit · 3 Sesi)
                </div>
                <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                  {([1, 2, 3] as const).map((setNum) => {
                    const ids = getSkbSetIds(setNum);
                    return (
                      <button
                        key={`skb-${setNum}`}
                        type="button"
                        className={setNum === 1 ? 'btn btn-ink' : 'btn btn-ghost'}
                        disabled={ids.length === 0}
                        onClick={() =>
                          onStartExam({
                            title: `Simulasi Real SKB BPKP & Kemenkeu · Sesi ${setNum} (${ids.length} Soal · 90 Menit)`,
                            mode: 'cat',
                            officialType: 'skb_real',
                            examSet: setNum,
                            shuffleOptions: true,
                            durationMin: 90,
                            questionIds: ids,
                          })
                        }
                      >
                        SKB Sesi {setNum} ({ids.length} Soal)
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {showToeflLaunch && (
            <div>
              <div className="section-kicker" style={{ marginBottom: '0.45rem' }}>
                Simulasi Real TOEFL ITP · 3 Sesi (Audio Listening 1x + Structure & WE + Reading · Skor ETS 310–677)
              </div>
              <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap', marginBottom: '0.55rem' }}>
                {([1, 2, 3] as const).map((setNum) => {
                  const ids = getToeflSetIds(setNum);
                  return (
                    <button
                      key={`toefl-real-${setNum}`}
                      type="button"
                      className={setNum === 1 ? 'btn btn-primary' : 'btn btn-ghost'}
                      disabled={ids.length === 0}
                      onClick={() =>
                        onStartExam({
                          title: `Simulasi Real TOEFL ITP · Sesi ${setNum} (${ids.length} Soal · 50 Menit)`,
                          mode: 'cat',
                          officialType: 'toefl_real',
                          examSet: setNum,
                          shuffleOptions: false,
                          durationMin: 50,
                          questionIds: ids,
                        })
                      }
                    >
                      Real TOEFL Sesi {setNum} ({ids.length} Soal · Audio 1x)
                    </button>
                  );
                })}
              </div>
              <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                {([1, 2, 3] as const).map((setNum) => {
                  const ids = getToeflSetIds(setNum);
                  return (
                    <button
                      key={`toefl-active-${setNum}`}
                      type="button"
                      className="btn btn-ghost btn-sm"
                      disabled={ids.length === 0}
                      onClick={() =>
                        onStartExam({
                          title: `Belajar Aktif TOEFL Sesi ${setNum} + Transkrip (${ids.length} Soal)`,
                          mode: 'active',
                          officialType: 'toefl_real',
                          examSet: setNum,
                          shuffleOptions: false,
                          durationMin: 60,
                          questionIds: ids,
                        })
                      }
                    >
                      Belajar Aktif TOEFL Sesi {setNum} + Transkrip
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <button type="button" className="btn btn-ghost" onClick={onExitToDashboard}>
          Kembali ke Beranda
        </button>
      </section>
    );
  }

  // Post-Exam Grading & Detailed Review Sheet
  if (completedResult) {
    const filteredReview = questions.filter((q) => {
      if (reviewCategory !== 'ALL' && q.category !== reviewCategory) return false;
      if (reviewLevel !== 'ALL' && getEffectiveLevel(q).difficultyLevel !== reviewLevel) return false;
      const rec = answers[q.id];
      const sc = scoreSingleQuestion(q, rec);
      if (reviewFilter === 'wrong') return !sc.isCorrect;
      if (reviewFilter === 'flagged') return Boolean(rec?.flagged);
      return true;
    });

    const levelBreakdown = ALL_COGNITIVE_LEVELS.map((lvl) => {
      const qs = questions.filter((q) => getEffectiveLevel(q).difficultyLevel === lvl);
      let earned = 0;
      let possible = 0;
      let correct = 0;
      for (const q of qs) {
        const sc = scoreSingleQuestion(q, answers[q.id]);
        earned += sc.score;
        possible += sc.maxScore;
        if (sc.isCorrect) correct += 1;
      }
      return {
        level: lvl,
        meta: LEVEL_META[lvl],
        total: qs.length,
        correct,
        pct: possible > 0 ? Math.round((earned / possible) * 100) : 0,
      };
    }).filter((x) => x.total > 0);

    const pct =
      completedResult.maxScore > 0
        ? Math.round((completedResult.totalScore / completedResult.maxScore) * 100)
        : 0;

    const isOfficialSkd = completedResult.officialType === 'skd_real';
    const allSkdPassed =
      isOfficialSkd &&
      (['TWK', 'TIU', 'TKP'] as const).every((cat) => {
        const b = completedResult.breakdown.find((x) => x.category === cat);
        return Boolean(b?.passed);
      });

    return (
      <div>
        <div className="section-header">
          <div>
            <div className="section-kicker">Lembar Hasil & Evaluasi Pasca-Ujian</div>
            <h1 className="page-title">{completedResult.title}</h1>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onStartExam({ ...activeConfig })}
            >
              Ulangi Sesi Ini
            </button>
            <button type="button" className="btn btn-ghost" onClick={onExitToDashboard}>
              Ke Beranda Analitik
            </button>
          </div>
        </div>

        {/* Official SKD Verdict Banner */}
        {isOfficialSkd && (
          <div className={`verdict-banner ${allSkdPassed ? 'verdict-pass' : 'verdict-fail'}`} role="status">
            <div>
              <div className="verdict-kicker">Ambang batas SKD · KepmenPANRB 2026</div>
              <div className="verdict-title">
                {allSkdPassed
                  ? 'Memenuhi ambang batas SKD (TWK, TIU, dan TKP)'
                  : 'Belum memenuhi ambang batas SKD'}
              </div>
            </div>
            <div className="mono" style={{ fontSize: '24px', fontWeight: 500 }}>
              {completedResult.totalScore} / {completedResult.maxScore}
            </div>
          </div>
        )}

        {/* Official TOEFL ITP Scaled Score Certificate Banner */}
        {completedResult.toeflScore && (
          <div
            className={`verdict-banner ${
              completedResult.toeflScore.totalScaled >= 500
                ? 'verdict-pass'
                : completedResult.toeflScore.totalScaled >= 450
                  ? 'verdict-toefl'
                  : 'verdict-fail'
            }`}
            role="status"
          >
            <div>
              <div className="verdict-kicker">
                Skor skala ETS TOEFL ITP (310–677) · CEFR {completedResult.toeflScore.cefrLevel}
              </div>
              <div className="verdict-title">
                {completedResult.toeflScore.cpnsEligibility}
              </div>
              <div className="mono" style={{ fontSize: '12px', marginTop: '6px', opacity: 0.9 }}>
                Listening {completedResult.toeflScore.listeningScaled} ({completedResult.toeflScore.listeningRaw}/{completedResult.toeflScore.listeningTotal}) ·{' '}
                Structure {completedResult.toeflScore.structureScaled} ({completedResult.toeflScore.structureRaw}/{completedResult.toeflScore.structureTotal}) ·{' '}
                Reading {completedResult.toeflScore.readingScaled} ({completedResult.toeflScore.readingRaw}/{completedResult.toeflScore.readingTotal})
              </div>
            </div>
            <div className="mono" style={{ fontSize: '28px', fontWeight: 500, whiteSpace: 'nowrap' }}>
              {completedResult.toeflScore.totalScaled} / 677
            </div>
          </div>
        )}

        <div className="ledger-panel" style={{ marginBottom: '1.5rem' }}>
          <div className="telemetry-strip" style={{ marginTop: 0 }}>
            <div className="telemetry-cell">
              <div className="telemetry-label">Total Skor</div>
              <div className="telemetry-value">
                {completedResult.totalScore} / {completedResult.maxScore}
              </div>
              <div className="telemetry-sub">Capaian {pct}%</div>
            </div>
            <div className="telemetry-cell">
              <div className="telemetry-label">Waktu Pengerjaan</div>
              <div className="telemetry-value">{formatDuration(completedResult.durationSec)}</div>
              <div className="telemetry-sub">
                Rata-rata {Math.round(completedResult.durationSec / Math.max(1, questions.length))} detik/soal
              </div>
            </div>
            <div className="telemetry-cell">
              <div className="telemetry-label">Soal Terjawab</div>
              <div className="telemetry-value">
                {completedResult.breakdown.reduce((a, b) => a + b.answered, 0)} / {questions.length}
              </div>
              <div className="telemetry-sub">
                Mode {completedResult.mode === 'cat' ? 'CAT Ujian' : 'Belajar Aktif'}
              </div>
            </div>
          </div>

          <div className="table-wrap" style={{ marginTop: '1.25rem' }}>
            <table className="ledger-table">
              <thead>
                <tr>
                  <th>Kategori</th>
                  <th>Skor</th>
                  <th>Benar / Poin 5</th>
                  <th>Ambang Batas</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {completedResult.breakdown.map((b) => (
                  <tr key={b.category}>
                    <td>
                      <strong>{CATEGORY_META[b.category].label}</strong>
                    </td>
                    <td className="mono">
                      {b.score} / {b.maxScore}
                    </td>
                    <td className="mono">
                      {b.correctCount} / {b.total}
                    </td>
                    <td className="mono">{b.passingGrade ?? '70%'}</td>
                    <td>
                      <span className={`tag ${b.passed ? 'tag-pass' : 'tag-err'}`}>
                        {b.passed ? 'MEMENUHI' : 'PERLU LATIHAN'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {levelBreakdown.length > 0 && (
            <div style={{ marginTop: '1.15rem', paddingTop: '0.9rem', borderTop: '1px solid var(--border-hairline)' }}>
              <div className="section-kicker" style={{ marginBottom: '0.45rem' }}>
                Capaian Berdasarkan Level Kognitif (LOTS · MOTS · HOTS · HOTS+)
              </div>
              <div className="level-strip" style={{ marginTop: 0 }}>
                {levelBreakdown.map(({ level, meta, total, correct, pct: lvlPct }) => (
                  <div key={level} className="level-tile" style={{ cursor: 'default' }}>
                    <span className={`tag ${meta.badgeClass}`}>
                      {meta.short} · {meta.bloomRange}
                    </span>
                    <span className="level-tile-count">{lvlPct}%</span>
                    <span className="level-tile-meta">
                      {correct}/{total} tepat
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <section className="ledger-panel">
          <div className="section-header">
            <div>
              <div className="section-kicker">Pembahasan, Mnemonik & Trik Cepat</div>
              <h2 className="section-title">Tinjauan Per Soal ({filteredReview.length})</h2>
            </div>
            <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
              {completedResult.breakdown.length > 1 && (
                <select
                  aria-label="Filter kategori tinjauan"
                  className="select"
                  style={{ width: 'auto', minHeight: '36px', padding: '0.2rem 0.6rem', fontSize: '0.82rem' }}
                  value={reviewCategory}
                  onChange={(e) => setReviewCategory(e.target.value as 'ALL' | ExamCategory)}
                >
                  <option value="ALL">Semua Subtes</option>
                  {completedResult.breakdown.map((b) => (
                    <option key={b.category} value={b.category}>
                      {CATEGORY_META[b.category].short} ({b.total})
                    </option>
                  ))}
                </select>
              )}
              <select
                aria-label="Filter level tinjauan"
                className="select"
                style={{ width: 'auto', minHeight: '36px', padding: '0.2rem 0.6rem', fontSize: '0.82rem' }}
                value={reviewLevel}
                onChange={(e) => setReviewLevel(e.target.value as 'ALL' | CognitiveLevel)}
              >
                <option value="ALL">Semua Level</option>
                {ALL_COGNITIVE_LEVELS.map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {LEVEL_META[lvl].short} ({LEVEL_META[lvl].bloomRange})
                  </option>
                ))}
              </select>
              {(
                [
                  { id: 'all', label: 'Semua' },
                  { id: 'wrong', label: 'Belum Maksimal' },
                  { id: 'flagged', label: 'Ditandai Ragu' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`btn btn-sm ${reviewFilter === tab.id ? 'btn-ink' : 'btn-ghost'}`}
                  onClick={() => setReviewFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {filteredReview.length === 0 ? (
            <div className="state-box">Tidak ada soal pada filter ini.</div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              {filteredReview.map((q) => {
                const idx = questions.findIndex((item) => item.id === q.id);
                const rec = answers[q.id];
                const sc = scoreSingleQuestion(q, rec);
                const qLvl = getEffectiveLevel(q);
                const qLvlMeta = LEVEL_META[qLvl.difficultyLevel];
                return (
                  <article
                    key={q.id}
                    style={{
                      padding: '1.1rem',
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
                        flexWrap: 'wrap',
                        marginBottom: '0.6rem',
                      }}
                    >
                      <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
                        <strong className="mono">#{idx + 1}</strong>
                        <span className="tag">{CATEGORY_META[q.category].short}</span>
                        <span className={`tag ${qLvlMeta.badgeClass}`} title={qLvlMeta.description}>
                          {qLvlMeta.short} · {qLvl.bloomCode}
                        </span>
                        <span className="tag">{q.patternName ?? q.subtopic}</span>
                        {q.frYear && <span className="tag tag-flag">{q.frYear}</span>}
                        {rec?.flagged && <span className="tag tag-flag">Ragu-Ragu</span>}
                      </div>
                      <span className={`tag ${sc.isCorrect ? 'tag-pass' : 'tag-err'}`}>
                        Skor +{sc.score} / 5
                      </span>
                    </div>

                    {q.audioScript && (
                      <div className="toefl-transcript-box" style={{ marginBottom: '0.65rem' }}>
                        <div className="material-mini-label" style={{ color: 'var(--status-pass)' }}>
                          Transkrip Audio Listening {q.passageTitle ? `· ${q.passageTitle}` : ''}
                        </div>
                        <pre className="toefl-transcript-pre">{q.audioScript}</pre>
                      </div>
                    )}

                    <p style={{ fontWeight: 500, marginBottom: '0.65rem', whiteSpace: 'pre-line' }}>
                      {q.type === 'cloze' ? renderClozePrompt(q.prompt, true) : q.prompt}
                    </p>

                    <div style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', marginBottom: '0.5rem' }}>
                      Jawabanmu:{' '}
                      <strong style={{ color: 'var(--ink-primary)' }}>
                        {q.type === 'cloze'
                          ? rec?.clozeInput || '(Kosong)'
                          : rec?.selectedLabel || '(Kosong)'}
                      </strong>
                      {' · '}
                      Kunci:{' '}
                      <strong style={{ color: 'var(--status-pass)' }}>
                        {q.type === 'cloze'
                          ? (q.clozeAnswers ?? []).join(' / ')
                          : q.correctLabel || 'Belum ditentukan'}
                      </strong>
                    </div>

                    {rec?.rationale && (
                      <div style={{ fontSize: '0.84rem', marginBottom: '0.5rem' }}>
                        <strong>Alasanmu:</strong> {rec.rationale}
                      </div>
                    )}

                    {q.mnemonic && (
                      <div className="mnemonic-callout">
                        <strong>Mnemonik / Jembatan Keledai:</strong>{' '}
                        <span className="mono">{q.mnemonic}</span>
                      </div>
                    )}
                    {q.fastTrick && (
                      <div className="trick-callout">
                        <strong>Trik Cepat:</strong> {q.fastTrick}
                      </div>
                    )}
                    {q.explanation && (
                      <div className="explanation-callout">
                        <strong>Pembahasan:</strong> {q.explanation}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </div>
    );
  }

  // Live Exam Workspace
  const isRevealed = activeConfig.mode === 'active' && Boolean(revealedIds[currentQuestion.id]);
  const liveScore = scoreSingleQuestion(currentQuestion, currentRecord);
  const answeredCount = questions.filter((q) => scoreSingleQuestion(q, answers[q.id]).isAnswered).length;
  const flaggedCount = Object.values(answers).filter((a) => a.flagged).length;

  const requestFinish = () => {
    if (answeredCount < questions.length || flaggedCount > 0) {
      setConfirmOpen(true);
    } else {
      finalizeExam();
    }
  };

  return (
    <div>
      {/* Official CAT Examination Strip */}
      <div className="exam-strip">
        <div>
          <div className="exam-strip-title">{activeConfig.title}</div>
          <div className="exam-strip-meta">
            Mode: {activeConfig.mode === 'cat' ? 'CAT Simulasi Ujian' : 'Belajar Aktif (Cognitive Mirror)'} ·
            Terjawab {answeredCount}/{questions.length} · Ragu {flaggedCount}
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <div
            className={`exam-clock ${secondsLeft <= 300 ? 'urgent' : ''}`}
            aria-live="off"
            aria-label={`Sisa waktu ${formatDuration(secondsLeft)}`}
          >
            {formatDuration(secondsLeft)}
          </div>
          <button
            type="button"
            className="btn btn-sm"
            style={{ background: '#ffffff', color: 'var(--ink-primary)', borderColor: '#ffffff' }}
            onClick={() => setIsPaused((p) => !p)}
          >
            {isPaused ? 'Lanjut Timer' : 'Jeda'}
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={requestFinish}>
            Selesai & Nilai
          </button>
        </div>
      </div>

      {/* Asymmetric Split-Desk */}
      <div className="exam-desk">
        <section className="question-paper" aria-label="Lembar soal aktif">
          <div className="question-header-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <span className="question-num">
                Soal {currentIndex + 1} / {questions.length}
              </span>
              <span className="tag">{CATEGORY_META[currentQuestion.category].short}</span>
              {(() => {
                const lvl = getEffectiveLevel(currentQuestion);
                const meta = LEVEL_META[lvl.difficultyLevel];
                return (
                  <span className={`tag ${meta.badgeClass}`} title={`${meta.label}: ${meta.description}`}>
                    {meta.short} · {lvl.bloomCode}
                  </span>
                );
              })()}
              <span className="tag">
                {activeConfig.mode === 'active'
                  ? currentQuestion.patternName ?? currentQuestion.subtopic
                  : currentQuestion.subtopic}
              </span>
              {activeConfig.mode === 'active' && currentQuestion.frYear && (
                <span className="tag tag-flag">{currentQuestion.frYear}</span>
              )}
              {currentQuestion.type === 'tkp_weighted' && (
                <span className="tag tag-flag">Bobot 1-5</span>
              )}
            </div>
            <button
              type="button"
              className={`btn btn-sm ${currentRecord.flagged ? 'btn-primary' : 'btn-ghost'}`}
              onClick={() => updateAnswer({ flagged: !currentRecord.flagged })}
            >
              {currentRecord.flagged ? 'Ditandai Ragu (F)' : 'Tandai Ragu (F)'}
            </button>
          </div>

          {currentQuestion.svgFigure && (
            <div
              className="svg-figure-box"
              dangerouslySetInnerHTML={{ __html: currentQuestion.svgFigure }}
            />
          )}

          {/* TOEFL Listening Audio Player (Web Speech API) */}
          {currentQuestion.audioScript && (() => {
            const playsUsed = audioPlays[currentQuestion.id] ?? 0;
            const isRealCatLimitReached = activeConfig.mode === 'cat' && playsUsed >= 1 && !isPlayingAudio;
            const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window;
            return (
              <div className="toefl-audio-box" role="region" aria-label="Pemutar Audio TOEFL Listening">
                <div className="toefl-audio-header">
                  <div>
                    <div className="material-mini-label" style={{ color: 'var(--status-pass)' }}>
                      TOEFL Listening Audio {currentQuestion.toeflPart ? `· ${currentQuestion.toeflPart}` : ''}
                      {currentQuestion.passageTitle ? ` · ${currentQuestion.passageTitle}` : ''}
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                      {isPlayingAudio
                        ? `Sedang diputar · Pembicara: ${activeSpeaker || 'Narrator'}...`
                        : activeConfig.mode === 'cat'
                          ? `Mode Real ETS: Audio hanya dapat diputar 1x (Sudah diputar: ${playsUsed}/1)`
                          : `Mode Belajar Aktif: Audio dapat diulang bebas (Diputar: ${playsUsed}x)`}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', alignItems: 'center' }}>
                    {activeConfig.mode === 'active' && (
                      <select
                        aria-label="Kecepatan audio"
                        className="select"
                        style={{ width: 'auto', padding: '0.3rem 0.55rem', fontSize: '0.78rem' }}
                        value={audioRate}
                        onChange={(e) => setAudioRate(Number(e.target.value))}
                      >
                        <option value={0.85}>0.85x (Pelan)</option>
                        <option value={1.0}>1.0x (Normal ETS)</option>
                        <option value={1.15}>1.15x (Cepat)</option>
                      </select>
                    )}
                    {isPlayingAudio ? (
                      <button type="button" className="btn btn-primary btn-sm" onClick={stopAudio}>
                        ■ Hentikan Audio
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        disabled={!hasSpeech || isRealCatLimitReached}
                        onClick={() =>
                          playAudioScript(currentQuestion.id, currentQuestion.audioScript!, audioRate)
                        }
                      >
                        {isRealCatLimitReached ? '✓ Audio Selesai (1/1)' : '▶ Putar Audio Listening'}
                      </button>
                    )}
                    {(activeConfig.mode === 'active' || !hasSpeech) && (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setShowTranscript((v) => !v)}
                      >
                        {showTranscript ? 'Sembunyikan Transkrip' : 'Lihat Transkrip'}
                      </button>
                    )}
                  </div>
                </div>

                {!hasSpeech && (
                  <p style={{ fontSize: '0.8rem', color: 'var(--status-err)', marginTop: '0.45rem' }}>
                    Browser tidak mendukung Web Speech Synthesis. Klik "Lihat Transkrip" untuk membaca skrip dialog.
                  </p>
                )}

                {showTranscript && (activeConfig.mode === 'active' || !hasSpeech) && (
                  <pre className="toefl-transcript-pre" style={{ marginTop: '0.65rem' }}>
                    {currentQuestion.audioScript}
                  </pre>
                )}
              </div>
            );
          })()}

          {/* TOEFL Reading Academic Passage Reader */}
          {currentQuestion.passageText && (
            <div className="toefl-passage-box" role="region" aria-label="Teks bacaan TOEFL Reading">
              {currentQuestion.passageTitle && (
                <div className="toefl-passage-title">{currentQuestion.passageTitle}</div>
              )}
              <div className="toefl-passage-body">
                {currentQuestion.passageText.split('\n\n').map((para, pIdx) => (
                  <p key={pIdx} style={{ marginBottom: '0.65rem' }}>
                    <span className="mono toefl-para-num">[{pIdx + 1}]</span> {para}
                  </p>
                ))}
              </div>
            </div>
          )}

          <p className="question-prompt" style={{ whiteSpace: 'pre-line' }}>
            {currentQuestion.type === 'cloze'
              ? renderClozePrompt(currentQuestion.prompt, isRevealed)
              : currentQuestion.prompt}
          </p>

          {/* Cloze Input OR Multiple Choice Options */}
          {currentQuestion.type === 'cloze' ? (
            <div className="field-group">
              <label htmlFor="cloze-answer-input" className="field-label">
                Ketik jawaban isian singkat (Active Recall):
              </label>
              <input
                id="cloze-answer-input"
                type="text"
                className="input"
                placeholder={
                  currentQuestion.clozeHint
                    ? `Petunjuk: ${currentQuestion.clozeHint}`
                    : 'Ketik kata kunci jawaban...'
                }
                value={currentRecord.clozeInput ?? ''}
                onChange={(e) => updateAnswer({ clozeInput: e.target.value })}
              />
            </div>
          ) : (
            <div className="option-list" role="radiogroup" aria-label="Pilihan jawaban">
              {currentQuestion.options.map((opt) => {
                const isSelected = currentRecord.selectedLabel === opt.label;
                const isCorrectOpt =
                  isRevealed &&
                  (currentQuestion.type === 'tkp_weighted'
                    ? opt.weight === 5
                    : opt.label === currentQuestion.correctLabel);
                const isWrongSelected = isRevealed && isSelected && !isCorrectOpt;

                return (
                  <button
                    key={opt.label}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    className={`option-btn ${isSelected ? 'selected' : ''} ${
                      isCorrectOpt ? 'correct-reveal' : ''
                    } ${isWrongSelected ? 'wrong-reveal' : ''}`}
                    onClick={() => updateAnswer({ selectedLabel: opt.label })}
                  >
                    <span className="option-key">{opt.label}</span>
                    <span style={{ flex: 1 }}>
                      {opt.text}
                      {isRevealed && currentQuestion.type === 'tkp_weighted' && opt.weight !== undefined && (
                        <strong className="mono" style={{ marginLeft: '0.5rem', color: 'var(--accent-seal)' }}>
                          [Skor {opt.weight}]
                        </strong>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Active Learning / Cognitive Mirror Scaffold */}
          {activeConfig.mode === 'active' && (
            <div className="mirror-box">
              <h4>Protokol Belajar Aktif (Cognitive Mirror)</h4>

              <div className="field-group" style={{ marginBottom: '0.7rem' }}>
                <label htmlFor="rationale-input" className="field-label">
                  Alasan singkatmu (opsional, untuk mencegah ilusi paham):
                </label>
                <input
                  id="rationale-input"
                  type="text"
                  className="input"
                  placeholder="Contoh: Pemisahan fungsi masuk unsur Kegiatan Pengendalian PP 60/2008..."
                  value={currentRecord.rationale ?? ''}
                  onChange={(e) => updateAnswer({ rationale: e.target.value })}
                />
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {(currentQuestion.mnemonic || currentQuestion.fastTrick) &&
                  !currentRecord.hintUsed &&
                  !isRevealed && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => updateAnswer({ hintUsed: true })}
                    >
                      Buka Mnemonik & Trik Cepat (Moda M1)
                    </button>
                  )}
                <button
                  type="button"
                  className="btn btn-ink btn-sm"
                  disabled={!liveScore.isAnswered}
                  onClick={() =>
                    setRevealedIds((prev) => ({ ...prev, [currentQuestion.id]: true }))
                  }
                >
                  {isRevealed ? 'Jawaban Sudah Diperiksa' : 'Periksa Jawaban & Pembahasan'}
                </button>
              </div>

              {(currentRecord.hintUsed || isRevealed) && currentQuestion.mnemonic && (
                <div className="mnemonic-callout">
                  <strong>Mnemonik / Jembatan Keledai:</strong>{' '}
                  <span className="mono">{currentQuestion.mnemonic}</span>
                </div>
              )}

              {(currentRecord.hintUsed || isRevealed) && currentQuestion.fastTrick && (
                <div className="trick-callout">
                  <strong>Trik Cepat:</strong> {currentQuestion.fastTrick}
                </div>
              )}

              {isRevealed && (
                <div className="explanation-callout">
                  <div style={{ marginBottom: '0.35rem' }}>
                    <strong>
                      {liveScore.isCorrect
                        ? `Tepat! (+${liveScore.score} poin)`
                        : `Skor +${liveScore.score}/5. Kunci: ${
                            currentQuestion.type === 'cloze'
                              ? (currentQuestion.clozeAnswers ?? []).join(' / ')
                              : currentQuestion.correctLabel ?? '-'
                          }`}
                    </strong>
                  </div>
                  {currentQuestion.explanation && <p>{currentQuestion.explanation}</p>}

                  {!liveScore.isCorrect && (
                    <div style={{ marginTop: '0.75rem' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.35rem' }}>
                        Catat penyebab kesalahan ke Error Log:
                      </div>
                      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                        {ALL_ERROR_TAGS.map((tag: ErrorTag) => (
                          <button
                            key={tag}
                            type="button"
                            className={`btn btn-sm ${
                              currentRecord.errorTag === tag ? 'btn-primary' : 'btn-ghost'
                            }`}
                            onClick={() => updateAnswer({ errorTag: tag })}
                          >
                            {tag}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Previous / Next Navigation */}
          <div className="exam-footer-controls">
            <button
              type="button"
              className="btn btn-ghost"
              disabled={currentIndex === 0}
              onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            >
              Sebelumnya
            </button>
            <span className="mono" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
              Pintasan: A-E / 1-5 pilih · Panah pindah · F ragu
            </span>
            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                className="btn btn-ink"
                onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
              >
                Soal Berikutnya
              </button>
            ) : (
              <button type="button" className="btn btn-primary" onClick={requestFinish}>
                Kumpulkan Jawaban
              </button>
            )}
          </div>
        </section>

        {/* Right Side: Tactile CAT Matrix Navigator with Section Quick-Jump */}
        <aside className="ledger-panel" aria-label="Navigator nomor soal">
          <div className="section-kicker">Navigasi CAT BKN</div>
          <h2 className="section-title">Peta Nomor Soal</h2>

          {sectionRanges.length > 1 && (
            <div className="section-jump-bar" aria-label="Lompat subtes">
              {sectionRanges.map((sec) => {
                const isActiveSec = currentIndex >= sec.startIdx && currentIndex <= sec.endIdx;
                return (
                  <button
                    key={`${sec.category}-${sec.startIdx}`}
                    type="button"
                    className={`btn btn-sm ${isActiveSec ? 'btn-ink' : 'btn-ghost'}`}
                    onClick={() => setCurrentIndex(sec.startIdx)}
                  >
                    {CATEGORY_META[sec.category].short} ({sec.startIdx + 1}-{sec.endIdx + 1})
                  </button>
                );
              })}
            </div>
          )}

          <div className={`nav-matrix ${questions.length > 35 ? 'nav-matrix-scroll' : ''}`}>
            {questions.map((q, idx) => {
              const rec = answers[q.id];
              const isAns = scoreSingleQuestion(q, rec).isAnswered;
              const isFlag = Boolean(rec?.flagged);
              const isCurr = idx === currentIndex;
              return (
                <button
                  key={q.id}
                  type="button"
                  className={`matrix-cell ${isCurr ? 'active' : ''} ${
                    isFlag ? 'flagged' : isAns ? 'answered' : ''
                  }`}
                  aria-label={`Soal ${idx + 1}${isFlag ? ', ditandai ragu' : isAns ? ', sudah dijawab' : ', belum dijawab'}`}
                  aria-current={isCurr ? 'step' : undefined}
                  onClick={() => setCurrentIndex(idx)}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="legend-row">
            <span>
              <span className="legend-dot" style={{ background: 'var(--status-pass)' }} />
              Dijawab ({answeredCount})
            </span>
            <span>
              <span
                className="legend-dot"
                style={{ background: 'var(--status-flag-soft)', border: '1px solid var(--status-flag)' }}
              />
              Ragu ({flaggedCount})
            </span>
            <span>
              <span
                className="legend-dot"
                style={{ background: 'var(--bg-paper)', border: '1px solid var(--border-hairline)' }}
              />
              Kosong ({questions.length - answeredCount})
            </span>
          </div>

          <div
            style={{
              marginTop: '1.1rem',
              paddingTop: '0.9rem',
              borderTop: '1px solid var(--border-hairline)',
              fontSize: '0.82rem',
              color: 'var(--ink-secondary)',
            }}
          >
            {activeConfig.officialType === 'skb_real' ? (
              <>
                <strong>Strategi 90 Menit SKB:</strong> BPKP 40 mnt, Kemenkeu 32 mnt, CAATs & AI 13
                mnt, cek ragu 5 mnt. Tidak ada nilai minus untuk jawaban salah.
              </>
            ) : (
              <>
                <strong>Strategi 100 Menit SKD:</strong> TKP 35 mnt, TWK 25 mnt, TIU 35 mnt, cek
                ragu 5 mnt. Jangan biarkan soal kosong karena tidak ada nilai minus.
              </>
            )}
          </div>
        </aside>
      </div>

      {/* CAT BKN Submit Confirmation Modal (Closable with Escape) */}
      {confirmOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-finish-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setConfirmOpen(false);
          }}
        >
          <div className="modal-dialog" style={{ maxWidth: '480px' }}>
            <div className="section-kicker">Konfirmasi Akhir Ujian CAT</div>
            <h2 id="confirm-finish-title" className="section-title" style={{ marginBottom: '0.7rem' }}>
              Yakin Ingin Mengakhiri & Menilai Ujian?
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', marginBottom: '1rem' }}>
              Sisa waktu masih <strong className="mono">{formatDuration(secondsLeft)}</strong>.
              Periksa ringkasan jawabanmu sebelum dikumpulkan:
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '0.6rem',
                marginBottom: '1.25rem',
              }}
            >
              <div className="telemetry-cell">
                <div className="telemetry-label">Dijawab</div>
                <div className="telemetry-value">{answeredCount}</div>
              </div>
              <div className="telemetry-cell">
                <div className="telemetry-label">Kosong</div>
                <div className="telemetry-value" style={{ color: 'var(--accent-seal)' }}>
                  {questions.length - answeredCount}
                </div>
              </div>
              <div className="telemetry-cell">
                <div className="telemetry-label">Ragu-Ragu</div>
                <div className="telemetry-value" style={{ color: 'var(--status-flag)' }}>
                  {flaggedCount}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-ghost" onClick={() => setConfirmOpen(false)}>
                Kembali Mengerjakan (Esc)
              </button>
              <button type="button" className="btn btn-primary" onClick={finalizeExam}>
                Ya, Akhiri & Hitung Skor
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
