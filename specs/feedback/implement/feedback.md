# Implement — feedback

| Field | Value |
|-------|-------|
| feature | `feedback` |
| this role | `dev` · `/agent-dev` |
| status | `done` |
| changeScope | `edit_page` |
| gap | `crud_formtype` |
| mode | `fix_gaps` |
| autoApprove | **ON** (`task_7442b627`) |
| taskId | `task_7442b627` |
| prior · team_lead | `confirmed` · `task/feedback.md` · `task_d4ec3f5b` |
| updatedAt | `2026-08-16T05:40:00.000Z` |
| versionGate | rechecked |

## retry.ssot_rereview (HARD — live after delta)

Checklist: `tl-grid-ssot` · `list_parity` · `tl-list-shell-height` · tree_master? n/a · form checklist.

| Check | Live | Result |
|-------|------|--------|
| 1× `LinPageLayout` kind=catalog · **cấm** nested `CatalogListShell` | `FeedbackListPage` only | **PASS** |
| `LinCatalogDataGrid` + kéo cột default ON | `catalogListTableConfigFromSchema` | **PASS** |
| Footer `LinCatalogListPagination` · **cấm** footerPagination / pageSizeBar | sizes 50/100/200/500 | **PASS** |
| flex + skeleton · `data-catalog-list-page` | `skeletonRows={8}` | **PASS** |
| toolbar config FULL · `LinCatalogUiSchemaEditorModal` · `useCatalogUiSchema` · `columns={buildDynamicGridColumns(schema, uiColumns)}` | kind=`app-feedbacks` | **PASS** |
| **cấm** `LinListTableConfigModal` · **cấm** `configHint` · **cấm** leftover grid `LinCatalogDataColumn` | none | **PASS** |
| list_parity Kind B A–D + F | Zone C title Design · Zone A badges | **PASS** |
| tree_master? | — | **n/a** |
| Form full-page Z1–Z3 · View=`<dl>` · **cấm** Slideout | no `FeedbackFormSlideout` | **PASS** |
| SearchInput list status + form role/category/status · **cấm** native `<select>` | SearchInput | **PASS** |
| FE perm `integration.feedbacks.*` | `permissions.ts` | **PASS** |
| Delete toolbar + row + Lin `Modal` · **cấm** `window.confirm` | wired | **PASS** |
| Leave-confirm | `useFormLeaveGuard` | **PASS** |

**Cấm** chỉ patch 1 chỗ — `fix_all` GAP-TL-* cùng surface.

## Done this turn (`task_7442b627`)

| Task | Result |
|------|--------|
| T-CTX-01 | context §4 = Code·SenderName·Role·SubmittedAt·Category·Body·Status·UserId · tracking `task_7442b627` |
| T-BE-01 | **verify/no-op** — `AppFeedbacksController` CRUD + GetById · **cấm** ERP.* |
| T-BE-02 | n/a — `Schema_RmmsAppFeedbacks` exists |
| T-BE-SCHEMA-01 | **verify/no-op** — seed keys `code,senderName,role,category,body,submittedAt,status` |
| T-BFF-01 | **verify/no-op** — `BuildListPath()` forwards `Request.QueryString` |
| T-PERM-01 | FE gate keep · BE `[RequirePermission]` debt P1 |
| T-UI-LIST-01 | Zone C **«Danh sách góp ý phần mềm»** · Zone A Kind B + ≠ Cổng người dân (header title node) |
| T-UI-FORM-01 | keep full-page · **cấm** Slideout |
| T-UI-LKP-01 | labels Design §3 Lỗi / Đề xuất / UX / Khác · role 3 · status draft/sent |
| T-UI-FIELD-01 | keep §3 map · code readonly · body textarea |
| T-UI-PROD-01 | form **không** `loadRows`/`genFeedbackCode` · copy/create code `(tự sinh)` · enums `services/feedback/lookups.ts` |
| T-UI-UX-01 | bỏ `filterMaxWidthPx` list · form title **22px** |
| T-UI-ACT-01 | verify Delete Modal + History stub · Tạo mới Zone B |

## Paths (confirmed)

| Layer | Path |
|-------|------|
| BackendRoot | `D:/AI-QLBD/Linm.RMMS.WebService` |
| API | `api/src/RMMS.Service.Api/Domains/Integration/` |
| Entity | `api/shared/RMMS.Service.Persistence/Entities/AppFeedbackEntity.cs` |
| BFF | `bff/domains/integration/LINM.RMMS.Integration.Bff/Controllers/AppFeedbacksBffController.cs` |
| MFE list | `pages/FeedbackListPage/FeedbackListPage.tsx` |
| MFE form | `pages/FeedbackFormPage/FeedbackFormPage.tsx` |
| Lookups | `services/feedback/lookups.ts` |
| Perm | `services/feedback/permissions.ts` |
| Route prefix | `api/v1/integration/feedbacks` |
| catalogKind | `app-feedbacks` |
| mfeStdRoute | `/integration/feedback` |
| mfeStdUrl | `http://localhost:9314/integration/feedback` |

**Cấm** ERP.* — void. **No BE write** this turn.

## Build

```
yarn typecheck → PASS
LINM_RUN_DEV_LOCAL_BUNDLE=1 yarn build → PASS (webpack 5.109.2 · 0 error · size warnings only)
dotnet build → skipped (no API/schema write · T-BE-* verify/no-op)
```

## Debt

| ID | Note |
|----|------|
| SD-AUTH | `[RequirePermission]` TODO BE (CommonLib NuGet) |
| SD-NOTIFY | email/notify P2 |
| SD-MEDIA | P2 |
| History API | modal stub until IAM history |

## Handoff → QA (`/agent-qa`)

| Field | Value |
|-------|-------|
| Next | roleOnly=`qa` · chain ON · autoApprove ON |
| Artifact | `qa/scenarios.md` |
| Roles sau | review = **pending** |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-dev |
| skillVersion | 2026.08.15.5 |
| schemaVersion | qldb-workflow-skill-v1 |
| workflowVersion | 2026.08.15.5 |
| rulesVersion | 2026.08.15.8 |
| generatedAt | 2026-08-16T05:40:00.000Z |
| versionGate | rechecked |
| version_mismatch_action | recheck_new (STATUS) |
| orchestratorSkillVersion | 2026.08.15.5 |
| taskId | `task_7442b627` |

---

## Notes — phone web Góp ý hệ thống (2026-11-11)

- UI: `Linm.Web.RMMS.Mobile` `/toi/gop-y`, `/toi/gop-y/moi`, `/toi/gop-y/:id`. Tab Tôi khi đã đăng nhập.
- API: `POST/GET api/v1/integration/feedbacks` qua mobile-bff catch-all. `POST {id}/status` một bước `pending → confirmed → doing → done`, hoặc `rejected` từ pending/confirmed/doing. Chỉ `employee_id` `linm-soft` hoặc `linm-admin`.
- Xác nhận (`confirmed`) tạo `TicketId` trên server: `TK-yyyyMMdd-####`, seq 4 số theo ngày UTC, không nhận số gõ từ client. `TicketName` nhận tên gõ trên form (tối đa 128); để trống thì lấy `ScreenName`, không có thì `Body`. Ô tên ticket sửa được; ô số ticket chỉ đọc. Khi form xác nhận đang mở, ẩn nút Xác nhận phía trên. GET chi tiết (phiên Linm, chưa có ticket) trả `nextTicketId`. Hoàn thành (`done`) bắt buộc `replyBody`, ảnh phản hồi tùy chọn (`replyMediaIds`).
- Nút Copy / Loại bỏ / Xác nhận / phản hồi: `height` + `flex-basis` = `--rmms-shell-control-h` (44px). Ô nhập xác nhận: `--rmms-shell-field-h` (52px).
- List: user chỉ thấy `UserId` của mình. Phiên Linm thấy mọi bản trong tenant. `?status=` lọc trên server.
- List card (2026-11-14): mỗi thẻ hiện `senderName` với nhãn lookup `sender` (Người gửi), ngay dưới badge. Field đã có trên GET list — không thêm cột.
- Create có `screenName`: bắt buộc nội dung, ảnh tùy chọn. Server ghi `pending`. Create không có `screenName` giữ desktop `draft`/`sent`.
- Ảnh: commit phiên upload thành attachment trước khi lưu và trước khi GET `/files/{id}/object` (GET session id trả 422).
- Migration: `20261110191138_Schema_AppFeedbackScreenMedia` (`ScreenName`, `MediaIds`). `Schema_AppFeedbackTicketTimeline`. `Schema_AppFeedbackReply`.
- Verify: `dotnet ef migrations list` · `dotnet build` API · `yarn typecheck` Mobile. Trên app: user gửi 3 input thấy Chờ xác nhận; user khác không thấy bản đó; phiên Linm chuyển 4 trạng thái và Copy clipboard.

<!-- Version meta: skillVersion=2026.08.15.5 · schemaVersion=qldb-workflow-skill-v1 · workflowVersion=2026.08.15.5 · rulesVersion=2026.08.15.8 · versionGate=rechecked -->

## 2026-12-02 — Dev thread dạng chat (ux-design B)

- MFE: `DevThreadPanel` dùng `LinmChatThread` / `LinmChatComposer` (prop tùy chọn mới) + `DevPinnedBar`; logic `devPinned.ts`, `shared/chat/chatPaging.ts`. Chat sự cố + Chat công việc: bỏ «Tải lại», vuốt ở đáy (`onPullNewer`).
- BE: `GET feedbacks/{id}/messages?before=&take=` (không tham số = như cũ); web BFF chuyển query string.
- Plan: `docs/plan/feedback/2026-12-02-dev-thread-chat-plan.md`.
- 2026-12-02 (sau): thread / composer / toolbar / paging chuyển sang common `@linm-soft-org/linm-web-common-components@1.76.0` (`LinmChatThread`, `LinmChatComposer`, `LinmChatToolbar`, `useChatThreadPaging`, `linmChatStyles`); RMMS chỉ giữ `useRmmsChat`, `formatChatTime`, khung trang `chatShell.module.css`. Chat sự cố / công việc có thêm tải tin cũ (`useConversationChat.loadOlder` — cần MessageService có `before`). Plan: `docs/plan/feedback/2026-12-02-chat-common-plan.md`.
- 2026-12-03: `FeedbackDetailPage` thẻ tóm tắt `.summary` (dùng chung màu trạng thái với `.card`), bỏ dòng tên/mã ticket + badge trùng ở tab Chi tiết; tab theo `?tab=dev` (`useSearchParams`, replace). `tabBarRules.hidesTabBar`: `/toi/gop-y/:id?tab=dev` ẩn tab dưới (+ test). Verify: `yarn typecheck` · `npx tsx --test src/pages/WebRmmsShell/tabBarRules.test.ts src/pages/WebRmmsFeedback/*.test.ts`.
- 2026-12-03: `DevPinnedBar` nút ✕ đóng thanh gợi ý (theo id tin, `localStorage` `rmms.feedback.devPinClosed` ≤200 id; tin chờ mới → hiện lại; chip gợi ý trong ô nhập giữ nguyên). Logic `devPinned.closePin/readClosedPins` + test.
