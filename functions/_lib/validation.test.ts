import { describe, expect, it } from 'vitest';
import {
  isValidBirthDate,
  normalizeIndonesianWhatsApp,
  sanitizeReturnTo,
  validateExamSessionPayload,
  validateUserProfilePayload,
} from './validation';

describe('functions/_lib/validation profile & redirect helpers', () => {
  it('normalizes Indonesian WhatsApp numbers and rejects invalid ones', () => {
    expect(normalizeIndonesianWhatsApp('0812-3456-7890')).toBe('6281234567890');
    expect(normalizeIndonesianWhatsApp('+62 813 9988 7766')).toBe('6281399887766');
    expect(normalizeIndonesianWhatsApp('628571234567')).toBe('628571234567');
    expect(normalizeIndonesianWhatsApp('021123456')).toBeNull();
    expect(normalizeIndonesianWhatsApp('08123')).toBeNull();
    expect(normalizeIndonesianWhatsApp('abc0812345678')).toBeNull();
  });

  it('validates birth dates within realistic age bounds (15-65 years)', () => {
    const fixedNow = new Date('2026-12-03T00:00:00Z');
    expect(isValidBirthDate('1998-06-15', fixedNow)).toBe(true);
    expect(isValidBirthDate('2020-01-01', fixedNow)).toBe(false);
    expect(isValidBirthDate('1940-01-01', fixedNow)).toBe(false);
    expect(isValidBirthDate('2000-02-30', fixedNow)).toBe(false);
  });

  it('validates complete user profile payload cleanly', () => {
    const fixedNow = new Date('2026-12-03T00:00:00Z');
    const ok = validateUserProfilePayload(
      {
        name: '  Budi   Pratama  ',
        whatsapp: '0812-3456-7890',
        domicileProvince: 'Jawa Barat',
        domicileCity: 'Kota Bandung',
        birthDate: '1999-08-17',
      },
      fixedNow
    );
    expect('data' in ok).toBe(true);
    if ('data' in ok) {
      expect(ok.data.name).toBe('Budi Pratama');
      expect(ok.data.whatsapp).toBe('6281234567890');
    }

    const bad = validateUserProfilePayload({ name: 'A', whatsapp: '123' }, fixedNow);
    expect('error' in bad).toBe(true);
  });

  it('sanitizes returnTo to prevent open redirects', () => {
    expect(sanitizeReturnTo('/dashboard')).toBe('/dashboard');
    expect(sanitizeReturnTo('/blog/playbook-lulus-cpns-2026-1x-tes')).toBe(
      '/blog/playbook-lulus-cpns-2026-1x-tes'
    );
    expect(sanitizeReturnTo('https://evil.com')).toBe('/');
    expect(sanitizeReturnTo('//evil.com/phish')).toBe('/');
    expect(sanitizeReturnTo('/\\evil.com')).toBe('/');
  });

  it('accepts examSet 1-4 for official SKD sessions and rejects out-of-range examSet', () => {
    const basePayload = {
      id: 'sess_s4_test_01',
      title: 'Tryout Akbar SKD CPNS 2026 Sesi 4',
      mode: 'cat',
      officialType: 'skd_real',
      examSet: 4,
      completedAt: '2026-12-04T05:00:00.000Z',
      durationSec: 4200,
      totalScore: 435,
      maxScore: 550,
      breakdown: [],
      errorCounts: {
        'Lupa Regulasi': 0,
        'Jebakan Soal': 0,
        'Logika Audit/Hitungan': 0,
        'Kurang Teliti': 0,
      },
    };
    const valid = validateExamSessionPayload(basePayload);
    expect(valid?.examSet).toBe(4);

    const invalid = validateExamSessionPayload({ ...basePayload, examSet: 5 });
    expect(invalid).toBeNull();
  });
});
