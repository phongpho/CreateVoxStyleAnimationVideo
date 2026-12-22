# 01 — Visual Tokens (Nền Giấy Thống Nhất & Màu Nhấn Vox)

## 1. Bảng màu chuẩn

### A. Nền duy nhất xuyên suốt (`parchment`)
| Token | Hex | Vai trò |
|---|---|---|
| `parchment` | `#E8D9B5` | Nền giấy cổ duy nhất cho **mọi cảnh** |
| `parchmentEdge` | `#A67C4E` | Viền giấy ố vàng, đường viền thẻ tài liệu |
| `folderKraft` | `#D6BE90` | Tờ bìa hồ sơ đặt nghiêng trên nền giấy (tạo lớp chiều sâu, không thay thế nền chính) |
| `cardCream` | `#F5ECDA` | Nền thẻ ghi chú, khung Polaroid, dải nhãn sáng |
| `archiveInk` | `#181512` | Chữ chính, viền băng keo tối, nét vẽ tay |

### B. Màu nhấn Vox Paper Collage
| Token | Hex | Vai trò |
|---|---|---|
| `voxYellow` | `#EAB308` | Đốm tròn giấy xé vàng & tia sunburst phía sau nhân vật/vật thể chính |
| `voxHighlighter` | `#F4CE47` | Vệt bút dạ quang vàng quét ngang phía sau phụ đề và từ khóa |
| `stickerWhite` | `#FAF7F0` | Viền giấy trắng bao quanh ảnh cut-out (cảm giác cắt tay từ tạp chí) |
| `archiveCrimson` | `#A62B20` | Con dấu đỏ, số năm nổi bật, vòng tròn/mũi tên bút dạ đỏ |
| `pushpinRed` | `#B91C1C` | Đinh ghim & dây nối đỏ trên bảng hồ sơ |
| `voxTeal` | `#3F979E` | Màu phụ nhấn dữ liệu/timeline hài hòa trên nền giấy ấm |
| `woodcutOchre` | `#C2521B` | Màu nhấn bậc trung gian |

## 2. Token TypeScript (`src/style/theme.ts`)

```ts
export const THEME = {
  light: { /* giữ tương thích component phụ */ },
  archive: { /* ... */ },
  vox: {
    yellow: '#EAB308',
    highlighter: '#F4CE47',
    stickerWhite: '#FAF7F0',
    folderKraft: '#D6BE90',
    cardCream: '#F5ECDA',
    tealOnPaper: '#2F828A',
  },
} as const;
```

## 3. Quy tắc nền & cắt dán
- Mọi cảnh dùng `<PaperCanvas variant="parchment">` (texture tĩnh `public/textures/parchment.jpg` + vignette nhẹ ở viền ngoài + grain bước nhẹ).
- Ảnh minh họa cut-out phải là PNG trong suốt thật (đã tách viền trắng bằng flood-fill) và bọc trong `<VoxCutout>` để có viền sticker `#FAF7F0` sắc nét (`0px` blur, nhẹ CPU).
- Không dùng `<TornPaperGround />` ở cuối khung hình nếu cảnh không mô tả mặt đường hay mặt đất.
