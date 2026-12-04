# BFF endpoints — giam-sat-tuan-kiem (mobile · list `/giam-sat/tuan-kiem`)

| | |
|---|---|
| feature | `giam-sat-tuan-kiem` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | proxy catch-all · **không** SuperviseInspectController |
| downstream | `Linm.RMMS.WebService` · Patrol · **cấm ERP.*** |
| source | URL-MAP `/giam-sat/tuan-kiem` · `SuperviseSplitPage` · `SuperviseListPage` · `searchSuperviseCheckIns` · `PatrolCheckInsController` · peer `giam-sat-bff-endpoints.md` · `giam-sat-tuan-duong-bff-endpoints.md` |
| **cấm** | invent `api/v1/giam-sat-tuan-kiem` · app biết `:5101` · DbContext trên BFF · primary `attendance-logs` · omit `patrolType` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Table — owner `/giam-sat/tuan-kiem`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Guest gate | — | — | — | — | `hasAccessToken` · CTA login | — |
| Load list SUP-04 | GET | `patrol/check-ins?patrolType=Tuần kiểm` | proxy | `PatrolCheckInsController.Search` | `PATROL_TYPE_INSPECT` · pageSize 20 | — |
| + search | GET | `…&search=` | proxy | query `search` | filter sheet · scope `supervise-inspect` | — |
| + route | GET | `…&route=` | proxy | query `route` | filter | — |
| + day range | GET | `…&from=&to=` | proxy | `from`/`to` ICT | filter · prefer over single `day` | — |
| + day single | GET | `…&day=` | proxy | `day` | when from/to absent | — |
| + group | GET | `…&group=` | proxy | summary drill | SUP-10 | — |
| + page | GET | `…&page=&pageSize=` | proxy | HasMore | load-more | — |
| Summary header | (same GET) | — | — | `Summary` on paged result | SUP-09 | — |
| Retry / refresh | GET | same | proxy | same | error / appear | — |
| Seg map | — | — | — | local nav | → `/giam-sat/ban-do` | sibling |
| Card tap | — | — | — | local nav | → `/giam-sat/:id` | detail cite |
| Detail body | GET | `patrol/attendance-logs/{id}` **or** session check-ins | proxy | URL-MAP detail | **cite** `giam-sat-detail` · **không** owner list | — |

## Query contract (live)

| Param | Type | Note |
|-------|------|------|
| **patrolType** | string | **required lock** = `Tuần kiểm` (`PATROL_TYPE_INSPECT`) · **cấm** empty / invent |
| search | string? | người / nội dung |
| route | string? | mã tuyến |
| day | yyyy-MM-dd? | single ICT day |
| from / to | yyyy-MM-dd? | range · web settle ≤62d |
| group | string? | key từ `Summary.*.groups[].key` |
| audience | string? | optional scope |
| status | string? | optional |
| page | int | default 1 |
| pageSize | int | 20 · P1 = 20 |

## Sibling API (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `giam-sat` | GET | `/patrol/check-ins` (patrolType empty) | root list · **≠** this pack |
| `giam-sat-tuan-duong` | GET | same + `patrolType` road | peer split |
| `giam-sat-tk-gs-td` | GET | check-ins multi-page journal | journal · **≠** this list |
| `giam-sat-ban-do` | GET | `/patrol/check-ins` | seg map |
| `giam-sat-detail` | GET | `/patrol/attendance-logs/{id}` · session check-ins | card drill |
| hub `tuan-kiem` | GET | `/patrol/sessions` | **khác** pack · **không** bind owner |
| legacy `supervise` | GET | `/patrol/attendance-logs` | **khác** pack · **không** bind owner |

## Verify live

| Check | Result |
|-------|--------|
| URL-MAP `/giam-sat/tuan-kiem` | `SuperviseInspectPage` · `GET /patrol/check-ins` |
| `SuperviseSplitPage.tsx` | `patrolType={PATROL_TYPE_INSPECT}` · `filterScope="supervise-inspect"` · `titleKey="supervise.title.inspect"` |
| `PATROL_TYPE_INSPECT` | `'Tuần kiểm'` (`services/patrol/types.ts`) |
| `PatrolCheckInsController` | `[FromQuery] string? patrolType` |
| Invent giam-sat-tuan-kiem ctrl | **không** |
| Step 4b | **N/A** — không endpoint mới · role data_analy **cấm** chạy |

## Cấm

- Invent SuperviseInspect / giam-sat-tuan-kiem controller  
- App gọi service URL trực tiếp  
- Primary bind `attendance-logs` trên list owner  
- POST/PUT/DELETE check-ins trên slug list  
- ERP.* · web-bff prefix trên mobile · export toolbar API  
- Gọi list **không** `patrolType=Tuần kiểm` (lẫn root/road)  
- Gộp hub `tuan-kiem` sessions API vào owner  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T07:15:00.000Z |
| versionGate | ok |
| taskId | `task_0485df8a` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
