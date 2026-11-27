# Dev — Implement — web-rmms-ph-safety-report

> Status: **done** · 2026-11-14 · task `task_a9924868`  
> Role: `dev` · changeScope: `edit_page` · route_confirm: alias→hub-focus

| | |
|--|--|
| Feature | `web-rmms-ph-safety-report` |
| Title | Báo cáo An toàn giao thông (hub placeholder) |
| MFE | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| BE | `D:/AI-QLBD/Linm.RMMS.WebService` · **Step 4b SKIP** (T-BE-01 / SA) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-safety-report` |
| contentHash | `sha256:985ab72d3925a35b52925a9db20377f45c41465ffc0bc3379512f03ac6a77829` |

## Decisions (locked from TL/SA/Design)

- P1 = hub placeholder only · **cấm** mount list `/cuc/atgt/bao-cao` · **cấm** Nav từ row report
- Alias `/web-rmms-ph-safety-report` → `Navigate` `/cuc/atgt?focus=safetyReport` (hub-focus)
- Row `report` / LOOKUP `safetyReport`+`safetyReportSub` **giữ** `data-placeholder="1"` + Text RO «Chưa có màn hình.»
- Sibling `result` **OUT** P1 (không render row)
- Labels LOOKUP `web-rmms-activity` · không hardcode VN mới
- Live HTTP / invent SafetyReport* / bind `report/traffic-accidents` as ATGT / ERP.* / Web BFF: **none**
- Kind B list config / filterBar / UISCHEMA / LinCatalogUiSchemaEditorModal: **N/A** P1

## Code changes (MFE)

| File | Change |
|------|--------|
| `src/pages/WebRmmsActivity/SafetyHubPage.tsx` | focus=`safetyReport` · chỉ 1 row report · `data-zone`/`data-feature=web-rmms-ph-safety-report` · sibling result OUT · giữ placeholder |
| `src/index.tsx` | Route alias `web-rmms-ph-safety-report` → `/cuc/atgt?focus=safetyReport` |
| `src/dev/devRoutes.ts` | Dev catalog PH safety-report (hub + focus + alias + twin) |

## Auth / UX

- Auth: `ActivityScreen` → `guestLoginTo` · `/cuc/atgt` → `/dang-nhap?next=/cuc/atgt…`
- Twin hub `/hoat-dong/atgt` cùng `SafetyHubPage`
- `data-phone-frame="430"` · không native `alert` · không Dev badge trên hub feature
- PUBLIC keep `/cuc` + hotline (không đụng)

## BE / API

- **T-BE-01 SKIP** · no entity · no migration · no BFF invent · no Live bind · **Step 4b SKIP**
- Cite-only (not bound): `GET …/report/traffic-accidents` ≠ ATGT tờ
- DOMAIN-MAP ownership Report · Live deferred · GAP-PH-SAFETY-REPORT-API open non-blocking P1

## Verify gate

| Check | Result |
|-------|--------|
| `yarn build` (MFE) | **PASS** (webpack 5.111.1 · size warnings only) |
| `dotnet build` (BE) | **SKIP** — no BE file touch this role (Step 4b skip @ SA/TL) |
| E2E / `yarn start:std` | **cấm** @ Dev · queued `/agent-qa*` |

## Tasks

| id | status | notes |
|----|--------|-------|
| T-FE-01 | done | hub report placeholder · cấm Nav · LOOKUP safetyReport+Sub · sibling result OUT |
| T-FE-02 | done | alias hub-focus `?focus=safetyReport` · no `/bao-cao` · data-mfe-feature on row |
| T-FE-03 | done | next=/cuc/atgt · public keep |
| T-FE-04 | done | web-rmms-activity LOOKUP |
| T-BE-01 | SKIP | no Live · no invent · no Step 4b |
| T-QA-01..02 | pending | QA role |

## Debt / open (handoff QA)

- GAP-PH-SAFETY-REPORT-API — deferred Live · **cấm** invent · **cấm** TNGT-as-ATGT · **cấm** `/bao-cao` P1
- GAP-PH-ROUTE-ALIAS — closed as hub-focus Navigate
- List Kind B / form parity — N/A until Live list epic
