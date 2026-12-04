# BFF endpoints — cuc-tuan-tuan-kiem-detail (mobile · sheet · `/cuc/tuan/tuan-kiem/:id` · PatrolInspectDetailPage)

| | |
|---|---|
| feature | `cuc-tuan-tuan-kiem-detail` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all |
| prefix | `mobile-bff/api/v1` |
| package | proxy `MobileApiProxyController` catch-all |
| downstream | `ApiBase` → `RMMS.Service.Api` · **Patrol** · `PatrolFindingsController` |
| verify | URL-MAP `/cuc/tuan/tuan-kiem/:id` · `PatrolInspectDetailPage.tsx` · `api/v1/patrol/findings/{id}` |
| **cấm** | invent `api/v1/cuc-tuan-tuan-kiem-detail` · app `:5101` · ERP.* · DbContext Mobile.Bff · write trên slug detail |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix. Twin `hoat-dong-tuan-tuan-kiem-detail` **cùng** resource.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | `RMMS.Service.Api` · Patrol | **Không** — proxy rewrite |
| Dedicated Mobile PatrolFindingsController | **không** | catch-all proxy |
| Web peer BFF | `web-bff/api/v1/patrol/**` | cite only · mobile = `mobile-bff` |

## Table — sheet `#sc-cuc-tuan-tuan-kiem-detail`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Detail load | GET | `patrol/findings/{id}` | proxy | `PatrolFindingsController.GetById` | path `:id` = Guid | fields RO · hide-null |
| Retry | GET | `patrol/findings/{id}` | proxy | same | same id | empty/error UI |
| Auth gate | — | — | — | local | `hasAccessToken` · `PATROL_INSPECT_LOGIN` | **không** API |
| Nav back | — | — | — | local nav | list `patrolInspectListBase` | **không** API |

## Path params

| Param | Value (owner) |
|-------|----------------|
| `id` | Guid finding id từ list row / deep link · URL decodeURIComponent · trim · thiếu → **không** GET |

## DTO bind (detail)

| Wire | UI |
|------|-----|
| `PatrolFindingDto.id` | path key |
| `code` | field.code |
| `findingKind` | field.kind |
| `status` | field.status |
| `hangMuc` | field.hangMuc |
| `kmFrom` / `kmTo` | field.km (derived) |
| `side` | field.side |
| `scope` | field.scope |
| `source` | field.source |
| `sessionRoute` | field.route |
| `dueAt` | field.dueAt ICT |
| `description` | field.description |

## Có trên domain — **không** thuộc slug detail P1

| Method | Path | Ghi |
|--------|------|-----|
| GET | `patrol/findings` | list — owner `cuc-tuan-tuan-kiem` · **cần** sessionId |
| GET | `patrol/sessions` · `…/reviewed-journal-lines` | list siblings |
| POST/PUT | `patrol/findings*` · recheck · feedback · assign | CRUD — other · **cấm** trên slug |
| Web | `web-bff/api/v1/patrol/**` | cite only |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| `PatrolFindingsController.GetById` | `[HttpGet("{id:guid}")]` · `api/v1/patrol/findings/{id}` · live |
| Mobile.Bff `patrol/*` | proxy catch-all |
| URL-MAP `/cuc/tuan/tuan-kiem/:id` | `GET /patrol/findings/{id}` |
| DOMAIN-MAP | Patrol · **cấm** ERP.* |
| `api/v1/cuc-tuan-tuan-kiem-detail` | **không** — **cấm invent** |
| Step 4b | **N/A** — reuse Signed endpoints · **role data_analy cấm migration** |

## Cấm

- App biết RMMS service URL trực tiếp  
- DbContext trên Mobile.Bff  
- Invent mobile-only DTO fork  
- Bind POST/PUT/DELETE / recheck trên slug này  
- Bind list GET trên detail slug (list sibling)

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T02:41:47.000Z` |
| versionGate | ok |
| contentHash | sha256:cttkd-detail-analy-20261119-024147 |
| bffContentHash | sha256:patrol-findings-getbyid-20261119 |
| webCommit | `142b799ba30aa781a97aacbedc82f6a7b3716cc5` |
| taskId | `task_654f9f30` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
