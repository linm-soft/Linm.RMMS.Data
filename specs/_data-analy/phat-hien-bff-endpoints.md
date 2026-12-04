# BFF endpoints — phat-hien (hub · `/phat-hien`)

| | |
|---|---|
| feature | `phat-hien` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all |
| prefix | `mobile-bff/api/v1` |
| controller | proxy → RMMS `PatrolSessionsController` |
| downstreamRmms | DOMAIN **Patrol** · `api/v1/patrol/sessions/**` |
| cite | URL-MAP `FindingEntryPage` · BY-URL hub · peer CTX `web-rmms-cam-finding.md` · `FindingEntryPage.tsx` · `PatrolSessionsController.cs` |
| **cấm** | invent `api/v1/phat-hien` · app gọi Auth/RMMS host trực tiếp · ERP.* · Domains/Master · DbContext trên BFF · web-bff base native |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Sessions | `MobileApiProxyController` forward | **Không** — chỉ path BFF |
| RMMS | `PatrolSessionsController` | **Không** |

Nguồn: URL-MAP → `GET /patrol/sessions`. **Cấm** bịa resource phat-hien.

## Table — hub entry only (this slug)

| Action / screen | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|-----------------|--------|--------------------|-----|------------|--------|-----|
| Resolve active inspect | GET | `patrol/sessions?status=Đang tuần&audience=self&page=1&pageSize=50` | proxy | RMMS `GetList` | FindingEntryPage | client filter `patrolType=Tuần kiểm` (first match) |
| Headers | — | — | forward `Authorization` · `X-Company-Id` | Auth + RmmsApi | middleware | Bearer (+ company) |

## Request / response bind

### GET `patrol/sessions`

Query (web hub): `status=Đang tuần` · `audience=self` · `page=1` · `pageSize=50`  
(optional API: `patrolType` · `search` · `route` · dates · `zoneOrgCode` — **OUT UI P1**; web filters type client-side)

| Field | Type | UI |
|-------|------|-----|
| `items[]` / `Items[]` | array | resolve only · **không** render list |
| `id` | guid | replace → `/phat-hien/{id}` |
| `patrolType` | string | match `Tuần kiểm` (`PATROL_TYPE_INSPECT`) |
| `status` | string | query filter `Đang tuần` |
| other session fields | — | **OUT hub** (list/detail peers) |
| `totalCount` / page meta | int | ignore P1 |

## Có trên domain / URL-MAP — **không** wire trên slug hub

| Method | Path | Ghi |
|--------|------|-----|
| GET | `patrol/sessions/{id}` | peer `phat-hien-session` |
| GET | `patrol/findings` · `patrol/findings/{id}` | peers session/detail/sua |
| POST/PUT | `patrol/findings` | peers moi/sua |
| GET | `patrol/journal-lines/{id}` | peer `phat-hien-review` |
| POST/PUT/DELETE | `patrol/sessions` | peer `tuan-kiem` |
| Web | `web-bff/api/v1/patrol/**` | cite only · **cấm** base native |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP `/phat-hien` | GET `/patrol/sessions` |
| RMMS `PatrolSessionsController` | `[Route("api/v1/patrol/sessions")]` Live |
| Mobile.Bff | `MobileApiProxyController` passthrough |
| Invent phat-hien controller | **không** |
| ERP.* / Domains/Master | **cấm** |
| Step 4b | **N/A** data_analy |

## Cấm

- Invent resource / path ngoài bảng  
- App → RMMS/Auth host trực tiếp  
- ERP.WebService · Domains/Master  
- Wire findings / journal / session write trên slug hub  
- Export / DELETE  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T01:42:00.000Z |
| versionGate | ok |
| contentHash | sha256:phat-hien-bff-hub-20261120a |
| status | done |
| taskId | task_52a881f3 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
