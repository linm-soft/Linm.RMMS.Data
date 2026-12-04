# BFF endpoints — cuc-tai-san-tra-cuu (mobile · Tra cứu tài sản list)

| | |
|---|---|
| feature | `cuc-tai-san-tra-cuu` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | `RoadAssetsMobileController` + proxy |
| downstream | `ApiBase` → `RMMS.Service.Api` · Asset · `RoadAssetsController` |
| verify | URL-MAP `/cuc/tai-san/tra-cuu` · `AssetSearchListPage.tsx` · `api/v1/asset/road-assets` |
| **cấm** | invent path · app gọi `:5101` · DbContext trên BFF · ERP.* · Domains/Master |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.  
Web peer BFF: `RoadAssetsBffController` `[Route("web-bff/api/v1/asset/road-assets")]` — mobile = cùng resource qua `mobile-bff`.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | `RMMS.Service.Api` · Asset | **Không** — proxy rewrite |
| Dedicated Mobile | `RoadAssetsMobileController` | forwards `api/v1/asset/road-assets/**` |
| Web peer BFF | `web-bff` · `RoadAssetsBffController` | web only · mobile = `mobile-bff` cùng resource |

## Table — list `#sc-cuc-tai-san-tra-cuu`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Asset list | GET | `asset/road-assets` | `RoadAssetsMobileController` | `RoadAssetsController` GET | query: `search` `page` `pageSize` | list rows |
| Retry | GET | `asset/road-assets` | same | same | same query | error UI |
| Search submit | GET | `asset/road-assets` | same | same | `search` + page=1 | PH-02 |
| Pager | GET | `asset/road-assets` | same | same | `page` / `pageSize=20` | PH-05 |
| Auth gate | — | — | — | local | `hasAccessToken` · login next | **không** API |
| Nav back | — | — | — | local nav | hub `cuc-tai-san` | **không** API |
| Row → detail | — | — | — | nav sibling | `assetSearchDetailPath` | GET by id trên **detail** slug |

## Query (list) — web SSOT owner

| Param | Value (owner) |
|-------|----------------|
| `search` | trim draft · optional |
| `page` | 1..N |
| `pageSize` | **20** (`PAGE_SIZE` trên `AssetSearchListPage`) |

**Cấm trên owner P1 UI:** invent `type=` / `zoneOrgCode=` / date/km/orgUnit chips không có trên page (BE hỗ trợ optional — **không** bind UI P1).

Optional BE (không dùng P1 trên page): `type` · `route` · `kmFrom` · `kmTo` · `orgUnit` · `fromDate` · `toDate` · `zoneOrgCode`.

## Có trên domain — **không** thuộc slug list P1 (sibling / other)

| Method | Path | Ghi |
|--------|------|-----|
| GET | `asset/road-assets/{id}` | detail — owner `cuc-tai-san-tra-cuu-detail` |
| GET | `asset/road-assets/init-data` | init — **không** trên list RO |
| GET | `asset/road-assets/summary-by-type` | summary — **không** trên list RO P1 |
| POST/PUT/DELETE | `asset/road-assets*` | CRUD — collect/AI/adjust / other |
| Web `web-bff` road-assets | — | web BFF · mobile = `mobile-bff` |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| `RoadAssetsController` | `[Route("api/v1/asset/road-assets")]` GET list + query search/page/pageSize |
| `RoadAssetsMobileController` | `[Route("mobile-bff/api/v{v}/asset/road-assets")]` GET forward |
| URL-MAP `/cuc/tai-san/tra-cuu` | `GET /asset/road-assets` |
| DOMAIN-MAP | Asset · **cấm** ERP.* |
| Step 4b | **N/A** — reuse Signed endpoints · **role data_analy cấm migration** |

## Cấm

- App biết RMMS service URL trực tiếp  
- DbContext trên Mobile.Bff  
- Invent `GET cuc-tai-san-tra-cuu` / mobile-only DTO fork  
- Bind POST/PUT/DELETE trên slug list này  
- Bind GET `{id}` / summary-by-type trên list slug (detail / other)

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T21:24:50.000Z |
| contentHash | sha256:0548409edf2767c9+529c037188fd1696+c2abec08b995d1aa+6f0abd42f30610d0 |
| versionGate | ok |
| taskId | `task_6da9e80b` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
