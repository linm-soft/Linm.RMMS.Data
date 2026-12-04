# BFF endpoints — dot-tuan (mobile hub · `/dot-tuan`)

| | |
|---|---|
| feature | `dot-tuan` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | proxy `MobileApiProxyController` catch-all |
| downstream | `ApiBase` → `RMMS.Service.Api` · Patrol · `PatrolSessionsController` |
| source | CTX `dot-tuan.md` · URL-MAP `WaveDHubPage` · `patrol/endpoint.ts` · peer `tuan-duong` cite |
| **cấm** | invent `api/v1/dot-tuan` · app `:5101` · ERP.* · DbContext trên BFF · mfeStdUrl |
| taskId | `task_855c7752` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Patrol | proxy catch-all | Có — path prefix |
| Domain API | Patrol sessions | **Không** — proxy |
| DotTuanController | **không** | — |

## Table — hub `#sc-dot-tuan` only

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Resolve active road ca | GET | `patrol/sessions` | proxy | `GetList` | WaveDHub boot | `status=Đang tuần` · `audience=self` · page=1 · pageSize=50 · **client** filter `patrolType=Tuần đường` |
| Open ket-ca CTA | — | — | — | nav | `tuan-duong-ket-ca` | **không** PUT trên hub |
| Open sổ KN | — | — | — | nav | `kien-nghi` | **không** GET petitions trên hub |
| Open tuần kiểm | — | — | — | nav | `tuan-kiem` | peer · **không** gộp |

## Query params

**sessions:** `status=Đang tuần` (`PATROL_STATUS_ACTIVE`) · `audience=self` · `page` · `pageSize`  
Optional BE: `patrolType=Tuần đường` nếu API hỗ trợ — web hiện filter client.

## Request / Response (downstream · cite live)

**List DTO:** `PatrolSessionDto` — Id · Code · UserName · UserDisplayName? · Route · RouteCode? · PatrolType · PlannedDate · StartedAt · Status · IsPaused? · IsActive · Note? · CheckInCount · CoveragePercent · OfflineQueued

**Pick rule (web):** `items.find(x => x.patrolType === PATROL_TYPE_ROAD)` · null → empty.

## Có trên BFF — **không** thuộc slug `dot-tuan`

| Method | Path | Owner |
|--------|------|-------|
| PUT | `patrol/sessions/{id}` | `tuan-duong-ket-ca` |
| GET\|POST | `patrol/petitions*` | `kien-nghi` / `kien-nghi-moi` / `kien-nghi-detail` |
| GET | `patrol/sessions` (inspect / staff / history) | `tuan-kiem` / `tuan-duong*` |
| POST | `maintenance/work-orders` | finding assign · **không** hub |
| * | Activity lists | `cuc-*` / `hoat-dong-*` |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP `/dot-tuan` | `GET /patrol/sessions` |
| WaveDHubPage | GET sessions active self · filter road · **no** mutate |
| Mobile.Bff `DotTuanController` | **không** — proxy only |
| Step 4b | **N/A** — không endpoint mới |
| DOMAIN-MAP Patrol | proxy catch-all · **cấm ERP.*** |

## Cấm

- App biết RMMS `:5101` / Auth `:500x`  
- DbContext trên Mobile.Bff  
- Invent `GET dot-tuan/*` hub controller  
- ERP.* / Domains/Master  
- Bind PUT sessions / petitions CRUD trên slug hub

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T03:00:00.000Z |
| versionGate | ok |
| contentHash | sha256:1bdf5c1c113076281d7678659dd908e330511e0cb991af3b5e0f8d985c70ab74 |
| status | done |
