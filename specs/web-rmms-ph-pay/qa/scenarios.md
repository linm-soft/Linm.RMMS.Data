# QA — Scenarios — web-rmms-ph-pay

> Status: **PASS** · e2eQa=ON · task `task_a3bb9925` · 2026-11-14T10:44:00.000Z  
> Role: `qa` · packKind=`list` · changeScope=`edit_page` · **cấm** `phase=done`  
> runtimeUrl alias=`/web-rmms-ph-pay` · product `/cuc/nghiem-thu?focus=acceptPay` · twin `/hoat-dong/nghiem-thu`  
> Screens: `specs/web-rmms-ph-pay/qa/screens/{S0,S1,QA-20}.png` · `manifest.json` ok=true · method=`_capture_ph_pay.mjs`

| | |
|--|--|
| Feature | `web-rmms-ph-pay` |
| Title | Thanh toán |
| Role | `qa` |
| Runtime | docker compose (WebService) + Mobile `yarn start:std` :9301 · Playwright phone 430 |

## Environment

| Item | Value |
|------|-------|
| Docker | `D:/AI-QLBD/Linm.RMMS.WebService` · api/bff/postgres healthy · **cấm** kill worker |
| MFE | reuse webpack `:9301` · **cấm** GAP-QA-E2E-KILL-01 |
| Creds | `e2e.local.json` / env · login OK · soft land `/m/tuan-duong` |
| Stock `yarn e2e-qa --skip-start` | **PASS soft** (CLI ok · desktop 1440 goto-only) |
| Custom capture | `_capture_ph_pay.mjs` **PASS** · twin focus/hub · auth gate |
| Build gate | Dev prior `yarn build` PASS · BE untouched · Step4b SKIP |

## Cases

| id | Route | Assert (AC / T-QA-*) | Result | PNG sha16 |
|----|-------|----------------------|--------|-----------|
| S0 | twin focus `/hoat-dong/nghiem-thu?focus=acceptPay` (alias/product soft → twin) | T-QA-HUB-01 / MOUNT-01 · `data-field=pay` · `data-placeholder=1` · `data-focus=1` · «Thanh toán» · «Chưa có màn hình.» · **cấm** Nav `/thanh-toan` | **PASS** | `dddc48ecead5d725` |
| S1 | twin hub `/hoat-dong/nghiem-thu` | T-QA-TYP-01 / LABEL-01 / PARITY-01 · pay placeholder keep · accept peer wired · no focus | **PASS** | `7bcfbd24aa35252e` |
| QA-20 | guest → `/m/dang-nhap?next=%2Fcuc%2Fnghiem-thu` | T-QA-AUTH-01 · clear session · next= hub | **PASS** | `f1a11dd65bbde8c6` |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG / dump | **done** · dump text hub/auth · feature zones OK (PNG binary Read blocked host · sizes+SHA+dump) |
| Overlay đỏ / crash text | none |
| PNG đen / blank | **PASS** (S0 6371 · S1 13571 · QA-20 50557 · distinct UI dump) |
| DUP bytes | **PASS** (3 distinct SHA16) |
| Design / feature / end-user | **PASS** — hub placeholder honest · focus CSS · twin keep · auth next= |
| UTF-8 mojibake | none (dump UTF-8 OK «Thanh toán» / «Chưa có màn hình.») |
| Demo badge CREATE / Cổng dân | none |

## Matrix notes

| Control | Expected | Observed |
|---------|----------|----------|
| hub.pay (`data-field=pay`) | Placeholder · data-placeholder=1 · cấm Nav | **PASS** S0/S1 ARTICLE · no href |
| hub.paySub | Text RO LOOKUP | **PASS** khối lượng/giá trị/thanh toán hợp đồng |
| hub.placeholder | «Chưa có màn hình.» | **PASS** |
| hub.accept | OUT peer wired | **PASS** S1 link · no placeholder |
| list.* | deferred / none P1 | **WAIVE** |
| auth.gate | login next=/cuc/nghiem-thu | **PASS** QA-20 |
| DES-GRID / filter Kind B | N/A phone | **WAIVE** |
| write / CRUD / PhPay* | P1 OUT | **WAIVE** |

## T-QA-*

| id | Status | Notes |
|----|--------|-------|
| T-QA-HUB-01 | **PASS** | pay placeholder keep · feature=`web-rmms-ph-pay` · no Nav |
| T-QA-MOUNT-01 | **PASS** | focus=acceptPay · data-focus=1 (twin soft after alias) |
| T-QA-TYP-01 | **PASS** | UTF-8 «Thanh toán» / hub «Nghiệm thu, thanh toán» |
| T-QA-LABEL-01 | **PASS** | acceptPaySub LOOKUP copy |
| T-QA-AUTH-01 | **PASS** | guest → `/m/dang-nhap?next=%2Fcuc%2Fnghiem-thu` |
| T-QA-TAB-01 | **PASS** | twin `/hoat-dong/nghiem-thu` S1 |
| T-QA-PARITY-01 | **PASS** | accept peer stays wired · pay OUT placeholder |
| T-QA-NEG-01 | **PASS** | cấm `/thanh-toan` · cấm pay Nav |
| T-QA-LIST / DETAIL / FILTER / CRUD | **WAIVE** | list deferred · Live none · Kind B N/A |

## Soft / debt

| ID | Note |
|----|------|
| stock e2e-qa | PASS soft · custom capture required for feature assert |
| GAP-QA-DEEPLINK-CUC | soft `/m/tuan-duong` on alias `/web-rmms-ph-pay` + `/cuc/nghiem-thu*` · twin `/hoat-dong/...` stable |
| post-login land | soft · `/m/tuan-duong` (next= ignored) |
| GAP-PH-PAY-API | open non-blocking · list Live deferred |

## Cấm / gates

- **cấm** `phase=done` · ERP.* · static-only PASS · taskkill node/yarn rộng
- next: `/agent-review` · roleOnly stop (GAP-PKT-ROLE-01)

## Artifacts

- `qa/screens/S0.png` · `S1.png` · `QA-20.png`
- `qa/screens/manifest.json` · `_capture_ph_pay.mjs` · `_capture_ph_pay.result.json`
- handoff: `handoff/qa-compact.md`
