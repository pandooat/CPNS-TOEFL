import type { CloudUser } from '../services/cloudAuth';
import type { ExamLaunchConfig, ExamSessionResult, UniversalQuestion } from '../types/question';
import { CATEGORY_META } from './scoring';

export type AccessDenyReason =
  | 'LOGIN_REQUIRED'
  | 'PROFILE_INCOMPLETE'
  | 'PRO_REQUIRED'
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
  | 'full_mnemonics'
  | 'bank_manager'
  | 'import_questions';

export type ExamTrackKind = 'CPNS' | 'TOEFL';

const GUEST_TRACK_QUOTA_KEY = 'lokauji_guest_used_tracks_v1';

export interface GuestTrackUsage {
  cpnsUsed: boolean;
  toeflUsed: boolean;
}

export function readPersistedGuestUsage(): GuestTrackUsage {
  try {
    const raw = localStorage.getItem(GUEST_TRACK_QUOTA_KEY);
    if (!raw) return { cpnsUsed: false, toeflUsed: false };
    const parsed = JSON.parse(raw) as Partial<GuestTrackUsage>;
    return {
      cpnsUsed: Boolean(parsed.cpnsUsed),
      toeflUsed: Boolean(parsed.toeflUsed),
    };
  } catch {
    return { cpnsUsed: false, toeflUsed: false };
  }
}

export function recordGuestTrackUsed(track: ExamTrackKind): void {
  try {
    const cur = readPersistedGuestUsage();
    const next: GuestTrackUsage = {
      cpnsUsed: cur.cpnsUsed || track === 'CPNS',
      toeflUsed: cur.toeflUsed || track === 'TOEFL',
    };
    localStorage.setItem(GUEST_TRACK_QUOTA_KEY, JSON.stringify(next));
  } catch {
    // ignore storage errors
  }
}

export function detectSessionTrack(session: ExamSessionResult): ExamTrackKind {
  if (session.officialType === 'toefl_real' || Boolean(session.toeflScore)) {
    return 'TOEFL';
  }
  const hasToeflBreakdown = session.breakdown.some(
    (b) => CATEGORY_META[b.category]?.track === 'TOEFL'
  );
  return hasToeflBreakdown ? 'TOEFL' : 'CPNS';
}

export function detectLaunchTrack(
  config: ExamLaunchConfig,
  allQuestions: UniversalQuestion[]
): ExamTrackKind {
  if (config.officialType === 'toefl_real') return 'TOEFL';
  if (config.officialType === 'skd_real' || config.officialType === 'skb_real') return 'CPNS';
  if (/toefl|listening|structure|reading/i.test(config.title)) return 'TOEFL';

  const firstId = config.questionIds[0];
  if (firstId) {
    const q = allQuestions.find((item) => item.id === firstId);
    if (q && CATEGORY_META[q.category]?.track === 'TOEFL') {
      return 'TOEFL';
    }
  }
  return 'CPNS';
}

export function isTiu2026Config(config: ExamLaunchConfig): boolean {
  return (
    /tiu\s*(cpns\s*)?2026/i.test(config.title) ||
    (config.questionIds.length > 0 && config.questionIds.every((id) => id.startsWith('tiu2026-')))
  );
}

export function isWarmupOrFlashcardConfig(config: ExamLaunchConfig): boolean {
  return (
    /latihan cepat|kartu hafalan|mini quiz/i.test(config.title) ||
    (!config.officialType && config.questionIds.length <= 15 && (config.examSet ?? 1) === 1)
  );
}

/**
 * Counts guest usage per track (Option C: 1 free CPNS session + 1 free TOEFL session).
 * Combines live sessions array + persisted marker so clearing table rows cannot bypass quota.
 */
export function getGuestTrackUsage(
  sessions: ExamSessionResult[],
  persisted?: GuestTrackUsage
): GuestTrackUsage {
  const base = persisted ?? { cpnsUsed: false, toeflUsed: false };
  let cpnsUsed = base.cpnsUsed;
  let toeflUsed = base.toeflUsed;

  for (const s of sessions) {
    // Only full/subtest tryout sessions count toward the 1x free tryout quota per track
    // (Mini Quiz <= 15 questions & Flashcards stay free warm-ups)
    const isWarmup =
      /latihan cepat|kartu hafalan|mini quiz/i.test(s.title) && !s.officialType;
    if (isWarmup) continue;
    const track = detectSessionTrack(s);
    if (track === 'TOEFL') toeflUsed = true;
    else cpnsUsed = true;
  }

  return { cpnsUsed, toeflUsed };
}

export function isMemberVerified(user: CloudUser | null): boolean {
  return Boolean(user && (user.profileCompleted || user.isSuperadmin));
}

export function isProUser(user: CloudUser | null): boolean {
  return Boolean(user && (user.isSuperadmin || (user.profileCompleted && user.tier === 'pro')));
}

export function evaluateFeatureAccess(
  feature: GatedFeatureKey,
  user: CloudUser | null
): AccessDecision {
  // Superadmin-only hidden tools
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

  // Pro-tier features (Option B: Sesi 3 & Paket Khusus TIU 2026)
  if (feature === 'session_3' || feature === 'tiu_2026_pack') {
    if (!user) {
      return {
        allowed: false,
        reason: 'LOGIN_REQUIRED',
        title:
          feature === 'session_3'
            ? 'Buka Paket Sesi 3 (Pro)'
            : 'Buka Paket Khusus TIU 2026 (Pro)',
        description:
          'Masuk dengan Google dan lengkapi profilmu terlebih dahulu untuk melihat akses paket Pro & Sesi 2 gratis.',
        returnTo: '/',
      };
    }
    if (!isMemberVerified(user)) {
      return {
        allowed: false,
        reason: 'PROFILE_INCOMPLETE',
        title: 'Lengkapi Profil Pesertamu Dulu',
        description:
          'Isi Nama, WhatsApp, Domisili, dan Tanggal Lahir untuk mengaktifkan akun Member & akses upgrade Pro.',
        returnTo: '/',
      };
    }
    if (!isProUser(user)) {
      return {
        allowed: false,
        reason: 'PRO_REQUIRED',
        title:
          feature === 'session_3'
            ? 'Sesi 3 Tersedia untuk Member Pro'
            : 'Paket Khusus TIU 2026 Tersedia untuk Member Pro',
        description:
          'Akun Member kamu sudah membuka Sesi 1 & Sesi 2 penuh. Upgrade ke Pro untuk membuka Sesi 3 (CPNS SKD/SKB & TOEFL) serta 30 soal HOTS+ TIU 2026 Induktif & Matriks 3×3.',
        returnTo: '/',
      };
    }
    return { allowed: true };
  }

  // Member-verified features (Option B: Sesi 2, Dashboard Peserta & Formasi, Rumus Penuh)
  if (!user) {
    const copyMap: Record<'session_2' | 'participant_dashboard' | 'full_mnemonics', { title: string; desc: string; returnTo: string }> = {
      session_2: {
        title: 'Masuk Google untuk Membuka Sesi 2',
        desc: 'Login Google lalu lengkapi Nama, WhatsApp, Domisili & Tanggal Lahir untuk langsung membuka Sesi 2 CPNS & TOEFL plus sinkronisasi cloud gratis.',
        returnTo: '/',
      },
      participant_dashboard: {
        title: 'Buka Dashboard Peserta & Keketatan Formasi',
        desc: 'Login Google & lengkapi profilmu untuk membuka proyeksi skor target, analisis keketatan formasi instansi, dan simpan riwayat lintas perangkat.',
        returnTo: '/dashboard',
      },
      full_mnemonics: {
        title: 'Buka Rumus & Jembatan Keledai Lengkap',
        desc: 'Login Google & lengkapi profilmu untuk membuka seluruh koleksi rumus cepat CPNS & TOEFL.',
        returnTo: '/rumus',
      },
    };
    const info = copyMap[feature];
    return {
      allowed: false,
      reason: 'LOGIN_REQUIRED',
      title: info.title,
      description: info.desc,
      returnTo: info.returnTo,
    };
  }

  if (!isMemberVerified(user)) {
    return {
      allowed: false,
      reason: 'PROFILE_INCOMPLETE',
      title: 'Lengkapi Profil (30 Detik) untuk Membuka Fitur Member',
      description:
        'Masukkan Nama Lengkap, Nomor WhatsApp, Domisili, dan Tanggal Lahir agar Sesi 2, Dashboard Formasi, dan sinkronisasi cloud langsung aktif.',
      returnTo: feature === 'participant_dashboard' ? '/dashboard' : '/',
    };
  }

  return { allowed: true };
}

/**
 * Evaluates whether the current user can start a specific exam session.
 * Rules (confirmed by user):
 * - Option C: Guest gets 1x CPNS session (Sesi 1) AND 1x TOEFL session (Sesi 1) + free warmups.
 * - Next session on that track OR Sesi 2 requires Google Login + completed profile.
 * - Option B: Sesi 3 and Paket Khusus TIU 2026 require Pro tier (after Google Login + profile).
 */
export function evaluateExamLaunchAccess(
  config: ExamLaunchConfig,
  user: CloudUser | null,
  sessions: ExamSessionResult[],
  allQuestions: UniversalQuestion[],
  persistedGuestUsage?: GuestTrackUsage
): AccessDecision {
  if (user?.isSuperadmin) {
    return { allowed: true };
  }

  // 1. Pro-only packages (Sesi 3 & Paket Khusus TIU 2026)
  if (config.examSet === 3) {
    return evaluateFeatureAccess('session_3', user);
  }
  if (isTiu2026Config(config)) {
    return evaluateFeatureAccess('tiu_2026_pack', user);
  }

  // 2. Sesi 2 requires Verified Member (Google Login + Profile)
  if (config.examSet === 2) {
    return evaluateFeatureAccess('session_2', user);
  }

  // 3. Verified Member can freely take unlimited Sesi 1 & Sesi 2 & drills
  if (isMemberVerified(user)) {
    return { allowed: true };
  }

  // 4. Warmups / Mini Quiz / Flashcards on Sesi 1 remain zero-friction
  if (isWarmupOrFlashcardConfig(config)) {
    return { allowed: true };
  }

  // 5. Logged-in user who has NOT finished onboarding profile
  const track = detectLaunchTrack(config, allQuestions);
  const usage = getGuestTrackUsage(sessions, persistedGuestUsage);
  const trackAlreadyUsed = track === 'TOEFL' ? usage.toeflUsed : usage.cpnsUsed;

  if (user && !user.profileCompleted) {
    if (!trackAlreadyUsed) {
      return { allowed: true };
    }
    return {
      allowed: false,
      reason: 'PROFILE_INCOMPLETE',
      title: `Lengkapi Profil untuk Lanjut Sesi ${track} Berikutnya`,
      description: `Kuota 1× Sesi Gratis ${track} sudah terpakai. Isi Nama, WhatsApp, Domisili & Tanggal Lahir untuk langsung membuka latihan Sesi 1–2 tanpa batas + Dashboard Peserta.`,
      returnTo: '/',
    };
  }

  // 6. Guest (not logged in): allow 1x free session per track (Option C)
  if (!trackAlreadyUsed) {
    return { allowed: true };
  }

  return {
    allowed: false,
    reason: 'LOGIN_REQUIRED',
    title: `Kuota 1× Sesi Gratis ${track} Sudah Terpakai`,
    description: `Masuk dengan Google lalu lengkapi Nama, WhatsApp, Domisili & Tanggal Lahir untuk membuka Sesi 2 ${track}, ulangi Sesi 1 tanpa batas, Dashboard Analisis Formasi, dan simpan riwayat ke cloud.`,
    returnTo: '/',
  };
}
