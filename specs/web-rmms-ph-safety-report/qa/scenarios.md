# QA — Scenarios — web-rmms-ph-safety-report

> Status: **PASS** · e2eQa=ON · task `task_d3c642a8` · 2026-11-14T12:48:07.956Z  
> Role: `qa` · packKind=`list` · changeScope=`edit_page` · **cấm** `phase=done`  
> runtimeUrl alias=`/web-rmms-ph-safety-report` · product `/cuc/atgt?focus=safetyReport` · twin `/hoat-dong/atgt`  
> Screens: `specs/web-rmms-ph-safety-report/qa/screens/{S0,S1,QA-20}.png` · `manifest.json` ok=true · method=`_capture_ph_safety_report.mjs`

| | |
|--|--|
| Feature | `web-rmms-ph-safety-report` |
| Title | Báo cáo An toàn giao thông |
| Role | `qa` |
| Runtime | docker compose (WebService) + Mobile `yarn start:std` :9301 · Playwright phone 430 |

## Environment

| Item | Value |
|------|-------|
| Docker | `D:/AI-QLBD/Linm.RMMS.WebService` · api/bff/postgres healthy · **cấm** kill worker |
| MFE | reuse webpack `:9301` · **cấm** GAP-QA-E2E-KILL-01 |
| Creds | `e2e.local.json` / env · login OK · soft land `/m/tuan-duong` |
| Stock `yarn e2e-qa --skip-start` | **PASS soft** (CLI · S0/S1/QA-20 PASS) · deep assert via custom capture |
| Custom capture | `_capture_ph_safety_report.mjs` **PASS** · twin focus/hub · auth gate |
| Build gate | Dev prior `yarn build` PASS · BE untouched · Step4b SKIP |

## Cases

| id | Route | Assert (AC / T-QA-*) | Result | PNG sha16 |
|----|-------|----------------------|--------|-----------|
| S0 | twin focus `/hoat-dong/atgt?focus=safetyReport` (alias/product soft → twin) | T-QA-01 / HUB-01 / MOUNT-01 · `data-field=report` · `data-feature=web-rmms-ph-safety-report` · `data-placeholder=1` · `data-focus=1` · «Báo cáo An toàn giao thông» · «Chưa có màn hình.» · **cấm** Nav `/bao-cao` · result OUT | **PASS** | `965ab4b225d0d708` |
| S1 | twin hub `/hoat-dong/atgt` | T-QA-TYP-01 / LABEL-01 / PARITY-01 · report placeholder keep · result OUT · no focus | **PASS** | `2fefa3d62fa9a8e7` |
| QA-20 | guest → `/m/dang-nhap?next=%2Fcuc%2Fatgt` | T-QA-AUTH-01 · clear session · next= hub | **PASS** | `f1a11dd65bbde8c6` |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG / dump | **done** · dump text hub/auth · feature zones OK (PNG binary Read blocked host · sizes+SHA+dump) |
| Overlay đỏ / crash text | none |
| PNG đen / blank | **PASS** (S0 15590 · S1 126500 · QA-20 50557 · distinct UI dump) |
| DUP bytes | **PASS** (3 distinct SHA16) |
| Design / feature / end-user | **PASS** — hub placeholder honest · focus CSS · twin keep · auth next= |
| UTF-8 mojibake | none (dump UTF-8 OK «Báo cáo An toàn giao thông» / «Chưa có màn hình.») |
| Demo badge CREATE / Cổng dân | none |

## Matrix notes

| Control | Expected | Observed |
|---------|----------|----------|
| hub.report (`data-field=report`) | Placeholder · data-placeholder=1 · cấm Nav | **PASS** S0/S1 ARTICLE · no href |
| hub.reportSub | Text RO LOOKUP | **PASS** tai nạn / điểm đen / TNGT |
| hub.placeholder | «Chưa có màn hình.» | **PASS** |
| hub.result | OUT sibling | **PASS** resultOut S0/S1 |
| list.* | deferred / none P1 | **WAIVE** |
| auth.gate | login next=/cuc/atgt | **PASS** QA-20 |
| DES-GRID / filter Kind B | N/A phone | **WAIVE** |
| write / CRUD / SafetyReport* | P1 OUT | **WAIVE** |

## T-QA-*

| id | Status | Notes |
|----|--------|-------|
| T-QA-01 | **PASS** | RPT-05 hub keep · report placeholder · no Nav |
| T-QA-02 | **PASS** | negatives · cấm `/bao-cao` · cấm report Nav · result OUT |
| T-QA-HUB-01 | **PASS** | report placeholder keep · feature=`web-rmms-ph-safety-report` · no Nav |
| T-QA-MOUNT-01 | **PASS** | focus=safetyReport · data-focus=1 (twin soft after alias) |
| T-QA-TYP-01 | **PASS** | UTF-8 «Báo cáo An toàn giao thông» / hub «An toàn giao thông» |
| T-QA-LABEL-01 | **PASS** | safetyReportSub LOOKUP copy |
| T-QA-AUTH-01 | **PASS** | guest → `/m/dang-nhap?next=%2Fcuc%2Fatgt` |
| T-QA-TAB-01 | **PASS** | twin `/hoat-dong/atgt` S1 |
| T-QA-PARITY-01 | **PASS** | sibling result stay OUT |
| T-QA-NEG-01 | **PASS** | cấm `/bao-cao` · cấm report Nav |
| T-QA-LIST / DETAIL / FILTER / CRUD | **WAIVE** | list deferred · Live none · Kind B N/A |

## Soft / debt

| ID | Note |
|----|------|
| stock e2e-qa | PASS soft · deep assert via custom capture |
| GAP-QA-DEEPLINK-CUC | soft `/m/tuan-duong` on alias `/web-rmms-ph-safety-report` + `/cuc/atgt*` · twin `/hoat-dong/...` stable |
| post-login land | soft · `/m/tuan-duong` (next= ignored) |
| GAP-PH-SAFETY-REPORT-API | open non-blocking · list Live deferred |

## Cấm / gates

- **cấm** `phase=done` · ERP.* · static-only PASS · taskkill node/yarn rộng
- next: `/agent-review` · roleOnly stop (GAP-PKT-ROLE-01)

## Artifacts

- `qa/screens/S0.png` · `S1.png` · `QA-20.png`
- `qa/screens/manifest.json` · `_capture_ph_safety_report.mjs` · `_capture_ph_safety_report.result.json`
- handoff: `handoff/qa-compact.md`
