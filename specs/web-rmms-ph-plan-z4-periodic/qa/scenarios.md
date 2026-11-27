# QA scenarios — web-rmms-ph-plan-z4-periodic

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z4-periodic` |
| packKind | `list` |
| changeScope | `edit_page` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:5dc960139f11500ae4cbe1b7fe66b98ff0ddb4d85a558bad5353bfb924357676` |
| method | `e2e runtime · start:std reuse + docker + yarn e2e-qa --skip-start` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z4-periodic` |
| productRoute | `/cuc/ke-hoach?focus=planZone4Periodic` (hub-focus stub) |
| verdict | **FAIL** |
| writtenAt | `2026-11-14T04:55:00.000Z` |
| taskId | `task_4638adea` |

## Scope

- Hub placeholder P1 · 1 nút `planZone4`×`planPeriodic` · **giữ** placeholder «Chưa có màn hình.» · **cấm** Nav list
- Alias `/web-rmms-ph-plan-z4-periodic` → `/cuc/ke-hoach?focus=planZone4Periodic`
- Live GET/Write: **none** · DES-GRID / filterBar: **N/A**
- Zones: PH-00 · PH-HUB · PH-STD · PH-AUTH · PH-LIST deferred

## Runtime evidence

| Step | Result |
|------|--------|
| docker compose up -d (`Linm.RMMS.WebService`) | **PASS** · postgres/api/bff/mobile-bff healthy · already up |
| yarn start:std (`:9301`) | **PASS** · webpack serve reuse PID 25332 · root HTTP 200 · **no** kill worker |
| yarn e2e-qa S0,S1,QA-20 | CLI `ok:true` · steps CLI PASS · **visual FAIL** (CLI ≠ visual) |
| Login | `e2e login source=env user_set=true` |

## Scenario / Expect / Actual

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| S0 | Cán bộ mở alias → hub-focus `/cuc/ke-hoach?focus=planZone4Periodic` | Title «Kế hoạch bảo trì» · planZone4 expanded · planPeriodic «Sửa chữa định kỳ» + «Chưa có màn hình.» · **không** list khu-4 | Land **Tuần đường** (patrol) · skeleton + «Ghim vị trí hiện tại» · **không** hub Zone4×periodic | **FAIL** | ![S0](screens/S0.png) |
| S1 | Reload/goto mfeStdUrl sau login | Cùng hub placeholder · Zone4×periodic | Cùng UI Tuần đường / patrol · **không** «Sửa chữa định kỳ» | **FAIL** | ![S1](screens/S1.png) |
| QA-20 | Harness goto `{url}/new` | Pack RO / hub stub · không form create · không crash blank | App **404** «Trang `/web-rmms-ph-plan-z4-periodic/new` không tồn tại» · UX handled | **FAIL** | ![QA-20](screens/QA-20.png) |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| PNG evidence | screens/{S0,S1,QA-20}.png · sizes 67200 / 67457 / 26874 · 3 distinct SHA16 |
| Overlay đỏ / crash text | none |
| PNG đen / blank | **PASS** (non-black · S0/S1 contentful) |
| DUP bytes | **PASS** (3 distinct hashes) |
| Design / feature / end-user | **FAIL** — S0/S1≠hub PH-HUB Zone4×periodic · QA-20=/new N/A |
| UTF-8 mojibake | none on visible labels (QA-20 404 VN OK) |
| Demo badge CREATE / Cổng dân | none |

## T-QA-*

| id | Result | notes |
|----|--------|-------|
| T-QA-HUB-01 | **FAIL** | S0/S1 land ≠ hub planZone4×planPeriodic |
| T-QA-TYP-01 | **FAIL** | không capture được hub typography (wrong page) |
| T-QA-TAB-01 | **FAIL** | Zone4 expand / periodic focus không thấy |
| T-QA-LIST-* / T-QA-FILTER-* / T-QA-CRUD / T-QA-FORM | **N/A** | list/write deferred P1 |
| T-QA-VI-ENC-01 | **N/A** | hub labels không xuất hiện trên S0/S1 |

## GAP

| ID | Severity | Note |
|----|----------|------|
| GAP-QA-E2E-VIS-01 | P0 | CLI S0/S1/QA-20 PASS ≠ visual Aligned |
| GAP-QA-FEAT-01 | P0 | S0/S1 land = Tuần đường ≠ hub `web-rmms-ph-plan-z4-periodic` |
| GAP-QA-DESIGN-01 | P0 | S0/S1 lệch zones PH-HUB / prototype |
| GAP-QA-ENDUSER-01 | P0 | không thấy «Sửa chữa định kỳ» placeholder Zone4 |
| GAP-QA-QA20-RO | P2 | pack RO/hub stub không `/new` · harness vẫn capture → 404 |
| GAP-PH-WORKTYPE / ZONE / LIST-API / DOMAIN-MAP | debt | Live list deferred · không invent |

## DoR / handoff

- **cấm** `phase=done` · **cấm** completed
- STATUS → `blocked` · queue **`failed`** → board **`qa_fail_rollback`**
- **cấm** QA tự sửa FE/BE trong role này
- next: Dev `qa_fix_plan` sau Approve rollback

## Full paths

- screens: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/qa/screens/`
- compact: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/handoff/qa-compact.md`
- STATUS: `D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z4-periodic/STATUS.md`
