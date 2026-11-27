# QA — Scenarios — web-rmms-ph-asset-atgt

> Status: **PASS** · e2eQa=ON · task `task_6436c6f3` · 2026-11-14T07:14:21.619Z  
> Role: `qa` · packKind=`list` · changeScope=`edit_page`  
> runtimeUrl product=`/cuc/tai-san?focus=assetAtgt` · alias `/web-rmms-ph-asset-atgt` → Navigate hub-focus  
> Screens: `specs/web-rmms-ph-asset-atgt/qa/screens/{S0,S1,QA-20}.png` · `manifest.json` ok=true · method=`_capture_ph_asset_atgt.mjs`

| | |
|--|--|
| Feature | `web-rmms-ph-asset-atgt` |
| Title | Hệ thống ATGT |
| Role | `qa` |
| Runtime | docker compose (WebService) + Mobile `yarn start:std` :9301 · Playwright phone 430 |

## Environment

| Item | Value |
|------|-------|
| Docker | `D:/AI-QLBD/Linm.RMMS.WebService` · api `:5111` healthy · **cấm** kill worker |
| MFE | reuse webpack `:9301` PID 15232 · **cấm** GAP-QA-E2E-KILL-01 |
| Creds | `e2e.local.json` / env · login OK |
| Stock `yarn e2e-qa --skip-start` | **PASS** · S0/S1/QA-20 · (sibling soft-DUP known; custom still authoritative) |
| Custom capture | `_capture_ph_asset_atgt.mjs` **PASS** · distinct SHA · SPA fulfill · phone 430 |
| Build gate | Dev prior `yarn build` PASS · BE untouched P1 |

## Cases

| id | Route | Assert (AC / T-QA-*) | Result | PNG sha16 |
|----|-------|----------------------|--------|-----------|
| S0 | `/web-rmms-ph-asset-atgt` → `/m/cuc/tai-san?focus=assetAtgt` | T-QA-HUB-01 · tile `atgt` · `data-placeholder=1` · `data-focus=1` · «Hệ thống ATGT» · «Chưa có màn hình.» · **cấm** Nav `/he-thong-atgt` · ≠ Safety `/cuc/atgt` | **PASS** | `e09b4abcf31daf78` |
| S1 | `/cuc/tai-san` (no focus) | T-QA-TYP-01 · PH-HUB 6 tiles + search · UTF-8 · placeholder keep | **PASS** | `f2cec16de7552386` |
| QA-20 | `/hoat-dong/tai-san` twin | T-QA-TAB-01 · PH-HUB-TWIN · atgt placeholder · shell DES-MOB-TABBAR | **PASS** | `d0932fcb7dab7a44` |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| PNG decode / pixel audit | **done** · S0 195×138 tile focus · S1 430×479 hub · QA-20 430×900 twin |
| Overlay đỏ / crash text | none (assert + dump) |
| PNG đen / blank | **PASS** (S0 4507 · S1 22365 · QA-20 46380 · colored>0 · black=0) |
| DUP bytes | **PASS** (3 distinct SHA16) |
| Design / feature / end-user | **PASS** — hub placeholder · focus CSS · twin keep · sub «(biển báo, hộ lan, ...)» |
| UTF-8 mojibake | none |
| Demo badge CREATE / Cổng dân | none |

## Matrix notes

| Control | Expected | Observed |
|---------|----------|----------|
| hub.assetAtgt | Placeholder · data-placeholder=1 · cấm Nav | **PASS** article tile · no `to` |
| hub focus | `?focus=assetAtgt` → data-focus=1 | **PASS** S0 |
| hub.assetAtgtSub | Text RO sub | **PASS** «(biển báo, hộ lan, ...)» |
| hub.placeholder | «Chưa có màn hình.» | **PASS** all tiles |
| search CTA | Tra cứu, thống kê tài sản · placeholder | **PASS** S1/QA-20 |
| twin hub | `/hoat-dong/tai-san` same tiles | **PASS** QA-20 |
| list `/he-thong-atgt` / Safety `/cuc/atgt` / Live GET | P1 OUT | **WAIVE** |
| DES-GRID / filter Kind B | N/A phone hub | **WAIVE** |
| write / CRUD / `/new` | P1 OUT | **WAIVE** · stock QA-20 `/new` N/A |

## T-QA-*

| id | Status | Notes |
|----|--------|-------|
| T-QA-HUB-01 | **PASS** | alias → hub-focus · placeholder · no Nav · ≠ Safety |
| T-QA-TYP-01 | **PASS** | hub typography UTF-8 · 6 tiles + search |
| T-QA-TAB-01 | **PASS** | twin hub + shell tabbar |
| T-QA-LIST-* / FILTER-* / CRUD / FORM | **WAIVE** | list/write deferred P1 |

## Soft / debt

| ID | Note |
|----|------|
| stock e2e-qa sibling DUP | prior hub features soft-DUP; this run stock ok · custom capture authoritative |
| GAP-PH-ASSET-TYPE-CODE / LIST-API | open tới Live · **cấm** gán mã · **cấm** `/he-thong-atgt` P1 |
| post-login land `/m/tuan-duong` | soft · alias goto still lands đúng hub |

## Cấm / gates

- **cấm** `phase=done` · ERP.* · static-only PASS · taskkill node/yarn rộng
- next: `/agent-review` · roleOnly stop (GAP-PKT-ROLE-01)

## Artifacts

- `qa/screens/S0.png` · `S1.png` · `QA-20.png`
- `qa/screens/manifest.json` · `_capture_ph_asset_atgt.mjs` · `_capture_ph_asset_atgt.result.json`
- handoff: `handoff/qa-compact.md`
