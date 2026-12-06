import { describe, expect, it } from 'vitest';
import { TOEFL_STARTER_QUESTIONS } from './toeflQuestions';
import { TOEFL_BLUEPRINT_SUMMARY, TOEFL_HIGH_FREQ_MATERIALS } from './toeflMaterials';
import { matchQuestionsForMaterial } from './cpnsMaterials';
import { evaluateExamSession, shuffleQuestionOptions } from '../utils/scoring';
import type { UserAnswerRecord } from '../types/question';

describe('Real TOEFL ITP 4-Session Bank, Materials & ETS Scaled Scoring (310-677)', () => {
  it('contains 240 unique TOEFL questions across Sesi 1, Sesi 2, Sesi 3, and Sesi 4 (60 per session)', () => {
    expect(TOEFL_STARTER_QUESTIONS).toHaveLength(240);

    for (const setNum of [1, 2, 3, 4] as const) {
      const inSet = TOEFL_STARTER_QUESTIONS.filter((q) => q.examSet === setNum);
      const listening = inSet.filter((q) => q.category === 'TOEFL_LISTENING');
      const structure = inSet.filter((q) => q.category === 'TOEFL_STRUCTURE');
      const reading = inSet.filter((q) => q.category === 'TOEFL_READING');

      expect(listening, `TOEFL Sesi ${setNum} Listening`).toHaveLength(20);
      expect(structure, `TOEFL Sesi ${setNum} Structure`).toHaveLength(20);
      expect(reading, `TOEFL Sesi ${setNum} Reading`).toHaveLength(20);
      expect(inSet, `TOEFL Sesi ${setNum} total`).toHaveLength(60);
    }

    const seenIds = new Set<string>();
    const seenKeys = new Map<string, string>();
    for (const q of TOEFL_STARTER_QUESTIONS) {
      expect(seenIds.has(q.id), `Duplicate ID: ${q.id}`).toBe(false);
      seenIds.add(q.id);

      // Unique semantic key (prompt + audioScript/passageTitle) across all 3 sessions
      const semanticKey = `${q.prompt}|${q.audioScript ?? ''}|${q.passageTitle ?? ''}`
        .trim()
        .toLowerCase()
        .replace(/\s+/g, ' ');
      expect(
        seenKeys.has(semanticKey),
        `Duplicate question between ${seenKeys.get(semanticKey)} and ${q.id}`
      ).toBe(false);
      seenKeys.set(semanticKey, q.id);

      expect(q.prompt.trim().length, `Short prompt on ${q.id}`).toBeGreaterThan(10);
      expect(q.options, `Expected 4 options on ${q.id}`).toHaveLength(4);
      expect(q.options.map((o) => o.label)).toEqual(['A', 'B', 'C', 'D']);
      expect(q.options.some((o) => o.label === q.correctLabel)).toBe(true);
      expect(q.explanation?.trim().length ?? 0).toBeGreaterThan(10);
      expect(q.fastTrick?.trim().length ?? 0).toBeGreaterThan(5);
      expect(q.mnemonic?.trim().length ?? 0).toBeGreaterThan(3);

      const combined = `${q.prompt} ${q.passageText ?? ''} ${q.audioScript ?? ''} ${q.explanation ?? ''}`;
      expect(combined.includes('—'), `Em-dash found in ${q.id}`).toBe(false);

      if (q.category === 'TOEFL_LISTENING') {
        expect(q.audioScript?.trim().length ?? 0).toBeGreaterThan(20);
      }
      if (q.category === 'TOEFL_READING') {
        expect(q.passageTitle?.trim().length ?? 0).toBeGreaterThan(5);
        expect(q.passageText?.trim().length ?? 0).toBeGreaterThan(200);
      }
    }
  });

  it('preserves A-D order for all 40 locked TOEFL Written Expression items across Sesi 1-4', () => {
    const weQuestions = TOEFL_STARTER_QUESTIONS.filter((q) => q.toeflPart === 'Written Expression');
    expect(weQuestions).toHaveLength(40);
    for (const q of weQuestions) {
      expect(q.lockOptionOrder).toBe(true);
      expect(shuffleQuestionOptions(q)).toEqual(q);
    }
  });

  it('contains 12 TOEFL materials and matches every material to TOEFL questions', () => {
    expect(TOEFL_BLUEPRINT_SUMMARY).toHaveLength(4);
    expect(TOEFL_HIGH_FREQ_MATERIALS).toHaveLength(12);
    for (const mat of TOEFL_HIGH_FREQ_MATERIALS) {
      const matched = matchQuestionsForMaterial(mat, TOEFL_STARTER_QUESTIONS);
      expect(matched.length).toBeGreaterThan(0);
    }
  });

  it('calculates ETS TOEFL ITP scaled scores accurately across 310-677 for each session', () => {
    for (const setNum of [1, 2, 3, 4] as const) {
      const sessionQs = TOEFL_STARTER_QUESTIONS.filter((q) => q.examSet === setNum);
      const emptyRes = evaluateExamSession(
        `Real TOEFL Sesi ${setNum} Empty`,
        'cat',
        100,
        sessionQs,
        {},
        'toefl_real',
        setNum
      );
      expect(emptyRes.toeflScore?.totalScaled).toBe(310);
      expect(emptyRes.toeflScore?.cefrLevel).toBe('A2');

      const perfectAnswers: Record<string, UserAnswerRecord> = {};
      for (const q of sessionQs) {
        perfectAnswers[q.id] = {
          questionId: q.id,
          selectedLabel: q.correctLabel,
          flagged: false,
          hintUsed: false,
          timeSpentSec: 15,
        };
      }
      const perfectRes = evaluateExamSession(
        `Real TOEFL Sesi ${setNum} Perfect`,
        'cat',
        1800,
        sessionQs,
        perfectAnswers,
        'toefl_real',
        setNum
      );
      expect(perfectRes.toeflScore?.listeningScaled).toBe(68);
      expect(perfectRes.toeflScore?.structureScaled).toBe(68);
      expect(perfectRes.toeflScore?.readingScaled).toBe(67);
      expect(perfectRes.toeflScore?.totalScaled).toBe(677);
      expect(perfectRes.toeflScore?.cefrLevel).toBe('C1');
    }
  });
});
