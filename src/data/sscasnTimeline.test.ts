import { describe, expect, it } from 'vitest';
import {
  CAT_BKN_DAILY_SESSIONS,
  SSCASN_2026_AGENCIES,
  SSCASN_2026_REGISTRATION_FLOW,
  SSCASN_2026_STAGES,
  getActiveAndNextStages,
  getDaysUntil,
  getStageStatus,
} from './sscasnTimeline';

describe('Official SSCASN Nasional 2026 Timeline & Flow', () => {
  it('contains all 15 official stages from sscasn.bkn.go.id with valid date ranges', () => {
    expect(SSCASN_2026_STAGES).toHaveLength(15);
    expect(SSCASN_2026_STAGES[0].title).toBe('Pengumuman Lowongan');
    expect(SSCASN_2026_STAGES[0].dateLabel).toBe('25 Nov – 9 Des 2026');
    expect(SSCASN_2026_STAGES[1].title).toBe('Pendaftaran');
    expect(SSCASN_2026_STAGES[1].dateLabel).toBe('27 Nov – 21 Des 2026');
    expect(SSCASN_2026_STAGES[6].title).toBe('Pelaksanaan SKD/Selkom');
    expect(SSCASN_2026_STAGES[6].dateLabel).toBe('2 – 21 Feb 2027');
    expect(SSCASN_2026_STAGES[14].title).toBe('Pengisian DRH');
    expect(SSCASN_2026_STAGES[14].dateLabel).toBe('3 – 17 Mei 2027');

    for (const stage of SSCASN_2026_STAGES) {
      expect(stage.startDate <= stage.endDate, `Invalid date range on ${stage.id}`).toBe(true);
    }
  });

  it('computes active, completed, and upcoming stages accurately on 2026-12-01', () => {
    const dec1 = new Date(2026, 11, 1); // 1 Dec 2026
    const { activeStages, nextStage, completedCount } = getActiveAndNextStages(dec1);

    expect(completedCount).toBe(0);
    expect(activeStages.map((s) => s.id)).toEqual(['pengumuman-lowongan', 'pendaftaran']);
    expect(nextStage?.id).toBe('pengumuman-administrasi');
    expect(getDaysUntil('2026-12-21', dec1)).toBe(20);
    expect(getDaysUntil('2027-02-02', dec1)).toBe(63);
    expect(getStageStatus(SSCASN_2026_STAGES[0], new Date(2026, 11, 15))).toBe('DONE');
    expect(getStageStatus(SSCASN_2026_STAGES[6], new Date(2027, 1, 10))).toBe('ACTIVE');
  });

  it('includes official agencies, 7 registration flow steps, and daily CAT session schedules', () => {
    expect(SSCASN_2026_AGENCIES.length).toBeGreaterThanOrEqual(10);
    expect(SSCASN_2026_AGENCIES.find((a) => a.id === 'bpkp')?.portalUrl).toBe(
      'https://rekrutmen.bpkp.go.id'
    );
    expect(SSCASN_2026_AGENCIES.find((a) => a.id === 'kemlu')?.portalUrl).toBe(
      'https://e-casn.kemlu.go.id/'
    );
    expect(SSCASN_2026_REGISTRATION_FLOW).toHaveLength(7);
    expect(CAT_BKN_DAILY_SESSIONS.filter((s) => s.dayType === 'REGULAR')).toHaveLength(4);
    expect(CAT_BKN_DAILY_SESSIONS.filter((s) => s.dayType === 'FRIDAY')).toHaveLength(2);
  });
});
