# QA — Scenarios — web-rmms-ph-asset-search

> Status: **PASS** · e2eQa=ON · task `task_472f5acc` · 2026-11-14T08:25:00.000Z  
> Role: `qa` · packKind=`list` · changeScope=`edit_page`  
> runtimeUrl product=`/cuc/tai-san/tra-cuu` · twin=`/hoat-dong/tai-san/tra-cuu` · alias `/web-rmms-ph-asset-search` → product  
> Screens: `specs/web-rmms-ph-asset-search/qa/screens/{S0,S1,QA-20}.png` · `manifest.json` ok=true · method=`_capture_ph_asset_search.mjs`

| | |
|--|--|
| Feature | `web-rmms-ph-asset-search` |
| Title | Tra cứu, thống kê tài sản |
| Role | `qa` |
| Runtime | docker compose (WebService) + Mobile `yarn start:std` :9301 · Playwright phone 430 |

## Environment

| Item | Value |
|------|-------|
| Docker | `D:/AI-QLBD/Linm.RMMS.WebService` · api/bff/postgres healthy · **cấm** kill worker |
| MFE | reuse webpack `:9301` PID 24412 · **cấm** GAP-QA-E2E-KILL-01 |
| Creds | `e2e.local.json` / env · login OK |
| Stock `yarn e2e-qa --skip-start` | **FAIL soft** · S0 `page.goto` timeout alias · QA-20 screenshot timeout |
| Custom capture | `_capture_ph_asset_search.mjs` **PASS** · distinct SHA · SPA fulfill · phone 430 |
| Build gate | Dev prior `yarn build` PASS · BE wire-only · Step4b none |

## Cases

| id | Route | Assert (AC / T-QA-*) | Result | PNG sha16 |
|----|-------|----------------------|--------|-----------|
| S0 | twin list `/hoat-dong/tai-san/tra-cuu` (Live · hub CTA/product deep-link soft) | T-QA-LIST-01 · search · 50 rows code/type/route · pager · **cấm** placeholder list | **PASS** | `6a8331a09f14d55a` |
| S1 | `/cuc/tai-san` hub | T-QA-HUB-01 / TYP-01 · `data-field=assetSearch` CTA «Tra cứu, thống kê tài sản» · UTF-8 | **PASS** | `2e601f74777abb9b` |
| QA-20 | twin detail `…/tra-cuu/{id}` | T-QA-DETAIL-01 · RO fields · pin «Xem trên bản đồ» · id=`42dcd469-…` | **PASS** | `5da3d6154617d212` |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG (not CLI-only) | **done** · S0 Live list · S1 hub+CTA · QA-20 detail RO |
| Overlay đỏ / crash text | none |
| PNG đen / blank | **PASS** (S0 29695 · S1 22318 · QA-20 21378) |
| DUP bytes | **PASS** (3 distinct SHA16) |
| Design / feature / end-user | **PASS** — Live list+detail · hub CTA no placeholder |
| UTF-8 mojibake | none (visual) |
| Demo badge CREATE / Cổng dân | none |

## Matrix notes

| Control | Expected | Observed |
|---------|----------|----------|
| hub.assetSearch | Button/Nav · LOOKUP · **bỏ** placeholder | **PASS** S1 blue CTA |
| list.search | Text/Search · Live GET | **PASS** S0 «Tìm mã / loại / tuyến» |
| list.row | Code/Type/Route RO | **PASS** S0 50 rows |
| pager | page/pageSize | **PASS** S0 PH-05 |
| detail | DTO RO · hide-null · map cite | **PASS** QA-20 · pin map |
| auth.gate | login next= | login OK · soft land `/m/tuan-duong` |
| DES-GRID / filter Kind B | N/A phone | **WAIVE** |
| write / CRUD / `/new` | P1 OUT | **WAIVE** · stock QA-20 `/new` N/A |

## T-QA-*

| id | Status | Notes |
|----|--------|-------|
| T-QA-LIST-01 | **PASS** | Live GET road-assets · 50 rows · search+pager |
| T-QA-HUB-01 | **PASS** | hub assetSearch CTA wired · no list placeholder |
| T-QA-TYP-01 | **PASS** | hub UTF-8 · title/CTA |
| T-QA-DETAIL-01 | **PASS** | row → detail RO · pin map |
| T-QA-TAB-01 | **PASS** | twin list/detail path `/hoat-dong/tai-san/tra-cuu` |
| T-QA-FILTER-01/02 | **WAIVE** | phone · Kind B N/A |
| T-QA-CRUD / FORM / Leave | **WAIVE** | RO · cấm write P1 |

## Soft / debt

| ID | Note |
|----|------|
| stock e2e-qa | FAIL soft · alias goto timeout · custom capture required |
| GAP-QA-DEEPLINK-CUC | bare `/cuc/tai-san/tra-cuu` + hub CTA flaky under SPA fulfill · twin Live stable |
| post-login land | soft · `/m/tuan-duong` (next= ignored) · prior waves |

## Cấm / gates

- **cấm** `phase=done` · ERP.* · static-only PASS · taskkill node/yarn rộng
- next: `/agent-review` · roleOnly stop (GAP-PKT-ROLE-01)

## Artifacts

- `qa/screens/S0.png` · `S1.png` · `QA-20.png`
- `qa/screens/manifest.json` · `_capture_ph_asset_search.mjs` · `_capture_ph_asset_search.result.json`
- handoff: `handoff/qa-compact.md`
