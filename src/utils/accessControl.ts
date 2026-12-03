import type { CloudUser } from '../services/cloudAuth';
import type { ExamLaunchConfig, ExamSessionResult } from '../types/question';

export type AccessDenyReason =
  | 'LOGIN_REQUIRED'
  | 'PROFILE_INCOMPLETE'
  | 'SUPERADMIN_ONLY';

export type AccessDecision =
  | { allowed: true }
  | {
      allowed: false;
      reason: AccessDenyReason;
      title: string;
      description: string;
      returnTo: string;
    };

export type GatedFeatureKey =
  | 'session_2'
  | 'session_3'
  | 'tiu_2026_pack'
  | 'participant_dashboard'
  | 'materials'
  | 'mnemonics'
  | 'bank_manager'
  | 'import_questions';

const GUEST_FREE_TRYOUT_USED_KEY = 'lokauji_guest_free_tryout_used_v2';

export function readPersistedGuestTryoutUsed(): boolean {
  try {
    return localStorage.getItem(GUEST_FREE_TRYOUT_USED_KEY) === '1';
  } catch {
    return false;
  }
}

export function recordGuestFreeTryoutUsed(): void {
  try {
    localStorage.setItem(GUEST_FREE_TRYOUT_USED_KEY, '1');
  } catch {
    // ignore storage errors
  }
}

export function hasGuestUsedFreeTryout(
  sessions: ExamSessionResult[],
  persistedUsed?: boolean
): boolean {
  if (persistedUsed) return true;
  return sessions.length >= 1;
}

export function isTiu2026Config(config: ExamLaunchConfig): boolean {
  return (
    /tiu\s*(cpns\s*)?2026/i.test(config.title) ||
    (config.questionIds.length > 0 && config.questionIds.every((id) => id.startsWith('tiu2026-')))
  );
}

/**
 * Peserta CPNS VIP: user yang sudah Login Google + melengkapi biodata profil
 * (Nama, WhatsApp, Domisili, Tanggal Lahir), atau Superadmin.
 * Mendapat akses penuh ke SEMUA latihan CPNS (Sesi 1-3, SKB, TIU 2026),
 * TOEFL ITP (Sesi 1-3), Materi, Rumus, dan Dashboard Peserta CPNS VIP.
 */
export function isVipMember(user: CloudUser | null): boolean {
  return Boolean(user && (user.profileCompleted || user.isSuperadmin));
}

// Backward-compatible alias
export const isMemberVerified = isVipMember;

export function evaluateFeatureAccess(
  feature: GatedFeatureKey,
  user: CloudUser | null
): AccessDecision {
  // Hidden Superadmin-only tools
  if (feature === 'bank_manager' || feature === 'import_questions') {
    if (user?.isSuperadmin) return { allowed: true };
    return {
      allowed: false,
      reason: 'SUPERADMIN_ONLY',
      title: 'Akses Terbatas',
      description: 'Halaman ini khusus pengelola sistem.',
      returnTo: '/',
    };
  }

  // Peserta CPNS VIP gets full unlimited access to everything
  if (isVipMember(user)) {
    return { allowed: true };
  }

  const featureMeta: Record<
    Exclude<GatedFeatureKey, 'bank_manager' | 'import_questions'>,
    { title: string; desc: string; returnTo: string }
  > = {
    session_2: {
      title: 'Masuk Google untuk Akses Sesi 2 & Semua Latihan VIP',
      desc: 'Login via Google lalu lengkapi biodata singkat untuk masuk ke Dashboard Peserta CPNS VIP dan membuka semua sesi CPNS & TOEFL.',
      returnTo: '/dashboard',
    },
    session_3: {
      title: 'Masuk Google untuk Akses Sesi 3 & Semua Latihan VIP',
      desc: 'Login via Google lalu lengkapi biodata singkat untuk masuk ke Dashboard Peserta CPNS VIP dan membuka Sesi 1–3 CPNS & TOEFL.',
      returnTo: '/dashboard',
    },
    tiu_2026_pack: {
      title: 'Masuk Google untuk Akses Paket Khusus TIU 2026',
      desc: 'Login via Google lalu lengkapi biodata untuk masuk Dashboard Peserta CPNS VIP dan berlatih 30 soal baru Induktif & Matriks 3×3.',
      returnTo: '/dashboard',
    },
    participant_dashboard: {
      title: 'Masuk ke Dashboard Peserta CPNS VIP',
      desc: 'Login via Google lalu isi biodata profilmu untuk mengakses Dashboard Peserta CPNS VIP beserta semua paket latihan CPNS, TOEFL, Materi & Rumus.',
      returnTo: '/dashboard',
    },
    materials: {
      title: 'Akses Materi Lengkap Khusus Peserta CPNS VIP',
      desc: 'Untuk tamu, akses gratis mencakup 1× Tryout, Formasi, Jadwal & Blog. Login Google lalu lengkapi biodata untuk membuka 48 topik Materi CPNS & TOEFL.',
      returnTo: '/materi',
    },
    mnemonics: {
      title: 'Akses Rumus & Jembatan Keledai Khusus Peserta CPNS VIP',
      desc: 'Login Google lalu lengkapi biodata untuk masuk Dashboard Peserta CPNS VIP dan membuka seluruh Rumus & Jembatan Keledai CPNS & TOEFL.',
      returnTo: '/rumus',
    },
  };

  const info = featureMeta[feature];

  if (!user) {
    return {
      allowed: false,
      reason: 'LOGIN_REQUIRED',
      title: info.title,
      description: info.desc,
      returnTo: info.returnTo,
    };
  }

  // Logged in via Google, but biodata profile not yet completed -> redirect to /lengkapi-profil
  return {
    allowed: false,
    reason: 'PROFILE_INCOMPLETE',
    title: 'Lengkapi Biodata untuk Aktifkan Peserta CPNS VIP',
    description:
      'Isi Nama Lengkap, WhatsApp, Domisili, dan Tanggal Lahir untuk masuk Dashboard Peserta CPNS VIP dan membuka semua latihan CPNS & TOEFL.',
    returnTo: info.returnTo,
  };
}

/**
 * Evaluates whether a user can start an exam session.
 * Rules (confirmed by user):
 * - Guest (not logged in): FREE for ONLY 1x tryout total (Sesi 1).
 *   After completing 1x test (or clicking Sesi 2/3 / TIU 2026), user must Login via Google.
 * - Logged in via Google without completed biodata -> redirect to full page /lengkapi-profil.
 * - Peserta CPNS VIP (Google Login + biodata complete) -> UNLIMITED access to ALL CPNS & TOEFL exams!
 */
export function evaluateExamLaunchAccess(
  config: ExamLaunchConfig,
  user: CloudUser | null,
  sessions: ExamSessionResult[],
  persistedGuestUsed?: boolean
): AccessDecision {
  if (isVipMember(user)) {
    return { allowed: true };
  }

  // Sesi 2, Sesi 3, and TIU 2026 always require VIP account (Login Google + Biodata)
  if (config.examSet === 2) {
    return evaluateFeatureAccess('session_2', user);
  }
  if (config.examSet === 3) {
    return evaluateFeatureAccess('session_3', user);
  }
  if (isTiu2026Config(config)) {
    return evaluateFeatureAccess('tiu_2026_pack', user);
  }

  // If user is already logged in via Google but hasn't filled biodata yet
  if (user && !user.profileCompleted) {
    return {
      allowed: false,
      reason: 'PROFILE_INCOMPLETE',
      title: 'Lengkapi Biodata untuk Lanjut Latihan VIP',
      description:
        'Akun Google kamu sudah terhubung. Lengkapi Nama, WhatsApp, Domisili, dan Tanggal Lahir untuk masuk Dashboard Peserta CPNS VIP.',
      returnTo: '/dashboard',
    };
  }

  // Guest: allow ONLY 1x tryout total
  const used = hasGuestUsedFreeTryout(sessions, persistedGuestUsed);
  if (!used) {
    return { allowed: true };
  }

  return {
    allowed: false,
    reason: 'LOGIN_REQUIRED',
    title: '1× Tryout Gratis Sudah Selesai — Lanjut di Dashboard CPNS VIP',
    description:
      'Masuk via Google lalu lengkapi biodata singkat untuk masuk ke Dashboard Peserta CPNS VIP dan membuka SEMUA latihan CPNS (SKD/SKB/TIU 2026), TOEFL ITP, Materi & Rumus tanpa batas.',
    returnTo: '/dashboard',
  };
}
