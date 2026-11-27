# QA — Scenarios — web-rmms-ph-asset-bridge

> Status: **PASS** · e2eQa=ON · task `task_d6d56a6b` · 2026-11-14T05:52:30.547Z  
> Role: `qa` · packKind=`list` · changeScope=`edit_page`  
> runtimeUrl product=`/cuc/tai-san?focus=assetBridge` · alias `/web-rmms-ph-asset-bridge` → Navigate hub-focus  
> Screens: `specs/web-rmms-ph-asset-bridge/qa/screens/{S0,S1,QA-20}.png` · `manifest.json` ok=true · method=`_capture_ph_asset_bridge.mjs`

| | |
|--|--|
| Feature | `web-rmms-ph-asset-bridge` |
| Title | Cầu |
| Role | `qa` |
| Runtime | docker compose (WebService) + Mobile `yarn start:std` :9301 · Playwright phone 430 |

## Environment

| Item | Value |
|------|-------|
| Docker | `D:/AI-QLBD/Linm.RMMS.WebService` · api `:5111` healthy · **cấm** kill worker |
| MFE | reuse webpack `:9301` PID 25332 · **cấm** GAP-QA-E2E-KILL-01 |
| Creds | `e2e.local.json` / env · login OK |
| Stock `yarn e2e-qa --skip-start` | FAIL soft · S1 `GAP-QA-E2E-DUP-01` (S0≡S1) · QA-20 harness N/A hub |
| Custom capture | `_capture_ph_asset_bridge.mjs` **PASS** · distinct SHA · SPA fulfill · phone 430 |
| Build gate | Dev prior `yarn build` PASS · BE untouched P1 |

## Cases

| id | Route | Assert (AC / T-QA-*) | Result | PNG sha16 |
|----|-------|----------------------|--------|-----------|
| S0 | `/web-rmms-ph-asset-bridge` → `/m/cuc/tai-san?focus=assetBridge` | T-QA-HUB-01 · tile `bridge` · `data-placeholder=1` · `data-focus=1` · «Cầu» · «Chưa có màn hình.» · **cấm** Nav `/cau` | **PASS** | `0ebd43d4a2a9c0c0` |
| S1 | `/cuc/tai-san` (no focus) | T-QA-TYP-01 · PH-HUB 6 tiles + search · UTF-8 · placeholder keep | **PASS** | `f2cec16de7552386` |
| QA-20 | `/hoat-dong/tai-san` twin | T-QA-TAB-01 · PH-HUB-TWIN · bridge placeholder · shell DES-MOB-TABBAR | **PASS** | `d0932fcb7dab7a44` |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| PNG decode / pixel audit | **done** · S0 195×114 tile focus · S1 430×479 hub · QA-20 430×900 twin |
| Overlay đỏ / crash text | none (assert + dump) |
| PNG đen / blank | **PASS** (S0 3061 · S1 22365 · QA-20 46380 · colored>0) |
| DUP bytes | **PASS** (3 distinct SHA16) |
| Design / feature / end-user | **PASS** — hub placeholder · focus CSS · twin keep |
| UTF-8 mojibake | none |
| Demo badge CREATE / Cổng dân | none |

## Matrix notes

| Control | Expected | Observed |
|---------|----------|----------|
| hub.assetBridge | Placeholder · data-placeholder=1 · cấm Nav | **PASS** article tile · no `to` |
| hub focus | `?focus=assetBridge` → data-focus=1 | **PASS** S0 |
| hub.placeholder | «Chưa có màn hình.» | **PASS** all tiles |
| search CTA | Tra cứu, thống kê tài sản · placeholder | **PASS** S1/QA-20 |
| twin hub | `/hoat-dong/tai-san` same tiles | **PASS** QA-20 |
| list `/cau` / Live GET | P1 OUT | **WAIVE** |
| DES-GRID / filter Kind B | N/A phone hub | **WAIVE** |
| write / CRUD / `/new` | P1 OUT | **WAIVE** · stock QA-20 `/new` N/A |

## T-QA-*

| id | Status | Notes |
|----|--------|-------|
| T-QA-HUB-01 | **PASS** | alias → hub-focus · placeholder · no Nav |
| T-QA-TYP-01 | **PASS** | hub typography UTF-8 · 6 tiles + search |
| T-QA-TAB-01 | **PASS** | twin hub + shell tabbar |
| T-QA-LIST-* / FILTER-* / CRUD / FORM | **WAIVE** | list/write deferred P1 |

## Soft / debt

| ID | Note |
|----|------|
| stock e2e-qa DUP | harness S0≡S1 same URL · custom capture required |
| GAP-PH-ASSET-TYPE-CODE / LIST-API | open tới Live · **cấm** gán mã · **cấm** `/cau` P1 |
| post-login land `/m/tuan-duong` | soft · alias goto still lands đúng hub |

## Cấm / gates

- **cấm** `phase=done` · ERP.* · static-only PASS · taskkill node/yarn rộng
- next: `/agent-review` · roleOnly stop (GAP-PKT-ROLE-01)

## Artifacts

- `qa/screens/S0.png` · `S1.png` · `QA-20.png`
- `qa/screens/manifest.json` · `_capture_ph_asset_bridge.mjs` · `_capture_ph_asset_bridge.result.json`
- handoff: `handoff/qa-compact.md`
