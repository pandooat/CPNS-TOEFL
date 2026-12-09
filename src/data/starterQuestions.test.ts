import { describe, expect, it } from 'vitest';
import { STARTER_QUESTIONS } from './starterQuestions';
import {
  STARTER_QUESTION_LEVELS,
  inferCognitiveLevel,
  parseCognitiveLevelTag,
} from './questionLevels';
import { shuffleQuestionOptions } from '../utils/scoring';

describe('Real CPNS 2026 Starter Bank Integrity (Sesi 1-4 SKD/SKB & SKD Sesi 5)', () => {
  it('meets exact official SKD (110) and SKB (100) question counts for Sesi 1-4 and SKD Sesi 5 (110)', () => {
    for (const setNum of [1, 2, 3, 4] as const) {
      const inSet = STARTER_QUESTIONS.filter((q) => q.examSet === setNum);
      const count = (cat: string) => inSet.filter((q) => q.category === cat).length;

      // Official SKD CPNS 2026 (KepmenPANRB No. 674/2026): 30 TWK + 35 TIU + 45 TKP = 110
      expect(count('TWK'), `Sesi ${setNum} TWK`).toBe(30);
      expect(count('TIU'), `Sesi ${setNum} TIU`).toBe(35);
      expect(count('TKP'), `Sesi ${setNum} TKP`).toBe(45);
      expect(count('TWK') + count('TIU') + count('TKP'), `Sesi ${setNum} SKD total`).toBe(110);

      // Official SKB CAT (BPKP + Kemenkeu + CAATs): 45 + 40 + 15 = 100
      expect(count('SKB_BPKP'), `Sesi ${setNum} SKB_BPKP`).toBe(45);
      expect(count('SKB_KEMENKEU'), `Sesi ${setNum} SKB_KEMENKEU`).toBe(40);
      expect(count('CAATS'), `Sesi ${setNum} CAATS`).toBe(15);
      expect(
        count('SKB_BPKP') + count('SKB_KEMENKEU') + count('CAATS'),
        `Sesi ${setNum} SKB total`
      ).toBe(100);

      expect(inSet.length, `Sesi ${setNum} combined`).toBe(210);
    }

    // Official SKD Sesi 5 (FR 2024-2025 + Kisi-Kisi 2026): 30 TWK + 35 TIU + 45 TKP = 110
    const s5 = STARTER_QUESTIONS.filter((q) => q.examSet === 5);
    expect(s5.filter((q) => q.category === 'TWK')).toHaveLength(30);
    expect(s5.filter((q) => q.category === 'TIU')).toHaveLength(35);
    expect(s5.filter((q) => q.category === 'TKP')).toHaveLength(45);
    expect(s5).toHaveLength(110);

    // Starter Anki Cloze active recall cards + Paket Update TIU CPNS 2026 + Paket Latihan Visual HOTS 2026
    const clozeCount = STARTER_QUESTIONS.filter((q) => q.category === 'CLOZE').length;
    const tiu2026Count = STARTER_QUESTIONS.filter((q) => q.id.startsWith('tiu2026-')).length;
    const practiceVisualCount = STARTER_QUESTIONS.filter((q) => q.id.startsWith('pv-2026-')).length;
    expect(clozeCount).toBe(8);
    expect(tiu2026Count).toBe(30);
    expect(practiceVisualCount).toBe(100);
    expect(STARTER_QUESTIONS).toHaveLength(1088);
  });

  it('has unique IDs, zero duplicate prompts across sessions, valid answer keys, valid TKP 1-5 weights, and zero em-dashes', () => {
    const seenIds = new Set<string>();
    const seenPrompts = new Map<string, string>();

    for (const q of STARTER_QUESTIONS) {
      expect(seenIds.has(q.id), `Duplicate ID: ${q.id}`).toBe(false);
      seenIds.add(q.id);

      const normPrompt = q.prompt.trim().toLowerCase().replace(/\s+/g, ' ');
      expect(
        seenPrompts.has(normPrompt),
        `Duplicate prompt between ${seenPrompts.get(normPrompt)} and ${q.id}`
      ).toBe(false);
      seenPrompts.set(normPrompt, q.id);

      expect(q.prompt.trim().length, `Empty prompt on ${q.id}`).toBeGreaterThan(10);
      expect(q.mnemonic?.trim().length ?? 0, `Missing mnemonic on ${q.id}`).toBeGreaterThan(3);
      expect(q.fastTrick?.trim().length ?? 0, `Missing fastTrick on ${q.id}`).toBeGreaterThan(5);
      expect(q.explanation?.trim().length ?? 0, `Missing explanation on ${q.id}`).toBeGreaterThan(5);

      // No em-dash anywhere in question content or options
      const optionTexts = q.options.map((o) => o.text).join(' ');
      const combined = `${q.prompt} ${optionTexts} ${q.mnemonic ?? ''} ${q.fastTrick ?? ''} ${q.explanation ?? ''}`;
      expect(combined.includes('—'), `Em-dash found in ${q.id}`).toBe(false);

      if (q.type === 'mcq' || q.type === 'tkp_weighted') {
        expect(q.options, `Expected 5 options on ${q.id}`).toHaveLength(5);
        expect(q.options.map((o) => o.label), `Option labels A-E on ${q.id}`).toEqual([
          'A',
          'B',
          'C',
          'D',
          'E',
        ]);
        expect(q.correctLabel, `Missing correctLabel on ${q.id}`).toBeTruthy();
        expect(
          q.options.some((o) => o.label === q.correctLabel),
          `correctLabel ${q.correctLabel} not in options of ${q.id}`
        ).toBe(true);
      }

      if (q.type === 'tkp_weighted') {
        const weights = q.options.map((o) => o.weight).sort((a, b) => (a ?? 0) - (b ?? 0));
        expect(weights, `TKP weights must be [1,2,3,4,5] on ${q.id}`).toEqual([1, 2, 3, 4, 5]);
        const bestOpt = q.options.find((o) => o.label === q.correctLabel);
        expect(bestOpt?.weight, `TKP correctLabel must have weight 5 on ${q.id}`).toBe(5);
      }
    }
  });

  it('maintains balanced A-E answer distribution and inline figural SVGs in Sesi 2 and Sesi 3', () => {
    for (const setNum of [2, 3] as const) {
      const inSet = STARTER_QUESTIONS.filter((q) => q.examSet === setNum);
      const figuralCount = inSet.filter((q) => q.category === 'TIU' && Boolean(q.svgFigure)).length;
      expect(figuralCount, `Sesi ${setNum} TIU SVG figures`).toBeGreaterThanOrEqual(4);

      const dist: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
      for (const q of inSet) {
        if (q.correctLabel) dist[q.correctLabel] = (dist[q.correctLabel] ?? 0) + 1;
      }
      for (const letter of ['A', 'B', 'C', 'D', 'E']) {
        expect(dist[letter], `Sesi ${setNum} letter ${letter} too skewed`).toBeGreaterThanOrEqual(25);
        expect(dist[letter], `Sesi ${setNum} letter ${letter} too skewed`).toBeLessThanOrEqual(65);
      }
    }
  });

  it('shuffles MCQ and TKP options safely while preserving keys, weights, and SVG/Cloze safety', () => {
    const sampleMcq = STARTER_QUESTIONS.find((q) => q.id === 's2-twk-1')!;
    const origAnswerText = sampleMcq.options.find((o) => o.label === sampleMcq.correctLabel)!.text;

    const shuffledMcq = shuffleQuestionOptions(sampleMcq);
    expect(shuffledMcq.options.map((o) => o.label)).toEqual(['A', 'B', 'C', 'D', 'E']);
    const newAnswerText = shuffledMcq.options.find((o) => o.label === shuffledMcq.correctLabel)!.text;
    expect(newAnswerText).toBe(origAnswerText);

    const sampleTkp = STARTER_QUESTIONS.find((q) => q.id === 's3-tkp-1')!;
    const shuffledTkp = shuffleQuestionOptions(sampleTkp);
    const bestOpt = shuffledTkp.options.find((o) => o.label === shuffledTkp.correctLabel);
    expect(bestOpt?.weight).toBe(5);
    expect(shuffledTkp.options.map((o) => o.weight).sort()).toEqual([1, 2, 3, 4, 5]);

    // Must NOT shuffle questions with baked-in SVG labels or Cloze cards
    const sampleSvg = STARTER_QUESTIONS.find((q) => Boolean(q.svgFigure))!;
    expect(shuffleQuestionOptions(sampleSvg)).toEqual(sampleSvg);

    const sampleCloze = STARTER_QUESTIONS.find((q) => q.type === 'cloze')!;
    expect(shuffleQuestionOptions(sampleCloze)).toEqual(sampleCloze);
  });

  it('assigns valid curated cognitive level (LOTS/MOTS/HOTS/HOTS+) and matching Bloom code (C1-C6) to all 1088 questions', () => {
    const validBloomForLevel: Record<string, string[]> = {
      LOTS: ['C1', 'C2'],
      MOTS: ['C3'],
      HOTS: ['C4'],
      HOTS_PLUS: ['C5', 'C6'],
    };

    expect(Object.keys(STARTER_QUESTION_LEVELS)).toHaveLength(1088);

    for (const q of STARTER_QUESTIONS) {
      expect(STARTER_QUESTION_LEVELS[q.id], `Missing curated level entry for ${q.id}`).toBeDefined();
      expect(q.difficultyLevel, `Missing difficultyLevel on ${q.id}`).toBeTruthy();
      expect(q.bloomCode, `Missing bloomCode on ${q.id}`).toBeTruthy();
      expect(
        validBloomForLevel[q.difficultyLevel!]?.includes(q.bloomCode!),
        `Mismatched Bloom ${q.bloomCode} for level ${q.difficultyLevel} on ${q.id}`
      ).toBe(true);
    }

    // Verify all 3 official sessions contain a rich spread across LOTS, MOTS, HOTS, and HOTS+
    for (const setNum of [1, 2, 3] as const) {
      const inSet = STARTER_QUESTIONS.filter((q) => q.examSet === setNum);
      for (const lvl of ['LOTS', 'MOTS', 'HOTS', 'HOTS_PLUS'] as const) {
        const cnt = inSet.filter((q) => q.difficultyLevel === lvl).length;
        expect(cnt, `Sesi ${setNum} should have ${lvl} questions`).toBeGreaterThanOrEqual(15);
      }
    }

    // Verify parser level tag helper and inference fallback
    expect(parseCognitiveLevelTag('HOTS+ (C6)')).toEqual({ difficultyLevel: 'HOTS_PLUS', bloomCode: 'C6' });
    expect(parseCognitiveLevelTag('HOTS')).toEqual({ difficultyLevel: 'HOTS', bloomCode: 'C4' });
    expect(parseCognitiveLevelTag('MOTS')).toEqual({ difficultyLevel: 'MOTS', bloomCode: 'C3' });
    expect(parseCognitiveLevelTag('LOTS C1')).toEqual({ difficultyLevel: 'LOTS', bloomCode: 'C1' });
    expect(
      inferCognitiveLevel({
        category: 'CAATS',
        subtopic: 'Graph Analytics',
        prompt: 'Deteksi shell vendor cluster menggunakan Betweenness Centrality pada data pengadaan',
        type: 'mcq',
      }).difficultyLevel
    ).toBe('HOTS_PLUS');
  });
});
