# Control hint — cuc-ke-hoach-thong-tin (mobile · Kế hoạch · Thông tin chung)

| | |
|---|---|
| feature | `cuc-ke-hoach-thong-tin` |
| title | Thông tin chung |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`list`** (STATUS · URL-MAP · BY-URL) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_2cfef6f3` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `PlanInfoListPage.tsx` `data-testid=cuc-ke-hoach-thong-tin` zones `PH-01..05` |
| ctx | `docs/context/features/cuc-ke-hoach-thong-tin.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsPhPlanInfo/PlanInfoListPage.tsx` |
| webRoute | `/cuc/ke-hoach/thong-tin` · twin `/hoat-dong/ke-hoach/thong-tin` |
| webCommit | `18074c5bc11fa6749e9cb520a13c6dc37d0b850d` (SCREEN-HISTORY) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-18T18:50:00.000Z` |
| thisAction | **List RO work-orders** · search + pager · row → detail · **cấm** gộp detail body / CRUD / `workType=` |

**Cấm:** invent API ngoài `GET /maintenance/work-orders` · ERP.* · mfeStdUrl · ship list từ `demoItems` · watermark · typed CRUD new_page · invent Kind B export/config · `workType=` trên owner (web SSOT).

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-ke-hoach-thong-tin-bff-endpoints.md`](cuc-ke-hoach-thong-tin-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-ke-hoach-thong-tin-action-tree.md`](cuc-ke-hoach-thong-tin-action-tree.md) | 7 tree + share |
| [`cuc-ke-hoach-thong-tin-real-data.md`](cuc-ke-hoach-thong-tin-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `PlanInfoListPage.tsx` · `data-testid=cuc-ke-hoach-thong-tin` · `PH-01..05` · `data-feature=web-rmms-ph-plan-info` |
| Lookup | `lookupStatic.ts` · `PLAN_INFO_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` |
| Paths | `paths.ts` · `PLAN_INFO_PRODUCT` / twin / hub / login |
| Entry parent | `PlanHubPage.tsx` · `data-field=planInfo` → list base |
| API | `maintenanceWorkOrdersEndpoint.getList` · `WO_BASE=/maintenance/work-orders` |
| BE | `WorkOrdersController` `[Route("api/v1/maintenance/work-orders")]` GET list |
| URL-MAP | `/cuc/ke-hoach/thong-tin` · slug `cuc-ke-hoach-thong-tin` · kind **list** · `GET /maintenance/work-orders` |

## UI control — `#sc-cuc-ke-hoach-thong-tin` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Thông tin chung | Text | ≥16 | `LinmTopBar` title | LOOKUP `planInfo.title` |
| navBack | (chrome) | BackButton | 16 | shell / `LinmTopBar` | → hub `cuc-ke-hoach` |
| search `PH-02` | Tìm mã / tiêu đề / tuyến | **SearchText** + submit | label **13** / field **≥16** | phone search form | LOOKUP `searchPh` / `searchBtn` · **không** LinErpListFilterBar Kind B |
| list `PH-03` | danh sách kế hoạch | List | — | `LinmList` / LazyColumn | GET work-orders |
| row.code | Mã | Text | ≥16 | card primary | DTO `code` |
| row.title | Tiêu đề | Text | ≥16 | card title | `title` \|\| `code` |
| row.workType | Loại việc | Chip / Text | 13 | chip | LOOKUP `planInfo.workType.*` |
| row.status | Trạng thái | Chip / Text | 13 | chip | LOOKUP `planInfo.status.*` |
| row.routeName | Tuyến | Text | 13 | meta | LOOKUP `field.route` |
| row.dueAt | Hạn | DateText | 13 | meta | ICT display · LOOKUP `field.dueAt` |
| row.progressPercent | Tiến độ | Text / Progress | 13 | meta | `{n}%` · LOOKUP `field.progress` |
| empty `PH-04` | Không có kế hoạch phù hợp. | EmptyChrome | ≥16 | empty | LOOKUP `planInfo.empty` + retry |
| error `PH-04` | Không tải được danh sách kế hoạch. | Text | ≥16 | error | LOOKUP `loadError` + retry |
| btnRetry | Thử lại | Button | 16 | secondary | re-GET |
| loading | Đang tải… | Progress | — | chrome | LOOKUP `loading` |
| pager `PH-05` | Trang {page}/{total} | Pagination | 13 | prev/next | PAGE_SIZE **20** · LOOKUP `pageOf`/`prev`/`next` |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Thông tin chung | Text | * | LOOKUP | |
| search | Tìm kiếm | SearchText | | local → GET `search` | trim · reset page=1 |
| items[].code | Mã | Text | * | GET | |
| items[].title | Tiêu đề | Text | | GET | fallback code |
| items[].workType | Loại việc | Chip | | GET | repair/inspect/emergency |
| items[].status | Trạng thái | Chip | | GET | new/in_progress/done/cancelled |
| items[].routeName | Tuyến | Text | | GET | |
| items[].dueAt | Hạn | DateText | | GET | |
| items[].progressPercent | Tiến độ | Text | | GET | display only |
| page / pageSize | phân trang | Pagination | * | GET | pageSize=20 |
| empty / error / retry | … | EmptyChrome / Text / Button | | 0 / fail | |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface list · không segment. Entry từ hub `cuc-ke-hoach` row «Thông tin chung».

## § Demo dual

Cùng copy VN từ `PLAN_INFO_LOOKUP_STATIC` · cùng `data-testid=cuc-ke-hoach-thong-tin` / `#sc-cuc-ke-hoach-thong-tin` · cùng zones `PH-01..05` · cùng auth gate · cùng row fields. **Cấm** invent FAB / export / row-menu CRUD không có trên web.

## § Filter / toolbar (list pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | phone search form `PH-02` (draft + submit Tìm) · **không** `LinErpListFilterBar` Kind B | giữ search form parity · **cấm** invent full Kind B filter bar / date cluster |
| Toolbar export | **không** Xuất Excel / Config trên page | **cấm** invent export |
| Grid Kind B full | **không** — mobile drilldown list | cards + pager · không DES-GRID CRUD |
| workType filter | **cấm** (web comment) | **cấm** `workType=` query |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | no | |
| camera | no | |
| offline | no | cần BFF GET · error + retry |
| map | no | |
| biometric | no | |
| push | no | |
| token | **required** | guest → login `next=/cuc/ke-hoach/thong-tin` |

## Hành vi

| Case | UI |
|------|-----|
| Guest | Navigate login `PLAN_INFO_LOGIN` |
| Appear signed-in | GET list page=1 |
| Submit search | page=1 · GET `search` |
| Row tap | push `cuc-ke-hoach-thong-tin-detail` / `{id}` |
| Empty | empty + retry |
| Error / 4xx | error + retry · **cấm** demoItems |
| Pager | prev/next · re-GET |
| Back | pop → `cuc-ke-hoach` |
| Leave dirty | N/A (không form write) |

## UNCLEAR

**none** — web page + URL-MAP + `WorkOrdersController` chốt list RO.

## Handoff → PO

- packKind=`list` · formPattern=N/A (list RO) · AC = auth + search + GET list + cards + pager + empty/error
- sibling detail + twin = `pending_confirm` (GAP-MOB-ACT-06)
- **cấm** AC Lưu/submit / invent workType filter trên slug này
- Grid Kind B full **không** apply — phone list SSOT

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T18:50:00.000Z |
| contentHash | sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd |
| sources | PlanInfoListPage.tsx · lookupStatic.ts · paths.ts · WorkOrdersController.cs · URL-MAP `/cuc/ke-hoach/thong-tin` |
