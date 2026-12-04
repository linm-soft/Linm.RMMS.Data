# Dev — Implement — web-rmms-ph-report-chart

> Status: **done** · 2026-11-14 · task `task_1a8cd3fa`  
> Role: `dev` · changeScope: `edit_page` · route_confirm: alias→hub-focus

| | |
|--|--|
| Feature | `web-rmms-ph-report-chart` |
| Title | Biểu đồ, phân tích (hub placeholder) |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (T-BE N/A / SA) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-chart` |
| contentHash | `sha256:221dd898c6c26f6f8c0eff8551dfad7dd52a2a6cb2be594b059f0e11810de8a6` |

## Decisions (locked from TL/SA/Design)

- P1 = hub placeholder only · **cấm** mount list `/cuc/bao-cao/bieu-do` (+ twin) · **cấm** Nav từ tile chart
- Alias `/web-rmms-ph-report-chart` → `Navigate` `/cuc/bao-cao?focus=reportChart` (hub-focus)
- Tile `chart` / LOOKUP `reportChart` **giữ** `data-placeholder="1"` + Text RO «Chưa có màn hình.» (LOOKUP `placeholder`)
- Labels LOOKUP `web-rmms-activity` · không invent `reportChartSub` · không hardcode VN mới
- Sibling period/sudden/stat/journal/inspect: OUT write scope (không đụng Nav/meta ngoài feature)
- Live HTTP / invent ChartReport* / bind maintenance-summary-as-biểu-đồ / ERP.* / Web BFF: **none**
- Kind B list config / filterBar / UISCHEMA / LinCatalogUiSchemaEditorModal: **N/A** P1

## Code changes (MFE)

| File | Change |
|------|--------|
| `src/pages/WebRmmsActivity/ReportHubPage.tsx` | focus=`reportChart` · zone/feature trên tile chart · giữ placeholder · twin cùng page |
| `src/pages/WebRmmsPhReportChart/paths.ts` | `REPORT_CHART_ALIAS` / `REPORT_CHART_HUB_FOCUS` / `reportChartPaths` (FE route only) |
| `src/index.tsx` | Route alias `web-rmms-ph-report-chart` → `/cuc/bao-cao?focus=reportChart` |
| `src/dev/devRoutes.ts` | Dev catalog PH report-chart (hub + focus + alias + twin) |

## Auth / UX

- Auth: `ActivityScreen` → `guestLoginTo` · `/cuc/bao-cao` → `/dang-nhap?next=/cuc/bao-cao…`
- Twin hub `/hoat-dong/bao-cao` cùng `ReportHubPage`
- `data-phone-frame="430"` · không native `alert` · không Dev badge trên hub feature
- PUBLIC keep `/cuc` + `/cuc/duong-day-nong` (không đụng)

## BE / API

- **T-BE N/A PASS** · no entity · no migration · no BFF invent · no Live bind · **Step 4b SKIP**
- Cite-only (not bound): `GET …/report/maintenance-summary` · `GET …/report/assets` ≠ biểu đồ · peer=report-stat
- DOMAIN-MAP row `web-rmms-ph-report-chart` → Report · Live deferred · GAP-PH-REPORT-CHART-API open non-blocking P1

## Verify gate

| Check | Result |
|-------|--------|
| `yarn build` (MFE) | **PASS** (webpack 5.111.1 · size warnings only) |
| `dotnet build` (BE) | **PASS** verify · no BE file touch this role (T-BE N/A · Step 4b skip @ SA/TL) |
| E2E / `yarn start:std` | **cấm** @ Dev · queued `/agent-qa*` |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-01 | done | hub chart placeholder · cấm Nav · LOOKUP reportChart+placeholder · data-feature |
| T-02 | done | ActivityScreen guest next= · public keep |
| T-03 | done | alias hub-focus `?focus=reportChart` · **cấm** `/bieu-do` |
| T-04 | done | web-rmms-activity LOOKUP only · no reportChartSub |
| T-05 | done | no Live/invent/mount list · Step4b skip · ERP.* Out |
| T-06 | done | QA prep via implement + compact |
| T-BE-* | N/A | skip P1 |
| T-QA-* | pending | QA role |

## Debt / open (handoff QA)

- GAP-PH-REPORT-CHART-API — deferred Live · **cấm** invent · **cấm** bind summary-as-biểu-đồ · **cấm** `/bieu-do` P1
- GAP-PH-SOURCE-FORM — sourceFormReady=no
- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate
- GAP-PH-DOMAIN-MAP — CLOSED SA
- List Kind B / form parity — N/A until Live list epic
