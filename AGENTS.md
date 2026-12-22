# CreateVoxStyleVideo — Project Rules

Dự án này dựng video motion graphics bằng **Remotion (React + TypeScript + TailwindCSS)** theo phong cách cá nhân hóa **Editorial Parchment Vox** (tham khảo 3 video trong `references/`).

## Quy tắc bắt buộc cho AI agent

1. **Đọc Style System trước khi dựng**: Đọc [style-system/README.md](./style-system/README.md) và các file `01` → `05`.
2. **1 nền giấy duy nhất**: Mọi cảnh trong cùng một video dùng chung nền `<PaperCanvas variant="parchment" />`. Không đổi nền giữa các cảnh, và **không** đặt `<TornPaperGround />` làm chân trang mặc định.
3. **Đúng chuyển động Vox & âm thanh giấy**: Mọi cảnh phải có mảnh ghép rời từng lớp (`VoxCutout`, `VoxAccentBlob`, `VoxAnnotation`), không để màn hình trống đầu cảnh (`0–6 frame`), chuyển động bậc stop-motion `10 fps`, và ghép tiếng **xào xoạt giấy** (`public/sfx/paper-*.wav`, `marker-scribble.wav`) cho từng nhịp xuất hiện.
4. **Dùng Remotion Agent Skills**: Tham khảo `.agents/skills/` khi code Remotion.
5. **Luôn xin duyệt kịch bản trước**: Lập kịch bản lời thoại + bảng phân cảnh từng giây và đợi người dùng duyệt trước khi sinh asset/code cảnh.
6. **Tối ưu máy `i3-1005G1`**: Giữ `30 fps`, không animate `filter: blur(...)` hay SVG `<feTurbulence>`, dùng render `--concurrency=2` (`npm run render:draft` = `--scale=0.75` `810×1440`, `npm run render:final` = `1080×1920`).
7. **Soi frame cả đầu lẫn cuối cảnh**: Trước khi bàn giao video, luôn kiểm tra cả frame đầu cảnh (`+18f`) lẫn frame cao trào của từng cảnh bằng `read_file`.
