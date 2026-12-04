# BFF endpoints — van-de-detail (Mobile · Chi tiết sự cố)

| | |
|---|---|
| feature | `van-de-detail` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all |
| prefix | `mobile-bff/api/v1` |
| downstream | Incident (+ File optional photos) |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| changeScope | `new_page` · task `task_6ce155ad` |
| source | CTX `van-de-detail.md` · URL-MAP `/van-de/:id` · `IncidentDetailPage` · peer incident-detail |
| **cấm** | invent `api/v1/van-de*` · ERP.* · Domains/Master · app `:5101` · DbContext trên BFF |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI / sheet | iOS + Android · BY-URL `van-de-detail` | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host `:5202` |
| Domain API | Incident | **Không** — proxy |
| Dedicated VanDeDetailController | **không** | **cấm invent** |

## Table — `INC-D` · `DES-MOB-INC-DETAIL`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Load chi tiết | GET | `incident/incidents/{id}` | proxy | `IncidentsController.GetById` | hero + rows + photos | **CLOSED** live |
| Đóng sự cố | POST | `incident/incidents/{id}/close` | proxy | `Close` · `CloseIncidentRequest` | btnClose · note opt | **CLOSED** wire |
| Nav Trao đổi | — | — | — | local nav | `van-de-trao-doi?id=` | **không** API slug này |
| Nav Ước lượng | — | — | — | local nav | `uoc-luong?incidentId=` | **không** API |
| Nav Giao việc | — | — | — | local nav | `cong-viec?…&mode=assign` | **không** POST assign |
| GPS → map focus | — | — | — | local nav | `van-de?view=map&focus=` | **không** API |
| Nav back list | — | — | — | local nav | `van-de` | **không** API |
| Photo object (opt) | GET | `files/{id}/object` | proxy/File | File | gallery | optional |

## DTO bind (live `IncidentDto` · web page)

| Field | Detail zone |
|-------|-------------|
| `Id` | route param / nav key |
| `Code` | hero code |
| `Status` | status badge |
| `Title` · `IncidentType` | rowType |
| `RouteName` · `RouteCode` | rowRoute |
| `KmStart` · `KmEnd` | rowKm |
| `Severity` | rowSeverity |
| `HasGps` · `Lat` · `Lng` | rowGps · map focus |
| `ReporterName` / discoverer | rowDiscoverer |
| `ReporterPhone` | rowPhone tel |
| `RequestedAt` · `CreatedAt` | rowWhen ICT |
| `Checks[]` | rowChecks |
| `Description` · pins sidecar | rowDesc · photos pins |
| `ResolvedOnSite` · `OnSiteResult` | rowResult |
| `MediaIds` · `Pins` | detail.photos |

**Cấm** app fork DTO khác BFF table. **Cấm** invent Lat/Lng khi API không trả.

## Request — Close

| Body | Required | Notes |
|------|----------|-------|
| `CloseIncidentRequest.Note` | no | textarea `close.note` · empty OK |

Close set `Status = closed` (server) · UI disable close khi already closed/completed.

## Có trên domain — **không** thuộc invent / slug UI

| Method | Path | Ghi |
|--------|------|-----|
| * | `api/v1/van-de*` | **cấm invent** |
| * | ERP.* / Domains/Master | **cấm** |
| GET | `incident/incidents` | parent list `van-de` · **OUT** |
| POST | `incident/incidents` | create `van-de-moi` · **OUT** |
| PUT/DELETE | `incident/incidents/{id}` | **OUT** · không sửa định vị / xóa |
| POST | `…/{id}/assign` | live · UI P1 nav `cong-viec` · **không** gọi trên detail CTA |
| POST | `…/comments` · messages | sibling `van-de-trao-doi` · **OUT** |

## Verify (Dev/QA — **cấm** data_analy chạy)

```bash
# 401/422 OK · 404 = route missing
curl -s -o /dev/null -w "%{http_code}\n" \
  http://localhost:5202/mobile-bff/api/v1/incident/incidents/{id}
```

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T11:11:48.000Z |
| versionGate | first-write |
| contentHash | sha256:van-de-detail-bff-20261120 |
| ctxHash | sha256:van-de-detail-ctx-20261120 |
| taskId | `task_6ce155ad` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
