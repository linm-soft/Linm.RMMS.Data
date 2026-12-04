# QA scenarios — web-rmms-ph-plan-info

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-info` |
| packKind | `list` |
| changeScope | `edit_page` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55` |
| method | `e2e runtime · start:std + docker + yarn e2e-qa --skip-start` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-info` |
| verdict | **FAIL** |
| writtenAt | `2026-11-14T00:45:00.000Z` |
| taskId | `task_963da713` |

## Runtime evidence

| Step | Result |
|------|--------|
| docker compose up -d (`Linm.RMMS.WebService`) | postgres/api/bff healthy · api `:5111` · bff `:5201` · mobile-bff `:5202` |
| yarn start:std (`:9301`) | PASS (webpack serve · historyApiFallback) |
| Restart std | PID `12400` webpack-only freed · log in scenarios · **no** broad node kill |
| yarn e2e-qa S0,S1,QA-20 | CLI `ok:true` — **≠** visual |
| Login | `e2e login source=env user_set=true` |

## Scenario / Expect / Actual

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| S0 | Cán bộ mở alias → list Thông tin kế hoạch (PH-LIST) | Title/list plan-info · search · rows/empty · **không** Tuần đường | UI **Tuần đường** + skeleton + bottom nav patrol · **sai feature** | **FAIL** | ![S0](screens/S0.png) |
| S1 | Reload/goto mfeStdUrl sau login | Cùng list plan-info (PH-LIST) | Cùng màn Tuần đường skeleton · không list work-orders | **FAIL** | ![S1](screens/S1.png) |
| QA-20 | Harness goto `{url}/new` | Pack RO: không form create · **không** 404 crash UX nếu case N/A | **404** «Trang `/web-rmms-ph-plan-info/new` không tồn tại» | **FAIL** | ![QA-20](screens/QA-20.png) |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG (not CLI-only) | **done** |
| Overlay đỏ / crash text | none (S0/S1) · QA-20 = app 404 page |
| PNG đen / blank | **PASS** (S0 66445 · S1 67190 · QA-20 26418 · 1440×900) |
| DUP bytes | **PASS** (3 distinct SHA256) |
| Design / feature / end-user | **FAIL** — S0/S1 ≠ PH-LIST / prototype plan-info |
| UTF-8 mojibake | none on visible labels |
| Demo badge CREATE / Cổng dân | none on S0/S1 |

## T-QA-*

| id | Result | notes |
|----|--------|-------|
| T-QA-LIST-01 | **FAIL** | mfeStdUrl không ra list plan-info |
| T-QA-TYP-01 | blocked | không verify trên đúng page |
| T-QA-TAB-01 | blocked | không verify trên đúng page |
| T-QA-FILTER-01/02 | **N/A** | filterBar N/A (phone list) |
| T-QA-CRUD / T-QA-FORM-01 | **N/A** | write Out · RO Detail only · QA-20 `/new` harness mismatch |
| T-QA-VI-ENC-01 | PASS (partial) | labels Tuần đường UTF-8 OK · wrong page |

## GAP

| ID | Severity | Note |
|----|----------|------|
| GAP-QA-E2E-VIS-01 | P0 | CLI PASS ≠ visual Aligned |
| GAP-QA-FEAT-01 | P0 | S0/S1 = Tuần đường, không phải `web-rmms-ph-plan-info` list |
| GAP-QA-DESIGN-01 | P0 | lệch zones PH-LIST / prototype |
| GAP-QA-ENDUSER-01 | P0 | cán bộ không thấy Thông tin kế hoạch |
| GAP-QA-STD-ROUTE | P1 | STATUS `mfeStdUrl` thiếu `/m` basename (standalone shell `/m/…`) — cần Dev xác nhận alias mount |
| GAP-QA-QA20-RO | P2 | pack RO không có `/new` · harness vẫn capture `/new` → 404 |

## DoR / handoff

- **cấm** `phase=done` · **cấm** completed
- STATUS → `blocked` · queue **`failed`** → board **`qa_fail_rollback`**
- **cấm** QA tự sửa FE/BE trong role này
- next: Dev `qa_fix_plan` sau Approve rollback

## Screens path

`D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-info/qa/screens/{S0,S1,QA-20}.png`
