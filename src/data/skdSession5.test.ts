import { describe, expect, it } from 'vitest';
import { parseExplanationBlocks } from '../components/FormattedExplanation';
import { classifyQuestionSubtest } from '../utils/practiceTaxonomy';
import { loadSavedBank, shuffleQuestionOptions } from '../utils/scoring';
import { SKD_SESSION_5_QUESTIONS } from './skdSession5';
import { STARTER_QUESTIONS } from './starterQuestions';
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

function fourGrams(text: string): Set<string> {
  const words = normalizePrompt(text).split(' ').filter(Boolean);
  const out = new Set<string>();
  for (let i = 0; i <= words.length - 4; i += 1) {
    out.add(`${words[i]} ${words[i + 1]} ${words[i + 2]} ${words[i + 3]}`);
  }
  return out;
}

function jaccardSimilarity(a: Set<string>, b: Set<string>): number {
  let intersection = 0;
  for (const w of a) {
    if (b.has(w)) intersection += 1;
  }
  const union = a.size + b.size - intersection;
  return union === 0 ? 0 : intersection / union;
}

function shingleOverlap(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let intersection = 0;
  for (const g of a) {
    if (b.has(g)) intersection += 1;
  }
  return intersection / Math.min(a.size, b.size);
}

describe('SKD CPNS 2026 Sesi 5 (110 Soal HOTS Baru · Anti-Duplikasi 4 Lapis)', () => {
  it('contains exact official BKN composition (30 TWK + 35 TIU + 45 TKP = 110) with balanced A-E keys', () => {
    expect(SKD_SESSION_5_QUESTIONS).toHaveLength(110);

    const byCat = { TWK: 0, TIU: 0, TKP: 0 };
    const keyDist: Record<string, number> = { A: 0, B: 0, C: 0, D: 0, E: 0 };

    for (const q of SKD_SESSION_5_QUESTIONS) {
      expect(q.examSet, `${q.id} must have examSet=5`).toBe(5);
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

  it('passes 4-layer zero-duplication check (ID, exact prompt, Jaccard < 0.50, 4-gram < 0.25) vs entire website bank & internally', () => {
    const existing = [
      ...STARTER_QUESTIONS.filter((q) => q.examSet !== 5),
      ...TOEFL_STARTER_QUESTIONS,
    ];
    expect(existing.length).toBeGreaterThanOrEqual(1018);

    const existingIds = new Set(existing.map((q) => q.id));
    const existingNormPrompts = new Set(existing.map((q) => normalizePrompt(q.prompt)));
    const existingMeta = existing.map((q) => ({
      id: q.id,
      tokens: tokenize(q.prompt),
      grams: fourGrams(q.prompt),
    }));

    const s5Meta = SKD_SESSION_5_QUESTIONS.map((q) => ({
      q,
      norm: normalizePrompt(q.prompt),
      tokens: tokenize(q.prompt),
      grams: fourGrams(q.prompt),
    }));

    const internalIds = new Set<string>();
    const internalNorms = new Set<string>();

    for (let i = 0; i < s5Meta.length; i += 1) {
      const { q, norm, tokens, grams } = s5Meta[i]!;
      expect(existingIds.has(q.id), `Duplicate ID vs existing: ${q.id}`).toBe(false);
      expect(internalIds.has(q.id), `Internal duplicate ID: ${q.id}`).toBe(false);
      internalIds.add(q.id);

      expect(existingNormPrompts.has(norm), `Exact duplicate prompt vs existing on ${q.id}`).toBe(false);
      expect(internalNorms.has(norm), `Internal exact duplicate prompt on ${q.id}`).toBe(false);
      internalNorms.add(norm);

      const isShortMathOrFigural = Boolean(q.svgFigure) || q.prompt.length < 100;
      if (!isShortMathOrFigural) {
        for (const ex of existingMeta) {
          const sim = jaccardSimilarity(tokens, ex.tokens);
          expect(sim, `High Jaccard (${sim.toFixed(2)}) between ${q.id} and ${ex.id}`).toBeLessThan(0.5);
          const overlap = shingleOverlap(grams, ex.grams);
          expect(
            overlap,
            `High 4-gram overlap (${overlap.toFixed(2)}) between ${q.id} and ${ex.id}`
          ).toBeLessThan(0.25);
        }

        for (let j = i + 1; j < s5Meta.length; j += 1) {
          const other = s5Meta[j]!;
          if (Boolean(other.q.svgFigure) || other.q.prompt.length < 100) continue;
          const sim = jaccardSimilarity(tokens, other.tokens);
          expect(
            sim,
            `High internal Jaccard (${sim.toFixed(2)}) between ${q.id} and ${other.q.id}`
          ).toBeLessThan(0.5);
          const overlap = shingleOverlap(grams, other.grams);
          expect(
            overlap,
            `High internal 4-gram overlap (${overlap.toFixed(2)}) between ${q.id} and ${other.q.id}`
          ).toBeLessThan(0.25);
        }
      }
    }
  });

  it('provides crisp visual SVG picture options (A-E) for all 9 Sesi 5 Figural questions', () => {
    const s5Figural = SKD_SESSION_5_QUESTIONS.filter((q) => Boolean(q.svgFigure));
    expect(s5Figural).toHaveLength(9);

    for (const q of s5Figural) {
      expect(q.svgFigure).toContain('<svg');
      expect(q.svgFigure).toContain('</svg>');
      expect(q.options).toHaveLength(5);

      const optSvgs = new Set<string>();
      for (const opt of q.options) {
        expect(opt.svgFigure, `Missing option SVG on ${q.id} (${opt.label})`).toBeTruthy();
        expect(opt.svgFigure).toContain('<svg');
        expect(opt.svgFigure).toContain('</svg>');
        optSvgs.add(opt.svgFigure!);
      }
      expect(optSvgs.size, `Duplicate option SVGs on ${q.id}`).toBe(5);
      expect(shuffleQuestionOptions(q)).toEqual(q);
    }
  });

  it('has full v2 structured explanations, fastTrick, and mnemonic on all 110 Sesi 5 questions', () => {
    for (const q of SKD_SESSION_5_QUESTIONS) {
      expect(q.fastTrick?.trim().length ?? 0, `fastTrick missing on ${q.id}`).toBeGreaterThan(15);
      expect(q.mnemonic?.trim().length ?? 0, `mnemonic missing on ${q.id}`).toBeGreaterThan(6);

      const blocks = parseExplanationBlocks(q.explanation ?? '');
      expect(blocks.length, `Structured blocks missing on ${q.id}`).toBeGreaterThanOrEqual(4);
      expect(blocks[0]?.kind, `First block on ${q.id} must be callout`).toBe('callout');

      if (q.type === 'tkp_weighted') {
        const bulletBlock = blocks.find((b) => b.kind === 'bullets');
        expect(bulletBlock, `TKP bullet ranking missing on ${q.id}`).toBeDefined();
        if (bulletBlock && bulletBlock.kind === 'bullets') {
          const weights = bulletBlock.items.map((item) => item.weight);
          expect(weights, `TKP explanation weights 5..1 on ${q.id}`).toEqual([5, 4, 3, 2, 1]);
        }
      }
    }
  });

  it('classifies every Sesi 5 question into its exact official subtest bucket', () => {
    const counts: Record<string, number> = {};
    for (const q of SKD_SESSION_5_QUESTIONS) {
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

  it('migrates legacy v9 saved bank seamlessly to v10 while preserving custom user questions', () => {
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
        ...SKD_SESSION_5_QUESTIONS[0],
        id: 'custom-user-s5-test',
        examSet: undefined,
        sourceFormat: 'MANUAL' as const,
      };
      mockStorage.setItem('lokauji_cpns2026_bank_v9', JSON.stringify([customQ]));

      const migrated = loadSavedBank(STARTER_QUESTIONS);
      expect(migrated.some((q) => q.id === 'custom-user-s5-test')).toBe(true);
      expect(migrated.filter((q) => q.examSet === 5)).toHaveLength(110);
    } finally {
      Object.defineProperty(globalThis, 'localStorage', {
        value: origStorage,
        configurable: true,
      });
    }
  });
});
