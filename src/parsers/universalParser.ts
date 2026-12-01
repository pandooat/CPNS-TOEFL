import Papa from 'papaparse';
import type {
  ExamCategory,
  ImportReport,
  QuestionOption,
  UniversalQuestion,
} from '../types/question';
import { inferCognitiveLevel, parseCognitiveLevelTag } from '../data/questionLevels';

const OPTION_LABELS = ['A', 'B', 'C', 'D', 'E'] as const;

let idSeq = 1;
function makeId(prefix = 'imp'): string {
  idSeq += 1;
  return `${prefix}-${Date.now().toString(36)}-${idSeq}`;
}

export function detectCategoryFromText(text: string, hint?: string): ExamCategory {
  const combined = `${hint ?? ''} ${text}`.toLowerCase();
  if (/\b(twk|pancasila|uud\s*1945|bela negara|nasionalisme|bhinneka|kalimat efektif|puebi|eyd)\b/.test(combined)) {
    return 'TWK';
  }
  if (/\b(tiu|silogisme|deret|perbandingan kuantitatif|berbalik nilai|figural|premis)\b/.test(combined)) {
    return 'TIU';
  }
  if (/\b(tkp|pelayanan publik|jejaring kerja|sosial budaya|anti[- ]?radikalisme|profesionalisme)\b/.test(combined)) {
    return 'TKP';
  }
  if (/\b(caats|benford|cross[- ]?table|split[- ]?purchas|anomaly detection|sql|python|continuous audit)\b/.test(combined)) {
    return 'CAATS';
  }
  if (/\b(bpkp|saipi|spip|pp\s*(no\.?|nomor)?\s*60|apip|kka|kertas kerja audit|rbia|sakip|assurance|consulting|fraud triangle)\b/.test(combined)) {
    return 'SKB_BPKP';
  }
  if (/\b(kemenkeu|apbn|span|sakti|pbj|ppk|swakelola|hps|keuangan negara|perbendaharaan|uu\s*(no\.?)?\s*17|uu\s*(no\.?)?\s*1\s*tahun\s*2004|erm|manajemen risiko)\b/.test(combined)) {
    return 'SKB_KEMENKEU';
  }
  return 'UMUM';
}

function normalizeCategory(raw: unknown, fallbackText: string): ExamCategory {
  if (typeof raw === 'string' && raw.trim()) {
    const up = raw.trim().toUpperCase().replace(/[\s-]+/g, '_');
    if (up === 'TWK') return 'TWK';
    if (up === 'TIU') return 'TIU';
    if (up === 'TKP') return 'TKP';
    if (up.includes('BPKP') || up.includes('AUDIT') || up.includes('SPIP')) return 'SKB_BPKP';
    if (up.includes('KEMENKEU') || up.includes('APBN') || up.includes('PBJ') || up.includes('KEUANGAN')) {
      return 'SKB_KEMENKEU';
    }
    if (up.includes('CAAT') || up.includes('DATA') || up.includes('AI')) return 'CAATS';
    if (up.includes('CLOZE') || up.includes('ANKI') || up.includes('FLASHCARD')) return 'CLOZE';
  }
  return detectCategoryFromText(fallbackText);
}

function extractInlineWeight(rawText: string): { text: string; weight?: number } {
  // Matches trailing "(5)", "[5]", "(Skor 5)", "[Bobot: 4]", "Skor: 5"
  const m = rawText.match(/(?:\(|\[|\s-\s*|\s+)(?:(?:skor|bobot|poin|nilai)\s*[:=]?\s*)?([1-5])(?:\)|\])?\s*$/i);
  if (m) {
    const cleaned = rawText.slice(0, m.index).trim();
    if (cleaned.length > 0) {
      return { text: cleaned, weight: Number(m[1]) };
    }
  }
  return { text: rawText.trim() };
}

function normalizeAnswerLabel(raw: unknown, options: QuestionOption[]): string | undefined {
  if (raw === null || raw === undefined) return undefined;
  const s = String(raw).trim();
  if (!s) return undefined;
  const letterMatch = s.match(/^([A-Ea-e])(?:[\.\)\:\s]|$)/);
  if (letterMatch) return letterMatch[1].toUpperCase();
  // Numeric index 1-5
  if (/^[1-5]$/.test(s)) {
    return OPTION_LABELS[Number(s) - 1];
  }
  // Exact text match against options
  const matched = options.find((o) => o.text.toLowerCase() === s.toLowerCase());
  if (matched) return matched.label;
  return undefined;
}

// ---------------------------------------------------------------------------
// 1. JSON Parser
// ---------------------------------------------------------------------------
export function parseJsonQuestions(jsonText: string, sourceName = 'input.json'): ImportReport {
  const warnings: string[] = [];
  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch (err) {
    throw new Error(`JSON tidak valid: ${err instanceof Error ? err.message : 'kesalahan sintaks'}`);
  }

  let items: unknown[] = [];
  if (Array.isArray(parsed)) {
    items = parsed;
  } else if (parsed && typeof parsed === 'object') {
    const obj = parsed as Record<string, unknown>;
    const candidate = obj.questions ?? obj.soal ?? obj.items ?? obj.data ?? obj.cards;
    if (Array.isArray(candidate)) {
      items = candidate;
    } else {
      items = [parsed];
    }
  }

  const questions: UniversalQuestion[] = [];

  items.forEach((rawItem, idx) => {
    if (!rawItem || typeof rawItem !== 'object') {
      warnings.push(`Baris #${idx + 1} bukan objek soal yang valid dan dilewati.`);
      return;
    }
    const item = rawItem as Record<string, unknown>;
    const prompt = String(
      item.prompt ?? item.question ?? item.soal ?? item.pertanyaan ?? item.text ?? item.front ?? ''
    ).trim();

    if (!prompt) {
      warnings.push(`Item #${idx + 1} tidak memiliki teks pertanyaan dan dilewati.`);
      return;
    }

    // Check Cloze card
    if (prompt.includes('{{c') || item.type === 'cloze' || item.tipe === 'cloze' || (item.front && item.back)) {
      const clozeMatches = [...prompt.matchAll(/\{\{c\d+::([^:}]+)(?:::([^}]+))?\}\}/g)];
      const clozeAnswers =
        Array.isArray(item.clozeAnswers) && item.clozeAnswers.length > 0
          ? item.clozeAnswers.map(String)
          : clozeMatches.length > 0
          ? clozeMatches.map((m) => m[1].trim())
          : item.back || item.answer || item.jawaban
          ? [String(item.back ?? item.answer ?? item.jawaban).trim()]
          : [];
      const clozeHint =
        (typeof item.clozeHint === 'string' && item.clozeHint) ||
        (clozeMatches[0]?.[2]?.trim() ?? undefined);

      questions.push({
        id: typeof item.id === 'string' ? item.id : makeId('json'),
        category: normalizeCategory(item.category ?? item.kategori, prompt) === 'UMUM'
          ? 'CLOZE'
          : normalizeCategory(item.category ?? item.kategori, prompt),
        subtopic: String(item.subtopic ?? item.subtopik ?? item.topik ?? 'Active Recall'),
        type: 'cloze',
        prompt,
        options: [],
        clozeAnswers,
        clozeHint,
        fastTrick: item.fastTrick || item.trikCepat || item.trik ? String(item.fastTrick ?? item.trikCepat ?? item.trik) : undefined,
        explanation: item.explanation || item.pembahasan ? String(item.explanation ?? item.pembahasan) : undefined,
        sourceFormat: 'JSON',
        sourceName,
      });
      return;
    }

    // Build options from array, map, or A-E properties
    const options: QuestionOption[] = [];
    const rawOpts = item.options ?? item.opsi ?? item.pilihan ?? item.choices;
    const rawWeights = (item.weights ?? item.scores ?? item.bobot ?? item.skor) as Record<string, unknown> | undefined;

    if (Array.isArray(rawOpts)) {
      rawOpts.forEach((opt, oIdx) => {
        const label = OPTION_LABELS[oIdx] ?? String.fromCharCode(65 + oIdx);
        if (typeof opt === 'string') {
          const { text, weight } = extractInlineWeight(opt);
          options.push({
            label,
            text,
            weight: weight ?? (rawWeights?.[label] !== undefined ? Number(rawWeights[label]) : undefined),
          });
        } else if (opt && typeof opt === 'object') {
          const oObj = opt as Record<string, unknown>;
          const lbl = String(oObj.label ?? oObj.key ?? label).toUpperCase();
          const txt = String(oObj.text ?? oObj.value ?? oObj.isi ?? '').trim();
          const w = oObj.weight ?? oObj.score ?? oObj.skor ?? oObj.bobot ?? rawWeights?.[lbl];
          if (txt) {
            options.push({
              label: lbl,
              text: txt,
              weight: w !== undefined && !Number.isNaN(Number(w)) ? Number(w) : undefined,
            });
          }
        }
      });
    } else if (rawOpts && typeof rawOpts === 'object') {
      Object.entries(rawOpts as Record<string, unknown>).forEach(([k, v]) => {
        const lbl = k.trim().toUpperCase().slice(0, 1);
        const { text, weight } = extractInlineWeight(String(v ?? ''));
        if (text) {
          options.push({
            label: lbl,
            text,
            weight: weight ?? (rawWeights?.[lbl] !== undefined ? Number(rawWeights[lbl]) : undefined),
          });
        }
      });
    } else {
      for (const lbl of OPTION_LABELS) {
        const low = lbl.toLowerCase();
        const val = item[low] ?? item[lbl] ?? item[`opsi_${low}`] ?? item[`pilihan_${low}`] ?? item[`option_${low}`];
        if (val !== undefined && String(val).trim()) {
          const { text, weight } = extractInlineWeight(String(val));
          const explicitW = item[`skor_${low}`] ?? item[`bobot_${low}`] ?? item[`score_${low}`] ?? rawWeights?.[lbl];
          options.push({
            label: lbl,
            text,
            weight: explicitW !== undefined ? Number(explicitW) : weight,
          });
        }
      }
    }

    const hasWeights = options.some((o) => typeof o.weight === 'number' && !Number.isNaN(o.weight));
    const category = normalizeCategory(item.category ?? item.kategori ?? item.subtes, prompt);
    let correctLabel = normalizeAnswerLabel(
      item.correctLabel ?? item.correct ?? item.answer ?? item.kunci ?? item.jawaban,
      options
    );
    if (!correctLabel && hasWeights) {
      const best = [...options].sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0))[0];
      correctLabel = best?.label;
    }

    if (options.length < 2) {
      warnings.push(`Soal #${idx + 1} memiliki kurang dari 2 opsi; dikonversi menjadi kartu recall.`);
      questions.push({
        id: typeof item.id === 'string' ? item.id : makeId('json'),
        category: category === 'UMUM' ? 'CLOZE' : category,
        subtopic: String(item.subtopic ?? item.subtopik ?? 'Umum'),
        type: 'cloze',
        prompt,
        options: [],
        clozeAnswers: item.answer || item.jawaban ? [String(item.answer ?? item.jawaban)] : [],
        fastTrick: item.fastTrick || item.trik_cepat ? String(item.fastTrick ?? item.trik_cepat) : undefined,
        explanation: item.explanation || item.pembahasan ? String(item.explanation ?? item.pembahasan) : undefined,
        sourceFormat: 'JSON',
        sourceName,
      });
      return;
    }

    if (!correctLabel && !hasWeights) {
      warnings.push(`Soal #${idx + 1} belum memiliki kunci jawaban (dapat dilengkapi di pratinjau).`);
    }

    const explicitLevel = parseCognitiveLevelTag(
      String(item.difficultyLevel ?? item.level ?? item.tingkat ?? item.bloomCode ?? item.bloom ?? '')
    );
    const finalCat = hasWeights && category === 'UMUM' ? 'TKP' : category;
    const finalSub = String(item.subtopic ?? item.subtopik ?? item.topik ?? 'Import JSON');
    const finalType = hasWeights || item.type === 'tkp_weighted' ? 'tkp_weighted' : 'mcq';
    const finalPattern = item.patternName || item.pola ? String(item.patternName ?? item.pola) : undefined;
    const finalSvg = typeof item.svgFigure === 'string' ? item.svgFigure : undefined;
    const resolvedLevel =
      explicitLevel ??
      inferCognitiveLevel({
        category: finalCat,
        subtopic: finalSub,
        patternName: finalPattern,
        prompt,
        svgFigure: finalSvg,
        type: finalType,
      });

    questions.push({
      id: typeof item.id === 'string' ? item.id : makeId('json'),
      category: finalCat,
      subtopic: finalSub,
      difficultyLevel: resolvedLevel.difficultyLevel,
      bloomCode: resolvedLevel.bloomCode,
      type: finalType,
      prompt,
      options,
      correctLabel,
      frYear: item.frYear || item.tahun_fr ? String(item.frYear ?? item.tahun_fr) : undefined,
      patternName: finalPattern,
      mnemonic:
        item.mnemonic || item.mnemonik || item.jembatan_keledai
          ? String(item.mnemonic ?? item.mnemonik ?? item.jembatan_keledai)
          : undefined,
      fastTrick:
        item.fastTrick || item.trikCepat || item.trik_cepat || item.trik
          ? String(item.fastTrick ?? item.trikCepat ?? item.trik_cepat ?? item.trik)
          : undefined,
      explanation:
        item.explanation || item.pembahasan || item.penjelasan
          ? String(item.explanation ?? item.pembahasan ?? item.penjelasan)
          : undefined,
      svgFigure: finalSvg,
      sourceFormat: 'JSON',
      sourceName,
    });
  });

  return {
    detectedFormat: 'JSON Terstruktur',
    sourceName,
    questions,
    warnings,
  };
}

// ---------------------------------------------------------------------------
// 2. Tabular (CSV, TSV, Excel Rows) Parser
// ---------------------------------------------------------------------------
function normalizeHeaderKey(header: string): string {
  return header
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}]+/gu, '_')
    .replace(/^_|_$/g, '');
}

export function parseTabularRows(
  rows: Record<string, unknown>[],
  sourceFormat: string,
  sourceName: string
): ImportReport {
  const warnings: string[] = [];
  const questions: UniversalQuestion[] = [];

  rows.forEach((rawRow, idx) => {
    const row: Record<string, string> = {};
    for (const [k, v] of Object.entries(rawRow)) {
      if (v !== null && v !== undefined && String(v).trim() !== '') {
        row[normalizeHeaderKey(k)] = String(v).trim();
      }
    }

    const prompt =
      row.soal ??
      row.pertanyaan ??
      row.question ??
      row.prompt ??
      row.teks_soal ??
      row.front ??
      row.anki_cloze_card ??
      '';

    if (!prompt) return;

    // Cloze row check
    if (prompt.includes('{{c') || (!row.a && !row.opsi_a && !row.pilihan_a && !row.option_a && (row.back || row.jawaban || row.answer))) {
      const clozeMatches = [...prompt.matchAll(/\{\{c\d+::([^:}]+)(?:::([^}]+))?\}\}/g)];
      const clozeAnswers =
        clozeMatches.length > 0
          ? clozeMatches.map((m) => m[1].trim())
          : row.back || row.jawaban || row.answer
          ? [row.back ?? row.jawaban ?? row.answer]
          : [];
      questions.push({
        id: makeId('tab'),
        category: normalizeCategory(row.kategori ?? row.category ?? row.subtes, prompt) === 'UMUM'
          ? 'CLOZE'
          : normalizeCategory(row.kategori ?? row.category ?? row.subtes, prompt),
        subtopic: row.subtopik ?? row.subtopic ?? row.topik ?? 'Active Recall',
        type: 'cloze',
        prompt,
        options: [],
        clozeAnswers,
        clozeHint: row.petunjuk ?? row.hint ?? clozeMatches[0]?.[2]?.trim(),
        fastTrick: row.trik_cepat ?? row.trik ?? row.fast_trick,
        explanation: row.pembahasan ?? row.explanation ?? row.penjelasan,
        sourceFormat,
        sourceName,
      });
      return;
    }

    const options: QuestionOption[] = [];
    for (const lbl of OPTION_LABELS) {
      const low = lbl.toLowerCase();
      const rawOpt =
        row[low] ??
        row[`opsi_${low}`] ??
        row[`pilihan_${low}`] ??
        row[`option_${low}`] ??
        row[`jawaban_${low}`];
      if (rawOpt) {
        const { text, weight: inlineW } = extractInlineWeight(rawOpt);
        const colW = row[`skor_${low}`] ?? row[`bobot_${low}`] ?? row[`poin_${low}`] ?? row[`score_${low}`];
        const parsedW = colW !== undefined && !Number.isNaN(Number(colW)) ? Number(colW) : inlineW;
        options.push({
          label: lbl,
          text,
          weight: parsedW,
        });
      }
    }

    if (options.length < 2) {
      warnings.push(`Baris #${idx + 2} tidak memiliki cukup kolom opsi (A-E) dan dilewati.`);
      return;
    }

    const hasWeights = options.some((o) => typeof o.weight === 'number');
    let correctLabel = normalizeAnswerLabel(row.kunci ?? row.jawaban ?? row.kunci_jawaban ?? row.answer ?? row.correct, options);
    if (!correctLabel && hasWeights) {
      correctLabel = [...options].sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0))[0]?.label;
    }
    if (!correctLabel && !hasWeights) {
      warnings.push(`Baris #${idx + 2} belum memiliki kunci jawaban.`);
    }

    const category = normalizeCategory(row.kategori ?? row.category ?? row.subtes ?? row.bidang, prompt);
    const finalCat = hasWeights && category === 'UMUM' ? 'TKP' : category;
    const finalSub = row.subtopik ?? row.subtopic ?? row.topik ?? row.materi ?? 'Import Tabel';
    const finalType = hasWeights ? 'tkp_weighted' : 'mcq';
    const finalPattern = row.pola ?? row.pola_soal ?? row.pattern_name ?? row.pattern;
    const resolvedLevel =
      parseCognitiveLevelTag(row.level ?? row.tingkat ?? row.difficulty_level ?? row.bloom ?? row.kognitif) ??
      inferCognitiveLevel({
        category: finalCat,
        subtopic: finalSub,
        patternName: finalPattern,
        prompt,
        type: finalType,
      });

    questions.push({
      id: makeId('tab'),
      category: finalCat,
      subtopic: finalSub,
      difficultyLevel: resolvedLevel.difficultyLevel,
      bloomCode: resolvedLevel.bloomCode,
      type: finalType,
      prompt,
      options,
      correctLabel,
      frYear: row.tahun_fr ?? row.fr_year ?? row.fr,
      patternName: finalPattern,
      mnemonic: row.mnemonik ?? row.mnemonic ?? row.jembatan_keledai,
      fastTrick: row.trik_cepat ?? row.trik ?? row.fast_trick ?? row.tips,
      explanation: row.pembahasan ?? row.explanation ?? row.penjelasan,
      sourceFormat,
      sourceName,
    });
  });

  return {
    detectedFormat: sourceFormat,
    sourceName,
    questions,
    warnings,
  };
}

export function parseCsvOrTsv(text: string, sourceName = 'input.csv'): ImportReport {
  const isTsv = sourceName.toLowerCase().endsWith('.tsv') || (text.includes('\t') && !text.includes(','));
  const result = Papa.parse<Record<string, unknown>>(text, {
    header: true,
    skipEmptyLines: 'greedy',
    delimitersToGuess: [',', ';', '\t', '|'],
  });

  const report = parseTabularRows(result.data, isTsv ? 'TSV' : 'CSV', sourceName);
  if (result.errors.length > 0) {
    report.warnings.push(`Catatan CSV parser: ${result.errors[0].message} (baris ${result.errors[0].row ?? '?'})`);
  }
  return report;
}

// ---------------------------------------------------------------------------
// 3. GIFT & Aiken & Anki Cloze & Smart Free-Text / Markdown Parser
// ---------------------------------------------------------------------------
function parseGiftText(text: string, sourceName: string): ImportReport {
  const warnings: string[] = [];
  const questions: UniversalQuestion[] = [];
  const blocks = text.split(/\n\s*\n+/).map((b) => b.trim()).filter(Boolean);

  for (const block of blocks) {
    if (block.startsWith('//')) continue;
    const match = block.match(/^(?:::([^:]+)::\s*)?([\s\S]+?)\{([\s\S]+?)\}/);
    if (!match) continue;
    const title = match[1]?.trim() ?? 'GIFT Import';
    const prompt = match[2].trim();
    const body = match[3].trim();
    const lines = body
      .split(/\n|(?=[=~])/)
      .map((l) => l.trim())
      .filter((l) => l.startsWith('=') || l.startsWith('~'));

    const options: QuestionOption[] = [];
    let correctLabel: string | undefined;
    let explanation: string | undefined;

    lines.forEach((line, i) => {
      const lbl = OPTION_LABELS[i] ?? String.fromCharCode(65 + i);
      const isCorrect = line.startsWith('=');
      const [optRaw, feedback] = line.slice(1).split('#');
      options.push({ label: lbl, text: optRaw.trim() });
      if (isCorrect) {
        correctLabel = lbl;
        if (feedback?.trim()) explanation = feedback.trim();
      }
    });

    if (options.length >= 2) {
      questions.push({
        id: makeId('gift'),
        category: detectCategoryFromText(`${title} ${prompt}`),
        subtopic: title,
        type: 'mcq',
        prompt,
        options,
        correctLabel,
        explanation,
        sourceFormat: 'GIFT',
        sourceName,
      });
    }
  }

  return { detectedFormat: 'Moodle GIFT', sourceName, questions, warnings };
}

function parseAnkiClozeLines(text: string, sourceName: string): ImportReport {
  const questions: UniversalQuestion[] = [];
  const warnings: string[] = [];
  const lines = text.split(/\r?\n/);

  for (const rawLine of lines) {
    let line = rawLine.trim();
    if (!line || /^\|?\s*:?-{3,}:?\s*\|?$/.test(line)) continue;
    // Strip markdown table outer pipes
    if (line.startsWith('|') && line.endsWith('|')) {
      line = line.slice(1, -1).split('|')[0].trim();
    }
    if (!/\{\{c\d+::.+?\}\}/.test(line)) continue;

    const matches = [...line.matchAll(/\{\{c\d+::([^:}]+)(?:::([^}]+))?\}\}/g)];
    const answers = matches.map((m) => m[1].trim());
    const hints = matches.map((m) => m[2]?.trim()).filter(Boolean) as string[];
    const category = detectCategoryFromText(line);

    questions.push({
      id: makeId('anki'),
      category: category === 'UMUM' ? 'CLOZE' : category,
      subtopic: 'Anki Cloze Import',
      type: 'cloze',
      prompt: line,
      options: [],
      clozeAnswers: answers,
      clozeHint: hints.length > 0 ? hints.join(' / ') : undefined,
      sourceFormat: 'ANKI',
      sourceName,
    });
  }

  return { detectedFormat: 'Anki Cloze', sourceName, questions, warnings };
}

function parseQAPairs(text: string, sourceName: string): ImportReport {
  const questions: UniversalQuestion[] = [];
  const warnings: string[] = [];
  const regex = /(?:^|\n)\s*(?:Q|Tanya|Pertanyaan)\s*[\.:]\s*([\s\S]+?)\n\s*(?:A|Jawab|Jawaban)\s*[\.:]\s*([\s\S]+?)(?=\n\s*(?:Q|Tanya|Pertanyaan)\s*[\.:]|$)/gi;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    const qText = match[1].trim();
    const aText = match[2].trim();
    if (!qText || !aText) continue;
    questions.push({
      id: makeId('qa'),
      category: detectCategoryFromText(qText) === 'UMUM' ? 'CLOZE' : detectCategoryFromText(qText),
      subtopic: 'Q/A Active Recall',
      type: 'cloze',
      prompt: qText,
      options: [],
      clozeAnswers: [aText],
      sourceFormat: 'Q/A',
      sourceName,
    });
  }
  return { detectedFormat: 'Q/A Markdown/Teks', sourceName, questions, warnings };
}

function extractTrailingAnswerKeySection(rawText: string): {
  bodyText: string;
  keyMap: Map<number, { answer: string; explanation?: string }>;
} {
  const keyMap = new Map<number, { answer: string; explanation?: string }>();
  const sectionMatch = rawText.match(
    /\n\s*(?:#+\s*)?(?:KUNCI\s+JAWABAN(?:\s+(?:DAN|&)\s+PEMBAHASAN)?|ANSWER\s+KEY)\s*:?\s*\n([\s\S]+)$/i
  );

  if (!sectionMatch || sectionMatch.index === undefined) {
    return { bodyText: rawText, keyMap };
  }

  const keyBlock = sectionMatch[1];
  // Extract inline pairs like "1. C", "2) B - pembahasan", "3: A"
  const pairRegex = /(?:^|[\n,;])\s*(\d{1,3})\s*[\.\):]\s*([A-Ea-e])\b(?:\s*[-–—:.]\s*([^\n]+))?/g;
  let m: RegExpExecArray | null;
  while ((m = pairRegex.exec(keyBlock)) !== null) {
    keyMap.set(Number(m[1]), {
      answer: m[2].toUpperCase(),
      explanation: m[3]?.trim(),
    });
  }

  if (keyMap.size === 0) {
    return { bodyText: rawText, keyMap };
  }

  return {
    bodyText: rawText.slice(0, sectionMatch.index).trim(),
    keyMap,
  };
}

export function parseFreeTextQuestions(
  rawInput: string,
  sourceFormat = 'Teks / Markdown',
  sourceName = 'paste.txt'
): ImportReport {
  const normalized = rawInput.replace(/\r\n/g, '\n').replace(/\r/g, '\n').trim();
  const warnings: string[] = [];

  if (!normalized) {
    return { detectedFormat: sourceFormat, sourceName, questions: [], warnings: ['Teks kosong.'] };
  }

  // Auto-detect JSON pasted as text
  if ((normalized.startsWith('[') && normalized.endsWith(']')) || (normalized.startsWith('{') && normalized.endsWith('}'))) {
    try {
      return parseJsonQuestions(normalized, sourceName);
    } catch {
      // Not valid JSON; continue with text parsers
    }
  }

  // Auto-detect GIFT format
  if (/\{[\s\S]*?[=~][\s\S]*?\}/.test(normalized) && !/\{\{c\d+::/.test(normalized)) {
    const gift = parseGiftText(normalized, sourceName);
    if (gift.questions.length > 0) return gift;
  }

  // Auto-detect CSV/TSV pasted as text (header row with soal/question + a/opsi_a)
  const firstLine = normalized.split('\n')[0].toLowerCase();
  if (
    (firstLine.includes(',') || firstLine.includes(';') || firstLine.includes('\t')) &&
    /(soal|pertanyaan|question|prompt)/.test(firstLine) &&
    /(opsi_a|pilihan_a|option_a|\ba\b|jawaban|answer)/.test(firstLine)
  ) {
    const csvRep = parseCsvOrTsv(normalized, sourceName);
    if (csvRep.questions.length > 0) return csvRep;
  }

  // Separate trailing "Kunci Jawaban" section if present
  const { bodyText, keyMap } = extractTrailingAnswerKeySection(normalized);

  // Check if pure Anki Cloze document (no A./B. options)
  const hasMultipleChoiceMarkers = /(?:^|\n)\s*(?:\(?[A-Ea-e][\.\)]|\*\*[A-Ea-e]\.\*\*)\s+\S+/.test(bodyText);
  if (!hasMultipleChoiceMarkers && /\{\{c\d+::.+?\}\}/.test(bodyText)) {
    return parseAnkiClozeLines(bodyText, sourceName);
  }

  // Check if pure Q/A pairs
  if (!hasMultipleChoiceMarkers && /(?:^|\n)\s*(?:Q|Tanya|Pertanyaan)\s*[\.:]/i.test(bodyText)) {
    const qa = parseQAPairs(bodyText, sourceName);
    if (qa.questions.length > 0) return qa;
  }

  // Line-by-line state machine supporting:
  // - Numbered questions: "1. ...", "1) ...", "Soal 1:", "No. 1 ..."
  // - Unnumbered Aiken blocks: Question line followed by A. / B. / ANSWER: X
  // - Inline options on one line ("A. foo   B. bar") or separate lines
  // - Inline Jawaban/Kunci/Answer, Pembahasan, Trik Cepat, Kategori tags
  const lines = bodyText
    // Split inline options like "A. satu   B. dua" or "A. satu · B. dua" onto new lines
    .replace(/\s+(?:[·•|]\s*)?([B-E])\.\s+/g, '\n$1. ')
    .split('\n');

  interface DraftQ {
    num?: number;
    categoryHint?: string;
    levelRaw?: string;
    promptLines: string[];
    options: QuestionOption[];
    correctLabel?: string;
    frYear?: string;
    patternName?: string;
    mnemonic?: string;
    fastTrick?: string;
    explanationLines: string[];
    mode: 'prompt' | 'option' | 'explanation' | 'trick' | 'mnemonic';
  }

  const drafts: DraftQ[] = [];
  let current: DraftQ | null = null;
  let activeCategoryHeading: string | undefined;

  const createDraft = (num: number | undefined, firstLine: string, catHint?: string): DraftQ => {
    if (current && (current.promptLines.length > 0 || current.options.length > 0)) {
      drafts.push(current);
    }
    return {
      num,
      categoryHint: catHint ?? activeCategoryHeading,
      promptLines: firstLine.trim() ? [firstLine.trim()] : [],
      options: [],
      explanationLines: [],
      mode: 'prompt',
    };
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      // Blank line after ANSWER/explanation in Aiken style ends current block cleanly
      if (current && current.options.length >= 2 && (current.correctLabel || current.mode === 'explanation')) {
        drafts.push(current);
        current = null;
      }
      continue;
    }

    // Track section headers like "### TWK" or "== SKB BPKP =="
    const headingMatch = line.match(/^(?:#{1,4}\s*|\*\*|={2,}\s*)(.*?(?:TWK|TIU|TKP|SKB|BPKP|KEMENKEU|CAATS).*?)(?:\*\*|\s*={2,})?$/i);
    if (headingMatch && line.length < 90 && !/^(?:soal|no\.?|\d+[\.\)])/i.test(line)) {
      activeCategoryHeading = headingMatch[1].trim();
      continue;
    }

    // Detect explicit question start: "1. ...", "1) ...", "Soal 1 - ...", "No. 1 ..."
    const qStart = line.match(
      /^(?:\*\*)?(?:(?:Soal|Nomor|No\.?)\s*(\d{1,3})\s*[:.\-–—)]?|(\d{1,3})\s*[\.\)])(?:\*\*)?\s*(?:\[([^\]]+)\]\s*)?(.*)$/i
    );
    if (qStart && (!current || current.options.length > 0 || current.promptLines.length > 0)) {
      const qNum = Number(qStart[1] ?? qStart[2]);
      const bracketTag = qStart[3];
      const rest = (qStart[4] ?? '').replace(/^\*\*\s*/, '').trim();
      // Guard against numbered items inside an explanation unless options already collected
      if (!current || current.options.length >= 2 || current.mode === 'prompt') {
        current = createDraft(qNum, rest, bracketTag);
        continue;
      }
    }

    // Detect answer key line
    const ansMatch = line.match(
      /^(?:>?\s*\*{0,2})(?:Kunci(?:\s+Jawaban)?|Jawaban(?:\s+Benar)?|Answer|Kunci\s+Skor\s+5)\*{0,2}\s*[:=]\s*\*{0,2}\s*([A-Ea-e])(?:\b|[\.\)\s])/i
    );
    if (ansMatch && current) {
      current.correctLabel = ansMatch[1].toUpperCase();
      // Check if inline explanation follows on same line
      const remainder = line.slice(ansMatch[0].length).replace(/^[\s\-–—:.)*]+/, '').trim();
      if (remainder) {
        current.explanationLines.push(remainder);
        current.mode = 'explanation';
      }
      continue;
    }

    // Detect Mnemonik / Jembatan Keledai line
    const mnemMatch = line.match(/^(?:>?\s*\*{0,2})(?:Mnemonik|Mnemonic|Jembatan\s+Keledai)\*{0,2}\s*[:=]\s*(.*)$/i);
    if (mnemMatch && current) {
      current.mnemonic = mnemMatch[1].replace(/^\*\*\s*/, '').trim();
      current.mode = 'mnemonic';
      continue;
    }

    // Detect Pola Soal / FR Tahun line
    const polaMatch = line.match(/^(?:>?\s*\*{0,2})(?:Pola(?:\s+Soal)?|Pattern)\*{0,2}\s*[:=]\s*(.*)$/i);
    if (polaMatch && current) {
      current.patternName = polaMatch[1].replace(/^\*\*\s*/, '').trim();
      continue;
    }

    const frMatch = line.match(/^(?:>?\s*\*{0,2})(?:FR(?:\s+Tahun)?|Tahun\s+FR)\*{0,2}\s*[:=]\s*(.*)$/i);
    if (frMatch && current) {
      current.frYear = frMatch[1].replace(/^\*\*\s*/, '').trim();
      continue;
    }

    const levelMatch = line.match(/^(?:>?\s*\*{0,2})(?:Level(?:\s+Kognitif)?|Tingkat(?:\s+Kesulitan)?|Bloom)\*{0,2}\s*[:=]\s*(.*)$/i);
    if (levelMatch && current) {
      current.levelRaw = levelMatch[1].replace(/^\*\*\s*/, '').trim();
      continue;
    }

    // Detect Trik Cepat line
    const trickMatch = line.match(/^(?:>?\s*\*{0,2})(?:Trik(?:\s+Cepat)?|Tips(?:\s+Cepat)?|Rumus\s+Kilat|Hint|Petunjuk)\*{0,2}\s*[:=]\s*(.*)$/i);
    if (trickMatch && current) {
      current.fastTrick = trickMatch[1].replace(/^\*\*\s*/, '').trim();
      current.mode = 'trick';
      continue;
    }

    // Detect Pembahasan / Explanation line
    const expMatch = line.match(/^(?:>?\s*\*{0,2})(?:Pembahasan|Penjelasan|Explanation|Alasan)\*{0,2}\s*[:=]\s*(.*)$/i);
    if (expMatch && current) {
      const rest = expMatch[1].replace(/^\*\*\s*/, '').trim();
      if (rest) current.explanationLines.push(rest);
      current.mode = 'explanation';
      continue;
    }

    // Detect Option line: "A. ...", "A) ...", "(A) ...", "- **A.** ..."
    const optMatch = line.match(/^(?:[-*•]\s*)?(?:\*{0,2})\(?([A-Ea-e])\)?[\.\):]\*{0,2}\s+(.+)$/);
    if (optMatch) {
      if (!current) {
        current = createDraft(undefined, '');
      }
      const lbl = optMatch[1].toUpperCase();
      const rawOptBody = optMatch[2].replace(/^\*\*\s*/, '').replace(/\s*\*\*$/, '').trim();
      const { text: cleanText, weight } = extractInlineWeight(rawOptBody);
      current.options.push({ label: lbl, text: cleanText, weight });
      current.mode = 'option';
      continue;
    }

    // Continuation line or unnumbered Aiken question start
    if (!current) {
      current = createDraft(undefined, line);
    } else if (current.mode === 'prompt') {
      current.promptLines.push(line);
    } else if (current.mode === 'option' && current.options.length > 0) {
      const lastOpt = current.options[current.options.length - 1];
      lastOpt.text = `${lastOpt.text} ${line}`.trim();
    } else if (current.mode === 'trick') {
      current.fastTrick = `${current.fastTrick ?? ''} ${line}`.trim();
    } else if (current.mode === 'mnemonic') {
      current.mnemonic = `${current.mnemonic ?? ''} ${line}`.trim();
    } else {
      current.explanationLines.push(line);
    }
  }

  if (current && (current.promptLines.length > 0 || current.options.length > 0)) {
    drafts.push(current);
  }

  const questions: UniversalQuestion[] = [];
  let isAiken = false;

  drafts.forEach((d, idx) => {
    const prompt = d.promptLines.join(' ').replace(/\s+/g, ' ').trim();
    if (!prompt) return;

    // Also pull from trailing keyMap if present
    const keyNum = d.num ?? idx + 1;
    const fromKeyMap = keyMap.get(keyNum);
    if (!d.correctLabel && fromKeyMap) {
      d.correctLabel = fromKeyMap.answer;
      if (fromKeyMap.explanation && d.explanationLines.length === 0) {
        d.explanationLines.push(fromKeyMap.explanation);
      }
    }

    if (d.options.length >= 2) {
      if (!d.num && /^ANSWER:/im.test(rawInput)) isAiken = true;
      const hasWeights = d.options.some((o) => typeof o.weight === 'number');
      let correctLabel = d.correctLabel;
      if (!correctLabel && hasWeights) {
        correctLabel = [...d.options].sort((a, b) => (b.weight ?? 0) - (a.weight ?? 0))[0]?.label;
      }
      if (!correctLabel && !hasWeights) {
        warnings.push(`Soal #${keyNum} belum memiliki kunci jawaban terdeteksi.`);
      }
      const category = detectCategoryFromText(`${d.categoryHint ?? ''} ${prompt}`);
      const finalCat = hasWeights && category === 'UMUM' ? 'TKP' : category;
      const finalSub = d.categoryHint ? d.categoryHint.slice(0, 48) : 'Import Dokumen';
      const finalType = hasWeights ? 'tkp_weighted' : 'mcq';
      const resolvedLevel =
        parseCognitiveLevelTag(d.levelRaw) ??
        inferCognitiveLevel({
          category: finalCat,
          subtopic: finalSub,
          patternName: d.patternName,
          prompt,
          type: finalType,
        });
      questions.push({
        id: makeId('txt'),
        category: finalCat,
        subtopic: finalSub,
        difficultyLevel: resolvedLevel.difficultyLevel,
        bloomCode: resolvedLevel.bloomCode,
        type: finalType,
        prompt,
        options: d.options,
        correctLabel,
        frYear: d.frYear,
        patternName: d.patternName,
        mnemonic: d.mnemonic,
        fastTrick: d.fastTrick,
        explanation: d.explanationLines.length > 0 ? d.explanationLines.join(' ') : undefined,
        sourceFormat: isAiken ? 'AIKEN' : sourceFormat,
        sourceName,
      });
    } else if (/\{\{c\d+::.+?\}\}/.test(prompt)) {
      const clozeSub = parseAnkiClozeLines(prompt, sourceName);
      questions.push(...clozeSub.questions);
    }
  });

  if (questions.length === 0) {
    // Final fallback: check if any Anki Cloze lines existed mixed in text
    const fallbackAnki = parseAnkiClozeLines(normalized, sourceName);
    if (fallbackAnki.questions.length > 0) return fallbackAnki;
    warnings.push(
      'Tidak ditemukan pola soal pilihan ganda (1. ... A. ... B. ...), Anki Cloze ({{c1::...}}), CSV, atau JSON.'
    );
  }

  return {
    detectedFormat: isAiken ? 'Aiken' : sourceFormat,
    sourceName,
    questions,
    warnings,
    rawTextPreview: normalized.slice(0, 1200),
  };
}

// ---------------------------------------------------------------------------
// 4. Binary File Extractors (PDF, DOCX, XLSX) — Dynamically Loaded for Speed
// ---------------------------------------------------------------------------
async function extractPdfText(file: File): Promise<string> {
  const pdfjsLib = await import('pdfjs-dist');
  const workerModule = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
  pdfjsLib.GlobalWorkerOptions.workerSrc = workerModule.default;

  const data = new Uint8Array(await file.arrayBuffer());
  const loadingTask = pdfjsLib.getDocument({ data });
  const pdf = await loadingTask.promise;

  const pageTexts: string[] = [];
  for (let p = 1; p <= pdf.numPages; p += 1) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    type PositionedItem = { str: string; x: number; y: number };
    const items: PositionedItem[] = [];
    for (const raw of content.items) {
      if ('str' in raw && raw.str.trim().length > 0) {
        const tx = raw.transform;
        items.push({ str: raw.str, x: tx[4], y: tx[5] });
      }
    }
    // Sort top-to-bottom (descending Y), then left-to-right (ascending X)
    items.sort((a, b) => (Math.abs(b.y - a.y) > 4 ? b.y - a.y : a.x - b.x));

    const lines: string[] = [];
    let currentLine: string[] = [];
    let lastY: number | null = null;

    for (const item of items) {
      if (lastY !== null && Math.abs(item.y - lastY) > 5) {
        lines.push(currentLine.join(' ').replace(/\s+/g, ' ').trim());
        currentLine = [];
      }
      currentLine.push(item.str);
      lastY = item.y;
    }
    if (currentLine.length > 0) {
      lines.push(currentLine.join(' ').replace(/\s+/g, ' ').trim());
    }
    pageTexts.push(lines.join('\n'));
  }

  await pdf.destroy();
  return pageTexts.join('\n\n');
}

async function extractDocxText(file: File): Promise<string> {
  const mammoth = await import('mammoth');
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
}

async function parseXlsxFile(file: File): Promise<ImportReport> {
  const mod = await import('read-excel-file');
  const readXlsxFile = mod.default;
  const rows = (await readXlsxFile(file)) as unknown[][];
  if (!Array.isArray(rows) || rows.length < 2) {
    return {
      detectedFormat: 'Excel (.xlsx)',
      sourceName: file.name,
      questions: [],
      warnings: ['Sheet Excel kosong atau hanya berisi 1 baris header.'],
    };
  }

  const headers = rows[0].map((cell, i) => (cell !== null && cell !== undefined ? String(cell) : `col_${i}`));
  const objects: Record<string, unknown>[] = [];
  for (let r = 1; r < rows.length; r += 1) {
    const rowArr = rows[r];
    if (!rowArr || rowArr.every((c) => c === null || c === undefined || String(c).trim() === '')) continue;
    const obj: Record<string, unknown> = {};
    headers.forEach((h, i) => {
      obj[h] = rowArr[i];
    });
    objects.push(obj);
  }
  return parseTabularRows(objects, 'Excel (.xlsx)', file.name);
}

// ---------------------------------------------------------------------------
// 5. Master Universal Entry Point (Any File)
// ---------------------------------------------------------------------------
export async function parseUniversalFile(file: File): Promise<ImportReport> {
  const name = file.name;
  const ext = name.split('.').pop()?.toLowerCase() ?? '';

  if (ext === 'json') {
    return parseJsonQuestions(await file.text(), name);
  }
  if (ext === 'csv' || ext === 'tsv') {
    return parseCsvOrTsv(await file.text(), name);
  }
  if (ext === 'xlsx') {
    return parseXlsxFile(file);
  }
  if (ext === 'pdf') {
    const extracted = await extractPdfText(file);
    return parseFreeTextQuestions(extracted, 'PDF', name);
  }
  if (ext === 'docx') {
    const extracted = await extractDocxText(file);
    return parseFreeTextQuestions(extracted, 'Word (.docx)', name);
  }
  if (ext === 'gift') {
    return parseGiftText(await file.text(), name);
  }
  // Fallback for .txt, .md, .anki, .aiken, or unknown text files
  const text = await file.text();
  return parseFreeTextQuestions(text, ext ? ext.toUpperCase() : 'Teks', name);
}

// ---------------------------------------------------------------------------
// 6. Exporters & Sample Templates
// ---------------------------------------------------------------------------
export function exportQuestionsToJson(questions: UniversalQuestion[]): string {
  return JSON.stringify(questions, null, 2);
}

export function exportQuestionsToCsv(questions: UniversalQuestion[]): string {
  const rows = questions.map((q) => {
    const optMap: Record<string, string> = {};
    const scoreMap: Record<string, string> = {};
    for (const lbl of OPTION_LABELS) {
      const found = q.options.find((o) => o.label === lbl);
      optMap[`opsi_${lbl.toLowerCase()}`] = found?.text ?? '';
      scoreMap[`skor_${lbl.toLowerCase()}`] = found?.weight !== undefined ? String(found.weight) : '';
    }
      return {
        sesi: q.examSet ? `Sesi ${q.examSet}` : '',
        kategori: q.category,
        subtopik: q.subtopic,
        level: q.difficultyLevel ?? '',
        bloom: q.bloomCode ?? '',
        tipe: q.type,
        soal: q.prompt,
        ...optMap,
        kunci: q.type === 'cloze' ? (q.clozeAnswers ?? []).join(' | ') : q.correctLabel ?? '',
        ...scoreMap,
        tahun_fr: q.frYear ?? '',
        pola_soal: q.patternName ?? '',
        mnemonik: q.mnemonic ?? '',
        trik_cepat: q.fastTrick ?? '',
        pembahasan: q.explanation ?? '',
      };
  });
  return Papa.unparse(rows);
}

export function exportQuestionsToAnkiTsv(questions: UniversalQuestion[]): string {
  return questions
    .map((q) => {
      if (q.type === 'cloze') {
        const back = [q.mnemonic ? `Mnemonik: ${q.mnemonic}` : '', q.explanation ?? q.fastTrick ?? '']
          .filter(Boolean)
          .join(' | ');
        return `${q.prompt}\t${back}\tCPNS::${q.category}`;
      }
      const correctOpt = q.options.find((o) => o.label === q.correctLabel);
      const front = `[${q.category}] ${q.prompt}`;
      const back = `${q.correctLabel ?? ''}. ${correctOpt?.text ?? ''} ${
        q.mnemonic ? '| Mnemonik: ' + q.mnemonic : ''
      } ${q.fastTrick ? '| Trik: ' + q.fastTrick : ''}`;
      return `${front.replace(/\t|\n/g, ' ')}\t${back.replace(/\t|\n/g, ' ')}\tCPNS::${q.category}`;
    })
    .join('\n');
}

export const SAMPLE_TEMPLATES = {
  txt: `### SKB BPKP & Kemenkeu
1. [SKB_BPKP] Dalam pelaksanaan audit intern berbasis risiko (RBIA), tahap pertama untuk memetakan seluruh unit dan program yang berpotensi diaudit disebut...
A. Audit Program
B. Audit Universe
C. Kertas Kerja Audit
D. Opini Audit
E. Reviu Laporan Keuangan
Kunci: B
Pola: Tahapan RBIA
Mnemonik: U-R-P-A = Universe -> Risk -> PKPT -> Audit Program
Trik Cepat: Universe = semesta seluruh objek potensial sebelum diperingkat risikonya.
Pembahasan: RBIA dimulai dari menyusun Audit Universe, lalu penilaian risiko untuk menyusun PKPT.

2. [TKP] Rekan kerja satu tim menolak memakai aplikasi pelaporan keuangan baru karena merasa lebih nyaman dengan cara manual. Sikap Anda...
A. Mengajak diskusi santai, menunjukkan efisiensi aplikasi baru, dan mendampingi praktik pertamanya (5)
B. Meminta atasan menegur rekan tersebut secara tertulis (3)
C. Membiarkan saja karena itu tanggung jawab masing-masing (1)
D. Membantu menginputkan seluruh datanya setiap hari (2)
E. Menyarankan rekan tersebut membaca buku manual aplikasi (4)
Mnemonik: ADAPTIF + AJARI TIM
Trik Cepat: TKP TIK + Jejaring Kerja skor 5 selalu memberdayakan rekan secara suportif.`,

  csv: `kategori,subtopik,soal,opsi_a,opsi_b,opsi_c,opsi_d,opsi_e,kunci,skor_a,skor_b,skor_c,skor_d,skor_e,trik_cepat,pembahasan
TIU,Perbandingan Cepat,"Jika X = 37,5% dari 64 dan Y = 5/8 dari 40, maka hubungan X dan Y adalah...",X > Y,X < Y,X = Y,X = 2Y,Tidak dapat ditentukan,B,,,,,,37.5% = 3/8 -> X = 24; Y = 25 -> X < Y,Ubah persen menjadi pecahan istimewa 3/8 untuk menghindari desimal.
TKP,Pelayanan Publik,"Warga datang membawa berkas tidak lengkap menjelang jam tutup loket. Sikap Anda...",Tetap ramah memeriksa berkas dan menjelaskan kekurangan beserta opsi kanal daring,Meminta kembali besok,Meloloskan tanpa syarat,Menyuruh baca papan pengumuman,Menolak langsung,A,5,4,2,3,1,Skor 5 = Ramah + Solutif + Taat SOP,Pelayanan publik unggul mengutamakan solusi tanpa melanggar prosedur.`,

  anki: `| Anki Cloze Card |
| :--- |
| Standar ukuran mutu minimal audit intern pemerintah di Indonesia adalah {{c1::SAIPI}}. |
| Aplikasi perbendaharaan di tingkat Satker K/L disebut {{c1::SAKTI}}, sedangkan di sisi KPPN/BUN disebut {{c2::SPAN}}. |
| Elemen Fraud Triangle yang paling langsung ditutup oleh penguatan SPIP adalah {{c1::Opportunity::celah pengendalian}}. |`,

  json: JSON.stringify(
    [
      {
        category: 'SKB_KEMENKEU',
        subtopic: 'PBJ Pemerintah',
        prompt: 'Swakelola PBJ yang dilaksanakan oleh Kelompok Masyarakat (Pokmas) termasuk Swakelola tipe:',
        options: [
          { label: 'A', text: 'Tipe I' },
          { label: 'B', text: 'Tipe II' },
          { label: 'C', text: 'Tipe III' },
          { label: 'D', text: 'Tipe IV' },
          { label: 'E', text: 'Tipe V' },
        ],
        correctLabel: 'D',
        fastTrick: 'I = Sendiri, II = K/L lain, III = Ormas, IV = Pokmas.',
        explanation: 'Perpres PBJ membagi swakelola menjadi 4 tipe, dengan Tipe IV dilaksanakan oleh Kelompok Masyarakat.',
      },
    ],
    null,
    2
  ),
};
