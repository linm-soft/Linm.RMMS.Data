# BFF endpoints — nhat-ky (mobile hub · `/nhat-ky`)

| | |
|---|---|
| feature | `nhat-ky` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | proxy `MobileApiProxyController` catch-all |
| downstream | `ApiBase` → `RMMS.Service.Api` · Patrol · `PatrolSessionsController` |
| source | CTX `nhat-ky.md` · URL-MAP `JournalEntryPage` · `patrol/endpoint.ts` · peer `web-rmms-cam-journal` cite |
| **cấm** | invent `api/v1/nhat-ky` · app `:5101` · ERP.* · DbContext trên BFF · mfeStdUrl · journal-lines trên hub |
| taskId | `task_d811ff86` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Patrol | proxy catch-all | Có — path prefix |
| Domain API | Patrol sessions | **Không** — proxy |
| NhatKyController | **không** | — |

## Table — hub `#sc-nhat-ky` / `TD-04` only

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| **Resolve active road** | GET | `patrol/sessions` | proxy | `GetList` | JournalEntryPage boot | status=`Đang tuần` · audience=`self` · page=1 · pageSize=50 |
| Pick road | — | — | — | **client filter** | `patrolType === Tuần đường` | first match |
| Redirect session | — | — | — | local nav replace | → `nhat-ky-session` | sibling owns list |
| Empty CTA | — | — | — | local nav | → `tuan-duong` | **không** POST |
| Retry / error | — | — | — | local | reload GET / toast | **cấm** fake |

## Query params (sessions · hub)

`status=Đang tuần` · `audience=self` · `page=1` · `pageSize=50`  
(optional unused on hub: search · fromDate · toDate · patrolType query — web filters client-side)

## Request / Response (downstream · cite live)

**List item `PatrolSessionDto` (P1 pick):** Id · PatrolType · Status · Code? · Route? · UserName? · IsActive? · …

Hub bind: **Id** of first `PatrolType == Tuần đường` · else empty.

## Có trên BFF — **không** thuộc slug `nhat-ky`

| Method | Path | Owner |
|--------|------|-------|
| GET | `patrol/sessions/{id}` | `nhat-ky-session` / detail siblings |
| GET | `patrol/sessions/{id}/journal-lines` | `nhat-ky-session` |
| GET/POST/PUT | `patrol/journal-lines` · `…/{id}` | `nhat-ky-moi` / `nhat-ky-line` |
| POST | `patrol/sessions` begin-shift | `tuan-duong` / `tuan-duong-mo-ca` |
| GET | `patrol/sessions` staff / history | `tuan-duong` / lich-su |
| * | web-bff `patrol/**` | web only · mobile = mobile-bff |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP `/nhat-ky` | `GET /patrol/sessions` · hub |
| JournalEntryPage | getList active self · find ROAD · replace / empty |
| Mobile.Bff NhatKyController | **không** — proxy only |
| Step 4b | **N/A** — reuse Signed GET sessions |
| DOMAIN-MAP Patrol | proxy catch-all · **cấm ERP.*** |

## Cấm

- App biết RMMS `:5101` / Auth `:500x`  
- DbContext trên Mobile.Bff  
- Invent `GET nhat-ky` / hub-only DTO  
- Fake active session khi offline / 4xx/5xx  
- Call journal-lines trên hub

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:53:16.000Z |
| versionGate | ok |
| contentHash | sha256:nhat-ky-bff-20261120 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
