import { useState } from 'react';
import type { ExamCategory, PerQuestionTimerConfig } from '../types/question';
import {
  DEFAULT_CATEGORY_TIMER_SEC,
  MAX_QUESTION_TIMER_SEC,
  MIN_QUESTION_TIMER_SEC,
  TIMER_PRESET_SECS,
  clampQuestionTimerSec,
  getConfiguredSecForCategory,
} from '../utils/perQuestionTimer';
import { CATEGORY_META } from '../utils/scoring';

interface PerQuestionTimerSetupProps {
  value: PerQuestionTimerConfig;
  categories: ExamCategory[];
  onChange: (next: PerQuestionTimerConfig) => void;
  compact?: boolean;
  heading?: string;
}

export function PerQuestionTimerSetup({
  value,
  categories,
  onChange,
  compact = false,
  heading = 'Timer Target Per Soal',
}: PerQuestionTimerSetupProps) {
  const uniqueCategories = Array.from(new Set(categories));
  const activeCategories: ExamCategory[] =
    uniqueCategories.length > 0 ? uniqueCategories : ['TIU'];

  // Local text drafts so users can clear & type "50" without mid-keystroke clamping
  const [draftInputs, setDraftInputs] = useState<Partial<Record<ExamCategory, string>>>({});

  const handleToggle = (enabled: boolean) => {
    onChange({
      ...value,
      enabled,
    });
  };

  const handleSetCategorySec = (category: ExamCategory, nextSec: number) => {
    const clamped = clampQuestionTimerSec(
      nextSec,
      DEFAULT_CATEGORY_TIMER_SEC[category] ?? value.defaultSec
    );
    setDraftInputs((prev) => {
      if (!(category in prev)) return prev;
      const copy = { ...prev };
      delete copy[category];
      return copy;
    });
    onChange({
      ...value,
      enabled: true,
      defaultSec: activeCategories.length === 1 ? clamped : value.defaultSec,
      byCategory: {
        ...(value.byCategory ?? {}),
        [category]: clamped,
      },
    });
  };

  const handleApplyPresetToVisible = (presetSec: number) => {
    setDraftInputs({});
    const nextByCat: Partial<Record<ExamCategory, number>> = {
      ...(value.byCategory ?? {}),
    };
    for (const cat of activeCategories) {
      nextByCat[cat] = presetSec;
    }
    onChange({
      ...value,
      enabled: true,
      defaultSec: presetSec,
      byCategory: nextByCat,
    });
  };

  const handleResetDefaults = () => {
    setDraftInputs({});
    const nextByCat: Partial<Record<ExamCategory, number>> = {
      ...(value.byCategory ?? {}),
    };
    for (const cat of activeCategories) {
      nextByCat[cat] = DEFAULT_CATEGORY_TIMER_SEC[cat] ?? 50;
    }
    onChange({
      ...value,
      defaultSec: activeCategories.length === 1 ? (nextByCat[activeCategories[0]] ?? 50) : 50,
      byCategory: nextByCat,
    });
  };

  const commitDraft = (cat: ExamCategory) => {
    const raw = draftInputs[cat];
    if (raw === undefined) return;
    const parsed = parseInt(raw, 10);
    if (!Number.isNaN(parsed)) {
      handleSetCategorySec(cat, parsed);
    } else {
      setDraftInputs((prev) => {
        const copy = { ...prev };
        delete copy[cat];
        return copy;
      });
    }
  };

  const allMatchSec = activeCategories.every(
    (cat) =>
      getConfiguredSecForCategory(value, cat) ===
      getConfiguredSecForCategory(value, activeCategories[0])
  )
    ? getConfiguredSecForCategory(value, activeCategories[0])
    : null;

  return (
    <div
      className={`lu-pq-timer-setup ${compact ? 'is-compact' : ''} ${value.enabled ? 'is-enabled' : ''}`}
    >
      <div className="lu-pq-timer-head">
        <label className="lu-pq-timer-toggle">
          <input
            type="checkbox"
            checked={value.enabled}
            onChange={(e) => handleToggle(e.target.checked)}
          />
          <span className="lu-pq-timer-switch" aria-hidden="true" />
          <span className="lu-pq-timer-title-wrap">
            <span className="lu-pq-timer-title">{heading}</span>
            <span className="lu-pq-timer-desc">
              {value.enabled
                ? 'Merah jika lewat target · terjeda saat pindah soal & lanjut dari waktu terakhir saat kembali'
                : 'Atur target detik/soal per kategori (mis. TIU 50 detik/soal) untuk latihan maupun tryout'}
            </span>
          </span>
        </label>
        <span className={`tag tag-nowrap ${value.enabled ? 'tag-blue' : ''}`}>
          {value.enabled ? 'Aktif' : 'Nonaktif'}
        </span>
      </div>

      {value.enabled && (
        <div className="lu-pq-timer-body">
          <div className="lu-pq-timer-preset-row">
            <span className="lu-pq-timer-mini-label">
              {activeCategories.length > 1 ? 'Set semua:' : 'Preset cepat:'}
            </span>
            <div className="lu-pq-timer-presets" role="group" aria-label="Preset detik per soal">
              {TIMER_PRESET_SECS.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  className={`lu-pq-preset-btn mono ${allMatchSec === sec ? 'active' : ''}`}
                  aria-pressed={allMatchSec === sec}
                  onClick={() => handleApplyPresetToVisible(sec)}
                >
                  {sec}d
                </button>
              ))}
              <button
                type="button"
                className="lu-pq-preset-btn lu-pq-preset-reset"
                onClick={handleResetDefaults}
                title="Kembalikan ke rekomendasi standar tiap kategori"
              >
                Standar
              </button>
            </div>
          </div>

          <div className={`lu-pq-cat-grid ${activeCategories.length === 1 ? 'is-single' : ''}`}>
            {activeCategories.map((cat) => {
              const secVal = getConfiguredSecForCategory(value, cat);
              const displayValue = draftInputs[cat] ?? String(secVal);
              const meta = CATEGORY_META[cat];
              return (
                <div key={cat} className="lu-pq-cat-item">
                  <div className="lu-pq-cat-label">
                    <strong>{meta?.short ?? cat}</strong>
                    {!compact && meta?.label && meta.label !== meta.short && (
                      <span>{meta.label}</span>
                    )}
                  </div>
                  <div className="lu-pq-stepper">
                    <button
                      type="button"
                      className="lu-pq-step-btn"
                      aria-label={`Kurangi 5 detik untuk ${meta?.short ?? cat}`}
                      disabled={secVal <= MIN_QUESTION_TIMER_SEC}
                      onClick={() => handleSetCategorySec(cat, secVal - 5)}
                    >
                      −
                    </button>
                    <input
                      type="number"
                      inputMode="numeric"
                      className="lu-pq-input mono"
                      aria-label={`Target detik per soal untuk ${meta?.short ?? cat}`}
                      min={MIN_QUESTION_TIMER_SEC}
                      max={MAX_QUESTION_TIMER_SEC}
                      step={5}
                      value={displayValue}
                      onChange={(e) => {
                        const raw = e.target.value;
                        setDraftInputs((prev) => ({ ...prev, [cat]: raw }));
                        const parsed = parseInt(raw, 10);
                        if (
                          !Number.isNaN(parsed) &&
                          parsed >= MIN_QUESTION_TIMER_SEC &&
                          parsed <= MAX_QUESTION_TIMER_SEC
                        ) {
                          onChange({
                            ...value,
                            enabled: true,
                            defaultSec: activeCategories.length === 1 ? parsed : value.defaultSec,
                            byCategory: {
                              ...(value.byCategory ?? {}),
                              [cat]: parsed,
                            },
                          });
                        }
                      }}
                      onBlur={() => commitDraft(cat)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          commitDraft(cat);
                          (e.target as HTMLInputElement).blur();
                        }
                      }}
                    />
                    <span className="lu-pq-unit">dtk</span>
                    <button
                      type="button"
                      className="lu-pq-step-btn"
                      aria-label={`Tambah 5 detik untuk ${meta?.short ?? cat}`}
                      disabled={secVal >= MAX_QUESTION_TIMER_SEC}
                      onClick={() => handleSetCategorySec(cat, secVal + 5)}
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
