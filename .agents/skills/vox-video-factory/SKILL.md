---
name: vox-video-factory
description: End-to-end 1-prompt pipeline to produce a new Vox Paper Collage explainer video (any topic) in this repository with organized assets, real torn-paper transitions, NamMinh/HoaiMy voiceover, automated QA contact sheets, and orderly output folders.
---

# Vox Video Factory Pipeline

Use this workflow whenever the user names a new video topic (e.g. *"Làm video chủ đề [X]"*).

## Directory Convention (Strict)

- `projects/<slug>/` — `brief.md` (verified sources & storyboard) and `script.json` (narration lines & timing config).
- `public/shared/` — reusable across ALL videos: `textures/` (`parchment.jpg`, `paper-light.jpg`, `wood-dark.jpg`) and `sfx/` (`paper-rip.wav`, `paper-crinkle.wav`, `paper-rustle-1..3.wav`, `paper-slap.wav`, `marker-scribble.wav`, `page-turn.wav`, `dramatic-boomer.wav`, `ding.wav`...).
- `public/projects/<slug>/` — `images/` (topic archival photos & transparent cutout PNGs) and `audio/` (generated voiceover `.mp3`).
- `src/projects/<slug>/` — `timings.ts`, `timings.json`, scene components, and main video composition.
- `out/<slug>/` — `drafts/` (watchable `810×1440` drafts), `stills/<tag>/` (QA contact sheets), `final/` (final `1080×1920` exports).

## 7-Step Production Flow

1. **Scaffold Project**:
   ```powershell
   python scripts/new_project.py <NN-topic-slug> --title "<Title>" --voice vi-VN-NamMinhNeural
   ```
   *(Pick the next numeric prefix, e.g. `02-tien-giay-1396`.)*
2. **Research & Storyboard**:
   - Verify facts from reliable/official sources.
   - **Historical & Sensitive Content Fact-Check Gate (MANDATORY)**:
     - Zero fabrication: never invent dates, quotes, troop counts, dialogues, or motives.
     - Cross-check at least **2 independent official sources** (chính sử: *Đại Việt sử ký toàn thư*, *Việt sử lược*, *Khâm định Việt sử Thông giám cương mục*, *Đại Nam thực lục*; primary steles/records: *Văn bia chùa Linh Xứng 1126*, Bia Tiến sĩ, Châu bản; official bodies: Viện Sử học, Bảo tàng Lịch sử Quốc gia `baotanglichsu.vn`, `archives.org.vn`, `nlv.gov.vn`; or respected academic monographs like GS. Hoàng Xuân Hãn, GS. Ngô Đức Thọ).
     - Clearly separate *"chính sử ghi"* from *"tương truyền"* or scholarly debates; log full citations per fact in `projects/<slug>/brief.md`.
     - Every on-screen number (`KineticNumber`, year labels, stamps, captions) must match the verified table in `brief.md`.
   - **Voiceover Scriptwriting Rules (MANDATORY)**:
     - Write for the ear: short sentences, one idea per sentence, one focus per scene; avoid multi-clause sentences.
     - Never write a chronological textbook biography: anchor the script with a question or paradox that holds attention.
     - Open the Hook with a direct question or intriguing situation (never a flat/empty intro) and tease the strongest fact in the first few seconds.
     - Bridge scenes with narrative flow (`từ đó`, `nhưng`, `khoan đã`, `chưa hết`, `trước sức ép đó`...); never use meta/awkward bridges (e.g. *"mà ta vừa cố ý để dành"*).
     - For multi-part series, close each part with an open question pulling viewers into the next part.
     - Stay strictly within the verified source table: no unsupported exaggerations (*"chưa từng có"*), write *"sử cũ chép"* without inventing motives, omit un-cited adjectives (e.g. *"tự nguyện"*), and calculate ALL ages uniformly by calendar year (`event year − birth year`), never mixing lunar ages.
   - Write tight scenes (for standard shorts: 5–6 scenes / `50–60s`; for biographical/deep topics: calculate total duration from measured `~2.67 words/sec` `NamMinh` speech rate and report to user first) into `projects/<slug>/brief.md` and `projects/<slug>/script.json`.
   - Ask the user to approve the duration & script before generating assets & coding (unless they already told you to proceed automatically).
3. **Generate Voiceover & Timings**:
   ```powershell
   python scripts/generate_audio.py --project <slug>
   ```
   Creates MP3s in `public/projects/<slug>/audio/` and exact `TransitionSeries`-synced `src/projects/<slug>/timings.ts`.
4. **Generate Visual Assets**:
   - Generate 2–3 archival documentary photos (saved as resized JPEGs ≤ `1000px` wide) and 3–4 ink-and-watercolor cutouts on pure `#FFFFFF`.
   - Convert cutouts to transparent PNGs:
     ```powershell
     python scripts/prepare_cutout.py --input <raw> --output public/projects/<slug>/images/<name>.png --max-size 800
     ```
5. **Compose Scenes Using the Style v2 Paper-Cutout Pop-Art Engine (`src/components/`)**:
   - Aspect ratio: primary **`9:16` (`1080×1920`, `SAFE_9X16`)**; switch to **`16:9` (`1920×1080`, `SAFE_16X9`)** only when requested.
   - **TikTok Bottom Dead-Zone (`9:16`, `bottom: 0..380px`)**: Keep visual focus upper-weighted (`top: 200` to `y ≈ 1420`, above `SAFE_9X16.bottom = 480`). **NEVER** place character rows, soldiers, officials, or storytelling details in the bottom `380px` (covered by TikTok channel name & caption overlay).
   - **Multi-Beat Storytelling Pacing (`4–7s/beat`)**: Split every `14–20s` scene into **2–3 distinct visual beats** synced to exact sentence timestamps in `timings.json`, swapping out Beat A's stage cleanly with `PaperRipReveal` when the narration pivots instead of holding one static poster for 18s.
   - **Zero Repeating Crowd/Backdrop Strips**: Never paste the same horizontal soldier/official row or scenery strip across multiple scenes as wallpaper. Generate unique, story-specific artwork per beat depicting what is currently being narrated (reuse allowed only for deliberate narrative callbacks like Hook map → Finale map).
   - Chapter color-blocking: `<PaperCanvas variant="crimson" | "ochre" | "indigo" | "parchment">` with craft-paper grain & torn newsprint borders (avoid monotonously flat plain pages; reserve `parchment` for archival/legacy projects).
   - Continuous motion: wrap scene content in `<VoxCameraStage durationInFrames={durationInFrames}>` with `<ParallaxLayer>`.
   - Layered East-Asian Pop-Art craft: use `<ImperialTitlePlaque>` (bordered plaque + mini seal), `<HalftoneTape>`, `<PopArtCluster preset="crimson" | "ochre" | "indigo">`, `<CutoutPuppet motion="breathe" | "sway" | "march" | "float">` (thick white rim, 10fps stop-motion), `<RiverWavesStrip>` (water/river scenes), `<PaperRipReveal>`, `<TornPaperSheet>`, `<NewspaperClipping>`, `<VoxAnnotation>`, `<RedStamp>`, `<PolaroidCard>`.
   - Captions: use `<TikTokCaptions variant="editorial-stroke" aspect="9:16" />` for bold white outlined subtitles readable across crimson/ochre/indigo scenes (`variant="highlighter"` remains available for legacy parchment scenes).
   - **Ban web-UI cards**: do NOT stack 3 identical rounded rectangles with `border-left`.
   - Connect scenes with `paperTearTransition(...)` inside `<TransitionSeries>` + `shared/sfx/paper-rip.wav` on rips/transitions.
   - Register `<Composition id="..." />` inside `src/Root.tsx`.
6. **Typecheck & Visual QA**:
   ```powershell
   npx tsc --noEmit
   python scripts/render_qa.py --project <slug> --comp <CompId> --tag v1
   ```
   Inspect `out/<slug>/stills/v1/early_sheet.png` AND `climax_sheet.png` with `read_file`. Check zero empty frames, zero overlapping text, clean Vietnamese diacritics, and TikTok safe zones.
7. **Render Draft & Final**:
   ```powershell
   npm run render:draft -- <CompId> out/<slug>/drafts/draft-v1.mp4 -- --timeout=60000
   # After user approves:
   npm run render:final -- <CompId> out/<slug>/final/final-1080p.mp4 -- --timeout=60000
   ```
