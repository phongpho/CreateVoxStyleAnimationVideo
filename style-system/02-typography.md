# 02 — Typography (Bộ Font Tiếng Việt & Kiểu Hiện Chữ)

Cả 4 font dưới đây đều có trên **Google Fonts** (cài qua `@remotion/google-fonts`) và **hỗ trợ đầy đủ dấu tiếng Việt**.

> **Lưu ý chọn font:** Video mẫu tiếng Anh dùng `Bebas Neue` và `Special Elite`, nhưng 2 font này lỗi hoặc thiếu dấu tiếng Việt. Do đó bộ style này thay bằng `Oswald` và `IBM Plex Mono` để giữ đúng tinh thần nén cao / máy đánh chữ mà vẫn chuẩn dấu tiếng Việt.

## 1. Bốn vai trò font cố định

| Vai trò | Font | Weight | Cảm hứng từ video mẫu | Dùng cho |
|---|---|---|---|---|
| **Display / Impact** | `Oswald` | `600`, `700` | Chữ `CLIFF BRUNER` (Video 1) | Tiêu đề ngắn, chữ in hoa nhấn mạnh, tiêu đề chương |
| **Editorial Serif** | `Playfair Display` | `700`, `800` (+ Italic) | `Truck Driver's Blues` (Video 1), `1893` / `Suddenly` (Video 2) | Số năm lớn, câu nhấn cảm xúc, phụ đề nghệ thuật |
| **Typewriter / Evidence** | `IBM Plex Mono` | `400`, `600`, `700` | `Another inventor`, `sound it made.` (Video 2) | Dòng dẫn chuyện kiểu hồ sơ, chú thích ảnh polaroid, trích dẫn |
| **UI / Captions** | `Be Vietnam Pro` | `500`, `700`, `800` | Dễ đọc trên nền video ngắn | Phụ đề TikTok/Reels, nhãn biểu đồ, số liệu phụ |

## 2. Thang kích cỡ chữ (Hierarchy Scale)

| Cấp độ | Ngang `16:9` (`1920×1080`) | Dọc `9:16` (`1080×1920`) | Line-height |
|---|---|---|---|
| **Hero / Năm / Con số lớn** | `110–150px` | `120–160px` | `0.95–1.05` |
| **Tiêu đề chính (`Oswald`)** | `72–96px` | `72–92px` | `1.05` |
| **Phụ đề nghệ thuật (`Playfair`)** | `48–64px` | `48–62px` | `1.15` |
| **Dẫn chuyện (`IBM Plex Mono`)** | `34–44px` | `36–46px` | `1.3` |
| **Phụ đề chạy / Captions (`Be Vietnam Pro`)** | `32–40px` | `42–52px` | `1.25` |
| **Chú thích nhỏ / Nguồn** | `20–24px` | `24–28px` | `1.3` |

## 3. Quy tắc tương phản & đọc nhanh

- **Không đặt chữ trực tiếp lên ảnh nhiều chi tiết**: luôn lót dải giấy (`PaperStripLabel`), mảng nền tương phản hoặc vùng tối nhẹ phía sau.
- **Tối đa 2 font cùng một frame**: ví dụ `Oswald` + `Playfair Display` (cảnh tiêu đề Vox), hoặc `IBM Plex Mono` + `Playfair Display` (cảnh tư liệu Archive).
- **Giới hạn độ dài**: mỗi nhịp màn hình không quá 6–10 từ khóa chính (trừ dòng phụ đề ngắn đồng bộ giọng đọc).

## 4. Bốn kiểu xuất hiện chữ (deterministic theo `useCurrentFrame()`)

1. **Typewriter (Máy đánh chữ)**: Cắt chuỗi theo số ký tự tăng dần mỗi 1–2 frame (`text.slice(0, visibleChars)`), ghép kèm tiếng `typewriter_tick` nhẹ.
2. **Staggered Letter Pop (Lấy từ `CLIFF BRUNER` ở Video 1)**: Từng chữ cái nhảy nhẹ/fade vào với độ trễ cố định (dùng `spring` hoặc `interpolate`), không ngẫu nhiên `Math.random()` không seed.
3. **Paper Strip Slap (Lấy từ `Elias Howe` / `1923` ở Video 2)**: Tờ giấy chữ bật vào từ scale `0.92 → 1` kèm góc nghiêng nhẹ `-1.5° → 0°`.
4. **Ink Underline Sweep (Lấy từ gạch chân Video 1)**: Chữ hiện trước, ngay sau đó nét gạch dưới SVG vẽ từ trái sang phải bằng `strokeDashoffset` trong `12–18` frame.
