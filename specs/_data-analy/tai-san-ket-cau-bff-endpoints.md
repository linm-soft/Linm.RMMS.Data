# BFF endpoints — tai-san-ket-cau (mobile · Kết cấu hạ tầng)

| | |
|---|---|
| feature | `tai-san-ket-cau` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | `AssetTypesMobileController` + proxy |
| downstream | `ApiBase` → `RMMS.Service.Api` · Integration · asset-types |
| verify | BY-URL `/tai-san/ket-cau` · `AssetKchtPage.tsx` · `api/v1/integration/asset-types` |
| **cấm** | invent path · app gọi `:5101` · DbContext trên BFF · ERP.* · Domains/Master |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | Integration `asset-types` | **Không** — proxy rewrite |
| Dedicated Mobile | `AssetTypesMobileController` | forwards `api/v1/integration/asset-types/**` |
| Invent kcht | **không** | **cấm** `asset/kcht` controller |

## Table — `#sc-tai-san-ket-cau`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Type grid `AK-04` | GET | `integration/asset-types?page=1&pageSize=200` | `AssetTypesMobileController` | Integration asset-types | `fetchAssetTypes` · filter code | Live tiles |
| Retry `AK-05` | GET | `integration/asset-types?page=1&pageSize=200` | same | same | `errorRetry` | toast + reload |
| Search `AK-03` | — | — | — | local fold | name/code client | **không** API |
| Auth gate | — | — | — | local | `hasAccessToken` · login/home | **không** API |
| Nav back | — | — | — | local nav | hub `tai-san` | **không** API |
| Tile tap `AK-06` | — | — | — | nav sibling | `tai-san-danh-sach?type=` | **không** API trên slug |

## Query (catalog) — web SSOT owner

| Param | Value (owner) |
|-------|----------------|
| `page` | **1** |
| `pageSize` | **200** (`endpoint.ts`) |

## Có trên domain — **không** thuộc slug hub P1

| Method | Path | Ghi |
|--------|------|-----|
| GET | `integration/asset-types/init-data` | init — **không** bind P1 |
| GET | `integration/asset-types/alias-map` | alias — **không** bind P1 |
| GET | `integration/asset-types/{id}` | detail loại — **không** trên hub |
| POST/PUT/DELETE | `integration/asset-types*` | CRUD master — **cấm** slug này |
| GET | `asset/road-assets` | sibling list · **không** owner table |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| `AssetTypesMobileController` | `[Route("mobile-bff/api/v{v}/integration/asset-types")]` GET forward |
| `assetKcht/endpoint.ts` | `GET /integration/asset-types?page=1&pageSize=200` |
| DOMAIN-MAP | Integration · `web-rmms-asset-kcht` · **cấm** ERP.* |
| Invent `asset/kcht` | **không** |
| Step 4b | **N/A** — reuse Signed endpoints · **role data_analy cấm migration** |

## Cấm

- App biết RMMS service URL trực tiếp  
- DbContext trên Mobile.Bff  
- Invent `GET asset/kcht` / mobile-only DTO fork  
- Bind POST/PUT/DELETE asset-types trên slug  
- Invent Kind B filter API / export endpoint  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T15:01:00.000Z |
| contentHash | sha256:tsk6a952e6b+assetKchtPage+asset-types+ak03-06 |
| versionGate | ok |
| taskId | `task_6a952e6b` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
