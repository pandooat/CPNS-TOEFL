#!/usr/bin/env python3
"""
Generate studio-grade ETS TOEFL ITP Listening MP3 audio files using Microsoft Azure Neural TTS (edge-tts)
and ffmpeg loudness normalization (-16 LUFS, 44.1 kHz mono, 48 kbps).

Outputs:
  - public/audio/toefl/<questionId>.mp3 (60 tracks across Sessions 1, 2, 3)
  - src/data/toeflAudioManifest.ts (duration + exact per-speaker cue timestamps)
"""

import asyncio
import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path
from typing import Any

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
CACHE_DIR = ROOT / ".cache" / "toefl-tts"
OUT_AUDIO_DIR = ROOT / "public" / "audio" / "toefl"
MANIFEST_TS = ROOT / "src" / "data" / "toeflAudioManifest.ts"

# Authentic North American (en-US) ETS TOEFL ITP voice cast
VOICE_MAP: dict[str, tuple[str, str]] = {
    "man": ("en-US-AndrewNeural", "-3%"),
    "woman": ("en-US-AriaNeural", "-3%"),
    "narrator": ("en-US-BrianNeural", "-5%"),
    "professor": ("en-US-AndrewNeural", "-4%"),
    "student": ("en-US-AriaNeural", "-3%"),
}

SPEAKER_RE = re.compile(r"^(Man|Woman|Narrator|Professor|Student):\s*(.+)$", re.IGNORECASE)

LEAD_IN_SEC = 0.15
TURN_GAP_SEC = 0.45
NARRATOR_GAP_SEC = 0.75
TAIL_PAD_SEC = 0.25


def extract_listening_questions() -> list[dict[str, Any]]:
    """Use tsx to accurately load TOEFL_STARTER_QUESTIONS from TypeScript sources."""
    node_code = (
        "import { TOEFL_STARTER_QUESTIONS } from './src/data/toeflQuestions.ts';"
        "const list = TOEFL_STARTER_QUESTIONS"
        ".filter(q => q.audioScript && q.audioScript.trim().length > 0)"
        ".map(q => ({ id: q.id, toeflPart: q.toeflPart || '', audioScript: q.audioScript }));"
        "process.stdout.write(JSON.stringify(list));"
    )
    proc = subprocess.run(
        ["npx.cmd" if os.name == "nt" else "npx", "--yes", "tsx", "-e", node_code],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    return json.loads(proc.stdout)


def parse_script_lines(script: str) -> list[dict[str, str]]:
    parsed: list[dict[str, str]] = []
    for raw in script.splitlines():
        line = raw.strip()
        if not line:
            continue
        m = SPEAKER_RE.match(line)
        if m:
            speaker = m.group(1).capitalize()
            text = m.group(2).strip()
        else:
            speaker = "Narrator"
            text = line
        parsed.append({"speaker": speaker, "text": text})
    return parsed


def ffprobe_duration(path: Path) -> float:
    proc = subprocess.run(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        capture_output=True,
        text=True,
        check=True,
    )
    return float(proc.stdout.strip())


def segment_cache_path(speaker: str, text: str) -> Path:
    voice, rate = VOICE_MAP.get(speaker.lower(), VOICE_MAP["narrator"])
    key = hashlib.sha256(f"{voice}|{rate}|{text}".encode("utf-8")).hexdigest()[:20]
    return CACHE_DIR / f"{speaker.lower()}_{key}.mp3"


async def synthesize_segment(speaker: str, text: str, sem: asyncio.Semaphore) -> Path:
    out_path = segment_cache_path(speaker, text)
    if out_path.exists() and out_path.stat().st_size > 1000:
        return out_path

    voice, rate = VOICE_MAP.get(speaker.lower(), VOICE_MAP["narrator"])
    async with sem:
        last_err: Exception | None = None
        for attempt in range(4):
            try:
                tmp_path = out_path.with_suffix(".tmp.mp3")
                communicate = edge_tts.Communicate(text=text, voice=voice, rate=rate)
                await communicate.save(str(tmp_path))
                if tmp_path.exists() and tmp_path.stat().st_size > 500:
                    tmp_path.replace(out_path)
                    return out_path
            except Exception as exc:  # noqa: BLE001
                last_err = exc
                await asyncio.sleep(1.0 + attempt * 1.2)
        raise RuntimeError(f"Failed to synthesize ({speaker}): {text[:50]} -> {last_err}")


def stitch_question_audio(
    question_id: str,
    turns: list[tuple[str, Path, float]],
    out_mp3: Path,
) -> tuple[float, list[dict[str, Any]]]:
    """
    Concatenate turn segments with authentic ETS silence pauses and normalize loudness to -16 LUFS.
    Returns (finalDurationSec, cues).
    """
    inputs: list[str] = []
    filter_parts: list[str] = []
    concat_refs: list[str] = []

    cursor = 0.0
    cues: list[dict[str, Any]] = []

    # 1. Clean lead-in silence
    filter_parts.append(
        f"aevalsrc=0:channel_layout=mono:sample_rate=44100:duration={LEAD_IN_SEC:.3f}[s_lead]"
    )
    concat_refs.append("[s_lead]")
    cursor += LEAD_IN_SEC

    for idx, (speaker, seg_path, seg_dur) in enumerate(turns):
        if idx > 0:
            gap = NARRATOR_GAP_SEC if speaker.lower() == "narrator" else TURN_GAP_SEC
            filter_parts.append(
                f"aevalsrc=0:channel_layout=mono:sample_rate=44100:duration={gap:.3f}[s_gap_{idx}]"
            )
            concat_refs.append(f"[s_gap_{idx}]")
            cursor += gap

        inputs.extend(["-i", str(seg_path)])
        filter_parts.append(
            f"[{idx}:a]aresample=44100,aformat=channel_layouts=mono[a_{idx}]"
        )
        concat_refs.append(f"[a_{idx}]")

        start_sec = round(cursor, 2)
        cursor += seg_dur
        end_sec = round(cursor, 2)
        cues.append({"speaker": speaker, "startSec": start_sec, "endSec": end_sec})

    # Trailing silence pad
    filter_parts.append(
        f"aevalsrc=0:channel_layout=mono:sample_rate=44100:duration={TAIL_PAD_SEC:.3f}[s_tail]"
    )
    concat_refs.append("[s_tail]")

    n_segments = len(concat_refs)
    filter_parts.append(
        f"{''.join(concat_refs)}concat=n={n_segments}:v=0:a=1,"
        f"highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=7[out]"
    )
    filter_complex = ";".join(filter_parts)

    tmp_out = out_mp3.with_suffix(".tmp.mp3")
    cmd = [
        "ffmpeg",
        "-y",
        "-hide_banner",
        "-loglevel",
        "error",
        *inputs,
        "-filter_complex",
        filter_complex,
        "-map",
        "[out]",
        "-ar",
        "44100",
        "-ac",
        "1",
        "-c:a",
        "libmp3lame",
        "-b:a",
        "48k",
        str(tmp_out),
    ]
    subprocess.run(cmd, check=True)
    tmp_out.replace(out_mp3)

    final_dur = round(ffprobe_duration(out_mp3), 2)
    return final_dur, cues


def write_manifest_ts(manifest: dict[str, dict[str, Any]]) -> None:
    lines = [
        "// Auto-generated by scripts/generate_toefl_audio.py — do not edit manually.",
        "export interface ToeflAudioCue {",
        "  speaker: string;",
        "  startSec: number;",
        "  endSec: number;",
        "}",
        "",
        "export interface ToeflAudioManifestEntry {",
        "  url: string;",
        "  durationSec: number;",
        "  cues: ToeflAudioCue[];",
        "}",
        "",
        f"export const TOEFL_AUDIO_MANIFEST: Record<string, ToeflAudioManifestEntry> = {json.dumps(manifest, indent=2)};",
        "",
    ]
    MANIFEST_TS.write_text("\n".join(lines), encoding="utf-8")


async def main() -> None:
    CACHE_DIR.mkdir(parents=True, exist_ok=True)
    OUT_AUDIO_DIR.mkdir(parents=True, exist_ok=True)

    questions = extract_listening_questions()
    print(f"Found {len(questions)} TOEFL Listening questions.")

    # Collect unique (speaker, text) segments across all 60 questions
    unique_segments: dict[tuple[str, str], None] = {}
    parsed_by_qid: dict[str, list[dict[str, str]]] = {}
    for q in questions:
        lines = parse_script_lines(q["audioScript"])
        parsed_by_qid[q["id"]] = lines
        for item in lines:
            unique_segments[(item["speaker"], item["text"])] = None

    print(f"Synthesizing {len(unique_segments)} unique dialogue segments via edge-tts...")
    sem = asyncio.Semaphore(5)
    tasks = [
        synthesize_segment(speaker, text, sem)
        for (speaker, text) in unique_segments.keys()
    ]
    seg_paths = await asyncio.gather(*tasks)
    seg_map = dict(zip(unique_segments.keys(), seg_paths))

    # Measure segment durations once
    seg_durations: dict[Path, float] = {}
    for path in set(seg_paths):
        seg_durations[path] = ffprobe_duration(path)

    manifest: dict[str, dict[str, Any]] = {}
    total_bytes = 0
    for idx, q in enumerate(questions, start=1):
        qid = q["id"]
        lines = parsed_by_qid[qid]
        turns = [
            (item["speaker"], seg_map[(item["speaker"], item["text"])], seg_durations[seg_map[(item["speaker"], item["text"])]])
            for item in lines
        ]
        out_mp3 = OUT_AUDIO_DIR / f"{qid}.mp3"
        final_dur, cues = stitch_question_audio(qid, turns, out_mp3)
        size = out_mp3.stat().st_size
        total_bytes += size
        manifest[qid] = {
            "url": f"/audio/toefl/{qid}.mp3",
            "durationSec": final_dur,
            "cues": cues,
        }
        if idx % 10 == 0 or idx == len(questions):
            print(f"  Stitched {idx}/{len(questions)} -> {qid}.mp3 ({final_dur:.1f}s, {size/1024:.1f} KB)")

    write_manifest_ts(manifest)
    print(
        f"Done! Generated {len(manifest)} studio MP3 files "
        f"(total {total_bytes / (1024 * 1024):.2f} MB) and wrote {MANIFEST_TS.relative_to(ROOT)}."
    )


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        sys.exit(130)
