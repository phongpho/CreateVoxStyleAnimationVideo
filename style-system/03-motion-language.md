# 03 — Motion Language (Vox Paper Collage Stop-Motion & Paper SFX)

## 1. Frame rate & nhịp stop-motion kiểu Vox

- **Render fps**: `30 fps` (mượt cho audio/transition và nhẹ CPU máy `i3-1005G1`).
- **Animation fps cho lớp giấy (`posterizeFrame`)**: quy đổi `frame` về bước **`10 fps`** (mỗi 3 frame nhảy 1 bậc) đối với cutout, đốm vàng, nhãn giấy — đúng chất dừng hình thủ công như `ref3_vox_collage_9x16.mp4`.
- **Chuyển động mở/bật giấy (`paperPopTransform`)**: mỗi mảnh ghép đi qua 3–4 nhịp gọn (hơi nhăn & nghiêng → phóng nhẹ vượt `1.05` → nằm phẳng đúng góc mục tiêu).
- **Rung vi mô (`boilJitter`)**: bước `Math.floor(frame / 4)` (~`7.5 fps`), lệch `±0.6–1.0px`, `±0.3–0.45deg` cho đạo cụ, tem nhãn và vết highlight.

## 2. Cấu trúc xuất hiện từng lớp (Piece-by-Piece Reveal)

Mỗi cảnh được dàn theo trình tự không bỏ trống đầu khung:
1. **Frame `0–6`**: Tiêu đề chính + `<VoxAccentBlob>` vàng + vật thể chủ đạo bật ra ngay (không chờ audio vài giây mới hiện).
2. **Nhịp giữa cảnh**: Từng đạo cụ phụ (`<VoxCutout>`), thẻ nhãn dán, dòng thời gian hoặc thẻ số liệu trượt/bật vào đúng câu thoại đang đọc.
3. **Nhấn mắt**: Nét bút dạ đỏ (`<VoxAnnotation>`) khoanh tròn số liệu hoặc vẽ mũi tên dẫn mắt, kèm vệt bút dạ quang vàng dưới phụ đề.

## 3. Âm thanh xào xoạt giấy (Paper Foley SFX — bắt buộc)

Tất cả file lưu local trong `public/sfx/`:

| File | Dùng khi nào | Mức âm lượng gợi ý |
|---|---|---:|
| `paper-crinkle.wav` | Ảnh chính / cảnh mới / tờ giấy lớn mở ra | `0.26–0.32` |
| `paper-rustle-1.wav` | Mảnh cut-out / thẻ nhãn nhỏ trượt vào | `0.22–0.28` |
| `paper-rustle-2.wav` | Thẻ / đạo cụ thứ 2 (đổi cao độ cho đỡ lặp tai) | `0.22–0.28` |
| `paper-rustle-3.wav` | Thẻ / đạo cụ nhỏ nhanh hơn | `0.22–0.28` |
| `paper-slap.wav` | Thẻ lớn / con dấu đỏ đập xuống nền giấy | `0.28–0.36` |
| `marker-scribble.wav` | Nét bút dạ đỏ khoanh tròn hoặc vẽ mũi tên | `0.22–0.28` |
| `page-turn.wav` | Chuyển cảnh giữa 2 scene trên `TransitionSeries` | `0.22–0.26` |
| `dramatic-boomer.wav` | Điểm chốt sốc (`0,8%`, `CẤM THI`, `46 Trạng nguyên`) | `0.20–0.26` |
| `ding.wav` | Điểm nhấn tích cực (`UNESCO 2010`) | `0.18–0.22` |

> Voiceover luôn giữ `volume = 1.0`, rõ nhất; SFX chỉ tạo cảm giác vật lý giấy phía dưới, không lấn lời thoại.
