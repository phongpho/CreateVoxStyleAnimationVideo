# CreateVoxStyleAnimationVideo

Hệ thống sản xuất video **Vox Paper Collage** bằng Remotion + TypeScript, thiết kế để làm nhiều chủ đề khác nhau một cách trật tự — chỉ cần đưa tên chủ đề, AI agent (hoặc chạy script) sẽ tự tạo thư mục dự án, giọng đọc, ảnh cut-out, hiệu ứng xé giấy và xuất bản nháp vào đúng chỗ.

## Cấu trúc thư mục

```text
├── projects/<slug>/                  # Brief nguồn kiểm chứng & script.json lời thoại
├── public/
│   ├── shared/
│   │   ├── textures/                 # Nền giấy parchment/light/wood dùng chung
│   │   └── sfx/                      # Tiếng xé giấy (paper-rip), xào xoạt, bút dạ dùng chung
│   └── projects/<slug>/
│       ├── images/                   # Ảnh tư liệu & cut-out PNG trong suốt riêng của video
│       └── audio/                    # File giọng đọc MP3 riêng của video
├── scripts/
│   ├── new_project.py                # Tạo khung thư mục cho video mới
│   ├── generate_audio.py             # Sinh giọng đọc edge-tts + timings.ts tự động
│   ├── prepare_cutout.py             # Tách nền trắng PNG trong suốt cho ảnh cut-out
│   └── render_qa.py                  # Xuất contact sheet ảnh đầu/cuối cảnh kiểm tra
├── src/
│   ├── style/                        # Bộ màu, font tiếng Việt, stop-motion presets
│   ├── components/                   # Engine Vox: PaperRipReveal, TornPaperSheet,
│   │                                 # PaperTearTransition, VoxCameraStage, NewspaperClipping...
│   └── projects/<slug>/              # Code từng cảnh & timings.ts riêng của video
├── style-system/                     # Bộ quy chuẩn hình ảnh & chuyển động
└── out/<slug>/                       # (gitignore) drafts/, stills/<tag>/, final/
```

## Cài đặt 1 lần sau khi clone

```powershell
npm install
python -m pip install --user edge-tts Pillow
```

Yêu cầu sẵn trên máy: `Node.js >= 20.19`, `FFmpeg`, `Python 3`.

## Tạo video mới nhanh

```powershell
# 1. Tạo khung thư mục dự án mới
python scripts/new_project.py 02-tien-giay-1396 --title "Thông bảo hội sao 1396"

# 2. Sinh giọng đọc (NamMinh) + timings.ts sau khi điền script.json
python scripts/generate_audio.py --project 02-tien-giay-1396

# 3. Tách nền trắng cho ảnh cut-out
python scripts/prepare_cutout.py --input raw.jpg --output public/projects/02-tien-giay-1396/images/prop.png

# 4. Chạy QA contact sheet đầu & cuối từng cảnh
python scripts/render_qa.py --project 02-tien-giay-1396 --comp TenComposition --tag v1

# 5. Render bản nháp (810×1440) và bản cuối (1080×1920)
npm run render:draft -- KhoaCuLeuChong out/01-khoa-cu-leu-chong/drafts/draft-v3.mp4 -- --timeout=60000
npm run render:final -- KhoaCuLeuChong out/01-khoa-cu-leu-chong/final/final-1080p.mp4 -- --timeout=60000
```

Nếu làm việc qua **Antigravity / Claude Code**, chỉ cần nhắn: *"Làm video chủ đề [tên chủ đề]"* — agent sẽ tự đọc [.agents/skills/vox-video-factory/SKILL.md](.agents/skills/vox-video-factory/SKILL.md) để thực hiện trọn quy trình.
