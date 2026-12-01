# UX design — Cập nhật trạng thái công việc (Bắt đầu · Kết thúc · Đánh giá)

**Feature:** `web-rmms-giao-viec-ql-hat` · màn `/cong-viec/progress` (`MntProgressPage`) · phone web ≤ 430
**Prototype:** canvas «Màn hình làm việc — Giao việc · Bắt đầu · Kết thúc · Đánh giá» (khung Hiện tại, A1–A8, B) · user chốt 2026-11-28 «approved start implement UI => BE»
**Luật:** context `web-rmms-giao-viec-ql-hat.md` § 5b (GV-ST-*) · § 5c (GV-EV-*)

## Vấn đề màn cũ

1. Ảnh optional, không lưu lên hồ sơ. Bắt đầu và Kết thúc không cần bằng chứng.
2. Chỉ «Cập nhật» và «Hoàn thành», không có mốc Bắt đầu.
3. Hoàn thành tự đặt `done`, không ai đánh giá.
4. Hai nút xếp dọc.

## Phương án đã chọn

**A — ô chụp nhúng trong màn.** Phương án B (camera toàn màn) bỏ: control chụp dùng chung với Ghi điểm tuần đã có luồng camera riêng, thêm màn nữa là trùng.

| Khung | Trạng thái | Nút (một hàng, phụ trái · chính phải) |
|-------|------------|----------------------------------------|
| A1 | `new` chưa có ảnh | Bắt đầu (khóa) |
| A2 | `new` đã có ảnh | Bắt đầu |
| A3 | `in_progress` | Cập nhật tiến độ · Kết thúc |
| A4 | Kết thúc chưa có ảnh | Quay lại · Kết thúc và gửi đánh giá (khóa) |
| A5 | Kết thúc đủ ảnh | Quay lại · Kết thúc và gửi đánh giá |
| A6 | `awaiting_review` (Tuần kiểm) | Chưa đạt (viền đỏ) · Xác nhận Đạt |
| A7 | Chưa đạt | Quay lại · Gửi chưa đạt (viền đỏ) |
| A8 | Nhật ký | — |

## `{Variants}`

Một màn `/cong-viec/progress`, một code, nhánh theo `status` + `canReview`. Không copy markup. Vai Tuần kiểm vào cùng màn khi `canReview`.

## Control ↔ `layout` / `current` (`ux_component`)

| Control | Quyết định | Ghi chú |
|---------|------------|---------|
| Ô chụp ảnh | `layout` | `RouteCaptureControl` `shutterLayout="tile"` (kiểu Ghi điểm tuần). Chọn ảnh thư viện cũ (`<input type=file>`) bỏ |
| Thẻ Định vị (Ghim vị trí) | `current` | Giữ ở bước Thực hiện cho Cập nhật tiến độ (gate GPS cũ) |
| Thanh nút | `layout` | Dock đáy sau vùng cuộn, hai nút cùng hàng (GAP-ACT-PAIR-01), nút phá huỷ viền đỏ (GAP-ACT-DANGER-01) |

## Gap dữ liệu (đã đóng ở BE cùng turn)

`POST start` · `POST finish` · `POST review` · `progress` nhận `photoIds` · `GET {id}` trả `photos[]`, `startedAt`, `finishedAt`, `reviewResult`, `canReview`. Bảng `rmms_work_order_photos`, migration `Schema_WorkOrderStartFinishReview`.
