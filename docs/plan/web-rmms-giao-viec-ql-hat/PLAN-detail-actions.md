# Thanh nút «Chi tiết công việc» theo quyền — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: superpowers:executing-plans (user chọn code ngay trong phiên, 22/12/2026). Steps dùng checkbox.

**Goal:** Thanh nút `/cong-viec/:id` theo phương án B: Trao đổi lên header, thanh đáy ≤ 2 nút, nút dư đặt cạnh thông tin; siết quyền Chuyển tiếp / Xin gia hạn ở máy chủ.

**Architecture:** BE quyết định quyền (cờ trên `GET work-orders/{id}`); FE chọn chỗ đặt nút bằng hàm thuần `dockActions` trong `workDetailView.ts`, `WorkDetailPage` chỉ render.

**Tech Stack:** .NET 8 + xUnit (`Linm.RMMS.WebService`) · React 18 + TS, `node:test` (`Linm.Web.RMMS.Mobile`).

**Spec:** `docs/plan/web-rmms-giao-viec-ql-hat/ux-design-detail-actions.md` · prototype https://claude.ai/artifact/SdG47V9oj5Z7pPi49Va79E (khung B + Spec).

## Global Constraints

- Chuyển tiếp: chỉ `incident:assign` (hoặc unrestricted), chỉ khi `new`.
- Xin gia hạn: chỉ người được giao; trạng thái `new` / `in_progress`; không có đề nghị `pending`. Unrestricted (admin) vẫn được — quyết định của người viết plan, giống `CanReview`.
- Cờ mới `canRequestExtension` trên DTO chi tiết; khác công ty → `false`.
- Nút chính: Giao việc xử lý khi có, không thì nút đầu theo thứ tự Cập nhật trạng thái → Chuyển tiếp → Nhận việc → Xin gia hạn.
- Giữ `id` / `data-field` `btn-mnt-detail-*` · không thêm lookup key · nhãn qua `labelOf` (Top 17 #9).
- Không bump version (Top 17 #17). Không đụng file đang sửa dở của người khác trong hai repo (`git status` có sẵn thay đổi Patrol/Supplement).

## Review Focus

1. Việc không có sự cố gốc (không có Giao việc xử lý) với quản lý → nút kế tiếp lên làm chính, không để thanh rỗng.
2. Người đánh giá lúc `awaiting_review` → chỉ Cập nhật trạng thái (cả hàng), Trao đổi theo `canChat`.
3. Vai chỉ xem (`cucView`) khi việc xong → Nhật ký xử lý vẫn còn ở thanh đáy.
4. Có đề nghị gia hạn đang chờ → không hiện Xin gia hạn dù cờ `true`.
5. `canChat=false` → không gắn nút header (header không còn nút thừa của trang trước).

---

### Task 1: BE — siết quyền + cờ `canRequestExtension`

**Files:**
- Modify: `api/src/RMMS.Service.Api/Domains/Maintenance/Services/WorkOrderActionRules.cs`
- Modify: `api/src/RMMS.Service.Api/Domains/Maintenance/Services/WorkOrderDueExtensionService.cs` (`RequestAsync`)
- Modify: `api/src/RMMS.Service.Api/Domains/Maintenance/Services/WorkOrderService.cs` (map DTO ~L303-320)
- Modify: `api/domains/maintenance/LINM.RMMS.Maintenance.Models/DTOs/WorkOrderDtos.cs` (`bool? CanRequestExtension`)
- Test: `api/tests/RMMS.Service.Api.Tests/WorkOrderForwardClaimTests.cs` · `WorkOrderDueExtensionTests.cs`

**Interfaces — Produces:** `WorkOrderActionRules.CanRequestExtension(WorkOrderCaller caller, string? status, Guid? assigneeUserId) : bool` · JSON `canRequestExtension`.

- [ ] Sửa test: `CanForward_rules` → `("new", true, false, false)`; holder tests (`Holder_forwards…`, `Forward_notifies…`, `Forward_after_start…`, `Detail_returns_forward_and_claim_flags`) truyền `RmmsMobileRoleCatalog.IncidentAssign`; thêm `Holder_without_assign_cannot_forward` (403).
- [ ] Sửa test gia hạn: `Stranger_without_assign_permission_cannot_request` → người có `IncidentAssign` không phải người được giao cũng 403 (đổi tên `Only_assignee_requests`); `Manager_rules…` seed `w2` cho `direct` làm người được giao. Thêm `CanRequestExtension_rules` (Theory: assignee new/in_progress true; awaiting_review/done false; non-assignee có assign false; unrestricted true; read-only false).
- [ ] Thêm test `Detail_returns_can_request_extension` (assignee → true; người khác → false).
- [ ] Chạy: `dotnet test api/tests/RMMS.Service.Api.Tests --filter "FullyQualifiedName~WorkOrderForwardClaim|FullyQualifiedName~WorkOrderDueExtension"` → FAIL.
- [ ] Code: `CanForward` bỏ `isAssignee`; `CanRequestExtension` dùng `WorkOrderDueExtensionRules.CanRequestOn`; `RequestAsync` gọi `CanRequestExtension` (thông báo «Chỉ người được giao xin gia hạn.»); DTO map + reset khi khác công ty.
- [ ] Chạy lại lệnh trên → PASS; `dotnet build` → 0 lỗi.

### Task 2: FE — `dockActions` thuần

**Files:** Modify `src/pages/WebRmmsWork/workDetailView.ts` · Test `workDetailView.test.ts` · Modify `src/services/patrol/types.ts` (`canRequestExtension?: boolean | null`).

**Interfaces — Produces:**
```ts
export type DockKey = 'progress' | 'assign' | 'forward' | 'claim' | 'ext';
export type DockPlan = { primary: DockKey | null; secondary: DockKey | null; due: DockKey[]; who: DockKey[] };
export function dockActions(on: Readonly<Record<DockKey, boolean>>): DockPlan;
```

- [ ] Test (`node --test --experimental-strip-types`): thực hiện `{progress,ext}` → primary progress, secondary ext; quản lý new `{assign,forward,claim}` → assign / forward, who `[claim]`; quản lý đang làm `{assign}` → assign / null; cả hai new `{progress,assign,forward,ext}` → assign / progress, who `[forward]`, due `[ext]`; không sự cố `{forward,claim}` → forward / claim; rỗng → null / null.
- [ ] FAIL → code → PASS.

### Task 3: FE — render phương án B

**Files:** Modify `WorkDetailPage.tsx` · `styles.module.css` · `WebRmmsShell/shellHeaderStore.ts` + `ShellHeader.tsx` (`elementId?: string` → `id` / `data-field` trên nút).

- [ ] `canAskExt` = `row.canRequestExtension === true && canAskDueExtension(status) && !hasPendingExtension(exts)`; `UI_PERMISSION_OFF` giữ hành vi cũ (bỏ cờ).
- [ ] Header: `useShellHeaderActions([{ id:'chat', elementId:'btn-mnt-detail-chat', label: labelOf(L,'work.action.chat','Trao đổi'), icon:'chat', onClick }], Boolean(actions?.chat))` — mảng `useMemo`.
- [ ] Thanh đáy: `secondary` → `.actionSecondary`, `primary` → `.actionPrimary`; `actions.log` vẫn render (Nhật ký); bỏ nút chat khỏi thanh.
- [ ] Nút dư: `due` dưới `.dueRow`, `who` sau `.personLine` người được giao; `div.listCardActions.listCardActionsPrimary` › `button` giữ `id`/`data-field` cũ.
- [ ] CSS: `.listCardActionsPrimary button { color: var(--rmms-wk-primary); font: inherit; font-size: 15px; font-weight: 600; }`.
- [ ] `yarn typecheck` → 0 lỗi; `node --test` các file test trong `WebRmmsWork` + `WebRmmsShell` → PASS.

### Task 4: Docs

- [ ] `ux-design-detail-actions.md`: trạng thái «đã code, chưa commit» + lệch prototype.
- [ ] Note một dòng `context/features/web-rmms-giao-viec-ql-hat.md` (luật quyền nút chi tiết).
- [ ] Không commit khi user chưa yêu cầu.
