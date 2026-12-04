# BFF endpoints — cuc-tuan-tuan-duong-detail (mobile · sheet · `/cuc/tuan/tuan-duong/:id` · PatrolRoadDetailPage)

| | |
|---|---|
| feature | `cuc-tuan-tuan-duong-detail` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all |
| prefix | `mobile-bff/api/v1` |
| package | proxy `MobileApiProxyController` catch-all |
| downstream | `ApiBase` → `RMMS.Service.Api` · **Patrol** · `PatrolSessionsController` |
| verify | URL-MAP `/cuc/tuan/tuan-duong/:id` · `PatrolRoadDetailPage.tsx` · `api/v1/patrol/sessions/{id}` |
| **cấm** | invent `api/v1/cuc-tuan-tuan-duong-detail` · app `:5101` · ERP.* · DbContext Mobile.Bff · write trên slug detail |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix. Twin `hoat-dong-tuan-tuan-duong-detail` **cùng** resource.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | `RMMS.Service.Api` · Patrol | **Không** — proxy rewrite |
| Dedicated Mobile PatrolSessionsController | **không** | catch-all proxy |
| Web peer BFF | `web-bff/api/v1/patrol/**` | cite only · mobile = `mobile-bff` |

## Table — sheet `#sc-cuc-tuan-tuan-duong-detail`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Detail load | GET | `patrol/sessions/{id}` | proxy | `PatrolSessionsController.GetById` | path `:id` = Guid | fields RO · hide-null |
| Retry | GET | `patrol/sessions/{id}` | proxy | same | same id | empty/error UI |
| Auth gate | — | — | — | local | `hasAccessToken` · `PATROL_ROAD_LOGIN` | **không** API |
| Nav back | — | — | — | local nav | list `patrolRoadListBase` | **không** API |

## Path params

| Param | Value (owner) |
|-------|----------------|
| `id` | Guid session id từ list row / deep link · URL decodeURIComponent · trim · thiếu → **không** GET |

## DTO bind (detail)

| Wire | UI |
|------|-----|
| `PatrolSessionDto.id` | path key |
| `code` | field.code |
| `patrolType` | field.type |
| `routeName` / `route` | field.route (derived) |
| `fromKm` / `toKm` | field.km (derived) |
| `status` | field.status |
| `plannedDate` | field.date ICT |
| `startedAt` | field.started ICT |
| `userDisplayName` / `userName` / `assigneeCode` | field.user |
| `khuName` / `zoneOrgName` / `assigneeOrgName` | field.zone |
| `checkInCount` | field.checkIns |
| `coveragePercent` | field.coverage `{n}%` |
| `note` | field.note |

## Có trên domain — **không** thuộc slug detail P1

| Method | Path | Ghi |
|--------|------|-----|
| GET | `patrol/sessions` | list — owner `cuc-tuan-tuan-duong` |
| POST/PUT/DELETE | `patrol/sessions*` | CRUD — field / other · **cấm** trên slug |
| GET/POST | `patrol/sessions/{id}/check-ins` | GIS / field · sibling |
| GET | `…/plan-points` · `…/journal-lines` | siblings · **cấm** bind P1 |
| POST | `…/book-sign` | other · OUT |
| Web | `web-bff/api/v1/patrol/**` | cite only |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| `PatrolSessionsController.GetById` | `[HttpGet("{id}")]` · `api/v1/patrol/sessions/{id}` · NotFound message VN |
| Mobile.Bff `patrol/*` | proxy catch-all |
| URL-MAP `/cuc/tuan/tuan-duong/:id` | `GET /patrol/sessions/{id}` |
| DOMAIN-MAP | Patrol · **cấm** ERP.* |
| `api/v1/cuc-tuan-tuan-duong-detail` | **không** — **cấm invent** |
| Step 4b | **N/A** — reuse Signed endpoints · **role data_analy cấm migration** |

## Cấm

- App biết RMMS service URL trực tiếp  
- DbContext trên Mobile.Bff  
- Invent mobile-only DTO fork  
- Bind POST/PUT/DELETE / check-ins / journal trên slug này  
- Bind list GET trên detail slug (list sibling)

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T00:50:00.000Z` |
| versionGate | ok |
| contentHash | sha256:a3daad73d57df517bba7406fb815b82c5cb3746845fcc283a6eac8c2e5145149 |
| bffContentHash | sha256:patrol-sessions-getbyid-20261119 |
| webCommit | `098479516d30287aa5f6f50b1a4e7afb66063207` |
| taskId | `task_c1659201` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
