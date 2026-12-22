# UX design — thanh nút «Chi tiết công việc» (`/cong-viec/:id`)

> Chốt với user 22/12/2026 · `/ux-design` Step 4.
> Prototype: https://claude.ai/artifact/SdG47V9oj5Z7pPi49Va79E (khung **B — Trao đổi lên header** + bảng Spec).
> **Trạng thái:** đã code 22/12/2026 (BE `Linm.RMMS.WebService` nhánh `dev` · MFE `Linm.Web.RMMS.Mobile` nhánh `fix-cuc-12`), đã vào commit «upd» `d43acac` + `ac7efe3` (MFE) · `ba84019` (BE), chưa chạy thử trên trình duyệt. Plan: `PLAN-detail-actions.md`.

## 1. Vấn đề

1. Thanh đáy xếp tối đa 7 nút trên một hàng (`WorkDetailPage.tsx` · `.actionDock`). Ở 390 px, chữ gãy thành 3–4 dòng. Trái `button-dock.md` / **GAP-ACT-PAIR-01**: 3 nút trở lên thì chỉ giữ 2 nút ở thanh.
2. Trao đổi là nút chính, còn việc chính của vai (Cập nhật trạng thái / Giao việc xử lý) lại là nút phụ.
3. Quyền ở máy chủ rộng hơn luật nghiệp vụ: quản lý xin gia hạn được, người được giao chuyển tiếp được.
4. Xin gia hạn chưa có cờ quyền. FE tự đoán theo trạng thái, người không đủ quyền chỉ biết khi bấm nhận lỗi 403.

## 2. Luật quyền (đã chốt)

| Nút | Ai thấy | Điều kiện | Nguồn cờ |
|-----|---------|-----------|----------|
| Cập nhật trạng thái | Người được giao | Chưa đóng, chưa chờ đánh giá. Lúc chờ đánh giá: người có `finding:confirm`, không phải người làm (vào màn đánh giá) | `canProgress` / `canReview` (giữ) |
| Xin gia hạn | **Chỉ người được giao** | Chờ xử lý / Đang thực hiện, không có đề nghị chờ duyệt | **mới** `canRequestExtension` |
| Giao việc xử lý | `incident:assign` | Chưa đóng, có sự cố gốc | `canAssign` (giữ) |
| Chuyển tiếp | **Chỉ `incident:assign`** | Chờ xử lý | `canForward` (sửa BE) |
| Nhận việc | `incident:assign` | Chờ xử lý, chưa phải việc của mình | `canClaim` (giữ) |
| Trao đổi | Người được giao · người báo sự cố · `incident:assign` | — | `canChat` (giữ) |

Người có cả hai vai (Hạt trưởng đang giữ việc) thấy nút của cả hai vai.

## 3. Phương án chọn: B — Trao đổi lên header

- **Trao đổi:** nút icon chat ở bên phải header shell, đặt qua `useShellHeaderActions`. Hook này đã có, đang dùng ở `IncidentListPage` và `StaffSessionsPage`.
- **Thanh đáy:** tối đa 2 nút cùng một hàng, phụ bên trái, chính bên phải.
  - Nút chính: Cập nhật trạng thái cho người thực hiện. Giao việc xử lý cho người có quyền giao việc, kể cả người có cả hai vai.
  - Nút phụ: nút đầu tiên còn lại theo thứ tự Cập nhật trạng thái → Giao việc xử lý → Chuyển tiếp → Nhận việc → Xin gia hạn.
  - Còn đúng một nút thì nút đó chiếm cả hàng. Việc không có sự cố gốc (không có Giao việc xử lý) thì nút kế tiếp lên làm nút chính.
- **Nút dư:** đặt cạnh thông tin mà nút đó làm thay đổi, style `.listCardActions` với biến thể chữ primary.
  - Xin gia hạn nằm dưới `.dueRow`.
  - Chuyển tiếp và Nhận việc nằm sau `.personLine` của người được giao.

| Vai · trạng thái | Thanh đáy (phụ · chính) | Trong nội dung |
|------------------|-------------------------|----------------|
| Thực hiện · Chờ xử lý / Đang thực hiện | Xin gia hạn · Cập nhật trạng thái | — |
| Quản lý · Chờ xử lý | Chuyển tiếp · Giao việc xử lý | Nhận việc (khối người được giao) |
| Quản lý · Đang thực hiện | Giao việc xử lý (cả hàng) | — |
| Cả hai · Chờ xử lý | Cập nhật trạng thái · Giao việc xử lý | Chuyển tiếp (khối người được giao) · Xin gia hạn (khối hạn) |
| Cả hai · Đang thực hiện | Cập nhật trạng thái · Giao việc xử lý | Xin gia hạn (khối hạn) |
| Người đánh giá · Chờ đánh giá | Cập nhật trạng thái (cả hàng, vào màn đánh giá) | — |

## 4. Phương án bỏ

| Phương án | Lý do bỏ |
|-----------|----------|
| A — 2 nút + «⋯» | Nút trong «⋯» bị giấu, người dùng có thể không thấy |
| C — Trao đổi ở thanh đáy, nút dư cạnh thông tin | User chọn B |

## 5. `{Variants}`

Một view `WorkDetailPage` (web mobile RMMS), áp cho mọi vai bằng cờ máy chủ. iOS/Android: không áp trong đợt này.

## 6. Control ↔ `layout` / `current` (`ux_component`)

| Control | Khác bản đang chạy | Chốt |
|---------|-------------------|------|
| `.listCardActions` button | Prototype vẽ chữ primary `#0c84c0`, bản đang chạy chữ `rgba(28,28,30,.75)` | `layout`: thêm class biến thể chữ primary, màn khác giữ nguyên |
| Nút header (Trao đổi) | Dùng `useShellHeaderActions` có sẵn | Không có control mới |

## 7. Việc cần làm (map theo Spec)

| # | Repo | Thay đổi |
|---|------|----------|
| 1 | BE `WorkOrderActionRules.cs` | `CanForward` chỉ `caller.CanAssignWork` (bỏ `isAssignee`) · thêm `CanRequestExtension(caller, status, assignee)` = người được giao + trạng thái cho phép |
| 2 | BE `WorkOrderDueExtensionService.RequestAsync` | Chỉ người được giao (bỏ `CanAssignWork`) · thông báo lỗi đổi theo |
| 3 | BE DTO `GET work-orders/{id}` | Thêm `canRequestExtension` (khác công ty → `false`) |
| 4 | FE `workDetailView.ts` | Hàm thuần `dockActions(flags, status)` → `{ bar, dueActs, whoActs }` |
| 5 | FE `WorkDetailPage.tsx` | Trao đổi lên header (`useShellHeaderActions`) · thanh đáy theo `bar` · nút dư theo `dueActs` / `whoActs` · `canAskExt` dùng `canRequestExtension` |
| 6 | FE `styles.module.css` | Biến thể `.listCardActionsPrimary` (chữ primary) |
| 7 | Docs | Dựng lại card harness `cong-viec` (đang stale, ghi sai `UI_PERMISSION_OFF`) |

Giữ testid `btn-mnt-detail-*` và `data-field` cũ. Không thêm lookup key mới.

## 8. Lệch prototype

| Chỗ | Lệch | Lý do |
|-----|------|-------|
| Admin (unrestricted) | Vẫn xin gia hạn được dù không phải người được giao | Giữ quyền quản trị như `CanReview`; luật chốt nói về vai nghiệp vụ |
| Vai chỉ xem, việc xong | Thanh đáy vẫn có «Nhật ký xử lý» | Không thuộc phạm vi prototype, giữ như cũ |
| Header Trao đổi | Nút shell nhận `elementId` / `field` mới để giữ `btn-mnt-detail-chat` | Giữ testid cũ (`/ux-design` Step 5.5) |
