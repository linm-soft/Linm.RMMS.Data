# BFF endpoints — tai-san-thu-thap (mobile · Thêm tài sản thủ công)

| | |
|---|---|
| feature | `tai-san-thu-thap` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | `RoadAssetsMobileController` + Integration catalog + optional Patrol |
| downstream | `ApiBase` → `RMMS.Service.Api` · Asset · Integration |
| verify | URL-MAP `/tai-san/thu-thap` · `AssetCollectPage.tsx` · `api/v1/asset/road-assets` |
| **cấm** | invent path · app gọi `:5101` · DbContext trên BFF · ERP.* · Domains/Master |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.  
Web peer BFF: `web-bff` road-assets — mobile = cùng resource qua `mobile-bff`.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | `RMMS.Service.Api` · Asset + Integration | **Không** — proxy rewrite |
| Dedicated Mobile | `RoadAssetsMobileController` | GET init · POST create |
| Integration | catalog asset-types · road-routes/search | Live |
| Patrol (opt) | sessions prefill | optional |
| Dedicated CollectController | **không** | **cấm invent** |

## Table — sheet `#sc-tai-san-thu-thap`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Init status `AC-06` | GET | `asset/road-assets/init-data` | `RoadAssetsMobileController` | `RoadAssetsController` init | statuses | Live · fallback STATUS_FALLBACK |
| Types `AC-03` | GET | `integration/asset-types` | Integration catalog | Integration API | select Type | Live |
| Routes `AC-04` | GET | `integration/road-routes/search` | Integration catalog | Integration API | SearchInput q | Live · **no seed** |
| Prefill ca | GET | `patrol/sessions` | Patrol mobile | Patrol API | optional Route/Km | Live · optional |
| Create `AC-09` | POST | `asset/road-assets` | `RoadAssetsMobileController` `[HttpPost]` | `Create` | body CreateRoadAssetRequest | Live |
| List GET | GET | `asset/road-assets` | same | list | URL-MAP cite | **OUT** UI form |
| Auth gate | — | — | — | local | `hasAccessToken` | **không** API |
| Nav back / cancel | — | — | — | local nav | hub `tai-san` | **không** API |
| GPS / photos local | — | — | — | device | Lat/Lng · local files | media POST **MISSING** |
| Toast ok / err | — | — | — | local UI | LOOKUP toast.* | **không** API |

## Body create — `CreateRoadAssetRequest`

| Field | Required | UI zone | Notes |
|-------|----------|---------|-------|
| `Name` | * | AC-02 | trim |
| `Type` | * | AC-03 | catalog code |
| `Route` | * | AC-04 | resolved code · missing→`--` display |
| `KmFrom` | * | AC-05 | |
| `KmTo` | | AC-05 | optional null |
| `Status` | * | AC-06 | default `tot` |
| `Lat` / `Lng` | * UI | AC-07 | geolocation |
| `Source` | * | const | `manual` |

Server `Code` = `TS-yyyyMMdd-nnn`.

## DTO bind (live)

### Create response — `RoadAssetDto`

| Field | Wire | UI |
|-------|------|-----|
| `code` | yes | toast `Đã tạo {code}` |
| `id` | yes | optional · nav hub (không detail P1) |

### Media

| Wire | UI P1 |
|------|-------|
| asset media POST | **MISSING** · GAP-MOB-ASSET-COLLECT-MEDIA-01 · local only |

## Có trên domain — **không** thuộc slug P1 UI

| Method | Path | Ghi |
|--------|------|-----|
| GET | `asset/road-assets` | list — owner adjust/list · **OUT** collect form |
| GET | `asset/road-assets/{id}` | peer detail |
| PUT / DELETE | `asset/road-assets/{id}` | adjust / soft-delete — **OUT** |
| GET | `asset/road-assets/summary-by-type` | hub wallet — **OUT** |
| Web `web-bff` | — | web only · mobile = `mobile-bff` |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| `RoadAssetsController` | `[Route("api/v1/asset/road-assets")]` POST create + GET init-data |
| `RoadAssetsMobileController` | `[Route("mobile-bff/api/v{v}/asset/road-assets")]` GET init + `[HttpPost]` |
| URL-MAP `/tai-san/thu-thap` | POST + asset-types + road-routes/search (+ GET list cite) |
| DOMAIN-MAP | Asset · Integration · **cấm** ERP.* |
| Step 4b | **N/A** — reuse Signed endpoints · **role data_analy cấm migration** |

## Cấm

- App biết RMMS service URL trực tiếp  
- DbContext trên Mobile.Bff  
- Invent `POST api/v1/asset-collect` / CollectController / mobile-only DTO fork  
- Invent media upload path trên P1  
- Invent Excel/export endpoint  
- Bind Finance `api/v1/assets`  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T20:00:00.000Z` |
| contentHash | sha256:tstt-bff-20261119a |
| versionGate | ok |
| taskId | `task_0f3a9d7f` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=ok -->
