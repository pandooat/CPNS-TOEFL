import { describe, expect, it } from 'vitest';
import type { CloudUser } from '../services/cloudAuth';
import type { ExamLaunchConfig, ExamSessionResult } from '../types/question';
import { evaluateExamLaunchAccess, evaluateFeatureAccess, isVipMember } from './accessControl';

const CPNS_S1_CONFIG: ExamLaunchConfig = {
  title: 'Tryout Akbar SKD CPNS 2026 Sesi 1 (110 Soal · 100 Menit)',
  mode: 'cat',
  officialType: 'skd_real',
  examSet: 1,
  durationMin: 100,
  questionIds: ['twk-1'],
};

const CPNS_S2_CONFIG: ExamLaunchConfig = {
  ...CPNS_S1_CONFIG,
  title: 'Tryout Akbar SKD CPNS 2026 Sesi 2',
  examSet: 2,
};

const CPNS_S3_CONFIG: ExamLaunchConfig = {
  ...CPNS_S1_CONFIG,
  title: 'Tryout Akbar SKD CPNS 2026 Sesi 3',
  examSet: 3,
};

const CPNS_S4_CONFIG: ExamLaunchConfig = {
  ...CPNS_S1_CONFIG,
  title: 'Tryout Akbar SKD CPNS 2026 Sesi 4',
  examSet: 4,
};

const CPNS_S5_CONFIG: ExamLaunchConfig = {
  ...CPNS_S1_CONFIG,
  title: 'Tryout Akbar SKD CPNS 2026 Sesi 5',
  examSet: 5,
};

const TOEFL_S1_CONFIG: ExamLaunchConfig = {
  title: 'TOEFL ITP Prediction Sesi 1 (60 Soal · 50 Menit)',
  mode: 'cat',
  officialType: 'toefl_real',
  examSet: 1,
  durationMin: 50,
  questionIds: ['toefl-1'],
};

const TIU2026_CONFIG: ExamLaunchConfig = {
  title: 'Paket Khusus TIU CPNS 2026 (30 Soal · 30 Menit)',
  mode: 'active',
  durationMin: 30,
  questionIds: ['tiu2026-1'],
};

const COMPLETED_FIRST_SESSION: ExamSessionResult = {
  id: 'sess_1',
  title: 'Tryout Akbar SKD CPNS 2026 Sesi 1',
  mode: 'cat',
  officialType: 'skd_real',
  examSet: 1,
  completedAt: '2026-12-03T08:00:00.000Z',
  durationSec: 3600,
  totalScore: 390,
  maxScore: 550,
  breakdown: [],
  errorCounts: {
    'Lupa Regulasi': 0,
    'Jebakan Soal': 0,
    'Logika Audit/Hitungan': 0,
    'Kurang Teliti': 0,
  },
  answers: {},
  questionIds: ['twk-1'],
};

const GOOGLE_ONLY_USER: CloudUser = {
  id: 'g_1',
  email: 'user@example.com',
  name: 'Budi',
  avatarUrl: null,
  profileCompleted: false,
  tier: 'member',
  isSuperadmin: false,
};

const VIP_PARTICIPANT: CloudUser = {
  ...GOOGLE_ONLY_USER,
  whatsapp: '6281234567890',
  domicileProvince: 'Jawa Barat',
  domicileCity: 'Kota Bandung',
  birthDate: '1999-05-10',
  profileCompleted: true,
};

const SUPERADMIN_USER: CloudUser = {
  ...GOOGLE_ONLY_USER,
  email: 'admin@example.com',
  isSuperadmin: true,
};

describe('accessControl (Guest 1x tryout total -> Google Login -> Full-Page Biodata -> Peserta CPNS VIP)', () => {
  it('allows guest ONLY 1x free tryout total, then requires Google Login for any next test', () => {
    expect(evaluateExamLaunchAccess(CPNS_S1_CONFIG, null, [], false).allowed).toBe(true);

    // After 1x test is done, both next CPNS AND TOEFL require Login Google
    const nextCpns = evaluateExamLaunchAccess(
      CPNS_S1_CONFIG,
      null,
      [COMPLETED_FIRST_SESSION],
      false
    );
    expect(nextCpns.allowed).toBe(false);
    if (!nextCpns.allowed) expect(nextCpns.reason).toBe('LOGIN_REQUIRED');

    const nextToefl = evaluateExamLaunchAccess(
      TOEFL_S1_CONFIG,
      null,
      [COMPLETED_FIRST_SESSION],
      false
    );
    expect(nextToefl.allowed).toBe(false);
    if (!nextToefl.allowed) expect(nextToefl.reason).toBe('LOGIN_REQUIRED');
  });

  it('locks Materi, Rumus, Dashboard, SKB, Subtests, Sesi 2, Sesi 3, and TIU 2026 for guests', () => {
    for (const key of [
      'materials',
      'mnemonics',
      'participant_dashboard',
      'tryout_catalog',
      'practice_builder',
      'analytics_hub',
      'leaderboard',
      'session_2',
      'session_3',
      'session_4',
      'session_5',
      'skb_pack',
      'subtest_practice',
      'tiu_2026_pack',
    ] as const) {
      const res = evaluateFeatureAccess(key, null);
      expect(res.allowed).toBe(false);
      if (!res.allowed) expect(res.reason).toBe('LOGIN_REQUIRED');
    }
  });

  it('redirects Google-logged-in user without biodata to full-page /lengkapi-profil (PROFILE_INCOMPLETE)', () => {
    const res = evaluateExamLaunchAccess(CPNS_S1_CONFIG, GOOGLE_ONLY_USER, [], false);
    expect(res.allowed).toBe(false);
    if (!res.allowed) expect(res.reason).toBe('PROFILE_INCOMPLETE');

    const dash = evaluateFeatureAccess('participant_dashboard', GOOGLE_ONLY_USER);
    expect(dash.allowed).toBe(false);
    if (!dash.allowed) expect(dash.reason).toBe('PROFILE_INCOMPLETE');
  });

  it('unlocks 100% of CPNS (Sesi 1-5, TIU 2026), TOEFL, Materi, Rumus & Dashboard VIP after biodata complete', () => {
    expect(isVipMember(VIP_PARTICIPANT)).toBe(true);
    for (const cfg of [CPNS_S1_CONFIG, CPNS_S2_CONFIG, CPNS_S3_CONFIG, CPNS_S4_CONFIG, CPNS_S5_CONFIG, TOEFL_S1_CONFIG, TIU2026_CONFIG]) {
      expect(evaluateExamLaunchAccess(cfg, VIP_PARTICIPANT, [COMPLETED_FIRST_SESSION], true).allowed).toBe(true);
    }
    for (const key of ['materials', 'mnemonics', 'participant_dashboard', 'session_2', 'session_3', 'session_4', 'session_5', 'tiu_2026_pack'] as const) {
      expect(evaluateFeatureAccess(key, VIP_PARTICIPANT).allowed).toBe(true);
    }
    // Guest cannot launch Sesi 4 or Sesi 5 directly
    const guestS4 = evaluateExamLaunchAccess(CPNS_S4_CONFIG, null, [], false);
    expect(guestS4.allowed).toBe(false);
    const guestS5 = evaluateExamLaunchAccess(CPNS_S5_CONFIG, null, [], false);
    expect(guestS5.allowed).toBe(false);
  });

  it('keeps Bank Soal & Import Soal strictly hidden for everyone except Superadmin', () => {
    for (const u of [null, GOOGLE_ONLY_USER, VIP_PARTICIPANT]) {
      const bank = evaluateFeatureAccess('bank_manager', u);
      const imp = evaluateFeatureAccess('import_questions', u);
      expect(bank.allowed).toBe(false);
      expect(imp.allowed).toBe(false);
      if (!bank.allowed) expect(bank.reason).toBe('SUPERADMIN_ONLY');
    }

    expect(evaluateFeatureAccess('bank_manager', SUPERADMIN_USER).allowed).toBe(true);
    expect(evaluateFeatureAccess('import_questions', SUPERADMIN_USER).allowed).toBe(true);
  });
});
