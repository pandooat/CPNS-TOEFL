export interface ValidatedSessionRecord {
  id: string;
  title: string;
  mode: 'cat' | 'active';
  officialType: 'skd_real' | 'skb_real' | 'toefl_real' | null;
  examSet: 1 | 2 | 3 | 4 | 5 | null;
  completedAt: string;
  durationSec: number;
  totalScore: number;
  maxScore: number;
  toeflScaled: number | null;
  payload: Record<string, unknown>;
}

const VALID_MODES = new Set(['cat', 'active']);
const VALID_OFFICIAL_TYPES = new Set(['skd_real', 'skb_real', 'toefl_real']);
const VALID_EXAM_SETS = new Set([1, 2, 3, 4, 5]);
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

  let examSet: 1 | 2 | 3 | 4 | 5 | null = null;
  if (raw.examSet !== undefined && raw.examSet !== null) {
    if (typeof raw.examSet !== 'number' || !VALID_EXAM_SETS.has(raw.examSet)) {
      return null;
    }
    examSet = raw.examSet as 1 | 2 | 3 | 4 | 5;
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

export interface ValidatedUserProfile {
  name: string;
  whatsapp: string;
  domicileProvince: string;
  domicileCity: string;
  birthDate: string; // YYYY-MM-DD
}

/**
 * Sanitizes internal redirect paths to prevent Open Redirect attacks.
 */
export function sanitizeReturnTo(input: unknown): string {
  if (typeof input !== 'string') return '/';
  const trimmed = input.trim();
  if (!trimmed || trimmed.length > 200) return '/';
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) {
    return '/';
  }
  if (/[\r\n\0]/.test(trimmed)) return '/';
  return trimmed;
}

/**
 * Normalizes Indonesian WhatsApp numbers (08..., +628..., 628...) to canonical `628...`.
 */
export function normalizeIndonesianWhatsApp(input: string): string | null {
  const cleaned = input.replace(/[\s().-]+/g, '').trim();
  if (!cleaned) return null;

  let digits = cleaned;
  if (digits.startsWith('+')) {
    digits = digits.slice(1);
  }
  if (!/^\d+$/.test(digits)) return null;

  if (digits.startsWith('08')) {
    digits = `62${digits.slice(1)}`;
  } else if (digits.startsWith('8')) {
    digits = `62${digits}`;
  }

  if (!digits.startsWith('628')) return null;
  if (digits.length < 10 || digits.length > 15) return null;
  return digits;
}

export function isValidBirthDate(dateStr: string, now = new Date()): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [yStr, mStr, dStr] = dateStr.split('-');
  const year = Number(yStr);
  const month = Number(mStr);
  const day = Number(dStr);

  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return false;
  }

  const todayYear = now.getUTCFullYear();
  const todayMonth = now.getUTCMonth() + 1;
  const todayDay = now.getUTCDate();
  let age = todayYear - year;
  if (todayMonth < month || (todayMonth === month && todayDay < day)) {
    age -= 1;
  }
  return age >= 15 && age <= 65;
}

export function validateUserProfilePayload(
  input: unknown,
  now = new Date()
): { data: ValidatedUserProfile } | { error: string } {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { error: 'Payload profil tidak valid.' };
  }
  const raw = input as Record<string, unknown>;

  if (!isSafeString(raw.name, 2, 120)) {
    return { error: 'Nama lengkap wajib diisi (minimal 2 karakter).' };
  }
  const cleanName = raw.name.replace(/\s+/g, ' ').trim();

  if (typeof raw.whatsapp !== 'string') {
    return { error: 'Nomor WhatsApp wajib diisi.' };
  }
  const normalizedWa = normalizeIndonesianWhatsApp(raw.whatsapp);
  if (!normalizedWa) {
    return { error: 'Format nomor WhatsApp tidak valid. Gunakan awalan 08 atau 628 (10–15 digit).' };
  }

  if (!isSafeString(raw.domicileProvince, 2, 80)) {
    return { error: 'Provinsi domisili wajib dipilih.' };
  }
  const cleanProvince = raw.domicileProvince.replace(/\s+/g, ' ').trim();

  if (!isSafeString(raw.domicileCity, 2, 80)) {
    return { error: 'Kota/Kabupaten domisili wajib diisi (minimal 2 karakter).' };
  }
  const cleanCity = raw.domicileCity.replace(/\s+/g, ' ').trim();

  if (typeof raw.birthDate !== 'string' || !isValidBirthDate(raw.birthDate.trim(), now)) {
    return { error: 'Tanggal lahir tidak valid (format YYYY-MM-DD, usia 15–65 tahun).' };
  }

  return {
    data: {
      name: cleanName,
      whatsapp: normalizedWa,
      domicileProvince: cleanProvince,
      domicileCity: cleanCity,
      birthDate: raw.birthDate.trim(),
    },
  };
}
