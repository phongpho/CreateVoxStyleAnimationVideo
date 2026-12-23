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
3. **Style v2 — Đông Á Paper-Cutout Pop-Art (thuần Remotion)**:
   - Cho phép đổi màu nền đậm theo chương trên `<PaperCanvas variant="crimson" | "ochre" | "indigo" | "parchment" />` kèm vân giấy thủ công và rìa báo rách (giữ `parchment` cho các project kiểu v1 cũ nếu cần). Không gắn `<TornPaperGround />` làm chân trang mặc định.
   - Tỉ lệ khung hình chính: **`9:16` (`1080×1920`)**; hỗ trợ **`16:9` (`1920×1080`)** khi người dùng yêu cầu (`SAFE_16X9`, `VIDEO_16X9`).
   - **Vùng chết đáy TikTok `9:16` (`bottom: 0..380px`)**: Giữ bố cục chính lệch lên nửa trên (`top: 200` đến `y ≈ 1420`, cao hơn `SAFE_9X16.bottom = 480`). **Cấm đặt hàng nhân vật, hàng lính, hàng quan hay chi tiết kể chuyện trong `380px` đáy khung hình** (vùng bị tên kênh & mô tả TikTok che).
   - **Chia nhịp kể chuyện theo Beat/Shot (4–7 giây/beat)**: Mỗi cảnh `14–20s` phải tách thành **2–3 beat hình riêng biệt** khớp đúng mốc câu trong `timings.json`, chuyển sân khấu sạch bằng `PaperRipReveal` khi lời thoại đổi ý — không giữ 1 poster tĩnh suốt 18 giây.
   - **Cấm dán lặp khung người/cảnh trang trí**: Không dán lặp cùng một hàng lính, hàng quan hay phông núi/cung điện qua nhiều cảnh như giấy dán tường. Mỗi beat dùng tranh/ảnh riêng minh họa đúng câu đang nói (chỉ tái sử dụng có chủ đích cho callback cốt truyện, vd: bản đồ ở Hook và Kết).
4. **Đúng chất Paper Collage & Pop-Art (Cấm card UI web)**:
   - Không xếp 3 hộp chữ nhật bo góc có `border-left` giống slide/web.
   - Ưu tiên kết hợp `<ImperialTitlePlaque>` (khung cổ kèm ấn triện đỏ nhỏ), `<HalftoneTape>` (băng dính chấm bi halftone), `<PopArtCluster>` (tam giác xanh cobalt, chấm đỏ, zíc-zắc, cánh hoa trôi), `<CutoutPuppet>` (viền giấy trắng dày + nhịp rối giấy 10fps `breathe`/`sway`/`march`/`float`), `<PaperRipReveal>`, `<TornPaperSheet>` / `<NewspaperClipping>`, `paperTearTransition`, `<VoxCameraStage>`, và phụ đề `<TikTokCaptions variant="editorial-stroke" />`.
   - Ghép tiếng xé/xào xoạt giấy (`shared/sfx/paper-rip.wav`, `paper-crinkle.wav`, `paper-rustle-1..3.wav`, `marker-scribble.wav`).
5. **Tối ưu máy `i3-1005G1`**: Giữ `30 fps`, không animate `filter: blur(...)` hay SVG `<feTurbulence>`, dùng `--concurrency=2` (`npm run render:draft` / `npm run render:final`).
6. **QA trước khi bàn giao**: Luôn chạy `npx tsc --noEmit` và `python scripts/render_qa.py --project <slug> --comp <CompId> --tag <tag>` rồi kiểm tra cả `early_sheet.png` lẫn `climax_sheet.png` bằng `read_file`.

## Quy tắc kiểm chứng sử liệu & chống bịa đặt (Nội dung lịch sử / nhạy cảm)

1. **Tuyệt đối không bịa đặt**: Không tự suy diễn, thêm thắt tình tiết, lời thoại, số lượng quân, ngày tháng hay động cơ nhân vật khi không có căn cứ sử liệu.
2. **Tối thiểu 2 nguồn chính thống độc lập**: Đối chiếu chéo ít nhất 2 nguồn đáng tin cậy trước khi đưa dữ kiện vào kịch bản:
   - *Chính sử & sử liệu gốc*: *Đại Việt sử ký toàn thư*, *Việt sử lược*, *Khâm định Việt sử Thông giám cương mục*, *Đại Nam thực lục*, văn bia (*Văn bia chùa Linh Xứng 1126*, Bia Tiến sĩ...), Châu bản.
   - *Cơ quan & công trình nghiên cứu uy tín*: Viện Sử học, Bảo tàng Lịch sử Quốc gia (`baotanglichsu.vn`), Cục Văn thư và Lưu trữ Nhà nước (`archives.org.vn`), Thư viện Quốc gia (`nlv.gov.vn`), hoặc chuyên khảo học thuật uy tín (vd: GS. Hoàng Xuân Hãn, GS. Ngô Đức Thọ).
3. **Phân biệt rõ độ chắc chắn & lưu nguồn**: Tách bạch rõ phần *"chính sử ghi"* với *"tương truyền / truyền thuyết"* hoặc chi tiết còn tranh luận học thuật. Ghi đầy đủ trích dẫn nguồn cho từng mốc vào bảng kiểm chứng trong `projects/<slug>/brief.md`.
4. **Khớp số liệu trên màn hình**: Mọi con số, niên đại, trích dẫn hiển thị qua `KineticNumber`, nhãn năm, stamp hoặc phụ đề phải trùng khớp hoàn toàn với bảng dữ kiện đã kiểm chứng trong `brief.md`.

## Quy tắc viết kịch bản cho tai nghe (Voiceover Script)

1. **Viết cho tai nghe**: Câu ngắn, mỗi câu một ý, mỗi cảnh một trọng tâm; tránh câu nhiều mệnh đề khó nghe.
2. **Không kể như tiểu sử liệt kê theo năm**: Phải có câu hỏi hoặc nghịch lý để giữ chân người xem thay vì đi lần lượt năm này qua năm khác.
3. **Hook trực diện**: Mở đầu bằng câu hỏi hoặc tình huống gây tò mò (tránh mở đầu trống không), hé lộ chi tiết hấp dẫn nhất ngay từ những giây đầu.
4. **Chuyển cảnh bằng mạch chuyện**: Dùng liên từ tự nhiên (`từ đó`, `nhưng`, `khoan đã`, `chưa hết`, `trước sức ép đó`...); cấm chuyển cảnh gượng hoặc lộ thủ thuật (vd: *"mà ta vừa cố ý để dành"*).
5. **Kết mở nếu có nhiều phần**: Kết tập bằng một câu hỏi kéo người xem sang phần tiếp theo.
6. **Chặt chẽ với nguồn & nhất quán tuổi**: Không dùng tính từ phóng đại vô căn cứ (*"chưa từng có"*...). Dùng đúng *"sử cũ chép"* với chi tiết nguồn cổ ghi và không suy diễn động cơ. Không thêm chữ chưa có trích dẫn (vd: *"tự nguyện"*). Thống nhất 1 cách tính tuổi theo năm dương lịch (`năm sự kiện − năm sinh`), không trộn tuổi âm.
