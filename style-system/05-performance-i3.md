# 05 — Performance Rules (Tối ưu riêng cho máy i3-1005G1)

## 1. Cấu hình máy mục tiêu

- **CPU**: `Intel Core i3-1005G1` (2 nhân, 4 luồng)
- **RAM**: `12 GB` (thường trống `~5 GB` khi mở trình duyệt/IDE)
- **GPU**: `Intel UHD Graphics` (card tích hợp, render Remotion chủ yếu chạy CPU)
- **Ổ lưu trữ**: Ổ `D:` (rất dư dung lượng)

## 2. Quy tắc bắt buộc khi code Remotion

1. **Luôn giữ `30 fps`** — tuyệt đối không đổi lên `60 fps` trừ khi người dùng yêu cầu rõ.
2. **Không animate `filter: blur(...)`** — làm mờ động từng frame là thứ tốn CPU nhất trong Headless Chrome. Nếu cần nền mờ (kiểu xóa phông Video 2), làm mờ sẵn file ảnh PNG rồi đưa vào `public/images/`.
3. **Không dùng SVG `<feTurbulence>` / `<feGaussianBlur>` chạy trên khung hình lớn** — dùng texture ảnh PNG tĩnh (`paper-light.png`, `wood-dark.png`) có độ phân giải vừa khung hình.
4. **Chỉ animate các thuộc tính nhẹ**: `transform` (`translate3d`, `scale`, `rotate`), `opacity`, `clip-path` đơn giản và SVG `strokeDashoffset`. Tránh animate `width`, `height`, `top`, `left`, `box-shadow`.
5. **Resize ảnh trước khi đưa vào `public/images/`**: cạnh dài tối đa `1400px` (hoặc `1920px` chỉ khi là ảnh nền full khung `1080p`). Không nhét ảnh gốc 4K/8MB vào project.
6. **Chặn lỗi crash Chrome trên RAM thấp**: khi có cảnh dùng `<Video>` hoặc nhiều ảnh lớn, kiểm tra bằng `npx remotion still` tại các mốc frame chính trước khi render cả video.

## 3. Quy trình render 2 nấc

- **Bước 1 — Bản nháp nhanh (`720p`)**:
  ```bash
  npm run render:draft -- <CompositionId> out/draft.mp4
  ```
  *(Dùng `--concurrency=2 --scale=0.6667` để khớp 2 nhân vật lý, xem nhanh nhịp & bố cục.)*

- **Bước 2 — Bản cuối (`1080p`)**:
  Đóng bớt tab trình duyệt nặng trước khi chạy:
  ```bash
  npm run render:final -- <CompositionId> out/final.mp4
  ```
  *(Dùng `--concurrency=2`.)*

- **Thời gian ước lượng thực tế**:
  - Video `15–30s` (thiên về Light Paper 2D): ~`1–3 phút`.
  - Video `40–60s` (nhiều lớp Archive / 3D transform): ~`5–15 phút`.
