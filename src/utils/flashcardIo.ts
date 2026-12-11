import type { FlashcardItem, FlashcardStoreState } from '../types/flashcard';

export interface ClozeSegment {
  type: 'text' | 'cloze';
  content: string;
  hint?: string;
  index?: number;
}

const CLOZE_REGEX = /\{\{c(\d+)::([^}:]+?)(?:::([^}]+?))?\}\}/g;

export function hasClozeSyntax(text: string): boolean {
  CLOZE_REGEX.lastIndex = 0;
  return CLOZE_REGEX.test(text);
}

/**
 * Parses Anki-style cloze syntax: {{c1::jawaban}} or {{c1::jawaban::petunjuk}}.
 */
export function parseClozeSegments(text: string): ClozeSegment[] {
  const out: ClozeSegment[] = [];
  CLOZE_REGEX.lastIndex = 0;
  let lastIdx = 0;
  let match: RegExpExecArray | null;

  while ((match = CLOZE_REGEX.exec(text)) !== null) {
    if (match.index > lastIdx) {
      out.push({ type: 'text', content: text.slice(lastIdx, match.index) });
    }
    out.push({
      type: 'cloze',
      index: Number(match[1]) || 1,
      content: match[2].trim(),
      hint: match[3]?.trim(),
    });
    lastIdx = match.index + match[0].length;
  }

  if (lastIdx < text.length) {
    out.push({ type: 'text', content: text.slice(lastIdx) });
  }

  return out;
}

export function extractClozeAnswers(text: string): string[] {
  return parseClozeSegments(text)
    .filter((s) => s.type === 'cloze')
    .map((s) => s.content);
}

function normalizeAnswer(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function evaluateClozeTypedAnswer(
  userInput: string,
  expectedAnswers: string[]
): { matched: boolean; expectedDisplay: string } {
  const expectedDisplay = expectedAnswers.join(' · ');
  const normUser = normalizeAnswer(userInput);
  if (!normUser || expectedAnswers.length === 0) {
    return { matched: false, expectedDisplay };
  }
  const combinedExpected = normalizeAnswer(expectedAnswers.join(' '));
  const matched =
    normUser === combinedExpected ||
    expectedAnswers.some((ans) => normalizeAnswer(ans) === normUser);
  return { matched, expectedDisplay };
}

function sanitizeTsvField(text: string): string {
  return text.replace(/\t/g, ' ').replace(/\r?\n/g, '<br>');
}

/**
 * Exports flashcards to official Anki-compatible tab-separated .txt format.
 */
export function exportCardsToAnkiTxt(cards: FlashcardItem[]): string {
  const lines = [
    '#separator:tab',
    '#html:true',
    '#tags column:4',
  ];
  for (const c of cards) {
    const backFull = [c.back, c.mnemonic ? `Rumus/Mnemonik: ${c.mnemonic}` : '', c.note ?? '']
      .filter(Boolean)
      .join('\n');
    const tags = c.tags.map((t) => t.replace(/\s+/g, '_')).join(' ');
    lines.push(
      [sanitizeTsvField(c.front), sanitizeTsvField(backFull), sanitizeTsvField(c.format), tags].join(
        '\t'
      )
    );
  }
  return lines.join('\n');
}

function escapeCsvCell(text: string): string {
  const clean = text.replace(/\r?\n/g, ' ');
  if (/[",]/.test(clean)) {
    return `"${clean.replace(/"/g, '""')}"`;
  }
  return clean;
}

export function exportCardsToCsv(cards: FlashcardItem[]): string {
  const header = 'front,back,mnemonic,tags,format';
  const rows = cards.map((c) =>
    [
      escapeCsvCell(c.front),
      escapeCsvCell(c.back),
      escapeCsvCell(c.mnemonic ?? ''),
      escapeCsvCell(c.tags.join('; ')),
      escapeCsvCell(c.format),
    ].join(',')
  );
  return [header, ...rows].join('\n');
}

export interface FlashcardImportResult {
  cards: FlashcardItem[];
  restoredStore?: FlashcardStoreState;
  warnings: string[];
}

function splitCsvLine(line: string): string[] {
  const cells: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      cells.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  cells.push(cur.trim());
  return cells;
}

/**
 * Parses imported text from:
 * 1) LokaUji JSON backup (full store or array of FlashcardItem)
 * 2) Anki tab-separated (.txt)
 * 3) CSV (front,back,mnemonic,tags)
 */
export function parseImportedFlashcards(
  rawText: string,
  defaultDeckId: string,
  nowMs = Date.now()
): FlashcardImportResult {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return { cards: [], warnings: ['File atau teks kosong.'] };
  }

  // 1. JSON backup or JSON array
  if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
    try {
      const parsed = JSON.parse(trimmed) as unknown;
      if (
        parsed &&
        typeof parsed === 'object' &&
        !Array.isArray(parsed) &&
        'version' in parsed &&
        'cardStates' in parsed
      ) {
        const store = parsed as FlashcardStoreState;
        return {
          cards: Array.isArray(store.customCards) ? store.customCards : [],
          restoredStore: store,
          warnings: [],
        };
      }
      if (Array.isArray(parsed)) {
        const cards: FlashcardItem[] = [];
        parsed.forEach((item, idx) => {
          if (!item || typeof item !== 'object') return;
          const rec = item as Record<string, unknown>;
          const front = String(rec.front ?? '').trim();
          const back = String(rec.back ?? '').trim();
          if (!front || !back) return;
          cards.push({
            id: `fc-imp-${nowMs}-${idx}`,
            deckId: String(rec.deckId ?? defaultDeckId),
            track: 'CUSTOM',
            format: hasClozeSyntax(front) ? 'cloze' : 'basic',
            front,
            back,
            mnemonic: rec.mnemonic ? String(rec.mnemonic).trim() : undefined,
            note: rec.note ? String(rec.note).trim() : undefined,
            tags: Array.isArray(rec.tags)
              ? rec.tags.map((t) => String(t).trim()).filter(Boolean)
              : ['Import'],
            isCustom: true,
            updatedAt: nowMs,
          });
        });
        return {
          cards,
          warnings: cards.length === 0 ? ['JSON tidak mengandung objek { front, back } yang valid.'] : [],
        };
      }
    } catch {
      return { cards: [], warnings: ['Format JSON tidak valid.'] };
    }
  }

  // 2. Anki TSV (.txt) or CSV
  const lines = trimmed
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'));

  const isTsv = lines.some((l) => l.includes('\t'));
  const cards: FlashcardItem[] = [];
  const warnings: string[] = [];

  lines.forEach((line, idx) => {
    const cols = isTsv ? line.split('\t').map((c) => c.trim()) : splitCsvLine(line);
    if (idx === 0 && /^front$/i.test(cols[0] ?? '') && /^back$/i.test(cols[1] ?? '')) {
      return; // skip CSV header
    }
    const front = (cols[0] ?? '').replace(/<br\s*\/?>/gi, '\n').trim();
    const back = (cols[1] ?? '').replace(/<br\s*\/?>/gi, '\n').trim();
    if (!front || !back) {
      warnings.push(`Baris ${idx + 1} dilewati karena depan/belakang kosong.`);
      return;
    }
    const col3 = (cols[2] ?? '').trim();
    const col4 = (cols[3] ?? '').trim();
    const isFormatToken = col3 === 'basic' || col3 === 'cloze';
    const mnemonic = !isFormatToken && col3 ? col3 : undefined;
    const rawTags = col4 || (isFormatToken ? '' : '');
    const tags = rawTags
      ? rawTags
          .split(/[;\s]+/)
          .map((t) => t.replace(/_/g, ' ').trim())
          .filter(Boolean)
      : ['Import Anki'];

    cards.push({
      id: `fc-imp-${nowMs}-${idx}`,
      deckId: defaultDeckId,
      track: 'CUSTOM',
      format: hasClozeSyntax(front) ? 'cloze' : 'basic',
      front,
      back,
      mnemonic,
      tags,
      isCustom: true,
      updatedAt: nowMs,
    });
  });

  return { cards, warnings };
}
