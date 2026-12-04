# BFF endpoints — van-de (list · Quản lý vấn đề)

| | |
|---|---|
| feature | `van-de` |
| bff | `Linm.RMMS.Mobile.Bff` · catch-all `MobileApiProxyController` (incident/**) · `IntegrationCatalogMobileController` (road-routes) |
| prefix | `mobile-bff/api/v1` |
| downstream | `ApiBase` → `RMMS.Service.Api` · Incident `IncidentsController` · Patrol · Integration |
| source | URL-MAP `/van-de` · `IncidentListPage` · live `[Route("api/v1/incident/incidents")]` |
| **cấm** | invent `api/v1/van-de` · ERP.* · app `:5101` · DbContext trên BFF · bind `mfeStdUrl` · overwrite peer `incident-list` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Dedicated | road-routes Order=-1 · incident via proxy Order=1000 | Có — forward query |
| Domain API | Incident · Patrol · Integration | **Không** — proxy rewrite |
| Web BFF | web-bff same paths | web only · mobile = `mobile-bff` |

## Table — `INC-L` · this slug only

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Load list | GET | `incident/incidents?…` | MobileApiProxy | `IncidentsController.GetList` | live + web | page=1 pageSize=50 |
| Route lookup | GET | `integration/road-routes/search` | IntegrationCatalog | road-routes search | filter sheet | — |
| Dot session | GET | `patrol/sessions/{sessionId}` | proxy | Patrol | `?sessionId=` | optional |
| Dot findings | GET | `patrol/findings?sessionId=&page=1&pageSize=50` | proxy | Patrol | link incidentId | optional |
| Map embed | — | peer Gis APIs | — | — | segment map | **OUT** invent |
| Card → detail | — | — | — | local nav | `/van-de/:id` | **không** GET on list slug |
| FAB / banner | — | — | — | local nav | `/van-de/moi` | **không** POST on list |
| Chat / assign icons | — | — | — | local nav | trao-doi / cong-viec | **không** API list |
| Checklist header | — | — | — | local nav | `/van-de/checklist` | sibling |
| Back | — | — | — | local nav | shell / home | — |

## Query (list GET)

| Param | Web list | Native list | Notes |
|-------|----------|-------------|-------|
| `search` | sheet | same | trim ≤120 |
| `status` | chip/sheet | same | `open`/`new`/`in_progress`/`completed`/`closed` · `open`=filter |
| `severity` | chip | same | `high`/`medium` (web chips) |
| `incidentType` | kind sheet | same | `Damage`/`Lost` (Broken→Damage) |
| `routeName` | route select | same | from road-routes |
| `fromDate` / `toDate` | date | same | default today ICT |
| `group` | org band | same | ManagerFilterBand |
| `kmFrom` / `kmTo` | session scope | same | chỉ khi sessionId |
| `page` / `pageSize` | 1 / 50 | 1 / 50 | web hardcode |

## DTO bind (list card — `IncidentDto` / page)

| Field | List UI | Notes |
|-------|---------|-------|
| `Id` | key + nav | Guid string |
| `Title` / `Code` | card title | title \|\| code |
| `IncidentType` / `Code` | type line | — |
| `Description` | note sidecar | truncated note |
| `RouteName` / `RouteCode` / `KmStart` / `KmEnd` | place | shownRouteName + chainage |
| `ReporterName*` / discoverer | person line | discovererName helper |
| `ReporterPhone` | tel | optional |
| `RequestedAt` / `CreatedAt` | datetime | ICT prefer requestedAt |
| `HasGps` | gps chip | — |
| `Status` | status line | incidentStatusLabel |
| `MediaIds` | thumb | — |
| `KhuName` / `VanPhongName` / `PhongName` | org lines | ManagerOrgLines |
| `Severity` / `Lat` / `Lng` / `Assignee*` / pins / checks | **OUT** card primary | DTO · map/detail peers |
| `summary` (page) | org band | OrgManagerSummary |

## Có trên domain — **không** thuộc slug list UI

| Method | Path | Ghi |
|--------|------|-----|
| GET | `incident/incidents/{id}` | sibling detail |
| POST | `incident/incidents` | sibling create |
| POST | `…/{id}/close` · `…/assign` · messages | detail/chat/work peers |
| GET | `incident/incidents/init-data` | create/checklist · **OUT** list UI (severity chips static OK) |
| Excel/export | — | **OUT** |

## Verify live

| Check | Result |
|-------|--------|
| `IncidentsController` | **Live** · `api/v1/incident/incidents` |
| Mobile.Bff | proxy `mobile-bff/api/v1/incident/**` · road-routes dedicated |
| GetList query | search/status/severity/routeName/incidentType/fromDate/toDate/page/pageSize/kmFrom/kmTo/group |
| DOMAIN-MAP | Incident · **cấm** ERP.* / Domains/Master |
| URL-MAP | `/van-de` · list · APIs cited |
| Peer | `incident-list` / web-rmms — **không** overwrite |

## Step 4b

**Không** chạy ở role data_analy. Schema live · list Signed.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T17:24:54.000Z |
| versionGate | ok |
| contentHash | sha256:van-de-analy-20261119 |
| taskId | `task_ad71cb31` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
