# Control hint — tai-san-danh-sach (mobile · Danh sách tài sản `/tai-san/danh-sach`)

| | |
|---|---|
| feature | `tai-san-danh-sach` |
| title | Danh sách tài sản |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`list`** (STATUS · URL-MAP · BY-URL) |
| changeScope | `new_page` (native) · web page live |
| status | **done** |
| taskId | `task_cd6e49e5` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `AssetListPage.tsx` zones `AL-03`…`AL-13` |
| ctx | `docs/context/features/tai-san-danh-sach.md` · peer cite `web-rmms-asset-list.md` (**không** overwrite) |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsAssetList/AssetListPage.tsx` |
| webRoute | `/tai-san/danh-sach` · alias `/asset/list` · detail `?id=` |
| webCommit | `aeb925f656c806a46ec5321503a7d927befff50f` (SCREEN-HISTORY) |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T13:43:02.000Z` |
| thisAction | **List + detail RO same-slug** · search debounce · pager 50 · pin Gis · **cấm** typed CRUD / invent Kind B filter |

**Cấm:** invent API ngoài `GET asset/road-assets` (+ `/{id}`) · ERP.* · mfeStdUrl · ship list từ `demoItems` · watermark · typed CRUD new_page · PUT detail · overwrite peer `web-rmms-asset-list` / desktop `asset`.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`tai-san-danh-sach-bff-endpoints.md`](tai-san-danh-sach-bff-endpoints.md) | 6 BFF · **không invent** |
| [`tai-san-danh-sach-action-tree.md`](tai-san-danh-sach-action-tree.md) | 7 tree + share |
| [`tai-san-danh-sach-real-data.md`](tai-san-danh-sach-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `AssetListPage.tsx` · zones `AL-03`…`AL-13` · `data-field=detail.*` |
| Lookup | `lookupStatic.ts` · `ASSET_LIST_LOOKUP_STATIC` · `useFormOptions('web-rmms-asset-list')` |
| Paths | `paths.ts` · `ASSET_LIST_BASE` / hub `/tai-san` / gis `/ban-do?focus=` |
| Entry parent | hub `tai-san` tileList · Gis trailing list · optional `?type=` / `?zone=` deep-link |
| API | `assetListEndpoint.fetchList` / `fetchById` · `ROAD_ASSETS=/asset/road-assets` |
| BE | `RoadAssetsController` `[Route("api/v1/asset/road-assets")]` |
| BFF | `RoadAssetsMobileController` `[Route("mobile-bff/api/v{v}/asset/road-assets")]` |
| URL-MAP | `/tai-san/danh-sach` · slug `tai-san-danh-sach` · kind **list** · `GET /asset/road-assets` |
| BY-URL | `tai-san-danh-sach` · list · yes |

## § Delta Current vs New (`new_page` · BY-URL list)

| ID | Current | New (BY-URL + AssetListPage) | Surface |
|----|---------|------------------------------|---------|
| GAP-MOB-TSDS-LIST-01 | slug specs draft | Native route `/tai-san/danh-sach` · list+detail RO | screen |
| GAP-MOB-TSDS-DATA-01 | — | GET `asset/road-assets` · search/page/`pageSize=50` · optional type/zoneOrgCode | BFF |
| GAP-MOB-TSDS-DET-01 | — | GET `/{id}` same-slug `?id=` · **cấm** PUT | detail |
| GAP-MOB-TSDS-CRUD-01 | — | **cấm** typed CRUD new_page | pack |
| GAP-MOB-TSDS-FILTER-01 | debounce search + query passthrough | **cấm** invent Kind B FilterBar / export | toolbar |

**OUT:** invent path · ERP.* · mfeStdUrl · `demoItems` · POST/PUT/DELETE · invent type/zone chips UI.

## UI control — `#sc-tai-san-danh-sach` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Danh sách tài sản | Text | ≥16 | `LinmTopBar` | LOOKUP `title` · detail → `detail.title` |
| navBack | Quay lại | BackButton | 16 | shell / `LinmTopBar` | list → hub `tai-san` · detail → clear `?id=` |
| guestGate | Đăng nhập để xem danh sách tài sản. | EmptyChrome | ≥16 | empty | `alGuestGate` / detail gate |
| guestLogin | Đăng nhập | PrimaryButton | ≥16 | CTA | → `/trang-chu` |
| search `AL-03` | Tìm mã / loại / tuyến… | **SearchText** debounce 320ms | label **13** / field **≥16** | phone search | LOOKUP `search` · **không** LinErpListFilterBar |
| list `AL-04` | danh sách tài sản | List | — | `LinmList` / LazyColumn | GET road-assets · PAGE_SIZE **50** |
| row `AL-06` | name / type / code·route·km | ListRow | ≥16 | card | tap → `?id=` |
| row.name | Tên (fallback mã) | Text | ≥16 | primary | `name` \|\| `code` |
| row.type | Loại | Text / Chip | 13 | meta | `assetTypeLabel(type)` |
| row.meta | Mã · Tuyến · KM | Text | 13 | meta | `shownRouteName` + `chainageKmOnly` |
| empty `AL-05` | Không có tài sản / Không tìm thấy… | EmptyChrome | ≥16 | empty | LOOKUP `empty` / `emptyFilter` |
| error `AL-05` | Không tải được danh sách | Text + retry | ≥16 | error | LOOKUP `error` / `loadError` |
| btnRetry | Thử lại | Button | 16 | secondary | re-GET |
| loading | Đang tải… | Progress | — | chrome | LOOKUP `loading` |
| pager | Trước / Sau | Pagination | 13 | prev/next | pageSize **50** · LOOKUP `page.prev`/`page.next` |
| detail fields `AL-11` | name/type/code/status/updated/km/gps/route | ReadonlyField | ≥16 | form RO | LOOKUP `detail.*` |
| pinMap `AL-12` | Xem trên bản đồ | PrimaryButton | ≥16 | CTA | → `/ban-do?focus=` · disable !coords |
| detail empty `AL-13` | Không tìm thấy / load error | EmptyChrome | ≥16 | empty | LOOKUP `detail.notFound` / `detail.loadError` |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Danh sách tài sản | Text | * | LOOKUP | shell |
| search | Tìm kiếm | SearchText | | local debounce → GET `search` | trim · reset page=1 |
| type / zoneOrgCode | (query) | — | | URL deep-link | passthrough · **không** UI chip P1 |
| items[].name/code/type/route/km | row | Text | | GET list | |
| detail.* | Chi tiết RO | ReadonlyField | | GET `/{id}` | **cấm** PUT |
| page / pageSize | phân trang | Pagination | * | GET | pageSize=**50** |
| pinMap | Xem trên bản đồ | Button | | local nav | needs lat/lng |
| empty / error / retry | … | EmptyChrome / Text / Button | | 0 / fail | |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface list(+detail same-slug) · không segment. Entry từ hub `tai-san` tile «Danh sách».

## § Demo dual

Cùng copy VN từ `ASSET_LIST_LOOKUP_STATIC` · cùng zones `AL-*` · cùng auth gate · cùng row + detail fields · cùng pageSize 50 · cùng pin `/ban-do?focus=`. **Cấm** invent FAB / export / row-menu CRUD / PUT.

## § Filter / toolbar (list pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | debounce SearchText `AL-03` · **không** `LinErpListFilterBar` Kind B | parity search · **cấm** invent full Kind B |
| type / zoneOrgCode | URL query passthrough (KCHT/Cục deep-link) · **không** chip UI | giữ query · **cấm** invent chips |
| Toolbar export | **không** Xuất Excel / Config | **cấm** invent export |
| Grid Kind B full | **không** — phone drilldown list | cards + pager · không DES-GRID CRUD |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | display-only | detail `lat`/`lng` · **không** geolocation mới |
| camera | no | |
| offline | no | cần BFF GET · error + retry |
| map | nav only | pin → `ban-do` reuse · **không** map engine trên slug |
| biometric | no | |
| push | no | |
| token | **required** | guest → login / home |

## Hành vi

| Case | UI |
|------|-----|
| Guest | Empty + CTA Đăng nhập → `/trang-chu` |
| Appear signed-in | GET list page=1 |
| Search debounce | page=1 · GET `search` |
| Row tap | same-slug `?id=` · GET detail |
| Detail back | clear `id` · list |
| Pin map | `/ban-do?focus={id}` · disable !coords |
| Empty | empty / emptyFilter + retry (error) |
| Error / 4xx | error + retry · **cấm** demoItems |
| Pager | prev/next · re-GET |
| Back (list) | pop → `tai-san` |
| Leave dirty | N/A (không form write) |

## UNCLEAR

**none** — web page + URL-MAP + `RoadAssetsController` + `RoadAssetsMobileController` chốt list+detail RO.

## Handoff → PO

- packKind=`list` · formPattern=N/A (list+detail RO) · AC = auth + search + GET list + cards + pager50 + detail RO + pin map + empty/error
- detail = same-slug · **không** enqueue sheet riêng
- pin map = reuse `ban-do`
- **cấm** AC Lưu/submit / invent Kind B filter / export / PUT trên slug này

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T13:43:02.000Z |
| contentHash | sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44 |
| sources | AssetListPage.tsx · lookupStatic.ts · paths.ts · endpoint.ts · RoadAssetsController.cs · RoadAssetsMobileController.cs · URL-MAP `/tai-san/danh-sach` |
| versionGate | ok |
| taskId | `task_cd6e49e5` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
