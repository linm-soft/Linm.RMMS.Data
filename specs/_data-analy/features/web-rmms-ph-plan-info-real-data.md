# Data-analy — real-data bind — web-rmms-ph-plan-info

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-info` |
| title | Thông tin chung — Live work-orders (unfiltered) |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_a5ac705f` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/maintenance/*` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-info` |
| productRoute | `/cuc/ke-hoach/thong-tin` |
| twinRoutes | hub `/hoat-dong/ke-hoach` · list `/hoat-dong/ke-hoach/thong-tin` |
| domain | Maintenance `work-orders` · cite Auth · **cấm** invent PlanInfo* |
| contentHash | `sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| analyzedAt | `2026-11-14T00:08:19.122Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |

## § Scope

| In | Out |
|----|-----|
| Wire hub `/cuc/ke-hoach` + twin `/hoat-dong/ke-hoach` hàng `planInfo` → list Live GET work-orders **không** `workType` | Nút zone / routine / periodic / emergency · invent PlanInfo* · ERP.* · Web BFF · native · POST/PUT/DELETE P1 |
| LOOKUP_STATIC `planInfo` · bỏ `placeholder` trên hàng đã wire · auth `next=` · giữ public `/cuc`+hotline | Mock list · hardcode VN · map nhãn tờ → AllowedWorkTypes |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-plan-info.md` | — | — |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` § Kế hoạch · plan-info | — | — |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `mfe` | `PlanHubPage.tsx` · Activity `lookupStatic` · routes `cuc/ke-hoach` + `hoat-dong/ke-hoach` | placeholder → wire | — |
| `api` | `WorkOrdersController` · `GET api/v1/maintenance/work-orders` (optional `search`/`page`/`pageSize` · **không** `workType`) | empty state | toast retry · **cấm** alert |
| `api-dto` | `WorkOrderDtos.cs` · `WorkOrderDto` / `WorkOrderPagedResult` | — | — |
| `bff` | Mobile.Bff `:5202` · `MobileApiProxyController` → `mobile-bff/api/v1/maintenance/work-orders` | 503 | retry |
| `bff-web-cite` | `WorkOrdersBffController` `web-bff/api/v1/maintenance` | — | **cấm** dùng trên MFE này |
| `domain-map` | Maintenance · peer row `web-rmms-work` | — | **GAP** slug row `web-rmms-ph-plan-info` · **cấm ERP.*** |
| `peer` | `web-rmms-work` Live work-orders · `web-rmms-ph-net` wire hub→list | peer empty | peer toast |
| `catalog` | LOOKUP_STATIC `web-rmms-activity` (`planInfo` · `placeholder`) | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.planInfo | planInfo | Button/Nav | LOOKUP_STATIC | — | route `/cuc/ke-hoach/thong-tin` (+ twin) | yes | n/a |
| hub.placeholder | placeholder | — | LOOKUP_STATIC | — | **remove** on wired row | yes | n/a |
| list.search | search | Text/Search | copy | `GET …/maintenance/work-orders?search` | — | yes | n/a |
| list.code | Code | Text RO | — | list item | — | yes | n/a |
| list.title | Title | Text RO | — | list item | — | yes | n/a |
| list.routeName | RouteName | Text RO | — | list item | — | yes | n/a |
| list.workType | WorkType | Text RO / Badge | — | list item · **không** query-filter trên slug | — | yes | n/a |
| list.status | Status | Text RO / Badge | — | list item | — | yes | n/a |
| list.dueAt | DueAt | Date RO | — | list item | — | yes | n/a |
| list.progress | ProgressPercent | Text RO | — | list item | — | yes | n/a |
| list.pager | page/pageSize | Pager | — | query | — | yes | n/a |
| detail.* | DTO RO | Text RO | — | `GET …/maintenance/work-orders/{id}` | — | yes | n/a |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=/cuc/ke-hoach/thong-tin` (twin next tương ứng) | yes | n/a |

**Live path (HARD):** `GET mobile-bff/api/v1/maintenance/work-orders` · **cấm** thêm `workType=` trên slug này · **cấm** invent PlanInfo domain · **cấm** ERP.* · **cấm** Web BFF · **cấm** mock list khi GET đã có · **cấm** write APIs P1.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-activity')` | CTX + tờ · keys `planInfo`/`placeholder` | hardcode VN mới |
| work-orders list | `GET mobile-bff/api/v1/maintenance/work-orders` | Maintenance WorkOrder · controller list | Dropdown cứng demo · filter workType trên slug |
| work-orders detail | `GET …/maintenance/work-orders/{id}` | same | invent detail path |
| work-orders init-data | `GET …/maintenance/work-orders/init-data` | opt labels | bắt buộc P1 — **không** |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| map | **none** — không surface map trên slug |
| HARD | **cấm** browser MapService · **cấm** Web BFF tile |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút | PASS (doc) |
| Live work-orders list **unfiltered** | PASS cite API + Mobile proxy |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Twin hub `/hoat-dong/ke-hoach` | PASS same `PlanHubPage` |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Work-order lifecycle write (progress/complete) | **Out** P1 — peer `web-rmms-mnt-*` |
| progress: | **none** trên slug (read ProgressPercent RO only) |

## Handoff

| Role | Dùng |
|------|------|
| PO | Live list RO · no demo · 1 nút · DoD «màn mở = data thật» |
| Design | zones PH-* · reviewUrl · control-map khớp §B |
| SA | DOMAIN-MAP Maintenance row · giữ path đã cite |
| Dev | wire + Live GET · no invent controller · no sibling placeholders |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T00:08:19.122Z` · `changeScope=edit_page`
