import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  CognitiveLevel,
  ErrorTag,
  ExamCategory,
  ExamLaunchConfig,
  ExamSessionResult,
  ExamSetNumber,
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
} from '../utils/scoring';
import {
  buildExamQuestionsWithSnapshots,
  clearActiveExamDraft,
  computeLiveDraftTiming,
  loadActiveExamDraft,
  saveActiveExamDraft,
  type ActiveExamDraft,
  type SavedQuestionOrder,
} from '../utils/examDraft';
import {
  findActiveSpeakerAtTime,
  formatAudioClock,
  getToeflAudioEntry,
  parseAudioScriptLines,
  selectBestSpeechVoices,
} from '../utils/toeflAudio';
import type { CloudUser } from '../services/cloudAuth';
import { isVipMember } from '../utils/accessControl';
import {
  formatPerQuestionClock,
  getQuestionTargetSec,
  getQuestionTimerStatus,
  loadPerQuestionTimerPrefs,
  shouldTickQuestionTimer,
} from '../utils/perQuestionTimer';
import { FormattedFormulaText } from './FormattedFormulaText';
import { FormattedExplanation } from './FormattedExplanation';
import { GoogleLogoIcon } from './AuthModal';

interface ExamViewProps {
  activeTrack: ExamTrack;
  allQuestions: UniversalQuestion[];
  activeConfig: ExamLaunchConfig | null;
  user?: CloudUser | null;
  onStartExam: (config: ExamLaunchConfig) => void;
  onCompleteSession: (result: ExamSessionResult) => void;
  onExitToDashboard: () => void;
  onGoMaterials?: () => void;
  onOpenLogin?: () => void;
  onRunningChange?: (running: boolean) => void;
  onDraftChange?: (draft: ActiveExamDraft | null) => void;
  savedFlashcardQuestionIds?: string[];
  onSaveToFlashcard?: (question: UniversalQuestion) => void;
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
  user = null,
  onStartExam,
  onCompleteSession,
  onExitToDashboard,
  onGoMaterials,
  onOpenLogin,
  onRunningChange,
  onDraftChange,
  savedFlashcardQuestionIds = [],
  onSaveToFlashcard,
}: ExamViewProps) {
  const initialDraft = useMemo(() => {
    if (!activeConfig?.sessionId) return null;
    const saved = loadActiveExamDraft();
    return saved && saved.sessionId === activeConfig.sessionId ? saved : null;
  }, [activeConfig?.sessionId]);

  const [sessionBundle, setSessionBundle] = useState<{
    sessionId: string;
    questions: UniversalQuestion[];
    optionSnapshots: Record<string, SavedQuestionOrder>;
  }>(() => {
    const built = buildExamQuestionsWithSnapshots(
      allQuestions,
      activeConfig,
      initialDraft?.optionSnapshots
    );
    return {
      sessionId: activeConfig?.sessionId ?? '',
      questions: built.questions,
      optionSnapshots: built.optionSnapshots,
    };
  });

  const questions = sessionBundle.questions;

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

  const initialLiveTiming = useMemo(
    () => (initialDraft ? computeLiveDraftTiming(initialDraft, Date.now()) : null),
    [initialDraft]
  );

  const [currentIndex, setCurrentIndex] = useState(() => initialDraft?.currentIndex ?? 0);
  const [answers, setAnswers] = useState<Record<string, UserAnswerRecord>>(
    () => initialDraft?.answers ?? {}
  );
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>(
    () => initialDraft?.revealedIds ?? {}
  );
  const [secondsLeft, setSecondsLeft] = useState(
    () => initialLiveTiming?.secondsLeft ?? (activeConfig?.durationMin ?? 15) * 60
  );
  const [elapsedSec, setElapsedSec] = useState(() => initialLiveTiming?.elapsedSec ?? 0);
  const [isPaused, setIsPaused] = useState(() => initialDraft?.isPaused ?? false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [navOpen, setNavOpen] = useState(false);
  const [navPinned, setNavPinned] = useState(false);
  const [navFilter, setNavFilter] = useState<'all' | 'unanswered' | 'flagged' | 'overtime'>('all');
  const [showRationaleInput, setShowRationaleInput] = useState(false);
  const [completedResult, setCompletedResult] = useState<ExamSessionResult | null>(null);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'flagged'>('all');
  const [reviewCategory, setReviewCategory] = useState<'ALL' | ExamCategory>('ALL');
  const [reviewLevel, setReviewLevel] = useState<'ALL' | CognitiveLevel>('ALL');
  const navTriggerRef = useRef<HTMLButtonElement | null>(null);
  const initializedSessionIdRef = useRef<string>(activeConfig?.sessionId ?? '');

  // TOEFL Listening Audio Engine (Studio ETS Neural MP3 + Multi-Voice Web Speech Fallback)
  const [audioPlays, setAudioPlays] = useState<Record<string, number>>(
    () => initialDraft?.audioPlays ?? {}
  );
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);
  const [audioEngineMode, setAudioEngineMode] = useState<'studio' | 'speech'>('studio');
  const [activeSpeaker, setActiveSpeaker] = useState<string>('');
  const [audioLineIndex, setAudioLineIndex] = useState(0);
  const [audioLineTotal, setAudioLineTotal] = useState(0);
  const [audioCurrentSec, setAudioCurrentSec] = useState(0);
  const [audioDurationSec, setAudioDurationSec] = useState(0);
  const [audioRate, setAudioRate] = useState<number>(1.0);
  const [showTranscript, setShowTranscript] = useState(false);
  const audioRunIdRef = useRef(0);
  const audioElementRef = useRef<HTMLAudioElement | null>(null);

  const stopAudio = useCallback(() => {
    audioRunIdRef.current += 1;
    if (audioElementRef.current) {
      const el = audioElementRef.current;
      el.pause();
      el.removeAttribute('src');
      el.load();
      audioElementRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingAudio(false);
    setIsLoadingAudio(false);
    setActiveSpeaker('');
    setAudioLineIndex(0);
    setAudioCurrentSec(0);
  }, []);

  const playFallbackSpeech = useCallback(
    (script: string, rate: number, runId: number) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        if (audioRunIdRef.current === runId) {
          setIsPlayingAudio(false);
          setIsLoadingAudio(false);
          setActiveSpeaker('');
        }
        return;
      }

      const parsedLines = parseAudioScriptLines(script);
      if (parsedLines.length === 0) {
        if (audioRunIdRef.current === runId) {
          setIsPlayingAudio(false);
          setIsLoadingAudio(false);
        }
        return;
      }

      setAudioEngineMode('speech');
      setIsLoadingAudio(false);
      setAudioLineTotal(parsedLines.length);
      setAudioLineIndex(0);

      const startSpeaking = () => {
        if (audioRunIdRef.current !== runId) return;
        const voices = window.speechSynthesis.getVoices();
        const voiceSet = selectBestSpeechVoices(voices);
        const sameManWoman =
          Boolean(voiceSet.man && voiceSet.woman && voiceSet.man.name === voiceSet.woman.name);

        let idx = 0;
        const speakNext = () => {
          if (audioRunIdRef.current !== runId || idx >= parsedLines.length) {
            if (audioRunIdRef.current === runId) {
              setIsPlayingAudio(false);
              setActiveSpeaker('');
              setAudioLineIndex(parsedLines.length);
            }
            return;
          }
          const turn = parsedLines[idx];
          idx += 1;
          setAudioLineIndex(idx);
          setActiveSpeaker(turn.speaker);

          const utter = new SpeechSynthesisUtterance(turn.text);
          utter.lang = 'en-US';
          utter.rate = Math.max(0.75, Math.min(1.3, rate * 0.96));
          const spLower = turn.speaker.toLowerCase();
          if (spLower === 'woman' || spLower === 'student') {
            if (voiceSet.woman) utter.voice = voiceSet.woman;
            utter.pitch = sameManWoman ? 1.12 : 1.0;
          } else if (spLower === 'man' || spLower === 'professor') {
            if (voiceSet.man) utter.voice = voiceSet.man;
            utter.pitch = sameManWoman ? 0.9 : 1.0;
          } else {
            if (voiceSet.narrator) utter.voice = voiceSet.narrator;
            utter.pitch = 1.0;
          }

          utter.onend = () => {
            if (audioRunIdRef.current !== runId) return;
            const nextTurn = parsedLines[idx];
            const pauseMs =
              nextTurn && nextTurn.speaker.toLowerCase() === 'narrator' ? 750 : 450;
            window.setTimeout(speakNext, pauseMs);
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
      };

      // Ensure async browser voice lists are hydrated before picking en-US voices
      if (window.speechSynthesis.getVoices().length > 0) {
        startSpeaking();
      } else {
        let fired = false;
        const onVoicesReady = () => {
          if (fired) return;
          fired = true;
          window.speechSynthesis.removeEventListener('voiceschanged', onVoicesReady);
          startSpeaking();
        };
        window.speechSynthesis.addEventListener('voiceschanged', onVoicesReady);
        window.setTimeout(onVoicesReady, 380);
      }
    },
    []
  );

  const playAudioScript = useCallback(
    (questionId: string, script: string, rate: number) => {
      stopAudio();
      const runId = audioRunIdRef.current;
      const studioEntry = getToeflAudioEntry(questionId);
      const parsedLines = parseAudioScriptLines(script);
      if (!studioEntry && parsedLines.length === 0) return;

      setAudioPlays((prev) => ({ ...prev, [questionId]: (prev[questionId] ?? 0) + 1 }));
      setIsPlayingAudio(true);

      if (studioEntry && typeof Audio !== 'undefined') {
        setAudioEngineMode('studio');
        setIsLoadingAudio(true);
        setAudioDurationSec(studioEntry.durationSec);
        setAudioCurrentSec(0);
        setActiveSpeaker(studioEntry.cues[0]?.speaker ?? 'Narrator');

        const audio = new Audio(studioEntry.url) as HTMLAudioElement & {
          preservesPitch?: boolean;
          webkitPreservesPitch?: boolean;
        };
        audio.preload = 'auto';
        audio.playbackRate = rate;
        audio.preservesPitch = true;
        audio.webkitPreservesPitch = true;
        audioElementRef.current = audio;

        const handleLoaded = () => {
          if (audioRunIdRef.current !== runId) return;
          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            setAudioDurationSec(audio.duration);
          }
        };

        const handlePlaying = () => {
          if (audioRunIdRef.current !== runId) return;
          setIsLoadingAudio(false);
        };

        const handleTimeUpdate = () => {
          if (audioRunIdRef.current !== runId) return;
          const now = audio.currentTime;
          setAudioCurrentSec(now);
          setActiveSpeaker(findActiveSpeakerAtTime(studioEntry.cues, now));
        };

        const handleEnded = () => {
          if (audioRunIdRef.current !== runId) return;
          const total =
            Number.isFinite(audio.duration) && audio.duration > 0
              ? audio.duration
              : studioEntry.durationSec;
          setAudioCurrentSec(total);
          setIsPlayingAudio(false);
          setIsLoadingAudio(false);
          setActiveSpeaker('');
          audioElementRef.current = null;
        };

        const handleError = () => {
          if (audioRunIdRef.current !== runId) return;
          audioElementRef.current = null;
          playFallbackSpeech(script, rate, runId);
        };

        audio.addEventListener('loadedmetadata', handleLoaded);
        audio.addEventListener('playing', handlePlaying);
        audio.addEventListener('timeupdate', handleTimeUpdate);
        audio.addEventListener('ended', handleEnded);
        audio.addEventListener('error', handleError);

        void audio.play().catch(() => {
          if (audioRunIdRef.current !== runId) return;
          audioElementRef.current = null;
          playFallbackSpeech(script, rate, runId);
        });
        return;
      }

      playFallbackSpeech(script, rate, runId);
    },
    [playFallbackSpeech, stopAudio]
  );

  // Apply playback speed immediately when toggled during studio MP3 playback
  useEffect(() => {
    if (audioElementRef.current) {
      audioElementRef.current.playbackRate = audioRate;
    }
  }, [audioRate]);

  // Stop audio on unmount or question switch
  useEffect(() => {
    stopAudio();
    setShowTranscript(false);
    setShowRationaleInput(false);
  }, [currentIndex, stopAudio]);

  useEffect(() => () => stopAudio(), [stopAudio]);

  // Notify parent when active exam is running so global mobile bottom nav yields to Exam Dock
  const isLiveExam = Boolean(activeConfig && questions.length > 0 && !completedResult);
  useEffect(() => {
    onRunningChange?.(isLiveExam);
    return () => onRunningChange?.(false);
  }, [isLiveExam, onRunningChange]);

  // Warn user before accidentally closing or refreshing tab during a live exam
  useEffect(() => {
    if (!isLiveExam) return;
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isLiveExam]);

  // Lock background scroll while popup navigator overlay is open (not when pinned inline)
  useEffect(() => {
    if (!navOpen || navPinned) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [navOpen, navPinned]);

  // Synchronize state ONLY when switching to a different exam sessionId (never wipe on resume!)
  useEffect(() => {
    if (!activeConfig) {
      initializedSessionIdRef.current = '';
      setSessionBundle({ sessionId: '', questions: [], optionSnapshots: {} });
      return;
    }
    const targetSessionId = activeConfig.sessionId ?? '';
    if (initializedSessionIdRef.current === targetSessionId && sessionBundle.questions.length > 0) {
      return;
    }

    stopAudio();
    const saved = loadActiveExamDraft();
    const matching =
      saved && targetSessionId && saved.sessionId === targetSessionId ? saved : null;
    const built = buildExamQuestionsWithSnapshots(
      allQuestions,
      activeConfig,
      matching?.optionSnapshots
    );

    initializedSessionIdRef.current = targetSessionId;
    setSessionBundle({
      sessionId: targetSessionId,
      questions: built.questions,
      optionSnapshots: built.optionSnapshots,
    });
    const liveTiming = matching ? computeLiveDraftTiming(matching, Date.now()) : null;
    setCurrentIndex(matching?.currentIndex ?? 0);
    setAnswers(matching?.answers ?? {});
    setRevealedIds(matching?.revealedIds ?? {});
    setAudioPlays(matching?.audioPlays ?? {});
    setShowTranscript(false);
    setShowRationaleInput(false);
    setSecondsLeft(liveTiming ? liveTiming.secondsLeft : activeConfig.durationMin * 60);
    setElapsedSec(liveTiming ? liveTiming.elapsedSec : 0);
    setIsPaused(matching?.isPaused ?? false);
    setConfirmOpen(false);
    setNavOpen(false);
    setNavFilter('all');
    setCompletedResult(null);
    setReviewFilter('all');
    setReviewCategory('ALL');
    setReviewLevel('ALL');
  }, [activeConfig, allQuestions, sessionBundle.questions.length, stopAudio]);

  // Continuously persist active exam progress so navigating Home and resuming keeps answers & timer
  useEffect(() => {
    if (
      !activeConfig?.sessionId ||
      completedResult ||
      questions.length === 0 ||
      sessionBundle.sessionId !== activeConfig.sessionId
    ) {
      return;
    }
    const draft: ActiveExamDraft = {
      sessionId: activeConfig.sessionId,
      config: activeConfig,
      optionSnapshots: sessionBundle.optionSnapshots,
      currentIndex,
      answers,
      revealedIds,
      audioPlays,
      secondsLeft,
      elapsedSec,
      isPaused,
      updatedAt: Date.now(),
    };
    saveActiveExamDraft(draft);
    onDraftChange?.(draft);
  }, [
    activeConfig,
    answers,
    audioPlays,
    completedResult,
    currentIndex,
    elapsedSec,
    isPaused,
    onDraftChange,
    questions.length,
    revealedIds,
    secondsLeft,
    sessionBundle.optionSnapshots,
    sessionBundle.sessionId,
  ]);

  const finalizeExam = useCallback(() => {
    if (!activeConfig || completedResult) return;
    stopAudio();
    setConfirmOpen(false);
    clearActiveExamDraft();
    onDraftChange?.(null);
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
  }, [
    activeConfig,
    answers,
    completedResult,
    elapsedSec,
    onCompleteSession,
    onDraftChange,
    questions,
    stopAudio,
  ]);

  // Countdown timer — uses wall-clock delta so background tabs never pause an unpaused exam
  useEffect(() => {
    if (!activeConfig || completedResult || isPaused || questions.length === 0) return;
    let lastTickMs = Date.now();
    const syncElapsed = () => {
      const now = Date.now();
      const deltaSec = Math.floor((now - lastTickMs) / 1000);
      if (deltaSec <= 0) return;
      lastTickMs += deltaSec * 1000;
      setElapsedSec((e) => e + deltaSec);
      setSecondsLeft((prev) => Math.max(0, prev - deltaSec));
    };
    const timer = window.setInterval(syncElapsed, 1000);
    const onVisChange = () => {
      if (document.visibilityState === 'visible') syncElapsed();
    };
    document.addEventListener('visibilitychange', onVisChange);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisChange);
    };
  }, [activeConfig, completedResult, isPaused, questions.length]);

  useEffect(() => {
    if (activeConfig && !completedResult && questions.length > 0 && secondsLeft === 0) {
      finalizeExam();
    }
  }, [activeConfig, completedResult, finalizeExam, questions.length, secondsLeft]);

  const effectivePerQuestionTimer = useMemo(
    () => activeConfig?.perQuestionTimer ?? loadPerQuestionTimerPrefs(),
    [activeConfig?.perQuestionTimer]
  );

  const currentQuestion = questions[currentIndex];
  const isCurrentQuestionRevealed = Boolean(
    activeConfig &&
      currentQuestion &&
      activeConfig.mode === 'active' &&
      revealedIds[currentQuestion.id]
  );

  // Per-question stopwatch: ticks ONLY for the active open question.
  // - Leaving a question pauses & saves its accumulated seconds in answers[q.id].timeSpentSec.
  // - Returning to a question resumes from that exact saved second (no elapsed bleed from other questions).
  // - Mode Belajar (active) freezes automatically once the question's explanation is revealed.
  useEffect(() => {
    const activeQId = currentQuestion?.id;
    if (
      !activeQId ||
      !shouldTickQuestionTimer({
        hasActiveExam: Boolean(activeConfig && questions.length > 0),
        isCompleted: Boolean(completedResult),
        isPaused,
        mode: activeConfig?.mode ?? 'cat',
        isCurrentQuestionRevealed,
      })
    ) {
      return;
    }

    let lastTickMs = Date.now();
    const syncQuestionElapsed = () => {
      const now = Date.now();
      const deltaSec = Math.floor((now - lastTickMs) / 1000);
      if (deltaSec <= 0) return;
      lastTickMs += deltaSec * 1000;
      setAnswers((prev) => {
        const base = prev[activeQId] ?? {
          questionId: activeQId,
          flagged: false,
          hintUsed: false,
          timeSpentSec: 0,
        };
        return {
          ...prev,
          [activeQId]: {
            ...base,
            timeSpentSec: (base.timeSpentSec || 0) + deltaSec,
          },
        };
      });
    };

    const intervalId = window.setInterval(syncQuestionElapsed, 250);
    const onVisChange = () => {
      if (document.visibilityState === 'visible') syncQuestionElapsed();
    };
    document.addEventListener('visibilitychange', onVisChange);
    return () => {
      window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisChange);
    };
  }, [
    activeConfig?.mode,
    activeConfig?.sessionId,
    completedResult,
    currentQuestion?.id,
    isCurrentQuestionRevealed,
    isPaused,
    questions.length,
  ]);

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

  // Close confirm modal / popup navigator with Escape + keyboard shortcuts during live exam
  useEffect(() => {
    if (!activeConfig || completedResult || !currentQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (confirmOpen) {
        if (e.key === 'Escape') setConfirmOpen(false);
        return;
      }
      if (navOpen && !navPinned && e.key === 'Escape') {
        e.preventDefault();
        setNavOpen(false);
        navTriggerRef.current?.focus();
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
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        if (navPinned) {
          setNavPinned(false);
          setNavOpen(false);
        } else {
          setNavOpen((v) => !v);
        }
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
  }, [
    activeConfig,
    completedResult,
    confirmOpen,
    currentQuestion,
    currentRecord.flagged,
    navOpen,
    navPinned,
    questions.length,
    updateAnswer,
  ]);

  // Empty state if user navigates to Exam tab directly without picking a preset
  if (!activeConfig || questions.length === 0) {
    const getSkdSetIds = (setNum: ExamSetNumber) => {
      const inSet = allQuestions.filter((q) => q.examSet === setNum);
      return [
        ...inSet.filter((q) => q.category === 'TWK').slice(0, 30),
        ...inSet.filter((q) => q.category === 'TIU').slice(0, 35),
        ...inSet.filter((q) => q.category === 'TKP').slice(0, 45),
      ].map((q) => q.id);
    };

    const getSkbSetIds = (setNum: 1 | 2 | 3) => {
      const inSet = allQuestions.filter((q) => q.examSet === setNum);
      return [
        ...inSet.filter((q) => q.category === 'SKB_BPKP').slice(0, 45),
        ...inSet.filter((q) => q.category === 'SKB_KEMENKEU').slice(0, 40),
        ...inSet.filter((q) => q.category === 'CAATS').slice(0, 15),
      ].map((q) => q.id);
    };

    const getToeflSetIds = (setNum: 1 | 2 | 3) => {
      const inSet = allQuestions.filter((q) => q.examSet === setNum);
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
                  Simulasi Real SKD CPNS 2026 (110 Soal · 100 Menit · 4 Sesi)
                </div>
                <div style={{ display: 'flex', gap: '0.55rem', flexWrap: 'wrap' }}>
                  {([1, 2, 3, 4] as const).map((setNum) => {
                    const ids = getSkdSetIds(setNum);
                    return (
                      <button
                        key={`skd-${setNum}`}
                        type="button"
                        className={setNum === 4 ? 'btn btn-primary' : 'btn btn-ghost'}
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
    const wrongQuestions = questions.filter((q) => !scoreSingleQuestion(q, answers[q.id]).isCorrect);
    const flaggedTotalCount = questions.filter((q) => Boolean(answers[q.id]?.flagged)).length;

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
    const totalAnswered = completedResult.breakdown.reduce((a, b) => a + b.answered, 0);
    const avgSecPerQuestion = Math.round(completedResult.durationSec / Math.max(1, questions.length));

    const isOfficialSkd = completedResult.officialType === 'skd_real';
    const allSkdPassed =
      isOfficialSkd &&
      (['TWK', 'TIU', 'TKP'] as const).every((cat) => {
        const b = completedResult.breakdown.find((x) => x.category === cat);
        return Boolean(b?.passed);
      });

    const handleRetryWrong = () => {
      if (wrongQuestions.length === 0) return;
      onStartExam({
        title: `Perbaikan Soal Salah (${wrongQuestions.length} Soal)`,
        mode: 'active',
        shuffleOptions: activeConfig.shuffleOptions,
        durationMin: Math.max(8, Math.ceil(wrongQuestions.length * 1.2)),
        questionIds: wrongQuestions.map((q) => q.id),
        perQuestionTimer: effectivePerQuestionTimer,
      });
    };

    const handleRetryFull = () => {
      onStartExam({ ...activeConfig, sessionId: undefined });
    };

    return (
      <div className="result-shell">
        <header className="result-header">
          <div className="result-header-copy">
            <div className="section-kicker">Hasil Evaluasi Latihan</div>
            <h1 className="page-title result-title">{completedResult.title}</h1>
          </div>
          <div className="result-header-actions">
            <button type="button" className="btn btn-primary btn-sm" onClick={handleRetryFull}>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
              </svg>
              <span>Ulangi Sesi</span>
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onExitToDashboard}>
              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 10.5L12 3l9 7.5" />
                <path d="M5 9.5V20h14V9.5" />
              </svg>
              <span>Beranda</span>
            </button>
          </div>
        </header>

        {/* Post-test prompt for guests to save score and unlock further sessions */}
        {!isVipMember(user) && onOpenLogin && (
          <section className="ledger-panel post-test-lock-card" aria-label="Simpan skor dan lanjut latihan">
            <div style={{ flex: '1 1 320px' }}>
              <h2 className="section-title" style={{ marginBottom: '4px' }}>
                Simpan skor &amp; lanjutkan latihan berikutnya
              </h2>
              <p style={{ fontSize: '14px', color: 'var(--ink-secondary)' }}>
                Masuk untuk menyimpan hasil tryout ini dan membuka Sesi 2, Sesi 3, Simulasi SKB,
                Paket TIU 2026, materi, serta rumus cepat.
              </p>
            </div>
            <button type="button" className="google-signin-btn" style={{ width: 'auto' }} onClick={onOpenLogin}>
              <GoogleLogoIcon size={18} />
              <span>Masuk dengan Google</span>
            </button>
          </section>
        )}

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
            <div className="mono verdict-score">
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
              <div className="verdict-title">{completedResult.toeflScore.cpnsEligibility}</div>
              <div className="mono verdict-sub-line">
                Listening {completedResult.toeflScore.listeningScaled} ({completedResult.toeflScore.listeningRaw}/{completedResult.toeflScore.listeningTotal}) ·{' '}
                Structure {completedResult.toeflScore.structureScaled} ({completedResult.toeflScore.structureRaw}/{completedResult.toeflScore.structureTotal}) ·{' '}
                Reading {completedResult.toeflScore.readingScaled} ({completedResult.toeflScore.readingRaw}/{completedResult.toeflScore.readingTotal})
              </div>
            </div>
            <div className="mono verdict-score">
              {completedResult.toeflScore.totalScaled} / 677
            </div>
          </div>
        )}

        {/* Summary Metrics + Category Breakdown + Cognitive Levels */}
        <section className="ledger-panel result-summary-panel" aria-label="Ringkasan hasil skor">
          <div className="result-kpi-grid">
            <div className="result-kpi-card result-kpi-hero">
              <div className="result-kpi-top">
                <span className="result-kpi-label">Total Skor</span>
                <span className={`tag ${pct >= 70 ? 'tag-pass' : 'tag-err'}`}>{pct}%</span>
              </div>
              <div className="result-kpi-value mono">
                {completedResult.totalScore}
                <span className="result-kpi-denom"> / {completedResult.maxScore}</span>
              </div>
              <div className="meter-bar" aria-hidden="true">
                <div
                  className={`meter-fill ${pct >= 70 ? 'passed' : ''}`}
                  style={{ width: `${Math.min(100, pct)}%` }}
                />
              </div>
            </div>

            <div className="result-kpi-card">
              <div className="result-kpi-label">Waktu</div>
              <div className="result-kpi-value mono">{formatDuration(completedResult.durationSec)}</div>
              <div className="result-kpi-sub">{avgSecPerQuestion} dtk/soal</div>
            </div>

            <div className="result-kpi-card">
              <div className="result-kpi-label">Terjawab</div>
              <div className="result-kpi-value mono">
                {totalAnswered}
                <span className="result-kpi-denom">/{questions.length}</span>
              </div>
              <div className="result-kpi-sub">
                {completedResult.mode === 'cat' ? 'Mode CAT' : 'Belajar Aktif'}
              </div>
            </div>
          </div>

          {/* Desktop Table Breakdown */}
          <div className="result-breakdown-desktop">
            <table className="ledger-table result-breakdown-table">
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
                    <td className="mono nowrap-cell">
                      {b.score} / {b.maxScore}
                    </td>
                    <td className="mono nowrap-cell">
                      {b.correctCount} / {b.total}
                    </td>
                    <td className="mono nowrap-cell">{b.passingGrade ?? '70%'}</td>
                    <td className="nowrap-cell">
                      <span className={`tag tag-nowrap ${b.passed ? 'tag-pass' : 'tag-err'}`}>
                        {b.passed ? 'Memenuhi' : 'Perlu Latihan'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Reflow Cards (Zero Horizontal Scroll, Zero Clipped Badges) */}
          <div className="result-breakdown-mobile" aria-label="Rincian kategori">
            {completedResult.breakdown.map((b) => {
              const catPct = b.maxScore > 0 ? Math.round((b.score / b.maxScore) * 100) : 0;
              return (
                <div key={`m-${b.category}`} className="result-cat-card">
                  <div className="result-cat-head">
                    <strong className="result-cat-name">{CATEGORY_META[b.category].label}</strong>
                    <span className={`tag tag-nowrap ${b.passed ? 'tag-pass' : 'tag-err'}`}>
                      {b.passed ? 'Memenuhi' : 'Perlu Latihan'}
                    </span>
                  </div>
                  <div className="meter-bar" aria-hidden="true">
                    <div
                      className={`meter-fill ${b.passed ? 'passed' : ''}`}
                      style={{ width: `${Math.min(100, catPct)}%` }}
                    />
                  </div>
                  <div className="result-cat-stats">
                    <div className="result-cat-stat">
                      <span>Skor</span>
                      <strong className="mono">
                        {b.score}/{b.maxScore}
                      </strong>
                    </div>
                    <div className="result-cat-stat">
                      <span>Benar</span>
                      <strong className="mono">
                        {b.correctCount}/{b.total}
                      </strong>
                    </div>
                    <div className="result-cat-stat">
                      <span>Ambang Batas</span>
                      <strong className="mono">{b.passingGrade ?? '70%'}</strong>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {levelBreakdown.length > 0 && (
            <div className="result-level-section">
              <div className="result-subhead">Capaian Level Kognitif</div>
              <div className="result-level-grid">
                {levelBreakdown.map(({ level, meta, total, correct, pct: lvlPct }) => (
                  <div key={level} className="result-level-card">
                    <div className="result-level-label">
                      <span className={`result-level-dot dot-${level.toLowerCase()}`} aria-hidden="true" />
                      <span>
                        {meta.short} · {meta.bloomRange}
                      </span>
                    </div>
                    <div className="result-level-row">
                      <strong className="result-level-pct mono">{lvlPct}%</strong>
                      <span className="result-level-count mono">
                        {correct}/{total} tepat
                      </span>
                    </div>
                    <div className="meter-bar" aria-hidden="true">
                      <div
                        className={`meter-fill ${lvlPct >= 70 ? 'passed' : ''}`}
                        style={{ width: `${Math.min(100, lvlPct)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Question-by-Question Review */}
        <section className="ledger-panel result-review-panel" aria-labelledby="review-heading">
          <div className="result-review-head">
            <div>
              <div className="section-kicker">Pembahasan, Mnemonik &amp; Trik Cepat</div>
              <h2 id="review-heading" className="section-title">
                Tinjauan Per Soal ({filteredReview.length})
              </h2>
            </div>

            <div className="result-review-controls">
              <div
                className={`result-review-selects ${
                  completedResult.breakdown.length > 1 ? 'has-two' : ''
                }`}
              >
                {completedResult.breakdown.length > 1 && (
                  <select
                    aria-label="Filter kategori tinjauan"
                    className="select result-filter-select"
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
                  className="select result-filter-select"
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
              </div>

              <div className="segmented-group result-review-tabs" role="tablist" aria-label="Filter status jawaban">
                {(
                  [
                    { id: 'all', label: `Semua (${questions.length})` },
                    { id: 'wrong', label: `Salah (${wrongQuestions.length})` },
                    { id: 'flagged', label: `Ragu (${flaggedTotalCount})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={reviewFilter === tab.id}
                    className={`segmented-btn ${reviewFilter === tab.id ? 'active' : ''}`}
                    onClick={() => setReviewFilter(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filteredReview.length === 0 ? (
            <div className="state-box">Tidak ada soal pada filter ini.</div>
          ) : (
            <div className="result-q-list">
              {filteredReview.map((q) => {
                const idx = questions.findIndex((item) => item.id === q.id);
                const rec = answers[q.id];
                const sc = scoreSingleQuestion(q, rec);
                const qLvl = getEffectiveLevel(q);
                const qLvlMeta = LEVEL_META[qLvl.difficultyLevel];
                const userAnswerText =
                  q.type === 'cloze'
                    ? rec?.clozeInput || 'Kosong'
                    : rec?.selectedLabel || 'Kosong';
                const keyAnswerText =
                  q.type === 'cloze'
                    ? (q.clozeAnswers ?? []).join(' / ')
                    : q.correctLabel || 'Belum ditentukan';

                return (
                  <article key={q.id} className="result-q-card">
                    <div className="result-q-head">
                      <div className="result-q-ident">
                        <strong className="mono result-q-num">#{idx + 1}</strong>
                        <span className="result-q-cat">{CATEGORY_META[q.category].short}</span>
                        <span
                          className={`tag tag-nowrap ${qLvlMeta.badgeClass}`}
                          title={qLvlMeta.description}
                        >
                          {qLvlMeta.short} · {qLvl.bloomCode}
                        </span>
                        {rec?.flagged && <span className="tag tag-nowrap tag-flag">Ragu</span>}
                        {(() => {
                          const spent = rec?.timeSpentSec ?? 0;
                          const target = getQuestionTargetSec(
                            effectivePerQuestionTimer,
                            q.category
                          );
                          if (spent <= 0 && target === null) return null;
                          const st = getQuestionTimerStatus(spent, target);
                          return (
                            <span
                              className={`tag tag-nowrap mono ${
                                st.isOvertime ? 'tag-err' : 'tag-time'
                              }`}
                              title={
                                target !== null
                                  ? `Waktu pengerjaan ${formatPerQuestionClock(spent)} / target ${formatPerQuestionClock(target)}`
                                  : `Waktu pengerjaan ${formatPerQuestionClock(spent)}`
                              }
                            >
                              {formatPerQuestionClock(spent)}
                              {target !== null ? ` / ${formatPerQuestionClock(target)}` : ''}
                              {st.isOvertime ? ` (+${st.overtimeSec}d)` : ''}
                            </span>
                          );
                        })()}
                      </div>
                      <span className={`tag tag-nowrap ${sc.isCorrect ? 'tag-pass' : 'tag-err'}`}>
                        +{sc.score} / 5
                      </span>
                    </div>

                    {(q.patternName || q.subtopic || q.frYear) && (
                      <div className="result-q-meta">
                        <span>{q.patternName ?? q.subtopic}</span>
                        {q.frYear && <span> · {q.frYear}</span>}
                      </div>
                    )}

                    {q.audioScript && (
                      <div className="toefl-transcript-card" style={{ marginBottom: '12px' }}>
                        <div className="toefl-transcript-head">
                          Transkrip Audio Listening {q.passageTitle ? `· ${q.passageTitle}` : ''}
                        </div>
                        <div className="toefl-transcript-lines">
                          {parseAudioScriptLines(q.audioScript).map((item, lIdx) => (
                            <p key={lIdx} className="toefl-transcript-line">
                              {item.hasLabel && (
                                <span className="toefl-transcript-speaker">{item.speaker}:</span>
                              )}
                              <span>{item.text}</span>
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    {q.svgFigure && (
                      <div
                        className="svg-figure-box result-svg-box"
                        dangerouslySetInnerHTML={{ __html: q.svgFigure }}
                      />
                    )}

                    <p className="result-q-prompt">
                      {q.type === 'cloze' ? renderClozePrompt(q.prompt, true) : q.prompt}
                    </p>

                    {(() => {
                      const userOpt = q.options.find((o) => o.label === rec?.selectedLabel);
                      const keyOpt = q.options.find((o) => o.label === q.correctLabel);
                      const isTkp = q.type === 'tkp_weighted';
                      const userWeight = isTkp ? userOpt?.weight : undefined;
                      return (
                        <div className="result-answer-strip">
                          <div className="result-answer-col">
                            <div className="result-answer-head">
                              <span className="result-answer-label">Jawabanmu</span>
                              {userWeight !== undefined && (
                                <span className={`exp-weight-badge is-w${userWeight}`}>
                                  Skor {userWeight}/5
                                </span>
                              )}
                            </div>
                            <strong className={`result-answer-val ${sc.isCorrect ? 'is-pass' : 'is-err'}`}>
                              {userAnswerText}
                            </strong>
                            {userOpt?.svgFigure ? (
                              <div
                                className="result-option-svg"
                                dangerouslySetInnerHTML={{ __html: userOpt.svgFigure }}
                              />
                            ) : (
                              userOpt?.text && (
                                <p className="result-answer-copy">{userOpt.text}</p>
                              )
                            )}
                          </div>
                          <div className="result-answer-col">
                            <div className="result-answer-head">
                              <span className="result-answer-label">Kunci Jawaban</span>
                              {isTkp && (
                                <span className="exp-weight-badge is-w5">Skor 5/5 · Terbaik</span>
                              )}
                            </div>
                            <strong className="result-answer-val is-pass">{keyAnswerText}</strong>
                            {keyOpt?.svgFigure ? (
                              <div
                                className="result-option-svg"
                                dangerouslySetInnerHTML={{ __html: keyOpt.svgFigure }}
                              />
                            ) : (
                              keyOpt?.text && (
                                <p className="result-answer-copy">{keyOpt.text}</p>
                              )
                            )}
                          </div>
                        </div>
                      );
                    })()}

                    {rec?.rationale && (
                      <div className="result-rationale-note">
                        <strong>Alasanmu:</strong> {rec.rationale}
                      </div>
                    )}

                    {(q.explanation || q.fastTrick || q.mnemonic) && (
                      <div className="explanation-suite">
                        <div className="exp-suite-head">
                          <div className="exp-suite-title-group">
                            <span className="exp-suite-kicker">Pembahasan Lengkap</span>
                            {q.patternName && (
                              <span className="exp-suite-pattern">{q.patternName}</span>
                            )}
                          </div>
                          {q.frYear && <span className="tag">{q.frYear}</span>}
                        </div>

                        {q.explanation && (
                          <FormattedExplanation
                            text={q.explanation}
                            question={q}
                            selectedLabel={rec?.selectedLabel}
                          />
                        )}

                        {(q.fastTrick || q.mnemonic) && (
                          <div className="exp-recall-grid">
                            {q.fastTrick && (
                              <div className="trick-callout exp-recall-card">
                                <div className="callout-head">
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                                  </svg>
                                  <span>Trik Cepat</span>
                                </div>
                                <FormattedFormulaText text={q.fastTrick} variant="trick" />
                              </div>
                            )}
                            {q.mnemonic && (
                              <div className="mnemonic-callout exp-recall-card">
                                <div className="callout-head">
                                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                    <path d="M9 18h6" />
                                    <path d="M10 22h4" />
                                    <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
                                  </svg>
                                  <span>Jembatan Keledai</span>
                                </div>
                                <FormattedFormulaText text={q.mnemonic} variant="mnemonic" />
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* End-of-Practice Next Step CTA Card */}
        <section className="result-end-cta" aria-labelledby="result-next-heading">
          <div className="result-end-cta-copy">
            <div className="section-kicker">Langkah Selanjutnya</div>
            <h2 id="result-next-heading" className="result-end-cta-title">
              {wrongQuestions.length > 0
                ? `Tuntaskan ${wrongQuestions.length} soal yang belum maksimal`
                : 'Semua soal pada sesi ini sudah dikuasai'}
            </h2>
            <p className="result-end-cta-desc">
              {wrongQuestions.length > 0
                ? 'Ulangi khusus soal yang salah atau kosong agar pola soal dan trik cepatnya menempel sebelum masuk ke paket tryout penuh.'
                : 'Pertahankan akurasimu dengan melanjut ke topik materi berikutnya atau coba simulasi penuh berwaktu.'}
            </p>
          </div>

          <div className="result-end-cta-actions">
            {wrongQuestions.length > 0 ? (
              <button type="button" className="btn btn-primary" onClick={handleRetryWrong}>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
                <span>Latih Ulang Soal Salah ({wrongQuestions.length})</span>
              </button>
            ) : (
              <button type="button" className="btn btn-primary" onClick={onExitToDashboard}>
                <span>Lanjut Latihan Lainnya</span>
              </button>
            )}

            <button type="button" className="btn btn-lime" onClick={handleRetryFull}>
              <span>Ulangi Sesi Penuh</span>
            </button>

            {onGoMaterials && (
              <button type="button" className="btn btn-ghost" onClick={onGoMaterials}>
                <span>Pelajari Materi Lain</span>
              </button>
            )}

            {wrongQuestions.length > 0 && (
              <button type="button" className="btn btn-ghost" onClick={onExitToDashboard}>
                <span>Ke Beranda</span>
              </button>
            )}
          </div>
        </section>
      </div>
    );
  }

  // Live Exam Workspace
  const isRevealed = isCurrentQuestionRevealed;
  const isPerQuestionTimerEnabled = Boolean(effectivePerQuestionTimer?.enabled);
  const currentQuestionTargetSec = getQuestionTargetSec(
    effectivePerQuestionTimer,
    currentQuestion.category
  );
  const currentQuestionTimerStatus = getQuestionTimerStatus(
    currentRecord.timeSpentSec ?? 0,
    currentQuestionTargetSec
  );
  const liveScore = scoreSingleQuestion(currentQuestion, currentRecord);
  const answeredCount = questions.filter((q) => scoreSingleQuestion(q, answers[q.id]).isAnswered).length;
  const unansweredCount = questions.length - answeredCount;
  const flaggedCount = Object.values(answers).filter((a) => a.flagged).length;
  const progressPct = questions.length > 0 ? Math.round((answeredCount / questions.length) * 100) : 0;

  const navItemsWithStatus = questions.map((q, idx) => {
    const rec = answers[q.id];
    const isAns = scoreSingleQuestion(q, rec).isAnswered;
    const isFlag = Boolean(rec?.flagged);
    const qSpent = rec?.timeSpentSec ?? 0;
    const qTarget = getQuestionTargetSec(effectivePerQuestionTimer, q.category);
    const isOvertime = qTarget !== null && qSpent > qTarget;
    return { q, idx, isAns, isFlag, qSpent, qTarget, isOvertime };
  });

  const overtimeCount = navItemsWithStatus.filter((item) => item.isOvertime).length;

  const filteredNavItems = navItemsWithStatus.filter((item) => {
    if (navFilter === 'unanswered') return !item.isAns;
    if (navFilter === 'flagged') return item.isFlag;
    if (navFilter === 'overtime') return item.isOvertime;
    return true;
  });

  const requestFinish = () => {
    setNavOpen(false);
    if (answeredCount < questions.length || flaggedCount > 0) {
      setConfirmOpen(true);
    } else {
      finalizeExam();
    }
  };

  const closeOverlayNavigator = () => {
    setNavOpen(false);
    navTriggerRef.current?.focus();
  };

  const toggleNavigator = () => {
    if (navPinned) {
      setNavPinned(false);
      setNavOpen(false);
    } else {
      setNavOpen((v) => !v);
    }
  };

  const handleJumpToQuestion = (idx: number) => {
    setCurrentIndex(idx);
    if (!navPinned) {
      setNavOpen(false);
    }
  };

  const renderNavigatorPanel = (mode: 'pinned' | 'popup') => (
    <div className="exam-nav-inner">
      {mode === 'popup' && <div className="exam-sheet-handle" aria-hidden="true" />}

      <div className="exam-nav-header">
        <div>
          <div className="section-kicker" style={{ marginBottom: '2px' }}>
            Navigasi CAT BKN
          </div>
          <h2 className="exam-nav-title">
            Peta Soal{' '}
            <span className="mono" style={{ fontSize: '14px', color: 'var(--ink-muted)' }}>
              ({answeredCount}/{questions.length})
            </span>
          </h2>
        </div>

        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <button
            type="button"
            className="btn btn-ghost btn-sm exam-pin-btn"
            onClick={() => {
              if (navPinned) {
                setNavPinned(false);
                setNavOpen(false);
              } else {
                setNavPinned(true);
                setNavOpen(false);
              }
            }}
          >
            {navPinned ? 'Jadikan Popup' : 'Sematkan'}
          </button>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              if (mode === 'pinned') {
                setNavPinned(false);
              } else {
                closeOverlayNavigator();
              }
            }}
          >
            Tutup
          </button>
        </div>
      </div>

      {/* Status Filter Tabs (Semua / Belum Dijawab / Ragu) */}
      <div className="exam-nav-filters" role="group" aria-label="Filter status nomor soal">
        <button
          type="button"
          className={`exam-filter-pill ${navFilter === 'all' ? 'active' : ''}`}
          aria-pressed={navFilter === 'all'}
          onClick={() => setNavFilter('all')}
        >
          Semua ({questions.length})
        </button>
        <button
          type="button"
          className={`exam-filter-pill ${navFilter === 'unanswered' ? 'active' : ''}`}
          aria-pressed={navFilter === 'unanswered'}
          onClick={() => setNavFilter('unanswered')}
        >
          Belum ({unansweredCount})
        </button>
        <button
          type="button"
          className={`exam-filter-pill ${navFilter === 'flagged' ? 'active' : ''}`}
          aria-pressed={navFilter === 'flagged'}
          onClick={() => setNavFilter('flagged')}
        >
          Ragu ({flaggedCount})
        </button>
        {isPerQuestionTimerEnabled && (
          <button
            type="button"
            className={`exam-filter-pill ${navFilter === 'overtime' ? 'active is-overtime-filter' : ''}`}
            aria-pressed={navFilter === 'overtime'}
            onClick={() => setNavFilter('overtime')}
          >
            Lewat ({overtimeCount})
          </button>
        )}
      </div>

      {sectionRanges.length > 1 && (
        <div className="section-jump-bar" aria-label="Lompat subtes">
          {sectionRanges.map((sec) => {
            const isActiveSec = currentIndex >= sec.startIdx && currentIndex <= sec.endIdx;
            return (
              <button
                key={`${sec.category}-${sec.startIdx}`}
                type="button"
                className={`btn btn-sm ${isActiveSec ? 'btn-ink' : 'btn-ghost'}`}
                onClick={() => {
                  setNavFilter('all');
                  handleJumpToQuestion(sec.startIdx);
                }}
              >
                {CATEGORY_META[sec.category].short} ({sec.startIdx + 1}-{sec.endIdx + 1})
              </button>
            );
          })}
        </div>
      )}

      <div className="exam-nav-scroll">
        {filteredNavItems.length === 0 ? (
          <div className="state-box" style={{ padding: '16px', margin: '12px 0' }}>
            <p style={{ fontSize: '13px', fontWeight: 600 }}>
              {navFilter === 'unanswered'
                ? 'Semua soal sudah terjawab'
                : navFilter === 'overtime'
                  ? 'Belum ada soal yang melebihi target waktu'
                  : 'Belum ada soal yang ditandai ragu'}
            </p>
          </div>
        ) : (
          <div className="nav-matrix">
            {filteredNavItems.map(({ q, idx, isAns, isFlag, qSpent, qTarget, isOvertime }) => {
              const isCurr = idx === currentIndex;
              const timeTitle =
                qTarget !== null
                  ? ` · Waktu ${formatPerQuestionClock(qSpent)}/${formatPerQuestionClock(qTarget)}${
                      isOvertime ? ` (+${qSpent - qTarget}d)` : ''
                    }`
                  : '';
              return (
                <button
                  key={q.id}
                  type="button"
                  className={`matrix-cell ${isCurr ? 'active' : ''} ${
                    isFlag ? 'flagged' : isAns ? 'answered' : ''
                  } ${isOvertime ? 'overtime' : ''}`}
                  title={`Soal ${idx + 1}${timeTitle}`}
                  aria-label={`Soal ${idx + 1}${isFlag ? ', ditandai ragu' : isAns ? ', sudah dijawab' : ', belum dijawab'}${isOvertime ? ', melebihi target waktu' : ''}`}
                  aria-current={isCurr ? 'step' : undefined}
                  onClick={() => handleJumpToQuestion(idx)}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <div className="exam-nav-footer">
        <div className="legend-row">
          <span>
            <span className="legend-dot" style={{ background: 'var(--brand-blue)' }} />
            Dijawab ({answeredCount})
          </span>
          <span>
            <span
              className="legend-dot"
              style={{ background: 'var(--brand-lime)', border: '1px solid var(--border-strong)' }}
            />
            Ragu ({flaggedCount})
          </span>
          <span>
            <span
              className="legend-dot"
              style={{ background: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)' }}
            />
            Belum ({unansweredCount})
          </span>
          {isPerQuestionTimerEnabled && (
            <span>
              <span className="legend-dot" style={{ background: 'var(--status-err-bright)' }} />
              Lewat batas ({overtimeCount})
            </span>
          )}
        </div>

        <p className="exam-nav-tip">
          {activeConfig.officialType === 'toefl_real' ? (
            <>
              <strong>Tips TOEFL ITP:</strong> Tidak ada pengurangan nilai untuk jawaban salah.
              Pastikan semua nomor terisi sebelum waktu habis.
            </>
          ) : activeConfig.officialType === 'skb_real' ? (
            <>
              <strong>Strategi 90 Menit SKB:</strong> BPKP 40 mnt, Kemenkeu 32 mnt, CAATs 13 mnt,
              cek ragu 5 mnt. Tidak ada nilai minus.
            </>
          ) : (
            <>
              <strong>Strategi 100 Menit SKD:</strong> TKP 35 mnt, TWK 25 mnt, TIU 35 mnt, cek ragu
              5 mnt. Jangan biarkan soal kosong.
            </>
          )}
        </p>
      </div>
    </div>
  );

  return (
    <div className="exam-shell">
      {/* Compact Sticky CAT Examination Header + Thin Progress Line */}
      <div className="exam-strip">
        <div className="exam-strip-row">
          <div className="exam-strip-info">
            <div className="exam-strip-title" title={activeConfig.title}>
              {activeConfig.title}
            </div>
            <div className="exam-strip-meta">
              {activeConfig.mode === 'cat' ? 'Simulasi CAT' : 'Belajar + Pembahasan'} · Soal{' '}
              <span className="mono">{currentIndex + 1}/{questions.length}</span> · Terjawab{' '}
              <span className="mono">{answeredCount}</span>
            </div>
          </div>

          <div
            className={`exam-clock ${secondsLeft <= 300 ? 'urgent warning' : ''}`}
            aria-live="off"
            aria-label={`Sisa waktu ${formatDuration(secondsLeft)}`}
          >
            {formatDuration(secondsLeft)}
          </div>

          <div className="exam-strip-controls">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              aria-label={isPaused ? 'Lanjutkan timer ujian' : 'Jeda timer ujian'}
              onClick={() => setIsPaused((p) => !p)}
            >
              {isPaused ? (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
              ) : (
                <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <rect x="6" y="4" width="4" height="16" rx="1" />
                  <rect x="14" y="4" width="4" height="16" rx="1" />
                </svg>
              )}
              <span>{isPaused ? 'Lanjut' : 'Jeda'}</span>
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              aria-label="Selesai dan kumpulkan ujian"
              onClick={requestFinish}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>Selesai</span>
            </button>
          </div>
        </div>

        <div
          className="exam-progress-track"
          role="progressbar"
          aria-label="Progres soal terjawab"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="exam-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      {/* Focus-First Workspace (Centered by default, or split when Pinned on >= 1200px) */}
      <div className={`exam-workspace ${navPinned ? 'exam-workspace-pinned' : ''}`}>
        <section className="question-paper" aria-label="Lembar soal aktif">
          <div className="question-header-row">
            <div className="question-header-meta">
              <span className="question-num">
                Soal {currentIndex + 1} dari {questions.length}
              </span>
              <span className="tag tag-blue">{CATEGORY_META[currentQuestion.category].short}</span>
              <span className="question-subtopic-text">{currentQuestion.subtopic}</span>
            </div>
            <div className="question-header-right">
              {currentQuestionTargetSec !== null && (
                <div
                  className={`q-timer-pill q-timer-${currentQuestionTimerStatus.tone} ${
                    isRevealed ? 'is-frozen' : isPaused ? 'is-paused' : ''
                  }`}
                  role="timer"
                  aria-live="off"
                  aria-label={
                    currentQuestionTimerStatus.isOvertime
                      ? `Waktu soal ${formatPerQuestionClock(currentQuestionTimerStatus.spentSec)} dari target ${formatPerQuestionClock(currentQuestionTargetSec)}, melewati batas ${currentQuestionTimerStatus.overtimeSec} detik`
                      : `Waktu soal ${formatPerQuestionClock(currentQuestionTimerStatus.spentSec)} dari target ${formatPerQuestionClock(currentQuestionTargetSec)}`
                  }
                >
                  <span className="q-timer-dot" aria-hidden="true" />
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="13" r="8" />
                    <path d="M12 9v4l2.5 1.5" />
                    <path d="M9 2h6" />
                  </svg>
                  <span className="q-timer-readout mono">
                    {formatPerQuestionClock(currentQuestionTimerStatus.spentSec)}
                    <span className="q-timer-sep">/</span>
                    {formatPerQuestionClock(currentQuestionTargetSec)}
                  </span>
                  {currentQuestionTimerStatus.isOvertime && (
                    <span className="q-timer-over-badge mono">
                      +{currentQuestionTimerStatus.overtimeSec}d
                    </span>
                  )}
                  {isRevealed ? (
                    <span className="q-timer-state-tag">Selesai</span>
                  ) : isPaused ? (
                    <span className="q-timer-state-tag">Jeda</span>
                  ) : null}
                  <span className="q-timer-bar" aria-hidden="true">
                    <span
                      className="q-timer-bar-fill"
                      style={{ width: `${currentQuestionTimerStatus.progressPct}%` }}
                    />
                  </span>
                </div>
              )}
              {currentQuestion.type === 'tkp_weighted' && (
                <span className="tag">Bobot 1-5</span>
              )}
              {currentRecord.flagged && <span className="tag tag-lime">Ditandai Ragu</span>}
            </div>
          </div>

          {currentQuestion.svgFigure && (
            <div
              className="svg-figure-box"
              dangerouslySetInnerHTML={{ __html: currentQuestion.svgFigure }}
            />
          )}

          {/* TOEFL Listening Blue Capsule Audio Player (design.md Section 5 — Studio ETS MP3 + Fallback) */}
          {currentQuestion.audioScript && (() => {
            const parsedLines = parseAudioScriptLines(currentQuestion.audioScript);
            const studioEntry = getToeflAudioEntry(currentQuestion.id);
            const hasStudioAudio = Boolean(studioEntry);
            const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window;
            const canPlayAudio = hasStudioAudio || hasSpeech;
            const playsUsed = audioPlays[currentQuestion.id] ?? 0;
            const isRealCatLimitReached = activeConfig.mode === 'cat' && playsUsed >= 1 && !isPlayingAudio;
            const speedOptions = [0.85, 1.0, 1.15];

            const usingStudioTrack = hasStudioAudio && audioEngineMode === 'studio';
            const totalDuration = usingStudioTrack
              ? Math.max(1, audioDurationSec || studioEntry!.durationSec)
              : 0;
            const totalLines = Math.max(1, audioLineTotal || parsedLines.length);
            const currentLine = isPlayingAudio
              ? Math.min(audioLineIndex, totalLines)
              : audioLineIndex >= totalLines && playsUsed > 0
                ? totalLines
                : 0;

            const audioPct = usingStudioTrack
              ? Math.min(
                  100,
                  Math.round(
                    ((isPlayingAudio
                      ? audioCurrentSec
                      : playsUsed > 0 && audioCurrentSec > 0
                        ? totalDuration
                        : 0) /
                      totalDuration) *
                      100
                  )
                )
              : Math.round((currentLine / totalLines) * 100);

            const clockLabel = usingStudioTrack
              ? `${formatAudioClock(isPlayingAudio ? audioCurrentSec : playsUsed > 0 && audioCurrentSec > 0 ? totalDuration : 0)} / ${formatAudioClock(totalDuration)}`
              : `${String(currentLine).padStart(2, '0')}/${String(totalLines).padStart(2, '0')}`;

            return (
              <div className="toefl-audio-wrap" role="region" aria-label="Pemutar Audio TOEFL Listening">
                <div className="toefl-audio-capsule">
                  {/* Primary Circular Neon-Lime Play/Stop Button (48px tap target) */}
                  <button
                    type="button"
                    className={`toefl-play-fab ${isPlayingAudio ? 'is-playing' : ''}`}
                    disabled={!canPlayAudio || isRealCatLimitReached}
                    aria-label={
                      isPlayingAudio
                        ? 'Hentikan audio TOEFL Listening'
                        : isRealCatLimitReached
                          ? 'Audio sudah diputar 1 kali (batas Real ETS)'
                          : 'Putar audio TOEFL Listening'
                    }
                    onClick={() => {
                      if (isPlayingAudio) {
                        stopAudio();
                      } else {
                        playAudioScript(
                          currentQuestion.id,
                          currentQuestion.audioScript!,
                          activeConfig.mode === 'cat' ? 1.0 : audioRate
                        );
                      }
                    }}
                  >
                    {isPlayingAudio ? (
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <rect x="6" y="6" width="12" height="12" rx="2" />
                      </svg>
                    ) : isRealCatLimitReached ? (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ marginLeft: '2px' }}>
                        <polygon points="6 4 20 12 6 20 6 4" />
                      </svg>
                    )}
                  </button>

                  {/* Center: Track Metadata, Live Speaker Equalizer & Progress Bar */}
                  <div className="toefl-audio-body">
                    <div className="toefl-audio-top">
                      <div className="toefl-audio-title">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                        </svg>
                        <span>
                          Listening{currentQuestion.toeflPart ? ` · ${currentQuestion.toeflPart}` : ''}
                          {currentQuestion.passageTitle ? ` · ${currentQuestion.passageTitle}` : ''}
                        </span>
                      </div>

                      <span className="toefl-audio-badge mono">
                        {activeConfig.mode === 'cat'
                          ? `Real ETS ${playsUsed}/1`
                          : hasStudioAudio
                            ? `Studio ETS · ${playsUsed}x`
                            : `Diputar ${playsUsed}x`}
                      </span>
                    </div>

                    <div className="toefl-audio-status">
                      {isLoadingAudio ? (
                        <span className="toefl-speaker-live">Memuat audio studio ETS…</span>
                      ) : isPlayingAudio ? (
                        <span className="toefl-speaker-live">
                          <span className="toefl-audio-eq" aria-hidden="true">
                            <i />
                            <i />
                            <i />
                            <i />
                          </span>
                          <span>Pembicara: {activeSpeaker || 'Narrator'}</span>
                        </span>
                      ) : isRealCatLimitReached ? (
                        <span>Audio selesai diputar (batas 1x mode Real ETS)</span>
                      ) : (
                        <span>
                          {activeConfig.mode === 'cat'
                            ? 'Audio standar ETS en-US · Tekan Putar (1x kesempatan)'
                            : hasStudioAudio
                              ? 'Audio standar ETS en-US (Man, Woman & Narrator)'
                              : 'Tekan Putar untuk mendengar audio dialog'}
                        </span>
                      )}
                    </div>

                    <div className="toefl-audio-progress-row">
                      <div
                        className="toefl-audio-progress"
                        role="progressbar"
                        aria-label="Progres pemutaran audio"
                        aria-valuenow={audioPct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div className="toefl-audio-progress-fill" style={{ width: `${audioPct}%` }} />
                      </div>
                      <span className="toefl-audio-counter mono">{clockLabel}</span>
                    </div>
                  </div>

                  {/* Right / Bottom Controls: Pill Speed Switcher & Transcript Toggle */}
                  {(activeConfig.mode === 'active' || !canPlayAudio) && (
                    <div className="toefl-audio-controls">
                      {activeConfig.mode === 'active' && (
                        <div className="toefl-speed-group" role="group" aria-label="Kecepatan audio">
                          {speedOptions.map((rate) => (
                            <button
                              key={rate}
                              type="button"
                              className={`toefl-speed-btn mono ${audioRate === rate ? 'active' : ''}`}
                              aria-pressed={audioRate === rate}
                              onClick={() => setAudioRate(rate)}
                            >
                              {rate}x
                            </button>
                          ))}
                        </div>
                      )}
                      <button
                        type="button"
                        className={`toefl-transcript-btn ${showTranscript ? 'active' : ''}`}
                        aria-expanded={showTranscript}
                        onClick={() => setShowTranscript((v) => !v)}
                      >
                        {showTranscript ? 'Tutup Transkrip' : 'Transkrip'}
                      </button>
                    </div>
                  )}
                </div>

                {!canPlayAudio && (
                  <p className="toefl-audio-fallback-note">
                    Browser tidak mendukung pemutaran suara otomatis. Buka tombol &ldquo;Transkrip&rdquo; untuk membaca skrip dialog.
                  </p>
                )}

                {showTranscript && (activeConfig.mode === 'active' || !canPlayAudio) && (
                  <div className="toefl-transcript-card">
                    <div className="toefl-transcript-head">Transkrip Audio Dialog</div>
                    <div className="toefl-transcript-lines">
                      {parsedLines.map((item, lIdx) => (
                        <p key={lIdx} className="toefl-transcript-line">
                          {item.hasLabel && (
                            <span className="toefl-transcript-speaker">{item.speaker}:</span>
                          )}
                          <span>{item.text}</span>
                        </p>
                      ))}
                    </div>
                  </div>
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
                name="clozeAnswer"
                type="text"
                autoComplete="off"
                className="input"
                placeholder={
                  currentQuestion.clozeHint
                    ? `Petunjuk: ${currentQuestion.clozeHint}`
                    : 'Ketik kata kunci jawaban…'
                }
                value={currentRecord.clozeInput ?? ''}
                onChange={(e) => updateAnswer({ clozeInput: e.target.value })}
              />
            </div>
          ) : (() => {
            const hasVisualOptions = currentQuestion.options.some((o) => Boolean(o.svgFigure));
            return (
              <div
                className={`option-list ${hasVisualOptions ? 'option-list-visual' : ''}`}
                role="radiogroup"
                aria-label="Pilihan jawaban"
              >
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
                      aria-label={opt.svgFigure ? `Opsi ${opt.label}: ${opt.text}` : undefined}
                      className={`option-btn ${hasVisualOptions ? 'option-btn-visual' : ''} ${
                        isSelected ? 'selected' : ''
                      } ${isCorrectOpt ? 'correct-reveal' : ''} ${
                        isWrongSelected ? 'wrong-reveal' : ''
                      }`}
                      onClick={() => updateAnswer({ selectedLabel: opt.label })}
                    >
                      <span className="option-key">{opt.label}</span>
                      {opt.svgFigure ? (
                        <span
                          className="option-svg-box"
                          dangerouslySetInnerHTML={{ __html: opt.svgFigure }}
                        />
                      ) : (
                        <span style={{ flex: 1 }}>
                          {opt.text}
                          {isRevealed &&
                            currentQuestion.type === 'tkp_weighted' &&
                            opt.weight !== undefined && (
                              <strong
                                className="mono"
                                style={{ marginLeft: '0.5rem', color: 'var(--accent-seal)' }}
                              >
                                [Skor {opt.weight}]
                              </strong>
                            )}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            );
          })()}

          {/* Active Learning Controls (Progressive Disclosure) */}
          {activeConfig.mode === 'active' && (
            <div className="mirror-box">
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                <button
                  type="button"
                  className="btn btn-ink btn-sm"
                  disabled={!liveScore.isAnswered}
                  onClick={() =>
                    setRevealedIds((prev) => ({ ...prev, [currentQuestion.id]: true }))
                  }
                >
                  {isRevealed ? 'Pembahasan Dibuka' : 'Periksa Jawaban & Pembahasan'}
                </button>
                {(currentQuestion.mnemonic || currentQuestion.fastTrick) &&
                  !currentRecord.hintUsed &&
                  !isRevealed && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() => updateAnswer({ hintUsed: true })}
                    >
                      Buka Trik Cepat
                    </button>
                  )}
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setShowRationaleInput((v) => !v)}
                >
                  {showRationaleInput ? 'Sembunyikan Catatan' : 'Catat Alasan'}
                </button>
              </div>

              {showRationaleInput && (
                <div className="field-group" style={{ marginTop: '12px', marginBottom: 0 }}>
                  <label htmlFor="rationale-input" className="field-label">
                    Alasan singkat memilih jawaban ini (opsional):
                  </label>
                  <input
                    id="rationale-input"
                    name="answerRationale"
                    type="text"
                    autoComplete="off"
                    className="input"
                    placeholder="Tulis alasan singkatmu di sini…"
                    value={currentRecord.rationale ?? ''}
                    onChange={(e) => updateAnswer({ rationale: e.target.value })}
                  />
                </div>
              )}

              {currentRecord.hintUsed && !isRevealed && currentQuestion.mnemonic && (
                <div className="mnemonic-callout">
                  <div className="callout-head">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M9 18h6" />
                      <path d="M10 22h4" />
                      <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
                    </svg>
                    <span>Jembatan Keledai</span>
                  </div>
                  <FormattedFormulaText text={currentQuestion.mnemonic} variant="mnemonic" />
                </div>
              )}

              {currentRecord.hintUsed && !isRevealed && currentQuestion.fastTrick && (
                <div className="trick-callout">
                  <div className="callout-head">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                    </svg>
                    <span>Trik Cepat</span>
                  </div>
                  <FormattedFormulaText text={currentQuestion.fastTrick} variant="trick" />
                </div>
              )}

              {isRevealed && (
                <div className={`explanation-suite ${liveScore.isCorrect ? 'is-pass' : 'is-review'}`}>
                  <div className="exp-suite-head">
                    <div className="exp-suite-title-group">
                      <span
                        className={`tag tag-nowrap ${liveScore.isCorrect ? 'tag-pass' : 'tag-warn'}`}
                      >
                        {liveScore.isCorrect
                          ? `Benar · +${liveScore.score} poin`
                          : `Skor +${liveScore.score}/5 · Kunci ${
                              currentQuestion.type === 'cloze'
                                ? (currentQuestion.clozeAnswers ?? []).join(' / ')
                                : currentQuestion.correctLabel ?? '-'
                            }`}
                      </span>
                      {currentQuestion.patternName && (
                        <span className="exp-suite-pattern">{currentQuestion.patternName}</span>
                      )}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                      {currentQuestion.frYear && <span className="tag">{currentQuestion.frYear}</span>}
                      {onSaveToFlashcard && (
                        <button
                          type="button"
                          className={`btn btn-sm ${
                            savedFlashcardQuestionIds.includes(currentQuestion.id)
                              ? 'btn-ghost'
                              : 'btn-ink'
                          }`}
                          onClick={() => onSaveToFlashcard(currentQuestion)}
                          disabled={savedFlashcardQuestionIds.includes(currentQuestion.id)}
                          title="Simpan soal & pembahasan ini ke deck Flashcard SRS"
                        >
                          {savedFlashcardQuestionIds.includes(currentQuestion.id)
                            ? '✓ Tersimpan di Flashcard'
                            : '+ Simpan ke Flashcard'}
                        </button>
                      )}
                    </div>
                  </div>

                  {currentQuestion.explanation && (
                    <FormattedExplanation
                      text={currentQuestion.explanation}
                      question={currentQuestion}
                      selectedLabel={currentRecord.selectedLabel}
                    />
                  )}

                  {(currentQuestion.fastTrick || currentQuestion.mnemonic) && (
                    <div className="exp-recall-grid">
                      {currentQuestion.fastTrick && (
                        <div className="trick-callout exp-recall-card">
                          <div className="callout-head">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                            </svg>
                            <span>Trik Cepat</span>
                          </div>
                          <FormattedFormulaText text={currentQuestion.fastTrick} variant="trick" />
                        </div>
                      )}
                      {currentQuestion.mnemonic && (
                        <div className="mnemonic-callout exp-recall-card">
                          <div className="callout-head">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M9 18h6" />
                              <path d="M10 22h4" />
                              <path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z" />
                            </svg>
                            <span>Jembatan Keledai</span>
                          </div>
                          <FormattedFormulaText text={currentQuestion.mnemonic} variant="mnemonic" />
                        </div>
                      )}
                    </div>
                  )}

                  {!liveScore.isCorrect && (
                    <div className="exp-error-tag-bar">
                      <div className="exp-error-tag-label">
                        Tandai penyebab kesalahan untuk evaluasi:
                      </div>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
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
        </section>

        {/* Optional Pinned Right Sidebar on Wide Desktop (>= 1200px) */}
        {navPinned && (
          <aside className="ledger-panel exam-pinned-aside" aria-label="Navigator nomor soal tersemat">
            {renderNavigatorPanel('pinned')}
          </aside>
        )}
      </div>

      {/* Show/Hide Popup Navigasi CAT BKN (Slide-over Right Drawer on Desktop/Tablet, Bottom Sheet on Mobile) */}
      {navOpen && !navPinned && (
        <div
          className="exam-nav-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeOverlayNavigator();
          }}
        >
          <aside
            id="cat-navigator-popup"
            className="exam-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Peta nomor soal CAT BKN"
          >
            {renderNavigatorPanel('popup')}
          </aside>
        </div>
      )}

      {/* Sticky Bottom Exam Action Dock (Back · Ragu · Peta Soal · Next / Kumpulkan) */}
      <div className="exam-bottom-dock-wrap">
        <nav className="exam-bottom-dock" aria-label="Kontrol navigasi soal ujian">
          <button
            type="button"
            className="exam-dock-btn"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
            aria-label="Soal sebelumnya"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M15 18l-6-6 6-6" />
            </svg>
            <span>Kembali</span>
          </button>

          <button
            type="button"
            className={`exam-dock-btn ${currentRecord.flagged ? 'is-flagged' : ''}`}
            aria-pressed={currentRecord.flagged}
            onClick={() => updateAnswer({ flagged: !currentRecord.flagged })}
            aria-label={currentRecord.flagged ? 'Hapus tanda ragu' : 'Tandai ragu'}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z" />
              <line x1="4" y1="22" x2="4" y2="15" />
            </svg>
            <span>{currentRecord.flagged ? 'Ragu' : 'Ragu'}</span>
          </button>

          <button
            ref={navTriggerRef}
            type="button"
            className={`exam-dock-btn exam-dock-map-btn ${navOpen || navPinned ? 'is-open' : ''}`}
            aria-expanded={navOpen || navPinned}
            aria-controls="cat-navigator-popup"
            onClick={toggleNavigator}
            aria-label="Buka atau sembunyikan peta nomor soal"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3" y="3" width="7" height="7" rx="1" />
              <rect x="14" y="3" width="7" height="7" rx="1" />
              <rect x="3" y="14" width="7" height="7" rx="1" />
              <rect x="14" y="14" width="7" height="7" rx="1" />
            </svg>
            <span>Peta</span>
            <span className="exam-dock-count mono">
              {answeredCount}/{questions.length}
            </span>
          </button>

          {currentIndex < questions.length - 1 ? (
            <button
              type="button"
              className="exam-dock-btn exam-dock-primary"
              onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
              aria-label="Soal berikutnya"
            >
              <span>Lanjut</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          ) : (
            <button
              type="button"
              className="exam-dock-btn exam-dock-primary"
              onClick={requestFinish}
            >
              <span>Kumpulkan</span>
            </button>
          )}
        </nav>
        <div className="exam-dock-shortcuts mono" aria-hidden="true">
          Pintasan: A-E pilih · ←/→ pindah · F ragu · M peta soal
        </div>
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
