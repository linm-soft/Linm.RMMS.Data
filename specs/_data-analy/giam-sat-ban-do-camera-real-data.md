# Real-data bind — giam-sat-ban-do-camera

| | |
|---|---|
| feature | `giam-sat-ban-do-camera` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · proxy Camera (+ Gis tiles / geojson cameras) |
| taskId | `task_f525b5d4` |
| packKind | `map` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | CTX · `CamerasController` · BY-URL `/giam-sat/ban-do-camera` · `SuperviseCameraMapPage.tsx` · BFF table | Empty sheet + hint · map mở · Fit VN clip | toast + Retry · map mở · **cấm** fake 200 |
| `geo` | `gis/tiles/*` clip MVT · optional `gis/geojson/cameras` | clip vẫn render | toast tile fail |
| `derived` | pin chỉ khi Lat/Lng in VN bbox · online→pin style · select→flyTo | noGps → list only · no pin | live fail → status fail |
| `seedCite` | DB CameraDevice mappable | empty OK | Dev/QA seed nếu AC cần ≥1 cam |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| mapHost | Bản đồ | Map | — | appear = GET cameras + tiles | — | yes (`SuperviseCameraMapPage`) | yes |
| overlayPins | (camera) | MapPin | — | `GET cameras` (+ geojson join) | — | yes | yes |
| searchHint | Tìm camera… | SearchField | — | `?search=` | — | yes | yes |
| camRow | (cam) | ListRow | — | select → flyTo + slide | — | yes | yes |
| btnMore | Xem thêm | Button | — | next `?page=` append | — | yes | yes |
| livePane | Live | VideoPlayer | — | POST live/start · heartbeat · stop | connectionId | yes | yes |
| hitCode/Route/Km/Gps/Status | Chi tiết | Text | — | same DTO | — | yes | yes |
| baseStd/Sat | Basemap | Chip | — | tiles | — | yes | yes |
| locateMe | Vị trí của tôi | Chip | — | GPS local | — | yes | yes |
| navBack | (prev) | BackButton | — | local | — | n/a | yes |
| btnLogin | Đăng nhập | Button | — | local nav | — | yes | yes |

§B path **khớp** `giam-sat-ban-do-camera-bff-endpoints.md` — **không** invent `giam-sat-ban-do-camera` resource · **không** primary load events/totals · **không** patrol check-ins.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| Cameras search | `GET cameras` | CameraDevice seed | Invent supervise-camera controller |
| Basemap | clip tiles | map-service | OSM.org/Esri/Google MFE |
| Coord join | `GET gis/geojson/cameras` | cameras layer | Ship `KNOWN_BY_CODE` primary |

## §D — Map / vẽ (`packKind=map`)

| Mục | Ghi |
|-----|-----|
| Engine | MapLibre clip / BFF MVT — CTX + `/agent-dev-oms-map` R1–R11 · **cấm invent** SDK |
| Tools | **View/select/fit/locate only** P1 — **không** Point/Line/Polygon draw |
| Layer | CAM pins · me-dot |
| Load | GET cameras / tiles / optional geojson — cite §B |
| Save | **none** P1 — RO map · live lease only |
| Pick | sheet row / pin click → slide + live |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| Pins/list | DB → cameras | camera-connect write | GET refresh appear/search | overlay · sheet |
| Selected cam | local | user | live start/stop | slide · flyTo |
| Search/page | filter session | user | GET re-query / append | sheet |
| Live lease | MediaMTX | select/unmount | POST start/heartbeat/stop | video |
| Offline / fail | — | network | — | empty + toast · map mở |

`progress: none` lifecycle entity — overlay refresh + live lease · **cấm** CRUD trên slug.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «map mở = pin camera thật + live» · ≠ wall · ≠ patrol map |
| Design | control-map §B · OMS dual · sheet/slide |
| SA | giữ `cameras` + tiles (+ geojson join) · **cấm invent** |
| Dev iOS+Android | cùng §B · prefix mobile-bff |

## § Cấm

- Mock / `demoItems` / hardcode pins khi BFF OK → **GAP-MOB-REAL-02** · **GAP-MOB-GSCAM-COORD-01**  
- Invent `giam-sat-ban-do-camera` API · ERP.* · mfeStdUrl · WebView  
- Gộp wall `gis-camera-map` · patrol overlay `giam-sat-ban-do`  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T00:15:00.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-ban-do-camera-real-data-20261119 |
| taskId | `task_f525b5d4` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
