# Real-data bind — cuc-tai-san-tra-cuu (mobile)

| | |
|---|---|
| feature | `cuc-tai-san-tra-cuu` |
| agent | `agent-data-analy-mobile` |
| packKind | `list` |
| mode | `feature_context` |
| taskId | `task_6da9e80b` |
| at | `2026-11-18T21:24:50.000Z` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Asset · `RoadAssetsMobileController` |
| bffAlign | khớp `cuc-tai-san-tra-cuu-bff-endpoints.md` · GET `asset/road-assets` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | `RoadAssetsController` `[Route("api/v1/asset/road-assets")]` · URL-MAP `/cuc/tai-san/tra-cuu` · `AssetSearchListPage.tsx` · BFF table | LOOKUP `assetSearch.empty` | LOOKUP `assetSearch.loadError` + retry |
| `catalog` (labels) | `lookupStatic.ts` `ASSET_SEARCH_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` · `assetTypeLabel` | — | — |
| `derived` (auth) | `hasAccessToken()` · `ASSET_SEARCH_LOGIN` | — | Navigate login |
| `seedCite` | DB road assets Asset domain | empty OK | Dev/QA seed nếu AC cần ≥1 row |

**CTX:** `docs/context/features/cuc-tai-san-tra-cuu.md` (written this turn từ web SSOT). **Cấm** invent list mock / `demoItems`.

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| title | Tra cứu, thống kê tài sản | Text | LOOKUP `assetSearch.title` | **—** | — | yes | gap |
| search | Tìm mã / loại / tuyến | SearchText | LOOKUP `searchPh` | query → GET `search` | — | yes | gap |
| items[].code | Mã | Text | LOOKUP `field.code` | `asset/road-assets` → `code` | — | yes | gap |
| items[].name | Tên | Text | LOOKUP `field.name` | → `name` \|\| `code` | — | yes | gap |
| items[].type | Loại | Chip | LOOKUP `field.type` + `assetTypeLabel` | → `type` | — | yes | gap |
| items[].route | Tuyến | Text | LOOKUP `field.route` | → `routeName` / `route` via `shownRouteName` | — | yes | gap |
| page / pageSize | Trang | Pagination | LOOKUP `pageOf` | GET `page`/`pageSize` | — | yes | gap |
| empty | Không có tài sản phù hợp. | EmptyChrome | LOOKUP `empty` | **—** (0 items) | — | yes | gap |
| errorMsg | Không tải được danh sách tài sản. | Text | LOOKUP `loadError` | **—** | — | yes | gap |
| btnRetry | Thử lại | Button | LOOKUP `retry` | re-GET | — | yes | gap |

**write field=—** toàn bộ (read-only list). **pageSize=20**. §B path **khớp** `cuc-tai-san-tra-cuu-bff-endpoints.md` — **không** invent resource · **không** bind GET `{id}` trên list.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| `ASSET_SEARCH_LOOKUP_STATIC` | **không** search API · file + `useFormOptions('web-rmms-activity')` | file cite | Dropdown cứng copy khác page |
| asset type labels | `assetTypeLabel` local map | GIS/asset type codes | invent per-type mobile API |
| road-assets | GET `asset/road-assets` | DB Asset domain | in-app `demoItems` SSOT |

## §D — Map / vẽ

`map: none` trên list. Pin map CTA = detail sibling (`assetSearchGisFocus`) — **không** bind map engine trên slug này.

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| `items[]` | GET DTO | **không** mutate trên slug list | GET refresh appear/search/pager | cards |
| Offline / fail | — | network | — | empty/error + retry · **cấm** fake 200 |

`progress: none` lifecycle entity — list refresh only.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «màn mở = data thật từ GET road-assets» · AC search/pager/empty/error · auth |
| Design | control-map khớp §B · dual iOS/Android · **không** invent FAB/CRUD/export |
| SA | **không** migration list · giữ path `asset/road-assets` · query passthrough |
| Dev iOS+Android | **cấm** mock array SSOT · load BFF · pageSize 20 như web |

## § Empty / fail

| Case | UI |
|------|-----|
| 0 rows | empty `assetSearch.empty` + retry |
| Network / 4xx | error `loadError` + retry · **cấm** fallback demoItems |
| Offline | error path · không ship hardcode list |
| Guest | Navigate login · không GET |

## Cấm

| ❌ | ✅ |
|----|-----|
| In-app `demoItems` làm SSOT list | GET BFF → DB |
| Invent POST/create trên slug | sibling / other owners |
| Path ≠ `asset/road-assets` | URL-MAP + controller |
| Invent type/zone Kind B filter P1 | phone search form only |
| Bind GET `{id}` trên list | detail slug |
| ERP.* · mfeStdUrl | Asset domain · native |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T21:24:50.000Z |
| contentHash | sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0 |
| versionGate | ok |
| taskId | `task_6da9e80b` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
