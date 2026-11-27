# QA — Scenarios — web-rmms-ph-patrol-inspect

> Status: **PASS** · e2eQa=ON · task `task_193bab16` · 2026-11-14T09:43:00.000Z  
> Role: `qa` · packKind=`list` · changeScope=`edit_page` · **cấm** `phase=done`  
> runtimeUrl twin=`/hoat-dong/tuan/tuan-kiem` · hub twin=`/hoat-dong/tuan` · alias `/web-rmms-ph-patrol-inspect` · product `/cuc/tuan/tuan-kiem`  
> Screens: `specs/web-rmms-ph-patrol-inspect/qa/screens/{S0,S1,QA-20}.png` · `manifest.json` ok=true · method=`_capture_ph_patrol_inspect.mjs`

| | |
|--|--|
| Feature | `web-rmms-ph-patrol-inspect` |
| Title | Tuần kiểm |
| Role | `qa` |
| Runtime | docker compose (WebService) + Mobile `yarn start:std` :9301 · Playwright phone 430 |

## Environment

| Item | Value |
|------|-------|
| Docker | `D:/AI-QLBD/Linm.RMMS.WebService` · api/bff/postgres healthy · **cấm** kill worker |
| MFE | reuse webpack `:9301` · **cấm** GAP-QA-E2E-KILL-01 |
| Creds | `e2e.local.json` / env · login OK · soft land `/m/tuan-duong` |
| Stock `yarn e2e-qa --skip-start` | **PASS soft** (CLI ok) · deep assert via custom capture |
| Custom capture | `_capture_ph_patrol_inspect.mjs` **PASS** · twin Live picker+hub · QA-20 soft miss |
| Build gate | Dev prior `yarn build` PASS · BE wire-only · Step4b none |

## Cases

| id | Route | Assert (AC / T-QA-*) | Result | PNG sha16 |
|----|-------|----------------------|--------|-----------|
| S0 | twin/product list (+ soft `/m/.../tuan-kiem`) | T-QA-LIST-01 · T-QA-PICKER-01 · sessions?patrolType=Tuần kiểm · empty findings Live | **PASS** | `0a6a09444ec1d63c` |
| S1 | twin hub `/hoat-dong/tuan` | T-QA-HUB-01 / TYP-01 · `data-field=inspect` CTA «Tuần kiểm» wired · **không** placeholder | **PASS** | `9efed08523579052` |
| QA-20 | twin detail `…/tuan-kiem/{id}` | T-QA-DETAIL-01 · RO miss shell (GAP-QA-DATA-FINDINGS · 0 findings Live) | **PASS_SOFT** | `ae5ff464adc4b0e4` |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG / dump | **done** · dump text Live list/hub/detail-miss · feature zones OK |
| Overlay đỏ / crash text | none |
| PNG đen / blank | **PASS** (S0 19788 · S1 40739 · QA-20 7153 · distinct UI dump) |
| DUP bytes | **PASS** (3 distinct SHA16) |
| Design / feature / end-user | **PASS** — Live picker+hub · empty findings honest · detail miss RO |
| UTF-8 mojibake | none (dump UTF-8 OK «Tuần kiểm») |
| Demo badge CREATE / Cổng dân | none |

## Matrix notes

| Control | Expected | Observed |
|---------|----------|----------|
| hub.patrolInspect (`data-field=inspect`) | Button/Nav · bỏ placeholder | **PASS** S1 twin hub link |
| session.picker | Select · Live GET patrolType=Tuần kiểm | **PASS** S0 50 options |
| list.row findings | RO + pager | **PASS** empty Live (API totalCount=0) |
| journal.lines | reviewed RO | **PASS** empty array Live |
| detail | PatrolFindingDto RO | **PASS_SOFT** miss RO · GAP-QA-DATA-FINDINGS |
| auth.gate | login next= | login OK · soft land `/m/*` |
| DES-GRID / filter Kind B | N/A phone | **WAIVE** |
| write / CRUD / `/new` | P1 OUT | **WAIVE** |

## T-QA-*

| id | Status | Notes |
|----|--------|-------|
| T-QA-LIST-01 | **PASS** | Live list · feature=`web-rmms-ph-patrol-inspect` · empty findings OK |
| T-QA-PICKER-01 | **PASS** | sessions?patrolType=Tuần kiểm · 50 opts · sessionId required |
| T-QA-HUB-01 | **PASS** | twin hub inspect CTA wired · no placeholder |
| T-QA-TYP-01 | **PASS** | hub UTF-8 «Tuần kiểm» |
| T-QA-DETAIL-01 | **PASS_SOFT** | detail page RO miss · no Live finding rows in env |
| T-QA-TAB-01 | **PASS** | twin list/detail `/hoat-dong/tuan/tuan-kiem` |
| T-QA-FILTER-01/02 | **WAIVE** | phone · Kind B N/A |
| T-QA-CRUD / FORM / Leave | **WAIVE** | RO · cấm write P1 |

## Soft / debt

| ID | Note |
|----|------|
| stock e2e-qa | PASS soft · custom capture required for feature assert |
| GAP-QA-DEEPLINK-CUC | soft `/m/hoat-dong/tuan/tuan-kiem` when feature Live · twin `/hoat-dong/...` stable |
| GAP-QA-DATA-FINDINGS | Live GET findings?sessionId= → totalCount=0 (25+ sessions) · sessions codes TD-* · detail row N/A → QA-20 soft miss |
| post-login land | soft · `/m/tuan-duong` (next= ignored) |

## Cấm / gates

- **cấm** `phase=done` · ERP.* · static-only PASS · taskkill node/yarn rộng
- next: `/agent-review` · roleOnly stop (GAP-PKT-ROLE-01)

## Artifacts

- `qa/screens/S0.png` · `S1.png` · `QA-20.png`
- `qa/screens/manifest.json` · `_capture_ph_patrol_inspect.mjs` · `_capture_ph_patrol_inspect.result.json`
- handoff: `handoff/qa-compact.md`
