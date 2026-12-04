# Real-data bind — tai-san-danh-sach (mobile)

| | |
|---|---|
| feature | `tai-san-danh-sach` |
| agent | `agent-data-analy-mobile` |
| packKind | `list` |
| mode | `feature_context` |
| taskId | `task_cd6e49e5` |
| at | `2026-11-19T13:43:02.000Z` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Asset · `RoadAssetsMobileController` |
| bffAlign | khớp `tai-san-danh-sach-bff-endpoints.md` · GET `asset/road-assets` + `/{id}` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | `RoadAssetsController` `[Route("api/v1/asset/road-assets")]` · URL-MAP `/tai-san/danh-sach` · `AssetListPage.tsx` · BFF table | LOOKUP `empty` / `emptyFilter` | LOOKUP `loadError` / `error` + retry |
| `api` (detail) | GET `asset/road-assets/{id}` · same slug `?id=` | LOOKUP `detail.notFound` | LOOKUP `detail.loadError` + retry |
| `catalog` (labels) | `lookupStatic.ts` `ASSET_LIST_LOOKUP_STATIC` · `useFormOptions('web-rmms-asset-list')` · `assetTypeLabel` | — | — |
| `derived` (auth) | `hasAccessToken()` · guest → `paths.home` | — | Navigate home/login |
| `seedCite` | DB road assets Asset domain | empty OK | Dev/QA seed nếu AC cần ≥1 row |

**CTX:** `docs/context/features/tai-san-danh-sach.md` · peer `web-rmms-asset-list.md`. **Cấm** invent list mock / `demoItems`.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| title | Danh sách tài sản | Text | LOOKUP `title` | **—** | — | yes | gap |
| search | Tìm mã / loại / tuyến… | SearchText | LOOKUP `search` | query → GET `search` | — | yes | gap |
| type (query) | — | — | URL `?type=` | query → GET `type` | — | yes | gap |
| zoneOrgCode (query) | — | — | URL `?zone=` | query → GET `zoneOrgCode` | — | yes | gap |
| items[].name | Tên | Text | — | `asset/road-assets` → `name` \|\| `code` | — | yes | gap |
| items[].type | Loại | Text | `assetTypeLabel` | → `type` | — | yes | gap |
| items[].code | Mã | Text | — | → `code` | — | yes | gap |
| items[].route | Tuyến | Text | — | → `routeName` / `route` | — | yes | gap |
| items[].km | KM | Text | chainage helpers | → `kmFrom`/`kmTo` | — | yes | gap |
| page / pageSize | Trang | Pagination | LOOKUP `page.prev/next` | GET `page`/`pageSize=50` | — | yes | gap |
| empty | Không có tài sản | EmptyChrome | LOOKUP `empty` | **—** (0 items) | — | yes | gap |
| emptyFilter | Không tìm thấy… | EmptyChrome | LOOKUP `emptyFilter` | **—** (search 0) | — | yes | gap |
| errorMsg | Không tải được danh sách | Text | LOOKUP `error`/`loadError` | **—** | — | yes | gap |
| btnRetry | Thử lại | Button | LOOKUP `error.retry` | re-GET | — | yes | gap |
| detail.name | Tên tài sản | ReadonlyField | LOOKUP `detail.name` | GET `/{id}` → name\|code | — | yes | gap |
| detail.type | Tên loại | ReadonlyField | LOOKUP `detail.type` | → `type` | — | yes | gap |
| detail.code | Mã TS | ReadonlyField | LOOKUP `detail.code` | → `code` | — | yes | gap |
| detail.status | Trạng thái | ReadonlyField | LOOKUP `status.*` | → `status` | — | yes | gap |
| detail.updated | Cập nhật lần cuối | ReadonlyField | LOOKUP `detail.updated` | → `updatedAt` ICT | — | yes | gap |
| detail.km | KM | ReadonlyField | LOOKUP `detail.km` | → kmFrom/kmTo | — | yes | gap |
| detail.gps | Định vị | ReadonlyField | LOOKUP `detail.gps` | → lat/lng display | — | yes | gap |
| detail.route | Tuyến | ReadonlyField | LOOKUP `detail.route` | → routeName/route | — | yes | gap |
| pinMap | Xem trên bản đồ | Button | LOOKUP `detail.pinMap` | **—** nav `/ban-do?focus=` | — | yes | gap |

**write field=—** toàn bộ (read-only list+detail). **pageSize=50**. §B path **khớp** BFF table — **không** invent resource · **không** PUT.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `ASSET_LIST_LOOKUP_STATIC` | **không** search API · file + `useFormOptions('web-rmms-asset-list')` | file cite | Dropdown cứng copy khác page |
| asset type labels | `assetTypeLabel` local map | GIS/asset type codes | invent per-type mobile API |
| road-assets | GET `asset/road-assets` (+ `/{id}`) | DB Asset domain | in-app `demoItems` SSOT |

## §D — Map / vẽ

`map: none` trên slug. Pin map CTA `AL-12` = nav `ban-do` reuse (`?focus=`) — **không** bind map engine trên slug này.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| `items[]` | GET list DTO | **không** mutate trên slug | GET refresh appear/search/pager | cards |
| `detail` | GET `/{id}` | **không** PUT | GET on `?id=` | RO fields |
| Offline / fail | — | network | — | empty/error + retry · **cấm** fake 200 |

`progress: none` lifecycle entity — list/detail refresh only.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = data thật từ GET road-assets» · AC search/pager50/detail/pin/empty/error · auth |
| Design | control-map khớp §B · dual iOS/Android · **không** invent FAB/CRUD/export/PUT |
| SA | **không** migration list · giữ path `asset/road-assets` · query passthrough |
| Dev iOS+Android | **cấm** mock array SSOT · load BFF · pageSize 50 như web · detail same-slug |

## § Empty / fail

| Case | UI |
|------|-----|
| 0 rows | empty `empty` / `emptyFilter` + retry (error only) |
| Network / 4xx | error `loadError` + retry · **cấm** fallback demoItems |
| Detail 404 | `detail.notFound` + retry |
| Offline | error path · không ship hardcode list |
| Guest | Empty + Đăng nhập · không GET |

## Cấm

| ❌ | ✅ |
|----|-----|
| In-app `demoItems` làm SSOT list | GET BFF → DB |
| Invent POST/PUT/DELETE trên slug | sibling collect/AI/adjust |
| Path ≠ `asset/road-assets` | URL-MAP + controller |
| Invent Kind B filter chips P1 | debounce search + query passthrough |
| ERP.* · mfeStdUrl | Asset domain · native |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T13:43:02.000Z |
| contentHash | sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44 |
| versionGate | ok |
| taskId | `task_cd6e49e5` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
