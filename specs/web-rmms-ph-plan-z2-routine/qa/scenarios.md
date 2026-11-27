# QA scenarios — web-rmms-ph-plan-z2-routine

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z2-routine` |
| packKind | `list` |
| changeScope | `edit_page` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:a5a4bf4a29f9f0e2feb670392823bcaf3a660dc0da9a3a28df66dc7089059d8f` |
| method | `e2e runtime · start:std reuse + docker + yarn e2e-qa --skip-start` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z2-routine` |
| productRoute | `/cuc/ke-hoach?focus=planZone2Routine` (hub-focus stub) |
| verdict | **FAIL** |
| writtenAt | `2026-11-14T02:08:00.000Z` |
| taskId | `task_19c61d63` |

## Scope

- Hub placeholder P1 · 1 nút `planZone2`×`planRoutine` · **giữ** placeholder «Chưa có màn hình.» · **cấm** Nav list
- Alias `/web-rmms-ph-plan-z2-routine` → `/cuc/ke-hoach?focus=planZone2Routine`
- Live GET/Write: **none** · DES-GRID / filterBar: **N/A**
- Zones: PH-00 · PH-HUB · PH-STD · PH-AUTH · PH-LIST deferred

## Runtime evidence

| Step | Result |
|------|--------|
| docker compose up -d (`Linm.RMMS.WebService`) | **PASS** · postgres/api/bff healthy · api `:5111` · bff `:5201` |
| yarn start:std (`:9301`) | **PASS** · webpack serve already up · root HTTP 200 · **no** kill worker |
| yarn e2e-qa S0,S1,QA-20 | CLI `ok:true` — **≠** visual |
| Login | `e2e login source=env user_set=true` |

## Scenario / Expect / Actual

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| S0 | Cán bộ mở alias → hub-focus `/cuc/ke-hoach?focus=planZone2Routine` | Title «Kế hoạch bảo trì» · planZone2 expanded · planRoutine «Bảo dưỡng thường xuyên» + «Chưa có màn hình.» · **không** list khu-2 | UI **Tuần đường** + skeleton + «Ghim vị trí hiện tại» + bottom nav patrol · **sai feature** | **FAIL** | ![S0](screens/S0.png) |
| S1 | Reload/goto mfeStdUrl sau login | Cùng hub placeholder · Zone2×routine | UI **Tuần đường** (cùng shell patrol) · **không** thấy hub Zone2×«Bảo dưỡng thường xuyên» | **FAIL** | ![S1](screens/S1.png) |
| QA-20 | Harness goto `{url}/new` | Pack RO / hub stub · không form create · không crash blank | App **404** «Trang `/web-rmms-ph-plan-z2-routine/new` không tồn tại» · UX handled | **FAIL** | ![QA-20](screens/QA-20.png) |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG (not CLI-only) | **done** |
| Overlay đỏ / crash text | none (S0/S1) · QA-20 = app 404 page |
| PNG đen / blank | **PASS** (S0 67254 · S1 67213 · QA-20 26652 · non-black) |
| DUP bytes | **PASS** (3 distinct SHA256) |
| Design / feature / end-user | **FAIL** — S0/S1 ≠ PH-HUB / prototype hub Zone2 |
| UTF-8 mojibake | none on visible labels |
| Demo badge CREATE / Cổng dân | none |

## T-QA-*

| id | Result | notes |
|----|--------|-------|
| T-QA-HUB-01 | **FAIL** | S0+S1 = Tuần đường · không hub planZone2×planRoutine |
| T-QA-TYP-01 | **FAIL** | không capture được hub typography (wrong page) |
| T-QA-TAB-01 | **FAIL** | Zone2 expand / routine focus không thấy |
| T-QA-LIST-* / T-QA-FILTER-* / T-QA-CRUD / T-QA-FORM | **N/A** | list/write deferred P1 |
| T-QA-VI-ENC-01 | **N/A** | hub labels không xuất hiện trên S0/S1 |

## GAP

| ID | Severity | Note |
|----|----------|------|
| GAP-QA-E2E-VIS-01 | P0 | CLI PASS ≠ visual Aligned (S0/S1) |
| GAP-QA-FEAT-01 | P0 | S0+S1 = Tuần đường, không phải hub `web-rmms-ph-plan-z2-routine` |
| GAP-QA-DESIGN-01 | P0 | S0/S1 lệch zones PH-HUB / prototype |
| GAP-QA-ENDUSER-01 | P0 | không thấy «Bảo dưỡng thường xuyên» placeholder Zone2 |
| GAP-QA-QA20-RO | P2 | pack RO/hub stub không `/new` · harness vẫn capture → 404 |
| GAP-PH-WORKTYPE / ZONE / LIST-API / DOMAIN-MAP | debt | Live list deferred · không invent |

## DoR / handoff

- **cấm** `phase=done` · **cấm** completed
- STATUS → `blocked` · queue **`failed`** → board **`qa_fail_rollback`**
- **cấm** QA tự sửa FE/BE trong role này
- next: Dev `qa_fix_plan` sau Approve rollback

## Screens path

`D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-routine/qa/screens/{S0,S1,QA-20}.png`
