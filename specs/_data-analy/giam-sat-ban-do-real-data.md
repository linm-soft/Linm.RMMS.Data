# Real-data bind — giam-sat-ban-do

| | |
|---|---|
| feature | `giam-sat-ban-do` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Patrol (+ Gis tiles) |
| taskId | `task_6fbe9f21` |
| packKind | `map` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | CTX · `PatrolCheckInsController` · BY-URL `/giam-sat/ban-do` · `SuperviseMapPage.tsx` · BFF table | Empty overlay + float · map mở · Fit VN clip | toast · map mở · **cấm** fake 200 |
| `geo` | `gis/tiles/*` clip MVT | clip vẫn render | toast tile fail |
| `derived` | group by userName · sessionId · OSRM polyline | missing GPS → skip pin | OSRM fail → straight/skip · OSRM-01 |
| `seedCite` | DB patrol check-ins mappable | empty OK | Dev/QA seed nếu AC cần ≥1 ca |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| mapHost | Bản đồ | Map | — | appear = GET check-ins + tiles | — | yes (`SuperviseMapPage`) | yes |
| overlayTracks | Hành trình ca | Polyline | — | derived từ checkIns Lat/Lng (+ OSRM) | — | yes | yes |
| overlayPins | Điểm tuần | MapPin | — | `GET patrol/check-ins` | — | yes | yes |
| searchHint | Tìm… | SearchField | — | `?search=` | — | yes | yes |
| dateFrom/To | Từ/Đến | DateField | — | `?from=` `?to=` | — | yes | yes |
| btnToday | Hôm nay | TextButton | — | settle local | — | yes | yes |
| caRow | (ca) | ListRow | — | select → fit | — | yes | yes |
| hit* | Chi tiết điểm | Text | — | same DTO | — | yes | yes |
| hitPhotos | Ảnh | PhotoGallery | — | photo ids | — | yes | yes |
| baseStd/Sat | Basemap | Chip | — | tiles | — | yes | yes |
| locateMe | Vị trí của tôi | Chip | — | GPS local | — | yes | yes |
| segList/Map | Segment | Segment | — | local nav | — | yes | yes |
| navBack | (list) | BackButton | — | local | — | n/a | yes |

§B path **khớp** `giam-sat-ban-do-bff-endpoints.md` — **không** invent `giam-sat-ban-do` resource · **không** primary load `sessions/{id}/check-ins`.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| Check-ins search | `GET patrol/check-ins` | PatrolDemoSeed | Invent supervise controller |
| Basemap | clip tiles | map-service | OSM.org/Esri/Google MFE |

## §D — Map / vẽ (`packKind=map`)

| Mục | Ghi |
|-----|-----|
| Engine | MapLibre clip / BFF MVT — CTX + `/agent-dev-oms-map` R1–R11 · **cấm invent** SDK |
| Tools | **View/select/fit/locate only** P1 — **không** Point/Line/Polygon draw |
| Layer | tracks · stop pins · me-dot |
| Load | GET check-ins / tiles — cite §B |
| Save | **none** P1 — RO supervise |
| Pick | sheet list select / pin click → detail |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| Tracks/pins | DB → check-ins search | field siblings write | GET refresh appear | overlay |
| Selected ca | local | user | — | emphasize · fit |
| Date/search | filter session | user | GET re-query | sheet |
| Offline / fail | — | network | — | empty + toast · map mở |

`progress: none` lifecycle entity — overlay refresh only · **cấm** POST trên slug.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «map mở = pin/track thật» · ≠ ban-do-tuan |
| Design | control-map §B · OMS dual · sheet |
| SA | giữ `patrol/check-ins` + tiles · **cấm invent** |
| Dev iOS+Android | cùng §B · prefix mobile-bff |

## § Cấm

- Mock / `demoItems` / hardcode pins khi BFF OK → **GAP-MOB-REAL-02**  
- Invent `giam-sat-ban-do` API · ERP.* · mfeStdUrl · WebView  
- Gộp field `ban-do-tuan` UX · POST check-in  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T22:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-ban-do-real-data-20261118 |
| taskId | `task_6fbe9f21` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
