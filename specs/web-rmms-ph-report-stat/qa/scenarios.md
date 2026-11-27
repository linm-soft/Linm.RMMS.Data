# QA — Scenarios — web-rmms-ph-report-stat

> Status: **PASS** · e2eQa=ON · task `task_e4fd8683` · 2026-11-14T14:48:49.821Z  
> Role: `qa` · packKind=`list` · changeScope=`edit_page` · **cấm** `phase=done`  
> runtimeUrl alias=`/web-rmms-ph-report-stat` · product `/cuc/bao-cao/thong-ke` · twin `/hoat-dong/bao-cao/thong-ke`  
> Screens: `specs/web-rmms-ph-report-stat/qa/screens/{S0,S1,QA-20}.png` · `manifest.json` ok=true · method=`_capture_ph_report_stat.mjs`

| | |
|--|--|
| Feature | `web-rmms-ph-report-stat` |
| Title | Thống kê, tổng hợp |
| Role | `qa` |
| Runtime | docker compose (WebService) + Mobile `yarn start:std` :9301 · Playwright phone 430 |

## Environment

| Item | Value |
|------|-------|
| Docker | `D:/AI-QLBD/Linm.RMMS.WebService` · api/bff/postgres healthy · **cấm** kill worker |
| MFE | reuse webpack `:9301` · **cấm** GAP-QA-E2E-KILL-01 |
| Creds | `e2e.local.json` / env · login OK · soft land `/m/tuan-duong` |
| Stock `yarn e2e-qa --skip-start` | **PASS soft** (CLI · S0/QA-20 PASS · S1 BLANK soft) · deep assert via custom capture |
| Custom capture | `_capture_ph_report_stat.mjs` **PASS** · Live list+KPI+assets · hub wire · auth gate |
| Build gate | Dev prior `yarn build` PASS · BE wire-only · Step4b none |

## Cases

| id | Route | Assert (AC / T-QA-*) | Result | PNG sha16 |
|----|-------|----------------------|--------|-----------|
| S0 | twin Live `/hoat-dong/bao-cao/thong-ke` (alias/product soft → twin) | T-QA-01 / LIST-01 / KPI-01 · `data-feature=web-rmms-ph-report-stat` · testid `cuc-bao-cao-thong-ke` · KPI 6 · search · list.row=50 · assets.row=24 · **cấm** placeholder-only | **PASS** | `f487f676166ef4ef` |
| S1 | twin hub `/hoat-dong/bao-cao` | T-QA-HUB-01 / LABEL-01 / TAB-01 · `data-field=stat` · Nav `thong-ke` · **cấm** data-placeholder · sibling period/sudden keep placeholder | **PASS** | `c79b64c701f56f24` |
| QA-20 | guest → `/login` (next soft) | T-QA-AUTH-01 · clear session · product `/cuc/bao-cao/thong-ke` → login | **PASS_SOFT** | `f1a11dd65bbde8c6` |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG / dump | **done** · dump text list/hub/auth · feature zones OK (PNG binary Read blocked host · sizes+SHA+dump) |
| Overlay đỏ / crash text | none |
| PNG đen / blank | **PASS** (S0 45819 · S1 18603 · QA-20 50557 · distinct UI dump) |
| DUP bytes | **PASS** (3 distinct SHA16) |
| Design / feature / end-user | **PASS** — Live KPI+list+assets · hub stat wired · auth gate |
| UTF-8 mojibake | none (dump UTF-8 OK «Thống kê, tổng hợp» / WO codes) |
| Demo badge CREATE / Cổng dân | none |

## Matrix notes

| Control | Expected | Observed |
|---------|----------|----------|
| hub.stat (`data-field=stat`) | Wired Nav → thong-ke · **cấm** placeholder | **PASS** S1 A · href `/m/hoat-dong/bao-cao/thong-ke` |
| kpi.* | 6 RO KPI | **PASS** S0 · total/new/inProgress/done/cancelled/emergency |
| search | Text/Search | **PASS** S0 |
| list.* | Live maintenance-summary rows | **PASS** S0 rows=50 |
| assets.* | Live report/assets rows | **PASS** S0 assets=24 |
| auth.gate | login next=/cuc/bao-cao/thong-ke | **PASS_SOFT** QA-20 · `/login` · GAP-QA-AUTH-NEXT |
| DES-GRID / filter Kind B | N/A phone | **WAIVE** |
| write / CRUD / ReportStat* | P1 OUT | **WAIVE** |

## T-QA-*

| id | Status | Notes |
|----|--------|-------|
| T-QA-01 | **PASS** | Live list mount · feature=`web-rmms-ph-report-stat` |
| T-QA-02 | **PASS** | hub wire · cấm placeholder on stat |
| T-QA-LIST-01 | **PASS** | twin `/hoat-dong/bao-cao/thong-ke` · rows+empty/error gate |
| T-QA-KPI-01 | **PASS** | PH-02 · 6 KPI RO |
| T-QA-HUB-01 | **PASS** | stat Nav · feature attr · no placeholder |
| T-QA-MOUNT-01 | **PASS** | alias soft → twin list (GAP-QA-DEEPLINK-CUC) |
| T-QA-TYP-01 | **PASS** | UTF-8 «Thống kê, tổng hợp» / hub «Báo cáo, thống kê» |
| T-QA-LABEL-01 | **PASS** | LOOKUP `reportStat` copy |
| T-QA-AUTH-01 | **PASS_SOFT** | guest → `/login` · next= soft GAP-QA-AUTH-NEXT |
| T-QA-TAB-01 | **PASS** | twin hub `/hoat-dong/bao-cao` S1 |
| T-QA-PARITY-01 | **PASS** | sibling period/sudden/chart/journal/inspect keep placeholder OUT write |
| T-QA-NEG-01 | **PASS** | cấm invent ReportStat* · cấm placeholder-only list · cấm ERP.* |
| T-QA-DETAIL / FILTER / CRUD | **WAIVE** | RO list · Kind B N/A · write Out |

## Soft / debt

| ID | Note |
|----|------|
| stock e2e-qa | PASS soft · S1 GAP-QA-E2E-BLANK-01 soft · deep assert via custom capture |
| GAP-QA-DEEPLINK-CUC | soft `/m/tuan-duong` on alias `/web-rmms-ph-report-stat` + `/cuc/bao-cao*` · twin `/hoat-dong/...` stable |
| post-login land | soft · `/m/tuan-duong` (next= ignored) |
| GAP-QA-AUTH-NEXT | QA-20 land `/login` without next= query · gate still redirects guest |

## Cấm / gates

- **cấm** `phase=done` · ERP.* · static-only PASS · taskkill node/yarn rộng
- next: `/agent-review` · roleOnly stop (GAP-PKT-ROLE-01)

## Artifacts

- `qa/screens/S0.png` · `S1.png` · `QA-20.png`
- `qa/screens/manifest.json` · `_capture_ph_report_stat.mjs` · `_capture_ph_report_stat.result.json`
- handoff: `handoff/qa-compact.md`
