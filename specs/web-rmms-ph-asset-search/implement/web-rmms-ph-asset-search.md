# Implement — web-rmms-ph-asset-search

> Status: **done** · role `dev` · `/agent-dev` · task `task_abf46276`  
> skillVersion: `2026.09.05.03` · writtenAt: `2026-11-14T08:10:00.000Z`  
> contentHash: `sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2`  
> autoApprove=ON · e2eQa queued (QA only)

| | |
|--|--|
| Feature | `web-rmms-ph-asset-search` |
| changeScope | `edit_page` |
| packKind | `list` |
| formPattern | Mobile List(+Detail RO) phone ≤430 · no write P1 |
| Kind B / DES-GRID / filterBar | **N/A** |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Asset · **wire-only** |
| BFF | Mobile.Bff `:5202` · `mobile-bff/api/v1/asset/road-assets*` · **cấm** invent AssetSearch* / ERP.* / Web BFF |
| productRoute | `/cuc/tai-san/tra-cuu` |
| twin | hub `/hoat-dong/tai-san` · list `/hoat-dong/tai-san/tra-cuu` |
| mfeStdRoute | `/web-rmms-ph-asset-search` → Navigate product |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-search` |
| Auth | no token → `/dang-nhap?next=/cuc/tai-san/tra-cuu` |

## Summary

Hub `assetSearch` (+ twin) wire → Live List(+Detail RO) `road-assets`; alias mount; session gate; empty/error toast; **no** new BE entity/migration/endpoint; sibling type tiles remain placeholder Out; chart/stat Out P1.

## Tasks done

| id | Result |
|----|--------|
| T-UI-HUB-01 | AssetHub `assetSearch` InAppLink → list · **bỏ** `data-placeholder` · 1 nút only · LOOKUP `web-rmms-activity` |
| T-UI-MOUNT-01 | Alias `/web-rmms-ph-asset-search` → `/cuc/tai-san/tra-cuu` · **GAP-PH-ROUTE-ALIAS** closed |
| T-UI-LIST-01 | PH-01..05 search + ListRow Code/Type/Route + pager · GET road-assets |
| T-UI-EMPTY-01 | Empty + retry · error `dispatchAppToast` · **0** `window.alert` |
| T-UI-DETAIL-01 | PH-10 Text RO DTO · GET `{id}` · hide-null · map cite `/gis?focus=` · **0** write |
| T-UI-AUTH-01 | `hasAccessToken` → `ASSET_SEARCH_LOGIN` · public `/cuc`+hotline untouched |
| T-UI-ALERT-01 | toast only · **0** native alert/confirm/prompt |
| T-UI-UX-01 / T-UI-RESP-01 | phone ≤430 · PhPlanInfo peer pattern |
| T-UI-PROD-01 | **0** Dev/P1/demo badge on UI |
| T-PERM-01 | Session gate list/detail · **0** invent AssetSearch permission |
| T-BE-RO-01 / T-BE-GUARD-01 | Client `assetListEndpoint` only · write OUT · Step 4b **skip** |

## FE files

| Path | Change |
|------|--------|
| `src/pages/WebRmmsPhAssetSearch/AssetSearchListPage.tsx` | NEW — list RO Live |
| `src/pages/WebRmmsPhAssetSearch/AssetSearchDetailPage.tsx` | NEW — detail RO Live |
| `src/pages/WebRmmsPhAssetSearch/paths.ts` | NEW — product/twin/alias/login/gis |
| `src/pages/WebRmmsPhAssetSearch/lookupStatic.ts` | NEW — labels |
| `src/pages/WebRmmsPhAssetSearch/styles.module.css` | NEW — ≤430 |
| `src/pages/WebRmmsPhAssetSearch/index.ts` | NEW barrel |
| `src/pages/WebRmmsActivity/AssetHubPage.tsx` | wire assetSearch · remove placeholder |
| `src/pages/WebRmmsActivity/paths.ts` | assetSearch product/twin paths |
| `src/index.tsx` | routes product + twin + alias |
| `src/dev/devRoutes.ts` | PH asset-search group |
| `src/services/assetList/endpoint.ts` | **reuse** (no invent) |

## BE / Step 4b

- DOMAIN-MAP slug `web-rmms-ph-asset-search` → Asset `road-assets` (already)  
- API mới / Entity / Migration / BFF invent: **none** (SA XCO=n/a · reuse RoadAsset)  
- Verify: `dotnet build Linm.RMMS.WebService.sln` **PASS**

## Build gate

| Gate | Result |
|------|--------|
| MFE `yarn build` | **PASS** (chunk `tai-san-tra-cuu` · size warnings only) |
| BE `dotnet build` | **PASS** (pre-existing CS8604 warnings · 0 Error) |
| e2e / start:std | **skipped** — queued `/agent-qa*` only |

## Debt / defer

- none P1 · E2E → QA (`T-QA-LIST-01` · `T-QA-DETAIL-01` · `T-QA-HUB-01` · `T-QA-TYP-01` · `T-QA-TAB-01`)  
- Sibling type tiles (road/bridge/…) vẫn placeholder — Out of this feature

## Next

- `/agent-qa*` · roleOnly stop (**GAP-PKT-ROLE-01**) · e2eQa ON
