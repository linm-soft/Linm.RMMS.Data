# BFF endpoints — cuc-tuan-tuan-kiem (mobile list · `/cuc/tuan/tuan-kiem` · PatrolInspectListPage)

| | |
|---|---|
| feature | `cuc-tuan-tuan-kiem` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all |
| prefix | `mobile-bff/api/v1` |
| downstream | `ApiBase` → `RMMS.Service.Api` · **Patrol** |
| source | CTX `cuc-tuan-tuan-kiem.md` · URL-MAP `/cuc/tuan/tuan-kiem` · `PatrolInspectListPage.tsx` · `PatrolSessionsController` · `PatrolFindingsController` |
| **cấm** | invent `api/v1/cuc-tuan-tuan-kiem` · app `:5101` · ERP.* · DbContext Mobile.Bff · write trên slug list · findings GET thiếu `sessionId` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix. Twin `hoat-dong-tuan-tuan-kiem` **cùng** resource.

## Table — CTTK-* list

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Picker sessions | GET | `patrol/sessions` | proxy | `PatrolSessionsController.GetList` | `patrolType=Tuần kiểm` · page/pageSize=50 | SESSION-01 |
| List findings | GET | `patrol/findings` | proxy | `PatrolFindingsController.GetList` | `sessionId` **required** · search client · page/pageSize=20 | EMPTY-01 |
| Journal lines | GET | `patrol/sessions/{sessionId}/reviewed-journal-lines` | proxy | sessions reviewed lines | PH-03 | |
| Search / pager | GET | `patrol/findings` | proxy | same | PH-02 / PH-05 · client filter haystack | |
| Nav / chrome | — | — | — | local | TopBar · empty · retry · needSession | **không** API |
| Open detail | GET | `patrol/findings/{id}` | proxy | `GetById` | **sibling** detail slug · **không** owner P1 form | DETAIL-01 |

## Query

| Path | Query |
|------|-------|
| `patrol/sessions` | `patrolType=Tuần kiểm` · `page` · `pageSize` (50 picker) |
| `patrol/findings` | `sessionId` **bắt buộc** · `page` · `pageSize` (default 20) |
| `patrol/sessions/{sessionId}/reviewed-journal-lines` | path param only |

## DTO bind

| Wire | UI |
|------|-----|
| `PatrolSessionDto.id` | picker value · sessionId gate |
| `code` · `routeName`/`route` · `plannedDate`/`startedAt` | picker label |
| `PatrolFindingDto.id` | row key · nav detail |
| `code` | rowCode |
| `hangMuc` / `findingKind` | rowHangMuc / rowKind |
| `status` | rowStatus chip |
| `kmFrom` / `kmTo` / `sessionRoute` | rowKm |
| `dueAt` | rowDue (ICT) |
| `totalCount` / `page` / `totalPages` | pager (findings) |
| `PatrolJournalLineDto.id` | journal row key |
| `kind` / `narrative` / `review` / `at` / `kmText` | journal fields |

## Có trên domain — **không** P1 slug `cuc-tuan-tuan-kiem`

| Method | Path | Ghi |
|--------|------|-----|
| POST/PUT | `patrol/findings*` · recheck · feedback · assign | OUT list RO |
| POST/PUT/DELETE | `patrol/sessions*` · book-sign | OUT · field/hub siblings |
| GET | `patrol/findings` **không** sessionId | **cấm** trên surface này |
| Web | `web-bff/api/v1/patrol/**` | cite only |

## Verify live

| Check | Result |
|-------|--------|
| `PatrolSessionsController` | `[Route("api/v1/patrol/sessions")]` · GetList **live** · `patrolType` query |
| `PatrolFindingsController` | `[Route("api/v1/patrol/findings")]` · GetList **live** |
| Mobile.Bff `patrol/*` | proxy |
| DOMAIN-MAP | Patrol · **cấm** ERP.* |
| `api/v1/cuc-tuan-tuan-kiem` | **không** — **cấm invent** |
| Step 4b | **N/A** data_analy |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T02:05:54.000Z |
| versionGate | ok |
| contentHash | sha256:cuc-tuan-tuan-kiem-bff-20261119 |
| bffContentHash | sha256:patrol-findings-sessions-proxy-20261119 |
| taskId | `task_5c7886be` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
