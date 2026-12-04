# Real-data bind — cuc-ke-hoach-thong-tin (mobile)

| | |
|---|---|
| feature | `cuc-ke-hoach-thong-tin` |
| agent | `agent-data-analy-mobile` |
| packKind | `list` |
| mode | `feature_context` |
| taskId | `task_2cfef6f3` |
| at | `2026-11-18T18:50:00.000Z` |
| bffAlign | khớp `cuc-ke-hoach-thong-tin-bff-endpoints.md` · GET `maintenance/work-orders` |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | `WorkOrdersController` `[Route("api/v1/maintenance/work-orders")]` · URL-MAP `/cuc/ke-hoach/thong-tin` · `PlanInfoListPage.tsx` | LOOKUP `planInfo.empty` | LOOKUP `planInfo.loadError` + retry |
| `catalog` (labels) | `lookupStatic.ts` `PLAN_INFO_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` | — | — |
| `derived` (auth) | `hasAccessToken()` · `PLAN_INFO_LOGIN` | — | Navigate login |

**CTX:** `docs/context/features/cuc-ke-hoach-thong-tin.md` (written this turn từ web SSOT). **Cấm** invent list mock / `demoItems`.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| title | Thông tin chung | Text | LOOKUP `planInfo.title` | **—** | — | yes | gap |
| search | Tìm mã / tiêu đề / tuyến | SearchText | LOOKUP `searchPh` | query → GET `search` | — | yes | gap |
| items[].code | Mã | Text | LOOKUP `field.code` | `maintenance/work-orders` → `code` | — | yes | gap |
| items[].title | Tiêu đề | Text | LOOKUP `field.title` | → `title` | — | yes | gap |
| items[].workType | Loại việc | Chip | LOOKUP `workType.*` | → `workType` | — | yes | gap |
| items[].status | Trạng thái | Chip | LOOKUP `status.*` | → `status` | — | yes | gap |
| items[].routeName | Tuyến | Text | LOOKUP `field.route` | → `routeName` | — | yes | gap |
| items[].dueAt | Hạn | DateText | LOOKUP `field.dueAt` | → `dueAt` | — | yes | gap |
| items[].progressPercent | Tiến độ | Text | LOOKUP `field.progress` | → `progressPercent` | — | yes | gap |
| page / pageSize | Trang | Pagination | LOOKUP `pageOf` | GET `page`/`pageSize` | — | yes | gap |
| empty | Không có kế hoạch phù hợp. | EmptyChrome | LOOKUP `empty` | **—** (0 items) | — | yes | gap |
| errorMsg | Không tải được danh sách kế hoạch. | Text | LOOKUP `loadError` | **—** | — | yes | gap |
| btnRetry | Thử lại | Button | LOOKUP `retry` | re-GET | — | yes | gap |

**write field=—** toàn bộ (read-only list). **pageSize=20**. **cấm** `workType=` trên owner.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `PLAN_INFO_LOOKUP_STATIC` | **không** search API · file + `useFormOptions('web-rmms-activity')` | file cite | Dropdown cứng copy khác page |
| work-orders | GET `maintenance/work-orders` | DB Maintenance domain | in-app `demoItems` SSOT |

## §D — Map / vẽ

`map: none`

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| `items[].status` | GET DTO | **không** trên slug list | — | chip label LOOKUP |
| `items[].progressPercent` | GET DTO | **không** PATCH trên slug | — | text `{n}%` |

Mutation progress/complete → sibling / `cong-viec*` — **cấm** bind POST trên list owner.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = data thật từ GET work-orders» · AC search/pager/empty/error · auth |
| Design | control-map khớp §B · dual iOS/Android · **không** invent FAB/CRUD/export |
| SA | **không** migration list · giữ path `maintenance/work-orders` · query passthrough |
| Dev | **cấm** mock array SSOT · load BFF · pageSize 20 như web |

## § Empty / fail

| Case | UI |
|------|-----|
| 0 rows | empty `planInfo.empty` + retry |
| Network / 4xx | error `loadError` + retry · **cấm** fallback demoItems |
| Offline | error path · không ship hardcode list |
| Guest | Navigate login · không GET |

## Cấm

| ❌ | ✅ |
|----|-----|
| In-app `demoItems` làm SSOT list | GET BFF → DB |
| Invent POST/create trên slug | sibling / `cong-viec*` |
| Path ≠ `maintenance/work-orders` | URL-MAP + controller |
| `workType=` filter P1 | web comment cấm |
| Bind GET `{id}` trên list | detail slug |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T18:50:00.000Z |
| contentHash | sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd |
