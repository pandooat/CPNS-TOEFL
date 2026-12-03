import { describe, expect, it } from 'vitest';
import type { CloudUser } from '../services/cloudAuth';
import type { ExamLaunchConfig, ExamSessionResult, UniversalQuestion } from '../types/question';
import {
  evaluateExamLaunchAccess,
  evaluateFeatureAccess,
  getGuestTrackUsage,
} from './accessControl';

const SAMPLE_QUESTIONS: UniversalQuestion[] = [
  {
    id: 'twk-1',
    examSet: 1,
    category: 'TWK',
    subtopic: 'Pancasila',
    type: 'mcq',
    prompt: 'Soal TWK',
    options: [{ label: 'A', text: 'A' }],
  },
  {
    id: 'toefl-1',
    examSet: 1,
    category: 'TOEFL_READING',
    subtopic: 'Reading',
    type: 'mcq',
    prompt: 'Soal TOEFL',
    options: [{ label: 'A', text: 'A' }],
  },
  {
    id: 'tiu2026-1',
    category: 'TIU',
    subtopic: 'Induktif',
    type: 'mcq',
    prompt: 'Soal TIU 2026',
    options: [{ label: 'A', text: 'A' }],
  },
];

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

const COMPLETED_CPNS_SESSION: ExamSessionResult = {
  id: 'sess_cpns_1',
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

const MEMBER_INCOMPLETE: CloudUser = {
  id: 'g_1',
  email: 'user@example.com',
  name: 'Budi',
  avatarUrl: null,
  profileCompleted: false,
  tier: 'member',
  isSuperadmin: false,
};

const MEMBER_VERIFIED: CloudUser = {
  ...MEMBER_INCOMPLETE,
  whatsapp: '6281234567890',
  domicileProvince: 'Jawa Barat',
  domicileCity: 'Kota Bandung',
  birthDate: '1999-05-10',
  profileCompleted: true,
};

const PRO_USER: CloudUser = {
  ...MEMBER_VERIFIED,
  tier: 'pro',
};

const SUPERADMIN_USER: CloudUser = {
  ...MEMBER_INCOMPLETE,
  email: 'admin@example.com',
  isSuperadmin: true,
  tier: 'pro',
};

describe('accessControl (Option C per-track guest + Option B Freemium/Pro + Superadmin)', () => {
  it('allows guest 1x CPNS Sesi 1 AND 1x TOEFL Sesi 1 independently', () => {
    const firstCpns = evaluateExamLaunchAccess(CPNS_S1_CONFIG, null, [], SAMPLE_QUESTIONS);
    expect(firstCpns.allowed).toBe(true);

    // After finishing 1x CPNS, second CPNS is blocked, but 1x TOEFL is STILL allowed!
    const secondCpns = evaluateExamLaunchAccess(
      CPNS_S1_CONFIG,
      null,
      [COMPLETED_CPNS_SESSION],
      SAMPLE_QUESTIONS
    );
    expect(secondCpns.allowed).toBe(false);
    if (!secondCpns.allowed) expect(secondCpns.reason).toBe('LOGIN_REQUIRED');

    const firstToefl = evaluateExamLaunchAccess(
      TOEFL_S1_CONFIG,
      null,
      [COMPLETED_CPNS_SESSION],
      SAMPLE_QUESTIONS
    );
    expect(firstToefl.allowed).toBe(true);
  });

  it('requires login + profile for Sesi 2, then unlocks for verified member', () => {
    const guestS2 = evaluateExamLaunchAccess(CPNS_S2_CONFIG, null, [], SAMPLE_QUESTIONS);
    expect(guestS2.allowed).toBe(false);
    if (!guestS2.allowed) expect(guestS2.reason).toBe('LOGIN_REQUIRED');

    const incompleteS2 = evaluateExamLaunchAccess(
      CPNS_S2_CONFIG,
      MEMBER_INCOMPLETE,
      [],
      SAMPLE_QUESTIONS
    );
    expect(incompleteS2.allowed).toBe(false);
    if (!incompleteS2.allowed) expect(incompleteS2.reason).toBe('PROFILE_INCOMPLETE');

    const verifiedS2 = evaluateExamLaunchAccess(
      CPNS_S2_CONFIG,
      MEMBER_VERIFIED,
      [COMPLETED_CPNS_SESSION],
      SAMPLE_QUESTIONS
    );
    expect(verifiedS2.allowed).toBe(true);
  });

  it('locks Sesi 3 and Paket TIU 2026 behind Pro tier for normal verified members', () => {
    const memberS3 = evaluateExamLaunchAccess(CPNS_S3_CONFIG, MEMBER_VERIFIED, [], SAMPLE_QUESTIONS);
    expect(memberS3.allowed).toBe(false);
    if (!memberS3.allowed) expect(memberS3.reason).toBe('PRO_REQUIRED');

    const memberTiu = evaluateExamLaunchAccess(TIU2026_CONFIG, MEMBER_VERIFIED, [], SAMPLE_QUESTIONS);
    expect(memberTiu.allowed).toBe(false);
    if (!memberTiu.allowed) expect(memberTiu.reason).toBe('PRO_REQUIRED');

    expect(evaluateExamLaunchAccess(CPNS_S3_CONFIG, PRO_USER, [], SAMPLE_QUESTIONS).allowed).toBe(
      true
    );
    expect(evaluateExamLaunchAccess(TIU2026_CONFIG, PRO_USER, [], SAMPLE_QUESTIONS).allowed).toBe(
      true
    );
  });

  it('hides bank_manager and import_questions for everyone except superadmin', () => {
    for (const u of [null, MEMBER_INCOMPLETE, MEMBER_VERIFIED, PRO_USER]) {
      const bank = evaluateFeatureAccess('bank_manager', u);
      const imp = evaluateFeatureAccess('import_questions', u);
      expect(bank.allowed).toBe(false);
      expect(imp.allowed).toBe(false);
      if (!bank.allowed) expect(bank.reason).toBe('SUPERADMIN_ONLY');
    }

    expect(evaluateFeatureAccess('bank_manager', SUPERADMIN_USER).allowed).toBe(true);
    expect(evaluateFeatureAccess('import_questions', SUPERADMIN_USER).allowed).toBe(true);
  });

  it('does not count warmup mini quizzes toward guest 1x tryout quota', () => {
    const warmupSession: ExamSessionResult = {
      ...COMPLETED_CPNS_SESSION,
      id: 'warmup_1',
      title: 'Latihan Cepat CPNS Sesi 1 (15 Soal · 15 Menit)',
      officialType: undefined,
    };
    const usage = getGuestTrackUsage([warmupSession], { cpnsUsed: false, toeflUsed: false });
    expect(usage.cpnsUsed).toBe(false);
    expect(usage.toeflUsed).toBe(false);
  });
});
