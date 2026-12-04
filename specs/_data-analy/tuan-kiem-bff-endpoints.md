# BFF endpoints — tuan-kiem (mobile hub · `/tuan-kiem`)

| | |
|---|---|
| feature | `tuan-kiem` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | proxy `MobileApiProxyController` catch-all |
| downstream | `ApiBase` → `RMMS.Service.Api` · Patrol · `PatrolSessionsController` |
| source | CTX `tuan-kiem.md` · URL-MAP `InspectHubPage` · `patrol/endpoint.ts` · peer `tuan-duong` cite |
| **cấm** | invent `api/v1/tuan-kiem` · app `:5101` · ERP.* · DbContext trên BFF · mfeStdUrl |
| taskId | `task_5505f9ea` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Patrol | proxy catch-all | Có — path prefix |
| Domain API | Patrol sessions | **Không** — proxy |
| TuanKiemController | **không** | — |

## Table — hub `#sc-tuan-kiem` only

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Active list / hero | GET | `patrol/sessions` | proxy | `GetList` | InspectHub boot | `patrolType=Tuần kiểm` · `status=Đang tuần` · `audience=self` · pageSize=50 |
| Ended hôm nay | GET | `patrol/sessions` | proxy | `GetList` | done section | status done · fromDate/toDate=today ICT · audience=self\|staff |
| Assigned routes | GET | `patrol/sessions/start-options` | proxy | start-options | after boot | `patrolType=Tuần kiểm` · fail → ẩn section |
| Open / add ca CTA | — | — | — | nav | `tuan-kiem-mo-dot` | **không** POST trên hub |
| Assigned row start | — | — | — | nav + state | mo-dot `{ start }` | sibling owns POST |
| Work / detail / so | — | — | — | nav | siblings | **không** findings GET trên hub |

## Query params

**sessions (active):** `patrolType=Tuần kiểm` · `status` active · `audience=self` · `page` · `pageSize`  
**sessions (ended):** `patrolType=Tuần kiểm` · `status` done · `audience` · `fromDate` · `toDate` · `page` · `pageSize`  
**start-options:** `patrolType=Tuần kiểm`

## Request / Response (downstream · cite live)

**List DTO:** `PatrolSessionDto` — Id · Code · UserName · UserDisplayName? · Route · RouteCode? · PatrolType · PlannedDate · StartedAt · FromKm? · ToKm? · CheckInCount · CoveragePercent · Status · OfflineQueued · IsActive · Note?

**Start options:** `PatrolStartOptions` — source (`shift`|`profile`) · items[] { key · routeCode · routeName · chainage? · note? }

## Có trên BFF — **không** thuộc slug `tuan-kiem`

| Method | Path | Owner |
|--------|------|-------|
| POST | `patrol/sessions` | `tuan-kiem-mo-dot` |
| GET | `patrol/sessions/{id}` | `tuan-kiem-detail` |
| PUT | `patrol/sessions/{id}` | `tuan-kiem-ket-ca` (incl. pause query) |
| GET/POST | `patrol/findings*` · book-sign · reviewed-journal-lines | `tuan-kiem-nhom` / `viec` / `so*` |
| POST | `…/check-ins` | `tuan-kiem-diem-tuan` |
| * | Activity inspect list | `cuc-tuan-tuan-kiem*` |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP `/tuan-kiem` | `GET /patrol/sessions` |
| InspectHubPage | GET sessions ×2 + start-options · **no** POST on hub |
| Mobile.Bff `TuanKiemController` | **không** — proxy only |
| Step 4b | **N/A** — không endpoint mới |
| DOMAIN-MAP Patrol | proxy catch-all · **cấm ERP.*** |

## Cấm

- App biết RMMS `:5101` / Auth `:500x`  
- DbContext trên Mobile.Bff  
- Invent `GET tuan-kiem/*` hub controller  
- ERP.* / Domains/Master  
- Bind POST sessions / PUT / findings trên slug hub

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T22:47:35.000Z |
| versionGate | ok |
| contentHash | sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
