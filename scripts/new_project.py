import argparse
import json
import re
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent


def sanitize_slug(raw: str) -> str:
    slug = raw.strip().lower()
    slug = re.sub(r"[^a-z0-9-]+", "-", slug)
    slug = re.sub(r"-+", "-", slug).strip("-")
    if not slug:
        raise ValueError(f"Invalid project slug: {raw!r}")
    return slug


def main() -> None:
    parser = argparse.ArgumentParser(description="Scaffold a new Vox video project folder.")
    parser.add_argument("slug", help="Project slug, e.g. 02-tien-giay-1396")
    parser.add_argument("--title", default="", help="Human-readable video title")
    parser.add_argument("--voice", default="vi-VN-NamMinhNeural", help="edge-tts voice name")
    parser.add_argument("--aspect", default="9:16", choices=["9:16", "16:9"], help="Video aspect ratio")
    args = parser.parse_args()

    slug = sanitize_slug(args.slug)
    title = args.title or slug

    dirs = [
        PROJECT_ROOT / "projects" / slug,
        PROJECT_ROOT / "public" / "projects" / slug / "images",
        PROJECT_ROOT / "public" / "projects" / slug / "audio",
        PROJECT_ROOT / "src" / "projects" / slug,
        PROJECT_ROOT / "out" / slug / "drafts",
        PROJECT_ROOT / "out" / slug / "stills",
        PROJECT_ROOT / "out" / slug / "final",
    ]
    for d in dirs:
        d.mkdir(parents=True, exist_ok=True)

    brief_path = PROJECT_ROOT / "projects" / slug / "brief.md"
    if not brief_path.exists():
        brief_path.write_text(
            f"# {title}\n\n"
            f"- **Slug**: `{slug}`\n"
            f"- **Aspect**: `{args.aspect}` (`30 fps`)\n"
            f"- **Voice**: `{args.voice}`\n"
            f"- **Canvas**: Unified `parchment` (`shared/textures/parchment.jpg`)\n\n"
            f"## Nguồn tham khảo chính thống\n\n"
            f"- (Điền nguồn kiểm chứng tại đây)\n\n"
            f"## Bảng phân cảnh\n\n"
            f"| Cảnh | Thời lượng | Hình ảnh & Đạo cụ | Chuyển động Vox | SFX |\n"
            f"|---|---|---|---|---|\n"
            f"| `scene1` | ~8s | | `PaperRipReveal` | `paper-rip.wav` |\n",
            encoding="utf-8",
        )

    script_path = PROJECT_ROOT / "projects" / slug / "script.json"
    if not script_path.exists():
        template = {
            "slug": slug,
            "title": title,
            "voice": args.voice,
            "rate": "+5%",
            "fps": 30,
            "transitionFrames": 12,
            "leadInFrames": 6,
            "tailFrames": 18,
            "finalTailFrames": 30,
            "scenes": [
                {
                    "id": "scene1",
                    "filename": "scene1_hook.mp3",
                    "text": "Câu mở đầu gây tò mò cho người xem...",
                }
            ],
        }
        script_path.write_text(
            json.dumps(template, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )

    print(f"Scaffolded project '{slug}' successfully:")
    for d in dirs:
        print(f"  + {d.relative_to(PROJECT_ROOT)}")
    print(f"  + {brief_path.relative_to(PROJECT_ROOT)}")
    print(f"  + {script_path.relative_to(PROJECT_ROOT)}")


if __name__ == "__main__":
    main()
