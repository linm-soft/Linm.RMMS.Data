# UX design — Ảnh không chụp từ hệ thống (Cập nhật trạng thái việc)

`/ux-design` · 2026-12-22 · Trạng thái: **đã chốt phương án A (Step 4, 22/12)** — chờ duyệt file này rồi lập plan.
Prototype (Design canvas, riêng tư): https://claude.ai/artifact/UZhKDFqUHX1dvmcSdu9owa — dựng 22/12/2026 từ working tree MFE mobile.
Màn: `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMntProgress/MntProgressPage.tsx` (route cập nhật trạng thái việc, 4 bước).

## 1. Yêu cầu, viết lại

Người làm (đơn vị được giao) đôi khi làm xong việc nhưng quên cập nhật trên app lúc đang ở hiện trường. Hôm nay app không có đường nào cho họ: ô ảnh mốc Bắt đầu / Kết thúc chỉ chụp tại chỗ. Cần một ô check «Không có mặt tại hiện trường» cho phép chọn ảnh có sẵn trong máy, khai thời điểm thực hiện thật và lý do. Việc dùng ảnh này phải được đánh dấu rõ ở mọi nơi, và Tuần kiểm phải chấp nhận khi đánh giá (Bước 4/4) — quản lý cần xem **lý do và ảnh** trước khi chấp nhận.

## 2. Vấn đề hiện tại

| # | Vấn đề | Bằng chứng |
|---|--------|-----------|
| 1 | Ô ảnh mốc chỉ chụp, không chọn thư viện | `renderCapture` → `RouteCaptureControl photoOnly` (`MntProgressPage.tsx:457-484`) |
| 2 | API Start/Finish chỉ nhận `PhotoIds` + GPS lúc gửi, không có cờ / lý do / thời điểm thực tế | `WorkOrderDtos.cs` `StartWorkOrderRequest`, `FinishWorkOrderRequest` |
| 3 | Tuần kiểm không phân biệt ảnh chụp tại chỗ với ảnh tải sau | `WorkOrderPhotoDto` không có trường nguồn ảnh |
| 4 | Header hiện mã thô «repair»; dòng mô tả lặp loại việc | `MntProgressPage.tsx:652` `{wo.workType}`; `.woMeta` có `workTypeLabel` |
| 5 | Ảnh mốc ở Bước 4/4 bị cắt: khung 220px `object-fit: cover`, nửa cột → ảnh ngang còn ~50% bề ngang | `shared/capture/styles.module.css:96,110`; `.photoPair` |

## 3. Phương án

| Phương án | Mô tả | Kết quả |
|-----------|-------|---------|
| **A — Ô check trong thẻ ảnh** | Check, thời điểm, lý do nằm trong cùng `.card` ảnh mốc | **Chọn.** Mọi thứ của một mốc gom một chỗ; không đẩy nút xuống xa |
| B — Ô check tách dưới thẻ ảnh | Check ở hộp riêng dưới thẻ, lý do ở thẻ riêng | Bỏ: người làm thấy «Chụp» trước, dễ không thấy ô check; màn dài hơn |

Cách duyệt: **Tuần kiểm duyệt luôn ở Bước 4/4** (không thêm vai / trạng thái mới). Bỏ phương án «cấp quản lý riêng duyệt trước» vì thêm trạng thái và kéo dài việc.

Cách xét hạn: **theo thời điểm người làm chọn**, chỉ sau khi Tuần kiểm chấp nhận; khi tích chấp nhận hiện cảnh báo so kết quả hạn theo giờ gửi ↔ theo giờ chọn. Bỏ «xét theo giờ gửi» vì việc làm đúng hạn mà cập nhật muộn sẽ thành quá hạn.

## 4. Thiết kế đã chốt

**Người làm — Bước 1/4 Bắt đầu, Bước 3/4 Kết thúc** (chỉ hai ô ảnh bắt buộc):
- Ô check «Không có mặt tại hiện trường» ngay dưới tiêu đề thẻ ảnh (style `.resolvedBox`).
- Check → ô «Chụp» thành «Chọn ảnh» (thư viện máy); bỏ check → xoá ảnh đã chọn, quay về chụp.
- Hiện «Thời điểm bắt đầu / kết thúc thực tế» (`DateInput datetime-local`, mặc định = giờ trong ảnh) và «Lý do dùng ảnh không chụp từ hệ thống», cả hai bắt buộc.
- Chặn: giờ tương lai · Bắt đầu trước ngày giao việc · Kết thúc trước Bắt đầu.
- Vị trí = vị trí trong ảnh (EXIF); không đọc được → «Ảnh không có vị trí». Không lấy GPS lúc tải lên.
- Thẻ ảnh viền `#f0d4a8` + nhãn «Ảnh không chụp từ hệ thống» (`.badge .badgeWarn`); dải nhãn trên ảnh nhỏ.
- Nút mốc khóa khi thiếu ảnh / thời điểm / lý do, kèm dòng `.hintWarn` nói vì sao.

**Tuần kiểm — Bước 4/4 Đánh giá:**
- Header thêm nhãn «Ảnh không chụp từ hệ thống».
- Ảnh mốc: ô 4:3, nền `#1c2834`, `object-fit: contain` (không cắt); nút «So sánh trước / sau» mở màn con `?sub=compare`.
- Khung cam: lý do · thời điểm người làm chọn · giờ trong ảnh · giờ gửi · vị trí · checkbox «Chấp nhận ảnh không chụp từ hệ thống».
- Chưa tích → «Nếu Đạt: chưa xét hạn», «Xác nhận Đạt» khóa. Tích → cảnh báo «Lưu ý khi chấp nhận» (`.failBox`, `role="alert"`), hạn tính theo thời điểm chọn. Không chấp nhận → «Chưa đạt» (luồng cũ).

**Màn So sánh trước / sau:** Trước = ảnh Bắt đầu, Sau = ảnh Kết thúc, mỗi ảnh rộng hết màn, 4:3 contain, «1 / n» + dải chọn ảnh 44px; chạm → trình xem lớn có sẵn. Không thanh nút đáy.

**Sửa kèm:** nhãn tròn loại việc dùng `workTypeLabel` (repair → «Sửa chữa»); bỏ loại việc khỏi `.woMeta`.

Chi tiết từng phần tử (class · lookup key · `data-field`): khung **Spec** trên canvas — map 1-1 khi code.

## 5. Phạm vi (`ux_variants`)

| Màn | Hiện gì |
|-----|---------|
| Cập nhật trạng thái (phone) — `WebRmmsMntProgress` | Toàn bộ §4 |
| Chi tiết việc (phone) — `WebRmmsWork/WorkDetailPage` | Nhãn header + viền cam ảnh mốc |
| Danh sách việc (phone) | Nhãn nhỏ trên thẻ việc |
| Nhật ký việc (phone) | Dòng mốc ghi «Ảnh không chụp từ hệ thống» + lý do + thời điểm chọn |
| Danh sách bảo trì (web desktop) — `Linm.Web.RMMS.Field/MaintenanceListPage` | Nhãn / cột |

App native Android / iOS: không có màn này — không áp.

## 6. Control có sẵn (`ux_component`)

| Control | Khác bản đang chạy | Chốt |
|---------|-------------------|------|
| `RouteCaptureControl` (28 màn dùng) — chế độ chụp | Ô tile «Chọn ảnh» từ thư viện + đọc giờ/GPS EXIF | `layout`: prop mới `source="library"`; mặc định camera, màn khác không đổi |
| `RouteCaptureControl` — chế độ xem | Khung 4:3 `contain` thay vì 220px `cover` | `layout`: prop mới `fit="contain"` + `aspect`; mặc định cover |
| `DateInput` | Không khác | Dùng nguyên |

## 7. Gap API / dữ liệu

- `StartWorkOrderRequest` / `FinishWorkOrderRequest`: + `OffSite`, `OffSiteReason`, `PerformedAt` (UTC). BE: OffSite → bắt buộc lý do + PerformedAt (≤ now, Kết thúc ≥ Bắt đầu, Bắt đầu ≥ ngày giao); `StartedAt`/`FinishedAt` = PerformedAt; lưu thêm giờ gửi; không bắt GPS lúc gửi.
- `WorkOrderPhotoDto`: + `OffSite`, `UploadedAt` (`CapturedAt` = giờ trong ảnh).
- `WorkOrderStatusDto`: + `OffSite`, `OffSiteReason`, `PerformedAt`.
- Review pass: + `AcceptOffSite`; BE từ chối pass khi có mốc OffSite chưa chấp nhận; lưu người / giờ chấp nhận; hạn tính theo PerformedAt sau chấp nhận, lưu thêm kết quả theo giờ gửi.
- DTO danh sách việc (phone + desktop): + cờ `HasOffSitePhoto`.
- Migration `Schema_WorkOrderOffSitePhoto` (.cs + .Designer.cs).
- **Việc riêng, không gộp:** thumbnail ở dịch vụ file (`GET files/{id}/thumb?edge=` — skill `/implement-file-thumbnail`).

## 8. Luật skill (`ux_skill_update` = cập nhật)

`status-flow.md` + **UX-DESIGN-09** đang cấm ảnh thư viện ở Bắt đầu / Kết thúc. Thêm ngoại lệ «không có mặt tại hiện trường»: bắt buộc lý do + thời điểm thực tế + nhãn ở mọi nơi hiện ảnh + người khác vai chấp nhận trước khi Đạt. Sửa kèm `/input-image` `image_source` (thêm `camera_or_library_flagged`). Làm ở Step 6 sau khi code, theo `/update-rules` (Sync Set + bump version).
