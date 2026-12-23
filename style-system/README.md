# Editorial Parchment Vox — Style System

Bộ quy chuẩn hình ảnh và chuyển động cá nhân hóa cho project `CreateVoxStyleVideo`, tổng hợp từ 3 video mẫu trong [references/](../references/):

- [ref1_vox_paper_16x9.mp4](../references/ref1_vox_paper_16x9.mp4): **Vox Paper Cutout** (ảnh cut-out sắc nét, chữ sans-serif + serif có gạch chân vẽ tay). *(Lưu ý: dải mặt đường đen trong video 1 chỉ là bối cảnh riêng cho xe tải chạy, KHÔNG dùng làm chân trang mặc định.)*
- [ref2_vintage_doc_9x16.mp4](../references/ref2_vintage_doc_9x16.mp4): **Vintage Archival Documentary** (tông giấy cổ ấm, ảnh polaroid kẹp ghim, dây đỏ nối bằng chứng).
- [ref3_vox_collage_9x16.mp4](../references/ref3_vox_collage_9x16.mp4): **Vox Paper Collage 9:16** (1 nền giấy thống nhất xuyên suốt, mảnh ghép rời từng lớp có viền sticker trắng, đốm vàng xé giấy có tia sunburst, nét bút dạ đỏ khoanh tròn/mũi tên, phụ đề có highlight vàng quét ngang).

- [ref4_east_asian_popart_16x9.mp4](../references/ref4_east_asian_popart_16x9.mp4): **East-Asian Paper-Cutout Pop-Art (Style v2)** — đổi màu nền đậm theo chương (đỏ son `#992420`, vàng đất `#D1963E`, xanh chàm `#243066`), rìa báo rách, băng dính chấm bi halftone, mảnh hình học pop-art (tam giác cobalt, chấm đỏ, zíc-zắc, cánh hoa trôi), khung tiêu đề cổ kèm ấn triện đỏ nhỏ, nhiều lớp cutout viền trắng dày, phụ đề trắng viền mực đen (`editorial-stroke`).

## Nguyên tắc cốt lõi (Style v2 — thuần Remotion, chính: `9:16`, tùy chọn: `16:9`)

1. **Đổi màu nền đậm theo chương (Chapter Color-Blocking)**: `<PaperCanvas variant="crimson" | "ochre" | "indigo" | "parchment" />` phủ vân giấy thủ công và rìa báo rách, tạo nhịp thị giác rõ rệt giữa các hồi (khác hẳn với quy chuẩn v1 khóa 1 nền `parchment` duy nhất). Vẫn giữ tùy chọn `parchment` cho các video cũ hoặc khi người dùng yêu cầu.
2. **Tỉ lệ khung hình & vùng chết đáy TikTok (`9:16`)**: Mặc định dọc **`9:16` (`1080×1920`, `SAFE_9X16`)**; hỗ trợ ngang **`16:9` (`1920×1080`, `SAFE_16X9`)** khi người dùng yêu cầu. Bố cục chính luôn lệch lên nửa trên (`top: 200` đến `y ≈ 1420`); **cấm đặt hàng lính, hàng quan hay chi tiết kể chuyện ở `380px` đáy khung hình** (vùng đặt tên kênh & mô tả TikTok).
3. **Nhịp Beat/Shot ngắn & cấm dán lặp khung trang trí**: Mỗi cảnh `14–20s` tách thành **2–3 beat độc lập (4–7 giây/beat)** khớp mốc câu trong `timings.json`, chuyển sân khấu sạch bằng `PaperRipReveal`. Không dán lặp hàng người hay phông nền qua nhiều cảnh — mỗi beat phải dùng tranh/ảnh riêng đúng nội dung đang kể (chỉ tái sử dụng có chủ đích cho callback cốt truyện).
4. **Không gắn chân trang mặt đường (`TornPaperGround`) làm footer mặc định**: chỉ dùng khi cảnh thực sự có xe cộ hoặc nhân vật đứng/di chuyển trên mặt đường.
4. **Chuyển động xé giấy, rối giấy & mảnh ghép Pop-Art (Cấm thẻ UI web)**:
   - Không xếp 3 hộp chữ nhật bo góc có `border-left` giống slide/web. Dùng `<ImperialTitlePlaque>`, `<HalftoneTape>`, `<PopArtCluster>`, `<CutoutPuppet>` (nhịp rối giấy 10fps `breathe`/`sway`/`march`/`float`), `<TornPaperSheet>`, `<NewspaperClipping>` và **bố cục bất đối xứng nhiều lớp**.
   - Mọi ảnh/khối chính xuất hiện bằng hiệu ứng xé giấy **`<PaperRipReveal>`** (lộ dần qua mép răng cưa viền trắng `#FAF7F0`), chuyển cảnh bằng **`paperTearTransition`**, kèm camera 2.5D lia nhẹ **`<VoxCameraStage>`**.
   - Phụ đề ưu tiên `TikTokCaptions variant="editorial-stroke"` (chữ trắng đậm viền đen `#181512`) để đọc rõ trên mọi nền chương đậm mà không che chi tiết bằng thanh vàng.
   - **Không để màn hình trống đầu cảnh**: trong `0–6 frame` đầu mỗi cảnh phải có ngay tiêu đề (`ImperialTitlePlaque`) và hình chủ đạo.
5. **Âm thanh xé & xào xoạt giấy (Paper Foley SFX)**: Mọi nhịp xé giấy, ảnh bật lên, nhãn dán hoặc chuyển cảnh đều ghép tiếng thật (`paper-rip.wav`, `paper-rustle-1..3.wav`, `paper-crinkle.wav`, `paper-slap.wav`, `marker-scribble.wav`).

## Danh mục tài liệu

1. [01-visual-tokens.md](./01-visual-tokens.md) — Bảng màu thống nhất (nền giấy cổ + nhấn vàng Vox + đỏ mực + viền sticker trắng).
2. [02-typography.md](./02-typography.md) — Bộ 4 font hỗ trợ đầy đủ dấu tiếng Việt (`Oswald`, `Playfair Display`, `IBM Plex Mono`, `Be Vietnam Pro`).
3. [03-motion-language.md](./03-motion-language.md) — Stop-motion `10 fps`, unfold giấy, chuyển động mảnh ghép từng lớp và tiếng xào xoạt giấy.
4. [04-components-layout.md](./04-components-layout.md) — Thư viện component tái sử dụng (`VoxCutout`, `VoxAccentBlob`, `VoxAnnotation`...) và safe zone `9:16` / `16:9`.
5. [05-performance-i3.md](./05-performance-i3.md) — Quy tắc tối ưu cho máy `Core i3-1005G1` / `12GB RAM` / GPU tích hợp.
