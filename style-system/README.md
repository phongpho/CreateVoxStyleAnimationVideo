# Editorial Parchment Vox — Style System

Bộ quy chuẩn hình ảnh và chuyển động cá nhân hóa cho project `CreateVoxStyleVideo`, tổng hợp từ 3 video mẫu trong [references/](../references/):

- [ref1_vox_paper_16x9.mp4](../references/ref1_vox_paper_16x9.mp4): **Vox Paper Cutout** (ảnh cut-out sắc nét, chữ sans-serif + serif có gạch chân vẽ tay). *(Lưu ý: dải mặt đường đen trong video 1 chỉ là bối cảnh riêng cho xe tải chạy, KHÔNG dùng làm chân trang mặc định.)*
- [ref2_vintage_doc_9x16.mp4](../references/ref2_vintage_doc_9x16.mp4): **Vintage Archival Documentary** (tông giấy cổ ấm, ảnh polaroid kẹp ghim, dây đỏ nối bằng chứng).
- [ref3_vox_collage_9x16.mp4](../references/ref3_vox_collage_9x16.mp4): **Vox Paper Collage 9:16** (1 nền giấy thống nhất xuyên suốt, mảnh ghép rời từng lớp có viền sticker trắng, đốm vàng xé giấy có tia sunburst, nét bút dạ đỏ khoanh tròn/mũi tên, phụ đề có highlight vàng quét ngang).

## Nguyên tắc cốt lõi (đã khóa chuẩn)

1. **Một nền giấy duy nhất xuyên suốt toàn bộ video**: `parchment` (`#E8D9B5`, `public/textures/parchment.jpg`). Không đổi qua lại giữa nền gỗ / giấy trắng / giấy cổ giữa các cảnh. Các thẻ hồ sơ hoặc thư mục kraft (`#D6BE90`) chỉ được đặt như **tờ giấy rời nằm trên** nền giấy chính.
2. **Không gắn chân trang mặt đường (`TornPaperGround`) làm footer mặc định**: chỉ dùng khi cảnh thực sự có xe cộ hoặc nhân vật đứng/di chuyển trên mặt đường.
3. **Chuyển động xé giấy & mảnh ghép thật kiểu Vox (Cấm thẻ UI web)**:
   - Không xếp 3 hộp chữ nhật bo góc có `border-left` giống slide/web. Dùng `<TornPaperSheet>`, `<NewspaperClipping>` và **bố cục bất đối xứng** (cột so sánh xé giấy, bậc thang chéo, clipping quanh đường thời gian).
   - Mọi ảnh/khối chính xuất hiện bằng hiệu ứng xé giấy **`<PaperRipReveal>`** (lộ dần qua mép răng cưa viền trắng `#FAF7F0`), chuyển cảnh bằng **`paperTearTransition`**, kèm camera 2.5D lia nhẹ **`<VoxCameraStage>`**.
   - Áp chuyển động giật bậc stop-motion (`posterizeFrame` ~`10 fps`) khi giấy bật/mở phẳng lên nền.
   - **Không để màn hình trống đầu cảnh**: trong `0–6 frame` đầu mỗi cảnh phải có ngay tiêu đề và hình chủ đạo.
4. **Âm thanh xé & xào xoạt giấy (Paper Foley SFX)**: Mọi nhịp xé giấy, ảnh bật lên, nhãn dán hoặc chuyển cảnh đều ghép tiếng thật (`paper-rip.wav`, `paper-rustle-1..3.wav`, `paper-crinkle.wav`, `paper-slap.wav`, `marker-scribble.wav`).

## Danh mục tài liệu

1. [01-visual-tokens.md](./01-visual-tokens.md) — Bảng màu thống nhất (nền giấy cổ + nhấn vàng Vox + đỏ mực + viền sticker trắng).
2. [02-typography.md](./02-typography.md) — Bộ 4 font hỗ trợ đầy đủ dấu tiếng Việt (`Oswald`, `Playfair Display`, `IBM Plex Mono`, `Be Vietnam Pro`).
3. [03-motion-language.md](./03-motion-language.md) — Stop-motion `10 fps`, unfold giấy, chuyển động mảnh ghép từng lớp và tiếng xào xoạt giấy.
4. [04-components-layout.md](./04-components-layout.md) — Thư viện component tái sử dụng (`VoxCutout`, `VoxAccentBlob`, `VoxAnnotation`...) và safe zone `9:16` / `16:9`.
5. [05-performance-i3.md](./05-performance-i3.md) — Quy tắc tối ưu cho máy `Core i3-1005G1` / `12GB RAM` / GPU tích hợp.
