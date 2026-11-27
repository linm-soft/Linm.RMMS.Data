# Data-analy — real-data bind — web-rmms-ph-map

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-map` |
| title | Bản đồ số & tra cứu thông tin — Live Gis |
| packKind | `map` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_12559733` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/gis/*` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-map` |
| productRoute | `/cuc/ban-do-so` |
| domain | **Gis** · cite Asset focus · peer `web-rmms-gis` · **cấm** invent PhMap* |
| contentHash | `sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| analyzedAt | `2026-11-13T21:59:27.101Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT |

## § Scope

| In | Out |
|----|-----|
| Wire hub `/cuc/thong-tin` hàng `map` → `/cuc/ban-do-so` · Live GET gis geojson/tiles/layers · giữ `map`/`mapSub` · bỏ `wait` · đổi khỏi `/ban-do` | Nút placeholder khác · `/hoat-dong` invent row · ERP.* · Web BFF · native · POST/PUT/DELETE P1 · draw CRUD |
| LOOKUP_STATIC · auth `next=` · public `/cuc`+hotline | Mock map · hardcode VN · invent PhMapController · route cũ cấm |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-ph-map.md` | — | — |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `research` | `specs/_data-analy/features/web-rmms-ph-research.md` | — | map → Gis |
| `mfe` | `InfoHubPage` · `paths.map` (hiện `/ban-do`) · lookup | placeholder/old path → wire | — |
| `peer` | `web-rmms-gis` CTX + real-data | peer empty | peer toast |
| `api` | `GET gis/geojson/all` · `gis/geojson/tuyen-duong` · `gis/layers` · `gis/tiles/{layer}/{z}/{x}/{y}.pbf` | empty overlay + toast | toast retry · **cấm** alert · map vẫn mở |
| `api-opt` | `GET gis/geojson/incidents` · `gis/basemap-config` · focus `asset/road-assets/{id}` | optional peer | — |
| `bff` | Mobile.Bff `:5202` · GisTiles→MapService | 503 | retry |
| `domain-map` | Gis · peer row `web-rmms-gis` | — | **GAP** slug `web-rmms-ph-map` · **cấm ERP.*** |
| `catalog` | LOOKUP_STATIC `web-rmms-cuc-public` | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| hub.map | map / mapSub | Button/Nav | LOOKUP_STATIC | — | route `/cuc/ban-do-so` | yes | n/a |
| hub.wait | wait | — | LOOKUP_STATIC | — | **remove** on wired row | yes | n/a |
| hub.pathOld | — | — | — | — | **cấm** `/ban-do` · đổi `paths.map` | yes | n/a |
| title | map | Text RO | LOOKUP_STATIC | — | — | yes | n/a |
| search | search | Text/Search | copy | `gis/geojson/*?search=` | filter | yes | n/a |
| overlay.all | — | MapLayer | geojson | `GET gis/geojson/all` | — | yes | n/a |
| overlay.route | — | MapLayer | geojson | `GET gis/geojson/tuyen-duong` | — | yes | n/a |
| overlay.sc | — | MapLayer | geojson | `GET gis/geojson/incidents` opt | — | peer | n/a |
| layers | — | Config RO | — | `GET gis/layers` | toast/sheet P1 | yes | n/a |
| tiles | — | MapTiles | mvt | `GET gis/tiles/{layer}/{z}/{x}/{y}.pbf` | — | yes | n/a |
| basemap.cfg | — | Config RO | — | `GET gis/basemap-config` opt | — | yes | n/a |
| focus | — | MapMarker | road-asset | `GET asset/road-assets/{id}` opt | center Lat/Lng | peer | n/a |
| auth.gate | login | Navigate | — | session | `/dang-nhap?next=/cuc/ban-do-so` | yes | n/a |

**Cấm** invent PhMap domain · **cấm** ERP.* · **cấm** fake GPS · **cấm** hardcode VN · **cấm** mock khi BFF GET đã có · **cấm** write APIs P1 · **cấm** Web BFF base client.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions('web-rmms-cuc-public')` | CTX + tờ · keys `map`/`mapSub`/`wait` | hardcode VN mới |
| geojson | `GET mobile-bff/api/v1/gis/geojson/{layer}` | DOMAIN-MAP Gis | invent `gis-map` / PhMap |
| mvt | `GET …/gis/tiles/…` | MapService via Mobile.Bff | Web BFF tile trên Mobile client |
| layers | `GET …/gis/layers` | Gis | invent layer CRUD P1 |
| road-asset | `GET …/asset/road-assets/{id}` opt focus | Asset cite | invent focus controller |
| profile | `GET auth/profile` opt | Auth | invent user API |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| Engine | MapLibre/clip MVT + geojson overlays trên `/cuc/ban-do-so` · peer gis patterns |
| GPS | me-dot optional · no DB write |
| draw | **OUT** — owner `gis-draw-*` |
| HARD | **cấm** browser MapService trực tiếp · **cấm** Web BFF tile · **cấm** Leaflet-as-app / OSM.org world |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · edit_page · 1 nút | PASS (doc) |
| Live gis geojson/tiles/layers | PASS cite BFF + research + peer |
| Auth gate + public `/cuc`+hotline | PASS cite |
| Đổi path khỏi `/ban-do` | PASS require Dev |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |
| Write CRUD / draw | **Out** P1 |

## Handoff

| Role | Dùng |
|------|------|
| PO | Live map RO · no demo · 1 nút · giữ map/mapSub |
| Design | zones PH-* · reviewUrl |
| SA | DOMAIN-MAP Gis row `web-rmms-ph-map` |
| Dev | wire path + Live GET · no invent controller · cấm `/ban-do` |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e` · `rulesVersion=2026.09.25.2` · `analyzedAt=2026-11-13T21:59:27.101Z` · `changeScope=edit_page`
