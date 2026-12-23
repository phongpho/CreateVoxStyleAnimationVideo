# Thái úy Lý Thường Kiệt (Phần 1)

- **Slug**: `02-ly-thuong-kiet-p1`
- **Aspect**: `9:16` (`1080×1920`, draft `810×1440`, `30 fps`)
- **Voice**: `vi-VN-NamMinhNeural` (`rate: "+5%"`)
- **Canvas**: Unified `parchment` (`shared/textures/parchment.jpg`)
- **Cách tính tuổi**: Thống nhất theo năm dương lịch (`năm sự kiện − năm sinh`), không trộn tuổi âm.

## Bảng dữ kiện đã đối chiếu từ nguồn chính thống

| Mốc | Dữ kiện sử dụng | Nguồn đối chiếu & lưu ý |
|---|---|---|
| **1019** | Tên thật **Ngô Tuấn**, tự **Thường Kiệt**, sinh tại phường Thái Hòa, kinh thành Thăng Long; cha là **Ngô An Ngữ** (Sùng ban lang tướng). | *Đại Việt sử ký toàn thư*, *Văn bia chùa Linh Xứng (1126)*, chuyên khảo *Lý Thường Kiệt* (GS. Hoàng Xuân Hãn), `baotanglichsu.vn`. |
| **1041** (22 tuổi) | *Sử cũ chép* ông tự tịnh thân, vào cung hầu vua **Lý Thái Tông**, giữ chức *Hoàng môn chi hậu*; sau được ban quốc tính họ **Lý**. | *Đại Việt sử ký tiền biên*, *Lịch triều hiến chương loại chí*, *Việt điện u linh*. **Lưu ý:** chỉ ghi *"sử cũ chép"*, không suy diễn động cơ. |
| **1069** (50 tuổi) | Dưới triều **Lý Thánh Tông**, làm tướng tiên phong Nam chinh đánh Chiêm Thành, bắt sống vua **Chế Củ**. Chế Củ dâng 3 châu **Địa Lý, Ma Linh, Bố Chính** để chuộc mạng. | *Đại Việt sử ký toàn thư*, chuyên khảo *Lý Thường Kiệt* (GS. Hoàng Xuân Hãn). |
| **1072** | Vua **Lý Nhân Tông** (sinh `1066`) lên ngôi năm **6 tuổi**; nhà Tống chuẩn bị xâm lược Đại Việt. | *Đại Việt sử ký toàn thư* (Bản kỷ, Quyển 3), `baotanglichsu.vn`. |
| **1075–1077** *(cầu nối Phần 2)* | Tập kích phủ đầu sang đất Tống (Khâm Châu, Liêm Châu, Ung Châu `1075–1076`), sau đó phòng ngự và phản công trên phòng tuyến **sông Như Nguyệt** (`1076–1077`), giữ vững độc lập. | *Đại Việt sử ký toàn thư*, GS. Hoàng Xuân Hãn. (Chi tiết bài *Nam quốc sơn hà* là tương truyền, sẽ nói rõ ở Phần 2.) |
| **1082–1101** | **19 năm trấn thủ Thanh Hóa** (không thêm chữ "tự nguyện"), chăm lo nghề nông, giữ yên dân sinh, dựng **chùa Linh Xứng** (~1085–1089); văn bia năm **1126** là Bảo vật Quốc gia. | *Văn bia chùa Linh Xứng (1126)* (Bảo vật Quốc gia, Hải Chiếu đại sư soạn), `baotanglichsu.vn`, `thanhhoa.gov.vn`. |
| **1103** (84 tuổi) | Dẹp loạn **Lý Giác** ở Diễn Châu. | *Đại Việt sử ký toàn thư*, *Lịch triều hiến chương loại chí*. |
| **1104** (85 tuổi) | Đánh thắng Chiêm Thành (vua Chế Ma Na), giữ trọn 3 châu phía Nam. | *Đại Việt sử ký toàn thư*, *Lịch triều hiến chương loại chí*. |
| **1105** (86 tuổi) | Qua đời năm `1105`, thọ **86 tuổi**, được truy tặng tước **Việt quốc công**; phò tá trọn 3 triều vua Lý (Thái Tông, Thánh Tông, Nhân Tông). | *Đại Việt sử ký toàn thư*, *Văn bia chùa Linh Xứng (1126)*. |

## Bảng phân cảnh (7 cảnh)

| Cảnh | Trọng tâm | Hình ảnh & Đạo cụ | Chuyển động Vox | SFX |
|---|---|---|---|---|
| `scene1` | Hook: 85 tuổi ra trận, đánh sang đất Tống, thân phận hoạn quan | `cutout_general_portrait.png`, `scene1_vintage_map_north.jpg`, stamp `THÂN PHẬN HOẠN QUAN` | `PaperRipReveal`, `VoxCameraStage`, `VoxAnnotation` | `paper-rip`, `paper-rustle-1..2`, `marker-scribble`, `paper-slap` |
| `scene2` | Ngô Tuấn (1019) & bước ngoặt 1041 (22 tuổi) | `KineticNumber 1019`, `NewspaperClipping`, `cutout_official_seal_scroll.png`, stamp `BAN QUỐC TÍNH HỌ LÝ` | `PaperRipReveal`, `paperTearTransition` | `paper-rip`, `paper-rustle-1`, `paper-slap` |
| `scene3` | Bình Chiêm 1069 & 3 châu mới | `scene3_central_coast_map.jpg`, `cutout_war_drum_spear.png`, 3 mảnh xé `ĐỊA LÝ`, `MA LINH`, `BỐ CHÍNH` | `PaperRipReveal`, `VoxAnnotation` | `paper-rip`, `paper-rustle-1..3`, `marker-scribble` |
| `scene4` | 19 năm trấn thủ Thanh Hóa & chùa Linh Xứng | `KineticNumber 19`, `scene4_nguong_son_pagoda.jpg`, `cutout_linh_xung_stele.png`, stamp `BẢO VẬT QUỐC GIA · 1126` | `PaperRipReveal`, `ParallaxLayer` | `paper-rip`, `paper-crinkle`, `paper-slap` |
| `scene5` | Tuổi 84, 85, 86 (1103–1105) | `cutout_general_portrait.png`, `cutout_war_drum_spear.png`, chuỗi 3 mảnh xé leo chéo | `PaperRipReveal`, `VoxAnnotation` | `paper-rip`, `paper-rustle-1..2`, `marker-scribble`, `dramatic-boomer` |
| `scene6` | 3 triều vua Lý & bản lề 1072 (vua 6 tuổi) | `TornPaperSheet ink`, `KineticNumber 1072`, `cutout_ly_crown_scroll.png`, đối trọng Đại Việt – Nhà Tống | `PaperRipReveal`, `VoxAnnotation` | `paper-rip`, `dramatic-boomer`, `marker-scribble` |
| `scene7` | Cầu nối Phần 2 (1075–1077) | `scene1_vintage_map_north.jpg`, nhãn `1075 · TẬP KÍCH ĐẤT TỐNG`, `1076–1077 · SÔNG NHƯ NGUYỆT`, stamp `HẸN BẠN Ở PHẦN 2` | `PaperRipReveal`, `VoxAnnotation` | `paper-rip`, `marker-scribble`, `paper-slap` |
