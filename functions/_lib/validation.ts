export interface ValidatedSessionRecord {
  id: string;
  title: string;
  mode: 'cat' | 'active';
  officialType: 'skd_real' | 'skb_real' | 'toefl_real' | null;
  examSet: 1 | 2 | 3 | null;
  completedAt: string;
  durationSec: number;
  totalScore: number;
  maxScore: number;
  toeflScaled: number | null;
  payload: Record<string, unknown>;
}

const VALID_MODES = new Set(['cat', 'active']);
const VALID_OFFICIAL_TYPES = new Set(['skd_real', 'skb_real', 'toefl_real']);
const VALID_EXAM_SETS = new Set([1, 2, 3]);
const MAX_SESSION_JSON_BYTES = 200_000;
const MAX_BATCH_SESSIONS = 30;
const MAX_PROGRESS_IDS = 200;

function isSafeString(val: unknown, minLen: number, maxLen: number): val is string {
  return typeof val === 'string' && val.trim().length >= minLen && val.length <= maxLen;
}

function isNonNegativeInt(val: unknown, maxVal = 1_000_000): val is number {
  return typeof val === 'number' && Number.isInteger(val) && val >= 0 && val <= maxVal;
}

export function validateExamSessionPayload(input: unknown): ValidatedSessionRecord | null {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  const raw = input as Record<string, unknown>;

  if (!isSafeString(raw.id, 3, 80)) return null;
  if (!/^[a-zA-Z0-9_-]+$/.test(raw.id)) return null;
  if (!isSafeString(raw.title, 2, 220)) return null;
  if (typeof raw.mode !== 'string' || !VALID_MODES.has(raw.mode)) return null;
  if (!isNonNegativeInt(raw.durationSec, 86_400)) return null;
  if (!isNonNegativeInt(raw.totalScore, 50_000)) return null;
  if (!isNonNegativeInt(raw.maxScore, 50_000)) return null;
  if (!Array.isArray(raw.breakdown)) return null;
  if (!raw.errorCounts || typeof raw.errorCounts !== 'object') return null;

  let completedAt = new Date().toISOString();
  if (typeof raw.completedAt === 'string') {
    const parsed = Date.parse(raw.completedAt);
    if (Number.isNaN(parsed)) return null;
    completedAt = new Date(parsed).toISOString();
  }

  let officialType: 'skd_real' | 'skb_real' | 'toefl_real' | null = null;
  if (raw.officialType !== undefined && raw.officialType !== null) {
    if (typeof raw.officialType !== 'string' || !VALID_OFFICIAL_TYPES.has(raw.officialType)) {
      return null;
    }
    officialType = raw.officialType as 'skd_real' | 'skb_real' | 'toefl_real';
  }

  let examSet: 1 | 2 | 3 | null = null;
  if (raw.examSet !== undefined && raw.examSet !== null) {
    if (typeof raw.examSet !== 'number' || !VALID_EXAM_SETS.has(raw.examSet)) {
      return null;
    }
    examSet = raw.examSet as 1 | 2 | 3;
  }

  let toeflScaled: number | null = null;
  if (raw.toeflScore && typeof raw.toeflScore === 'object' && !Array.isArray(raw.toeflScore)) {
    const ts = (raw.toeflScore as Record<string, unknown>).totalScaled;
    if (typeof ts === 'number' && Number.isInteger(ts) && ts >= 310 && ts <= 677) {
      toeflScaled = ts;
    }
  }

  const serialized = JSON.stringify(raw);
  if (serialized.length > MAX_SESSION_JSON_BYTES) return null;

  return {
    id: raw.id,
    title: raw.title.trim(),
    mode: raw.mode as 'cat' | 'active',
    officialType,
    examSet,
    completedAt,
    durationSec: raw.durationSec,
    totalScore: raw.totalScore,
    maxScore: raw.maxScore,
    toeflScaled,
    payload: { ...raw, title: raw.title.trim(), completedAt },
  };
}

export function validateSessionBatch(list: unknown): ValidatedSessionRecord[] | null {
  if (!Array.isArray(list)) return null;
  if (list.length > MAX_BATCH_SESSIONS) return null;
  const validated: ValidatedSessionRecord[] = [];
  for (const item of list) {
    const rec = validateExamSessionPayload(item);
    if (!rec) return null;
    validated.push(rec);
  }
  return validated;
}

export function sanitizeIdList(input: unknown): string[] | null {
  if (!Array.isArray(input)) return null;
  if (input.length > MAX_PROGRESS_IDS) return null;
  const out: string[] = [];
  const seen = new Set<string>();
  for (const item of input) {
    if (typeof item !== 'string') continue;
    const trimmed = item.trim();
    if (!trimmed || trimmed.length > 80 || !/^[a-zA-Z0-9_.-]+$/.test(trimmed)) continue;
    if (!seen.has(trimmed)) {
      seen.add(trimmed);
      out.push(trimmed);
    }
  }
  return out;
}
