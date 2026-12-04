# BFF endpoints — cuc-ke-hoach-thong-tin-detail (mobile · Kế hoạch sheet)

| | |
|---|---|
| feature | `cuc-ke-hoach-thong-tin-detail` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | proxy `MobileApiProxyController` catch-all |
| downstream | `ApiBase` → `RMMS.Service.Api` · Maintenance · `WorkOrdersController` |
| verify | URL-MAP `/cuc/ke-hoach/thong-tin/:id` · `PlanInfoDetailPage.tsx` · `api/v1/maintenance/work-orders/{id}` |
| **cấm** | invent path · app gọi `:5101` · DbContext trên BFF · ERP.* · Domains/Master · bind POST/PUT/DELETE / progress trên slug |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.  
Web peer BFF: `WorkOrdersBffController` `GET work-orders/{id:guid}` — mobile = cùng resource qua `mobile-bff` proxy.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | `RMMS.Service.Api` · Maintenance | **Không** — proxy rewrite |
| Dedicated Mobile WorkOrdersController | **không** | catch-all proxy |
| Web peer BFF | `web-bff` · `WorkOrdersBffController.GetById` | web only · mobile = `mobile-bff` cùng resource |

## Table — sheet `#sc-cuc-ke-hoach-thong-tin-detail`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Detail load | GET | `maintenance/work-orders/{id}` | proxy | `WorkOrdersController` GET `{id}` | path `:id` = Guid | fields RO |
| Retry | GET | `maintenance/work-orders/{id}` | proxy | same | same id | empty/error UI |
| Auth gate | — | — | — | local | `hasAccessToken` · login next | **không** API |
| Nav back | — | — | — | local nav | list `planInfoListBase` | **không** API |

## Path params

| Param | Value (owner) |
|-------|----------------|
| `id` | Guid work-order id từ list row / deep link · URL decodeURIComponent · trim |

## Có trên domain — **không** thuộc slug detail P1

| Method | Path | Ghi |
|--------|------|-----|
| GET | `maintenance/work-orders` | list — owner `cuc-ke-hoach-thong-tin` |
| GET | `maintenance/work-orders/init-data` | init — **không** trên detail RO |
| POST/PUT/DELETE | `maintenance/work-orders*` | CRUD — `cong-viec*` / other |
| POST | `…/{id}/progress` · `…/complete` | tiến độ — other owners · **cấm** trên slug |
| GET/POST | `…/{id}/messages` | chat — other |
| Web `web-bff` work-orders | — | web BFF · mobile = `mobile-bff` proxy |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| `WorkOrdersController.GetById` | `[HttpGet("{id}")]` · `api/v1/maintenance/work-orders/{id}` |
| Mobile.Bff `maintenance/*` | proxy catch-all |
| Web BFF `GetById` | `work-orders/{id:guid}` → forward |
| URL-MAP `/cuc/ke-hoach/thong-tin/:id` | `GET /maintenance/work-orders/{id}` |
| DOMAIN-MAP | Maintenance · **cấm** ERP.* |
| Step 4b | **N/A** — reuse Signed endpoints · **role data_analy cấm migration** |

## Cấm

- App biết RMMS service URL trực tiếp  
- DbContext trên Mobile.Bff  
- Invent `GET cuc-ke-hoach-thong-tin-detail` / mobile-only DTO fork  
- Bind POST/PUT/DELETE / progress / complete trên slug này  
- Bind list GET trên detail slug (list sibling)

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T20:20:00.000Z |
| contentHash | sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034 |
