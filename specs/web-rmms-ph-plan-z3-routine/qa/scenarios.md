# QA scenarios — web-rmms-ph-plan-z3-routine

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z3-routine` |
| packKind | `list` |
| changeScope | `edit_page` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:13148b7ce89971583069e65c9616ea7cddb1633755c59d6078a2aed009094bdb` |
| method | `e2e runtime · start:std reuse + docker + yarn e2e-qa --skip-start` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z3-routine` |
| productRoute | `/cuc/ke-hoach?focus=planZone3Routine` (hub-focus stub) |
| verdict | **FAIL** |
| writtenAt | `2026-11-14T03:25:00.000Z` |
| taskId | `task_1aafbdcb` |

## Scope

- Hub placeholder P1 · 1 nút `planZone3`×`planRoutine` · **giữ** placeholder «Chưa có màn hình.» · **cấm** Nav list
- Alias `/web-rmms-ph-plan-z3-routine` → `/cuc/ke-hoach?focus=planZone3Routine`
- Live GET/Write: **none** · DES-GRID / filterBar: **N/A**
- Zones: PH-00 · PH-HUB · PH-STD · PH-AUTH · PH-LIST deferred

## Runtime evidence

| Step | Result |
|------|--------|
| docker compose up -d (`Linm.RMMS.WebService`) | **PASS** · postgres/api/bff/mobile-bff healthy · api `:5111` · bff `:5201` · mobile-bff `:5202` |
| yarn start:std (`:9301`) | **PASS** · webpack serve reuse PID `25332` · Accept:text/html → 200 · **no** kill worker |
| yarn e2e-qa S0,S1,QA-20 `--skip-start` | CLI `ok:false` · S0=`GAP-QA-E2E-BLANK-01` · S1/QA-20 CLI PASS ≠ visual |
| Login | `e2e login source=env user_set=true` |

## Scenario / Expect / Actual

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| S0 | Cán bộ mở alias → hub-focus `/cuc/ke-hoach?focus=planZone3Routine` | Title «Kế hoạch bảo trì» · planZone3 expanded · planRoutine «Bảo dưỡng thường xuyên» + «Chưa có màn hình.» · **không** list khu-3 | Splash «Đang tải hệ thống...» + logo · harness `GAP-QA-E2E-BLANK-01` · **không** hub Zone3 | **FAIL** | ![S0](screens/S0.png) |
| S1 | Reload/goto mfeStdUrl sau login | Cùng hub placeholder · Zone3×routine | UI **Tuần đường** + skeleton + «Ghim vị trí hiện tại» + bottom nav patrol · **sai feature** | **FAIL** | ![S1](screens/S1.png) |
| QA-20 | Harness goto `{url}/new` | Pack RO / hub stub · không form create · không crash blank | App **404** «Trang `/web-rmms-ph-plan-z3-routine/new` không tồn tại» · UX handled | **FAIL** | ![QA-20](screens/QA-20.png) |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG (not CLI-only) | **done** |
| Overlay đỏ / crash text | none (S0 splash · S1 patrol) · QA-20 = app 404 page |
| PNG đen / blank | S0 **FAIL** harness blank/loading (13733B) · S1 66136 · QA-20 26652 non-black |
| DUP bytes | **PASS** (3 distinct SHA256) |
| Design / feature / end-user | **FAIL** — S0/S1 ≠ PH-HUB / prototype hub Zone3 |
| UTF-8 mojibake | none on visible labels (S1/QA-20) |
| Demo badge CREATE / Cổng dân | none |

## T-QA-*

| id | Result | notes |
|----|--------|-------|
| T-QA-HUB-01 | **FAIL** | S0 splash · S1 = Tuần đường · không hub planZone3×planRoutine |
| T-QA-TYP-01 | **FAIL** | không capture được hub typography (wrong/loading page) |
| T-QA-TAB-01 | **FAIL** | Zone3 expand / routine focus không thấy |
| T-QA-LIST-* / T-QA-FILTER-* / T-QA-CRUD / T-QA-FORM | **N/A** | list/write deferred P1 |
| T-QA-VI-ENC-01 | **N/A** | hub labels không xuất hiện trên S0/S1 |

## GAP

| ID | Severity | Note |
|----|----------|------|
| GAP-QA-E2E-BLANK-01 | P0 | S0 splash «Đang tải…» · harness blank |
| GAP-QA-E2E-VIS-01 | P0 | CLI S1/QA-20 PASS ≠ visual Aligned |
| GAP-QA-FEAT-01 | P0 | S1 = Tuần đường, không phải hub `web-rmms-ph-plan-z3-routine` |
| GAP-QA-DESIGN-01 | P0 | S0/S1 lệch zones PH-HUB / prototype |
| GAP-QA-ENDUSER-01 | P0 | không thấy «Bảo dưỡng thường xuyên» placeholder Zone3 |
| GAP-QA-QA20-RO | P2 | pack RO/hub stub không `/new` · harness vẫn capture → 404 |
| GAP-PH-WORKTYPE / ZONE / LIST-API / DOMAIN-MAP | debt | Live list deferred · không invent |

## DoR / handoff

- **cấm** `phase=done` · **cấm** completed
- STATUS → `blocked` · queue **`failed`** → board **`qa_fail_rollback`**
- **cấm** QA tự sửa FE/BE trong role này
- next: Dev `qa_fix_plan` sau Approve rollback

## Screens path

`D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z3-routine/qa/screens/{S0,S1,QA-20}.png`
