import { describe, expect, it } from 'vitest';
import {
  buildSessionTimerConfig,
  clampQuestionTimerSec,
  createDefaultPerQuestionTimerPrefs,
  formatPerQuestionClock,
  formatPerQuestionTimerSummary,
  getCategoriesForPracticeFilter,
  getQuestionTargetSec,
  getQuestionTimerStatus,
  sanitizePerQuestionTimerConfig,
  shouldTickQuestionTimer,
} from './perQuestionTimer';

describe('perQuestionTimer utilities', () => {
  it('clamps seconds within [10, 600] and rounds safely', () => {
    expect(clampQuestionTimerSec(50)).toBe(50);
    expect(clampQuestionTimerSec(3)).toBe(10);
    expect(clampQuestionTimerSec(999)).toBe(600);
    expect(clampQuestionTimerSec(Number.NaN, 45)).toBe(45);
    expect(clampQuestionTimerSec(49.6)).toBe(50);
  });

  it('defaults to enabled ON for all categories and respects explicit disable', () => {
    const defaults = createDefaultPerQuestionTimerPrefs();
    expect(defaults.enabled).toBe(true);
    expect(getQuestionTargetSec(defaults, 'TIU')).toBe(50);
    expect(getQuestionTargetSec(defaults, 'TWK')).toBe(45);
    expect(getQuestionTargetSec(defaults, 'TKP')).toBe(45);

    const disabled = { ...defaults, enabled: false };
    expect(getQuestionTargetSec(disabled, 'TIU')).toBeNull();

    const custom = {
      enabled: true,
      defaultSec: 45,
      byCategory: { TIU: 50, TWK: 40, TKP: 45 },
    };
    expect(getQuestionTargetSec(custom, 'TIU')).toBe(50);
    expect(getQuestionTargetSec(custom, 'TWK')).toBe(40);
    expect(getQuestionTargetSec(custom, 'SKB_BPKP')).toBe(45);
  });

  it('transitions status cleanly from normal -> warning -> red overtime', () => {
    // TIU target 50s
    const normal = getQuestionTimerStatus(20, 50);
    expect(normal.tone).toBe('normal');
    expect(normal.isOvertime).toBe(false);
    expect(normal.progressPct).toBe(40);

    // >= 80% (40s..50s) => warning, not overtime yet
    const warning = getQuestionTimerStatus(50, 50);
    expect(warning.tone).toBe('warning');
    expect(warning.isOvertime).toBe(false);
    expect(warning.overtimeSec).toBe(0);
    expect(warning.progressPct).toBe(100);

    // Strictly > 50s => red overtime (matches user example: 56s on 50s target = +6d)
    const overtime = getQuestionTimerStatus(56, 50);
    expect(overtime.tone).toBe('overtime');
    expect(overtime.isOvertime).toBe(true);
    expect(overtime.overtimeSec).toBe(6);
    expect(overtime.progressPct).toBe(100);
  });

  it('auto-freezes in Mode Belajar (active) when explanation is revealed, but keeps running in CAT mode', () => {
    expect(
      shouldTickQuestionTimer({
        hasActiveExam: true,
        isCompleted: false,
        isPaused: false,
        mode: 'active',
        isCurrentQuestionRevealed: false,
      })
    ).toBe(true);

    // Mode Belajar after clicking answer & showing explanation => frozen!
    expect(
      shouldTickQuestionTimer({
        hasActiveExam: true,
        isCompleted: false,
        isPaused: false,
        mode: 'active',
        isCurrentQuestionRevealed: true,
      })
    ).toBe(false);

    // CAT mode stays running while active & unpaused
    expect(
      shouldTickQuestionTimer({
        hasActiveExam: true,
        isCompleted: false,
        isPaused: false,
        mode: 'cat',
        isCurrentQuestionRevealed: false,
      })
    ).toBe(true);

    // Global pause freezes both modes
    expect(
      shouldTickQuestionTimer({
        hasActiveExam: true,
        isCompleted: false,
        isPaused: true,
        mode: 'cat',
        isCurrentQuestionRevealed: false,
      })
    ).toBe(false);
  });

  it('formats clocks, summaries, and builds session snapshots accurately', () => {
    expect(formatPerQuestionClock(0)).toBe('00:00');
    expect(formatPerQuestionClock(56)).toBe('00:56');
    expect(formatPerQuestionClock(125)).toBe('02:05');

    const prefs = sanitizePerQuestionTimerConfig({
      enabled: true,
      defaultSec: 50,
      byCategory: { TWK: 45, TIU: 50, TKP: 40 },
    });
    const snap = buildSessionTimerConfig(prefs, getCategoriesForPracticeFilter('CAMPUR'));
    expect(snap.enabled).toBe(true);
    expect(snap.byCategory).toEqual({ TWK: 45, TIU: 50, TKP: 40 });

    const label = formatPerQuestionTimerSummary(snap, ['TWK', 'TIU', 'TKP'], (c) => c);
    expect(label).toBe('TWK 45d · TIU 50d · TKP 40d');
  });
});
