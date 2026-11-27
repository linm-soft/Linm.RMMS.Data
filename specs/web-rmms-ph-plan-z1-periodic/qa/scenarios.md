# QA scenarios — web-rmms-ph-plan-z1-periodic

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z1-periodic` |
| packKind | `list` |
| changeScope | `edit_page` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:b801602bc5f1d7536621cc6fd7cfd644509387ff150428705601c9b1fbc818ca` |
| method | `e2e runtime · docker + start:std reuse + yarn e2e-qa --skip-start` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z1-periodic` |
| productRoute | `/cuc/ke-hoach?focus=planPeriodic` (hub-focus stub) |
| verdict | **FAIL** |
| writtenAt | `2026-11-14T01:25:00.000Z` |
| taskId | `task_57b7185c` |

## Scope

- Hub placeholder P1 · 1 nút `planZone1`×`planPeriodic` · **giữ** «Chưa có màn hình.» · **cấm** Nav list
- Alias `/web-rmms-ph-plan-z1-periodic` → `/cuc/ke-hoach?focus=planPeriodic`
- Live GET/Write: **none** · DES-GRID / filterBar: **N/A**
- Zones: PH-00 · PH-HUB · PH-STD · PH-AUTH · PH-LIST deferred

## Runtime evidence

| Step | Result |
|------|--------|
| docker compose up -d (`Linm.RMMS.WebService`) | **PASS** · postgres/api/bff healthy · api `:5111` |
| yarn start:std (`:9301`) | **PASS** · webpack already LISTENING PID 25332 · **no** kill worker (**GAP-QA-E2E-KILL-01**) |
| yarn e2e-qa S0,S1,QA-20 `--skip-start` | CLI `ok:true` — **≠** visual Aligned |
| Login | `e2e login source=env user_set=true` |

## Scenario / Expect / Actual

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| S0 | Cán bộ mở alias → hub-focus `/cuc/ke-hoach?focus=planPeriodic` | Title «Kế hoạch bảo trì» · planZone1 expanded · planPeriodic «Sửa chữa định kỳ» + «Chưa có màn hình.» · **không** list khu-1 | Pixel ≈ peer `web-rmms-ph-plan-z1-routine` S0 (diffCells≈0) = UI **Tuần đường** / patrol shell · **sai feature** | **FAIL** | ![S0](screens/S0.png) |
| S1 | Reload/goto mfeStdUrl sau login | Cùng hub placeholder · Zone1×periodic | Color/heuristics ≈ S0 (patrol) · **không** hub orange placeholder · **≠** peer routine S1 hub | **FAIL** | ![S1](screens/S1.png) |
| QA-20 | Harness goto `{url}/new` | Pack RO / hub stub · không form create · không crash blank | App **404** «Trang `/web-rmms-ph-plan-z1-periodic/new` không tồn tại» · UX handled · pack RO N/A create | **FAIL** | ![QA-20](screens/QA-20.png) |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG / pixel compare (not CLI-only) | **done** · PNG Read tool ACL deny → Pillow + peer-screen diff |
| Overlay đỏ / crash text | none (S0/S1) · QA-20 = app 404 |
| PNG đen / blank | **PASS** (S0 67423 · S1 67150 · QA-20 26838 · nearBlack=0) |
| DUP bytes | **PASS** (3 distinct SHA256) |
| Design / feature / end-user | **FAIL** — S0/S1 ≠ PH-HUB · không thấy «Sửa chữa định kỳ» |
| UTF-8 mojibake | n/a on fail captures |
| Demo badge CREATE / Cổng dân | none observed on S0/S1 heuristics |

## Probe (auth route — supplemental)

- Guest `goto` alias → `/m/dang-nhap?next=%2Fcuc%2Fke-hoach%3Ffocus%3DplanPeriodic` · next wiring **OK** (không = visual S0 PASS)

## T-QA-*

| id | Result | notes |
|----|--------|-------|
| T-QA-HUB-01 | **FAIL** | S0/S1 = Tuần đường · không hub planPeriodic |
| T-QA-TYP-01 | **FAIL** | không capture hub typography |
| T-QA-TAB-01 | **FAIL** | không Zone1×periodic focus trên S0/S1 |
| T-QA-LIST-* / T-QA-FILTER-* / T-QA-CRUD / T-QA-FORM | **N/A** | list/write deferred P1 |
| T-QA-VI-ENC-01 | **N/A** | hub labels không hiện trên fail captures |

## GAP

| ID | Severity | Note |
|----|----------|------|
| GAP-QA-E2E-VIS-01 | P0 | CLI PASS ≠ visual Aligned |
| GAP-QA-FEAT-01 | P0 | S0/S1 = Tuần đường, không `web-rmms-ph-plan-z1-periodic` hub |
| GAP-QA-DESIGN-01 | P0 | lệch zones PH-HUB / prototype |
| GAP-QA-ENDUSER-01 | P0 | không thấy «Sửa chữa định kỳ» placeholder |
| GAP-QA-QA20-RO | P2 | pack RO/hub stub không `/new` · harness vẫn capture → 404 |
| GAP-PH-WORKTYPE / ZONE / LIST-API / DOMAIN-MAP | debt | Live list deferred · không invent |

## DoR / handoff

- **cấm** `phase=done` · **cấm** completed
- STATUS → `blocked` · queue **`failed`** → board **`qa_fail_rollback`**
- **cấm** QA tự sửa FE/BE trong role này
- next: Dev `qa_fix_plan` sau Approve rollback

## Screens path

`D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-periodic/qa/screens/{S0,S1,QA-20}.png`
