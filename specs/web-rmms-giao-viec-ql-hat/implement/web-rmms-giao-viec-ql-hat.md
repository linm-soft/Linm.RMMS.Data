# Implement — web-rmms-giao-viec-ql-hat

> Status: **done** · writtenAt `2026-10-01T04:10:00.000Z` · task `task_d0cb541d`  
> skillVersion: `2026.09.05.03` · packKind: `list` (phone edit) · changeScope: `edit_page`  
> mfeStdUrl: `http://localhost:9301/web-rmms-giao-viec-ql-hat` · roleOnly `/agent-dev`

| | |
|--|--|
| Feature | `web-rmms-giao-viec-ql-hat` |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` |
| BFF | Mobile.Bff `:5202` `mobile-bff/api/v1` |
| Route | alias `/web-rmms-giao-viec-ql-hat` → `/cong-viec` · product assign `?mode=assign` |

## Decisions

- changeScope `edit_page` · **cấm** invent `giao-viec/*` controller/route · **cấm** ERP.* · **cấm** web-bff
- Step 4b / migration **skip** (SA-DEC-06) · reuse Live `CreateWorkOrderRequest`
- CTA `assignCta` iff `roleCaps.qlHat` · **cấm** MANAGER-RMMS suy giao
- GV-F: `/cong-viec?incidentId=|&reportId=|&mode=assign` · hangMuc TT41 static · dueAt hint editable · **omit SlaHours** (cấm 24h)
- List INC: unscoped when qlHat (`camIncidentListNeedsReporterScope`) · RPT history unscoped
- LeaveConfirmModal dirty GV-F · **cấm** native alert/confirm
- Kind B LIST/FILTER/CFG **WAIVE** (phone · GAP-TL-FORMTYPE-01)

## APIs

| Id | Method | Path | Note |
|----|--------|------|------|
| API-WO | POST | `mobile-bff/api/v1/maintenance/work-orders` | DueAt required · no SlaHours |
| API-WO-L | GET | `…/maintenance/work-orders` | WORK-L / GV-W |
| API-INC-A | POST | `…/incident/incidents/{id}/assign` | optional cite after WO |
| API-INC | GET | `…/incident/incidents*` | list/detail · unscoped qlHat |
| API-RPT | GET | `…/patrol/sessions*` | lich-su / detail |
| API-USR | GET | `…/integration/users` | assignee SearchInput |
| API-PROF | GET | `…/auth/profile` | roleCaps.qlHat |

## FE surfaces

| Zone | File / peer |
|------|-------------|
| GV-F | `WebRmmsWork/AssignFormPage.tsx` · `tt41HangMuc.ts` |
| GV-W | `WebRmmsWork/WorkListPage.tsx` hub qlHat · mode=assign switch |
| GV-D-INC | `IncidentDetailPage` / `IncidentListPage` · `paths.workFor` + `mode=assign` |
| GV-D-RPT | `PatrolDetailPage` assignCta → `?reportId=&mode=assign` |
| GV-L-INC | Incident list unscoped for qlHat |
| GV-L-RPT | `HistoryPage` `/tuan-duong/lich-su` (keep) |
| alias | `GiaoViecQlHatAliasRedirect` → `/cong-viec` |
| DES-LEAVE | LeaveConfirmModal on AssignFormPage |

## Build

| Layer | Command | Result |
|-------|---------|--------|
| MFE | `yarn build` (cwd Mobile) | **PASS** (size warnings only) |
| BE | `dotnet build Linm.RMMS.WebService.sln` | **PASS** 0W 0E |
| Step 4b | — | **skip** · DOMAIN-MAP row Maintenance already present |
| Overlay / e2e | — | **cấm** Dev · queued QA |

## Notes — lý trình giao việc (2026-10-07)

- GV-F điền tuyến và cột KM / khoảng cách từ GET sự cố (`kmStart`, `kmEnd`) hoặc ca (`fromKm`, `toKm`). Không nhớ lý trình local. Không bắt nhập lại khi nguồn đã có số km.
- Verify: `yarn typecheck` trong `Linm.Web.RMMS.Mobile`.

## Debt / next

- E2E AC-GV-01…09 · **queued** `/agent-qa*` · live mfeStdUrl
- Team SearchInput = free-text required (no Mobile.Bff org-units forward) · debt soft
- Optional incident assign cite best-effort after WO create

## T-* status

| Id | Status |
|----|--------|
| T-GV-01 · T-PERM-01 | done |
| T-GV-02 · T-GV-05 | done |
| T-GV-03 | done |
| T-GV-04 · T-UI-LEAVE-01 | done |
| T-UI-UX-01 · T-UI-RESP-01 · T-UI-PROD-01 · T-UI-ALIGN-01 | done (phone ≤430) |
| T-BE | N/A (skip) |
| T-QA-GV-01 | pending QA |

## Delta 2026-11-28 — Bắt đầu / Kết thúc bắt buộc ảnh · Đánh giá hoàn thành

UI `Linm.Web.RMMS.Mobile`: `WebRmmsMntProgress/MntProgressPage.tsx` viết lại theo 4 bước (`workFlow.ts` + `workFlow.test.ts`), `RouteCaptureControl` tile, dock hai nút cùng hàng. `workDetailView.detailActions` mở nút «Cập nhật trạng thái» cho Tuần kiểm khi `canReview`. Prototype chốt: `docs/plan/web-rmms-giao-viec-ql-hat/ux-design.md`.
BE `Linm.RMMS.WebService`: `POST work-orders/{id}/start|finish|review` · `progress` nhận `photoIds` và chặn `new` (GV-ST-01) · entity `WorkOrderPhotoEntity` · cột `StartedAt/FinishedAt/Review*` · migration `Schema_WorkOrderStartFinishReview` · `WorkOrderActionRules.CanReview` (Tuần kiểm).
Verify: `yarn typecheck` · `node --experimental-strip-types --test src/pages/WebRmmsMntProgress/workFlow.test.ts` · `dotnet build` · `dotnet test` 665 pass.

| Id | Status |
|----|--------|
| T-GV-ST-UI (GV-ST-01…07) | done, chờ QA trên máy |
| T-GV-EV-UI (GV-EV-01…07) | done, chờ QA trên máy |
| T-GV-ST-BE | done, chưa chạy migration trên DB |
| T-QA-GV-02 | pending QA |

Chưa làm: `Linm.RMMS.FieldService` dùng chung Persistence, cần migration Field riêng khi bật. Mobile.Bff chưa kiểm route `start|finish|review` có đi qua proxy chung. Nút `complete` cũ vẫn có cho MFE desktop `Linm.Web.RMMS.Field`, bỏ qua bước đánh giá.

### Fix 2026-11-28 (sau khi chạy thử)

- Chi tiết công việc có mục «Tiến trình xử lý» (Bắt đầu, ảnh tiến độ, Kết thúc, Đánh giá). `WorkTimeline` dùng chung với Nhật ký công việc.
- `awaiting_review`: nút «Cập nhật trạng thái» chỉ còn khi `canReview` (kể cả khi `UI_PERMISSION_OFF`). Nhãn trạng thái «Chờ đánh giá» thay «Chưa phân loại».
- Quyền đánh giá theo mã `rmms-mobile:finding:confirm` (view v2), không theo tên vai. Admin (unrestricted) đánh giá được mọi việc, kể cả việc giao cho chính mình. Người có mã không tự đánh giá việc của mình.

### Bảng chi tiết trạng thái (2026-11-29)

- Bảng mới `rmms_work_order_statuses` (`WorkOrderStatusEntity`): mỗi lần Bắt đầu, Cập nhật tiến độ, Kết thúc, Đánh giá là một dòng (trạng thái trước / sau, %, ghi chú hoặc lý do, kết quả đánh giá, vị trí, người thao tác, giờ). Chỉ thêm, không sửa.
- `rmms_work_order_photos.WorkOrderStatusId`: ảnh gắn với đúng bước đã đính nó.
- Công việc (`rmms_work_orders`) giữ trạng thái hiện tại và các mốc tóm tắt gần nhất (`StartedAt`, `FinishedAt`, `Review*`). Số lần Chưa đạt đếm từ bảng trạng thái, không có cột đếm.
- `GET work-orders/{id}` trả `statuses[]` (`WorkOrderStatusDto`). Dòng thời gian đọc từ đó; việc cũ chưa có dòng nào thì suy từ mốc tóm tắt như trước.
- Migration: một file `Schema_WorkOrderStatuses` (đã gỡ `Schema_WorkOrderReviewFailCount`). Chưa chạy trên DB. Không backfill việc cũ.

### Bỏ cột trùng trên bảng công việc (2026-11-29)

- `rmms_work_orders` bỏ 7 cột: `StartedAt`, `FinishedAt`, `ReviewResult`, `ReviewedAt`, `ReviewedBy`, `ReviewedByUserId`, `ReviewNote`. `rmms_work_order_photos` bỏ `Phase` (mốc của ảnh = loại bước của dòng trạng thái gắn ảnh).
- API không đổi hình: `GET work-orders/{id}` vẫn trả `startedAt`, `finishedAt`, `reviewResult`, `reviewedAt`, `reviewedBy`, `reviewNote`, `reviewFailCount`, `photos[].phase`, nay tính từ `rmms_work_order_statuses` (`WorkOrderFlowSummary`).
- Chuỗi migration (chưa chạy trên DB thật): `Schema_WorkOrderStatuses` → `Seed_WorkOrderStatusesFromWorkOrders` (chép mốc cũ sang bảng trạng thái, gắn ảnh vào đúng bước) → `Schema_WorkOrderDropFlowColumns`.
- Đã chạy thử cả chuỗi trên DB tạm với dữ liệu mẫu: 8/8 ảnh gắn đúng bước, các cột đã bỏ, việc không có mốc không bị đụng.
