# BFF endpoints — ban-do (mobile map · `/ban-do` · GisMapPage)

| | |
|---|---|
| feature | `ban-do` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all · `GisTilesController` tiles |
| prefix | `mobile-bff/api/v1` |
| downstream | `ApiBase` → `RMMS.Service.Api` · **Gis** (+ Asset focus) |
| source | CTX `ban-do.md` · peer `gis-map.md` · `GisMapController` · BY-URL `/ban-do` · `GisMapPage.tsx` |
| **cấm** | invent `api/v1/ban-do` · app `:5101` · ERP.* · DbContext Mobile.Bff · drawings/heatmap P1 |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix. **Cùng** resource peer `gis-map`.

## Table — BD-* map

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Overlay TS / all | GET | `gis/geojson/all` | proxy | `GisMapController.GetGeoJson` | layer `all` · bbox/route/search | isolate `ts` client |
| Overlay SC | GET | `gis/geojson/incidents` | proxy | same | layer `incidents` | SC-01 · **không** pin từ `incident/incidents` |
| Corridor | GET | `gis/geojson/tuyen-duong` | proxy | corridor | `lod=corridor` | isolate corridor |
| Type filter (opt) | GET | `gis/geojson/{layerCode}` | proxy | ApplyLayerTypes | type codes | P2 |
| Layer catalog | GET | `gis/layers` | proxy | `GetLayers` | toast Lớp P1 · sheet P2 | |
| Basemap config | GET | `gis/basemap-config` | proxy | `GetBasemapConfig` | optional | |
| Clip tiles | GET | `gis/tiles/{layer}/{z}/{x}/{y}.pbf` | `GisTilesController` | MapService | basemap/boundaries/mask | R2 clip |
| Clusters | GET | `gis/clusters` | proxy | `GetClusters` | viewport / z≤8 | |
| Focus detail | GET | `asset/road-assets/{id}` | proxy | `RoadAssetsController.GetById` | Lat/Lng center | FOCUS-01 |
| Nav / basemap / legend / fit | — | — | — | local | chrome | **không** API |

## Query (geojson)

`bbox` · `pciMin` · `pciMax` · `search` · `route` · `lod` · `skip` · `take` · `status` · `incidentType` · `severity` · `fromDate` · `toDate`

## DTO bind

| Wire | UI |
|------|-----|
| GeoJSON Point | pin TS/SC |
| `properties.code` / `id` | popup title |
| `properties.name` / `title` | popup sub |
| `properties.route` · km | lý trình |
| `properties.layer` | isolate |
| LineString | hành lang |
| `RoadAssetDto.Lat`/`Lng` | focus |

## Có trên domain — **không** P1 slug `ban-do`

| Method | Path | Ghi |
|--------|------|-----|
| GET | `gis/heatmap/pci` | OUT |
| CRUD | `gis/drawings*` | OUT web draw |
| GET | `incident/incidents` | list peer · **không** pin |
| GET | `gis/summary-by-type` | dashboard OUT |
| Web | `web-bff/api/v1/gis/**` | cite only |

## Verify live

| Check | Result |
|-------|--------|
| `GisMapController` | `[Route("api/v1/gis")]` live |
| Mobile.Bff `gis/*` | proxy + tiles |
| DOMAIN-MAP | Gis · Asset focus · **cấm** ERP.* |
| `api/v1/ban-do` | **không** — **cấm invent** |
| Step 4b | **N/A** data_analy |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T16:25:07.000Z |
| versionGate | ok |
| contentHash | sha256:70f091f5b9e1d037889d47fc0a2cdee96b53eda1791634b41ae2e44d8f7e7689 |
| bffContentHash | sha256:gis-proxy-tiles-passthrough-20261118 |
| taskId | `task_b71109b8` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
