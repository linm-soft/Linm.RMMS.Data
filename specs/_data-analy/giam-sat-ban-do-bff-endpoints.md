# BFF endpoints — giam-sat-ban-do (mobile map · `/giam-sat/ban-do` · SuperviseMapPage)

| | |
|---|---|
| feature | `giam-sat-ban-do` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all · `GisTilesController` tiles |
| prefix | `mobile-bff/api/v1` |
| downstream | `ApiBase` → `RMMS.Service.Api` · **Patrol** (+ Gis tiles) |
| source | CTX `giam-sat-ban-do.md` · `SuperviseMapPage.tsx` · `superviseCheckIns.ts` · `PatrolCheckInsController` · URL-MAP `/giam-sat/ban-do` |
| **cấm** | invent `api/v1/giam-sat-ban-do` · app `:5101` · ERP.* · DbContext Mobile.Bff · drawings/asset geojson P1 |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Table — GSBD-* map

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Overlay tracks/pins | GET | `patrol/check-ins` | proxy | `PatrolCheckInsController.Search` | search · from · to · day · page · pageSize=500 | EMPTY-01 |
| Clip tiles | GET | `gis/tiles/{layer}/{z}/{x}/{y}.pbf` | `GisTilesController` | MapService | basemap std/sat | R2 clip |
| Nav / basemap / locate / sheet | — | — | — | local | chrome | **không** API |
| OSRM bake | — | client | — | `routeAlongRoads` MFE | native parity | OSRM-01 |
| Photos RO | GET | media / photo ids từ DTO | proxy | existing media | gallery | PHOTO-01 |
| POST check-in | POST | `patrol/sessions/{id}/check-ins` | — | live | **OUT** owner P1 · sibling field | |

## Query (`patrol/check-ins`)

`search` · `route` · `day` · `from` · `to` · `page` · `pageSize` (20/50/500) · `audience` · `group` · `status` · `patrolType`

Map load: `loadSuperviseSessions` → pageSize **500** · group by `sessionId`.

## DTO bind

| Wire | UI |
|------|-----|
| `PatrolCheckInSearchItem.checkIn` Lat/Lng | pin stop |
| `checkIn.planPointLabel` · `createdAt` | detail / timeline |
| `sessionCode` · `sessionRoute` · `sessionStatus` | ca row |
| `userName` / `userDisplayName` | user group |
| `photoLocalIds` · `photoPins` | gallery |
| MVT tiles | basemap |

## Có trên domain — **không** P1 slug `giam-sat-ban-do`

| Method | Path | Ghi |
|--------|------|-----|
| GET | `patrol/sessions/{id}/check-ins` | field/ca detail · **không** primary load map này |
| POST | `patrol/sessions/{id}/check-ins` | OUT write |
| GET | `gis/geojson/*` asset | **không** lớp TS |
| CRUD | `gis/drawings*` | OUT |
| Web | `web-bff/api/v1/patrol/**` | cite only |

## Verify live

| Check | Result |
|-------|--------|
| `PatrolCheckInsController` | `[Route("api/v1/patrol/check-ins")]` **live** |
| Mobile.Bff `patrol/*` · `gis/*` | proxy + tiles |
| DOMAIN-MAP | Patrol · Gis tiles · **cấm** ERP.* |
| `api/v1/giam-sat-ban-do` | **không** — **cấm invent** |
| Step 4b | **N/A** data_analy |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T22:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-ban-do-bff-20261118 |
| bffContentHash | sha256:patrol-check-ins-gis-tiles-20261118 |
| taskId | `task_6fbe9f21` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
