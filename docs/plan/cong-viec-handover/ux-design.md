# UX design — Công việc: Nhận việc · Chuyển tiếp · Bỏ giao (2026-12-23)

Màn: RMMS web mobile › Chi tiết công việc (`MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsWork/WorkDetailPage.tsx`).
Prototype: https://claude.ai/artifact/NY7UgVM2WAL7xwnHbqmmiS (khung Spec trên artboard «Vấn đề · Sửa chung · Spec»).

## Vấn đề

1. «Nhận việc» gọi API ngay khi bấm, không xác nhận → bấm nhầm khi kiểm thử là mất người đang giữ.
2. Hộp Chuyển tiếp dùng `PhoneFrameConfirm`: dấu «?» chiếm chỗ, «WO-… · tên» không có nhãn (tên = người đang giữ), nhãn căn giữa / ô căn trái, ô ghi chú kéo giãn, Hủy / Chuyển tiếp xếp dọc (GAP-ACT-PAIR-01), bàn phím che danh sách tìm người.
3. Không có cách gỡ người đang giữ khi nhận / giao nhầm.

## Chốt

- Phương án **B — sheet đáy** cho cả 3 thao tác. Bỏ: **A — hộp giữa màn** (vẫn bị bàn phím che kết quả tìm người).
- Thẻ tóm tắt việc (mã · trạng thái · tên · vị trí · Hạn) + «Đang giữ → Sau khi nhận / Chuyển cho / Sau khi bỏ».
- Nhận việc qua sheet xác nhận. Chuyển tiếp: nút chính khóa đến khi chọn người.
- **Bỏ giao** (un-assign): admin (`Unrestricted`) hoặc mã `rmms-mobile:work-order:unassign` (gói `ADMIN`, `ADMIN-RMMS`). Chỉ việc `new` có người giữ. Kết quả: xóa 4 trường người giữ → «Chưa có người nhận» (chốt B, không trả về người cũ). Giữ «Người giao». Dòng lịch sử `unassign`. Nút ở khối người được giao, chữ đỏ, không lên thanh đáy.
- `{Variants}`: một view `WorkDetailPage` cho mọi vai. Native Android: chưa áp (ngoài phạm vi yêu cầu).

- **Nhận việc xóa «Người giao»** (chốt 2026-12-23): tự nhận không phải giao. `AssignedBy*` = null, `AssignedAt` = lúc nhận. UI: có người giữ + có `assignedAt` + không người giao → «{tên} tự nhận việc» (`selfClaimed`, thẻ danh sách + chi tiết). Người giao cũ chỉ còn ở dòng lịch sử `claim`. Màn sự cố không đổi (`holderSince` lấy `AssignedAt ?? CreatedAt`, không phân biệt được).

- **Lịch sử công việc** (chốt 2026-12-23, H-A): nút pill «Lịch sử» (icon đồng hồ `history`, `DemoIcon`) cạnh tiêu đề thẻ tóm tắt → sheet «Lịch sử công việc» = `WorkTimeline` không lọc, thêm dòng `forward` «Chuyển tiếp» · `claim` «Tự nhận việc» (chấm xám) · `unassign` «Bỏ giao» (chấm đỏ). Mục «Tiến trình xử lý» trên màn giữ nguyên (chỉ mốc làm việc). Trang Nhật ký cũng hiện dòng giao nhận. Dòng giao nhận không còn cắt mốc tóm tắt (`WORK_STEP_KINDS`). Không API mới.

## Control có sẵn (`ux_component`)

| Control | Khác prototype | Chốt |
|---------|----------------|------|
| `SearchInput` (common package) | Prototype vẽ danh sách kết quả ngay dưới ô | `current` — giữ control common (Top 10: không sửa common tại chỗ); danh sách là dropdown của chính control |
| Khung hộp | `PhoneFrameConfirm` → sheet | `layout` — component mới `WorkHandoverSheet`, `PhoneFrameConfirm` không đổi (màn khác giữ nguyên) |

## Code

| Lớp | File |
|-----|------|
| Auth | `API-CORE/Linm.Platform.Authentication/data/navigation/sets/rmms-mobile/permissions.csv` · `package_permissions.csv` |
| BE | `RmmsMobileRoleCatalog.WorkOrderUnassign` · `WorkOrderActionRules.CanUnassign` · `WorkOrderService.UnassignAsync` · `POST api/v1/maintenance/work-orders/{id}/unassign` · DTO `CanUnassign`, `UnassignWorkOrderRequest` · test `WorkOrderForwardClaimTests` |
| FE | `WorkHandoverSheet.tsx` (mới) · `WorkDetailPage.tsx` · `workDetailView.ts` (`DockKey 'unassign'`) · `lookupStatic.ts` · `styles.module.css` (`.handover*`, `.actionDanger`, `.whoDanger`) · `services/patrol/{types,endpoint}.ts` · `rmmsMobilePerm.ts` |

Không migration (cột người giữ đã nullable).

## Lệch prototype

- Nút Hủy dùng `.actionSecondary` của màn (viền 1px `--rmms-wk-primary`) thay `.cancelOutline` 1.5px: cùng chiều cao 48px với nút chính.
- `WorkForwardSheet.tsx` cũ đã xóa (user chốt 2026-12-23) — commit dọn riêng.
