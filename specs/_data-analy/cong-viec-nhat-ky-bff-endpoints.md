# BFF endpoints — cong-viec-nhat-ky (mobile · `/cong-viec/nhat-ky`)

| | |
|---|---|
| feature | `cong-viec-nhat-ky` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | proxy `MobileApiProxyController` catch-all |
| downstream | `ApiBase` → `RMMS.Service.Api` · Maintenance · `WorkOrdersController` |
| source | `MntLogPage.tsx` · `maintenanceWorkOrdersEndpoint.getById` · `getInitData` · peer `mnt-log` / `web-rmms-mnt-log` cite |
| **cấm** | invent `api/v1/cong-viec-nhat-ky` · `…/logs` · `…/progress-history` · app `:5101` · ERP.* · DbContext trên BFF · mfeStdUrl |
| taskId | `task_7e536c2e` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Maintenance | proxy catch-all | Có — path prefix |
| Domain API | `WorkOrdersController` | **Không** — proxy |
| CongViecNhatKyController / LogController | **không** | — |

## Table — zone `WORK-G` only

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| **Load nhật ký + header** | GET | `maintenance/work-orders/{id}` | proxy | `WorkOrdersController.GetById` | `?id=` · MntLogPage | **primary** · derive timeline |
| Init lookup (opt) | GET | `maintenance/work-orders/init-data` | proxy | `GetInitData` | status/workType labels | display |
| Timeline rows UI | — | — | — | **client derive** từ `WorkOrderDto` | `deriveTimelineRows` | **CLOSED P1** HIST |
| History list API | — | — | — | **không live** · DEFER | CTX | **cấm invent** |
| Nav back / retry | — | — | — | local | parent / reload | **không** mutate |
| Offline / error | — | — | — | local | toast · empty | **cấm** fake GET 200 |

## Request / Response (downstream · cite live)

**Detail `WorkOrderDto` (P1 bind):** Id · Code · Title? · Status · RouteName · WorkType · CreatedAt · DueAt · Description? · ProgressPercent · Note? · UpdatedAt · TeamName? · AssigneeName? · …

Timeline = **derived** — không collection history trên wire.

## Có trên BFF — **không** thuộc slug `cong-viec-nhat-ky`

| Method | Path | Owner |
|--------|------|-------|
| GET | `maintenance/work-orders` | `cong-viec` list |
| POST | `maintenance/work-orders/{id}/progress` | `cong-viec-tien-do` |
| POST | `maintenance/work-orders/{id}/complete` | sibling nghiệm thu |
| GET/POST | `…/messages` · comments | `cong-viec-trao-doi` |
| GET | `…/logs` · `…/progress-history` | **MISSING** · **cấm invent** |
| * | web-bff `maintenance/**` | web only · mobile = mobile-bff |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| MntLogPage | `getById(id)` + `getInitData()` · **không** invent path |
| URL-MAP `/cong-viec/nhat-ky` | ghi list `work-orders` → **drift** · truth = GetById |
| Mobile.Bff LogController | **không** — proxy only |
| Step 4b | **N/A** — reuse Signed GetById |
| DOMAIN-MAP Maintenance | proxy catch-all · **cấm ERP.*** |

## Cấm

- App biết RMMS `:5101` / Auth `:500x`  
- DbContext trên Mobile.Bff  
- Invent `GET cong-viec-nhat-ky` / `…/logs` / mobile-only history DTO  
- Fake timeline khi offline / 4xx/5xx  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:05:00.000Z |
| versionGate | ok |
| contentHash | sha256:cong-viec-nhat-ky-bff-20261120 |
| bffContentHash | sha256:maintenance-work-orders-getbyid-proxy-passthrough |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
