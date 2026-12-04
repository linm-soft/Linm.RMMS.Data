# BFF endpoints — bien-ban (list · `/bien-ban`)

| | |
|---|---|
| feature | `bien-ban` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all |
| prefix | `mobile-bff/api/v1` |
| controller | proxy → RMMS `PatrolPetitionsController` |
| downstreamRmms | DOMAIN **Patrol** · `api/v1/patrol/petitions/**` |
| cite | URL-MAP `BienBanListPage` · BY-URL list · peer CTX `web-rmms-bien-ban.md` · `BienBanListPage.tsx` · `PatrolPetitionsController.cs` |
| **cấm** | invent `api/v1/bien-ban` · app gọi Auth/RMMS host trực tiếp · ERP.* · Domains/Master · DbContext trên BFF |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Petitions | `MobileApiProxyController` forward | **Không** — chỉ path BFF |
| RMMS | `PatrolPetitionsController` | **Không** |

Nguồn: URL-MAP → `GET /patrol/petitions`. **Cấm** bịa resource bien-ban.

## Table — list only (this slug)

| Action / screen | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|-----------------|--------|--------------------|-----|------------|--------|-----|
| List / search | GET | `patrol/petitions?kind=hanh-lang&search=&page=1&pageSize=50` | proxy | RMMS `GetList` | BienBanListPage | — |
| Headers | — | — | forward `Authorization` · `X-Company-Id` | Auth + RmmsApi | middleware | Bearer (+ company) |

## Request / response bind

### GET `patrol/petitions`

Query (web list): `kind=hanh-lang` · `search` · `page=1` · `pageSize=50`  
(optional API: `status` · `route` — **OUT UI P1**)

| Field | Type | UI |
|-------|------|-----|
| `items[]` / `Items[]` | array | cards |
| `id` | guid | nav detail key |
| `code` | string | row title |
| `status` | string | chip · status lookup |
| `kind` | string | meta · prefer `hanh-lang` |
| `route` | string | meta |
| `kmText` | string | chainage |
| `content` | string | body truncate 120 |
| `senderUnit` | string | **OUT list P1** (detail) |
| `lat`/`lng`/`accuracyM`/`noFace` | — | **OUT list** |
| `findingId` | guid? | **OUT list** |
| `totalCount` / page meta | int | optional footer P2 |

## Có trên domain / URL-MAP — **không** wire trên slug list

| Method | Path | Ghi |
|--------|------|-----|
| GET | `patrol/petitions/{id}` | peer `bien-ban-detail` |
| POST | `patrol/petitions` | peer create TD/TK |
| GET/PUT | `patrol/journal-lines/{id}` | peer `bien-ban-td-new` |
| GET/PUT | `patrol/findings/{id}` | peer `bien-ban-tk-new` |
| GET | `patrol/sessions` · `auth/profile` · `files/*` | create/detail peers |
| Web | `web-bff/api/v1/patrol/**` | cite only · **cấm** base native |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP `/bien-ban` | GET `/patrol/petitions` |
| RMMS `PatrolPetitionsController` | `[Route("api/v1/patrol/petitions")]` Live |
| Mobile.Bff | `MobileApiProxyController` passthrough |
| Invent bien-ban controller | **không** |
| ERP.* / Domains/Master | **cấm** |
| Step 4b | **N/A** data_analy |

## Cấm

- Invent resource / path ngoài bảng  
- App → RMMS/Auth host trực tiếp  
- ERP.WebService · Domains/Master  
- Wire POST/GET-by-id / journal / finding trên slug list  
- Export / DELETE  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T19:26:00.000Z |
| versionGate | ok |
| contentHash | sha256:bien-ban-bff-list-20261119a |
| status | done |
| taskId | task_9c1c605a |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
