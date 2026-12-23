import hashlib
import json
import re
import urllib.request
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent
FONTS_DIR = PROJECT_ROOT / "public" / "shared" / "fonts"
MANIFEST_PATH = PROJECT_ROOT / "src" / "style" / "localFontsManifest.ts"

USER_AGENT = (
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36"
)

CSS_URLS = [
    ("Oswald", "https://fonts.googleapis.com/css2?family=Oswald:wght@600;700&display=swap"),
    (
        "Playfair Display",
        "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;1,700;1,800&display=swap",
    ),
    (
        "IBM Plex Mono",
        "https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600;700&display=swap",
    ),
    (
        "Be Vietnam Pro",
        "https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;700;800&display=swap",
    ),
]

ALLOWED_SUBSETS = {"vietnamese", "latin-ext", "latin"}


def fetch_bytes(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return resp.read()


def main() -> None:
    FONTS_DIR.mkdir(parents=True, exist_ok=True)
    url_to_file: dict[str, str] = {}
    entries: list[dict[str, str]] = []

    block_re = re.compile(r"/\*\s*([a-z0-9-]+)\s*\*/\s*@font-face\s*\{([^}]+)\}", re.I)

    for family_label, css_url in CSS_URLS:
        print(f"Fetching CSS for {family_label} ...")
        css = fetch_bytes(css_url).decode("utf-8")
        matched = 0
        for m in block_re.finditer(css):
            subset = m.group(1).strip().lower()
            if subset not in ALLOWED_SUBSETS:
                continue
            body = m.group(2)
            fam = re.search(r"font-family:\s*['\"]([^'\"]+)['\"]", body)
            style = re.search(r"font-style:\s*([^;]+);", body)
            weight = re.search(r"font-weight:\s*([^;]+);", body)
            src = re.search(r"src:\s*url\(([^)]+\.woff2)\)", body)
            urange = re.search(r"unicode-range:\s*([^;]+);", body)
            if not (fam and style and weight and src):
                continue

            woff_url = src.group(1).strip().strip("'\"")
            if woff_url not in url_to_file:
                slug = re.sub(r"[^a-z0-9]+", "-", fam.group(1).lower()).strip("-")
                short_hash = hashlib.md5(woff_url.encode("utf-8")).hexdigest()[:8]
                fname = f"{slug}-{style.group(1).strip()}-{weight.group(1).strip()}-{subset}-{short_hash}.woff2"
                out_path = FONTS_DIR / fname
                if not out_path.exists() or out_path.stat().st_size < 1000:
                    data = fetch_bytes(woff_url)
                    out_path.write_bytes(data)
                    print(f"  saved {fname} ({len(data)} bytes)")
                else:
                    print(f"  cached {fname} ({out_path.stat().st_size} bytes)")
                url_to_file[woff_url] = fname

            entries.append(
                {
                    "family": fam.group(1).strip(),
                    "style": style.group(1).strip(),
                    "weight": weight.group(1).strip(),
                    "unicodeRange": urange.group(1).strip() if urange else "",
                    "file": f"shared/fonts/{url_to_file[woff_url]}",
                }
            )
            matched += 1
        print(f"  kept {matched} @font-face entries for {family_label}")

    manifest_ts = (
        "export type LocalFontEntry = {\n"
        "  readonly family: string;\n"
        "  readonly style: string;\n"
        "  readonly weight: string;\n"
        "  readonly unicodeRange: string;\n"
        "  readonly file: string;\n"
        "};\n\n"
        f"export const LOCAL_FONT_FACES: readonly LocalFontEntry[] = {json.dumps(entries, ensure_ascii=False, indent=2)};\n"
    )
    MANIFEST_PATH.write_text(manifest_ts, encoding="utf-8")
    print(f"\nWrote {len(entries)} entries to {MANIFEST_PATH.relative_to(PROJECT_ROOT)}")
    print(f"Total unique .woff2 files: {len(url_to_file)}")


if __name__ == "__main__":
    main()
