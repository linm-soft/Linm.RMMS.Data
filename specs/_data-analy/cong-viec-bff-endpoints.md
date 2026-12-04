# BFF endpoints — cong-viec (mobile list · `/cong-viec`)

| | |
|---|---|
| feature | `cong-viec` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | proxy `MobileApiProxyController` catch-all |
| downstream | `ApiBase` → `RMMS.Service.Api` · Maintenance · `WorkOrdersController` · Integration road-routes |
| source | URL-MAP `WorkListPage` · `maintenanceWorkOrdersEndpoint` · `listRoadRoutes` · peer `web-rmms-work` / `mnt-list` cite |
| **cấm** | invent `api/v1/cong-viec` · app `:5101` · ERP.* · DbContext trên BFF · mfeStdUrl |
| taskId | `task_fb2905fb` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Maintenance | proxy catch-all | Có — path prefix |
| Domain API | `WorkOrdersController` | **Không** — proxy |
| CongViecController | **không** | — |

## Table — list `#sc-cong-viec` / zone `GV-W` only

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| WO list | GET | `maintenance/work-orders` | proxy | `WorkOrdersController` GetList | WorkListPage load | page=1 pageSize=50 |
| Route options | GET | `integration/road-routes/search` | proxy | Integration | filter sheet open | listRoadRoutes |
| Init lookup (opt) | GET | `maintenance/work-orders/init-data` | proxy | same | status/workType | **không** bắt buộc list P1 |
| Nav detail / peers | — | — | — | local nav | BY-URL siblings | **không** mutate trên list |
| Hub assign | — | — | — | local nav | `/van-de` hoặc `?mode=assign` | assign form ≠ list API |
| Offline / error | — | — | — | local | toast · empty | **cấm** fake GET 200 |

## Query params (list) — passthrough

`search` · `status` · `workType` · `routeName` · `incidentId` · `fromDate` · `toDate` · `group` · `overdue` · `page` · `pageSize`

Mobile list: `page=1` · `pageSize=50` · default `fromDate`/`toDate` = today ICT · `overdue=1` clears status.

## Request / Response (downstream · cite live)

**List item `WorkOrderDto`:** Id · Code · Title? · RouteName · WorkType · Status · TeamName? · AssigneeName? · KhuName? · VanPhongName? · PhongName? · AssigneePhone? · KmStart? · KmEnd? · DueAt · ProgressPercent · SlaHours? · IncidentId? · PlatformTaskId? · IncidentCode? · IncidentType? · IncidentTitle? · IncidentRouteName? · IncidentDescription? · Description? · Note? · IsActive · CreatedAt · UpdatedAt

**Paged:** items · totalCount · page · pageSize · totalPages · summary? (`OrgManagerSummary`)

## Có trên BFF — **không** thuộc slug `cong-viec` list

| Method | Path | Owner |
|--------|------|-------|
| GET | `maintenance/work-orders/{id}` | `cong-viec-detail` |
| POST | `maintenance/work-orders` | `uoc-luong` / assign flow |
| POST | `maintenance/work-orders/{id}/progress` | `cong-viec-tien-do` |
| POST | `maintenance/work-orders/{id}/complete` | nghiệm thu / sibling |
| GET/POST | `maintenance/work-orders/{id}/messages` · comments | `cong-viec-trao-doi` |
| GET | `maintenance/summary` | Kind E KPI — **OUT** |
| * | web-bff `maintenance/**` | web only · mobile = mobile-bff |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP `/cong-viec` | `GET /maintenance/work-orders` · road-routes/search |
| WorkListPage | GET list + listRoadRoutes · **không** invent path |
| Mobile.Bff `CongViecController` | **không** — proxy only |
| Step 4b | **N/A** — reuse Signed endpoints |
| DOMAIN-MAP Maintenance | proxy catch-all · **cấm ERP.*** |

## Cấm

- App biết RMMS `:5101` / Auth `:500x`  
- DbContext trên Mobile.Bff  
- Invent `GET cong-viec` / mobile-only WO DTO fork  
- Fake list khi offline / 4xx/5xx  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T04:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:cong-viec-bff-20261120 |
| bffContentHash | sha256:maintenance-work-orders-proxy-passthrough |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
