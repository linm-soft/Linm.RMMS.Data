# BFF endpoints — tai-san-dieu-chinh (mobile · Bớt hoặc sửa tài sản)

| | |
|---|---|
| feature | `tai-san-dieu-chinh` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | `RoadAssetsMobileController` + proxy |
| downstream | `ApiBase` → `RMMS.Service.Api` · Asset · `RoadAssetsController` |
| verify | URL-MAP `/tai-san/dieu-chinh` · `AssetAdjustPage.tsx` · `api/v1/asset/road-assets` |
| **cấm** | invent path · app gọi `:5101` · DbContext trên BFF · ERP.* · Domains/Master |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.  
Web peer BFF: `RoadAssetsBffController` `[Route("web-bff/api/v1/asset/road-assets")]` — mobile = cùng resource qua `mobile-bff`.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | `RMMS.Service.Api` · Asset | **Không** — proxy rewrite |
| Dedicated Mobile | `RoadAssetsMobileController` | GET list + DELETE `{id}` forward |
| Web peer BFF | `web-bff` · `RoadAssetsBffController` | web only · mobile = `mobile-bff` cùng resource |
| Dedicated AssetAdjustController | **không** | **cấm invent** |

## Table — list `#sc-tai-san-dieu-chinh`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Asset list `AA-04` | GET | `asset/road-assets` | `RoadAssetsMobileController` | `RoadAssetsController` GET | query: `search` `page` `pageSize` | list rows |
| Retry list | GET | `asset/road-assets` | same | same | same query | AA-05 error |
| Search debounce `AA-03` | GET | `asset/road-assets` | same | same | `search` + page=1 | AA-03 |
| Pager | GET | `asset/road-assets` | same | same | `page` / `pageSize=50` | pager |
| Bớt confirm `AA-08` | DELETE | `asset/road-assets/{id}` | same · `[HttpDelete]` | `SoftDeleteAsync` · `IsActive=false` | pending.id | soft |
| Sửa `AA-07` | — | — | — | local nav | `paths.peerDetail(id)` → `tai-san-danh-sach?id=` | **không** API |
| Auth gate | — | — | — | local | `hasAccessToken` · login/home | **không** API |
| Nav back | — | — | — | local nav | hub `tai-san` | **không** API |
| Toast ok / err | — | — | — | local UI | LOOKUP toast.* | **không** API |

## Query (list) — web SSOT owner

| Param | Value (owner) |
|-------|----------------|
| `search` | trim debounce · optional |
| `page` | 1..N |
| `pageSize` | **50** (`PAGE_SIZE` trên `AssetAdjustPage`) |

Optional BE (không bind UI P1): `type` · `zoneOrgCode` · `route` · `kmFrom` · `kmTo` · `orgUnit` · `fromDate` · `toDate`.

## DTO bind (live)

### List item — `RoadAssetDto` (GET list)

| Field | Wire | UI |
|-------|------|-----|
| `id` | yes Guid | row key · DELETE · Sửa nav |
| `code` | yes | row + confirm `{code}` |
| `type` | yes | row type |
| `routeName` / `route` | yes | row route |
| `name` · `kmFrom` · `status` · lat/lng | optional | **OUT** P1 row adjust (peer detail) |
| `isActive` | yes | GET active-only |

### DELETE

| Field | UI |
|-------|-----|
| path `{id}` | soft · toast LOOKUP `toast.deleteOk` · refresh list |

### PUT — **OUT** slug P1

| Wire | UI P1 |
|------|-------|
| `UpdateRoadAssetRequest` | **không** form trên `#sc-tai-san-dieu-chinh` · Sửa = peer list detail RO |

## Có trên domain — **không** thuộc slug P1 UI

| Method | Path | Ghi |
|--------|------|-----|
| GET | `asset/road-assets/{id}` | peer `tai-san-danh-sach` detail — Sửa nav |
| POST | `asset/road-assets` | create — owner `tai-san-thu-thap` |
| PUT | `asset/road-assets/{id}` | update — **OUT** adjust UI P1 |
| GET | `asset/road-assets/init-data` | init — **OUT** |
| GET | `asset/road-assets/summary-by-type` | summary — **OUT** |
| Web `web-bff` road-assets | — | web BFF · mobile = `mobile-bff` |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| `RoadAssetsController` | `[Route("api/v1/asset/road-assets")]` GET list + DELETE soft |
| `RoadAssetsMobileController` | `[Route("mobile-bff/api/v{v}/asset/road-assets")]` GET + `[HttpDelete("{id}")]` |
| URL-MAP `/tai-san/dieu-chinh` | `GET /asset/road-assets` · `DELETE /asset/road-assets/{id}` |
| DOMAIN-MAP | Asset · **cấm** ERP.* |
| Step 4b | **N/A** — reuse Signed endpoints · **role data_analy cấm migration** |

## Cấm

- App biết RMMS service URL trực tiếp  
- DbContext trên Mobile.Bff  
- Invent `GET|DELETE tai-san-dieu-chinh` / mobile-only DTO fork / `api/v1/asset-adjust`  
- Bind PUT trên slug này  
- Invent Kind B filter API / export endpoint  
- Hard delete DB  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T15:36:23.000Z` |
| contentHash | sha256:tsdc-bff-20261119a |
| versionGate | ok |
| taskId | `task_d77828c2` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 versionGate=ok -->
