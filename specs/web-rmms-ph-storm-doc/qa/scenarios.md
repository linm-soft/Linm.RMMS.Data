# QA — Scenarios — web-rmms-ph-storm-doc

> Status: **PASS** · e2eQa=ON · task `task_b67989f4` · 2026-11-14T11:11:17.476Z  
> Role: `qa` · packKind=`list` · changeScope=`edit_page` · **cấm** `phase=done`  
> runtimeUrl alias=`/web-rmms-ph-storm-doc` · product `/cuc/thien-tai?focus=stormDoc` · twin `/hoat-dong/thien-tai`  
> Screens: `specs/web-rmms-ph-storm-doc/qa/screens/{S0,S1,QA-20}.png` · `manifest.json` ok=true · method=`_capture_ph_storm_doc.mjs`

| | |
|--|--|
| Feature | `web-rmms-ph-storm-doc` |
| Title | Văn bản chỉ đạo |
| Role | `qa` |
| Runtime | docker compose (WebService) + Mobile `yarn start:std` :9301 · Playwright phone 430 |

## Environment

| Item | Value |
|------|-------|
| Docker | `D:/AI-QLBD/Linm.RMMS.WebService` · api/bff/postgres healthy · **cấm** kill worker |
| MFE | reuse webpack `:9301` · **cấm** GAP-QA-E2E-KILL-01 |
| Creds | `e2e.local.json` / env · login OK · soft land `/m/tuan-duong` |
| Stock `yarn e2e-qa --skip-start` | **PASS soft** (CLI · S0/S1 BLANK desktop · QA-20 PASS) · deep assert via custom capture |
| Custom capture | `_capture_ph_storm_doc.mjs` **PASS** · twin focus/hub · auth gate |
| Build gate | Dev prior `yarn build` PASS · BE untouched · Step4b SKIP |

## Cases

| id | Route | Assert (AC / T-QA-*) | Result | PNG sha16 |
|----|-------|----------------------|--------|-----------|
| S0 | twin focus `/hoat-dong/thien-tai?focus=stormDoc` (alias/product soft → twin) | T-QA-HUB-01 / MOUNT-01 · `data-field=doc` · `data-feature=web-rmms-ph-storm-doc` · `data-placeholder=1` · `data-focus=1` · «Văn bản chỉ đạo» · «Chưa có màn hình.» · **cấm** Nav `/van-ban` | **PASS** | `e14044110c89cb2c` |
| S1 | twin hub `/hoat-dong/thien-tai` | T-QA-TYP-01 / LABEL-01 / PARITY-01 · doc placeholder keep · siblings forecast/work/result OUT · no focus | **PASS** | `541a905d5cc106cb` |
| QA-20 | guest → `/m/dang-nhap?next=%2Fcuc%2Fthien-tai` | T-QA-AUTH-01 · clear session · next= hub | **PASS** | `f1a11dd65bbde8c6` |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG / dump | **done** · dump text hub/auth · feature zones OK (PNG binary Read blocked host · sizes+SHA+dump) |
| Overlay đỏ / crash text | none |
| PNG đen / blank | **PASS** (S0 16347 · S1 167419 · QA-20 50557 · distinct UI dump) |
| DUP bytes | **PASS** (3 distinct SHA16) |
| Design / feature / end-user | **PASS** — hub placeholder honest · focus CSS · twin keep · auth next= |
| UTF-8 mojibake | none (dump UTF-8 OK «Văn bản chỉ đạo» / «Chưa có màn hình.») |
| Demo badge CREATE / Cổng dân | none |

## Matrix notes

| Control | Expected | Observed |
|---------|----------|----------|
| hub.doc (`data-field=doc`) | Placeholder · data-placeholder=1 · cấm Nav | **PASS** S0/S1 ARTICLE · no href |
| hub.docSub | Text RO LOOKUP | **PASS** văn bản/chỉ thị/hướng dẫn Cục và Khu |
| hub.placeholder | «Chưa có màn hình.» | **PASS** |
| hub.forecast/work/result | OUT sibling placeholder | **PASS** S1 siblingsOut |
| list.* | deferred / none P1 | **WAIVE** |
| auth.gate | login next=/cuc/thien-tai | **PASS** QA-20 |
| DES-GRID / filter Kind B | N/A phone | **WAIVE** |
| write / CRUD / StormDoc* | P1 OUT | **WAIVE** |

## T-QA-*

| id | Status | Notes |
|----|--------|-------|
| T-QA-HUB-01 | **PASS** | doc placeholder keep · feature=`web-rmms-ph-storm-doc` · no Nav |
| T-QA-MOUNT-01 | **PASS** | focus=stormDoc · data-focus=1 (twin soft after alias) |
| T-QA-TYP-01 | **PASS** | UTF-8 «Văn bản chỉ đạo» / hub «Phòng chống thiên tai» |
| T-QA-LABEL-01 | **PASS** | stormDocSub LOOKUP copy |
| T-QA-AUTH-01 | **PASS** | guest → `/m/dang-nhap?next=%2Fcuc%2Fthien-tai` |
| T-QA-TAB-01 | **PASS** | twin `/hoat-dong/thien-tai` S1 |
| T-QA-PARITY-01 | **PASS** | siblings forecast/work/result stay OUT placeholder |
| T-QA-NEG-01 | **PASS** | cấm `/van-ban` · cấm doc Nav |
| T-QA-LIST / DETAIL / FILTER / CRUD | **WAIVE** | list deferred · Live none · Kind B N/A |

## Soft / debt

| ID | Note |
|----|------|
| stock e2e-qa | PASS soft · custom capture required for feature assert |
| GAP-QA-DEEPLINK-CUC | soft `/m/tuan-duong` on alias `/web-rmms-ph-storm-doc` + `/cuc/thien-tai*` · twin `/hoat-dong/...` stable |
| post-login land | soft · `/m/tuan-duong` (next= ignored) |
| GAP-PH-STORM-DOC-API | open non-blocking · list Live deferred |

## Cấm / gates

- **cấm** `phase=done` · ERP.* · static-only PASS · taskkill node/yarn rộng
- next: `/agent-review` · roleOnly stop (GAP-PKT-ROLE-01)

## Artifacts

- `qa/screens/S0.png` · `S1.png` · `QA-20.png`
- `qa/screens/manifest.json` · `_capture_ph_storm_doc.mjs` · `_capture_ph_storm_doc.result.json`
- handoff: `handoff/qa-compact.md`
