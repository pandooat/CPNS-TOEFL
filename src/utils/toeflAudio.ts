import {
  TOEFL_AUDIO_MANIFEST,
  type ToeflAudioCue,
  type ToeflAudioManifestEntry,
} from '../data/toeflAudioManifest';

export interface ParsedTranscriptLine {
  speaker: string;
  text: string;
  hasLabel: boolean;
}

const SPEAKER_LINE_RE = /^(Man|Woman|Narrator|Professor|Student):\s*(.+)$/i;

/**
 * Parse a TOEFL Listening script into clean speaker-labelled lines.
 * Shared across live audio playback, live transcript card, and post-exam review card.
 */
export function parseAudioScriptLines(script: string): ParsedTranscriptLine[] {
  return script
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((rawLine) => {
      const match = rawLine.match(SPEAKER_LINE_RE);
      if (match) {
        const speaker = match[1].charAt(0).toUpperCase() + match[1].slice(1).toLowerCase();
        return {
          speaker,
          text: match[2].trim(),
          hasLabel: true,
        };
      }
      return {
        speaker: 'Narrator',
        text: rawLine,
        hasLabel: false,
      };
    });
}

/**
 * Look up the pre-rendered ETS studio neural MP3 entry for a question ID.
 */
export function getToeflAudioEntry(questionId: string): ToeflAudioManifestEntry | null {
  return TOEFL_AUDIO_MANIFEST[questionId] ?? null;
}

/**
 * Resolve which speaker is currently talking at `currentSec` using manifest cue timestamps.
 */
export function findActiveSpeakerAtTime(cues: ToeflAudioCue[], currentSec: number): string {
  if (cues.length === 0) return 'Narrator';
  for (const cue of cues) {
    if (currentSec >= cue.startSec && currentSec <= cue.endSec + 0.12) {
      return cue.speaker;
    }
  }
  // During inter-turn silence pauses, display the upcoming speaker if before the next cue
  const upcoming = cues.find((c) => currentSec < c.startSec);
  if (upcoming) return upcoming.speaker;
  return cues[cues.length - 1].speaker;
}

/**
 * Format seconds as mm:ss for the HTML5 TOEFL audio player timeline.
 */
export function formatAudioClock(seconds: number): string {
  const safe = Number.isFinite(seconds) && seconds > 0 ? Math.floor(seconds) : 0;
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export interface FallbackSpeechVoiceSet {
  man: SpeechSynthesisVoice | null;
  woman: SpeechSynthesisVoice | null;
  narrator: SpeechSynthesisVoice | null;
}

const FEMALE_NAME_RE =
  /\b(aria|ava|jenny|samantha|victoria|zira|susan|emma|allison|karen|moira|tessa|female|woman)\b/i;
const MALE_NAME_RE =
  /\b(andrew|brian|guy|christopher|david|mark|alex|daniel|fred|aaron|eric|male|man)\b/i;
const HIGH_QUALITY_NAME_RE = /\b(natural|neural|google us english|samantha|alex|enhanced|premium)\b/i;

function scoreEnUsVoice(v: SpeechSynthesisVoice): number {
  let score = 0;
  const lang = v.lang.toLowerCase();
  if (lang === 'en-us' || lang === 'en_us') score += 40;
  else if (lang.startsWith('en-ca') || lang.startsWith('en-gb')) score += 20;
  else if (lang.startsWith('en')) score += 10;
  else return -1;

  if (HIGH_QUALITY_NAME_RE.test(v.name)) score += 30;
  if (!v.localService) score += 10; // Cloud neural voices on Chrome/Edge tend to be clearer
  return score;
}

/**
 * Select distinct, highest-clarity en-US voices for Man, Woman, and Narrator
 * when falling back to Web Speech API (for custom imported questions without MP3).
 */
export function selectBestSpeechVoices(voices: SpeechSynthesisVoice[]): FallbackSpeechVoiceSet {
  const ranked = voices
    .map((v) => ({ v, score: scoreEnUsVoice(v) }))
    .filter((item) => item.score >= 0)
    .sort((a, b) => b.score - a.score)
    .map((item) => item.v);

  if (ranked.length === 0) {
    return { man: null, woman: null, narrator: null };
  }

  const woman = ranked.find((v) => FEMALE_NAME_RE.test(v.name)) ?? ranked[0];
  const man =
    ranked.find((v) => MALE_NAME_RE.test(v.name) && v.name !== woman.name) ??
    ranked.find((v) => v.name !== woman.name) ??
    ranked[0];
  const narrator =
    ranked.find((v) => v.name !== woman.name && v.name !== man.name) ??
    man ??
    ranked[0];

  return { man, woman, narrator };
}
