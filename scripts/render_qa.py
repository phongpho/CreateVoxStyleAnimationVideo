import argparse
import json
import math
import subprocess
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent


def render_still(comp_id: str, frame: int, out_path: Path, scale: float, timeout_ms: int) -> None:
    cmd = [
        "npx.cmd",
        "remotion",
        "still",
        comp_id,
        str(out_path),
        f"--frame={frame}",
        f"--scale={scale}",
        f"--timeout={timeout_ms}",
        "--quiet",
    ]
    subprocess.run(cmd, cwd=PROJECT_ROOT, check=True)


def stitch_sheet(image_paths: list[Path], out_path: Path) -> None:
    n = len(image_paths)
    if n == 0:
        return
    cols = min(3, n)
    rows = math.ceil(n / cols)
    inputs: list[str] = []
    for p in image_paths:
        inputs.extend(["-i", str(p)])

    # Pad row if not full multiple of cols using nullsrc/black copy? Simple hstack/vstack for exact 6 or <=3
    if rows == 1:
        filter_str = f"hstack=inputs={n}[out]"
    elif n == cols * rows:
        row_exprs = []
        for r in range(rows):
            idxs = "".join(f"[{r * cols + c}:v]" for c in range(cols))
            row_exprs.append(f"{idxs}hstack=inputs={cols}[row{r}]")
        stack_in = "".join(f"[row{r}]" for r in range(rows))
        filter_str = ";".join(row_exprs) + f";{stack_in}vstack=inputs={rows}[out]"
    else:
        from PIL import Image

        cols = 4 if n in (4, 7, 8) else min(3, n)
        rows = math.ceil(n / cols)
        imgs = [Image.open(p).convert("RGB") for p in image_paths]
        cell_w = max(im.width for im in imgs)
        cell_h = max(im.height for im in imgs)
        canvas = Image.new("RGB", (cols * cell_w, rows * cell_h), (24, 21, 18))
        for idx, im in enumerate(imgs):
            r, c = divmod(idx, cols)
            x = c * cell_w + (cell_w - im.width) // 2
            y = r * cell_h + (cell_h - im.height) // 2
            canvas.paste(im, (x, y))
        canvas.save(out_path, "PNG")
        print(f"Saved contact sheet: {out_path.relative_to(PROJECT_ROOT)}")
        return

    cmd = ["ffmpeg", "-y", "-v", "error", *inputs, "-filter_complex", filter_str, "-map", "[out]", str(out_path)]
    subprocess.run(cmd, check=True)
    print(f"Saved contact sheet: {out_path.relative_to(PROJECT_ROOT)}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Render early + climax QA stills and contact sheets.")
    parser.add_argument("--project", required=True, help="Project slug inside src/projects/<slug>/")
    parser.add_argument("--comp", required=True, help="Remotion composition ID")
    parser.add_argument("--tag", default="latest", help="Subfolder name under out/<slug>/stills/<tag>/")
    parser.add_argument("--scale", type=float, default=0.5, help="Render scale for diagnostic stills")
    parser.add_argument("--timeout", type=int, default=60000, help="Remotion render timeout in ms")
    args = parser.parse_args()

    timings_path = PROJECT_ROOT / "src" / "projects" / args.project / "timings.json"
    if not timings_path.exists():
        raise FileNotFoundError(f"Missing timings file: {timings_path}")

    timings = json.loads(timings_path.read_text(encoding="utf-8"))
    out_dir = PROJECT_ROOT / "out" / args.project / "stills" / args.tag
    out_dir.mkdir(parents=True, exist_ok=True)

    early_paths: list[Path] = []
    climax_paths: list[Path] = []

    for idx, scene in enumerate(timings["scenes"], start=1):
        start = int(scene["startFrame"])
        dur = int(scene["durationInFrames"])
        early_f = start + 18
        climax_f = start + round(dur * 0.85)

        e_path = out_dir / f"s{idx}_early.png"
        c_path = out_dir / f"s{idx}_climax.png"

        print(f"Rendering scene {idx} early frame {early_f} ...", flush=True)
        render_still(args.comp, early_f, e_path, args.scale, args.timeout)
        early_paths.append(e_path)

        print(f"Rendering scene {idx} climax frame {climax_f} ...", flush=True)
        render_still(args.comp, climax_f, c_path, args.scale, args.timeout)
        climax_paths.append(c_path)

    stitch_sheet(early_paths, out_dir / "early_sheet.png")
    stitch_sheet(climax_paths, out_dir / "climax_sheet.png")
    print(f"QA complete in {out_dir.relative_to(PROJECT_ROOT)}")


if __name__ == "__main__":
    main()
