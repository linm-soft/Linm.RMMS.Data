# Control hint — cuc-tai-san-tra-cuu (mobile · Cục · Tra cứu tài sản)

| | |
|---|---|
| feature | `cuc-tai-san-tra-cuu` |
| title | Tra cứu, thống kê tài sản |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`list`** (STATUS · URL-MAP · BY-URL) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_6da9e80b` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `AssetSearchListPage.tsx` `data-testid=cuc-tai-san-tra-cuu` zones `PH-01..05` |
| ctx | `docs/context/features/cuc-tai-san-tra-cuu.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsPhAssetSearch/AssetSearchListPage.tsx` |
| webRoute | `/cuc/tai-san/tra-cuu` · twin `/hoat-dong/tai-san/tra-cuu` |
| webCommit | `42ad9f632b3884143505b2b32e1c5cfa824715ab` (SCREEN-HISTORY) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-18T21:24:50.000Z` |
| thisAction | **List RO road-assets** · search + pager · row → detail · **cấm** gộp detail body / typed CRUD / invent Kind B filter |

**Cấm:** invent API ngoài `GET /asset/road-assets` · ERP.* · mfeStdUrl · ship list từ `demoItems` · watermark · typed CRUD new_page · invent export/config · bind GET `{id}` trên list.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-tai-san-tra-cuu-bff-endpoints.md`](cuc-tai-san-tra-cuu-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-tai-san-tra-cuu-action-tree.md`](cuc-tai-san-tra-cuu-action-tree.md) | 7 tree + share |
| [`cuc-tai-san-tra-cuu-real-data.md`](cuc-tai-san-tra-cuu-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `AssetSearchListPage.tsx` · `data-testid=cuc-tai-san-tra-cuu` · `PH-01..05` · `data-feature=web-rmms-ph-asset-search` |
| Lookup | `lookupStatic.ts` · `ASSET_SEARCH_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` |
| Paths | `paths.ts` · `ASSET_SEARCH_PRODUCT` / twin / hub / login |
| Entry parent | `AssetHubPage.tsx` · `data-field=assetSearch` → list base |
| API | `assetListEndpoint.fetchList` · `ROAD_ASSETS=/asset/road-assets` |
| BE | `RoadAssetsController` `[Route("api/v1/asset/road-assets")]` GET list |
| BFF | `RoadAssetsMobileController` `[Route("mobile-bff/api/v{v}/asset/road-assets")]` |
| URL-MAP | `/cuc/tai-san/tra-cuu` · slug `cuc-tai-san-tra-cuu` · kind **list** · `GET /asset/road-assets` |

## § Delta Current vs New (`new_page` · BY-URL list)

| ID | Current | New (BY-URL + AssetSearchListPage) | Surface |
|----|---------|-------------------------------------|---------|
| GAP-MOB-CTS-LIST-01 | slug specs draft | Native route `/cuc/tai-san/tra-cuu` · same list RO | screen |
| GAP-MOB-CTS-DATA-01 | — | GET `asset/road-assets` · search/page/pageSize=20 | BFF |
| GAP-MOB-CTS-CRUD-01 | — | **cấm** typed CRUD new_page (list RO only) | pack |
| GAP-MOB-CTS-FILTER-01 | phone search form only | **cấm** invent Kind B filter / export | toolbar |

**OUT:** invent path · ERP.* · mfeStdUrl · `demoItems` · detail body · POST/PUT/DELETE.

## UI control — `#sc-cuc-tai-san-tra-cuu` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Tra cứu, thống kê tài sản | Text | ≥16 | `LinmTopBar` title | LOOKUP `assetSearch.title` |
| navBack | (chrome) | BackButton | 16 | shell / `LinmTopBar` | → hub `cuc-tai-san` |
| search `PH-02` | Tìm mã / loại / tuyến | **SearchText** + submit | label **13** / field **≥16** | phone search form | LOOKUP `searchPh` / `searchBtn` · **không** LinErpListFilterBar Kind B |
| list `PH-03` | danh sách tài sản | List | — | `LinmList` / LazyColumn | GET road-assets |
| row.code | Mã | Text | ≥16 | card primary | DTO `code` |
| row.name | Tên | Text | ≥16 | card title | `name` \|\| `code` |
| row.type | Loại | Chip / Text | 13 | chip | `assetTypeLabel(type)` |
| row.route | Tuyến | Text | 13 | meta | `shownRouteName(routeName, route)` · LOOKUP `field.route` |
| empty `PH-04` | Không có tài sản phù hợp. | EmptyChrome | ≥16 | empty | LOOKUP `assetSearch.empty` + retry |
| error `PH-04` | Không tải được danh sách tài sản. | Text | ≥16 | error | LOOKUP `loadError` + retry |
| btnRetry | Thử lại | Button | 16 | secondary | re-GET |
| loading | Đang tải… | Progress | — | chrome | LOOKUP `loading` |
| pager `PH-05` | Trang {page}/{total} | Pagination | 13 | prev/next | PAGE_SIZE **20** · LOOKUP `pageOf`/`prev`/`next` |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Tra cứu, thống kê tài sản | Text | * | LOOKUP | |
| search | Tìm kiếm | SearchText | | local → GET `search` | trim · reset page=1 |
| items[].code | Mã | Text | | GET | |
| items[].name | Tên | Text | | GET | fallback code |
| items[].type | Loại | Chip | | GET | label via assetTypeLabel |
| items[].routeName / route | Tuyến | Text | | GET | shownRouteName |
| page / pageSize | phân trang | Pagination | * | GET | pageSize=20 |
| empty / error / retry | … | EmptyChrome / Text / Button | | 0 / fail | |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface list · không segment. Entry từ hub `cuc-tai-san` row «Tra cứu, thống kê tài sản».

## § Demo dual

Cùng copy VN từ `ASSET_SEARCH_LOOKUP_STATIC` · cùng `data-testid=cuc-tai-san-tra-cuu` / `#sc-cuc-tai-san-tra-cuu` · cùng zones `PH-01..05` · cùng auth gate · cùng row fields. **Cấm** invent FAB / export / row-menu CRUD không có trên web.

## § Filter / toolbar (list pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | phone search form `PH-02` (draft + submit Tìm) · **không** `LinErpListFilterBar` Kind B | giữ search form parity · **cấm** invent full Kind B / type cluster |
| Toolbar export | **không** Xuất Excel / Config trên page | **cấm** invent export |
| Grid Kind B full | **không** — mobile drilldown list | cards + pager · không DES-GRID CRUD |
| type / zoneOrgCode | endpoint hỗ trợ optional · **không** UI trên list web | **cấm** invent filter chips P1 |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | no | list RO · GPS trên detail |
| camera | no | |
| offline | no | cần BFF GET · error + retry |
| map | no | pin map = detail sibling |
| biometric | no | |
| push | no | |
| token | **required** | guest → login `next=/cuc/tai-san/tra-cuu` |

## Hành vi

| Case | UI |
|------|-----|
| Guest | Navigate login `ASSET_SEARCH_LOGIN` |
| Appear signed-in | GET list page=1 |
| Submit search | page=1 · GET `search` |
| Row tap | push `cuc-tai-san-tra-cuu-detail` / `{id}` |
| Empty | empty + retry |
| Error / 4xx | error + retry · **cấm** demoItems |
| Pager | prev/next · re-GET |
| Back | pop → `cuc-tai-san` |
| Leave dirty | N/A (không form write) |

## UNCLEAR

**none** — web page + URL-MAP + `RoadAssetsController` + `RoadAssetsMobileController` chốt list RO.

## Handoff → PO

- packKind=`list` · formPattern=N/A (list RO) · AC = auth + search + GET list + cards + pager + empty/error
- sibling detail + twin = `pending_confirm` (GAP-MOB-ACT-06)
- **cấm** AC Lưu/submit / invent type filter / export trên slug này
- Grid Kind B full **không** apply — phone list SSOT

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T21:24:50.000Z |
| contentHash | sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0 |
| sources | AssetSearchListPage.tsx · lookupStatic.ts · paths.ts · RoadAssetsController.cs · URL-MAP `/cuc/tai-san/tra-cuu` |
| versionGate | ok |
| taskId | `task_6da9e80b` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
