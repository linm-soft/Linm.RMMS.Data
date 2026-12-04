# SA — Solution — giam-sat-ban-do-camera

| | |
|--|--|
| Feature | `giam-sat-ban-do-camera` |
| Title | [Mobile] Giám sát — Bản đồ camera (map + live RO) |
| Role | `sa` · `/agent-sa-mobile` |
| packKind | `map` |
| changeScope | `new_page` |
| formPattern | N/A (Map + sheet + live slide · FormMode **none**) |
| lane | mobile · dual native |
| status | **confirmed** |
| autoApprove | ON · `solution_confirm=approve` |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| writtenAt | 2026-11-19T00:19:23.000Z |
| taskId | `task_a41c0cb8` |
| prior | design `task_9e77d03f` confirmed · po `task_ab3138fa` · data_analy `task_f525b5d4` |
| contentHash | sha256:giam-sat-ban-do-camera-control-hint-20261119 |
| realDataHash | sha256:giam-sat-ban-do-camera-real-data-20261119 |
| bffContentHash | sha256:cameras-gis-tiles-live-20261119 |

## 1. Goal

Native map page BY-URL `/giam-sat/ban-do-camera` · `SuperviseCameraMapPage` — overlay camera pins thật, basemap clip MVT, locate, sheet search/list/page, live HLS lease. **Cấm** typed CRUD · wall KPI · patrol overlay · invent API · ERP.* · WebView · mfeStdUrl.

## 2. Architecture

```
[iOS MapLibre] ─┐
                ├─ ApiClient.base = {BffBase}/mobile-bff/api/v1
[Android MapLibre]┘        │
                           ▼
              Linm.RMMS.Mobile.Bff
              · MobileApiProxyController (cameras · geojson)
              · GisTilesController (MVT)
                           │
                           ▼
              Linm.RMMS.WebService · DOMAIN-MAP Camera + Gis
              · CamerasController [Route("api/v1/cameras")]
              · MapService tiles / geojson cameras
```

| Layer | Repo | Responsibility |
|-------|------|----------------|
| UI | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` | MapLibre host · sheet · live player · OMS R1–R11 |
| BFF | `Linm.RMMS.Mobile.Bff` | proxy + Gis tiles · **không** DbContext · **không** invent controller |
| BE | `Linm.RMMS.WebService` | Camera search/live · Gis tiles/geojson · **cấm ERP.*** |
| Step 4b / migration | — | **N/A** (RO map · no schema change) |

## 3. API bind (cite BFF · **cấm invent**)

Prefix app: `mobile-bff/api/v1` (path **không** lặp prefix).

| Zone / action | Method | Path | Notes |
|---------------|--------|------|-------|
| Overlay + sheet list | GET | `cameras` | `search` · `page` · `pageSize=200` |
| Live start | POST | `cameras/{id}/live/start` | body `mode=hls` `profile=sub` |
| Live heartbeat | POST | `cameras/{id}/live/heartbeat` | `{connectionId}` |
| Live stop | POST | `cameras/{id}/live/stop` | `{connectionId}` |
| Basemap clip | GET | `gis/tiles/{layer}/{z}/{x}/{y}.pbf` | std/sat · **cấm** OSM.org |
| Coord join (optional) | GET | `gis/geojson/cameras` | code → lat/lng · COORD-01 |

### DTO → UI

| Wire | Bind |
|------|------|
| `id` | select / live |
| `code` · `name` | camRow · slide title |
| `roadRouteCode` · `kmMark` | place meta |
| `latitude`/`longitude` | pin · GPS · VN bbox |
| `online` | pin style · live gate |
| page · totalPages · totalCount | btnMore · count |
| `hlsUrl`/`playUrl`/`connectionId`/`heartbeatSeconds` | livePane |
| MVT / geojson Point | basemap / COORD-01 |

### OUT (không bind P1)

- invent `api/v1/giam-sat-ban-do-camera`
- cameras CRUD write · `cameras/events*` wall KPI
- `patrol/check-ins` · multi asset geojson layers
- WebView · ERP.* · hardcode primary pins

## 4. Native solution (OMS map R1–R11)

| R | Rule | Apply |
|---|------|-------|
| R1 | Live map host | MapLibre · GSCAM-03 · clip MVT |
| R2 | Clip tiles only | `gis/tiles/...` · baseStd/Sat |
| R3 | Real pins | GET cameras (+ geojson join) · **cấm** fake |
| R4 | Locate | GPS · hide when live slide open |
| R5 | Sheet search/list | debounce · pageSize 200 · btnMore |
| R6 | Select → live | pin/row → GSCAM-08 |
| R7 | Live lease | start → play → heartbeat → stop on close |
| R8 | Auth gate | guestMsg · btnLogin → dang-nhap |
| R9 | Empty/fail | sheet empty + toast · **map vẫn mở** · Fit VN |
| R10 | Offline | tiles cache best-effort · locate degrade toast · **không** invent offline CRUD |
| R11 | Back | close slide first · then pop |

Zones: `GSCAM-00..09` · dual chrome iOS chevron / Android icon · same ids.

## 5. Gaps → Dev (không chặn SA DoR)

| Id | Issue | Owner |
|----|-------|-------|
| LIVE-01 | Native HLS parity both platforms | Dev iOS + Android |
| COORD-01 | No Lat/Lng → list only · hitGps «Chưa có tọa độ» · optional geojson join | Dev |

## 6. Peer / reuse

| Peer | Relation |
|------|----------|
| `gis-camera-map` | ≠ wall · reuse cameras + clip only |
| `giam-sat-ban-do` | ≠ patrol overlay |
| `camera-connect` | CRUD OUT · sibling |
| `dang-nhap` | auth gate reuse |

## 7. Confirm gate

- Design confirmed · analy BFF live · FormMode none · Step 4b N/A
- autoApprove ON → **`solution_confirm=approve`** · handoff TL

## 8. Handoff next

| Role | Do |
|------|-----|
| Team-lead | task breakdown dual native · LIVE-01 · COORD-01 · OMS R1–R11 |
| Dev | `/agent-dev-ios` + `/agent-dev-android` + `/agent-dev-oms-map` · **cấm** invent API |
| QA | after Dev · e2e queued (`yarn e2e-qa-mobile`) |

## Cấm

- ERP.* · invent path · CRUD · wall · patrol · hardcode pins · WebView · mfeStdUrl
- Step 4b / migration / e2e / start:std ở role SA
- Write MFE / native code ở role này
- start role khác trong cùng task (GAP-PKT-ROLE-01)

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 packKind=map status=confirmed taskId=task_a41c0cb8 -->
