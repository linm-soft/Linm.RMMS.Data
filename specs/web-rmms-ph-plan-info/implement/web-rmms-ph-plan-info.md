# Implement — web-rmms-ph-plan-info

> Status: **done** · role `dev` · `/agent-dev` · task `task_d7722474`  
> skillVersion: `2026.09.05.03` · writtenAt: `2026-11-14T00:55:00.000Z`  
> contentHash: `sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55`  
> autoApprove=ON · e2eQa queued (QA only)

| | |
|--|--|
| Feature | `web-rmms-ph-plan-info` |
| changeScope | `edit_page` |
| packKind | `list` |
| formPattern | Mobile List(+Detail RO) phone ≤430 · no write P1 |
| Kind B / DES-GRID / filterBar | **N/A** (phone AC-L1…L6) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Maintenance · **wire-only** |
| BFF | Mobile.Bff `:5202` · `mobile-bff/api/v1/maintenance/work-orders*` · **cấm** invent PlanInfo* / ERP.* / Web BFF |
| productRoute | `/cuc/ke-hoach/thong-tin` |
| twin | hub `/hoat-dong/ke-hoach` · list `/hoat-dong/ke-hoach/thong-tin` |
| mfeStdRoute | `/web-rmms-ph-plan-info` → Navigate product |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-info` |
| Auth | no token → `/dang-nhap?next=/cuc/ke-hoach/thong-tin` |

## Summary

Hub `planInfo` (+ twin) wire → Live List(+Detail RO) work-orders; alias mount; session gate; empty/error toast; **no** new BE entity/migration/endpoint; siblings zone/routine/periodic/emergency remain placeholder Out.

## Tasks done

| id | Result |
|----|--------|
| T-UI-HUB-01 | PlanHub `planInfo` InAppLink → list · **bỏ** placeholder hàng đó · 1 nút only · LOOKUP `web-rmms-activity` |
| T-UI-MOUNT-01 | Alias `/web-rmms-ph-plan-info` → `/cuc/ke-hoach/thong-tin` · **GAP-PH-ROUTE-ALIAS** closed |
| T-UI-LIST-01 | PH-01..05 search + ListRow Code/Title/Route/WorkType/Status/Due/Progress + pager · GET work-orders · **0** `workType=` |
| T-UI-EMPTY-01 | Empty + retry · error `dispatchAppToast` · **0** `window.alert` |
| T-UI-DETAIL-01 | PH-10 Text RO DTO · GET `{id}` · ProgressPercent RO · back list · **0** write |
| T-UI-AUTH-01 | `hasAccessToken` → `PLAN_INFO_LOGIN` · public `/cuc`+hotline untouched |
| T-UI-ALERT-01 | toast only · **0** native alert/confirm/prompt |
| T-UI-UX-01 / T-UI-RESP-01 | phone ≤430 · NetList peer pattern |
| T-UI-PROD-01 | **0** Dev/P1/demo badge on UI |
| T-PERM-01 | Session gate list/detail · **0** invent PlanInfo permission |
| T-BE-RO-01 | Client `maintenanceWorkOrdersEndpoint` only · write OUT · Step 4b **skip** |

## FE files

| Path | Change |
|------|--------|
| `src/pages/WebRmmsPhPlanInfo/PlanInfoListPage.tsx` | NEW — list RO Live |
| `src/pages/WebRmmsPhPlanInfo/PlanInfoDetailPage.tsx` | NEW — detail RO Live |
| `src/pages/WebRmmsPhPlanInfo/paths.ts` | NEW — product/twin/alias/login |
| `src/pages/WebRmmsPhPlanInfo/lookupStatic.ts` | NEW — labels |
| `src/pages/WebRmmsPhPlanInfo/styles.module.css` | NEW — ≤430 |
| `src/pages/WebRmmsPhPlanInfo/index.ts` | NEW barrel |
| `src/pages/WebRmmsActivity/PlanHubPage.tsx` | wire planInfo · remove placeholder |
| `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` | activity layout nested `/cuc/{tail}/` |
| `src/index.tsx` | routes product + twin + alias |
| `src/dev/devRoutes.ts` | PH plan-info group |
| `webpack.config.js` | MOUNT_GUIDE +web-rmms-ph-plan-info |

## BE / Step 4b

- DOMAIN-MAP slug `web-rmms-ph-plan-info` → Maintenance (already)  
- API mới / Entity / Migration / BFF invent: **none** (SA XCO=get_only · reuse WorkOrder)  
- Verify: `dotnet build Linm.RMMS.WebService.sln` **PASS**

## Build gate

| Gate | Result |
|------|--------|
| MFE `yarn build` | **PASS** (chunk `ke-hoach-thong-tin` · size warnings only) |
| BE `dotnet build` | **PASS** 0 Warning / 0 Error |
| e2e / start:std | **skipped** — queued `/agent-qa*` only |

## Debt / defer

- none P1 · E2E → QA (`T-QA-LIST-01` · `T-QA-TYP-01` · `T-QA-TAB-01`)

## Next

- `/agent-qa*` · roleOnly stop (**GAP-PKT-ROLE-01**) · e2eQa ON

## QA verdict

| Field | Value |
|-------|-------|
| taskId | `task_963da713` |
| method | e2e runtime · start:std + docker + yarn e2e-qa |
| verdict | **FAIL** |
| gaps | GAP-QA-E2E-VIS-01 · FEAT-01 · DESIGN-01 · ENDUSER-01 · STD-ROUTE · QA20-RO |
| evidence | `qa/scenarios.md` · `qa/screens/{S0,S1,QA-20}.png` |
| board | `qa_fail_rollback` · queue **failed** / pending_confirm |
| note | CLI ok ≠ visual · S0/S1 = Tuần đường ≠ PH-LIST · QA-20 `/new` 404 (RO) |
