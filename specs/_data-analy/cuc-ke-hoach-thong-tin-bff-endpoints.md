# BFF endpoints — cuc-ke-hoach-thong-tin (mobile · Kế hoạch list)

| | |
|---|---|
| feature | `cuc-ke-hoach-thong-tin` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | proxy `MobileApiProxyController` catch-all |
| downstream | `ApiBase` → `RMMS.Service.Api` · Maintenance · `WorkOrdersController` |
| verify | URL-MAP `/cuc/ke-hoach/thong-tin` · `PlanInfoListPage.tsx` · `api/v1/maintenance/work-orders` |
| **cấm** | invent path · app gọi `:5101` · DbContext trên BFF · ERP.* · Domains/Master |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.  
Web peer BFF: `WorkOrdersBffController` forwards `api/v1/maintenance/work-orders/**` — mobile = cùng resource qua `mobile-bff` proxy.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | `RMMS.Service.Api` · Maintenance | **Không** — proxy rewrite |
| Dedicated Mobile WorkOrdersController | **không** | catch-all proxy |
| Web peer BFF | `web-bff` · `WorkOrdersBffController` | web only · mobile = `mobile-bff` cùng resource |

## Table — list `#sc-cuc-ke-hoach-thong-tin`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Work-order list | GET | `maintenance/work-orders` | proxy | `WorkOrdersController` GET | query: `search` `page` `pageSize` | list rows |
| Retry | GET | `maintenance/work-orders` | proxy | same | same query | error UI |
| Search submit | GET | `maintenance/work-orders` | proxy | same | `search` + page=1 | PH-02 |
| Pager | GET | `maintenance/work-orders` | proxy | same | `page` / `pageSize=20` | PH-05 |
| Auth gate | — | — | — | local | `hasAccessToken` · login next | **không** API |
| Nav back | — | — | — | local nav | hub `cuc-ke-hoach` | **không** API |
| Row → detail | — | — | — | nav sibling | `planInfoDetailPath` | GET by id trên **detail** slug |

## Query (list) — web SSOT owner

| Param | Value (owner) |
|-------|----------------|
| `search` | trim draft · optional |
| `page` | 1..N |
| `pageSize` | **20** (`PAGE_SIZE`) |

**Cấm trên owner P1:** `workType=` (web comment) · invent status/routeName/fromDate filters không có trên page.

Optional BE (không dùng P1 trên page): `status` · `workType` · `routeName` · `incidentId` · `fromDate` · `toDate` · `group` · `overdue`.

## Có trên domain — **không** thuộc slug list P1 (sibling / other)

| Method | Path | Ghi |
|--------|------|-----|
| GET | `maintenance/work-orders/{id}` | detail — owner `cuc-ke-hoach-thong-tin-detail` |
| GET | `maintenance/work-orders/init-data` | init — **không** trên list RO |
| POST/PUT/DELETE | `maintenance/work-orders*` | CRUD — `cong-viec*` / other |
| POST | `…/{id}/progress` · `…/complete` | tiến độ — other owners |
| GET/POST | `…/{id}/messages` | chat — other |
| Web `web-bff` work-orders | — | web BFF · mobile = `mobile-bff` proxy |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| `WorkOrdersController` | `[Route("api/v1/maintenance/work-orders")]` GET list + query search/page/pageSize |
| Mobile.Bff `maintenance/*` | proxy catch-all |
| URL-MAP `/cuc/ke-hoach/thong-tin` | `GET /maintenance/work-orders` |
| DOMAIN-MAP | Maintenance · **cấm** ERP.* |
| Step 4b | **N/A** — reuse Signed endpoints · **role data_analy cấm migration** |

## Cấm

- App biết RMMS service URL trực tiếp  
- DbContext trên Mobile.Bff  
- Invent `GET cuc-ke-hoach-thong-tin` / mobile-only DTO fork  
- Bind POST/PUT/DELETE / progress trên slug list này  
- Bind GET `{id}` trên list slug (detail sibling)

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T18:50:00.000Z |
| contentHash | sha256:152871dab7ad0cdf1aa11995fabbe7d42f32dedc0a870dfbcf89fbcf9d9dd8cd |
