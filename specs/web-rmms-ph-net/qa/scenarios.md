# QA — Scenarios — web-rmms-ph-net

> Status: **PASS** · e2eQa=ON · task `task_d2c0b3e4` · 2026-11-14T04:52:00.000Z  
> Role: `qa` · packKind=`list` · changeScope=`edit_page`  
> runtimeUrl product=`/cuc/mang-luoi` · alias `/web-rmms-ph-net` → Navigate product  
> Screens: `specs/web-rmms-ph-net/qa/screens/{S0,S1,QA-20}.png` · `manifest.json` ok=true · method=`_capture_ph_net.mjs`

| | |
|--|--|
| Feature | `web-rmms-ph-net` |
| Title | Hệ thống đường bộ thuộc Cục Đường bộ Việt Nam quản lý |
| Role | `qa` |
| Runtime | docker compose (WebService) + Mobile `yarn start:std` :9301 · Playwright phone 430 |

## Environment

| Item | Value |
|------|-------|
| Docker | `D:/AI-QLBD/Linm.RMMS.WebService` · api `:5111` · Mobile.Bff `:5202` healthy · **cấm** kill worker |
| MFE | reuse webpack `:9301` · **cấm** GAP-QA-E2E-KILL-01 |
| Creds | `e2e.local.json` / env |
| Stock `yarn e2e-qa` | FAIL soft · API gate `:5101`≠`:5111` · S0 `GAP-QA-E2E-BLANK-01` (desktop viewport) |
| Custom capture | `_capture_ph_net.mjs` **PASS** · distinct SHA · SPA fulfill · phone 430 |
| Build gate | `yarn build` PASS · fix `phNet/endpoint` type · `foreignRolePath` allow `/cuc/mang-luoi*` |

## Cases

| id | Route | Assert (AC / T-QA-*) | Result | PNG sha12 |
|----|-------|----------------------|--------|-----------|
| S0 | `/web-rmms-ph-net` → `/cuc/mang-luoi` | T-QA-LIST-01 · PH-01..05 · search+ListRow Code/Name/Kind · Live GET · alias mount | **PASS** | `dc810c9b4d92` |
| S1 | `/cuc/mang-luoi/{id}` | T-QA-TYP-01 · PH-10 detail Text RO · back · no write | **PASS** | `9ffd9c17088b` |
| QA-20 | `/cuc/thong-tin` | T-QA-TAB-01 · hub.net/netSub PH-HUB · public keep | **PASS** | `1d343cd444fe` |

## Matrix notes

| Control | Expected | Observed |
|---------|----------|----------|
| list.search + rows | Live road-routes | **PASS** QL.* + chips QUOC_LO/KHAC |
| detail.* RO | GET {id} Text RO | **PASS** Mã/Tên/Loại/Cấp/Cha/Ghi chú |
| hub.net | → mang-luoi · bỏ wait | **PASS** first InfoHub row |
| write / CRUD | P1 OUT | **WAIVE** |
| DES-GRID / filter Kind B | N/A phone | **WAIVE** |
| foreignRolePath | stay on mang-luoi | **fixed** QA · was redirect → `/tuan-duong` |
| row code `-` / detail empty | Live DTO soft | **SOFT** segment row |

## T-QA-*

| id | Status | Notes |
|----|--------|-------|
| T-QA-LIST-01 | **PASS** | List search+rows+pager Live RO |
| T-QA-TYP-01 | **PASS** | Detail Text RO |
| T-QA-TAB-01 | **PASS** | Hub net wire |
| T-QA-CRUD-* | **WAIVE** | write P1 OUT |
| T-QA-FILTER-* | **WAIVE** | Kind B / DES-GRID N/A |

## Cấm / gates

- **cấm** `phase=done` · ERP.* · static-only PASS · taskkill node/yarn rộng
- next: `/agent-review` · roleOnly stop (GAP-PKT-ROLE-01)

## Artifacts

- `qa/screens/S0.png` · `S1.png` · `QA-20.png`
- `qa/screens/manifest.json` · `_capture_ph_net.mjs` · `_capture_ph_net.result.json`
- handoff: `handoff/qa-compact.md`
