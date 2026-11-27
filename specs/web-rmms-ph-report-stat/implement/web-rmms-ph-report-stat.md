# Implement — web-rmms-ph-report-stat

> Status: **done** · role `dev` · `/agent-dev` · task `task_6179825b`  
> skillVersion: `2026.09.05.03` · writtenAt: `2026-11-14T15:45:00.000Z`  
> contentHash: `sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72`  
> autoApprove=ON · e2eQa queued (QA only)

| | |
|--|--|
| Feature | `web-rmms-ph-report-stat` |
| changeScope | `edit_page` |
| packKind | `list` |
| formPattern | Mobile List(+KPI RO + assets RO) phone ≤430 · no write P1 |
| Kind B / DES-GRID / filterBar | **N/A** |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Report · **wire-only** |
| BFF | Mobile.Bff `:5202` · catch-all `report/**` · **cấm** invent ReportStat* / ERP.* / Web BFF client |
| productRoute | `/cuc/bao-cao/thong-ke` |
| twin | hub `/hoat-dong/bao-cao` · list `/hoat-dong/bao-cao/thong-ke` |
| mfeStdRoute | `/web-rmms-ph-report-stat` → Navigate product |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-stat` |
| Auth | no token → `/dang-nhap?next=/cuc/bao-cao/thong-ke` |

## Summary

Hub tile `stat`/`reportStat` (+ twin) bỏ placeholder «Chưa có màn hình.» → Live List+KPI+assets `GET report/maintenance-summary` + `GET report/assets`; alias mount; auth gate; empty/error toast; **no** new BE entity/migration/endpoint; sibling period/sudden/chart/journal/inspect Leave placeholder; export Out P1.

## Tasks done

| id | Result |
|----|--------|
| T-01 | ReportHubPage wire `stat` `to` → product/twin list · **bỏ** pending/placeholder · feature attr · twin cùng component · G-01..G-03 |
| T-02 | ReportStatListPage KPI 6 RO + Items Live · toast · **0** alert/mock · G-04..G-07 · R-00 · R-01 · R-04 |
| T-03 | search/q · from/to · workType(repair/inspect/emergency) · pager · Kind B N/A · G-08 · G-09 N/A · G-10 |
| T-04 | assets section RO Live GET report/assets · G-11 |
| T-05 | `hasAccessToken` → `REPORT_STAT_LOGIN` · public `/cuc`+hotline untouched · G-12 |
| T-06 | Alias `/web-rmms-ph-report-stat` → `/cuc/bao-cao/thong-ke` · GAP-PH-ROUTE-ALIAS closed |
| T-07 | LOOKUP `reportStat` + page catalog · cấm reportStatSub · useFormOptions web-rmms-activity |
| T-08 | Mobile.Bff `MobileApiProxyController` catch-all `report/**` verified · reuse ReportQueryController · Step4b **skip** |
| T-09 | implement notes + G-*/R-* ready QA · **cấm** e2e/start:std ở Dev |

## FE files

| Path | Change |
|------|--------|
| `src/pages/WebRmmsPhReportStat/ReportStatListPage.tsx` | NEW — list+KPI+assets Live RO |
| `src/pages/WebRmmsPhReportStat/paths.ts` | NEW — product/twin/alias/login |
| `src/pages/WebRmmsPhReportStat/lookupStatic.ts` | NEW — labels |
| `src/pages/WebRmmsPhReportStat/styles.module.css` | NEW — ≤430 |
| `src/services/report/types.ts` | NEW — DTO types (reuse shape) |
| `src/services/report/endpoint.ts` | NEW — GET maintenance-summary + assets |
| `src/pages/WebRmmsActivity/ReportHubPage.tsx` | wire stat · drop placeholder · focus reportStat |
| `src/index.tsx` | routes product + twin + alias |
| `src/dev/devRoutes.ts` | PH report-stat group |

## BE / Step 4b

- DOMAIN-MAP slug `web-rmms-ph-report-stat` → Report (already · SA closed)  
- API mới / Entity / Migration / BFF invent: **none** (XCO=xco_na · reuse ReportQueryController)  
- Mobile.Bff catch-all → `api/v1/report/maintenance-summary` · `api/v1/report/assets`  
- Web Report.Bff already has same routes (cite only · MFE **không** gọi web-bff)  
- Verify: `dotnet build RMMS.Service.Api.csproj` **PASS**

## Build gate

| Gate | Result |
|------|--------|
| MFE `yarn build` | **PASS** (chunk `report-stat` · size warnings only) |
| BE `dotnet build` | **PASS** |
| e2e / start:std | **skipped** — queued `/agent-qa*` only |

## Debt / defer

- none P1 · E2E → QA  
- Sibling hub tiles Leave placeholder — Out (R-03)  
- export P1 Out (R-02)

## Next

`/agent-qa*` · STATUS step 5 pending · roleOnly stop (**GAP-PKT-ROLE-01**)
