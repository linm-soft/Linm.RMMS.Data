# Dev — Implement — web-rmms-ph-report-sudden

> Status: **done** · 2026-11-14 · task `task_ec5f4899`  
> Role: `dev` · changeScope: `edit_page` · route_confirm: alias→hub-focus

| | |
|--|--|
| Feature | `web-rmms-ph-report-sudden` |
| Title | Báo cáo đột xuất (hub placeholder) |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (T-BE N/A / SA) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-sudden` |
| contentHash | `sha256:a67cfb1d001b27d52701d860af06b091469fcb6da3d3011a219e982334634f20` |

## Decisions (locked from TL/SA/Design)

- P1 = hub placeholder only · **cấm** mount list `/cuc/bao-cao/dot-xuat` (+ twin) · **cấm** Nav từ tile sudden
- Alias `/web-rmms-ph-report-sudden` → `Navigate` `/cuc/bao-cao?focus=reportSudden` (hub-focus)
- Tile `sudden` / LOOKUP `reportSudden` **giữ** `data-placeholder="1"` + Text RO «Chưa có màn hình.» (LOOKUP `placeholder`)
- Labels LOOKUP `web-rmms-activity` · không invent `reportSuddenSub` · không hardcode VN mới
- Sibling period/stat/chart/journal/inspect: OUT write (giữ placeholder; period đã có feature meta riêng)
- Live HTTP / invent SuddenReport* / bind worklogs-as-đột-xuất / ERP.* / Web BFF: **none**
- Kind B list config / filterBar / UISCHEMA / LinCatalogUiSchemaEditorModal: **N/A** P1

## Code changes (MFE)

| File | Change |
|------|--------|
| `src/pages/WebRmmsActivity/ReportHubPage.tsx` | focus=`reportSudden` · zone/feature trên tile sudden · giữ placeholder · twin cùng page |
| `src/pages/WebRmmsPhReportSudden/paths.ts` | `REPORT_SUDDEN_ALIAS` / `REPORT_SUDDEN_HUB_FOCUS` / `reportSuddenPaths` (FE route only) |
| `src/index.tsx` | Route alias `web-rmms-ph-report-sudden` → `/cuc/bao-cao?focus=reportSudden` |
| `src/dev/devRoutes.ts` | Dev catalog PH report-sudden (hub + focus + alias + twin) |

## Auth / UX

- Auth: `ActivityScreen` → `guestLoginTo` · `/cuc/bao-cao` → `/dang-nhap?next=/cuc/bao-cao…`
- Twin hub `/hoat-dong/bao-cao` cùng `ReportHubPage`
- `data-phone-frame="430"` · không native `alert` · không Dev badge trên hub feature
- PUBLIC keep `/cuc` + `/cuc/duong-day-nong` (không đụng)

## BE / API

- **T-BE N/A PASS** · no entity · no migration · no BFF invent · no Live bind · **Step 4b SKIP**
- Cite-only (not bound): `GET …/report/worklogs` · `GET …/report/maintenance-work-logs` ≠ đột xuất
- DOMAIN-MAP ownership Report · Live deferred · GAP-PH-REPORT-SUDDEN-API open non-blocking P1

## Verify gate

| Check | Result |
|-------|--------|
| `yarn build` (MFE) | **PASS** (webpack 5.111.1 · size warnings only) |
| `dotnet build` (BE) | **SKIP** — no BE file touch this role (T-BE N/A · Step 4b skip @ SA/TL) |
| E2E / `yarn start:std` | **cấm** @ Dev · queued `/agent-qa*` |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-01 | done | hub sudden placeholder · cấm Nav · LOOKUP reportSudden+placeholder |
| T-02 | done | twin `/hoat-dong/bao-cao` · no `/dot-xuat` mount · sibling Out write |
| T-03 | done | alias hub-focus `?focus=reportSudden` |
| T-04 | done | ActivityScreen guest next= · public keep |
| T-05 | done | no Live · no SuddenReport* · no worklogs-as-đột-xuất |
| T-06 | done | web-rmms-activity LOOKUP only |
| T-07 | done | phone 430 · no filterBar/Grid · RPT-05 · feature meta |
| T-08 | pending | QA role |
| T-09 | pending | Review role |

## Debt / open (handoff QA)

- GAP-PH-REPORT-SUDDEN-API — deferred Live · **cấm** invent · **cấm** bind worklogs-as-đột-xuất · **cấm** `/dot-xuat` P1
- GAP-PH-SOURCE-FORM — sourceFormReady=no
- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate
- List Kind B / form parity — N/A until Live list epic
