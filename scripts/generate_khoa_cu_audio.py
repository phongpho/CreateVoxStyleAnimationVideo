import asyncio
import json
import math
import re
import subprocess
from pathlib import Path

import edge_tts

VOICE = "vi-VN-NamMinhNeural"
DEFAULT_RATE = "+5%"
FPS = 30
TRANSITION_FRAMES = 12
LEAD_IN_FRAMES = 6
TAIL_FRAMES = 18
FINAL_TAIL_FRAMES = 30

PROJECT_ROOT = Path(r"D:\CreateVoxStyleVideo")
AUDIO_DIR = PROJECT_ROOT / "public" / "audio" / "khoa-cu"
TIMINGS_JSON_PATH = PROJECT_ROOT / "src" / "videos" / "khoa-cu" / "timings.json"
TIMINGS_TS_PATH = PROJECT_ROOT / "src" / "videos" / "khoa-cu" / "timings.ts"

SCENES = [
    {
        "id": "scene1",
        "filename": "scene1_hook.mp3",
        "surface": "archive",
        "text": "Bạn nghĩ thi đại học bây giờ đã gắt? Năm 1897, 10.000 sĩ tử đi thi, nhưng chỉ lấy đúng 80 người.",
    },
    {
        "id": "scene2",
        "filename": "scene2_timeline.mp3",
        "surface": "light",
        "text": "Đó là khoa cử phong kiến Việt Nam, kéo dài suốt 844 năm, từ 1075 thời Lý đến khoa thi cuối cùng năm 1919.",
    },
    {
        "id": "scene3",
        "filename": "scene3_leu_chong.mp3",
        "surface": "parchment",
        "text": "Mỗi thí sinh phải tự vác lều tre, chõng ngồi và cơm nắm vào trường thi kín, vượt qua ba cửa ải: thi Hương, thi Hội, rồi thi Đình.",
    },
    {
        "id": "scene4",
        "filename": "scene4_chong_gian_lan.mp3",
        "surface": "archive",
        "text": "Luật trường thi cực gắt: chỉ mặc áo đơn chống giấu phao, bài nộp bị rọc phách che tên. Ai mang tài liệu sẽ bị đóng gông một tháng, phạt 100 trượng và cấm thi vĩnh viễn.",
    },
    {
        "id": "scene5",
        "filename": "scene5_stats.mp3",
        "surface": "light",
        "text": "Khắc nghiệt tới mức gần chín thế kỷ, qua 185 khoa đại khoa, cả nước chỉ có 2.898 vị đại khoa, và vỏn vẹn 46 Trạng nguyên.",
    },
    {
        "id": "scene6",
        "filename": "scene6_bia_van_mieu.mp3",
        "surface": "parchment",
        "text": "Đổi lại, người đỗ được Vinh quy bái tổ và khắc tên lên 82 Bia Tiến sĩ Văn Miếu, nơi lưu câu nói bất hủ: Hiền tài là nguyên khí quốc gia.",
    },
]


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


async def synth_scene(scene: dict, out_path: Path) -> tuple[list[dict], str]:
    if out_path.exists() and out_path.stat().st_size > 5000:
        print(f"  reusing existing {out_path.name} ({out_path.stat().st_size} bytes)")
        return [], "reused"

    last_err = None
    for attempt in range(1, 7):
        rate = DEFAULT_RATE if attempt <= 2 else "+0%"
        audio_buf = bytearray()
        sentence_events: list[dict] = []
        try:
            communicate = edge_tts.Communicate(
                scene["text"], VOICE, rate=rate, boundary="SentenceBoundary"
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
                print(f"  saved {out_path.name} ({len(audio_buf)} bytes, rate={rate})")
                return sentence_events, rate
            raise RuntimeError(f"Audio buffer too small: {len(audio_buf)} bytes")
        except Exception as err:
            last_err = err
            if attempt < 6:
                wait_s = 1 + 2 * attempt  # 3, 5, 7, 9, 11
                print(
                    f"  attempt {attempt} failed (rate={rate}, {type(err).__name__}), retrying in {wait_s}s ..."
                )
                await asyncio.sleep(wait_s)
    raise RuntimeError(f"Failed to synthesize {scene['id']} after 6 attempts: {last_err}")


async def main() -> None:
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    TIMINGS_JSON_PATH.parent.mkdir(parents=True, exist_ok=True)

    scene_records = []
    all_captions = []
    cursor_frame = 0

    for idx, scene in enumerate(SCENES):
        out_path = AUDIO_DIR / scene["filename"]
        print(f"Synthesizing {scene['id']} -> {out_path.name} ...")
        sentence_events, used_rate = await synth_scene(scene, out_path)
        audio_sec = get_audio_duration(out_path)
        tail = FINAL_TAIL_FRAMES if idx == len(SCENES) - 1 else TAIL_FRAMES
        dur_frames = LEAD_IN_FRAMES + math.ceil(audio_sec * FPS) + tail
        start_frame = cursor_frame

        if sentence_events:
            raw_chunks = []
            for sev in sentence_events:
                sub_chunks = split_into_caption_chunks(sev["text"])
                total_chars = max(1, sum(len(c) for c in sub_chunks))
                t = sev["startSec"]
                span = max(0.2, sev["endSec"] - sev["startSec"])
                for sc in sub_chunks:
                    part_dur = span * (len(sc) / total_chars)
                    raw_chunks.append(
                        {"text": sc, "startSec": t, "endSec": t + part_dur}
                    )
                    t += part_dur
        else:
            sub_chunks = split_into_caption_chunks(scene["text"])
            total_chars = max(1, sum(len(c) for c in sub_chunks))
            t = 0.0
            raw_chunks = []
            for sc in sub_chunks:
                part_dur = audio_sec * (len(sc) / total_chars)
                raw_chunks.append({"text": sc, "startSec": t, "endSec": t + part_dur})
                t += part_dur

        scene_captions = []
        for c_idx, rc in enumerate(raw_chunks):
            c_start = start_frame + LEAD_IN_FRAMES + int(round(rc["startSec"] * FPS))
            if c_idx + 1 < len(raw_chunks):
                next_start = (
                    start_frame
                    + LEAD_IN_FRAMES
                    + int(round(raw_chunks[c_idx + 1]["startSec"] * FPS))
                )
                c_end = max(c_start + 8, next_start)
            else:
                c_end = (
                    start_frame + LEAD_IN_FRAMES + int(math.ceil(audio_sec * FPS)) + 6
                )
            entry = {
                "sceneId": scene["id"],
                "surface": scene["surface"],
                "text": rc["text"],
                "startFrame": c_start,
                "endFrame": c_end,
            }
            scene_captions.append(entry)
            all_captions.append(entry)

        scene_records.append(
            {
                "id": scene["id"],
                "audioFile": f"audio/khoa-cu/{scene['filename']}",
                "surface": scene["surface"],
                "text": scene["text"],
                "audioDurationSec": round(audio_sec, 3),
                "leadInFrames": LEAD_IN_FRAMES,
                "startFrame": start_frame,
                "durationInFrames": dur_frames,
            }
        )
        print(
            f"  duration={audio_sec:.2f}s | start={start_frame}f | len={dur_frames}f | captions={len(scene_captions)} | rate={used_rate}"
        )

        cursor_frame = start_frame + dur_frames - TRANSITION_FRAMES
        if idx < len(SCENES) - 1 and used_rate != "reused":
            await asyncio.sleep(3.0)

    total_frames = sum(s["durationInFrames"] for s in scene_records) - (
        len(scene_records) - 1
    ) * TRANSITION_FRAMES
    total_sec = total_frames / FPS

    payload = {
        "voice": VOICE,
        "rate": DEFAULT_RATE,
        "fps": FPS,
        "transitionFrames": TRANSITION_FRAMES,
        "leadInFrames": LEAD_IN_FRAMES,
        "totalDurationInFrames": total_frames,
        "totalDurationSec": round(total_sec, 2),
        "scenes": scene_records,
        "captions": all_captions,
    }

    json_text = json.dumps(payload, ensure_ascii=False, indent=2)
    TIMINGS_JSON_PATH.write_text(json_text, encoding="utf-8")
    TIMINGS_TS_PATH.write_text(
        f"export const TIMINGS = {json_text} as const;\n", encoding="utf-8"
    )
    print(f"\nSaved {TIMINGS_JSON_PATH} and {TIMINGS_TS_PATH}")
    print(f"Total video duration: {total_frames} frames ({total_sec:.2f}s @ {FPS}fps)")


if __name__ == "__main__":
    asyncio.run(main())
