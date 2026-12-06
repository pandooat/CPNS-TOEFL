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
  | 'session_4'
  | 'session_5'
  | 'skb_pack'
  | 'tiu_2026_pack'
  | 'subtest_practice'
  | 'participant_dashboard'
  | 'tryout_catalog'
  | 'practice_builder'
  | 'analytics_hub'
  | 'leaderboard'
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
      title: 'Masuk untuk mengerjakan Sesi 2',
      desc: 'Masuk dengan akun Google untuk membuka Tryout Sesi 2, Sesi 3, latihan per subtes, materi, dan riwayat skor.',
      returnTo: '/dashboard',
    },
    session_3: {
      title: 'Masuk untuk mengerjakan Sesi 3',
      desc: 'Masuk dengan akun Google untuk membuka Tryout Sesi 2, Sesi 3, Sesi 4, latihan per subtes, materi, dan riwayat skor.',
      returnTo: '/dashboard',
    },
    session_4: {
      title: 'Masuk untuk mengerjakan Sesi 4 (FR 2024 + 2026)',
      desc: 'Masuk dengan akun Google untuk membuka Tryout Akbar Sesi 4 (SKD, SKB & TOEFL ITP) lengkap dengan pembahasan terstruktur.',
      returnTo: '/tryout',
    },
    session_5: {
      title: 'Masuk untuk mengerjakan Sesi 5 (HOTS 2026 Terbaru)',
      desc: 'Masuk dengan akun Google untuk membuka Tryout Akbar SKD CPNS 2026 Sesi 5 (110 soal HOTS baru) lengkap dengan pembahasan terstruktur dan Leaderboard.',
      returnTo: '/tryout',
    },
    skb_pack: {
      title: 'Masuk untuk membuka Simulasi CAT SKB',
      desc: 'Masuk dengan akun Google untuk mengerjakan paket latihan kompetensi bidang serta seluruh sesi SKD dan TOEFL.',
      returnTo: '/dashboard',
    },
    tiu_2026_pack: {
      title: 'Masuk untuk membuka Paket Khusus TIU 2026',
      desc: 'Masuk dengan akun Google untuk berlatih 30 soal penalaran induktif dan matriks 3x3 pola terbaru.',
      returnTo: '/dashboard',
    },
    subtest_practice: {
      title: 'Masuk untuk membuka Latihan Per Subtes',
      desc: 'Masuk dengan akun Google untuk berlatih fokus per bagian TWK, TIU, TKP, Listening, Structure, dan Reading.',
      returnTo: '/dashboard',
    },
    participant_dashboard: {
      title: 'Masuk untuk membuka Dashboard Latihan',
      desc: 'Masuk dengan akun Google untuk melihat analisis skor, target formasi, riwayat ujian, dan seluruh paket latihan.',
      returnTo: '/dashboard',
    },
    tryout_catalog: {
      title: 'Masuk untuk membuka Katalog Tryout Akbar',
      desc: 'Masuk dengan akun Google untuk membuka Tryout Akbar SKD, SKB, TIU 2026, dan TOEFL ITP Sesi 1–3 lengkap dengan Leaderboard.',
      returnTo: '/tryout',
    },
    practice_builder: {
      title: 'Masuk untuk membuka Latihan Adaptif',
      desc: 'Masuk dengan akun Google untuk memilih sub-tes TWK, TIU, TKP, SKB, dan TOEFL secara spesifik lengkap dengan pembahasan.',
      returnTo: '/latihan',
    },
    analytics_hub: {
      title: 'Masuk untuk membuka Analisis Skor & Sub-Materi',
      desc: 'Masuk dengan akun Google untuk melihat kelemahan sub-materi, pola TKP, kecepatan per soal, dan kalender belajar 30 hari.',
      returnTo: '/analisis',
    },
    leaderboard: {
      title: 'Masuk untuk melihat Leaderboard Tryout Akbar',
      desc: 'Masuk dengan akun Google dan lengkapi biodata untuk melihat peringkat nasional Tryout Akbar dan posisimu di antara peserta lain.',
      returnTo: '/leaderboard',
    },
    materials: {
      title: 'Masuk untuk membuka Materi Sering Keluar',
      desc: 'Masuk dengan akun Google untuk mengakses 48 topik ringkasan materi CPNS dan TOEFL ITP.',
      returnTo: '/materi',
    },
    mnemonics: {
      title: 'Masuk untuk membuka Rumus & Jembatan Keledai',
      desc: 'Masuk dengan akun Google untuk membuka kumpulan pola cepat hitungan, silogisme, dan struktur kalimat.',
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
    title: 'Lengkapi Profil untuk Melanjutkan',
    description:
      'Isi Nama Lengkap, WhatsApp, Domisili, dan Tanggal Lahir untuk membuka semua paket latihan CPNS dan TOEFL.',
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

  // Sesi 2, Sesi 3, Sesi 4, Sesi 5, and TIU 2026 always require VIP account (Login Google + Biodata)
  if (config.examSet === 2) {
    return evaluateFeatureAccess('session_2', user);
  }
  if (config.examSet === 3) {
    return evaluateFeatureAccess('session_3', user);
  }
  if (config.examSet === 4) {
    return evaluateFeatureAccess('session_4', user);
  }
  if (config.examSet === 5) {
    return evaluateFeatureAccess('session_5', user);
  }
  if (isTiu2026Config(config)) {
    return evaluateFeatureAccess('tiu_2026_pack', user);
  }

  // If user is already logged in via Google but hasn't filled biodata yet
  if (user && !user.profileCompleted) {
    return {
      allowed: false,
      reason: 'PROFILE_INCOMPLETE',
      title: 'Lengkapi Profil untuk Melanjutkan',
      description:
        'Akun Google sudah terhubung. Lengkapi Nama, WhatsApp, Domisili, dan Tanggal Lahir untuk membuka seluruh latihan.',
      returnTo: '/dashboard',
    };
  }

  // Guest: allow 1x tryout total
  const used = hasGuestUsedFreeTryout(sessions, persistedGuestUsed);
  if (!used) {
    return { allowed: true };
  }

  return {
    allowed: false,
    reason: 'LOGIN_REQUIRED',
    title: 'Masuk untuk melanjutkan latihan berikutnya',
    description:
      'Masuk dengan akun Google untuk menyimpan skor terakhir dan membuka seluruh paket latihan CPNS, TOEFL ITP, materi, dan rumus.',
    returnTo: '/dashboard',
  };
}
