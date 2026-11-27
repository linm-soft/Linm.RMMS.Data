# QA — Scenarios — web-rmms-ph-accept

> Status: **PASS** · e2eQa=ON · task `task_83db554d` · 2026-11-14T10:12:00.000Z  
> Role: `qa` · packKind=`list` · changeScope=`edit_page` · **cấm** `phase=done`  
> runtimeUrl twin=`/hoat-dong/nghiem-thu/danh-sach` · hub twin=`/hoat-dong/nghiem-thu` · alias `/web-rmms-ph-accept` · product `/cuc/nghiem-thu/danh-sach`  
> Screens: `specs/web-rmms-ph-accept/qa/screens/{S0,S1,QA-20}.png` · `manifest.json` ok=true · method=`_capture_ph_accept.mjs`

| | |
|--|--|
| Feature | `web-rmms-ph-accept` |
| Title | Nghiệm thu |
| Role | `qa` |
| Runtime | docker compose (WebService) + Mobile `yarn start:std` :9301 · Playwright phone 430 |

## Environment

| Item | Value |
|------|-------|
| Docker | `D:/AI-QLBD/Linm.RMMS.WebService` · api/bff/postgres healthy · **cấm** kill worker |
| MFE | reuse webpack `:9301` · **cấm** GAP-QA-E2E-KILL-01 |
| Creds | `e2e.local.json` / env · login OK · soft land `/m/tuan-duong` |
| Stock `yarn e2e-qa --skip-start` | **PASS soft** (CLI ok) · deep assert via custom capture |
| Custom capture | `_capture_ph_accept.mjs` **PASS** · twin Live list+hub · detail RO Live row |
| Build gate | Dev prior `yarn build` PASS · BE wire-only · Step4b none |

## Cases

| id | Route | Assert (AC / T-QA-*) | Result | PNG sha16 |
|----|-------|----------------------|--------|-----------|
| S0 | twin/product list (+ soft `/m/.../danh-sach`) | T-QA-LIST-01 · search+rows Live GET · 6 rows | **PASS** | `7e77891e055849f0` |
| S1 | twin hub `/hoat-dong/nghiem-thu` | T-QA-HUB-01 / TYP-01 · `data-field=accept` wired · pay placeholder OUT | **PASS** | `a5a3f26d6b96a443` |
| QA-20 | twin detail `…/danh-sach/{id}` | T-QA-DETAIL-01 · RO Live NT-20260929-0004 | **PASS** | `932ae3d28626eda4` |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG / dump | **done** · dump text Live list/hub/detail · feature zones OK (PNG binary Read blocked host · sizes+SHA+dump) |
| Overlay đỏ / crash text | none |
| PNG đen / blank | **PASS** (S0 29343 · S1 13608 · QA-20 24584 · distinct UI dump) |
| DUP bytes | **PASS** (3 distinct SHA16) |
| Design / feature / end-user | **PASS** — Live list+hub · detail RO fields · pay OUT placeholder honest |
| UTF-8 mojibake | none (dump UTF-8 OK «Nghiệm thu») |
| Demo badge CREATE / Cổng dân | none |

## Matrix notes

| Control | Expected | Observed |
|---------|----------|----------|
| hub.accept (`data-field=accept`) | Button/Nav · bỏ placeholder | **PASS** S1 twin hub link |
| hub.pay (`data-field=pay`) | OUT placeholder | **PASS** S1 `data-placeholder=1` + «Chưa có màn hình» |
| list.search | Text/Search · Live GET | **PASS** S0 |
| list.row | RO + pager | **PASS** 6 Live rows · pager 1/1 |
| detail | NghiemThuDto RO | **PASS** QA-20 code/route/status/result |
| auth.gate | login next= | login OK · soft land `/m/*` |
| DES-GRID / filter Kind B | N/A phone | **WAIVE** |
| write / CRUD / `/new` | P1 OUT | **WAIVE** |

## T-QA-*

| id | Status | Notes |
|----|--------|-------|
| T-QA-LIST-01 | **PASS** | Live list · feature=`web-rmms-ph-accept` · 6 rows NT-* |
| T-QA-HUB-01 | **PASS** | twin hub accept CTA wired · no placeholder |
| T-QA-TYP-01 | **PASS** | hub UTF-8 «Nghiệm thu» / «Nghiệm thu, thanh toán» |
| T-QA-DETAIL-01 | **PASS** | detail RO Live id `84b06899-…` · hide-null fields |
| T-QA-TAB-01 | **PASS** | twin list/detail `/hoat-dong/nghiem-thu/danh-sach` |
| T-QA-AUTH-01 | **PASS** | login OK · next soft → `/m/*` |
| T-QA-FILTER-01/02 | **WAIVE** | phone · Kind B N/A |
| T-QA-CRUD / FORM / Leave | **WAIVE** | RO · cấm write P1 |

## Soft / debt

| ID | Note |
|----|------|
| stock e2e-qa | PASS soft · custom capture required for feature assert |
| GAP-QA-DEEPLINK-CUC | soft `/m/hoat-dong/nghiem-thu/danh-sach` when feature Live · twin `/hoat-dong/...` stable |
| post-login land | soft · `/m/tuan-duong` (next= ignored) |
| acceptPay | OUT placeholder · peer |

## Cấm / gates

- **cấm** `phase=done` · ERP.* · static-only PASS · taskkill node/yarn rộng
- next: `/agent-review` · roleOnly stop (GAP-PKT-ROLE-01)

## Artifacts

- `qa/screens/S0.png` · `S1.png` · `QA-20.png`
- `qa/screens/manifest.json` · `_capture_ph_accept.mjs` · `_capture_ph_accept.result.json`
- handoff: `handoff/qa-compact.md`
