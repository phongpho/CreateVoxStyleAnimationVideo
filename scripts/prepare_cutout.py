import argparse
from collections import deque
from pathlib import Path

from PIL import Image, ImageFilter


def add_sticker_rim(im: Image.Image, rim_px: int, color: tuple[int, int, int] = (250, 247, 240)) -> Image.Image:
    if rim_px <= 0:
        return im
    im = im.convert("RGBA")
    pad = rim_px + 4
    nw, nh = im.size[0] + pad * 2, im.size[1] + pad * 2
    padded = Image.new("RGBA", (nw, nh), (0, 0, 0, 0))
    padded.paste(im, (pad, pad))

    alpha = padded.split()[3]
    # Apply MaxFilter twice with smaller kernel for smoother rounded corners when rim >= 4
    if rim_px >= 4:
        r1 = rim_px // 2
        r2 = rim_px - r1
        dilated = alpha.filter(ImageFilter.MaxFilter(2 * r1 + 1)).filter(ImageFilter.MaxFilter(2 * r2 + 1))
    else:
        dilated = alpha.filter(ImageFilter.MaxFilter(2 * rim_px + 1))

    rim_alpha = dilated.point(lambda a: 255 if a >= 90 else 0)
    backing = Image.new("RGBA", (nw, nh), (*color, 0))
    backing.putalpha(rim_alpha)
    backing.alpha_composite(padded)

    bbox = backing.getbbox()
    if bbox:
        l, t, r, b = bbox
        crop_pad = 3
        backing = backing.crop((max(0, l - crop_pad), max(0, t - crop_pad), min(nw, r + crop_pad), min(nh, b + crop_pad)))
    return backing


def make_cutout(
    src_path: Path,
    dst_path: Path,
    max_size: int = 800,
    thresh: int = 238,
    feather: int = 205,
    sticker_rim: int = 0,
    skip_bg_strip: bool = False,
) -> None:
    im = Image.open(src_path).convert("RGBA")
    if not skip_bg_strip:
        im.thumbnail((max_size, max_size), Image.LANCZOS)
        px = im.load()
        w, h = im.size
        visited = bytearray(w * h)
        q: deque[tuple[int, int]] = deque()

        def is_bg(r: int, g: int, b: int) -> bool:
            return r >= feather and g >= feather and b >= feather and (max(r, g, b) - min(r, g, b)) <= 22

        for x in range(w):
            for y in (0, h - 1):
                r, g, b, _ = px[x, y]
                if is_bg(r, g, b):
                    idx = y * w + x
                    if not visited[idx]:
                        visited[idx] = 1
                        q.append((x, y))
        for y in range(h):
            for x in (0, w - 1):
                r, g, b, _ = px[x, y]
                if is_bg(r, g, b):
                    idx = y * w + x
                    if not visited[idx]:
                        visited[idx] = 1
                        q.append((x, y))

        while q:
            x, y = q.popleft()
            r, g, b, _ = px[x, y]
            lum = (r + g + b) / 3.0
            if lum >= thresh:
                px[x, y] = (r, g, b, 0)
            else:
                a = int(max(0, min(255, (thresh - lum) / max(1, thresh - feather) * 255)))
                px[x, y] = (r, g, b, a)
            for nx, ny in ((x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)):
                if 0 <= nx < w and 0 <= ny < h:
                    nidx = ny * w + nx
                    if not visited[nidx]:
                        nr, ng, nb, _ = px[nx, ny]
                        if is_bg(nr, ng, nb):
                            visited[nidx] = 1
                            q.append((nx, ny))

        bbox = im.getbbox()
        if bbox:
            l, t, r, b = bbox
            pad = 12
            im = im.crop((max(0, l - pad), max(0, t - pad), min(w, r + pad), min(h, b + pad)))

    if sticker_rim > 0:
        im = add_sticker_rim(im, sticker_rim)

    dst_path.parent.mkdir(parents=True, exist_ok=True)
    im.save(dst_path, "PNG", optimize=True)
    print(f"Saved transparent cutout {dst_path} ({im.size[0]}x{im.size[1]}, rim={sticker_rim}px)")


def main() -> None:
    parser = argparse.ArgumentParser(description="Remove solid white outer background into transparent PNG cutout.")
    parser.add_argument("--input", required=True, help="Source image path")
    parser.add_argument("--output", required=True, help="Output transparent PNG path")
    parser.add_argument("--max-size", type=int, default=800, help="Maximum edge size in pixels")
    parser.add_argument("--thresh", type=int, default=238, help="Luminance fully-transparent threshold")
    parser.add_argument("--feather", type=int, default=205, help="Luminance edge feather threshold")
    parser.add_argument("--sticker-rim", type=int, default=0, help="Pre-bake solid white paper rim width in pixels")
    parser.add_argument("--skip-bg-strip", action="store_true", help="Skip BFS white background stripping (for RGBA PNGs)")
    args = parser.parse_args()
    make_cutout(
        Path(args.input),
        Path(args.output),
        args.max_size,
        args.thresh,
        args.feather,
        args.sticker_rim,
        args.skip_bg_strip,
    )


if __name__ == "__main__":
    main()
