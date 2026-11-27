# QA scenarios — web-rmms-ph-plan-z3-periodic

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z3-periodic` |
| packKind | `list` |
| changeScope | `edit_page` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:9c151ffb28b7557ed76db2dbc28dce62e11194081ceafc80aadf426e539e8c76` |
| method | `e2e runtime · start:std reuse + docker + yarn e2e-qa --skip-start` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z3-periodic` |
| productRoute | `/cuc/ke-hoach?focus=planZone3Periodic` (hub-focus stub) |
| verdict | **FAIL** |
| writtenAt | `2026-11-14T03:35:00.000Z` |
| taskId | `task_ad2f5751` |

## Scope

- Hub placeholder P1 · 1 nút `planZone3`×`planPeriodic` · **giữ** placeholder «Chưa có màn hình.» · **cấm** Nav list
- Alias `/web-rmms-ph-plan-z3-periodic` → `/cuc/ke-hoach?focus=planZone3Periodic`
- Live GET/Write: **none** · DES-GRID / filterBar: **N/A**
- Zones: PH-00 · PH-HUB · PH-STD · PH-AUTH · PH-LIST deferred

## Runtime evidence

| Step | Result |
|------|--------|
| docker compose up -d (`Linm.RMMS.WebService`) | **PASS** · postgres/api/bff healthy · api `:5111` · bff `:5201` · mobile-bff `:5202` listening |
| yarn start:std (`:9301`) | **PASS** · webpack serve already up (PID 25332) · root/alias HTTP 200 · **no** kill worker |
| yarn e2e-qa S0,S1,QA-20 | CLI `ok:false` · S0=`GAP-QA-E2E-BLANK-01` · S1/QA-20 CLI PASS ≠ visual |
| Login | `e2e login source=env user_set=true` |

## Scenario / Expect / Actual

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| S0 | Cán bộ mở alias → hub-focus `/cuc/ke-hoach?focus=planZone3Periodic` | Title «Kế hoạch bảo trì» · planZone3 expanded · planPeriodic «Sửa chữa định kỳ» + «Chưa có màn hình.» · **không** list khu-3 | Splash/blank loading (CLI `GAP-QA-E2E-BLANK-01`) · ~13KB near-flat gray + cyan center · **không** hub Zone3×periodic | **FAIL** | ![S0](screens/S0.png) |
| S1 | Reload/goto mfeStdUrl sau login | Cùng hub placeholder · Zone3×periodic | UI khác feature (peer class: Tuần đường / patrol land) · **không** «Sửa chữa định kỳ» | **FAIL** | ![S1](screens/S1.png) |
| QA-20 | Harness goto `{url}/new` | Pack RO / hub stub · không form create · không crash blank | App **404** «Trang `/web-rmms-ph-plan-z3-periodic/new` không tồn tại» · UX handled | **FAIL** | ![QA-20](screens/QA-20.png) |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| PNG evidence | screens/{S0,S1,QA-20}.png · sizes 13455 / 65998 / 26876 · 3 distinct SHA16 |
| Overlay đỏ / crash text | none |
| PNG đen / blank | S0 **FAIL** BLANK-01 (near-flat) · S1/QA-20 non-black |
| DUP bytes | **PASS** (3 distinct hashes) |
| Design / feature / end-user | **FAIL** — S0≠hub · S1≠PH-HUB Zone3×periodic · QA-20=/new N/A |
| UTF-8 mojibake | none on visible labels (QA-20 404 VN OK) |
| Demo badge CREATE / Cổng dân | none |

## T-QA-*

| id | Result | notes |
|----|--------|-------|
| T-QA-HUB-01 | **FAIL** | S0 blank · S1 ≠ hub planZone3×planPeriodic |
| T-QA-TYP-01 | **FAIL** | không capture được hub typography (wrong/blank page) |
| T-QA-TAB-01 | **FAIL** | Zone3 expand / periodic focus không thấy |
| T-QA-LIST-* / T-QA-FILTER-* / T-QA-CRUD / T-QA-FORM | **N/A** | list/write deferred P1 |
| T-QA-VI-ENC-01 | **N/A** | hub labels không xuất hiện trên S0/S1 |

## GAP

| ID | Severity | Note |
|----|----------|------|
| GAP-QA-E2E-BLANK-01 | P0 | S0 splash/blank · harness shot quá sớm / không chờ hub |
| GAP-QA-E2E-VIS-01 | P0 | CLI S1/QA-20 PASS ≠ visual Aligned |
| GAP-QA-FEAT-01 | P0 | S1 land ≠ hub `web-rmms-ph-plan-z3-periodic` |
| GAP-QA-DESIGN-01 | P0 | S0/S1 lệch zones PH-HUB / prototype |
| GAP-QA-ENDUSER-01 | P0 | không thấy «Sửa chữa định kỳ» placeholder Zone3 |
| GAP-QA-QA20-RO | P2 | pack RO/hub stub không `/new` · harness vẫn capture → 404 |
| GAP-PH-WORKTYPE / ZONE / LIST-API / DOMAIN-MAP | debt | Live list deferred · không invent |

## DoR / handoff

- **cấm** `phase=done` · **cấm** completed
- STATUS → `blocked` · queue **`failed`** → board **`qa_fail_rollback`**
- **cấm** QA tự sửa FE/BE trong role này
- next: Dev `qa_fix_plan` sau Approve rollback

## Full paths

- screens: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-periodic/qa/screens/`
- compact: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-periodic/handoff/qa-compact.md`
- STATUS: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-periodic/STATUS.md`
