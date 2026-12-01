import { describe, expect, it } from 'vitest';
import {
  exportQuestionsToAnkiTsv,
  exportQuestionsToCsv,
  parseCsvOrTsv,
  parseFreeTextQuestions,
  parseJsonQuestions,
  SAMPLE_TEMPLATES,
} from './universalParser';

describe('universalParser', () => {
  it('parses numbered Indonesian MCQ + TKP inline weights + fast trick', () => {
    const report = parseFreeTextQuestions(SAMPLE_TEMPLATES.txt, 'TXT', 'tryout.txt');
    expect(report.questions).toHaveLength(2);

    const q1 = report.questions[0];
    expect(q1.category).toBe('SKB_BPKP');
    expect(q1.correctLabel).toBe('B');
    expect(q1.options).toHaveLength(5);
    expect(q1.patternName).toBe('Tahapan RBIA');
    expect(q1.mnemonic).toContain('U-R-P-A');
    expect(q1.fastTrick).toContain('Universe');

    const q2 = report.questions[1];
    expect(q2.type).toBe('tkp_weighted');
    expect(q2.category).toBe('TKP');
    expect(q2.options.find((o) => o.label === 'A')?.weight).toBe(5);
    expect(q2.options.find((o) => o.label === 'E')?.weight).toBe(4);
    expect(q2.correctLabel).toBe('A');
  });

  it('parses CSV with mixed MCQ and TKP weighted columns', () => {
    const report = parseCsvOrTsv(SAMPLE_TEMPLATES.csv, 'bank.csv');
    expect(report.questions).toHaveLength(2);
    expect(report.questions[0].category).toBe('TIU');
    expect(report.questions[0].correctLabel).toBe('B');
    expect(report.questions[1].type).toBe('tkp_weighted');
    expect(report.questions[1].options[0].weight).toBe(5);
  });

  it('parses Markdown Anki Cloze tables with progressive cloze & hints', () => {
    const report = parseFreeTextQuestions(SAMPLE_TEMPLATES.anki, 'Markdown', 'anki.md');
    expect(report.questions).toHaveLength(3);
    expect(report.questions[0].type).toBe('cloze');
    expect(report.questions[0].clozeAnswers).toEqual(['SAIPI']);
    expect(report.questions[1].clozeAnswers).toEqual(['SAKTI', 'SPAN']);
    expect(report.questions[2].clozeHint).toBe('celah pengendalian');
  });

  it('parses JSON structure and rejects malformed JSON cleanly', () => {
    const report = parseJsonQuestions(SAMPLE_TEMPLATES.json, 'pbj.json');
    expect(report.questions).toHaveLength(1);
    expect(report.questions[0].correctLabel).toBe('D');
    expect(() => parseJsonQuestions('{ bad json', 'broken.json')).toThrow(/JSON tidak valid/);
  });

  it('parses Aiken and Moodle GIFT formats', () => {
    const aiken = `Apa kepanjangan dari SPIP?\nA. Sistem Pengendalian Intern Pemerintah\nB. Sistem Pengawasan Internal Publik\nANSWER: A`;
    const aikenRes = parseFreeTextQuestions(aiken, 'TXT', 'aiken.txt');
    expect(aikenRes.questions).toHaveLength(1);
    expect(aikenRes.detectedFormat).toBe('Aiken');
    expect(aikenRes.questions[0].correctLabel).toBe('A');

    const gift = `::Keuangan Negara:: Siapa pemegang kekuasaan pengelolaan keuangan negara? {\n=Presiden#Sesuai Pasal 6 UU 17/2003\n~Ketua BPK\n~Gubernur BI\n}`;
    const giftRes = parseFreeTextQuestions(gift, 'TXT', 'soal.gift');
    expect(giftRes.questions).toHaveLength(1);
    expect(giftRes.detectedFormat).toBe('Moodle GIFT');
    expect(giftRes.questions[0].correctLabel).toBe('A');
    expect(giftRes.questions[0].explanation).toContain('UU 17/2003');
  });

  it('matches trailing Kunci Jawaban block back to numbered questions', () => {
    const raw = `
1. Sistem aplikasi perbendaharaan di tingkat KPPN/BUN disebut...
A. SAKTI
B. SPAN
C. SAKIP

2. Rekomendasi KKA harus diarahkan untuk menghilangkan unsur...
A. Kondisi
B. Kriteria
C. Sebab

KUNCI JAWABAN:
1. B - SPAN di sisi BUN
2. C - Akar masalah
`;
    const report = parseFreeTextQuestions(raw, 'PDF', 'pdf_extract.pdf');
    expect(report.questions).toHaveLength(2);
    expect(report.questions[0].correctLabel).toBe('B');
    expect(report.questions[0].explanation).toContain('SPAN');
    expect(report.questions[1].correctLabel).toBe('C');
  });

  it('exports back to CSV and Anki TSV cleanly', () => {
    const parsed = parseFreeTextQuestions(SAMPLE_TEMPLATES.txt, 'TXT', 'sample.txt');
    const csv = exportQuestionsToCsv(parsed.questions);
    const tsv = exportQuestionsToAnkiTsv(parsed.questions);
    expect(csv).toContain('SKB_BPKP');
    expect(tsv).toContain('CPNS::SKB_BPKP');
  });
});
