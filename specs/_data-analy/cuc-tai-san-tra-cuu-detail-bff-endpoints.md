# BFF endpoints — cuc-tai-san-tra-cuu-detail (mobile · Chi tiết tra cứu tài sản)

| | |
|---|---|
| feature | `cuc-tai-san-tra-cuu-detail` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | `RoadAssetsMobileController` + proxy |
| downstream | `ApiBase` → `RMMS.Service.Api` · Asset · `RoadAssetsController` |
| verify | URL-MAP `/cuc/tai-san/tra-cuu/:id` · `AssetSearchDetailPage.tsx` · `api/v1/asset/road-assets/{id}` |
| **cấm** | invent path · app gọi `:5101` · DbContext trên BFF · ERP.* · Domains/Master · bind POST/PUT/DELETE trên slug detail |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.  
Web peer BFF: `RoadAssetsBffController` `[Route("web-bff/api/v1/asset/road-assets")]` GET `{id}` — mobile = cùng resource qua `mobile-bff`.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | `RMMS.Service.Api` · Asset | **Không** — proxy rewrite |
| Dedicated Mobile | `RoadAssetsMobileController` | GET `{id}` → `api/v1/asset/road-assets/{id}` |
| Web peer BFF | `web-bff` · `RoadAssetsBffController` | web only · mobile = `mobile-bff` cùng resource |

## Table — sheet `#sc-cuc-tai-san-tra-cuu-detail`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Detail load | GET | `asset/road-assets/{id}` | `RoadAssetsMobileController.GetById` | `RoadAssetsController` GET `{id:guid}` | path `:id` | fields RO |
| Retry | GET | `asset/road-assets/{id}` | same | same | same id | empty/error UI |
| Pin map | — | — | — | local nav | `/gis?focus={id}` | **không** API slug này |
| Auth gate | — | — | — | local | `hasAccessToken` · login next | **không** API |
| Nav back | — | — | — | local nav | list `cuc-tai-san-tra-cuu` | **không** API |

## Path params

| Param | Value (owner) |
|-------|----------------|
| `id` | Guid asset id từ list row / deep link · URL encode/decode |

## Có trên domain — **không** thuộc slug detail P1

| Method | Path | Ghi |
|--------|------|-----|
| GET | `asset/road-assets` | list + search/pager — owner `cuc-tai-san-tra-cuu` |
| GET | `asset/road-assets/init-data` | init — **không** trên detail RO |
| GET | `asset/road-assets/summary-by-type` | summary — **không** trên detail P1 |
| POST/PUT/DELETE | `asset/road-assets*` | CRUD — collect/AI/adjust / other |
| Web `web-bff` road-assets | — | web BFF · mobile = `mobile-bff` |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| `RoadAssetsController` | `[Route("api/v1/asset/road-assets")]` GET `{id:guid}` |
| `RoadAssetsMobileController` | `[HttpGet("{id:guid}")]` forward `api/v1/asset/road-assets/{id}` |
| `RoadAssetsBffController` (web) | `[HttpGet("{id:guid}")]` same resource |
| URL-MAP / BY-URL `/cuc/tai-san/tra-cuu/:id` | `GET /asset/road-assets/{id}` · sheet · yes |
| DOMAIN-MAP | Asset · **cấm** ERP.* |
| Step 4b | **N/A** — reuse Signed endpoints · **role data_analy cấm migration** |

## Cấm

- App biết RMMS service URL trực tiếp  
- DbContext trên Mobile.Bff  
- Invent `GET cuc-tai-san-tra-cuu-detail` / mobile-only DTO fork  
- Bind POST/PUT/DELETE trên slug detail này  
- Bind list search/pager trên detail slug (list owner)

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T05:35:00.000Z |
| contentHash | sha256:road-assets-id+mobile-bff-getbyid |
| versionGate | ok |
| taskId | `task_9bc547e6` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
