# BFF endpoints — tai-san-danh-sach (mobile · Danh sách tài sản)

| | |
|---|---|
| feature | `tai-san-danh-sach` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | `RoadAssetsMobileController` + proxy |
| downstream | `ApiBase` → `RMMS.Service.Api` · Asset · `RoadAssetsController` |
| verify | URL-MAP `/tai-san/danh-sach` · `AssetListPage.tsx` · `api/v1/asset/road-assets` |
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

## Table — list + detail `#sc-tai-san-danh-sach`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Asset list `AL-04` | GET | `asset/road-assets` | `RoadAssetsMobileController` | `RoadAssetsController` GET | query: `search` `page` `pageSize` `type` `zoneOrgCode` | list rows |
| Retry list | GET | `asset/road-assets` | same | same | same query | AL-05 error |
| Search debounce `AL-03` | GET | `asset/road-assets` | same | same | `search` + page=1 | AL-03 |
| Pager | GET | `asset/road-assets` | same | same | `page` / `pageSize=50` | pager |
| Detail `AL-11` | GET | `asset/road-assets/{id}` | same | same | path id | same-slug `?id=` |
| Retry detail | GET | `asset/road-assets/{id}` | same | same | same | AL-13 |
| Auth gate | — | — | — | local | `hasAccessToken` · login/home | **không** API |
| Nav back list | — | — | — | local nav | hub `tai-san` | **không** API |
| Detail back | — | — | — | local | clear `?id=` | **không** API |
| Pin map `AL-12` | — | — | — | nav sibling | `/ban-do?focus={id}` | **không** API |
| Row → detail | — | — | — | same slug | `paths.detailWithId` | GET by id trên **cùng** slug |

## Query (list) — web SSOT owner

| Param | Value (owner) |
|-------|----------------|
| `search` | trim debounce · optional |
| `page` | 1..N |
| `pageSize` | **50** (`PAGE_SIZE` trên `AssetListPage`) |
| `type` | optional URL `?type=` passthrough · **không** chip UI P1 |
| `zoneOrgCode` | optional URL `?zone=` → `zoneOrgCode` · **không** chip UI P1 |

Optional BE (không bind UI P1 ngoài query passthrough): `route` · `kmFrom` · `kmTo` · `orgUnit` · `fromDate` · `toDate`.

## Có trên domain — **không** thuộc slug list P1 (sibling / other)

| Method | Path | Ghi |
|--------|------|-----|
| GET | `asset/road-assets/init-data` | init — **không** trên list RO P1 |
| GET | `asset/road-assets/summary-by-type` | summary — **không** trên list RO P1 |
| POST/PUT/DELETE | `asset/road-assets*` | CRUD — collect/AI/adjust / other · **cấm** slug này |
| Web `web-bff` road-assets | — | web BFF · mobile = `mobile-bff` |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| `RoadAssetsController` | `[Route("api/v1/asset/road-assets")]` GET list + `{id}` |
| `RoadAssetsMobileController` | `[Route("mobile-bff/api/v{v}/asset/road-assets")]` GET forward |
| URL-MAP `/tai-san/danh-sach` | `GET /asset/road-assets` |
| DOMAIN-MAP | Asset · `web-rmms-asset-list` row · **cấm** ERP.* |
| Step 4b | **N/A** — reuse Signed endpoints · **role data_analy cấm migration** |

## Cấm

- App biết RMMS service URL trực tiếp  
- DbContext trên Mobile.Bff  
- Invent `GET tai-san-danh-sach` / mobile-only DTO fork  
- Bind POST/PUT/DELETE trên slug này  
- Invent Kind B filter API / export endpoint  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T13:43:02.000Z |
| contentHash | sha256:370e185ba3efe190+0a15d97d65947811+919083f0a0f9ffd6+7e59993800792f44 |
| versionGate | ok |
| taskId | `task_cd6e49e5` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
