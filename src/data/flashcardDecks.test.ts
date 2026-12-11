import { describe, expect, it } from 'vitest';
import {
  AUTO_MISTAKES_DECK_ID,
  buildAutoMistakeFlashcards,
  CURATED_FLASHCARD_DECKS,
  CURATED_FLASHCARDS,
  questionToFlashcard,
} from './flashcardDecks';
import { hasClozeSyntax } from '../utils/flashcardIo';
import { STARTER_QUESTIONS } from './starterQuestions';
import type { ExamSessionResult } from '../types/question';

describe('Curated Flashcard Decks Integrity', () => {
  it('contains unique IDs across all decks and cards with valid deck links', () => {
    const deckIds = new Set(CURATED_FLASHCARD_DECKS.map((d) => d.id));
    expect(deckIds.size).toBe(CURATED_FLASHCARD_DECKS.length);

    const cardIds = new Set<string>();
    for (const c of CURATED_FLASHCARDS) {
      expect(cardIds.has(c.id)).toBe(false);
      cardIds.add(c.id);
      expect(deckIds.has(c.deckId)).toBe(true);
      expect(c.front.trim().length).toBeGreaterThan(5);
      expect(c.back.trim().length).toBeGreaterThan(1);
      if (c.format === 'cloze') {
        expect(hasClozeSyntax(c.front)).toBe(true);
      }
    }
    expect(CURATED_FLASHCARDS.length).toBeGreaterThanOrEqual(90);
  });

  it('provides exactly 1 free starter deck per main track (SKD, SKB, TOEFL)', () => {
    const freeDecks = CURATED_FLASHCARD_DECKS.filter((d) => d.isStarterFree);
    const tracks = new Set(freeDecks.map((d) => d.track));
    expect(tracks.has('SKD')).toBe(true);
    expect(tracks.has('SKB')).toBe(true);
    expect(tracks.has('TOEFL')).toBe(true);
    expect(freeDecks).toHaveLength(3);
  });

  it('converts wrong and bookmarked exam questions into auto-mistake flashcards', () => {
    const sampleQ = STARTER_QUESTIONS.find((q) => q.type === 'mcq' && q.correctLabel);
    expect(sampleQ).toBeDefined();
    if (!sampleQ) return;

    const wrongLabel = sampleQ.options.find((o) => o.label !== sampleQ.correctLabel)?.label ?? 'E';
    const mockSession: ExamSessionResult = {
      id: 'sess-test-1',
      title: 'Tryout Test',
      mode: 'cat',
      completedAt: new Date().toISOString(),
      durationSec: 120,
      totalScore: 0,
      maxScore: 5,
      breakdown: [],
      errorCounts: {
        'Lupa Regulasi': 0,
        'Jebakan Soal': 0,
        'Logika Audit/Hitungan': 0,
        'Kurang Teliti': 0,
      },
      answers: {
        [sampleQ.id]: {
          questionId: sampleQ.id,
          selectedLabel: wrongLabel,
          flagged: false,
          hintUsed: false,
          timeSpentSec: 25,
        },
      },
      questionIds: [sampleQ.id],
    };

    const autoCards = buildAutoMistakeFlashcards(STARTER_QUESTIONS, [mockSession], []);
    expect(autoCards.some((c) => c.sourceQuestionId === sampleQ.id)).toBe(true);
    expect(autoCards[0].deckId).toBe(AUTO_MISTAKES_DECK_ID);

    const direct = questionToFlashcard(sampleQ, 'deck-custom-user');
    expect(direct.back).toContain(sampleQ.correctLabel!);
  });
});
