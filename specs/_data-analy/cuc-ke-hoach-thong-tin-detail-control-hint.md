# Control hint — cuc-ke-hoach-thong-tin-detail (mobile · Kế hoạch · Chi tiết)

| | |
|---|---|
| feature | `cuc-ke-hoach-thong-tin-detail` |
| title | Chi tiết kế hoạch |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`sheet`** (STATUS · URL-MAP · BY-URL) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_48c1ae69` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `PlanInfoDetailPage.tsx` `data-testid=cuc-ke-hoach-thong-tin-detail` zone `PH-10` |
| ctx | `docs/context/features/cuc-ke-hoach-thong-tin-detail.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsPhPlanInfo/PlanInfoDetailPage.tsx` |
| webRoute | `/cuc/ke-hoach/thong-tin/:id` · twin `/hoat-dong/ke-hoach/thong-tin/:id` |
| webCommit | `18074c5bc11fa6749e9cb520a13c6dc37d0b850d` (SCREEN-HISTORY) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-18T20:20:00.000Z` |
| thisAction | **Sheet RO work-order detail** · GET by id · fields + empty/retry · **cấm** write / progress / gộp list |

**Cấm:** invent API ngoài `GET /maintenance/work-orders/{id}` · ERP.* · mfeStdUrl · ship fields từ `demoItems` · watermark · typed CRUD new_page · invent Kind B export/config · POST progress/complete trên slug.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-ke-hoach-thong-tin-detail-bff-endpoints.md`](cuc-ke-hoach-thong-tin-detail-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-ke-hoach-thong-tin-detail-action-tree.md`](cuc-ke-hoach-thong-tin-detail-action-tree.md) | 7 tree + share |
| [`cuc-ke-hoach-thong-tin-detail-real-data.md`](cuc-ke-hoach-thong-tin-detail-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `PlanInfoDetailPage.tsx` · `data-testid=cuc-ke-hoach-thong-tin-detail` · `data-zone=PH-10` · `data-feature=web-rmms-ph-plan-info` |
| DTO / client | `WorkOrderDto` · `maintenanceWorkOrdersEndpoint.getById` |
| Lookup | `lookupStatic.ts` · `PLAN_INFO_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` |
| Paths | `paths.ts` · `planInfoDetailPath` · `planInfoListBase` · `PLAN_INFO_LOGIN` |
| Entry parent | `PlanInfoListPage.tsx` row → `planInfoDetailPath(listBase, row.id)` |
| API | `GET /maintenance/work-orders/{id}` |
| BE | `WorkOrdersController` `[Route("api/v1/maintenance/work-orders")]` GET `{id}` |
| URL-MAP | `/cuc/ke-hoach/thong-tin/:id` · slug `cuc-ke-hoach-thong-tin-detail` · kind **sheet** · `GET /maintenance/work-orders/{id}` |
| BY-URL | `cuc-ke-hoach-thong-tin-detail` · sheet · yes |

## UI control — `#sc-cuc-ke-hoach-thong-tin-detail` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Chi tiết kế hoạch | Text | ≥16 | `LinmTopBar` title | LOOKUP `planInfo.detailTitle` |
| navBack | (chrome) | BackButton | 16 | shell / `LinmTopBar` | → list `planInfoListBase` |
| loading | Đang tải… | Progress / HintText | ≥16 | chrome | LOOKUP `planInfo.loading` |
| emptyMiss | Không tìm thấy kế hoạch. | EmptyChrome | ≥16 | empty | LOOKUP `planInfo.detailMiss` · `data-field=emptyState` |
| btnRetry | Thử lại | Button | 16 | secondary | `data-field=errorRetry` · re-GET |
| errorToast | Không tải được… | Toast | — | toast | LOOKUP `planInfo.loadError` (catch) |
| field.code | Mã | Text (RO) | label **13** / value **≥16** | `LinmDetailField` | DTO `code` · empty → `—` |
| field.title | Tiêu đề | Text (RO) | 13 / ≥16 | `LinmDetailField` | `title` trim · empty → `—` |
| field.route | Tuyến | Text (RO) | 13 / ≥16 | `LinmDetailField` | `routeName` |
| field.workType | Loại việc | Text (RO) | 13 / ≥16 | `LinmDetailField` | LOOKUP `planInfo.workType.*` |
| field.status | Trạng thái | Text (RO) | 13 / ≥16 | `LinmDetailField` | LOOKUP `planInfo.status.*` · `canceled`→cancelled |
| field.dueAt | Hạn | DateText (RO) | 13 / ≥16 | `LinmDetailField` | ICT ymd · empty `—` |
| field.progress | Tiến độ | Text (RO) | 13 / ≥16 | `LinmDetailField` | `{n}%` · **cấm** PATCH |
| field.team | Đơn vị | Text (RO) | 13 / ≥16 | `LinmDetailField` | `teamName` |
| field.assignee | Người nhận | Text (RO) | 13 / ≥16 | `LinmDetailField` | `assigneeName` |
| field.note | Ghi chú | Text (RO) | 13 / ≥16 | `LinmDetailField` | `note \|\| description` |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Chi tiết kế hoạch | Text | * | LOOKUP | |
| workId | (path id) | PathParam | * | URL `:id` decode | thiếu → failed + empty · **không** GET |
| code | Mã | Text | * | GET | |
| title | Tiêu đề | Text | | GET | |
| routeName | Tuyến | Text | | GET | |
| workType | Loại việc | Text | | GET | repair/inspect/emergency |
| status | Trạng thái | Text | | GET | new/in_progress/done/cancelled |
| dueAt | Hạn | DateText | | GET | |
| progressPercent | Tiến độ | Text | | GET | display only |
| teamName | Đơn vị | Text | | GET | |
| assigneeName | Người nhận | Text | | GET | |
| note | Ghi chú | Text | | GET | note \|\| description |
| empty / retry | … | EmptyChrome / Button | | null / 4xx | |
| loading | Đang tải… | Progress | | in-flight | |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface sheet detail · không segment. Entry từ list `cuc-ke-hoach-thong-tin` row.

## § Demo dual

Cùng copy VN từ `PLAN_INFO_LOOKUP_STATIC` · cùng `data-testid=cuc-ke-hoach-thong-tin-detail` / `#sc-cuc-ke-hoach-thong-tin-detail` · cùng zone `PH-10` · cùng auth gate · cùng RO fields. **Cấm** invent FAB / edit / export / progress slider không có trên web.

## § Filter / toolbar (sheet pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | **không** | **cấm** invent filter bar |
| Toolbar export | **không** Xuất Excel / Config | **cấm** invent export |
| Form write | **không** — page «ProgressPercent RO · cấm write» | **cấm** POST/PUT/DELETE / progress trên slug |
| Grid Kind B | **không** | sheet fields only |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | no | |
| camera | no | |
| offline | no | cần BFF GET · loading / empty / retry |
| map | no | |
| biometric | no | |
| push | no | |
| token | **required** | guest → login `PLAN_INFO_LOGIN` |

## Hành vi

| Case | UI |
|------|-----|
| Guest | Navigate login `PLAN_INFO_LOGIN` |
| Missing / empty `:id` | failed · empty `detailMiss` + retry · **không** GET |
| Appear (id đủ + token) | GET `maintenance/work-orders/{id}` · show fields |
| GET null / 404 | empty `detailMiss` + retry |
| 4xx/5xx / catch | toast `loadError` (hoặc message API) · empty + retry |
| Back | pop list `planInfoListBase` (product hoặc twin theo pathname) |
| Twin route | cùng page body · slug `hoat-dong-ke-hoach-thong-tin-detail` |

## UNCLEAR

**none** — web page + URL-MAP `GET /maintenance/work-orders/{id}` chốt sheet RO.

## Handoff → PO

| Field | Value |
|-------|-------|
| feature / packKind | `cuc-ke-hoach-thong-tin-detail` / **sheet** |
| phase_from / phase_to | `data_analy` **done** → `po` |
| BFF | `cuc-ke-hoach-thong-tin-detail-bff-endpoints.md` · GET by id |
| Action tree | `cuc-ke-hoach-thong-tin-detail-action-tree.md` |
| Real-data | `cuc-ke-hoach-thong-tin-detail-real-data.md` |
| DoD | màn mở = GET thật theo `:id` · RO fields · empty/retry · auth gate |
| sibling | twin detail enqueue pending_confirm · parent list reuse |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T20:20:00.000Z |
| contentHash | sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034 |
| webCommit | 18074c5bc11fa6749e9cb520a13c6dc37d0b850d |
