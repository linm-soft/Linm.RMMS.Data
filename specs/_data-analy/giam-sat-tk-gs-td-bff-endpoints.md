# BFF endpoints — giam-sat-tk-gs-td (mobile · list `/giam-sat/tk-gs-td`)

| | |
|---|---|
| feature | `giam-sat-tk-gs-td` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | proxy catch-all · **không** GiamSatTkGsTdController |
| downstream | `Linm.RMMS.WebService` · Patrol · **cấm ERP.*** |
| source | URL-MAP `/giam-sat/tk-gs-td` · `SuperviseRoadJournalPage` · `loadRoadSuperviseCheckIns` · `checkInSign.ts` · `PatrolCheckInsController` · peer `giam-sat-tuan-duong-bff-endpoints.md` |
| **cấm** | invent `api/v1/giam-sat-tk-gs-td` · app biết `:5101` · DbContext trên BFF · primary `attendance-logs` / `journal-lines` · omit `patrolType` · pageSize 20 như road list |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Table — owner `/giam-sat/tk-gs-td`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Guest gate | — | — | — | — | `hasAccessToken` · CTA login | — |
| Load journal SUP-JRN-07 | GET | `patrol/check-ins?patrolType=Tuần đường` | proxy | `PatrolCheckInsController.Search` | `PATROL_TYPE_ROAD` · pageSize **500** · sort=asc · loop ≤3 pages | — |
| + day range | GET | `…&from=&to=` | proxy | `from`/`to` ICT | filter sheet · scope `supervise-road` | — |
| + group | GET | `…&group=` | proxy | summary drill | SUP-JRN-06 | — |
| + page | GET | `…&page=&pageSize=500` | proxy | multi-page bulk | `ROAD_PAGE_SIZE` / `ROAD_PAGE_CAP` | — |
| Summary header | (same GET) | — | — | `Summary` on paged result | SUP-JRN-06 | — |
| Retry / refresh | GET | same | proxy | same | error / appear | — |
| Receiver sign | POST | `patrol/check-ins/receiver-sign` | proxy | **SA verify** | `checkInSign.signCheckInReceiver` · body note/signImage/ids/from/to/grouped | **GAP-MOB-GSTJ-SIGN-01** — BE controller hiện GET-only |
| Clear sign | POST | `patrol/check-ins/receiver-sign/clear` | proxy | **SA verify** | `clearCheckInReceiver` · body `{ ids }` · ADMIN | same GAP |
| Row tap | — | — | — | local nav | → `/giam-sat/tk-gs-td/:lineId` | detail sibling |
| Map | — | — | — | — | **OUT** trên slug | — |

## Query contract (live)

| Param | Type | Note |
|-------|------|------|
| **patrolType** | string | **required lock** = `Tuần đường` (`PATROL_TYPE_ROAD`) · **cấm** empty / invent |
| from / to | yyyy-MM-dd | range ICT · web settleListRange |
| group | string? | key từ `Summary.*.groups[].key` |
| sort | string? | web journal = `asc` |
| page | int | 1..≤3 journal loop |
| pageSize | int | **500** journal · **≠** 20 road list |
| search / route | — | web journal **không** gửi · **cấm** bắt buộc P1 |

## Sibling API (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `giam-sat-tuan-duong` | GET | same + pageSize 20 + map | peer list+map · **≠** journal |
| `giam-sat` | GET | check-ins (type empty) | root |
| `giam-sat-tuan-kiem` | GET | check-ins + type inspect | peer |
| `giam-sat-tk-gs-td-detail` | GET | check-ins / sessions / session check-ins | detail sheet |
| `nhat-ky` | GET/POST | `/patrol/journal-lines` | **khác** pack · **không** bind owner |
| legacy `supervise` | GET | `/patrol/attendance-logs` | **không** bind owner |

## Verify live

| Check | Result |
|-------|--------|
| URL-MAP `/giam-sat/tk-gs-td` | `SuperviseRoadJournalPage` · `GET /patrol/check-ins` |
| `SuperviseRoadJournalPage.tsx` | `loadRoadSuperviseCheckIns` · `FILTER_SCOPE='supervise-road'` · title `supervise.title.road` |
| `loadRoadSuperviseCheckIns` | `patrolType: PATROL_TYPE_ROAD` · pageSize 500 · ≤3 pages · sort asc |
| `PATROL_TYPE_ROAD` | `'Tuần đường'` |
| `PatrolCheckInsController` | `[FromQuery] string? patrolType` · pageSize 20/50/500 |
| `checkInSign.ts` | POST `…/receiver-sign` · `…/clear` |
| BE Sign routes | **thiếu** trên `PatrolCheckInsController` (GET-only) → SA GAP |
| Invent giam-sat-tk-gs-td ctrl | **không** |
| Step 4b | **N/A** — role data_analy **cấm** chạy · SA xử lý sign GAP |

## Cấm

- Invent GiamSatTkGsTd / journal-lines-as-list controller  
- App gọi service URL trực tiếp  
- Primary bind `attendance-logs` / `journal-lines` trên list owner  
- POST check-in mới trên slug (chỉ receiver-sign)  
- ERP.* · web-bff prefix trên mobile · export toolbar API  
- Gọi list **không** `patrolType=Tuần đường` hoặc pageSize 20 như road list  
- Gộp map / `giam-sat-tuan-duong` implement vào owner  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T08:40:17.000Z |
| versionGate | ok |
| taskId | `task_d04d1100` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
