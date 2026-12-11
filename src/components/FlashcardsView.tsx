import { useCallback, useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import type {
  FlashcardDeck,
  FlashcardFormat,
  FlashcardItem,
  FlashcardSettings,
  FlashcardStoreState,
  FlashcardTrack,
  FsrsCardState,
  FsrsRating,
  FsrsReviewLog,
} from '../types/flashcard';
import type { ExamSessionResult, UniversalQuestion } from '../types/question';
import {
  AUTO_MISTAKES_DECK_ID,
  buildAutoMistakeFlashcards,
  CURATED_FLASHCARD_DECKS,
  CURATED_FLASHCARDS,
  DEFAULT_CUSTOM_DECK_ID,
} from '../data/flashcardDecks';
import {
  buildStudyQueue,
  computeSrsStats,
  getLocalDateKey,
  isCardLeech,
  mergeFlashcardStores,
  previewRatingIntervals,
  scheduleFsrsCard,
  summarizeDeckQueue,
} from '../utils/fsrsEngine';
import {
  evaluateClozeTypedAnswer,
  exportCardsToAnkiTxt,
  exportCardsToCsv,
  extractClozeAnswers,
  hasClozeSyntax,
  parseClozeSegments,
  parseImportedFlashcards,
} from '../utils/flashcardIo';
import { FormattedFormulaText } from './FormattedFormulaText';
import '../styles/flashcards.css';

interface FlashcardsViewProps {
  store: FlashcardStoreState;
  onUpdateStore: (updater: (prev: FlashcardStoreState) => FlashcardStoreState) => void;
  questions: UniversalQuestion[];
  sessions: ExamSessionResult[];
  bookmarkedQuestionIds: string[];
  isVip: boolean;
  onRequestLogin: (title: string, desc: string) => void;
}

type FlashcardsTab = 'decks' | 'stats' | 'manage';

interface UndoSnapshot {
  cardId: string;
  prevState: FsrsCardState | undefined;
  logId: string;
  queueIndex: number;
}

function downloadTextFile(filename: string, content: string, mime = 'text/plain;charset=utf-8') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function speakEnglishText(text: string): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 0.94;
    const voices = window.speechSynthesis.getVoices();
    const enVoice =
      voices.find((v) => v.lang === 'en-US' && /google|natural|samantha|aria|david/i.test(v.name)) ??
      voices.find((v) => v.lang.startsWith('en-US')) ??
      voices.find((v) => v.lang.startsWith('en'));
    if (enVoice) utter.voice = enVoice;
    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}

export function FlashcardsView({
  store,
  onUpdateStore,
  questions,
  sessions,
  bookmarkedQuestionIds,
  isVip,
  onRequestLogin,
}: FlashcardsViewProps) {
  const [activeTab, setActiveTab] = useState<FlashcardsTab>('decks');
  const [trackFilter, setTrackFilter] = useState<'ALL' | FlashcardTrack>('ALL');
  const [showSettings, setShowSettings] = useState(false);

  // Study session state
  const [activeStudyDeckId, setActiveStudyDeckId] = useState<string | null>(null);
  const [studyTitle, setStudyTitle] = useState('');
  const [cramMode, setCramMode] = useState(false);
  const [studyQueue, setStudyQueue] = useState<FlashcardItem[]>([]);
  const [queueIndex, setQueueIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [clozeInput, setClozeInput] = useState('');
  const [sessionReviewed, setSessionReviewed] = useState(0);
  const [sessionPassed, setSessionPassed] = useState(0);
  const [undoStack, setUndoStack] = useState<UndoSnapshot[]>([]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Manage / Create card state
  const [editingCardId, setEditingCardId] = useState<string | null>(null);
  const [formDeckId, setFormDeckId] = useState<string>(DEFAULT_CUSTOM_DECK_ID);
  const [formFormat, setFormFormat] = useState<FlashcardFormat>('basic');
  const [formFront, setFormFront] = useState('');
  const [formBack, setFormBack] = useState('');
  const [formMnemonic, setFormMnemonic] = useState('');
  const [formNote, setFormNote] = useState('');
  const [formAudioText, setFormAudioText] = useState('');
  const [formTags, setFormTags] = useState('');
  const [newDeckName, setNewDeckName] = useState('');
  const [manageSearch, setManageSearch] = useState('');
  const [confirmDeleteCardId, setConfirmDeleteCardId] = useState<string | null>(null);
  const [importText, setImportText] = useState('');
  const [importFeedback, setImportFeedback] = useState<string | null>(null);

  const frontTextareaRef = useRef<HTMLTextAreaElement | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((cur) => (cur === msg ? null : cur));
    }, 3200);
  }, []);

  // Auto-deck from wrong & bookmarked exam questions
  const autoMistakeCards = useMemo(
    () => buildAutoMistakeFlashcards(questions, sessions, bookmarkedQuestionIds),
    [questions, sessions, bookmarkedQuestionIds]
  );

  // Combined decks list
  const allDecks = useMemo<FlashcardDeck[]>(() => {
    const autoDeck: FlashcardDeck = {
      id: AUTO_MISTAKES_DECK_ID,
      title: 'Auto-Deck · Soal Salah & Bookmark',
      subtitle: 'Otomatis menarik soal yang pernah salah, ragu, atau di-bookmark dari Tryout & Latihan',
      track: 'CUSTOM',
      accent: 'rose',
      isDynamic: true,
    };
    const defaultCustomDeck: FlashcardDeck = {
      id: DEFAULT_CUSTOM_DECK_ID,
      title: 'Deck Custom Saya',
      subtitle: 'Kartu buatan sendiri, catatan pribadi, & hasil import Anki (.txt / .csv)',
      track: 'CUSTOM',
      accent: 'violet',
      isCustom: true,
    };
    const extraCustomDecks = store.customDecks.filter((d) => d.id !== DEFAULT_CUSTOM_DECK_ID);
    return [...CURATED_FLASHCARD_DECKS, autoDeck, defaultCustomDeck, ...extraCustomDecks];
  }, [store.customDecks]);

  // Combined cards list
  const allCards = useMemo<FlashcardItem[]>(() => {
    return [...CURATED_FLASHCARDS, ...autoMistakeCards, ...store.customCards];
  }, [autoMistakeCards, store.customCards]);

  // Visible decks filtered by track
  const filteredDecks = useMemo(() => {
    if (trackFilter === 'ALL') return allDecks;
    return allDecks.filter((d) => d.track === trackFilter);
  }, [allDecks, trackFilter]);

  const nowMs = Date.now();

  const deckSummaries = useMemo(() => {
    const map: Record<string, ReturnType<typeof summarizeDeckQueue>> = {};
    for (const d of allDecks) {
      map[d.id] = summarizeDeckQueue(
        d.id,
        allCards,
        store.cardStates,
        store.reviewLogs,
        store.settings,
        nowMs
      );
    }
    return map;
  }, [allDecks, allCards, store.cardStates, store.reviewLogs, store.settings, nowMs]);

  const stats = useMemo(
    () => computeSrsStats(allCards, store.cardStates, store.reviewLogs, store.settings, nowMs),
    [allCards, store.cardStates, store.reviewLogs, store.settings, nowMs]
  );

  const leechCards = useMemo(
    () => allCards.filter((c) => isCardLeech(store.cardStates[c.id], store.settings.leechThreshold)),
    [allCards, store.cardStates, store.settings.leechThreshold]
  );

  const currentCard = activeStudyDeckId ? (studyQueue[queueIndex] ?? null) : null;
  const currentCardState = currentCard ? store.cardStates[currentCard.id] : undefined;

  const ratingPreviews = useMemo(() => {
    if (!currentCard) return null;
    return previewRatingIntervals(currentCardState, currentCard.id, store.settings);
  }, [currentCard, currentCardState, store.settings]);

  const startDeckStudy = useCallback(
    (deck: FlashcardDeck, useCram = false) => {
      if (!isVip && !deck.isStarterFree) {
        onRequestLogin(
          `Masuk untuk membuka ${deck.title}`,
          'Pengunjung dapat mencoba 3 deck starter (TWK, Audit APIP, TOEFL Structure) secara gratis. Masuk dengan akun Google untuk membuka seluruh deck, Mode Cram, Auto-Deck Soal Salah, dan sinkronisasi cloud.'
        );
        return;
      }
      if (!isVip && useCram) {
        onRequestLogin(
          'Mode Cram / Kebut Ujian khusus Member VIP',
          'Masuk dengan akun Google untuk berlatih bebas tanpa merusak jadwal FSRS menjelang ujian.'
        );
        return;
      }

      const q = buildStudyQueue(allCards, store.cardStates, store.reviewLogs, store.settings, Date.now(), {
        deckId: deck.id,
        cramMode: useCram,
      });

      if (q.length === 0) {
        showToast(
          useCram
            ? 'Belum ada kartu di deck ini.'
            : 'Semua kartu jatuh tempo di deck ini sudah selesai hari ini! Gunakan Mode Cram jika ingin mengulang lagi.'
        );
        return;
      }

      setActiveStudyDeckId(deck.id);
      setStudyTitle(deck.title);
      setCramMode(useCram);
      setStudyQueue(q);
      setQueueIndex(0);
      setFlipped(false);
      setClozeInput('');
      setSessionReviewed(0);
      setSessionPassed(0);
      setUndoStack([]);
    },
    [allCards, isVip, onRequestLogin, showToast, store.cardStates, store.reviewLogs, store.settings]
  );

  const startLeechCram = useCallback(() => {
    if (!isVip) {
      onRequestLogin(
        'Latih Kartu Leech khusus Member VIP',
        'Masuk dengan akun Google untuk fokus mengulang kartu-kartu sulit (Leech) dalam Mode Cram.'
      );
      return;
    }
    if (leechCards.length === 0) {
      showToast('Belum ada kartu Leech. Pertahankan retensimu!');
      return;
    }
    setActiveStudyDeckId('__leech_cram__');
    setStudyTitle(`Fokus Kartu Sulit / Leech (${leechCards.length} kartu)`);
    setCramMode(true);
    setStudyQueue(leechCards);
    setQueueIndex(0);
    setFlipped(false);
    setClozeInput('');
    setSessionReviewed(0);
    setSessionPassed(0);
    setUndoStack([]);
  }, [isVip, leechCards, onRequestLogin, showToast]);

  const exitStudy = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setActiveStudyDeckId(null);
    setStudyQueue([]);
    setQueueIndex(0);
    setFlipped(false);
    setClozeInput('');
    setUndoStack([]);
  }, []);

  const handleRate = useCallback(
    (rating: FsrsRating) => {
      if (!currentCard) return;

      if (cramMode) {
        setSessionReviewed((n) => n + 1);
        if (rating >= 3) {
          setSessionPassed((n) => n + 1);
          setQueueIndex((i) => i + 1);
        } else {
          // Re-insert card 2 slots later inside Cram session
          setStudyQueue((prev) => {
            const next = [...prev];
            const insertAt = Math.min(next.length, queueIndex + 3);
            next.splice(insertAt, 0, currentCard);
            return next;
          });
          setQueueIndex((i) => i + 1);
        }
        setFlipped(false);
        setClozeInput('');
        return;
      }

      const now = Date.now();
      const prevState = store.cardStates[currentCard.id];
      const nextState = scheduleFsrsCard(prevState, currentCard.id, rating, store.settings, now);
      const logId = `flog-${now}-${Math.random().toString(36).slice(2, 7)}`;
      const newLog: FsrsReviewLog = {
        id: logId,
        cardId: currentCard.id,
        deckId: currentCard.deckId,
        rating,
        phaseBefore: prevState?.phase ?? 'new',
        intervalDaysAfter: nextState.intervalDays,
        reviewedAt: now,
        dateKey: getLocalDateKey(now),
      };

      setUndoStack((prev) => [
        ...prev.slice(-14),
        { cardId: currentCard.id, prevState, logId, queueIndex },
      ]);

      onUpdateStore((prev) => ({
        ...prev,
        cardStates: {
          ...prev.cardStates,
          [currentCard.id]: nextState,
        },
        reviewLogs: [newLog, ...prev.reviewLogs].slice(0, 1500),
        updatedAt: now,
      }));

      setSessionReviewed((n) => n + 1);
      if (rating >= 2) setSessionPassed((n) => n + 1);

      // Intra-session re-queue if card stays in learning/relearning (<= 15 min step)
      if (
        (nextState.phase === 'learning' || nextState.phase === 'relearning') &&
        nextState.intervalDays < 0.05
      ) {
        setStudyQueue((prev) => {
          const next = [...prev];
          const offset = rating === 1 ? 2 : 4;
          const insertAt = Math.min(next.length, queueIndex + offset);
          next.splice(insertAt, 0, currentCard);
          return next;
        });
      }

      if (
        rating === 1 &&
        nextState.lapses === store.settings.leechThreshold &&
        (prevState?.lapses ?? 0) < store.settings.leechThreshold
      ) {
        showToast('Kartu ini ditandai sebagai Leech (sering lupa). Coba pecah atau tambahkan jembatan keledai!');
      }

      setQueueIndex((i) => i + 1);
      setFlipped(false);
      setClozeInput('');
    },
    [cramMode, currentCard, onUpdateStore, queueIndex, showToast, store.cardStates, store.settings]
  );

  const handleUndo = useCallback(() => {
    if (cramMode || undoStack.length === 0) return;
    const last = undoStack[undoStack.length - 1];
    setUndoStack((prev) => prev.slice(0, -1));

    onUpdateStore((prev) => {
      const nextStates = { ...prev.cardStates };
      if (last.prevState) {
        nextStates[last.cardId] = last.prevState;
      } else {
        delete nextStates[last.cardId];
      }
      return {
        ...prev,
        cardStates: nextStates,
        reviewLogs: prev.reviewLogs.filter((l) => l.id !== last.logId),
        updatedAt: Date.now(),
      };
    });

    setQueueIndex(last.queueIndex);
    setSessionReviewed((n) => Math.max(0, n - 1));
    setFlipped(false);
    setClozeInput('');
    showToast('Rating terakhir dibatalkan (Undo).');
  }, [cramMode, onUpdateStore, showToast, undoStack]);

  const handleBuryCard = useCallback(() => {
    if (!currentCard) return;
    const todayKey = getLocalDateKey(Date.now());
    onUpdateStore((prev) => {
      const existing = prev.cardStates[currentCard.id];
      const nextSt: FsrsCardState = existing
        ? { ...existing, buriedUntilDate: todayKey, updatedAt: Date.now() }
        : {
            cardId: currentCard.id,
            phase: 'new',
            stability: 0,
            difficulty: 5,
            learningStep: 0,
            dueAt: Date.now(),
            lastReviewedAt: null,
            intervalDays: 0,
            reps: 0,
            lapses: 0,
            buriedUntilDate: todayKey,
            updatedAt: Date.now(),
          };
      return {
        ...prev,
        cardStates: { ...prev.cardStates, [currentCard.id]: nextSt },
        updatedAt: Date.now(),
      };
    });
    setQueueIndex((i) => i + 1);
    setFlipped(false);
    setClozeInput('');
    showToast('Kartu ditunda sampai besok (Bury).');
  }, [currentCard, onUpdateStore, showToast]);

  const handleSuspendCard = useCallback(() => {
    if (!currentCard) return;
    onUpdateStore((prev) => {
      const existing = prev.cardStates[currentCard.id];
      const nextSt: FsrsCardState = existing
        ? { ...existing, suspended: true, updatedAt: Date.now() }
        : {
            cardId: currentCard.id,
            phase: 'new',
            stability: 0,
            difficulty: 5,
            learningStep: 0,
            dueAt: Date.now(),
            lastReviewedAt: null,
            intervalDays: 0,
            reps: 0,
            lapses: 0,
            suspended: true,
            updatedAt: Date.now(),
          };
      return {
        ...prev,
        cardStates: { ...prev.cardStates, [currentCard.id]: nextSt },
        updatedAt: Date.now(),
      };
    });
    setQueueIndex((i) => i + 1);
    setFlipped(false);
    setClozeInput('');
    showToast('Kartu dinonaktifkan (Suspend).');
  }, [currentCard, onUpdateStore, showToast]);

  // Keyboard shortcuts during study session (Space/Enter, 1-4, Z Undo, R Audio)
  useEffect(() => {
    if (!activeStudyDeckId || !currentCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isInput =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      if (isInput) {
        if (e.key === 'Enter' && !flipped) {
          e.preventDefault();
          setFlipped(true);
        }
        return;
      }

      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        if (!flipped) setFlipped(true);
        else handleRate(3);
      } else if (flipped && (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4')) {
        e.preventDefault();
        handleRate(Number(e.key) as FsrsRating);
      } else if ((e.key === 'z' || e.key === 'Z') && (e.ctrlKey || e.metaKey || !e.shiftKey)) {
        e.preventDefault();
        handleUndo();
      } else if ((e.key === 'r' || e.key === 'R') && currentCard.audioText) {
        e.preventDefault();
        speakEnglishText(currentCard.audioText);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeStudyDeckId, currentCard, flipped, handleRate, handleUndo]);

  // Settings updater
  const updateSetting = <K extends keyof FlashcardSettings>(key: K, value: FlashcardSettings[K]) => {
    onUpdateStore((prev) => ({
      ...prev,
      settings: { ...prev.settings, [key]: value },
      updatedAt: Date.now(),
    }));
  };

  // Custom Card Create / Edit
  const handleSaveCustomCard = (e: FormEvent) => {
    e.preventDefault();
    if (!isVip) {
      onRequestLogin('Masuk untuk membuat Kartu Custom', 'Masuk dengan akun Google untuk membuat, mengedit, dan menyinkronkan kartu flashcard pribadimu.');
      return;
    }
    const front = formFront.trim();
    const back = formBack.trim();
    if (!front || !back) return;

    const detectedFormat: FlashcardFormat =
      formFormat === 'cloze' || hasClozeSyntax(front) ? 'cloze' : 'basic';
    const tags = formTags
      .split(/[,;]+/)
      .map((t) => t.trim())
      .filter(Boolean);

    const now = Date.now();
    const card: FlashcardItem = {
      id: editingCardId ?? `fc-custom-${now}-${Math.random().toString(36).slice(2, 6)}`,
      deckId: formDeckId || DEFAULT_CUSTOM_DECK_ID,
      track: 'CUSTOM',
      format: detectedFormat,
      front,
      back,
      mnemonic: formMnemonic.trim() || undefined,
      note: formNote.trim() || undefined,
      audioText: formAudioText.trim() || undefined,
      tags: tags.length > 0 ? tags : ['Custom'],
      isCustom: true,
      updatedAt: now,
    };

    onUpdateStore((prev) => {
      const exists = prev.customCards.some((c) => c.id === card.id);
      const nextCards = exists
        ? prev.customCards.map((c) => (c.id === card.id ? card : c))
        : [card, ...prev.customCards];
      return {
        ...prev,
        customCards: nextCards,
        deletedCustomCardIds: prev.deletedCustomCardIds.filter((id) => id !== card.id),
        updatedAt: now,
      };
    });

    setEditingCardId(null);
    setFormFront('');
    setFormBack('');
    setFormMnemonic('');
    setFormNote('');
    setFormAudioText('');
    setFormTags('');
    showToast(editingCardId ? 'Kartu berhasil diperbarui.' : 'Kartu baru ditambahkan ke deck!');
  };

  const handleInsertClozeSnippet = () => {
    const el = frontTextareaRef.current;
    if (!el) {
      setFormFront((prev) => `${prev} {{c1::jawaban}}`.trim());
      setFormFormat('cloze');
      return;
    }
    const start = el.selectionStart ?? formFront.length;
    const end = el.selectionEnd ?? formFront.length;
    const selected = formFront.slice(start, end) || 'jawaban';
    const next = `${formFront.slice(0, start)}{{c1::${selected}}}${formFront.slice(end)}`;
    setFormFront(next);
    setFormFormat('cloze');
  };

  const handleCreateCustomDeck = () => {
    if (!isVip) return;
    const title = newDeckName.trim();
    if (title.length < 2) return;
    const id = `deck-custom-${Date.now()}`;
    const newDeck: FlashcardDeck = {
      id,
      title,
      subtitle: 'Deck buatan sendiri',
      track: 'CUSTOM',
      accent: 'violet',
      isCustom: true,
      createdAt: new Date().toISOString(),
    };
    onUpdateStore((prev) => ({
      ...prev,
      customDecks: [...prev.customDecks, newDeck],
      updatedAt: Date.now(),
    }));
    setFormDeckId(id);
    setNewDeckName('');
    showToast(`Deck "${title}" berhasil dibuat.`);
  };

  const handleDeleteCustomCard = (cardId: string) => {
    onUpdateStore((prev) => ({
      ...prev,
      customCards: prev.customCards.filter((c) => c.id !== cardId),
      deletedCustomCardIds: Array.from(new Set([...prev.deletedCustomCardIds, cardId])).slice(-500),
      updatedAt: Date.now(),
    }));
    setConfirmDeleteCardId(null);
    showToast('Kartu custom dihapus.');
  };

  const handleImportRaw = (text: string) => {
    const res = parseImportedFlashcards(text, formDeckId || DEFAULT_CUSTOM_DECK_ID);
    if (res.restoredStore) {
      onUpdateStore((prev) => mergeFlashcardStores(res.restoredStore, prev));
      setImportFeedback('Backup JSON berhasil dipulihkan & digabungkan dengan progres lokal.');
      setImportText('');
      return;
    }
    if (res.cards.length === 0) {
      setImportFeedback(res.warnings[0] ?? 'Tidak ada kartu valid yang ditemukan.');
      return;
    }
    onUpdateStore((prev) => ({
      ...prev,
      customCards: [...res.cards, ...prev.customCards],
      updatedAt: Date.now(),
    }));
    setImportFeedback(
      `Berhasil mengimpor ${res.cards.length} kartu ke deck.${res.warnings.length > 0 ? ` (${res.warnings.length} baris dilewati)` : ''}`
    );
    setImportText('');
  };

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const content = await file.text();
    handleImportRaw(content);
    e.target.value = '';
  };

  const filteredCustomCards = useMemo(() => {
    const q = manageSearch.trim().toLowerCase();
    if (!q) return store.customCards;
    return store.customCards.filter(
      (c) =>
        c.front.toLowerCase().includes(q) ||
        c.back.toLowerCase().includes(q) ||
        c.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [manageSearch, store.customCards]);

  // ==================== STUDY SESSION SCREEN ====================
  if (activeStudyDeckId) {
    const isFinished = queueIndex >= studyQueue.length || !currentCard;
    const remainingCount = Math.max(0, studyQueue.length - queueIndex);
    const clozeSegments = currentCard?.format === 'cloze' ? parseClozeSegments(currentCard.front) : [];
    const clozeAnswers = currentCard?.format === 'cloze' ? extractClozeAnswers(currentCard.front) : [];
    const typedCheck =
      flipped && currentCard?.format === 'cloze' && store.settings.clozeTypingMode && clozeInput.trim()
        ? evaluateClozeTypedAnswer(clozeInput, clozeAnswers)
        : null;

    return (
      <section className="fc-study-shell" aria-label="Sesi Belajar Flashcard FSRS">
        <div className="fc-study-topbar">
          <button type="button" className="btn btn-ghost btn-sm" onClick={exitStudy}>
            ← Kembali ke Deck
          </button>
          <div className="fc-study-title-wrap">
            <h1 className="fc-study-title">{studyTitle}</h1>
            <div className="fc-study-badges">
              {cramMode ? (
                <span className="tag tag-flag">Mode Cram · Jadwal FSRS Aman</span>
              ) : (
                <span className="tag tag-blue">FSRS-5 Aktif</span>
              )}
              <span className="mono fc-queue-counter">Sisa {remainingCount} kartu</span>
            </div>
          </div>
          {!isFinished && (
            <div className="fc-study-tools">
              {!cramMode && (
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  disabled={undoStack.length === 0}
                  onClick={handleUndo}
                  title="Batalkan rating terakhir (Z)"
                >
                  Undo
                </button>
              )}
              {!cramMode && (
                <>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={handleBuryCard}
                    title="Tunda kartu ini sampai besok"
                  >
                    Tunda Besok
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={handleSuspendCard}
                    title="Nonaktifkan kartu ini sementara"
                  >
                    Suspend
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {toastMsg && (
          <div className="fc-toast" role="status" aria-live="polite">
            {toastMsg}
          </div>
        )}

        {isFinished ? (
          <div className="ledger-panel fc-done-card">
            <div className="fc-done-icon" aria-hidden="true">✓</div>
            <h2 className="section-title">Sesi Review Selesai!</h2>
            <p className="fc-done-sub">
              Kamu menuntaskan <strong className="mono">{sessionReviewed}</strong> kartu pada sesi ini
              {sessionReviewed > 0 && (
                <>
                  {' '}dengan tingkat ingat{' '}
                  <strong className="mono">{Math.round((sessionPassed / sessionReviewed) * 100)}%</strong>
                </>
              )}
              .
            </p>
            <div className="fc-done-actions">
              <button type="button" className="btn btn-primary" onClick={exitStudy}>
                Kembali ke Daftar Deck
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  exitStudy();
                  setActiveTab('stats');
                }}
              >
                Lihat Statistik SRS
              </button>
            </div>
          </div>
        ) : (
          <div className="fc-stage-wrap">
            <div className="fc-progress-bar" aria-hidden="true">
              <div
                className="fc-progress-fill"
                style={{
                  width: `${Math.min(100, Math.round((queueIndex / Math.max(1, studyQueue.length)) * 100))}%`,
                }}
              />
            </div>

            <article className={`fc-card-surface ${flipped ? 'is-flipped' : ''}`}>
              <div className="fc-card-meta-row">
                <div className="fc-card-tags">
                  <span className="tag">{currentCard.track}</span>
                  {currentCard.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="tag tag-soft">
                      {tag}
                    </span>
                  ))}
                  {isCardLeech(currentCardState, store.settings.leechThreshold) && (
                    <span className="tag tag-flag">Leech · Lupa {currentCardState?.lapses}×</span>
                  )}
                </div>
                <div className="fc-card-meta-right">
                  {currentCard.audioText && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm fc-audio-btn"
                      onClick={() => speakEnglishText(currentCard.audioText!)}
                      title="Putar pengucapan bahasa Inggris (R)"
                    >
                      🔊 Putar Audio (R)
                    </button>
                  )}
                  <span className="mono fc-phase-pill">
                    {!currentCardState || currentCardState.phase === 'new'
                      ? 'Baru'
                      : currentCardState.phase === 'review'
                        ? currentCardState.intervalDays >= 21
                          ? 'Matang'
                          : 'Ulasan'
                        : 'Belajar'}
                  </span>
                </div>
              </div>

              {/* FRONT FACE */}
              <div className="fc-face-front">
                <div className="fc-face-eyebrow">
                  {currentCard.format === 'cloze' ? 'Lengkapi Bagian Rumpang (Cloze)' : 'Pertanyaan / Konsep'}
                </div>

                {currentCard.format === 'cloze' ? (
                  <p className="fc-front-text">
                    {clozeSegments.map((seg, idx) =>
                      seg.type === 'text' ? (
                        <span key={idx}>{seg.content}</span>
                      ) : flipped ? (
                        <mark key={idx} className="fc-cloze-revealed">
                          {seg.content}
                        </mark>
                      ) : (
                        <span key={idx} className="fc-cloze-blank">
                          [{seg.hint ? seg.hint : '…'}]
                        </span>
                      )
                    )}
                  </p>
                ) : (
                  <div className="fc-front-text">
                    <FormattedFormulaText text={currentCard.front} variant="inline" />
                  </div>
                )}

                {currentCard.svgFigure && (
                  <div
                    className="fc-svg-box"
                    dangerouslySetInnerHTML={{ __html: currentCard.svgFigure }}
                  />
                )}

                {currentCard.format === 'cloze' && store.settings.clozeTypingMode && !flipped && (
                  <div className="fc-cloze-input-row">
                    <input
                      type="text"
                      name="clozeRecallInput"
                      autoComplete="off"
                      className="form-input"
                      placeholder="Ketik jawabanmu lalu tekan Enter…"
                      value={clozeInput}
                      onChange={(e) => setClozeInput(e.target.value)}
                    />
                  </div>
                )}
              </div>

              {/* BACK FACE */}
              {flipped && (
                <div className="fc-face-back">
                  <div className="fc-divider" />
                  <div className="fc-face-eyebrow">Jawaban Inti</div>

                  {typedCheck && (
                    <div
                      className={`fc-typed-feedback ${typedCheck.matched ? 'is-ok' : 'is-warn'}`}
                      role="status"
                      aria-live="polite"
                    >
                      {typedCheck.matched
                        ? `✓ Cocok! Jawabanmu: "${clozeInput.trim()}"`
                        : `Jawabanmu: "${clozeInput.trim()}" · Kunci: ${typedCheck.expectedDisplay}`}
                    </div>
                  )}

                  <div className="fc-back-answer">
                    <FormattedFormulaText text={currentCard.back} variant="inline" />
                  </div>

                  {currentCard.mnemonic && (
                    <div className="fc-mnemonic-box">
                      <div className="fc-box-kicker">Jembatan Keledai & Rumus Cepat</div>
                      <FormattedFormulaText text={currentCard.mnemonic} variant="inline" />
                    </div>
                  )}

                  {currentCard.note && (
                    <div className="fc-note-box">
                      <div className="fc-box-kicker">Catatan & Jebakan HOTS</div>
                      <p>{currentCard.note}</p>
                    </div>
                  )}
                </div>
              )}
            </article>

            {/* RATING BAR */}
            <div className="fc-rating-dock">
              {!flipped ? (
                <button
                  type="button"
                  className="btn btn-primary fc-reveal-btn"
                  onClick={() => setFlipped(true)}
                >
                  Tampilkan Jawaban <kbd className="fc-kbd">Space</kbd>
                </button>
              ) : cramMode ? (
                <div className="fc-cram-actions">
                  <button
                    type="button"
                    className="fc-rate-btn is-again"
                    onClick={() => handleRate(1)}
                  >
                    <strong>Ulangi Lagi</strong>
                    <span>Muncul lagi di sesi ini · <kbd>1</kbd></span>
                  </button>
                  <button
                    type="button"
                    className="fc-rate-btn is-good"
                    onClick={() => handleRate(3)}
                  >
                    <strong>Sudah Paham → Lanjut</strong>
                    <span>Jadwal FSRS tidak diubah · <kbd>3</kbd></span>
                  </button>
                </div>
              ) : (
                <div className="fc-rating-grid" role="group" aria-label="Nilai tingkat ingatan FSRS">
                  <button
                    type="button"
                    className="fc-rate-btn is-again"
                    onClick={() => handleRate(1)}
                  >
                    <strong>Lagi</strong>
                    <span className="mono">
                      {store.settings.showIntervalHints ? ratingPreviews?.[1] : 'Ulangi'} · <kbd>1</kbd>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="fc-rate-btn is-hard"
                    onClick={() => handleRate(2)}
                  >
                    <strong>Sulit</strong>
                    <span className="mono">
                      {store.settings.showIntervalHints ? ratingPreviews?.[2] : 'Singkat'} · <kbd>2</kbd>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="fc-rate-btn is-good"
                    onClick={() => handleRate(3)}
                  >
                    <strong>Baik</strong>
                    <span className="mono">
                      {store.settings.showIntervalHints ? ratingPreviews?.[3] : 'Normal'} · <kbd>3</kbd>
                    </span>
                  </button>
                  <button
                    type="button"
                    className="fc-rate-btn is-easy"
                    onClick={() => handleRate(4)}
                  >
                    <strong>Mudah</strong>
                    <span className="mono">
                      {store.settings.showIntervalHints ? ratingPreviews?.[4] : 'Panjang'} · <kbd>4</kbd>
                    </span>
                  </button>
                </div>
              )}

              <p className="fc-shortcut-hint">
                Pintasan keyboard: <kbd>Space</kbd> balik kartu · <kbd>1</kbd>–<kbd>4</kbd> beri nilai ·{' '}
                <kbd>Z</kbd> undo{currentCard.audioText ? ' · R putar audio' : ''}
              </p>
            </div>
          </div>
        )}
      </section>
    );
  }

  // ==================== HUB SCREEN (DECKS / STATS / MANAGE) ====================
  const maxForecast = Math.max(1, ...stats.forecast14Days.map((d) => d.count));

  return (
    <section className="fc-hub" aria-label="Flashcard Spaced Repetition LokaUji">
      <header className="fc-hero">
        <div>
          <div className="section-kicker">SPACED REPETITION · ALGORITMA FSRS-5 ALA ANKI</div>
          <h1 className="page-title">Flashcard SKD, SKB &amp; TOEFL</h1>
          <p className="fc-hero-sub">
            Kuasai pasal UUD, rumus cepat TIU, standar audit BPKP/APBN, hingga grammar &amp; idiom TOEFL
            dengan jadwal pengulangan otomatis sebelum lupa.
          </p>
        </div>

        <div className="fc-hero-kpis">
          <div className="fc-kpi-pill">
            <span className="fc-kpi-label">Jatuh Tempo</span>
            <strong className="mono fc-kpi-val is-blue">{stats.dueTodayTotal}</strong>
          </div>
          <div className="fc-kpi-pill">
            <span className="fc-kpi-label">Diulas Hari Ini</span>
            <strong className="mono fc-kpi-val is-emerald">{stats.reviewedToday}</strong>
          </div>
          <div className="fc-kpi-pill">
            <span className="fc-kpi-label">Streak</span>
            <strong className="mono fc-kpi-val is-amber">{stats.streakDays} hr</strong>
          </div>
          <div className="fc-kpi-pill">
            <span className="fc-kpi-label">Retensi 30 Hr</span>
            <strong className="mono fc-kpi-val">
              {stats.trueRetentionPct !== null ? `${stats.trueRetentionPct}%` : '—'}
            </strong>
          </div>
        </div>
      </header>

      {toastMsg && (
        <div className="fc-toast" role="status" aria-live="polite">
          {toastMsg}
        </div>
      )}

      {/* Sub-navigation & Settings Toggle */}
      <div className="fc-nav-row">
        <div className="fc-tabs" role="tablist" aria-label="Menu Flashcard SRS">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'decks'}
            className={`fc-tab-btn ${activeTab === 'decks' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('decks')}
          >
            Deck &amp; Belajar
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'stats'}
            className={`fc-tab-btn ${activeTab === 'stats' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('stats')}
          >
            Statistik SRS
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'manage'}
            className={`fc-tab-btn ${activeTab === 'manage' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('manage')}
          >
            Buat &amp; Import Kartu
          </button>
        </div>

        <button
          type="button"
          className={`btn btn-ghost btn-sm ${showSettings ? 'is-active' : ''}`}
          aria-expanded={showSettings}
          onClick={() => setShowSettings((v) => !v)}
        >
          ⚙ Pengaturan FSRS
        </button>
      </div>

      {/* Inline FSRS Settings Panel */}
      {showSettings && (
        <div className="ledger-panel fc-settings-panel">
          <div className="fc-settings-grid">
            <label className="form-field">
              <span className="form-label">
                Target Retensi FSRS ({Math.round(store.settings.desiredRetention * 100)}%)
              </span>
              <input
                type="range"
                min={80}
                max={96}
                step={1}
                value={Math.round(store.settings.desiredRetention * 100)}
                onChange={(e) => updateSetting('desiredRetention', Number(e.target.value) / 100)}
              />
              <span className="form-hint">90% adalah standar emas Anki FSRS (seimbang beban &amp; hafalan).</span>
            </label>

            <label className="form-field">
              <span className="form-label">Batas Kartu Baru / Hari</span>
              <input
                type="number"
                name="fsrsNewPerDay"
                className="form-input"
                min={5}
                max={100}
                value={store.settings.newCardsPerDay}
                onChange={(e) =>
                  updateSetting('newCardsPerDay', Math.max(1, Math.min(200, Number(e.target.value) || 20)))
                }
              />
            </label>

            <label className="form-field">
              <span className="form-label">Batas Ulasan / Hari</span>
              <input
                type="number"
                name="fsrsMaxReviews"
                className="form-input"
                min={20}
                max={500}
                value={store.settings.maxReviewsPerDay}
                onChange={(e) =>
                  updateSetting('maxReviewsPerDay', Math.max(10, Math.min(999, Number(e.target.value) || 150)))
                }
              />
            </label>

            <div className="fc-settings-toggles">
              <label className="shuffle-toggle">
                <input
                  type="checkbox"
                  checked={store.settings.clozeTypingMode}
                  onChange={(e) => updateSetting('clozeTypingMode', e.target.checked)}
                />
                <span>Mode ketik jawaban pada kartu Cloze</span>
              </label>
              <label className="shuffle-toggle">
                <input
                  type="checkbox"
                  checked={store.settings.showIntervalHints}
                  onChange={(e) => updateSetting('showIntervalHints', e.target.checked)}
                />
                <span>Tampilkan preview interval di tombol rating</span>
              </label>
            </div>
          </div>
        </div>
      )}

      {/* ==================== TAB 1: DECKS ==================== */}
      {activeTab === 'decks' && (
        <>
          {!isVip && (
            <div className="ledger-panel fc-freemium-banner">
              <div>
                <strong>Akses Starter Gratis Aktif (3 Deck)</strong>
                <p>
                  Kamu bisa langsung mencoba <strong>TWK Pasal &amp; Pilar</strong>,{' '}
                  <strong>SKB Audit APIP</strong>, dan <strong>TOEFL Structure</strong>. Masuk dengan
                  akun Google untuk membuka semua deck, Auto-Deck Soal Salah, Mode Cram, kartu custom,
                  dan sinkronisasi cloud otomatis.
                </p>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() =>
                  onRequestLogin(
                    'Buka Semua Deck Flashcard & Cloud Sync',
                    'Masuk dengan akun Google untuk mengakses seluruh deck SKD/SKB/TOEFL, auto-tarik soal salah, kartu custom, dan sinkronisasi lintas perangkat.'
                  )
                }
              >
                Masuk dengan Google
              </button>
            </div>
          )}

          <div className="fc-filter-bar" role="group" aria-label="Filter kategori deck">
            {(['ALL', 'SKD', 'SKB', 'TOEFL', 'CUSTOM'] as const).map((tr) => (
              <button
                key={tr}
                type="button"
                className={`fc-filter-pill ${trackFilter === tr ? 'is-active' : ''}`}
                onClick={() => setTrackFilter(tr)}
              >
                {tr === 'ALL' ? 'Semua Track' : tr === 'CUSTOM' ? 'Auto & Custom' : tr}
              </button>
            ))}
          </div>

          <div className="fc-deck-grid">
            {filteredDecks.map((deck) => {
              const sum = deckSummaries[deck.id] ?? {
                totalCards: 0,
                newDue: 0,
                learningDue: 0,
                reviewDue: 0,
                totalDue: 0,
                matureCount: 0,
                leechCount: 0,
                masteryPct: 0,
              };
              const isLocked = !isVip && !deck.isStarterFree;

              return (
                <article
                  key={deck.id}
                  className={`ledger-panel fc-deck-card accent-${deck.accent} ${isLocked ? 'is-locked' : ''}`}
                >
                  <div className="fc-deck-head">
                    <div className="fc-deck-badges">
                      <span className="tag">{deck.track}</span>
                      {deck.isStarterFree && <span className="tag tag-pass">Gratis Starter</span>}
                      {deck.isDynamic && <span className="tag tag-blue">Otomatis</span>}
                      {sum.leechCount > 0 && (
                        <span className="tag tag-flag">{sum.leechCount} Leech</span>
                      )}
                    </div>
                    <span className="mono fc-deck-total">{sum.totalCards} kartu</span>
                  </div>

                  <h2 className="fc-deck-title">{deck.title}</h2>
                  <p className="fc-deck-sub">{deck.subtitle}</p>

                  {/* Anki 3-color due counts */}
                  <div className="fc-anki-counts" aria-label="Antrean jatuh tempo">
                    <div className="fc-anki-count is-new">
                      <strong className="mono">{sum.newDue}</strong>
                      <span>Baru</span>
                    </div>
                    <div className="fc-anki-count is-learn">
                      <strong className="mono">{sum.learningDue}</strong>
                      <span>Belajar</span>
                    </div>
                    <div className="fc-anki-count is-rev">
                      <strong className="mono">{sum.reviewDue}</strong>
                      <span>Ulasan</span>
                    </div>
                  </div>

                  <div className="fc-mastery-row">
                    <div className="fc-mastery-track" aria-hidden="true">
                      <div className="fc-mastery-fill" style={{ width: `${sum.masteryPct}%` }} />
                    </div>
                    <span className="mono fc-mastery-label">
                      {sum.masteryPct}% terkuasai ({sum.matureCount} matang)
                    </span>
                  </div>

                  <div className="fc-deck-actions">
                    {isLocked ? (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ flex: 1 }}
                        onClick={() => startDeckStudy(deck, false)}
                      >
                        🔒 Buka dengan Login VIP
                      </button>
                    ) : (
                      <>
                        <button
                          type="button"
                          className="btn btn-primary btn-sm"
                          style={{ flex: 1 }}
                          disabled={sum.totalCards === 0}
                          onClick={() => startDeckStudy(deck, false)}
                        >
                          {sum.totalDue > 0 ? `Mulai Review (${sum.totalDue})` : 'Selesai Hari Ini ✓'}
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          disabled={sum.totalCards === 0}
                          onClick={() => startDeckStudy(deck, true)}
                          title="Latih ulang semua kartu di deck ini tanpa merusak jadwal FSRS"
                        >
                          Mode Cram
                        </button>
                      </>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      {/* ==================== TAB 2: STATS ==================== */}
      {activeTab === 'stats' && (
        <div className="fc-stats-layout">
          {/* Card Maturity Breakdown */}
          <section className="ledger-panel fc-stat-panel">
            <div className="fc-panel-head">
              <div>
                <h2 className="section-title">Distribusi Kematangan Kartu</h2>
                <p className="fc-panel-sub">
                  Total <strong className="mono">{stats.totalCards}</strong> kartu aktif di seluruh deck.
                </p>
              </div>
              {leechCards.length > 0 && (
                <button type="button" className="btn btn-ghost btn-sm" onClick={startLeechCram}>
                  Latih {leechCards.length} Kartu Leech (Cram)
                </button>
              )}
            </div>

            <div className="fc-maturity-bar" aria-label="Proporsi kematangan kartu">
              {stats.totalCards > 0 && (
                <>
                  <span
                    className="is-mature"
                    style={{ width: `${(stats.matureCount / stats.totalCards) * 100}%` }}
                    title={`Matang: ${stats.matureCount}`}
                  />
                  <span
                    className="is-young"
                    style={{ width: `${(stats.youngCount / stats.totalCards) * 100}%` }}
                    title={`Muda/Ulasan: ${stats.youngCount}`}
                  />
                  <span
                    className="is-learn"
                    style={{ width: `${(stats.learningCount / stats.totalCards) * 100}%` }}
                    title={`Belajar: ${stats.learningCount}`}
                  />
                  <span
                    className="is-new"
                    style={{ width: `${(stats.newCount / stats.totalCards) * 100}%` }}
                    title={`Baru: ${stats.newCount}`}
                  />
                </>
              )}
            </div>

            <div className="fc-maturity-legend">
              <div>
                <i className="dot is-mature" /> Matang (≥21 hr): <strong className="mono">{stats.matureCount}</strong>
              </div>
              <div>
                <i className="dot is-young" /> Muda (&lt;21 hr): <strong className="mono">{stats.youngCount}</strong>
              </div>
              <div>
                <i className="dot is-learn" /> Belajar: <strong className="mono">{stats.learningCount}</strong>
              </div>
              <div>
                <i className="dot is-new" /> Baru: <strong className="mono">{stats.newCount}</strong>
              </div>
              <div>
                <i className="dot is-susp" /> Ditangguhkan: <strong className="mono">{stats.suspendedCount}</strong>
              </div>
            </div>
          </section>

          {/* 14-Day Due Forecast Chart */}
          <section className="ledger-panel fc-stat-panel">
            <h2 className="section-title">Forecast Jatuh Tempo 14 Hari ke Depan</h2>
            <p className="fc-panel-sub">
              Perkiraan jumlah kartu ulasan yang dijadwalkan muncul kembali oleh FSRS-5.
            </p>
            <div className="fc-forecast-chart" role="img" aria-label="Grafik forecast jatuh tempo 14 hari">
              {stats.forecast14Days.map((day) => {
                const pct = Math.round((day.count / maxForecast) * 100);
                return (
                  <div key={day.dateKey} className="fc-forecast-col" title={`${day.label}: ${day.count} kartu`}>
                    <span className="mono fc-forecast-num">{day.count > 0 ? day.count : ''}</span>
                    <div className="fc-forecast-track">
                      <div
                        className="fc-forecast-bar"
                        style={{ height: `${Math.max(day.count > 0 ? 10 : 2, pct)}%` }}
                      />
                    </div>
                    <span className="fc-forecast-label">{day.label}</span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* 84-Day Heatmap */}
          <section className="ledger-panel fc-stat-panel">
            <div className="fc-panel-head">
              <div>
                <h2 className="section-title">Heatmap Review 12 Minggu Terakhir</h2>
                <p className="fc-panel-sub">
                  Konsistensi harian adalah kunci utama efek Spaced Repetition.
                </p>
              </div>
              <span className="mono fc-streak-badge">Streak: {stats.streakDays} hari</span>
            </div>
            <div className="fc-heatmap-grid" aria-label="Heatmap aktivitas review 84 hari">
              {stats.heatmap84Days.map((cell) => (
                <div
                  key={cell.dateKey}
                  className={`fc-heat-cell lvl-${cell.level}`}
                  title={`${cell.dateKey}: ${cell.count} review`}
                />
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ==================== TAB 3: MANAGE / CREATE / IMPORT ==================== */}
      {activeTab === 'manage' && (
        <>
          {!isVip ? (
            <section className="ledger-panel fc-locked-manage">
              <h2 className="section-title">Buat Kartu Custom &amp; Import Anki (.txt / .csv)</h2>
              <p className="fc-panel-sub">
                Masuk dengan akun Google untuk membuat deck pribadi, menambahkan kartu Cloze
                <code> {'{{c1::...}}'}</code>, mengimpor deck dari Anki desktop, serta mencadangkan
                progres FSRS lintas perangkat.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() =>
                  onRequestLogin(
                    'Masuk untuk mengelola Kartu Custom & Import Anki',
                    'Simpan catatan pribadimu sebagai kartu FSRS dan sinkronkan otomatis ke akun Google.'
                  )
                }
              >
                Masuk dengan Google
              </button>
            </section>
          ) : (
            <div className="fc-manage-grid">
              {/* Create / Edit Form */}
              <section className="ledger-panel">
                <h2 className="section-title" style={{ marginBottom: '12px' }}>
                  {editingCardId ? 'Edit Kartu Custom' : 'Buat Kartu Flashcard Baru'}
                </h2>

                <div className="fc-new-deck-row">
                  <input
                    type="text"
                    name="newDeckName"
                    autoComplete="off"
                    className="form-input"
                    placeholder="Buat deck baru (mis. SKB Hukum Pidana)…"
                    value={newDeckName}
                    onChange={(e) => setNewDeckName(e.target.value)}
                  />
                  <button type="button" className="btn btn-ghost btn-sm" onClick={handleCreateCustomDeck}>
                    + Buat Deck
                  </button>
                </div>

                <form onSubmit={handleSaveCustomCard} className="fc-form-stack">
                  <div className="form-row-2col">
                    <label className="form-field">
                      <span className="form-label">Pilih Deck</span>
                      <select
                        name="cardDeckId"
                        className="form-input"
                        value={formDeckId}
                        onChange={(e) => setFormDeckId(e.target.value)}
                      >
                        {allDecks
                          .filter((d) => !d.isDynamic)
                          .map((d) => (
                            <option key={d.id} value={d.id}>
                              {d.title}
                            </option>
                          ))}
                      </select>
                    </label>

                    <label className="form-field">
                      <span className="form-label">Tipe Kartu</span>
                      <select
                        name="cardFormat"
                        className="form-input"
                        value={formFormat}
                        onChange={(e) => setFormFormat(e.target.value as FlashcardFormat)}
                      >
                        <option value="basic">Basic (Depan → Belakang)</option>
                        <option value="cloze">Cloze Deletion ({'{{c1::jawaban}}'})</option>
                      </select>
                    </label>
                  </div>

                  <label className="form-field">
                    <div className="fc-label-with-btn">
                      <span className="form-label">Sisi Depan / Pertanyaan *</span>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={handleInsertClozeSnippet}
                      >
                        + Sisipkan Cloze {'{{c1::…}}'}
                      </button>
                    </div>
                    <textarea
                      ref={frontTextareaRef}
                      name="cardFront"
                      className="form-input"
                      rows={3}
                      required
                      placeholder="Contoh: Pasal {{c1::28D ayat (1)::HAM}} menjamin kepastian hukum yang adil."
                      value={formFront}
                      onChange={(e) => setFormFront(e.target.value)}
                    />
                  </label>

                  <label className="form-field">
                    <span className="form-label">Sisi Belakang / Jawaban Inti *</span>
                    <textarea
                      name="cardBack"
                      className="form-input"
                      rows={2}
                      required
                      placeholder="Tulis jawaban inti atau rumus cepat…"
                      value={formBack}
                      onChange={(e) => setFormBack(e.target.value)}
                    />
                  </label>

                  <label className="form-field">
                    <span className="form-label">Jembatan Keledai / Rumus Cepat (opsional)</span>
                    <input
                      type="text"
                      name="cardMnemonic"
                      autoComplete="off"
                      className="form-input"
                      placeholder="Mis. VOUCHING = Mundur (cari fiktif)"
                      value={formMnemonic}
                      onChange={(e) => setFormMnemonic(e.target.value)}
                    />
                  </label>

                  <div className="form-row-2col">
                    <label className="form-field">
                      <span className="form-label">Tag (pisahkan koma)</span>
                      <input
                        type="text"
                        name="cardTags"
                        autoComplete="off"
                        className="form-input"
                        placeholder="UUD 1945, HAM, FR"
                        value={formTags}
                        onChange={(e) => setFormTags(e.target.value)}
                      />
                    </label>

                    <label className="form-field">
                      <span className="form-label">Audio TTS en-US (opsional TOEFL)</span>
                      <input
                        type="text"
                        name="cardAudioText"
                        autoComplete="off"
                        className="form-input"
                        placeholder="Contoh kalimat bahasa Inggris…"
                        value={formAudioText}
                        onChange={(e) => setFormAudioText(e.target.value)}
                      />
                    </label>
                  </div>

                  <div className="fc-form-actions">
                    <button type="submit" className="btn btn-primary">
                      {editingCardId ? 'Simpan Perubahan' : 'Tambahkan Kartu'}
                    </button>
                    {editingCardId && (
                      <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={() => {
                          setEditingCardId(null);
                          setFormFront('');
                          setFormBack('');
                          setFormMnemonic('');
                          setFormNote('');
                          setFormAudioText('');
                          setFormTags('');
                        }}
                      >
                        Batal Edit
                      </button>
                    )}
                  </div>
                </form>
              </section>

              {/* Import / Export & Custom Card List */}
              <div className="fc-manage-right">
                <section className="ledger-panel">
                  <h2 className="section-title" style={{ marginBottom: '6px' }}>
                    Import &amp; Export Anki (.txt / .csv / JSON)
                  </h2>
                  <p className="fc-panel-sub" style={{ marginBottom: '12px' }}>
                    Kompatibel dengan format Anki Desktop (tab-separated `.txt`), CSV, maupun backup
                    lengkap progres FSRS JSON.
                  </p>

                  <div className="fc-io-buttons">
                    <label className="btn btn-ghost btn-sm" style={{ cursor: 'pointer' }}>
                      📂 Pilih File (.txt / .csv / .json)
                      <input
                        type="file"
                        accept=".txt,.csv,.json"
                        style={{ display: 'none' }}
                        onChange={handleImportFile}
                      />
                    </label>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() =>
                        downloadTextFile(
                          `lokauji-anki-${getLocalDateKey()}.txt`,
                          exportCardsToAnkiTxt(allCards)
                        )
                      }
                    >
                      Ekspor Anki (.txt)
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() =>
                        downloadTextFile(
                          `lokauji-flashcards-${getLocalDateKey()}.csv`,
                          exportCardsToCsv(allCards),
                          'text/csv;charset=utf-8'
                        )
                      }
                    >
                      Ekspor CSV
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={() =>
                        downloadTextFile(
                          `lokauji-srs-backup-${getLocalDateKey()}.json`,
                          JSON.stringify(store, null, 2),
                          'application/json;charset=utf-8'
                        )
                      }
                    >
                      Backup JSON
                    </button>
                  </div>

                  <textarea
                    name="pasteAnkiImport"
                    className="form-input"
                    rows={3}
                    style={{ marginTop: '10px' }}
                    placeholder="Atau tempel teks format Anki (Depan [Tab] Belakang) / CSV di sini…"
                    value={importText}
                    onChange={(e) => setImportText(e.target.value)}
                  />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px', gap: '8px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={!importText.trim()}
                      onClick={() => handleImportRaw(importText)}
                    >
                      Impor Teks ke Deck Terpilih
                    </button>
                    {importFeedback && (
                      <span className="fc-import-msg" role="status" aria-live="polite">
                        {importFeedback}
                      </span>
                    )}
                  </div>
                </section>

                <section className="ledger-panel">
                  <div className="fc-panel-head" style={{ marginBottom: '10px' }}>
                    <h2 className="section-title">Kartu Custom Saya ({store.customCards.length})</h2>
                    <input
                      type="search"
                      name="searchCustomCards"
                      autoComplete="off"
                      className="form-input"
                      style={{ maxWidth: '220px' }}
                      placeholder="Cari kartu custom…"
                      value={manageSearch}
                      onChange={(e) => setManageSearch(e.target.value)}
                    />
                  </div>

                  {filteredCustomCards.length === 0 ? (
                    <p className="fc-panel-sub">
                      Belum ada kartu custom. Buat kartu baru di formulir sebelah atau klik &ldquo;Simpan ke
                      Flashcard&rdquo; saat membaca pembahasan soal!
                    </p>
                  ) : (
                    <div className="fc-custom-list">
                      {filteredCustomCards.slice(0, 30).map((c) => (
                        <div key={c.id} className="fc-custom-row">
                          <div className="fc-custom-text">
                            <strong>{c.front}</strong>
                            <span>{c.back}</span>
                          </div>
                          <div className="fc-custom-actions">
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => {
                                setEditingCardId(c.id);
                                setFormDeckId(c.deckId);
                                setFormFormat(c.format);
                                setFormFront(c.front);
                                setFormBack(c.back);
                                setFormMnemonic(c.mnemonic ?? '');
                                setFormNote(c.note ?? '');
                                setFormAudioText(c.audioText ?? '');
                                setFormTags(c.tags.join(', '));
                              }}
                            >
                              Edit
                            </button>
                            {confirmDeleteCardId === c.id ? (
                              <div className="an-delete-confirm-group">
                                <button
                                  type="button"
                                  className="btn btn-danger btn-sm"
                                  onClick={() => handleDeleteCustomCard(c.id)}
                                >
                                  Yakin
                                </button>
                                <button
                                  type="button"
                                  className="btn btn-ghost btn-sm"
                                  onClick={() => setConfirmDeleteCardId(null)}
                                >
                                  Batal
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                className="btn btn-ghost btn-sm"
                                onClick={() => setConfirmDeleteCardId(c.id)}
                              >
                                Hapus
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
