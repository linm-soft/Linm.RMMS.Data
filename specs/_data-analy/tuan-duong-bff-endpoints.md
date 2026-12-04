# BFF endpoints — tuan-duong (mobile hub · `/tuan-duong`)

| | |
|---|---|
| feature | `tuan-duong` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | proxy `MobileApiProxyController` catch-all |
| downstream | `ApiBase` → `RMMS.Service.Api` · Patrol · `PatrolSessionsController` · check-ins |
| source | CTX `tuan-duong.md` · URL-MAP `PatrolHubPage` · `patrol/endpoint.ts` · peer `patrol-home` cite |
| **cấm** | invent `api/v1/tuan-duong` · app `:5101` · ERP.* · DbContext trên BFF · mfeStdUrl |
| taskId | `task_c10bacd4` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Patrol | proxy catch-all | Có — path prefix |
| Domain API | Patrol sessions / check-ins | **Không** — proxy |
| TuanDuongController | **không** | — |

## Table — hub `#sc-tuan-duong` only

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| List / hero active | GET | `patrol/sessions` | proxy | `GetList` audience=`self` | PatrolHubPage boot | page=1 pageSize=50 |
| Hôm nay điểm tuần | GET | `patrol/check-ins` | proxy | check-ins search | day + audience=`self` | pageSize=20 · hasMore |
| Load more check-ins | GET | `patrol/check-ins` | proxy | same | page++ | — |
| Start options | GET | `patrol/sessions/start-options` | proxy | start-options | after list | fail → empty list |
| Begin shift | POST | `patrol/sessions` | proxy | `Create` | `onBeginShift` | Status=`Đang tuần` · PATROL_TYPE_ROAD |
| Staff list | GET | `patrol/sessions` | proxy | audience=`staff` | !ordinaryPatrol | fromDate/toDate=today |
| Pin / open sheet | — | — | — | local nav + GPS | siblings | **không** POST check-in trên hub |
| Open mo-ca CTA | — | — | — | nav | `tuan-duong-mo-ca` | sibling owns form |
| Offline badge | — | — | — | local store | queue | **cấm** invent queue API |
| Signal | — | — | — | OS net | hero | **cấm** «Có mạng» |

## Query params

**sessions:** `audience` · `search` · `status` · `fromDate` · `toDate` · `page` · `pageSize` · `patrolType?` · `route?`  
**check-ins:** `day` · `audience` · `page` · `pageSize` · `search?` · `route?`  
**start-options:** `patrolType?`

## Request / Response (downstream · cite live)

**List/Detail DTO:** `PatrolSessionDto` — Id · Code · UserName · UserDisplayName? · Route · RouteCode? · PatrolType · PlannedDate · StartedAt · CheckInCount · CoveragePercent · Status · OfflineQueued · IsActive · Note?

**Create (begin-shift):** UserName · Route · RouteCode · AssigneeCode? · PatrolType · PlannedDate · StartedAt · CheckInCount=0 · CoveragePercent=0 · Status active · OfflineQueued=false · Note? (GPS encode)

**Start options:** `PatrolStartOptions` — source · items[] { key · routeCode · note? }

**Check-in search item:** session + checkIn fields (id · route · times) — bind today groups only

## Có trên BFF — **không** thuộc slug `tuan-duong`

| Method | Path | Owner |
|--------|------|-------|
| POST | `patrol/sessions` (form mo-ca full) | `tuan-duong-mo-ca` |
| GET | `patrol/sessions/{id}` | `tuan-duong-detail` |
| PUT | `patrol/sessions/{id}` | `tuan-duong-ket-ca` |
| GET/POST | `patrol/check-in-policy` · `…/check-ins` | `tuan-duong-diem-tuan*` |
| GET | `patrol/sessions` history filters | `tuan-duong-lich-su` |
| * | `cuc` / Activity patrol-road | `cuc-tuan-tuan-duong*` |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP `/tuan-duong` | `GET /patrol/sessions` |
| PatrolHubPage | GET sessions + check-ins + start-options · POST create begin-shift |
| Mobile.Bff `TuanDuongController` | **không** — proxy only |
| Step 4b | **N/A** — không endpoint mới |
| DOMAIN-MAP Patrol | proxy catch-all · **cấm ERP.*** |

## Cấm

- App biết RMMS `:5101` / Auth `:500x`  
- DbContext trên Mobile.Bff  
- Invent `GET tuan-duong/*` hub controller  
- ERP.* / Domains/Master  
- Bind PUT kết ca / POST check-in trên slug hub

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T03:32:00.000Z |
| versionGate | ok |
| contentHash | sha256:5e5914b110a48d674a9a5d33e38b954eab37a1e853ad1c32babea891d5c3df68 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
