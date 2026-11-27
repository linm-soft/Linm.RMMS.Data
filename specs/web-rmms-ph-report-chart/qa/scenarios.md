# QA — Scenarios — web-rmms-ph-report-chart

> Status: **PASS** · e2eQa=ON · task `task_dea77bc6` · 2026-11-14T15:15:15.188Z  
> Role: `qa` · packKind=`list` · changeScope=`edit_page` · **cấm** `phase=done`  
> runtimeUrl alias=`/web-rmms-ph-report-chart` · product `/cuc/bao-cao?focus=reportChart` · twin `/hoat-dong/bao-cao`  
> Screens: `specs/web-rmms-ph-report-chart/qa/screens/{S0,S1,QA-20}.png` · `manifest.json` ok=true · method=`_capture_ph_report_chart.mjs`

| | |
|--|--|
| Feature | `web-rmms-ph-report-chart` |
| Title | Biểu đồ, phân tích |
| Role | `qa` |
| Runtime | docker compose (WebService) + Mobile `yarn start:std` :9301 · Playwright phone 430 |

## Environment

| Item | Value |
|------|-------|
| Docker | `D:/AI-QLBD/Linm.RMMS.WebService` · api/bff/postgres healthy · **cấm** kill worker |
| MFE | reuse webpack `:9301` · **cấm** GAP-QA-E2E-KILL-01 |
| Creds | `e2e.local.json` / env · login OK · soft land `/m/tuan-duong` |
| Stock `yarn e2e-qa --skip-start` | **PASS** (CLI · S0/S1/QA-20 PASS) · deep assert via custom capture |
| Custom capture | `_capture_ph_report_chart.mjs` **PASS** · twin focus/hub · auth gate |
| Build gate | Dev prior `yarn build` PASS · BE untouched · Step4b SKIP |

## Cases

| id | Route | Assert (AC / T-QA-*) | Result | PNG sha16 |
|----|-------|----------------------|--------|-----------|
| S0 | twin focus `/hoat-dong/bao-cao?focus=reportChart` (alias/product soft → twin) | T-QA-01 / HUB-01 / MOUNT-01 · `data-field=chart` · `data-feature=web-rmms-ph-report-chart` · `data-placeholder=1` · `data-focus=1` · «Biểu đồ, phân tích» · «Chưa có màn hình.» · **cấm** Nav `/bieu-do` | **PASS** | `f1c6932b3855e014` |
| S1 | twin hub `/hoat-dong/bao-cao` | T-QA-TYP-01 / LABEL-01 / TAB-01 · chart placeholder keep · no focus | **PASS** | `c79b64c701f56f24` |
| QA-20 | guest → `/m/dang-nhap?next=%2Fcuc%2Fbao-cao` | T-QA-AUTH-01 · clear session · next= hub | **PASS** | `f1a11dd65bbde8c6` |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG / dump | **done** · dump text hub/auth · feature zones OK (PNG binary Read blocked host · sizes+SHA+dump) |
| Overlay đỏ / crash text | none |
| PNG đen / blank | **PASS** (S0 20801 · S1 18603 · QA-20 50557 · distinct UI dump) |
| DUP bytes | **PASS** (3 distinct SHA16) |
| Design / feature / end-user | **PASS** — hub placeholder honest · focus CSS · twin keep · auth next= |
| UTF-8 mojibake | none (dump UTF-8 OK «Biểu đồ, phân tích» / «Chưa có màn hình.») |
| Demo badge CREATE / Cổng dân | none |

## Matrix notes

| Control | Expected | Observed |
|---------|----------|----------|
| hub.chart (`data-field=chart`) | Placeholder · data-placeholder=1 · cấm Nav | **PASS** S0/S1 ARTICLE · no href |
| hub.placeholder | «Chưa có màn hình.» | **PASS** |
| sibling period/sudden/stat/journal/inspect | OUT write (keep hub) | **PASS** present · not asserted as feature |
| list.* `/bieu-do` | deferred / none P1 | **WAIVE** · cấm Nav PASS |
| auth.gate | login next=/cuc/bao-cao | **PASS** QA-20 |
| DES-GRID / filter Kind B | N/A phone | **WAIVE** |
| write / CRUD / ChartReport* | P1 OUT | **WAIVE** |

## T-QA-*

| id | Status | Notes |
|----|--------|-------|
| T-QA-01 | **PASS** | hub keep · chart placeholder · no Nav |
| T-QA-02 | **PASS** | negatives · cấm `/bieu-do` · cấm chart Nav |
| T-QA-HUB-01 | **PASS** | chart placeholder keep · feature=`web-rmms-ph-report-chart` · no Nav |
| T-QA-MOUNT-01 | **PASS** | focus=reportChart · data-focus=1 (twin soft after alias) |
| T-QA-TYP-01 | **PASS** | UTF-8 «Biểu đồ, phân tích» / hub «Báo cáo, thống kê» |
| T-QA-LABEL-01 | **PASS** | LOOKUP `reportChart` copy |
| T-QA-AUTH-01 | **PASS** | guest → `/m/dang-nhap?next=%2Fcuc%2Fbao-cao` |
| T-QA-TAB-01 | **PASS** | twin `/hoat-dong/bao-cao` S1 |
| T-QA-PARITY-01 | **PASS** | sibling tiles stay OUT write · no list mount |
| T-QA-NEG-01 | **PASS** | cấm `/bieu-do` · cấm chart Nav · cấm ChartReport* invent |
| T-QA-LIST / DETAIL / FILTER / CRUD | **WAIVE** | list deferred · Live none · Kind B N/A |

## Soft / debt

| ID | Note |
|----|------|
| stock e2e-qa | PASS · deep assert via custom capture |
| GAP-QA-DEEPLINK-CUC | soft `/m/tuan-duong` on alias `/web-rmms-ph-report-chart` + `/cuc/bao-cao*` · twin `/hoat-dong/...` stable |
| post-login land | soft · `/m/tuan-duong` (next= ignored) |
| GAP-PH-REPORT-CHART-API | open non-blocking · Live chart deferred |
| GAP-PH-SOURCE-FORM | sourceFormReady=no · non-blocking |

## Cấm / gates

- **cấm** `phase=done` · ERP.* · static-only PASS · taskkill node/yarn rộng
- next: `/agent-review` · roleOnly stop (GAP-PKT-ROLE-01)

## Artifacts

- `qa/screens/S0.png` · `S1.png` · `QA-20.png`
- `qa/screens/manifest.json` · `_capture_ph_report_chart.mjs` · `_capture_ph_report_chart.result.json`
- handoff: `handoff/qa-compact.md`
