# CreateVoxStyleVideo — Vox Paper Collage Video Factory

Kho mã nguồn sản xuất video **Vox Paper Collage** tự động đa chủ đề bằng **Remotion (React + TypeScript + TailwindCSS)**. Mọi video dùng chung bộ texture, SFX giấy xé/xào xoạt, và 18+ component đồ họa tái sử dụng; mỗi chủ đề mới nằm gọn trong thư mục riêng.

## Quy tắc bắt buộc cho AI agent

1. **Kích hoạt skill `vox-video-factory`**: Đọc [.agents/skills/vox-video-factory/SKILL.md](./.agents/skills/vox-video-factory/SKILL.md) và [style-system/README.md](./style-system/README.md) trước khi tạo video mới.
2. **Đúng cấu trúc thư mục trật tự**:
   - Tài liệu & kịch bản: `projects/<slug>/` (`brief.md`, `script.json`)
   - Tài nguyên dùng chung: `public/shared/textures/` & `public/shared/sfx/`
   - Ảnh & audio riêng từng video: `public/projects/<slug>/{images,audio}/`
   - Code từng video: `src/projects/<slug>/`
   - Video nháp / ảnh QA / bản cuối: `out/<slug>/{drafts,stills,final}/`
3. **1 nền giấy duy nhất**: Dùng `<PaperCanvas variant="parchment" />` xuyên suốt mọi cảnh; không gắn `<TornPaperGround />` làm chân trang mặc định.
4. **Đúng chất Vox thật (Cấm card UI web)**:
   - Không xếp 3 hộp chữ nhật bo góc có `border-left` giống slide/web.
   - Bắt buộc dùng hiệu ứng xé giấy `<PaperRipReveal>`, mảnh giấy rách `<TornPaperSheet>` / `<NewspaperClipping>`, chuyển cảnh xé giấy `paperTearTransition`, và chuyển động camera 2.5D `<VoxCameraStage>`.
   - Ghép tiếng xé/xào xoạt giấy (`shared/sfx/paper-rip.wav`, `paper-crinkle.wav`, `paper-rustle-1..3.wav`, `marker-scribble.wav`).
5. **Tối ưu máy `i3-1005G1`**: Giữ `30 fps`, không animate `filter: blur(...)` hay SVG `<feTurbulence>`, dùng `--concurrency=2` (`npm run render:draft` / `npm run render:final`).
6. **QA trước khi bàn giao**: Luôn chạy `npx tsc --noEmit` và `python scripts/render_qa.py --project <slug> --comp <CompId> --tag <tag>` rồi kiểm tra cả `early_sheet.png` lẫn `climax_sheet.png` bằng `read_file`.
