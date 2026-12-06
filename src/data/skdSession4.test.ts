import { describe, expect, it } from 'vitest';
import { parseExplanationBlocks } from '../components/FormattedExplanation';
import { classifyQuestionSubtest } from '../utils/practiceTaxonomy';
import { loadSavedBank, shuffleQuestionOptions } from '../utils/scoring';
import { SKD_SESSION_4_QUESTIONS } from './skdSession4';
import { STARTER_QUESTIONS } from './starterQuestions';
import { TIU_2026_EXPANSION_QUESTIONS } from './tiu2026Expansion';
import { TOEFL_STARTER_QUESTIONS } from './toeflQuestions';

function normalizePrompt(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text: string): Set<string> {
  return new Set(
    normalizePrompt(text)
      .split(' ')
      .filter((w) => w.length >= 2)
  );
}

function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  let intersection = 0;
  for (const w of a) {
    if (b.has(w)) intersection += 1;
  }
  const union = a.size + b.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

describe('SKD CPNS 2026 Sesi 4 (110 Soal HOTS FR 2024 + Kisi-Kisi 2026)', () => {
  it('contains exact official BKN composition (30 TWK + 35 TIU + 45 TKP = 110) with balanced A-E keys', () => {
    expect(SKD_SESSION_4_QUESTIONS).toHaveLength(110);

    const byCat = { TWK: 0, TIU: 0, TKP: 0 };
    const keyDist: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };

    for (const q of SKD_SESSION_4_QUESTIONS) {
      expect(q.examSet, `${q.id} must have examSet=4`).toBe(4);
      if (q.category === 'TWK' || q.category === 'TIU' || q.category === 'TKP') {
        byCat[q.category] += 1;
      }
      if (q.correctLabel) {
        keyDist[q.correctLabel] = (keyDist[q.correctLabel] ?? 0) + 1;
      }
      const allFields = [
        q.subtopic,
        q.patternName ?? '',
        q.prompt,
        q.mnemonic ?? '',
        q.fastTrick ?? '',
        q.explanation ?? '',
        ...q.options.map((o) => o.text),
      ].join(' ');
      expect(allFields.includes('—'), `Em-dash found in ${q.id}`).toBe(false);
    }

    expect(byCat).toEqual({ TWK: 30, TIU: 35, TKP: 45 });
    expect(keyDist).toEqual({ A: 22, B: 22, C: 22, D: 22, E: 22 });
  });

  it('has zero exact duplicates and zero near-duplicate scenarios against all other existing questions', () => {
    const s4Ids = new Set(SKD_SESSION_4_QUESTIONS.map((q) => q.id));
    const existing = [
      ...STARTER_QUESTIONS.filter((q) => !s4Ids.has(q.id)),
      ...TOEFL_STARTER_QUESTIONS,
    ];
    expect(existing.length).toBeGreaterThanOrEqual(848);

    const existingNormPrompts = new Set(existing.map((q) => normalizePrompt(q.prompt)));
    const existingTokenized = existing.map((q) => ({ id: q.id, tokens: tokenize(q.prompt) }));

    for (const q of SKD_SESSION_4_QUESTIONS) {
      const norm = normalizePrompt(q.prompt);
      expect(existingNormPrompts.has(norm), `Exact duplicate prompt on ${q.id}`).toBe(false);

      // Check prose & analytical questions (skip short equation-only / generic figural stems)
      const isShortMathOrFiguralStem =
        Boolean(q.svgFigure) || q.prompt.length < 110;
      if (!isShortMathOrFiguralStem) {
        const qTokens = tokenize(q.prompt);
        for (const ex of existingTokenized) {
          const sim = jaccardSimilarity(qTokens, ex.tokens);
          expect(
            sim,
            `High similarity (${sim.toFixed(2)}) between ${q.id} and ${ex.id}`
          ).toBeLessThan(0.55);
        }
      }
    }
  });

  it('provides crisp visual SVG picture options (A-E) for all 9 Sesi 4 Figural and all 15 TIU 2026 Figural questions', () => {
    const s4Figural = SKD_SESSION_4_QUESTIONS.filter((q) => Boolean(q.svgFigure));
    const tiu26Figural = TIU_2026_EXPANSION_QUESTIONS.filter((q) => Boolean(q.svgFigure));

    expect(s4Figural).toHaveLength(9);
    expect(tiu26Figural).toHaveLength(15);

    for (const q of [...s4Figural, ...tiu26Figural]) {
      expect(q.svgFigure).toContain('<svg');
      expect(q.svgFigure).toContain('</svg>');
      expect(q.options).toHaveLength(5);

      for (const opt of q.options) {
        expect(opt.svgFigure, `Missing option SVG on ${q.id} (${opt.label})`).toBeTruthy();
        expect(opt.svgFigure).toContain('<svg');
        expect(opt.svgFigure).toContain('</svg>');
      }

      // Figural questions must never have options shuffled
      expect(shuffleQuestionOptions(q)).toEqual(q);
    }
  });

  it('has well-formatted structured explanations, fastTrick, and mnemonic on every Sesi 4 question', () => {
    for (const q of SKD_SESSION_4_QUESTIONS) {
      expect(q.fastTrick?.trim().length ?? 0, `fastTrick missing on ${q.id}`).toBeGreaterThan(15);
      expect(q.mnemonic?.trim().length ?? 0, `mnemonic missing on ${q.id}`).toBeGreaterThan(6);

      expect(q.explanation?.trim().length ?? 0, `explanation missing on ${q.id}`).toBeGreaterThan(20);
      const blocks = parseExplanationBlocks(q.explanation ?? '');
      expect(blocks.length, `Structured blocks missing on ${q.id}`).toBeGreaterThanOrEqual(3);
      expect(blocks[0]?.kind, `First block on ${q.id} should be Inti Jawaban callout`).toBe('callout');

      if (q.type === 'tkp_weighted') {
        const bulletBlock = blocks.find((b) => b.kind === 'bullets');
        expect(bulletBlock, `TKP bullet ranking missing on ${q.id}`).toBeDefined();
        if (bulletBlock && bulletBlock.kind === 'bullets') {
          const weights = bulletBlock.items.map((item) => item.weight);
          expect(weights, `TKP explanation weights 5..1 on ${q.id}`).toEqual([5, 4, 3, 2, 1]);
        }
      }
    }

    // Legacy 1-paragraph explanation compatibility
    const legacy = parseExplanationBlocks('Penjelasan singkat satu paragraf untuk soal lama.');
    expect(legacy).toEqual([
      { kind: 'paragraph', body: 'Penjelasan singkat satu paragraf untuk soal lama.' },
    ]);
  });

  it('remaps explicit option letter references inside explanation when shuffling non-SVG questions', () => {
    const sampleTkp = SKD_SESSION_4_QUESTIONS.find((q) => q.id === 's4-tkp-1')!;
    const shuffled = shuffleQuestionOptions(sampleTkp);
    const newBest = shuffled.correctLabel!;

    expect(shuffled.options.find((o) => o.label === newBest)?.weight).toBe(5);
    expect(shuffled.explanation).toContain(`Pilihan ${newBest}`);
    expect(shuffled.explanation).toContain(`Skor 5 (Opsi ${newBest})`);
  });

  it('classifies every Sesi 4 question into its exact official subtest bucket', () => {
    const counts: Record<string, number> = {};
    for (const q of SKD_SESSION_4_QUESTIONS) {
      const bucket = classifyQuestionSubtest(q);
      counts[bucket.id] = (counts[bucket.id] ?? 0) + 1;
    }

    expect(counts.twk_nasionalisme).toBe(6);
    expect(counts.twk_integritas).toBe(6);
    expect(counts.twk_bela_negara).toBe(6);
    expect(counts.twk_pilar_negara).toBe(6);
    expect(counts.twk_bahasa).toBe(6);

    expect(counts.tiu_silogisme).toBe(4);
    expect(counts.tiu_induktif).toBe(3);
    expect(counts.tiu_analitis).toBe(4);
    expect(counts.tiu_berhitung).toBe(3);
    expect(counts.tiu_deret).toBe(4);
    expect(counts.tiu_perbandingan).toBe(4);
    expect(counts.tiu_cerita).toBe(4);
    expect(counts.tiu_figural_analogi).toBe(3);
    expect(counts.tiu_figural_serial).toBe(3);
    expect(counts.tiu_figural_matriks).toBe(3);

    expect(counts.tkp_pelayanan).toBe(8);
    expect(counts.tkp_jejaring).toBe(7);
    expect(counts.tkp_sosbud).toBe(7);
    expect(counts.tkp_tik).toBe(8);
    expect(counts.tkp_profesional).toBe(8);
    expect(counts.tkp_radikalisme).toBe(7);
  });

  it('migrates legacy v8 saved bank seamlessly to v9 while preserving custom user questions', () => {
    const store = new Map<string, string>();
    const mockStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => {
        store.set(k, v);
      },
      removeItem: (k: string) => {
        store.delete(k);
      },
      clear: () => store.clear(),
      key: () => null,
      length: 0,
    };
    const origStorage = globalThis.localStorage;
    Object.defineProperty(globalThis, 'localStorage', {
      value: mockStorage,
      configurable: true,
    });

    try {
      const customQ = {
        ...SKD_SESSION_4_QUESTIONS[0],
        id: 'custom-user-s4-test',
        examSet: undefined,
        sourceFormat: 'MANUAL' as const,
      };
      mockStorage.setItem('lokauji_cpns2026_bank_v8', JSON.stringify([customQ]));

      const migrated = loadSavedBank(STARTER_QUESTIONS);
      expect(migrated.some((q) => q.id === 'custom-user-s4-test')).toBe(true);
      expect(
        migrated.filter(
          (q) =>
            q.examSet === 4 &&
            (q.category === 'TWK' || q.category === 'TIU' || q.category === 'TKP')
        )
      ).toHaveLength(110);
    } finally {
      Object.defineProperty(globalThis, 'localStorage', {
        value: origStorage,
        configurable: true,
      });
    }
  });
});
