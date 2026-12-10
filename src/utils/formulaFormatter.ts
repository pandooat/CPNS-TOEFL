export type FormulaVariant = 'mnemonic' | 'trick' | 'inline';

export type InlineMathToken =
  | { type: 'text'; value: string }
  | { type: 'fraction'; num: InlineMathToken[]; den: InlineMathToken[]; rawNum: string; rawDen: string }
  | { type: 'sub'; base: string; index: string }
  | { type: 'sup'; base: string; exponent: string }
  | { type: 'sqrt'; content: InlineMathToken[] }
  | { type: 'arrow'; symbol: '→' | '⇒' }
  | { type: 'op'; symbol: '×' | '·' | '≥' | '≤' | '≠' | '=' | '¬' };

export type FormulaBlock =
  | { kind: 'paragraph'; tokens: InlineMathToken[] }
  | { kind: 'clauses'; items: InlineMathToken[][] }
  | { kind: 'rule_with_chips'; headline: InlineMathToken[]; chips: InlineMathToken[][] }
  | { kind: 'steps'; intro?: InlineMathToken[]; steps: { label: string; tokens: InlineMathToken[] }[] };

const NON_FRACTION_PREFIX_RE =
  /(?:^|[\s(])(?:uu|pp|perpres|pmk|permen|permenpanrb|kepmen|kepmenpanrb|no\.?|nomor|pasal|ayat|loncat|pareto|prinsip|aturan|hukum|bab|tahun|sk|se|perda|perbup|perwali|surat|putusan|keputusan|instruksi|inpres)\s*$/i;

const MATH_OP_RE = /[+\-*×=]|(?:\s|^)x(?:\s|$)/i;
const FORMULA_VAR_RE = /\b(?:[Vvntxyab]\d|Un|Sn|[JVPQ])\b/;

function findMatchingParen(str: string, openIdx: number): number {
  let depth = 0;
  for (let i = openIdx; i < str.length; i += 1) {
    if (str[i] === '(') depth += 1;
    else if (str[i] === ')') {
      depth -= 1;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function splitTopLevelPipes(text: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (ch === '(' || ch === '[') depth += 1;
    else if (ch === ')' || ch === ']') depth = Math.max(0, depth - 1);
    else if (ch === '|' && depth === 0) {
      parts.push(text.slice(start, i).trim());
      start = i + 1;
    }
  }
  parts.push(text.slice(start).trim());
  return parts.filter(Boolean);
}

function findTopLevelSlash(inner: string): number {
  let depth = 0;
  let found = -1;
  for (let i = 0; i < inner.length; i += 1) {
    const ch = inner[i];
    if (ch === '(') depth += 1;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    else if (ch === '/' && depth === 0) {
      if (found !== -1) return -1; // multiple top-level slashes -> likely a date or list
      found = i;
    }
  }
  return found;
}

function stripOuterParens(s: string): string {
  let cur = s.trim();
  while (cur.startsWith('(') && cur.endsWith(')') && findMatchingParen(cur, 0) === cur.length - 1) {
    cur = cur.slice(1, -1).trim();
  }
  return cur;
}

function isPureNumber(s: string): boolean {
  return /^\d+(?:[.,]\d+)*%?$/.test(s.trim());
}

function isYearNumber(s: string): boolean {
  const t = s.trim();
  if (!/^\d{4}$/.test(t)) return false;
  const n = Number(t);
  return n >= 1900 && n <= 2099;
}

function isValidMathFractionParts(
  rawNum: string,
  rawDen: string,
  hasSpacesAroundSlash: boolean,
  prefixBefore: string,
  suffixAfter: string
): boolean {
  const num = stripOuterParens(rawNum);
  const den = stripOuterParens(rawDen);
  if (!num || !den) return false;
  if (num.length > 48 || den.length > 48) return false;
  if (/[=<>|]/.test(num) || /[=<>|]/.test(den)) return false;

  // Guard: dates like 17/8/1945 or chained slashes
  if (/^\s*\//.test(suffixAfter) || /\/\s*$/.test(prefixBefore)) return false;

  // Guard: law/regulation numbers & year denominators (UU 15/2004, PP 46/2025, 1/2023)
  if (isYearNumber(den)) return false;
  if (NON_FRACTION_PREFIX_RE.test(prefixBefore)) return false;

  // Guard: clock/time alternatives like "(arah kanan / pukul 03.00)" or "08.00 / 09.00 WIB"
  if (/\b(?:pukul|jam|wib|wita|wit)\b/i.test(num) || /\b(?:pukul|jam|wib|wita|wit)\b/i.test(den)) {
    return false;
  }
  if (/^\d{1,2}[.:]\d{2}$/.test(num) || /^\d{1,2}[.:]\d{2}$/.test(den)) {
    return false;
  }

  // Guard: pure numeric fractions
  if (isPureNumber(num) && isPureNumber(den)) {
    if (!hasSpacesAroundSlash) {
      // Guard ratios like 80/20, 50/50, 21/22 (consecutive 2-digit numbers)
      if ((num === '80' && den === '20') || (num === '50' && den === '50')) return false;
      const nInt = Number(num.replace(/[.,%]/g, ''));
      const dInt = Number(den.replace(/[.,%]/g, ''));
      if (nInt >= 10 && dInt === nInt + 1) return false;
    }
    return true;
  }

  // Must have explicit mathematical signal (digits, math operators, parens on either side, or formula variables)
  const numHasParen = rawNum.trim().startsWith('(') && rawNum.trim().endsWith(')');
  const denHasParen = rawDen.trim().startsWith('(') && rawDen.trim().endsWith(')');
  const combined = `${num} ${den}`;
  const hasMathSignal =
    /\d/.test(combined) ||
    MATH_OP_RE.test(num) ||
    MATH_OP_RE.test(den) ||
    FORMULA_VAR_RE.test(num) ||
    FORMULA_VAR_RE.test(den);

  if (!hasMathSignal) return false;
  if (!numHasParen && !denHasParen && !hasSpacesAroundSlash) return false;

  // Guard: avoid turning prose clauses with punctuation or plain lowercase words without operators into fractions
  if (/[.!?:;,]/.test(num.replace(/\d[.,]\d/g, '')) || /[.!?:;,]/.test(den.replace(/\d[.,]\d/g, ''))) {
    return false;
  }
  if (/^[a-z]{2,}\s+[a-z]{2,}/.test(num) && !MATH_OP_RE.test(num) && !/\d/.test(num)) {
    return false;
  }

  return true;
}

interface FractionMatch {
  start: number;
  end: number;
  num: string;
  den: string;
}

/**
 * Find the earliest valid mathematical fraction expression in `text` starting from `fromIdx`.
 */
function findNextFraction(text: string, fromIdx: number): FractionMatch | null {
  for (let i = fromIdx; i < text.length; i += 1) {
    // Case 1: Parenthesized wrapper that contains a single division, e.g., (J / (V1+V2)) or (Selisih Jarak / (V2-V1)) or (5/8)
    if (text[i] === '(') {
      const closeIdx = findMatchingParen(text, i);
      if (closeIdx > i + 2) {
        const inner = text.slice(i + 1, closeIdx);
        const slashOffset = findTopLevelSlash(inner);
        if (slashOffset !== -1) {
          const leftRaw = inner.slice(0, slashOffset);
          const rightRaw = inner.slice(slashOffset + 1);
          const hasSpaces = /\s$/.test(leftRaw) && /^\s/.test(rightRaw);
          const prefix = text.slice(Math.max(0, i - 24), i);
          const suffix = text.slice(closeIdx + 1, closeIdx + 8);
          if (isValidMathFractionParts(leftRaw, rightRaw, hasSpaces, prefix, suffix)) {
            return {
              start: i,
              end: closeIdx + 1,
              num: stripOuterParens(leftRaw),
              den: stripOuterParens(rightRaw),
            };
          }
        }

        // Case 2: (PAREN_NUM) / DEN_EXPR
        const afterParen = text.slice(closeIdx + 1);
        const slashAfter = afterParen.match(/^(\s*\/\s*)/);
        if (slashAfter) {
          const slashToken = slashAfter[1];
          const hasSpaces = slashToken.includes(' ');
          const denStart = closeIdx + 1 + slashToken.length;
          let denEnd = -1;
          let denRaw = '';

          if (text[denStart] === '(') {
            const denClose = findMatchingParen(text, denStart);
            if (denClose !== -1) {
              denEnd = denClose + 1;
              denRaw = text.slice(denStart, denEnd);
            }
          } else {
            // Match numeric/variable token, ALL-CAPS formula phrase (SISA HARI EFEKTIF), or Title-Case label (Total Baru)
            const rest = text.slice(denStart);
            const upperPhrase = rest.match(/^[A-Z][A-Z0-9]+(?:\s+[A-Z][A-Z0-9]+){1,3}/);
            const titlePhrase = rest.match(/^[A-Z][a-zA-Z0-9]+(?:\s+[A-Z][a-zA-Z0-9]+){1,2}(?=$|[\s.,;)|→⇒\-=])/);
            const simpleTok = rest.match(/^(?:\d+(?:[.,]\d+)*%?|[A-Za-z]\w*)/);
            if (upperPhrase) {
              denRaw = upperPhrase[0];
              denEnd = denStart + denRaw.length;
            } else if (titlePhrase) {
              denRaw = titlePhrase[0];
              denEnd = denStart + denRaw.length;
            } else if (simpleTok) {
              denRaw = simpleTok[0];
              denEnd = denStart + denRaw.length;
            }
          }

          if (denEnd > denStart) {
            const numRaw = text.slice(i, closeIdx + 1);
            const prefix = text.slice(Math.max(0, i - 24), i);
            const suffix = text.slice(denEnd, denEnd + 8);
            if (isValidMathFractionParts(numRaw, denRaw, hasSpaces, prefix, suffix)) {
              return {
                start: i,
                end: denEnd,
                num: stripOuterParens(numRaw),
                den: stripOuterParens(denRaw),
              };
            }
          }
        }
      }
    }

    // Case 3: Unwrapped numerator / denominator at slash position
    if (text[i] === '/') {
      const hasLeftSpace = i > 0 && text[i - 1] === ' ';
      const hasRightSpace = i + 1 < text.length && text[i + 1] === ' ';
      const hasSpaces = hasLeftSpace && hasRightSpace;

      // Scan right (denominator)
      let denStart = i + 1;
      while (denStart < text.length && text[denStart] === ' ') denStart += 1;
      let denEnd = -1;
      let denRaw = '';

      if (denStart < text.length && text[denStart] === '(') {
        const denClose = findMatchingParen(text, denStart);
        if (denClose !== -1) {
          denEnd = denClose + 1;
          denRaw = text.slice(denStart, denEnd);
        }
      } else {
        const rest = text.slice(denStart);
        const simpleDen = rest.match(/^(?:\d+(?:[.,]\d+)*%?|[A-Za-z]\d\b)/);
        if (simpleDen) {
          denRaw = simpleDen[0];
          denEnd = denStart + denRaw.length;
        }
      }

      if (denEnd <= denStart) continue;

      // Scan left (numerator)
      let numEnd = i;
      while (numEnd > fromIdx && text[numEnd - 1] === ' ') numEnd -= 1;
      const beforeSlash = text.slice(fromIdx, numEnd);

      // Try simple numeric or variable numerator first (e.g., 240, 1, 250.000, J, V1)
      let numRaw = '';
      let numStart = -1;
      const numMatch = beforeSlash.match(/(?:^|[\s(=+\-:])(\d+(?:[.,]\d+)*%?|[A-Za-z]\d?)$/);
      if (numMatch) {
        numRaw = numMatch[1];
        numStart = numEnd - numRaw.length;
      } else if (denRaw.startsWith('(')) {
        // Allow short 1–3 word title numerator before parenthesized denominator (e.g., Selisih Jarak / (V2-V1))
        const phraseMatch = beforeSlash.match(/(?:^|[\s(=:])([A-Z][a-zA-Z]+(?:\s+[A-Z][a-zA-Z]+){0,2})$/);
        if (phraseMatch) {
          numRaw = phraseMatch[1];
          numStart = numEnd - numRaw.length;
        }
      }

      if (numStart < fromIdx || !numRaw) continue;

      const prefix = text.slice(Math.max(0, numStart - 24), numStart);
      const suffix = text.slice(denEnd, denEnd + 8);
      if (isValidMathFractionParts(numRaw, denRaw, hasSpaces, prefix, suffix)) {
        return {
          start: numStart,
          end: denEnd,
          num: stripOuterParens(numRaw),
          den: stripOuterParens(denRaw),
        };
      }
    }
  }

  return null;
}

const INLINE_SEGMENT_RE =
  /(sqrt\([^()]+\)|√\([^()]+\)|√\d+(?:[.,]\d+)?|=>|->|>=|<=|!=|~(?!\d)(?=[A-Za-z(])|([A-Za-z0-9)])\^(\d+|[a-zA-Z])|\b([Vvntxyab]\d|Un|Sn)\b|(?<=[\d)%A-Z])\s+x\s+(?=[\d(A-Z])|(?<=[a-z]\d)\.(?=[a-z]\d))/g;

function tokenizePlainSegment(segment: string): InlineMathToken[] {
  if (!segment) return [];
  const tokens: InlineMathToken[] = [];
  let lastIndex = 0;

  INLINE_SEGMENT_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = INLINE_SEGMENT_RE.exec(segment)) !== null) {
    if (m.index > lastIndex) {
      tokens.push({ type: 'text', value: segment.slice(lastIndex, m.index) });
    }

    const full = m[0];
    if (full.startsWith('sqrt(') || full.startsWith('√(')) {
      const inner = full.startsWith('sqrt(') ? full.slice(5, -1) : full.slice(2, -1);
      tokens.push({ type: 'sqrt', content: tokenizeInlineMath(inner) });
    } else if (full.startsWith('√')) {
      tokens.push({ type: 'sqrt', content: [{ type: 'text', value: full.slice(1) }] });
    } else if (full === '->') {
      tokens.push({ type: 'arrow', symbol: '→' });
    } else if (full === '=>') {
      tokens.push({ type: 'arrow', symbol: '⇒' });
    } else if (full === '>=') {
      tokens.push({ type: 'op', symbol: '≥' });
    } else if (full === '<=') {
      tokens.push({ type: 'op', symbol: '≤' });
    } else if (full === '!=') {
      tokens.push({ type: 'op', symbol: '≠' });
    } else if (full === '~') {
      tokens.push({ type: 'op', symbol: '¬' });
    } else if (m[2] && m[3]) {
      tokens.push({ type: 'sup', base: m[2], exponent: m[3] });
    } else if (m[4]) {
      const sym = m[4];
      tokens.push({ type: 'sub', base: sym.slice(0, 1), index: sym.slice(1) });
    } else if (/^\s+x\s+$/i.test(full)) {
      tokens.push({ type: 'text', value: ' ' });
      tokens.push({ type: 'op', symbol: '×' });
      tokens.push({ type: 'text', value: ' ' });
    } else if (full === '.') {
      tokens.push({ type: 'op', symbol: '·' });
    } else {
      tokens.push({ type: 'text', value: full });
    }

    lastIndex = m.index + full.length;
  }

  if (lastIndex < segment.length) {
    tokens.push({ type: 'text', value: segment.slice(lastIndex) });
  }
  return tokens;
}

/**
 * Tokenize a single string into structured inline mathematical tokens
 * (stacked fractions, subscripts, superscripts, roots, arrows, and clean operators).
 */
export function tokenizeInlineMath(text: string, depth = 0): InlineMathToken[] {
  if (!text) return [];
  if (depth > 3) return tokenizePlainSegment(text);

  const tokens: InlineMathToken[] = [];
  let cursor = 0;

  while (cursor < text.length) {
    const frac = findNextFraction(text, cursor);
    if (!frac) {
      tokens.push(...tokenizePlainSegment(text.slice(cursor)));
      break;
    }

    if (frac.start > cursor) {
      tokens.push(...tokenizePlainSegment(text.slice(cursor, frac.start)));
    }

    tokens.push({
      type: 'fraction',
      num: tokenizeInlineMath(frac.num, depth + 1),
      den: tokenizeInlineMath(frac.den, depth + 1),
      rawNum: frac.num,
      rawDen: frac.den,
    });

    cursor = frac.end;
  }

  return tokens;
}

/**
 * Parse a mnemonic, fastTrick, or inline formula into well-formatted structural blocks.
 */
export function parseStructuredFormulaBlocks(
  text: string,
  variant: FormulaVariant = 'inline'
): FormulaBlock {
  const cleaned = text.trim();
  if (!cleaned) {
    return { kind: 'paragraph', tokens: [] };
  }

  if (variant === 'mnemonic') {
    // Pattern 1: Headline + parenthesized pipe conversion list, e.g. PER-8 = 12,5% (1/8=12,5 | 3/8=37,5 | ...)
    const parenIdx = cleaned.indexOf('(');
    if (parenIdx > 2 && cleaned.endsWith(')') && findMatchingParen(cleaned, parenIdx) === cleaned.length - 1) {
      const inside = cleaned.slice(parenIdx + 1, -1);
      const innerPipes = splitTopLevelPipes(inside);
      if (innerPipes.length >= 2) {
        const headlineText = cleaned.slice(0, parenIdx).trim();
        return {
          kind: 'rule_with_chips',
          headline: tokenizeInlineMath(headlineText),
          chips: innerPipes.map((chip) => tokenizeInlineMath(chip)),
        };
      }
    }

    // Pattern 2: Top-level pipe-separated clauses, e.g. PAPASAN = TAMBAH (J / (V1+V2)) | SUSUL = KURANG (...)
    const topClauses = splitTopLevelPipes(cleaned);
    if (topClauses.length >= 2) {
      return {
        kind: 'clauses',
        items: topClauses.map((clause) => tokenizeInlineMath(clause)),
      };
    }
  }

  if (variant === 'trick') {
    // 1. Detect explicit multi-step breakdown: "Langkah 1: ... | Langkah 2: ..."
    const stepMatches = [...cleaned.matchAll(/Langkah\s+(\d+)\s*:\s*/gi)];
    if (stepMatches.length >= 2) {
      const firstPos = stepMatches[0].index ?? 0;
      const introStr = cleaned
        .slice(0, firstPos)
        .replace(/[\s|]+$/, '')
        .trim();
      const steps = stepMatches.map((m, idx) => {
        const start = (m.index ?? 0) + m[0].length;
        const end =
          idx + 1 < stepMatches.length ? (stepMatches[idx + 1].index ?? cleaned.length) : cleaned.length;
        const body = cleaned
          .slice(start, end)
          .replace(/^\s*\|\s*/, '')
          .replace(/\s*\|\s*$/, '')
          .trim();
        return {
          label: `Langkah ${m[1]}`,
          tokens: tokenizeInlineMath(body),
        };
      });
      return {
        kind: 'steps',
        intro: introStr ? tokenizeInlineMath(introStr) : undefined,
        steps,
      };
    }

    // 2. Detect inline numbered trick steps: "(1) ... (2) ..." or "(1) ...; (2) ..."
    const inlineNumMatches = [...cleaned.matchAll(/\((\d+)\)\s+/g)];
    if (inlineNumMatches.length >= 2) {
      const nums = inlineNumMatches.map((m) => Number(m[1]));
      const isSequential = nums[0] === 1 && nums.every((n, i) => i === 0 || n === nums[i - 1] + 1);
      if (isSequential) {
        const firstPos = inlineNumMatches[0].index ?? 0;
        const introStr = cleaned
          .slice(0, firstPos)
          .replace(/[:;\s|]+$/, '')
          .trim();
        const steps = inlineNumMatches.map((m, idx) => {
          const start = (m.index ?? 0) + m[0].length;
          const end =
            idx + 1 < inlineNumMatches.length
              ? (inlineNumMatches[idx + 1].index ?? cleaned.length)
              : cleaned.length;
          const body = cleaned
            .slice(start, end)
            .replace(/[\s;|]+$/, '')
            .trim();
          return {
            label: `Langkah ${m[1]}`,
            tokens: tokenizeInlineMath(body),
          };
        });
        return {
          kind: 'steps',
          intro: introStr ? tokenizeInlineMath(introStr) : undefined,
          steps,
        };
      }
    }

    // 3. Top-level pipe-separated quick clauses in fastTrick
    const trickClauses = splitTopLevelPipes(cleaned);
    if (trickClauses.length >= 2) {
      return {
        kind: 'clauses',
        items: trickClauses.map((clause) => tokenizeInlineMath(clause)),
      };
    }
  }

  return {
    kind: 'paragraph',
    tokens: tokenizeInlineMath(cleaned),
  };
}
