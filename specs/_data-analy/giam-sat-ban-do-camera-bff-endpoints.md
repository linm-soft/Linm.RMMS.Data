# BFF endpoints — giam-sat-ban-do-camera (mobile map · `/giam-sat/ban-do-camera` · SuperviseCameraMapPage)

| | |
|---|---|
| feature | `giam-sat-ban-do-camera` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all · `GisTilesController` tiles |
| prefix | `mobile-bff/api/v1` |
| downstream | `ApiBase` → `RMMS.Service.Api` · **Camera** (+ Gis tiles / geojson) |
| source | CTX `giam-sat-ban-do-camera.md` · `SuperviseCameraMapPage.tsx` · `camera/endpoint.ts` · `CamerasController` · URL-MAP `/giam-sat/ban-do-camera` |
| **cấm** | invent `api/v1/giam-sat-ban-do-camera` · app `:5101` · ERP.* · DbContext Mobile.Bff · wall layout API · patrol check-ins P1 |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Table — GSCAM-* map

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Overlay pins / sheet list | GET | `cameras` | proxy | `CamerasController` Search/list | search · page · pageSize=200 | EMPTY-01 · PAGE-01 |
| Live start | POST | `cameras/{id}/live/start` | proxy | live start | body `mode=hls` `profile=sub` | LIVE-01 |
| Live heartbeat | POST | `cameras/{id}/live/heartbeat` | proxy | lease | `{connectionId}` | LIVE-01 |
| Live stop | POST | `cameras/{id}/live/stop` | proxy | stop | `{connectionId}` | LIVE-01 |
| Clip tiles | GET | `gis/tiles/{layer}/{z}/{x}/{y}.pbf` | `GisTilesController` | MapService | basemap std/sat | R2 clip |
| Coord join (optional) | GET | `gis/geojson/cameras` | proxy | Gis cameras layer | code → lat/lng | COORD-01 |
| Nav / basemap / locate / sheet | — | — | — | local | chrome | **không** API |
| Camera CRUD | * | `cameras` write | — | live | **OUT** owner `camera-connect` | |

## Query (`cameras`)

`search` · `page` · `pageSize` (MFE map = **200**)

## DTO bind

| Wire | UI |
|------|-----|
| `id` | select / live |
| `code` · `name` | row · slide title |
| `roadRouteCode` · `kmMark` | place meta · detail |
| `latitude`/`longitude` | pin · GPS detail · VN bbox filter |
| `online` | pin style · status · live gate |
| page · totalPages · totalCount | Xem thêm · count label |
| live `hlsUrl`/`playUrl`/`connectionId`/`heartbeatSeconds` | live pane |
| MVT tiles | basemap |
| geojson cameras Point | coord join fallback |

## Có trên domain — **không** P1 slug `giam-sat-ban-do-camera`

| Method | Path | Ghi |
|--------|------|-----|
| GET | `cameras/events` · `cameras/events/totals` | desktop wall KPI · **không** poll P1 mobile |
| POST/PUT/DELETE | `cameras` CRUD | OUT · `camera-connect` |
| GET | `gis/geojson/*` asset layers | **không** lớp TS 36 loại |
| GET | `patrol/check-ins` | sibling `giam-sat-ban-do` |
| Web | `web-bff/api/v1/cameras/**` | cite only |

## Verify live

| Check | Result |
|-------|--------|
| `CamerasController` | `[Route("api/v1/cameras")]` **live** |
| Mobile.Bff `cameras/*` · `gis/*` | proxy + tiles |
| DOMAIN-MAP | Camera · Gis · **cấm** ERP.* |
| `api/v1/giam-sat-ban-do-camera` | **không** — **cấm invent** |
| Step 4b | **N/A** data_analy |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T00:15:00.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-ban-do-camera-bff-20261119 |
| bffContentHash | sha256:cameras-gis-tiles-live-20261119 |
| taskId | `task_f525b5d4` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
