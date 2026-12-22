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
   - Write 5–6 tight scenes (`50–60s` total, ~20–30 words per scene) into `projects/<slug>/brief.md` and `projects/<slug>/script.json`.
   - Ask the user to approve the script before generating assets & coding (unless they already told you to proceed automatically).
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
5. **Compose Scenes Using the Vox Engine (`src/components/`)**:
   - Unified background: `<PaperCanvas variant="parchment">` on EVERY scene.
   - Continuous motion: wrap scene content in `<VoxCameraStage durationInFrames={durationInFrames}>` with `<ParallaxLayer>`.
   - Real torn-paper craft: use `<PaperRipReveal>`, `<TornPaperSheet>`, `<NewspaperClipping>`, `<VoxCutout>`, `<VoxAccentBlob>`, `<VoxAnnotation>`, `<RedStamp>`, `<PolaroidCard>`, `<TapeBadge>`.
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
