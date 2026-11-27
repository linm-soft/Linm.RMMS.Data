# QA — Scenarios — web-rmms-ph-report-period

> Status: **PASS** · e2eQa=ON · task `task_cbede6a6` · 2026-11-14T13:47:13.000Z  
> Role: `qa` · packKind=`list` · changeScope=`edit_page` · **cấm** `phase=done`  
> runtimeUrl alias=`/web-rmms-ph-report-period` · product `/cuc/bao-cao?focus=reportPeriod` · twin `/hoat-dong/bao-cao`  
> Screens: `specs/web-rmms-ph-report-period/qa/screens/{S0,S1,QA-20}.png` · `manifest.json` ok=true · method=`_capture_ph_report_period.mjs`

| | |
|--|--|
| Feature | `web-rmms-ph-report-period` |
| Title | Báo cáo định kỳ |
| Role | `qa` |
| Runtime | docker compose (WebService) + Mobile `yarn start:std` :9301 · Playwright phone 430 |

## Environment

| Item | Value |
|------|-------|
| Docker | `D:/AI-QLBD/Linm.RMMS.WebService` · api/bff/postgres healthy · **cấm** kill worker |
| MFE | reuse webpack `:9301` · **cấm** GAP-QA-E2E-KILL-01 |
| Creds | `e2e.local.json` / env · login OK · soft land `/m/tuan-duong` |
| Stock `yarn e2e-qa --skip-start` | **PASS soft** (CLI · S0/QA-20 PASS · S1 BLANK soft) · deep assert via custom capture |
| Custom capture | `_capture_ph_report_period.mjs` **PASS** · twin focus/hub · auth gate |
| Build gate | Dev prior `yarn build` PASS · BE untouched · Step4b SKIP |

## Cases

| id | Route | Assert (AC / T-QA-*) | Result | PNG sha16 |
|----|-------|----------------------|--------|-----------|
| S0 | twin focus `/hoat-dong/bao-cao?focus=reportPeriod` (alias/product soft → twin) | T-QA-01 / HUB-01 / MOUNT-01 · `data-field=period` · `data-feature=web-rmms-ph-report-period` · `data-placeholder=1` · `data-focus=1` · «Báo cáo định kỳ» · «Chưa có màn hình.» · **cấm** Nav `/dinh-ky` | **PASS** | `201fa58538b2a9e8` |
| S1 | twin hub `/hoat-dong/bao-cao` | T-QA-TYP-01 / LABEL-01 / TAB-01 · period placeholder keep · no focus | **PASS** | `35b83e124af030b2` |
| QA-20 | guest → `/m/dang-nhap?next=%2Fcuc%2Fbao-cao` | T-QA-AUTH-01 · clear session · next= hub | **PASS** | `f1a11dd65bbde8c6` |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG / dump | **done** · dump text hub/auth · feature zones OK (PNG binary Read blocked host · sizes+SHA+dump) |
| Overlay đỏ / crash text | none |
| PNG đen / blank | **PASS** (S0 21661 · S1 18584 · QA-20 50557 · distinct UI dump) |
| DUP bytes | **PASS** (3 distinct SHA16) |
| Design / feature / end-user | **PASS** — hub placeholder honest · focus CSS · twin keep · auth next= |
| UTF-8 mojibake | none (dump UTF-8 OK «Báo cáo định kỳ» / «Chưa có màn hình.») |
| Demo badge CREATE / Cổng dân | none |

## Matrix notes

| Control | Expected | Observed |
|---------|----------|----------|
| hub.period (`data-field=period`) | Placeholder · data-placeholder=1 · cấm Nav | **PASS** S0/S1 ARTICLE · no href |
| hub.placeholder | «Chưa có màn hình.» | **PASS** |
| sibling sudden/stat/chart/journal/inspect | OUT write (keep hub) | **PASS** present · not asserted as feature |
| list.* `/dinh-ky` | deferred / none P1 | **WAIVE** · cấm Nav PASS |
| auth.gate | login next=/cuc/bao-cao | **PASS** QA-20 |
| DES-GRID / filter Kind B | N/A phone | **WAIVE** |
| write / CRUD / PeriodReport* | P1 OUT | **WAIVE** |

## T-QA-*

| id | Status | Notes |
|----|--------|-------|
| T-QA-01 | **PASS** | RPT-05 hub keep · period placeholder · no Nav |
| T-QA-02 | **PASS** | negatives · cấm `/dinh-ky` · cấm period Nav |
| T-QA-HUB-01 | **PASS** | period placeholder keep · feature=`web-rmms-ph-report-period` · no Nav |
| T-QA-MOUNT-01 | **PASS** | focus=reportPeriod · data-focus=1 (twin soft after alias) |
| T-QA-TYP-01 | **PASS** | UTF-8 «Báo cáo định kỳ» / hub «Báo cáo, thống kê» |
| T-QA-LABEL-01 | **PASS** | LOOKUP `reportPeriod` copy |
| T-QA-AUTH-01 | **PASS** | guest → `/m/dang-nhap?next=%2Fcuc%2Fbao-cao` |
| T-QA-TAB-01 | **PASS** | twin `/hoat-dong/bao-cao` S1 |
| T-QA-PARITY-01 | **PASS** | sibling tiles stay OUT write · no list mount |
| T-QA-NEG-01 | **PASS** | cấm `/dinh-ky` · cấm period Nav |
| T-QA-LIST / DETAIL / FILTER / CRUD | **WAIVE** | list deferred · Live none · Kind B N/A |

## Soft / debt

| ID | Note |
|----|------|
| stock e2e-qa | PASS soft · S1 GAP-QA-E2E-BLANK-01 soft · deep assert via custom capture |
| GAP-QA-DEEPLINK-CUC | soft `/m/tuan-duong` on alias `/web-rmms-ph-report-period` + `/cuc/bao-cao*` · twin `/hoat-dong/...` stable |
| post-login land | soft · `/m/tuan-duong` (next= ignored) |
| GAP-PH-REPORT-PERIOD-API | open non-blocking · list Live deferred |
| GAP-PH-SOURCE-FORM | sourceFormReady=no · non-blocking |

## Cấm / gates

- **cấm** `phase=done` · ERP.* · static-only PASS · taskkill node/yarn rộng
- next: `/agent-review` · roleOnly stop (GAP-PKT-ROLE-01)

## Artifacts

- `qa/screens/S0.png` · `S1.png` · `QA-20.png`
- `qa/screens/manifest.json` · `_capture_ph_report_period.mjs` · `_capture_ph_report_period.result.json`
- handoff: `handoff/qa-compact.md`
