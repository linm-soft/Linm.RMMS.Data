# BFF endpoints — ban-do-tuan (mobile map · `/ban-do-tuan` · PatrolMapPage)

| | |
|---|---|
| feature | `ban-do-tuan` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all · `GisTilesController` tiles |
| prefix | `mobile-bff/api/v1` |
| downstream | `ApiBase` → `RMMS.Service.Api` · **Patrol** (+ Gis tiles/chainage) |
| source | CTX `ban-do-tuan.md` · peer `patrol-map.md` · URL-MAP `/ban-do-tuan` · `PatrolMapPage.tsx` · `PatrolSessionsController` |
| **cấm** | invent `api/v1/ban-do-tuan` · app `:5101` · ERP.* · DbContext Mobile.Bff · drawings/asset geojson P1 |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix. **Cùng** resource peer `patrol-map`.

## Table — BDT-* map

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Active sessions | GET | `patrol/sessions` | proxy | `PatrolSessionsController.GetList` | filter «Đang tuần» client | EMPTY-01 |
| Check-in pins | GET | `patrol/sessions/{id}/check-ins` | proxy | `GetCheckIns` | GPS điểm đã ghi | |
| Plan / next | GET | `patrol/sessions/{id}/plan-points` | proxy | `GetPlanPoints` | next card + kế tiếp | |
| Clip tiles | GET | `gis/tiles/{layer}/{z}/{x}/{y}.pbf` | `GisTilesController` | MapService | basemap std/sat | R2 clip |
| Chainage (opt) | GET | `gis/chainage` | proxy | `GisMapController.GetChainage` | Ghim → lý trình | CHAINAGE-01 |
| Nav / basemap / legend / locate | — | — | — | local | chrome | **không** API |
| POST check-in | POST | `patrol/sessions/{id}/check-ins` | proxy | live | **sibling sheet** · **không** owner P1 form | CHECKIN-01 |

## Query

| Path | Query |
|------|-------|
| `patrol/sessions` | `search` · `status` · `route` · `page` · `pageSize` |
| `gis/chainage` | `lat` · `lng` · `route` |

## DTO bind

| Wire | UI |
|------|-----|
| `PatrolSessionDto.Route` / `Code` / `Status` | header / next fallback |
| `PatrolCheckInDto` Lat/Lng · time | pin đã ghi |
| `PatrolPlanPointDto` · label/km | next card · pin kế |
| Chainage km/label | Ghim fields (sibling write) |
| MVT tiles | basemap |

## Có trên domain — **không** P1 slug `ban-do-tuan`

| Method | Path | Ghi |
|--------|------|-----|
| CRUD | `gis/drawings*` | OUT |
| GET | `gis/geojson/*` asset | **không** lớp TS trên tuần |
| POST | `patrol/sessions/{id}/tracks` | P2 · **cấm invent P1** |
| Web | `web-bff/api/v1/patrol/**` | cite only |

## Verify live

| Check | Result |
|-------|--------|
| `PatrolSessionsController` | `[Route("api/v1/patrol/sessions")]` · check-ins · plan-points **live** |
| `GisMapController` chainage / tiles | live |
| Mobile.Bff `patrol/*` · `gis/*` | proxy + tiles |
| DOMAIN-MAP | Patrol · Gis · **cấm** ERP.* |
| `api/v1/ban-do-tuan` | **không** — **cấm invent** |
| Step 4b | **N/A** data_analy |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T19:40:00.000Z |
| versionGate | ok |
| contentHash | sha256:ban-do-tuan-bff-20261118 |
| bffContentHash | sha256:patrol-proxy-gis-tiles-20261118 |
| taskId | `task_1dd64697` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
