import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { STARTER_QUESTIONS } from '../data/starterQuestions';
import { TIU_2026_EXPANSION_QUESTIONS } from '../data/tiu2026Expansion';
import { shuffleQuestionOptions } from '../utils/scoring';
import { FormattedExplanation, parseExplanationBlocks } from './FormattedExplanation';

describe('FormattedExplanation v2 & Universal Explanation Upgrade', () => {
  it('renders structured v2 blocks with distinct callout tones, step cards, trap alert cards, and option chips', () => {
    const sample =
      'Inti Jawaban: Pilihan B tepat karena memenuhi syarat.\n\nDasar Hukum: Pasal 33 ayat (3) UUD 1945.\n\nLangkah Analisis:\n1. Identifikasi **kewenangan negara** atas sumber daya alam.\n2. Verifikasi ~P -> ~Q.\n\nAnalisis Opsi & Jebakan:\n- Opsi A: Keliru karena terlalu sempit.\n- Opsi C: Bertentangan dengan premis.';

    const blocks = parseExplanationBlocks(sample);
    expect(blocks[0]).toMatchObject({ kind: 'callout', label: 'Inti Jawaban', tone: 'answer' });
    expect(blocks[1]).toMatchObject({ kind: 'callout', label: 'Dasar Hukum', tone: 'law' });

    const html = renderToStaticMarkup(
      <FormattedExplanation
        text={sample}
        question={{
          ...STARTER_QUESTIONS[0],
          correctLabel: 'B',
        }}
      />
    );
    expect(html).toContain('exp-callout-lead is-answer');
    expect(html).toContain('exp-callout-lead is-law');
    expect(html).toContain('exp-steps-card');
    expect(html).toContain('exp-traps-card');
    expect(html).toContain('exp-opt-chip is-key');
    expect(html).toContain('exp-inline-strong');
    expect(html).toContain('¬');
  });

  it('auto-generates TKP Score Ladder (5 -> 1) and Pilihanmu marker for all 135 legacy Sesi 1-3 TKP questions', () => {
    const legacyTkp = STARTER_QUESTIONS.filter(
      (q) => q.type === 'tkp_weighted' && (q.examSet === 1 || q.examSet === 2 || q.examSet === 3)
    );
    expect(legacyTkp).toHaveLength(135);

    const sample = legacyTkp[0]!;
    const secondBest = sample.options.find((o) => o.weight === 4)!;
    const html = renderToStaticMarkup(
      <FormattedExplanation
        text={sample.explanation ?? ''}
        question={sample}
        selectedLabel={secondBest.label}
      />
    );

    expect(html).toContain('exp-tkp-ladder');
    expect(html).toContain('Urutan bobot resmi BKN');
    expect(html).toContain('is-user-picked');
    expect(html).toContain('Pilihanmu');
    expect(html).toContain(`Skor 5 · ${sample.correctLabel}`);
    expect(html).toContain(`Skor 4 · ${secondBest.label}`);
  });

  it('auto-splits legacy inline numbered explanations into scannable numbered steps', () => {
    const legacyInline =
      'Aturan terdiri dari dua tahap: (1) Hitung sisa beban kerja 240 orang-hari; (2) Bagi dengan 15 hari efektif sehingga butuh 16 pekerja.';
    const html = renderToStaticMarkup(<FormattedExplanation text={legacyInline} />);
    expect(html).toContain('exp-steps-card');
    expect(html).toContain('exp-step-num');
    expect(html).toContain('240 orang-hari');
  });

  it('ensures all 30 TIU 2026 questions use full v2 structured explanations', () => {
    expect(TIU_2026_EXPANSION_QUESTIONS).toHaveLength(30);
    for (const q of TIU_2026_EXPANSION_QUESTIONS) {
      const blocks = parseExplanationBlocks(q.explanation ?? '');
      expect(blocks.length, `Structured blocks missing on ${q.id}`).toBeGreaterThanOrEqual(4);
      expect(blocks[0]?.kind, `First block on ${q.id} should be callout`).toBe('callout');
    }
  });

  it('ensures ALL 12 legacy Figural questions in Sesi 1-3 have crisp visual SVG option cards (A-E)', () => {
    const legacyFigIds = [
      'tiu-5',
      'tiu-12',
      'tiu-34',
      'tiu-35',
      's2-tiu-32',
      's2-tiu-33',
      's2-tiu-34',
      's2-tiu-35',
      's3-tiu-32',
      's3-tiu-33',
      's3-tiu-34',
      's3-tiu-35',
    ];
    for (const id of legacyFigIds) {
      const q = STARTER_QUESTIONS.find((item) => item.id === id);
      expect(q, `Missing legacy figural ${id}`).toBeDefined();
      expect(q?.svgFigure).toContain('<svg');
      expect(q?.options).toHaveLength(5);
      for (const opt of q!.options) {
        expect(opt.svgFigure, `Missing SVG option on ${id} (${opt.label})`).toBeTruthy();
        expect(opt.svgFigure).toContain('<svg');
        expect(opt.svgFigure).toContain('</svg>');
      }
      expect(shuffleQuestionOptions(q!)).toEqual(q);
    }
  });

  it('remaps multi-letter option lists (e.g. "Opsi A, B, dan C") accurately when shuffling options', () => {
    const q = STARTER_QUESTIONS.find((item) => item.id === 's4-twk-4')!;
    expect(q.explanation).toContain('Opsi A, B, dan C');

    for (let trial = 0; trial < 8; trial += 1) {
      const shuffled = shuffleQuestionOptions(q);
      const correct = shuffled.correctLabel!;
      expect(shuffled.explanation).toContain(`Pilihan ${correct}`);
      // The three distractors in "Opsi X, Y, dan Z" must NEVER include the remapped correctLabel
      const match = shuffled.explanation?.match(/Opsi ([A-E]), ([A-E]), dan ([A-E])/);
      expect(match, 'Remapped 3-letter list missing').not.toBeNull();
      if (match) {
        const listed = [match[1], match[2], match[3]];
        expect(listed).not.toContain(correct);
        expect(new Set(listed).size).toBe(3);
      }
    }
  });
});
