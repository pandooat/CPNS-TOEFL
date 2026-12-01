import { describe, expect, it } from 'vitest';
import {
  clearCookie,
  createPkcePair,
  parseCookies,
  serializeCookie,
  sha256Base64Url,
  timingSafeEqual,
} from '../../functions/_lib/crypto';
import { verifySameOrigin } from '../../functions/_lib/env';
import {
  sanitizeIdList,
  validateExamSessionPayload,
  validateSessionBatch,
} from '../../functions/_lib/validation';
import { mergeExamSessions } from './cloudAuth';
import type { ExamSessionResult } from '../types/question';

const SAMPLE_SESSION: ExamSessionResult = {
  id: 'sess_1764600000000',
  title: 'Tryout Akbar SKD CPNS 2026 Sesi 1',
  mode: 'cat',
  officialType: 'skd_real',
  examSet: 1,
  completedAt: '2026-12-01T10:00:00.000Z',
  durationSec: 4200,
  totalScore: 410,
  maxScore: 550,
  breakdown: [
    {
      category: 'TWK',
      score: 105,
      maxScore: 150,
      answered: 30,
      total: 30,
      correctCount: 21,
      passingGrade: 65,
      passed: true,
    },
  ],
  errorCounts: {
    'Lupa Regulasi': 2,
    'Jebakan Soal': 1,
    'Logika Audit/Hitungan': 0,
    'Kurang Teliti': 1,
  },
  answers: {},
  questionIds: ['twk-1'],
};

describe('Google OAuth PKCE, Cookie & CSRF Security Helpers', () => {
  it('generates valid S256 PKCE pairs and constant-time comparisons', async () => {
    const { verifier, challenge } = await createPkcePair();
    expect(verifier.length).toBeGreaterThanOrEqual(40);
    expect(challenge).toBe(await sha256Base64Url(verifier));
    expect(timingSafeEqual(verifier, verifier)).toBe(true);
    expect(timingSafeEqual(verifier, `${verifier}x`)).toBe(false);
    expect(timingSafeEqual('abcd', 'abce')).toBe(false);
  });

  it('serializes HttpOnly Secure SameSite=Lax cookies and parses them safely', () => {
    const setCookie = serializeCookie('lokauji_session', 'tok_abc123', {
      maxAgeSec: 3600,
      secure: true,
    });
    expect(setCookie).toContain('HttpOnly');
    expect(setCookie).toContain('Secure');
    expect(setCookie).toContain('SameSite=Lax');

    const parsed = parseCookies('foo=bar; lokauji_session=tok_abc123');
    expect(parsed.lokauji_session).toBe('tok_abc123');

    const cleared = clearCookie('lokauji_session', true);
    expect(cleared).toContain('Max-Age=0');
    expect(cleared).toContain('HttpOnly');
  });

  it('enforces strict same-origin check to block cross-site CSRF mutations', () => {
    const goodReq = new Request('https://cpnstoefl.pages.dev/api/history', {
      method: 'POST',
      headers: { Origin: 'https://cpnstoefl.pages.dev' },
    });
    const evilReq = new Request('https://cpnstoefl.pages.dev/api/history', {
      method: 'POST',
      headers: { Origin: 'https://evil.example.com' },
    });
    const missingOriginReq = new Request('https://cpnstoefl.pages.dev/api/history', {
      method: 'POST',
    });

    expect(verifySameOrigin(goodReq)).toBe(true);
    expect(verifySameOrigin(evilReq)).toBe(false);
    expect(verifySameOrigin(missingOriginReq)).toBe(false);
  });
});

describe('Neon DB Session Payload Validation & Merge Safety', () => {
  it('accepts valid exam session records and rejects malformed or injection-like IDs', () => {
    const valid = validateExamSessionPayload(SAMPLE_SESSION);
    expect(valid).not.toBeNull();
    expect(valid?.id).toBe(SAMPLE_SESSION.id);
    expect(valid?.officialType).toBe('skd_real');

    expect(
      validateExamSessionPayload({ ...SAMPLE_SESSION, id: "'; DROP TABLE users;--" })
    ).toBeNull();
    expect(validateExamSessionPayload({ ...SAMPLE_SESSION, totalScore: -5 })).toBeNull();
    expect(validateExamSessionPayload({ ...SAMPLE_SESSION, mode: 'hacked' })).toBeNull();
    expect(validateSessionBatch([SAMPLE_SESSION])).toHaveLength(1);
  });

  it('sanitizes progress ID lists safely', () => {
    const cleaned = sanitizeIdList(['mat-twk-1', 'bad id;drop', 'mat-twk-1', 'step_2']);
    expect(cleaned).toEqual(['mat-twk-1', 'step_2']);
  });

  it('merges cloud and local exam sessions without duplicates and marks local-only for upload', () => {
    const localNew: ExamSessionResult = {
      ...SAMPLE_SESSION,
      id: 'sess_local_only',
      completedAt: '2026-12-02T01:00:00.000Z',
    };
    const { merged, localOnlyToUpload } = mergeExamSessions(
      [SAMPLE_SESSION],
      [SAMPLE_SESSION, localNew]
    );
    expect(merged).toHaveLength(2);
    expect(merged[0].id).toBe('sess_local_only');
    expect(localOnlyToUpload.map((s) => s.id)).toEqual(['sess_local_only']);
  });
});
