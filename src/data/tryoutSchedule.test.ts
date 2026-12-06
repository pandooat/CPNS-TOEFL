import { describe, expect, it } from 'vitest';
import {
  buildTryoutReminderIcs,
  formatCountdownLabel,
  getUpcomingTryouts,
  toggleTryoutReminder,
} from './tryoutSchedule';

describe('tryoutSchedule', () => {
  it('generates upcoming tryout schedules for SKD, SKB, and TOEFL with valid future dates', () => {
    const fixedNow = new Date('2026-12-04T01:45:00+07:00');
    const skd = getUpcomingTryouts('SKD', fixedNow);
    const skb = getUpcomingTryouts('SKB', fixedNow);
    const toefl = getUpcomingTryouts('TOEFL', fixedNow);

    expect(skd).toHaveLength(3);
    expect(skd.map((item) => item.sessionNumber)).toEqual([6, 7, 8]);
    expect(skb).toHaveLength(2);
    expect(skb.map((item) => item.sessionNumber)).toEqual([5, 6]);
    expect(toefl).toHaveLength(2);
    expect(toefl.map((item) => item.sessionNumber)).toEqual([5, 6]);

    for (const item of [...skd, ...skb, ...toefl]) {
      expect(Date.parse(item.releaseDateIso)).toBeGreaterThan(fixedNow.getTime());
      expect(item.releaseLabel).toContain('07.00 WIB');
      expect(item.countdownLabel).toMatch(/hari lagi|jam lagi|Segera rilis/);
    }
  });

  it('formats countdown labels accurately for hours vs days', () => {
    const now = Date.parse('2026-12-04T00:00:00Z');
    expect(formatCountdownLabel(now + 10 * 3600 * 1000, now)).toBe('10 jam lagi');
    expect(formatCountdownLabel(now + 4 * 86400 * 1000, now)).toBe('4 hari lagi');
    expect(formatCountdownLabel(now + 30 * 60 * 1000, now)).toBe('Segera rilis');
  });

  it('toggles reminder IDs cleanly and builds a valid ICS calendar payload', () => {
    const afterAdd = toggleTryoutReminder([], 'upcoming-skd-s4');
    expect(afterAdd).toEqual(['upcoming-skd-s4']);
    const afterRemove = toggleTryoutReminder(afterAdd, 'upcoming-skd-s4');
    expect(afterRemove).toEqual([]);

    const sample = getUpcomingTryouts('SKD', new Date('2026-12-04T01:45:00+07:00'))[0];
    const ics = buildTryoutReminderIcs(sample);
    expect(ics).toContain('BEGIN:VCALENDAR');
    expect(ics).toContain('BEGIN:VEVENT');
    expect(ics).toContain(`SUMMARY:${sample.title} (LokaUji 2026)`);
    expect(ics).toContain('END:VCALENDAR');
  });
});
