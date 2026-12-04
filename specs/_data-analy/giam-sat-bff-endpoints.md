# BFF endpoints — giam-sat (mobile · Giám sát list `/giam-sat`)

| | |
|---|---|
| feature | `giam-sat` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | proxy catch-all · **không** SuperviseListController |
| downstream | `Linm.RMMS.WebService` · Patrol · **cấm ERP.*** |
| source | URL-MAP `/giam-sat` · `patrol/endpoint.ts` `searchCheckIns` · `PatrolCheckInsController` · peer `web-rmms-supervise.md` |
| **cấm** | invent `api/v1/giam-sat` · app biết `:5101` · DbContext trên BFF · primary `attendance-logs` trên slug này |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Table — `#sc-giam-sat` (list owner)

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Guest gate | — | — | — | — | `hasAccessToken` · CTA login | — |
| Load list SUP-04 | GET | `patrol/check-ins` | proxy | `PatrolCheckInsController.Search` | `searchCheckIns` · pageSize 20 | — |
| + search | GET | `patrol/check-ins?search=` | proxy | query `search` | filter sheet | — |
| + route | GET | `patrol/check-ins?route=` | proxy | query `route` | filter | — |
| + day range | GET | `patrol/check-ins?from=&to=` | proxy | `from`/`to` ICT | filter · prefer over single `day` when both set | — |
| + day single | GET | `patrol/check-ins?day=` | proxy | `day` | when from/to absent | — |
| + group | GET | `patrol/check-ins?group=` | proxy | summary drill | SUP-10 | — |
| + patrolType | GET | `patrol/check-ins?patrolType=` | proxy | child list variants | cite tuan-duong/tuan-kiem packs · **optional** on root | — |
| + page | GET | `…&page=&pageSize=` | proxy | HasMore | load-more | — |
| Summary header | (same GET) | — | — | `Summary` on paged result | SUP-09 | — |
| Retry / refresh | GET | same | proxy | same | error / appear | — |
| Seg map | — | — | — | local nav | → `/giam-sat/ban-do` | sibling |
| Card tap | — | — | — | local nav | → `/giam-sat/:id` | detail cite |
| Detail body | GET | `patrol/attendance-logs/{id}` **or** check-in via session | proxy | URL-MAP detail | **cite** `giam-sat-detail` · **không** owner list | — |

## Query contract (live)

| Param | Type | Note |
|-------|------|------|
| search | string? | người / nội dung |
| route | string? | mã tuyến |
| day | yyyy-MM-dd? | single ICT day |
| from / to | yyyy-MM-dd? | range · web settle ≤62d |
| group | string? | key từ `Summary.*.groups[].key` |
| audience | string? | optional scope |
| status | string? | optional |
| patrolType | string? | child filters · root list thường empty |
| page | int | default 1 |
| pageSize | int | 20 / 50 / 500 · P1 = 20 |

## Sibling API (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `giam-sat-ban-do` | GET | `/patrol/check-ins` (+ map tiles) | seg map |
| `giam-sat-ban-do-camera` | GET | `/cameras` | camera map |
| `giam-sat-tai-san` | GET | `/gis/summary-by-type` | asset dash |
| `giam-sat-detail` | GET | `/patrol/attendance-logs/{id}` · session check-ins | card drill |
| `giam-sat-tuan-duong` / `tuan-kiem` | GET | same check-ins + `patrolType` | child lists |
| legacy `supervise` | GET | `/patrol/attendance-logs` | **khác** pack · **không** bind owner |

## Verify live

| Check | Result |
|-------|--------|
| URL-MAP `/giam-sat` | `GET /patrol/check-ins` |
| `SuperviseListPage.tsx` | `searchSuperviseCheckIns` → `searchCheckIns` |
| `PatrolCheckInsController` | `[Route("api/v1/patrol/check-ins")]` Search |
| Invent giam-sat ctrl | **không** |
| Step 4b | **N/A** — không endpoint mới · role data_analy **cấm** chạy |

## Cấm

- Invent Supervise / giam-sat controller  
- App gọi service URL trực tiếp  
- Primary bind `attendance-logs` trên list owner (legacy only)  
- POST/PUT/DELETE check-ins trên slug list  
- ERP.* · web-bff prefix trên mobile · export toolbar API  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T03:24:56.000Z |
| versionGate | ok |
| taskId | `task_88dfa348` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
