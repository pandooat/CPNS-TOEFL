import { describe, expect, it } from 'vitest';
import { TOEFL_STARTER_QUESTIONS } from '../data/toeflQuestions';
import {
  findActiveSpeakerAtTime,
  formatAudioClock,
  getToeflAudioEntry,
  parseAudioScriptLines,
  selectBestSpeechVoices,
} from './toeflAudio';

describe('toeflAudio utilities & studio manifest', () => {
  it('provides a studio MP3 manifest entry with valid duration and cues for all 80 TOEFL Listening questions (Sesi 1-4)', () => {
    const listeningQuestions = TOEFL_STARTER_QUESTIONS.filter(
      (q) => q.category === 'TOEFL_LISTENING' && Boolean(q.audioScript)
    );
    expect(listeningQuestions.length).toBe(80);

    for (const q of listeningQuestions) {
      const entry = getToeflAudioEntry(q.id);
      expect(entry, `Missing audio manifest entry for ${q.id}`).not.toBeNull();
      expect(entry!.url).toBe(`/audio/toefl/${q.id}.mp3`);
      expect(entry!.durationSec).toBeGreaterThan(3);
      expect(entry!.cues.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('parses speaker-labelled lines and plain lines cleanly', () => {
    const lines = parseAudioScriptLines(
      'Man: Are we still having the seminar?\nWoman: They had to call it off.\nUnlabelled closing prompt'
    );
    expect(lines).toEqual([
      { speaker: 'Man', text: 'Are we still having the seminar?', hasLabel: true },
      { speaker: 'Woman', text: 'They had to call it off.', hasLabel: true },
      { speaker: 'Narrator', text: 'Unlabelled closing prompt', hasLabel: false },
    ]);
  });

  it('resolves active speaker accurately across turn timestamps and pauses', () => {
    const cues = [
      { speaker: 'Man', startSec: 0.15, endSec: 3.1 },
      { speaker: 'Woman', startSec: 3.55, endSec: 7.2 },
      { speaker: 'Narrator', startSec: 7.95, endSec: 10.1 },
    ];
    expect(findActiveSpeakerAtTime(cues, 0.05)).toBe('Man');
    expect(findActiveSpeakerAtTime(cues, 1.8)).toBe('Man');
    expect(findActiveSpeakerAtTime(cues, 3.35)).toBe('Woman');
    expect(findActiveSpeakerAtTime(cues, 6.0)).toBe('Woman');
    expect(findActiveSpeakerAtTime(cues, 8.5)).toBe('Narrator');
    expect(findActiveSpeakerAtTime(cues, 12.0)).toBe('Narrator');
  });

  it('formats audio clocks as mm:ss', () => {
    expect(formatAudioClock(0)).toBe('00:00');
    expect(formatAudioClock(9.7)).toBe('00:09');
    expect(formatAudioClock(75.2)).toBe('01:15');
    expect(formatAudioClock(Number.NaN)).toBe('00:00');
  });

  it('selects distinct natural en-US voices for fallback speech synthesis', () => {
    const mockVoices = [
      { name: 'Google Bahasa Indonesia', lang: 'id-ID', localService: false },
      { name: 'Microsoft Aria Online (Natural)', lang: 'en-US', localService: false },
      { name: 'Microsoft Andrew Online (Natural)', lang: 'en-US', localService: false },
      { name: 'Microsoft Brian Online (Natural)', lang: 'en-US', localService: false },
    ] as unknown as SpeechSynthesisVoice[];

    const picked = selectBestSpeechVoices(mockVoices);
    expect(picked.woman?.name).toContain('Aria');
    expect(picked.man?.name).toContain('Andrew');
    expect(picked.narrator?.name).toContain('Brian');
  });
});
