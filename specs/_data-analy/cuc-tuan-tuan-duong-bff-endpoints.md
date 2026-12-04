# BFF endpoints — cuc-tuan-tuan-duong (mobile list · `/cuc/tuan/tuan-duong` · PatrolRoadListPage)

| | |
|---|---|
| feature | `cuc-tuan-tuan-duong` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all |
| prefix | `mobile-bff/api/v1` |
| downstream | `ApiBase` → `RMMS.Service.Api` · **Patrol** |
| source | CTX `cuc-tuan-tuan-duong.md` · URL-MAP `/cuc/tuan/tuan-duong` · `PatrolRoadListPage.tsx` · `PatrolSessionsController` |
| **cấm** | invent `api/v1/cuc-tuan-tuan-duong` · app `:5101` · ERP.* · DbContext Mobile.Bff · write trên slug list |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix. Twin `hoat-dong-tuan-tuan-duong` **cùng** resource.

## Table — CTTD-* list

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| List sessions | GET | `patrol/sessions` | proxy | `PatrolSessionsController.GetList` | `patrolType=Tuần đường` · search/page | EMPTY-01 |
| Search / pager | GET | `patrol/sessions` | proxy | same | PH-02 / PH-05 query | |
| Nav / chrome | — | — | — | local | TopBar · empty · retry | **không** API |
| Open detail | GET | `patrol/sessions/{id}` | proxy | `GetById` | **sibling** detail slug · **không** owner P1 form | DETAIL-01 |

## Query

| Path | Query |
|------|-------|
| `patrol/sessions` | `patrolType=Tuần đường` · `search` · `page` · `pageSize` (default 20) · (opt BE: `status` · `route` · `fromDate` · `toDate` · `audience` · `zoneOrgCode` — **không** UI filter P1) |

## DTO bind

| Wire | UI |
|------|-----|
| `PatrolSessionDto.id` | row key · nav detail |
| `code` | rowCode |
| `routeName` / `route` | rowRoute |
| `status` | rowStatus chip |
| `plannedDate` / `startedAt` | rowDate (ICT) |
| `userDisplayName` / `userName` / `assigneeCode` | rowUser |
| `fromKm` / `toKm` | rowKm |
| `totalCount` / `page` / `totalPages` | pager |

## Có trên domain — **không** P1 slug `cuc-tuan-tuan-duong`

| Method | Path | Ghi |
|--------|------|-----|
| POST/PUT/DELETE | `patrol/sessions*` | OUT list RO |
| GET | `patrol/sessions/{id}/check-ins` · plan-points · journal | detail / field siblings |
| Web | `web-bff/api/v1/patrol/**` | cite only |

## Verify live

| Check | Result |
|-------|--------|
| `PatrolSessionsController` | `[Route("api/v1/patrol/sessions")]` · GetList **live** · `patrolType` query |
| Mobile.Bff `patrol/*` | proxy |
| DOMAIN-MAP | Patrol · **cấm** ERP.* |
| `api/v1/cuc-tuan-tuan-duong` | **không** — **cấm invent** |
| Step 4b | **N/A** data_analy |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T23:35:00.000Z |
| versionGate | ok |
| contentHash | sha256:cuc-tuan-tuan-duong-bff-20261118 |
| bffContentHash | sha256:patrol-sessions-proxy-20261118 |
| taskId | `task_dd1d8417` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
