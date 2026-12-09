import { describe, expect, it } from 'vitest';
import { PRACTICE_VISUAL_QUESTIONS } from './practiceVisualPack';
import { STARTER_QUESTIONS } from './starterQuestions';
import { TOEFL_STARTER_QUESTIONS } from './toeflQuestions';
import { STARTER_QUESTION_LEVELS } from './questionLevels';
import { classifyQuestionSubtest } from '../utils/practiceTaxonomy';
import { parseExplanationBlocks } from '../components/FormattedExplanation';

const EXPECTED_10_BUCKETS = [
  'twk_bela_negara',
  'twk_integritas',
  'tiu_induktif',
  'tiu_analitis',
  'tiu_deret',
  'tiu_berhitung',
  'tiu_perbandingan',
  'tiu_figural_analogi',
  'tiu_figural_serial',
  'tiu_figural_matriks',
] as const;

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function ngrams(words: string[], n = 4): Set<string> {
  const out = new Set<string>();
  for (let i = 0; i <= words.length - n; i += 1) {
    out.add(words.slice(i, i + n).join(' '));
  }
  return out;
}

describe('Paket Latihan Visual HOTS 2026 (100 Soal + Diagram SVG)', () => {
  it('contains exactly 100 questions evenly distributed (10 each) across the 10 thinnest SKD sub-test buckets', () => {
    expect(PRACTICE_VISUAL_QUESTIONS).toHaveLength(100);

    const counts: Record<string, number> = {};
    for (const q of PRACTICE_VISUAL_QUESTIONS) {
      expect(q.examSet, `${q.id} should not alter official Tryout examSet`).toBeUndefined();
      const bucket = classifyQuestionSubtest(q);
      counts[bucket.id] = (counts[bucket.id] ?? 0) + 1;
    }

    for (const bucketId of EXPECTED_10_BUCKETS) {
      expect(counts[bucketId], `Bucket ${bucketId} count`).toBe(10);
    }
  });

  it('enforces Format v2 explanations, authored explanationVisual specs (zero option-letter refs), zero em-dashes, and curated levels', () => {
    for (const q of PRACTICE_VISUAL_QUESTIONS) {
      expect(q.id.startsWith('pv-2026-'), `ID prefix on ${q.id}`).toBe(true);
      expect(STARTER_QUESTION_LEVELS[q.id], `Missing curated level for ${q.id}`).toBeDefined();
      expect(q.explanationVisual, `Missing explanationVisual on ${q.id}`).toBeDefined();
      expect(q.fastTrick?.trim().length ?? 0, `Missing fastTrick on ${q.id}`).toBeGreaterThan(10);
      expect(q.mnemonic?.trim().length ?? 0, `Missing mnemonic on ${q.id}`).toBeGreaterThan(5);

      const blocks = parseExplanationBlocks(q.explanation ?? '');
      expect(blocks.length, `Format v2 blocks on ${q.id}`).toBeGreaterThanOrEqual(4);
      expect(q.explanation, `Missing Inti Jawaban on ${q.id}`).toContain('Inti Jawaban:');
      expect(q.explanation, `Missing Langkah Analisis on ${q.id}`).toContain('Langkah Analisis:');
      expect(q.explanation, `Missing Analisis Opsi on ${q.id}`).toContain('Analisis Opsi & Jebakan:');

      const visualJson = JSON.stringify(q.explanationVisual);
      expect(visualJson.includes('—'), `Em-dash inside explanationVisual of ${q.id}`).toBe(false);
      expect(
        /\b(?:Opsi|Pilihan)\s+[A-E]\b/i.test(visualJson),
        `Option letter reference inside explanationVisual of ${q.id}`
      ).toBe(false);

      const fullText = `${q.prompt} ${q.options.map((o) => o.text).join(' ')} ${q.mnemonic ?? ''} ${q.fastTrick ?? ''} ${q.explanation ?? ''}`;
      expect(fullText.includes('—'), `Em-dash found in ${q.id}`).toBe(false);
    }
  });

  it('provides inline SVG stimulus and 5 distinct inline SVG option cards (150 total) for all 30 Figural questions', () => {
    const figural = PRACTICE_VISUAL_QUESTIONS.filter((q) => {
      const b = classifyQuestionSubtest(q).id;
      return (
        b === 'tiu_figural_analogi' ||
        b === 'tiu_figural_serial' ||
        b === 'tiu_figural_matriks'
      );
    });
    expect(figural).toHaveLength(30);

    let totalOptionSvgs = 0;
    for (const q of figural) {
      expect(q.svgFigure?.trim().startsWith('<svg'), `Missing stimulus SVG on ${q.id}`).toBe(true);
      expect(q.explanationVisual?.kind, `Figural visual kind on ${q.id}`).toBe('figural_transform');
      const normalizedOptSvgs = new Set<string>();
      for (const opt of q.options) {
        expect(opt.svgFigure?.trim().startsWith('<svg'), `Missing option ${opt.label} SVG on ${q.id}`).toBe(true);
        totalOptionSvgs += 1;
        const stripped = (opt.svgFigure ?? '')
          .replace(/aria-label="[^"]*"/g, '')
          .replace(/pv-fg-[a-z0-9-]+/gi, 'ID');
        normalizedOptSvgs.add(stripped);
      }
      expect(normalizedOptSvgs.size, `5 visually distinct option SVGs on ${q.id}`).toBe(5);
    }
    expect(totalOptionSvgs).toBe(150);
  });

  it('has 0% duplication (IDs, prompts, Jaccard < 0.50, 4-gram < 0.25) against all 1,228 pre-existing questions', () => {
    const pvIds = new Set(PRACTICE_VISUAL_QUESTIONS.map((q) => q.id));
    const existing = [
      ...STARTER_QUESTIONS.filter((q) => !pvIds.has(q.id)),
      ...TOEFL_STARTER_QUESTIONS,
    ];
    expect(existing).toHaveLength(1228);

    const existingToks = existing.map((e) => {
      const toks = tokenize(e.prompt);
      return {
        id: e.id,
        norm: e.prompt.trim().toLowerCase().replace(/\s+/g, ' '),
        words: new Set(toks),
        g4: ngrams(toks, 4),
      };
    });

    const violations: string[] = [];
    for (const q of PRACTICE_VISUAL_QUESTIONS) {
      const norm = q.prompt.trim().toLowerCase().replace(/\s+/g, ' ');
      const toks = tokenize(q.prompt);
      const qW = new Set(toks);
      const q4 = ngrams(toks, 4);

      for (const e of existingToks) {
        if (norm === e.norm) {
          violations.push(`Exact prompt match ${q.id} vs ${e.id}`);
        }

        let inter = 0;
        for (const w of qW) if (e.words.has(w)) inter += 1;
        const jac = inter / Math.max(1, qW.size + e.words.size - inter);
        if (jac >= 0.5) {
          violations.push(`Jaccard too high: ${q.id} vs ${e.id} (${jac.toFixed(3)})`);
        }

        if (q4.size > 0 && e.g4.size > 0) {
          let gInter = 0;
          for (const g of q4) if (e.g4.has(g)) gInter += 1;
          const gSim = gInter / Math.min(q4.size, e.g4.size);
          if (gSim >= 0.25) {
            violations.push(`4-gram too high: ${q.id} vs ${e.id} (${gSim.toFixed(3)})`);
          }
        }
      }
    }
    expect(violations).toEqual([]);
  });
});
