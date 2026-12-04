# Real-data bind — cuc-phien (mobile)

| | |
|---|---|
| feature | `cuc-phien` |
| agent | `agent-data-analy-mobile` |
| packKind | `list` |
| mode | `feature_context` |
| taskId | `task_870db933` |
| at | `2026-11-18T15:41:55.000Z` |
| bffAlign | khớp `cuc-phien-bff-endpoints.md` · GET `patrol/sessions` |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | `PatrolSessionsController` `[Route("api/v1/patrol/sessions")]` · URL-MAP `/cuc/phien` · `CucInspectListPage.tsx` | LOOKUP `route.empty` | LOOKUP `loadError` + retry |
| `derived` (query) | URL `zone`/`from`/`to` từ `cuc-van-hanh` `dashboardLinks.inspect` | — | thiếu query → error **không** GET |
| `catalog` (labels) | `lookupStatic.ts` `CUC_LOOKUP_STATIC` | — | — |

**CTX:** `docs/context/features/cuc-phien.md` **MISSING** — bind từ web page + controller (cite path có trong repo). **Cấm** invent list mock.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| title | Tuần kiểm | Text | LOOKUP `dash.inspect` | **—** | — | yes | gap |
| zoneOrgCode | Khu | QueryText | `—` | query → GET filter | — | yes | gap |
| fromDate | Từ ngày | Date (query) | `—` | query → GET `fromDate` | — | yes | gap |
| toDate | Đến ngày | Date (query) | `—` | query → GET `toDate` | — | yes | gap |
| items[].code | Mã phiên | Text | `—` | `patrol/sessions` → `code` | — | yes | gap |
| items[].route | Tuyến | Text | `—` | `patrol/sessions` → `route` | — | yes | gap |
| items[].plannedDate | Ngày KH | DateText | `—` | `patrol/sessions` → `plannedDate` | — | yes | gap |
| empty | Chưa có đoạn tuyến… | EmptyChrome | LOOKUP `route.empty` | **—** (0 items) | — | yes | gap |
| errorMsg | Không tải được số liệu. | Text | LOOKUP `loadError` | **—** | — | yes | gap |
| btnRetry | Thử lại | Button | LOOKUP `retry` | re-GET `patrol/sessions` | — | yes | gap |

**Fixed filter:** `patrolType=Tuần kiểm`. **write field=—** toàn bộ (read-only list).

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `CUC_LOOKUP_STATIC` (web-rmms-cuc) | **không** search API · `lookupStatic.ts` / `useFormOptions('web-rmms-cuc')` | file cite | Dropdown cứng copy khác page |
| patrol sessions | GET `patrol/sessions` | DB Patrol domain | in-app `demoItems` SSOT |

## §D — Map / vẽ

`map: none`

## §E — Progress / vòng đời

`progress: none` trên UI owner — DTO có `status`/`coveragePercent` nhưng **web không render** · **cấm** invent chip status P1.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = data thật từ GET sessions» · CTX file · AC empty/error/query |
| Design | control-map khớp §B · dual iOS/Android · **không** invent FAB/CRUD |
| SA | **không** migration list · giữ path `patrol/sessions` · query passthrough |
| Dev | **cấm** mock array SSOT · load BFF · pageSize 500 loop như web |

## § Empty / fail

| Case | UI |
|------|-----|
| Query thiếu | error + retry · items=[] |
| 0 rows | empty `route.empty` |
| Network / 4xx | error `loadError` + retry · **cấm** fallback demoItems |
| Offline | error path · không ship hardcode list |

## Cấm

| ❌ | ✅ |
|----|-----|
| In-app `demoItems` làm SSOT list | GET BFF → DB |
| Invent POST/create trên slug | sibling `tuan-kiem-mo-dot` |
| Path ≠ `patrol/sessions` | URL-MAP + controller |
| Render status chip không có trên web | chỉ code/route/plannedDate |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T15:41:55.000Z |
| contentHash | sha256:5867d2ecda8b24b67891a3ae6b51ee4400cf2fd9e90419ebedfbf5cfccc2694d |
