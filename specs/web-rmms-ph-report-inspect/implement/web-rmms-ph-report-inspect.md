# Implement — web-rmms-ph-report-inspect

> Status: **done** · role `dev` · `/agent-dev` · task `task_2b551711`  
> skillVersion: `2026.09.05.03` · writtenAt: `2026-11-14T16:40:00.000Z`  
> contentHash: `sha256:7445069d6fb3f72fafad6cf91edf7b59f5dd450456195eb1c967c2066773a52b`  
> autoApprove=ON · e2eQa queued (QA only)

| | |
|--|--|
| Feature | `web-rmms-ph-report-inspect` |
| changeScope | `edit_page` |
| packKind | `list` |
| formPattern | Mobile List(+Detail RO + export) phone ≤430 · no write P1 |
| Kind B / DES-GRID / filterBar | **N/A** |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Report · **wire-only** |
| BFF | Mobile.Bff `:5202` · catch-all `report/**` · **cấm** invent PhReportInspect* / ERP.* / Web BFF client |
| productRoute | `/cuc/bao-cao/nhat-ky-tuan-kiem` |
| twin | hub `/hoat-dong/bao-cao` · list `/hoat-dong/bao-cao/nhat-ky-tuan-kiem` |
| mfeStdRoute | `/web-rmms-ph-report-inspect` → Navigate product |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-inspect` |
| Auth | no token → `/dang-nhap?next=/cuc/bao-cao/nhat-ky-tuan-kiem` |

## Summary

Hub tile `inspect`/`reportInspect`+`reportInspectSub` (+ twin) bỏ placeholder «Chưa có màn hình.» → Live List `GET report/patrol-log-inspect` (+ export CSV + detail RO); alias mount; auth gate; empty/error toast; **no** new BE entity/migration/endpoint; sibling period/sudden/stat/chart/journal Leave placeholder.

## Tasks done

| id | Result |
|----|--------|
| T-FE-01 | ReportHubPage wire `inspect` `to` + `subKey=reportInspectSub` · drop placeholder · feature · twin cùng component |
| T-FE-02 | Alias `/web-rmms-ph-report-inspect` → product · phone ≤430 · PH-01 filters + PH-02 list + PH-03 pager |
| T-FE-03 | Live GET patrol-log-inspect · map `ReportPatrolLogInspectRowDto` · empty/error · **0** mock |
| T-FE-04 | `hasAccessToken` → `REPORT_INSPECT_LOGIN` · public `/cuc`+hotline untouched |
| T-FE-05 | Detail RO `/:id` (state + list lookup) · no write |
| T-FE-06 | Export CSV `GET …/patrol-log-inspect/export` |
| T-BE-01 | Mobile.Bff `MobileApiProxyController` catch-all verified · `dotnet build` PASS |
| T-BE-02 | Reuse `ReportQueryController` patrol-log-inspect + export · Step4b **skip** · DOMAIN-MAP row exists |
| T-QA-01 | queued `/agent-qa*` only · **cấm** e2e/start:std ở Dev |

## FE files

| Path | Change |
|------|--------|
| `src/pages/WebRmmsPhReportInspect/ReportInspectListPage.tsx` | NEW — Live list+filters+pager+export |
| `src/pages/WebRmmsPhReportInspect/ReportInspectDetailPage.tsx` | NEW — Detail RO |
| `src/pages/WebRmmsPhReportInspect/paths.ts` | NEW — product/twin/alias/login |
| `src/pages/WebRmmsPhReportInspect/lookupStatic.ts` | NEW — labels |
| `src/pages/WebRmmsPhReportInspect/styles.module.css` | NEW — ≤430 |
| `src/services/report/types.ts` | + `ReportPatrolLogInspectRowDto` |
| `src/services/report/endpoint.ts` | + fetch/export patrol-log-inspect |
| `src/pages/WebRmmsActivity/ReportHubPage.tsx` | wire inspect · subKey · focus |
| `src/index.tsx` | routes product + twin + alias + detail |
| `src/dev/devRoutes.ts` | PH report-inspect group |

## BE / Step 4b

- DOMAIN-MAP slug `web-rmms-ph-report-inspect` → Report (already · SA closed)  
- API mới / Entity / Migration / BFF invent: **none** (XCO=xco_na · reuse ReportQueryController)  
- Mobile.Bff catch-all → `api/v1/report/patrol-log-inspect` · `/export`  
- Web Report.Bff already has same routes (cite only · MFE **không** gọi web-bff)  
- Verify: `dotnet build RMMS.Service.Api` **PASS** · `dotnet build RMMS.Mobile.Bff` **PASS**

## Build gate

| Gate | Result |
|------|--------|
| MFE `yarn build` | **PASS** (chunk `report-inspect` · size warnings only) |
| BE `dotnet build` Api | **PASS** |
| Mobile.Bff `dotnet build` | **PASS** |
| e2e / start:std | **skipped** — queued `/agent-qa*` only |

## Debt / defer

- none P1 · E2E → QA  
- Sibling hub tiles Leave placeholder — Out  
- routeId filter = free-text (no master lookup invent)

## Next

`/agent-qa*` · STATUS step 5 pending · roleOnly stop (**GAP-PKT-ROLE-01**)


## Notes 2026-12-03 — /edit-web-mobile

- `/cuc/bao-cao/nhat-ky-tuan-kiem` (public `/m/bao-cao/nhat-ky-tuan-kiem`) render `InspectJournalPage` — cùng màn `/tuan-kiem/nhat-ky`. `/:id` → `Navigate` list. Xóa `ReportInspectListPage` · `ReportInspectDetailPage` · `lookupStatic.ts` · `styles.module.css`; giữ `paths.ts` (ReportHubPage dùng).
- Verify: `yarn typecheck` · `npx tsx --test src/router/appBack.test.ts src/pages/WebRmmsShell/tabBarRules.test.ts`.
- 2026-12-03 — Header như Nhật ký tuần đường: tiêu đề 2 dòng (`inspect.journal.subtitle`) + 3 ô `JournalStatTiles` (`pages/shared/`, dùng chung với `RoadJournalPage`): Đợt · N ngày · Điểm tuần (tổng `checkInCount`) · Phát hiện (tổng `countFindings`, `—` khi chưa đếm đủ).
