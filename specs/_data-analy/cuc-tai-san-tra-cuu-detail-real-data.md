# Real-data bind — cuc-tai-san-tra-cuu-detail (mobile)

| | |
|---|---|
| feature | `cuc-tai-san-tra-cuu-detail` |
| agent | `agent-data-analy-mobile` |
| packKind | `sheet` |
| mode | `feature_context` |
| taskId | `task_9bc547e6` |
| at | `2026-11-19T05:35:00.000Z` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Asset · `RoadAssetsMobileController.GetById` |
| bffAlign | khớp `cuc-tai-san-tra-cuu-detail-bff-endpoints.md` · GET `asset/road-assets/{id}` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | `RoadAssetsController` GET `{id}` · URL-MAP `/cuc/tai-san/tra-cuu/:id` · `AssetSearchDetailPage.tsx` · `assetListEndpoint.fetchById` · BFF table | LOOKUP `assetSearch.detailMiss` + retry | toast message / LOOKUP `loadError` + empty + retry |
| `catalog` (labels) | `lookupStatic.ts` `ASSET_SEARCH_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` · `assetTypeLabel` · statusLabel | — | — |
| `derived` (auth) | `hasAccessToken()` · `ASSET_SEARCH_LOGIN` | — | Navigate login |
| `derived` (display) | `shownRouteName` · `chainageKmOnly` · `formatPinnedLatLong` · `formatIctDisplay` | hide-null Field | — |
| `seedCite` | DB road assets Asset domain | empty miss OK | Dev/QA seed nếu AC cần ≥1 id |

**CTX:** `docs/context/features/cuc-tai-san-tra-cuu-detail.md` (written this turn từ web SSOT). **Cấm** invent detail mock / `demoItems`.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| title | Chi tiết tài sản | Text | LOOKUP `detailTitle` | **—** | — | yes | gap |
| assetId | (id) | PathParam | `—` | path → GET | — | yes | gap |
| code | Mã | DetailField RO | LOOKUP `field.code` | `asset/road-assets/{id}` → `code` | — | yes | gap |
| name | Tên | DetailField RO | LOOKUP `field.name` | → `name` \|\| hide nếu = code | — | yes | gap |
| type | Loại | DetailField RO | LOOKUP `field.type` + `assetTypeLabel` | → `type` | — | yes | gap |
| route | Tuyến | DetailField RO | LOOKUP `field.route` | → `routeName` / `route` | — | yes | gap |
| km | KM | DetailField RO | LOOKUP `field.km` | → `kmFrom`/`kmTo` derived | — | yes | gap |
| status | Trạng thái | DetailField RO | LOOKUP `field.status` + status.* | → `status` | — | yes | gap |
| gps | Định vị | DetailField RO | LOOKUP `field.gps` | → `lat`/`lng` | — | yes | gap |
| updatedAt | Cập nhật | DetailField RO | LOOKUP `field.updated` | → `updatedAt` | — | yes | gap |
| pinMap | Xem trên bản đồ | PrimaryButton | LOOKUP `pinMap` | **—** nav gis | — | yes | gap |
| emptyMiss | Không tìm thấy tài sản. | EmptyChrome | LOOKUP `detailMiss` | null/404 | — | yes | gap |
| btnRetry | Thử lại | Button | LOOKUP `retry` | re-GET | — | yes | gap |
| loading | Đang tải… | Progress | LOOKUP `loading` | in-flight | — | yes | gap |

**write field=—** toàn bộ (read-only sheet). §B path **khớp** BFF table — **không** invent resource · **không** bind list query trên detail.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `ASSET_SEARCH_LOOKUP_STATIC` | **không** search API trên detail · file + `useFormOptions('web-rmms-activity')` | file cite | Dropdown cứng copy khác page |
| asset type labels | `assetTypeLabel` local map | GIS/asset type codes | invent per-type mobile API |
| status labels | LOOKUP `status.active/inactive/unknown` | DTO status codes | invent status API |
| road-assets | GET `asset/road-assets/{id}` | DB Asset domain | in-app `demoItems` SSOT |

## §D — Map / vẽ

`map: nav` — CTA `detail.pinMap` → `/gis?focus={id}` khi có lat+lng · **không** bind map engine / draw trên slug này. Disabled nếu thiếu coords.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| `row` | GET DTO | **không** mutate trên slug | GET refresh appear/retry | fields hide-null |
| Offline / fail | — | network | — | empty/error + retry · **cấm** fake 200 |

`progress: none` lifecycle entity — detail RO refresh only.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = data thật từ GET road-assets/{id}» · AC hide-null/pin/empty/auth · **cấm** write AC |
| Design | control-map khớp §B · dual iOS/Android · pin disabled state |
| SA | **không** migration detail · giữ path `asset/road-assets/{id}` · RO only |
| Dev iOS+Android | **cấm** mock DTO SSOT · load BFF · hide-null như web |

## § Empty / fail

| Case | UI |
|------|-----|
| null / 404 | detailMiss + retry |
| Network / 4xx/5xx | toast + empty + retry · **cấm** fallback demoItems |
| Missing id | failed + empty · không GET |
| Offline | error path · không ship hardcode DTO |
| Guest | Navigate login · không GET |

## Cấm

| ❌ | ✅ |
|----|-----|
| In-app `demoItems` làm SSOT detail | GET BFF → DB |
| Invent POST/PUT/DELETE trên slug | sibling / other owners |
| Path ≠ `asset/road-assets/{id}` | URL-MAP + controller |
| Invent export / edit toolbar | RO sheet parity |
| Bind list search trên detail | list slug |
| ERP.* · mfeStdUrl | Asset domain · native |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T05:35:00.000Z |
| contentHash | sha256:9bbb10c0+529c0371+real-detail-id |
| ctxContentHash | sha256:cuc-tai-san-tra-cuu-detail-ctx-20261119 |
| demoContentHash | N/A |
| versionGate | ok |
| taskId | `task_9bc547e6` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
