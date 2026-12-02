import { describe, expect, it } from 'vitest';
import { TIU_2026_EXPANSION_QUESTIONS, TIU_2026_SOURCE_NAME } from './tiu2026Expansion';
import { STARTER_QUESTIONS } from './starterQuestions';
import { CPNS_HIGH_FREQ_MATERIALS, matchQuestionsForMaterial } from './cpnsMaterials';
import { loadSavedBank, shuffleQuestionOptions } from '../utils/scoring';
import type { UniversalQuestion } from '../types/question';

describe('TIU CPNS 2026 New-Model Question Expansion (30 Soal)', () => {
  it('contains exactly 30 questions split evenly across all 6 requested TIU 2026 sub-models (5 each)', () => {
    expect(TIU_2026_EXPANSION_QUESTIONS).toHaveLength(30);

    const bySub = (re: RegExp) =>
      TIU_2026_EXPANSION_QUESTIONS.filter((q) => re.test(q.subtopic)).length;

    expect(bySub(/silogisme mendalam/i)).toBe(5);
    expect(bySub(/penalaran analitis mendalam/i)).toBe(5);
    expect(bySub(/penalaran induktif/i)).toBe(5);
    expect(bySub(/analogi figural/i)).toBe(5);
    expect(bySub(/serial figural/i)).toBe(5);
    expect(bySub(/penalaran matriks 3x3/i)).toBe(5);

    for (const q of TIU_2026_EXPANSION_QUESTIONS) {
      expect(q.category).toBe('TIU');
      expect(q.examSet).toBeUndefined();
      expect(q.sourceFormat).toBe('STARTER');
      expect(q.sourceName).toBe(TIU_2026_SOURCE_NAME);
      expect(['HOTS', 'HOTS_PLUS']).toContain(q.difficultyLevel);
      expect(['C4', 'C5', 'C6']).toContain(q.bloomCode);
    }
  });

  it('has perfectly balanced A-E answer keys (6 each) and zero em-dashes', () => {
    const dist: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };
    for (const q of TIU_2026_EXPANSION_QUESTIONS) {
      expect(q.correctLabel).toBeTruthy();
      dist[q.correctLabel!] = (dist[q.correctLabel!] ?? 0) + 1;

      const fullText = [
        q.subtopic,
        q.patternName ?? '',
        q.prompt,
        ...q.options.map((o) => o.text),
        q.mnemonic ?? '',
        q.fastTrick ?? '',
        q.explanation ?? '',
      ].join(' ');
      expect(fullText.includes('—'), `Em-dash in ${q.id}`).toBe(false);
    }

    expect(dist).toEqual({ A: 6, B: 6, C: 6, D: 6, E: 6 });
  });

  it('attaches accessible inline SVGs to all 15 Figural questions and prevents option shuffling on SVG items', () => {
    const figural = TIU_2026_EXPANSION_QUESTIONS.filter((q) => /^Figural/i.test(q.subtopic));
    expect(figural).toHaveLength(15);

    for (const q of figural) {
      expect(q.svgFigure, `Missing svgFigure on ${q.id}`).toBeTruthy();
      expect(q.svgFigure).toContain('<svg ');
      expect(q.svgFigure).toContain('</svg>');
      expect(q.svgFigure).toContain('viewBox="');
      expect(q.svgFigure).toContain('role="img"');
      expect(q.svgFigure).toContain('aria-label="');

      // Figural SVG questions must remain order-locked
      expect(shuffleQuestionOptions(q)).toEqual(q);
    }
  });

  it('links new Penalaran Induktif and Matriks 3x3 questions to CPNS Materials via keyword matching', () => {
    const induktifMat = CPNS_HIGH_FREQ_MATERIALS.find((m) => m.id === 'mat-tiu-induktif');
    const figuralMat = CPNS_HIGH_FREQ_MATERIALS.find((m) => m.id === 'mat-tiu-figural');
    expect(induktifMat).toBeDefined();
    expect(figuralMat).toBeDefined();

    const matchedInduktif = matchQuestionsForMaterial(induktifMat!, STARTER_QUESTIONS);
    expect(matchedInduktif.filter((q) => q.id.startsWith('tiu2026-')).length).toBeGreaterThanOrEqual(5);

    const matchedFigural = matchQuestionsForMaterial(figuralMat!, STARTER_QUESTIONS);
    expect(matchedFigural.filter((q) => q.id.startsWith('tiu2026-')).length).toBe(15);
  });

  it('auto-merges newly shipped TIU 2026 questions when migrating from v7 localStorage while preserving custom questions', () => {
    const store = new Map<string, string>();
    const prevStorage = globalThis.localStorage;
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      value: {
        getItem: (k: string) => store.get(k) ?? null,
        setItem: (k: string, v: string) => store.set(k, v),
        removeItem: (k: string) => store.delete(k),
        clear: () => store.clear(),
      },
    });

    try {
      const legacyCustom: UniversalQuestion = {
        id: 'custom-user-q1',
        category: 'TIU',
        subtopic: 'Custom Import',
        type: 'mcq',
        prompt: 'Soal impor kustom milik peserta untuk menguji migrasi v7 ke v8.',
        options: [
          { label: 'A', text: 'Satu' },
          { label: 'B', text: 'Dua' },
          { label: 'C', text: 'Tiga' },
          { label: 'D', text: 'Empat' },
          { label: 'E', text: 'Lima' },
        ],
        correctLabel: 'A',
        sourceFormat: 'MANUAL',
        sourceName: 'Custom User',
      };
      // Simulate returning v7 user whose saved bank lacks tiu2026-*
      const legacyStarterOnly = STARTER_QUESTIONS.filter((q) => !q.id.startsWith('tiu2026-'));
      store.set('lokauji_cpns2026_bank_v7', JSON.stringify([...legacyStarterOnly, legacyCustom]));

      const migrated = loadSavedBank(STARTER_QUESTIONS);
      expect(migrated.some((q) => q.id === 'custom-user-q1')).toBe(true);
      expect(migrated.filter((q) => q.id.startsWith('tiu2026-'))).toHaveLength(30);
      expect(migrated).toHaveLength(STARTER_QUESTIONS.length + 1);
    } finally {
      Object.defineProperty(globalThis, 'localStorage', {
        configurable: true,
        value: prevStorage,
      });
    }
  });
});
