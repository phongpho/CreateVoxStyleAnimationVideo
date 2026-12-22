# 04 — Components & Layout (Thư viện Vox Paper Collage & Safe Zone)

## 1. Component chuẩn (`src/components/`)

| Component | Công dụng |
|---|---|
| `<PaperCanvas variant="parchment" />` | Nền giấy cổ thống nhất xuyên suốt toàn bộ video (tùy chọn `light`/`wood` chỉ dùng khi người dùng yêu cầu riêng) |
| `<VoxCameraStage>` + `<ParallaxLayer>` | Chuyển động camera 2.5D liên tục (zoom/pan nhẹ) + chiều sâu nhiều lớp giữa hậu cảnh/tiền cảnh |
| `<PaperRipReveal />` | **Hiệu ứng xé giấy đặc trưng Vox**: lộ dần qua mép răng cưa có viền xớ giấy trắng `#FAF7F0` chạy bậc `10 fps` |
| `<TornPaperSheet />` | Mảnh giấy rách 4 cạnh thật (có lớp viền trắng xé + tùy chọn băng dính góc) — thay thế hẳn hộp chữ nhật bo góc web |
| `<NewspaperClipping />` | Mảnh báo / tư liệu cắt rách dùng chung cho mọi chủ đề (masthead, tiêu đề đậm, nội dung ngắn) |
| `<PaperTearTransition />` | Chuyển cảnh xé toạc sang trang mới dọc mép răng cưa trắng (dùng trong `<TransitionSeries>`) |
| `<VoxCutout />` | Ảnh PNG trong suốt bọc **viền sticker giấy trắng (`0px` blur)**, vào khung theo stop-motion `10 fps` + rung nhẹ |
| `<VoxAccentBlob />` | Đốm tròn giấy xé vàng (`#EAB308`) kèm tia sunburst gạch tay phía sau vật thể chính |
| `<VoxAnnotation />` | Nét bút dạ đỏ vẽ dần bằng `strokeDashoffset`: `circle` (khoanh tròn), `arrow` (mũi tên cong), `dashed-underline` (gạch chân đứt đoạn) |
| `<PolaroidCard />` | Ảnh tư liệu khung kem có ghim kẹp giấy SVG + chú thích mono |
| `<PaperStripLabel />` | Dải giấy rách màu kem/đen lót sau tiêu đề hoặc nhãn |
| `<TapeBadge />` | Tem băng dính giấy dán góc trên phải (luôn nằm trong safe zone) |
| `<EvidencePinBoard />` | Đinh ghim & dây nối đỏ vẽ dần trên thẻ hồ sơ |
| `<RedStamp />` | Con dấu mực đỏ đóng nghiêng |
| `<TikTokCaptions />` | Phụ đề đậm `Be Vietnam Pro` đặt trực tiếp trên nền giấy với vệt **highlight bút dạ quang vàng (`#F4CE47`)** quét ngang |
| `<KineticNumber />` | Số đếm kiểu Vox (`tabular-nums`, định dạng dấu chấm tiếng Việt) |
| `<InkUnderlineText />` | Chữ editorial kèm gạch chân vẽ tay |
| `<TornPaperGround />` | **CHỈ** dùng khi cảnh thực sự có mặt đường/mặt đất cho xe hoặc nhân vật di chuyển — không dùng làm footer mặc định |

## 2. Safe Zone dọc `9:16` (`1080 × 1920`)

- **Trên cùng**: chừa `200px` (`top >= 200`).
- **Trái**: `60px`, **Phải**: `130px` (tránh cột nút Like/Comment/Share của TikTok).
- **Khu vực phụ đề**: `bottom: 390px` (vùng `1430–1530px`).
- **Nội dung chính**: luôn gọn trong vùng `top: 200px` → `bottom <= 480px` (`y: 200..1440px`) để không bao giờ đè lên phụ đề.
