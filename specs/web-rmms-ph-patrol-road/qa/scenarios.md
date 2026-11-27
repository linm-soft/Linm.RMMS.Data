# QA — Scenarios — web-rmms-ph-patrol-road

> Status: **PASS** · e2eQa=ON · task `task_a3a2b01c` · 2026-11-14T09:02:00.000Z  
> Role: `qa` · packKind=`list` · changeScope=`edit_page`  
> runtimeUrl twin=`/hoat-dong/tuan/tuan-duong` · hub twin=`/hoat-dong/tuan` · alias `/web-rmms-ph-patrol-road` · product `/cuc/tuan/tuan-duong`  
> Screens: `specs/web-rmms-ph-patrol-road/qa/screens/{S0,S1,QA-20}.png` · `manifest.json` ok=true · method=`_capture_ph_patrol_road.mjs`

| | |
|--|--|
| Feature | `web-rmms-ph-patrol-road` |
| Title | Tuần đường |
| Role | `qa` |
| Runtime | docker compose (WebService) + Mobile `yarn start:std` :9301 · Playwright phone 430 |

## Environment

| Item | Value |
|------|-------|
| Docker | `D:/AI-QLBD/Linm.RMMS.WebService` · api/bff/postgres healthy · **cấm** kill worker |
| MFE | reuse webpack `:9301` · **cấm** GAP-QA-E2E-KILL-01 |
| Creds | `e2e.local.json` / env · login OK · soft land `/m/tuan-duong` |
| Stock `yarn e2e-qa --skip-start` | **PASS soft** (CLI ok) · deep `/cuc`+alias remap → mobile-a · **không** đủ assert Live feature |
| Custom capture | `_capture_ph_patrol_road.mjs` **PASS** · twin Live · distinct SHA · SPA fulfill · phone 430 |
| Build gate | Dev prior `yarn build` PASS · BE wire-only · Step4b none |

## Cases

| id | Route | Assert (AC / T-QA-*) | Result | PNG sha16 |
|----|-------|----------------------|--------|-----------|
| S0 | twin list `/hoat-dong/tuan/tuan-duong` (hub CTA → list) | T-QA-LIST-01 · search · 50 rows code/route/status/date/user · pager · Live GET patrolType=Tuần đường | **PASS** | `36c75b151ba7a558` |
| S1 | twin hub `/hoat-dong/tuan` | T-QA-HUB-01 / TYP-01 · `data-field=road` CTA «Tuần đường» wired · **không** placeholder trên hàng road · inspect vẫn Leave placeholder | **PASS** | `3565f01dcf4073f1` |
| QA-20 | twin detail `…/tuan-duong/{id}` | T-QA-DETAIL-01 · RO fields (code/type/route/status/date/user) · id=`04748697-…` | **PASS** | `87abee115473ec8c` |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG / dump | **done** · dump text Live list/hub/detail · luminance sample blank=false · 430 viewport |
| Overlay đỏ / crash text | none (red sample ≤45 · no crash) |
| PNG đen / blank | **PASS** (S0 34095 · S1 41770 · QA-20 19814 · darkRatio &lt; 0.92) |
| DUP bytes | **PASS** (3 distinct SHA16) |
| Design / feature / end-user | **PASS** — Live twin list+detail · hub road CTA no placeholder |
| UTF-8 mojibake | none (dump UTF-8 OK) |
| Demo badge CREATE / Cổng dân | none |

## Matrix notes

| Control | Expected | Observed |
|---------|----------|----------|
| hub.patrolRoad (`data-field=road`) | Button/Nav · bỏ placeholder | **PASS** S1 twin hub link |
| list.search | Text/Search · Live GET | **PASS** S0 «Tìm» |
| list.row | code/route/status/date/user RO | **PASS** S0 50 rows |
| pager | page/pageSize | **PASS** S0 PH-05 |
| detail | PatrolSessionDto RO · hide-null | **PASS** QA-20 · PH-10 |
| auth.gate | login next= | login OK · soft land `/m/*` |
| DES-GRID / filter Kind B | N/A phone | **WAIVE** |
| write / CRUD / `/new` | P1 OUT | **WAIVE** · stock QA-20 `/new` N/A |

## T-QA-*

| id | Status | Notes |
|----|--------|-------|
| T-QA-LIST-01 | **PASS** | Live GET patrol/sessions · 50 rows · search+pager |
| T-QA-HUB-01 | **PASS** | twin hub road CTA wired · no road placeholder |
| T-QA-TYP-01 | **PASS** | hub UTF-8 «Tuần đường» |
| T-QA-DETAIL-01 | **PASS** | row → detail RO |
| T-QA-TAB-01 | **PASS** | twin list/detail `/hoat-dong/tuan/tuan-duong` |
| T-QA-FILTER-01/02 | **WAIVE** | phone · Kind B N/A |
| T-QA-CRUD / FORM / Leave | **WAIVE** | RO · cấm write P1 |

## Soft / debt

| ID | Note |
|----|------|
| stock e2e-qa | PASS soft · alias/product `/cuc/*` remap `/m/tuan-duong` (mobile-a) · custom capture required for feature assert |
| GAP-QA-DEEPLINK-CUC | bare `/cuc/tuan`, `/cuc/tuan/tuan-duong`, alias → `/m/tuan-duong` · twin Live stable |
| post-login land | soft · `/m/tuan-duong` (next= ignored) · prior waves |
| ShotList data-feature | road link thiếu `data-feature` attr (id=`road` OK) · Review soft |

## Cấm / gates

- **cấm** `phase=done` · ERP.* · static-only PASS · taskkill node/yarn rộng
- next: `/agent-review` · roleOnly stop (GAP-PKT-ROLE-01)

## Artifacts

- `qa/screens/S0.png` · `S1.png` · `QA-20.png`
- `qa/screens/manifest.json` · `_capture_ph_patrol_road.mjs` · `_capture_ph_patrol_road.result.json`
- handoff: `handoff/qa-compact.md`
