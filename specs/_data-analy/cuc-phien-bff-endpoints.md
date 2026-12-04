# BFF endpoints — cuc-phien (mobile · Tuần kiểm list)

| | |
|---|---|
| feature | `cuc-phien` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | proxy `MobileApiProxyController` catch-all |
| downstream | `ApiBase` → `RMMS.Service.Api` · Patrol · `PatrolSessionsController` |
| verify | URL-MAP `/cuc/phien` · `CucInspectListPage.tsx` · `api/v1/patrol/sessions` |
| **cấm** | invent path · app gọi `:5101` · DbContext trên BFF · ERP.* · Domains/Master |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | `RMMS.Service.Api` · Patrol | **Không** — proxy rewrite |
| Dedicated Mobile PatrolSessionsController | **không** | catch-all proxy |
| Web peer BFF | `web-bff/api/v1/patrol/sessions` (`PatrolSessionsBffController`) | web only · mobile = `mobile-bff` proxy cùng resource |

## Table — list `#sc-cuc-phien`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Session list | GET | `patrol/sessions` | proxy | `PatrolSessionsController` GET | query: `patrolType` `fromDate` `toDate` `zoneOrgCode` `page` `pageSize` | list rows |
| Retry | GET | `patrol/sessions` | proxy | same | same query | error UI |
| Nav back | — | — | — | local nav | `cuc-van-hanh` | **không** API |
| Query filter | — | — | — | URL entry | `zone`/`from`/`to` | **không** API riêng |

## Query (list) — passthrough (web SSOT)

| Param | Value (owner) |
|-------|----------------|
| `patrolType` | `Tuần kiểm` (`PATROL_TYPE_INSPECT`) |
| `fromDate` | URL `from` |
| `toDate` | URL `to` |
| `zoneOrgCode` | URL `zone` leaf · strip `khu:` · upper |
| `page` | 1..N |
| `pageSize` | **500** (`CUC_INSPECT_PAGE_SIZE`) · max 20 pages |

Optional BE (không dùng P1 trên page): `search` · `status` · `route` · `audience`.

## Có trên domain — **không** thuộc slug `cuc-phien` P1 (sibling / other)

| Method | Path | Ghi |
|--------|------|-----|
| GET | `patrol/sessions/{id}` | detail — **không** row-nav trên web owner |
| POST | `patrol/sessions` | mở đợt — owner `tuan-kiem-mo-dot` |
| GET | `patrol/sessions/{id}/reviewed-journal-lines` | sổ — `tuan-kiem-so` / patrol inspect list |
| GET | `patrol/findings*` | findings — `cuc-tuan-tuan-kiem` |
| Web `web-bff/api/v1/patrol/sessions/**` | — | web BFF · mobile = `mobile-bff` proxy |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| `PatrolSessionsController` | `[Route("api/v1/patrol/sessions")]` GET list + query zoneOrgCode/patrolType/dates |
| Mobile.Bff `patrol/*` | proxy catch-all `MobileApiProxyController` |
| URL-MAP `/cuc/phien` | `GET /patrol/sessions` |
| DOMAIN-MAP | Patrol · **cấm** ERP.* |
| Step 4b | **N/A** — reuse Signed endpoints · **role data_analy cấm migration** |

## Cấm

- App biết RMMS service URL trực tiếp  
- DbContext trên Mobile.Bff  
- Invent `GET cuc-phien` / mobile-only DTO fork  
- Bind POST/PUT/DELETE sessions trên slug list này  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T15:41:55.000Z |
| contentHash | sha256:5867d2ecda8b24b67891a3ae6b51ee4400cf2fd9e90419ebedfbf5cfccc2694d |
| bffContentHash | sha256:patrol-sessions-proxy-passthrough-list |
