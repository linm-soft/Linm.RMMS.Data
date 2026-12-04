# Real-data bind — ban-do

| | |
|---|---|
| feature | `ban-do` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Gis (+ Asset focus) · peer `gis-map` |
| taskId | `task_b71109b8` |
| packKind | `map` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | CTX `ban-do.md` · `GisMapController` · BY-URL `/ban-do` · `GisMapPage.tsx` · BFF table | Empty overlay · map mở · Fit clip | toast · map mở · **cấm** fake 200 |
| `api` | `RoadAssetsController.GetById` khi focus Id | skip focus · fit all | toast · keep map |
| `geo` | `gis/tiles/*` clip MVT | clip vẫn render | toast tile fail |
| `derived` | `properties.layer` → isolate ts/sc/corridor | missing → all | — |
| `seedCite` | DB road assets mappable · GIS corridor | empty overlay OK | Dev/QA seed nếu AC cần ≥1 pin |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| mapHost | Bản đồ | Map | — | appear = GET geojson + tiles | — | yes (`GisMapPage`) | yes |
| overlayTs | Tài sản pins | MapPin | — | `GET gis/geojson/all` | — | yes | yes |
| overlaySc | Sự cố pins | MapPin | — | `GET gis/geojson/incidents` | — | yes | yes |
| corridor | Hành lang | Polyline | — | `GET gis/geojson/tuyen-duong` | — | yes | yes |
| clusters | Cụm | MapPin | — | `GET gis/clusters` | — | yes | yes |
| focusPin | Ghim focus | MapPin | — | `GET asset/road-assets/{id}` | — | yes | yes |
| searchHint | Tìm… | SearchField | — | `?search=` / local | — | yes | yes |
| baseStd/Sat | Tiêu chuẩn/Vệ tinh | Chip | — | tiles local · opt basemap-config | — | yes | yes |
| fitAll | Toàn tuyến | Chip | — | local fit | — | yes | yes |
| lg* | Legend | Chip | — | local isolate | — | yes | yes |
| navLayers | Lớp | TextButton | — | toast · opt `GET gis/layers` | — | n/a | yes |
| navList | Danh sách | TextButton | — | local nav | — | n/a | yes |
| navBack | (hub) | BackButton | — | local | — | n/a | yes |

§B path **khớp** `ban-do-bff-endpoints.md` — **không** invent `ban-do` resource · **không** pin từ `incident/incidents`.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| GIS layers | `GET gis/layers` | GisMapSeed.Layers | Invent mobile layer controller |
| Basemap | clip tiles · `gis/basemap-config` | map-service | OSM.org/Esri/Google MFE |
| Asset types on map | geojson layerCode | DOMAIN Gis | Invent per-type mobile API |

## §D — Map / vẽ (`packKind=map`)

| Mục | Ghi |
|-----|-----|
| Engine | MapLibre clip / BFF MVT — CTX + `/agent-dev-oms-map` R1–R11 · **cấm invent** SDK |
| Tools | **View/isolate/fit only** P1 — **không** Point/Line/Polygon draw (OUT drawings*) |
| Layer | `ts` · `sc` · `corridor` · type codes từ layers |
| Load | GET geojson / clusters / tiles — cite §B |
| Save | **none** P1 map view |
| Pick | legend isolate **trước** khi filter visual — yes |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| Overlay features | DB → Gis geojson | asset/incident siblings | GET refresh appear | pins |
| Isolate | local chip | user | — | show/hide |
| Basemap | local tile key | user | — | std/sat |
| Focus | nav + GetById | detail CTA | GET by id | center |
| Offline / fail | — | network | — | empty + toast · map mở |

`progress: none` lifecycle entity — overlay refresh only.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «map mở = pin thật» · dual gaps |
| Design | control-map §B · OMS dual |
| SA | giữ `gis/*` + Asset GetById · **cấm invent** |
| Dev iOS+Android | cùng §B · prefix mobile-bff · reuse peer gis-map |

## § Cấm

- Mock / `demoItems` / hardcode pins khi BFF OK → **GAP-MOB-REAL-02**  
- Invent `ban-do` API · ERP.* · mfeStdUrl · WebView  
- Pin từ `incident/incidents`  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Draw/heatmap/Twin trong slug  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T16:25:07.000Z |
| versionGate | ok |
| contentHash | sha256:8f0c37d50a25a5c7+ba47b76a810f2c65+70f091f5b9e1d037 |
| taskId | `task_b71109b8` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
