import argparse
import asyncio
import json
import math
import re
import subprocess
from pathlib import Path

import edge_tts

PROJECT_ROOT = Path(__file__).resolve().parent.parent


def get_audio_duration(path: Path) -> float:
    result = subprocess.run(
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
    return float(result.stdout.strip())


def split_into_caption_chunks(text: str, max_words: int = 6) -> list[str]:
    parts = [p.strip() for p in re.split(r"(?<=[,.:;?!])\s+", text.strip()) if p.strip()]
    chunks: list[str] = []
    for part in parts:
        words = part.split()
        if len(words) <= max_words:
            chunks.append(part)
        else:
            num_chunks = math.ceil(len(words) / max_words)
            size = math.ceil(len(words) / num_chunks)
            for i in range(0, len(words), size):
                chunk = " ".join(words[i : i + size]).strip()
                if chunk:
                    chunks.append(chunk)
    return chunks


async def synth_scene(scene: dict, out_path: Path, voice: str, default_rate: str) -> tuple[list[dict], str]:
    if out_path.exists() and out_path.stat().st_size > 5000:
        print(f"  reusing existing {out_path.name} ({out_path.stat().st_size} bytes)", flush=True)
        return [], "reused"

    last_err = None
    for attempt in range(1, 7):
        rate = default_rate if attempt <= 2 else "+0%"
        audio_buf = bytearray()
        sentence_events: list[dict] = []
        try:
            communicate = edge_tts.Communicate(
                scene["text"], voice, rate=rate, boundary="SentenceBoundary"
            )
            async for chunk in communicate.stream():
                ctype = chunk["type"]
                if ctype == "audio":
                    audio_buf.extend(chunk["data"])
                elif ctype == "SentenceBoundary":
                    start_sec = chunk["offset"] / 10_000_000
                    dur_sec = chunk["duration"] / 10_000_000
                    sentence_events.append(
                        {
                            "text": chunk["text"],
                            "startSec": start_sec,
                            "endSec": start_sec + dur_sec,
                        }
                    )
            if len(audio_buf) > 5000:
                out_path.write_bytes(bytes(audio_buf))
                print(f"  saved {out_path.name} ({len(audio_buf)} bytes, rate={rate})", flush=True)
                return sentence_events, rate
            raise RuntimeError(f"Audio buffer too small: {len(audio_buf)} bytes")
        except Exception as err:
            last_err = err
            if attempt < 6:
                wait_s = 1 + 2 * attempt
                print(
                    f"  attempt {attempt} failed (rate={rate}, {type(err).__name__}), retrying in {wait_s}s ...",
                    flush=True,
                )
                await asyncio.sleep(wait_s)
    raise RuntimeError(f"Failed to synthesize {scene['id']} after 6 attempts: {last_err}")


async def run(slug: str) -> None:
    script_path = PROJECT_ROOT / "projects" / slug / "script.json"
    if not script_path.exists():
        raise FileNotFoundError(f"Missing script file: {script_path}")

    cfg = json.loads(script_path.read_text(encoding="utf-8"))
    voice = cfg.get("voice", "vi-VN-NamMinhNeural")
    default_rate = cfg.get("rate", "+5%")
    fps = int(cfg.get("fps", 30))
    transition_frames = int(cfg.get("transitionFrames", 12))
    lead_in_frames = int(cfg.get("leadInFrames", 6))
    tail_frames = int(cfg.get("tailFrames", 18))
    final_tail_frames = int(cfg.get("finalTailFrames", 30))
    scenes = cfg["scenes"]

    audio_dir = PROJECT_ROOT / "public" / "projects" / slug / "audio"
    src_dir = PROJECT_ROOT / "src" / "projects" / slug
    audio_dir.mkdir(parents=True, exist_ok=True)
    src_dir.mkdir(parents=True, exist_ok=True)

    scene_records = []
    all_captions = []
    cursor_frame = 0

    for idx, scene in enumerate(scenes):
        out_path = audio_dir / scene["filename"]
        print(f"Processing {scene['id']} -> {out_path.name} ...", flush=True)
        sentence_events, used_rate = await synth_scene(scene, out_path, voice, default_rate)
        audio_sec = get_audio_duration(out_path)
        tail = final_tail_frames if idx == len(scenes) - 1 else tail_frames
        dur_frames = lead_in_frames + math.ceil(audio_sec * fps) + tail
        start_frame = cursor_frame

        raw_chunks = []
        if sentence_events:
            for sev in sentence_events:
                sub_chunks = split_into_caption_chunks(sev["text"])
                total_chars = max(1, sum(len(c) for c in sub_chunks))
                t = sev["startSec"]
                span = max(0.2, sev["endSec"] - sev["startSec"])
                for sc in sub_chunks:
                    part_dur = span * (len(sc) / total_chars)
                    raw_chunks.append({"text": sc, "startSec": t, "endSec": t + part_dur})
                    t += part_dur
        else:
            sub_chunks = split_into_caption_chunks(scene["text"])
            total_chars = max(1, sum(len(c) for c in sub_chunks))
            t = 0.0
            for sc in sub_chunks:
                part_dur = audio_sec * (len(sc) / total_chars)
                raw_chunks.append({"text": sc, "startSec": t, "endSec": t + part_dur})
                t += part_dur

        for c_idx, rc in enumerate(raw_chunks):
            c_start = start_frame + lead_in_frames + int(round(rc["startSec"] * fps))
            if c_idx + 1 < len(raw_chunks):
                next_start = start_frame + lead_in_frames + int(round(raw_chunks[c_idx + 1]["startSec"] * fps))
                c_end = max(c_start + 8, next_start)
            else:
                c_end = start_frame + lead_in_frames + int(math.ceil(audio_sec * fps)) + 6
            all_captions.append(
                {
                    "sceneId": scene["id"],
                    "surface": "parchment",
                    "text": rc["text"],
                    "startFrame": c_start,
                    "endFrame": c_end,
                }
            )

        scene_records.append(
            {
                "id": scene["id"],
                "audioFile": f"projects/{slug}/audio/{scene['filename']}",
                "surface": "parchment",
                "text": scene["text"],
                "audioDurationSec": round(audio_sec, 3),
                "leadInFrames": lead_in_frames,
                "startFrame": start_frame,
                "durationInFrames": dur_frames,
            }
        )
        print(
            f"  duration={audio_sec:.2f}s | start={start_frame}f | len={dur_frames}f | rate={used_rate}",
            flush=True,
        )
        cursor_frame = start_frame + dur_frames - transition_frames
        if idx < len(scenes) - 1 and used_rate != "reused":
            await asyncio.sleep(3.0)

    total_frames = sum(s["durationInFrames"] for s in scene_records) - (
        len(scene_records) - 1
    ) * transition_frames
    payload = {
        "projectSlug": slug,
        "voice": voice,
        "rate": default_rate,
        "fps": fps,
        "transitionFrames": transition_frames,
        "leadInFrames": lead_in_frames,
        "totalDurationInFrames": total_frames,
        "totalDurationSec": round(total_frames / fps, 2),
        "scenes": scene_records,
        "captions": all_captions,
    }

    json_text = json.dumps(payload, ensure_ascii=False, indent=2)
    (src_dir / "timings.json").write_text(json_text, encoding="utf-8")
    (src_dir / "timings.ts").write_text(
        f"export const TIMINGS = {json_text} as const;\n", encoding="utf-8"
    )
    print(f"\nSaved timings.json and timings.ts in src/projects/{slug}/")
    print(f"Total video duration: {total_frames} frames ({total_frames / fps:.2f}s @ {fps}fps)")


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate edge-tts voiceover and timings for a project.")
    parser.add_argument("--project", required=True, help="Project slug inside projects/<slug>/")
    args = parser.parse_args()
    asyncio.run(run(args.project))


if __name__ == "__main__":
    main()
