# Real-data bind — cuc-mang-luoi-detail (mobile)

| | |
|---|---|
| feature | `cuc-mang-luoi-detail` |
| agent | `agent-data-analy-mobile` |
| packKind | `sheet` |
| mode | `feature_context` |
| taskId | `task_6ef51e8b` |
| at | `2026-11-18T17:18:35.000Z` |
| bffAlign | khớp `cuc-mang-luoi-detail-bff-endpoints.md` · GET `integration/road-routes/{id}` |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | `NetDetailPage.tsx` · `phNetEndpoint.fetchById` · BFF `RoadRoutesMobileController.GetById` · BE `RoadRoutesController.GetById` · entity `RoadRouteEntity` | UI «Không tìm thấy tuyến.» + Thử lại | toast `netLoadError` / API message + empty + retry |
| `catalog` (labels only) | `lookupStatic.ts` `PUBLIC_LOOKUP_STATIC` keys `netDetail*` / `netField*` | — | — |
| `derived` (auth) | `hasAccessToken()` → `publicCucPaths.netLogin` | redirect login | — |

**CTX:** `docs/context/features/cuc-mang-luoi-detail.md` **MISSING** — bind từ web + controller (GAP-DA-REAL cite path có trong repo). **Cấm** invent write API trên slug.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-----|-------------|---------|------------|
| title | Chi tiết tuyến | Text | LOOKUP `netDetailTitle` | **—** | — | yes | gap (native chưa ship) |
| routeId | (id) | PathParam | `—` | path → GET | — | yes | gap |
| code | Mã | Text (RO) | LOOKUP `netFieldCode` | `integration/road-routes/{id}` → `code` | — | yes | gap |
| name | Tên | Text (RO) | LOOKUP `netFieldName` | same → `name` | — | yes | gap |
| routeKind | Loại tuyến | Text (RO) | LOOKUP `netFieldKind` | same → `routeKind` | — | yes | gap |
| roadClass | Cấp đường | Text (RO) | LOOKUP `netFieldClass` | same → `roadClass` | — | yes | gap |
| parent | Tuyến cha | Text (RO) | LOOKUP `netFieldParent` | same → `parentCode`/`parentName` | — | yes | gap |
| notes | Ghi chú | Text (RO) | LOOKUP `netFieldNotes` | same → `notes` | — | yes | gap |
| emptyMiss | Không tìm thấy tuyến. | EmptyChrome | LOOKUP `netDetailMiss` | null/404 | — | yes | gap |
| btnRetry | Thử lại | Button | LOOKUP `netRetry` | re-GET same | — | yes | gap |
| loading | Đang tải… | Progress | LOOKUP `netLoading` | in-flight | — | yes | gap |

**write field = —** mọi hàng · web comment «cấm write».

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `PUBLIC_LOOKUP_STATIC` (web-rmms-cuc-public) | **không** search trên detail · labels local | `lookupStatic.ts` · `useFormOptions('web-rmms-cuc-public')` | Dropdown cứng field values từ demo |
| `road-route` (master entity) | GET by id (owner) · list/search = sibling `cuc-mang-luoi` | `RoadRouteEntity` / Integration seed | invent alternate detail resource |

## §D — Map / vẽ

`map: none`

## §E — Progress / vòng đời

`progress: none` — không status chip / % trên detail RO (DTO `isActive` **không** render trên web P1).

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = GET thật theo id» · CTX file · AC empty/retry/auth · **cấm** write AC |
| Design | control-map khớp §B · dual iOS/Android · conditional parent/notes |
| SA | **không** migration mới · giữ path `integration/road-routes/{id}` · RO only |
| Dev | **cấm** in-app mock DTO · bind BFF GET · empty `—` khi string rỗng |

## § Empty / fail

| Case | UI |
|------|-----|
| Không mạng / 5xx | toast + empty + Thử lại |
| 404 / null DTO | empty `netDetailMiss` + retry |
| Missing id | empty + retry · không GET |
| No token | auth redirect login next list |

## Cấm

| ❌ | ✅ |
|----|-----|
| `demoItems` / hardcode 1 tuyến | GET BFF theo id |
| POST/PUT/DELETE trên slug | RO GET only |
| Path ≠ BFF table | `integration/road-routes/{id}` |
| Ship khi chỉ local array | empty UI hoặc seed DB rồi GET |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T17:18:35.000Z |
| contentHash | sha256:545cac1ebc9dfd51263b86d6627aec52cce30ea2dee28856c53dd5520b8114c9 |
