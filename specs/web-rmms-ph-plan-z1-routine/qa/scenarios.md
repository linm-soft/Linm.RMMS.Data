# QA scenarios — web-rmms-ph-plan-z1-routine

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z1-routine` |
| packKind | `list` |
| changeScope | `edit_page` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:a10ee507a56d3bb47486f5cc7f76d73baf2c7ef7c55f67d10f0f6b8fb2f12aba` |
| method | `e2e runtime · start:std + docker + yarn e2e-qa --skip-start` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z1-routine` |
| productRoute | `/cuc/ke-hoach` (hub-focus stub) |
| verdict | **FAIL** |
| writtenAt | `2026-11-14T01:20:00.000Z` |
| taskId | `task_25ba54a3` |

## Scope

- Hub placeholder P1 · 1 nút `planZone1`×`planRoutine` · **giữ** placeholder «Chưa có màn hình.» · **cấm** Nav list
- Alias `/web-rmms-ph-plan-z1-routine` → `/cuc/ke-hoach`
- Live GET/Write: **none** · DES-GRID / filterBar: **N/A**
- Zones: PH-00 · PH-HUB · PH-STD · PH-AUTH · PH-LIST deferred

## Runtime evidence

| Step | Result |
|------|--------|
| docker compose up -d (`Linm.RMMS.WebService`) | **PASS** · postgres/api/bff healthy · api `:5111` · bff `:5201` |
| yarn start:std (`:9301`) | **PASS** · webpack serve already up (PID 25332) · **no** kill worker |
| yarn e2e-qa S0,S1,QA-20 | CLI `ok:true` — **≠** visual |
| Login | `e2e login source=env user_set=true` |

## Scenario / Expect / Actual

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| S0 | Cán bộ mở alias → hub-focus `/cuc/ke-hoach` | Title «Kế hoạch bảo trì» · planZone1 expanded · planRoutine «Bảo dưỡng thường xuyên» + «Chưa có màn hình.» · **không** list khu-1 | UI **Tuần đường** + skeleton + «Ghim vị trí» + bottom nav patrol · **sai feature** | **FAIL** | ![S0](screens/S0.png) |
| S1 | Reload/goto mfeStdUrl sau login | Cùng hub placeholder · Zone1×routine | Hub «Kế hoạch bảo trì» · Zone1 expanded · «Bảo dưỡng thường xuyên» + orange «Chưa có màn hình.» · siblings placeholder · **không** Nav list | **PASS** | ![S1](screens/S1.png) |
| QA-20 | Harness goto `{url}/new` | Pack RO / hub stub · không form create · không crash blank | App **404** «Trang `/web-rmms-ph-plan-z1-routine/new` không tồn tại» · UX handled | **FAIL** | ![QA-20](screens/QA-20.png) |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG (not CLI-only) | **done** |
| Overlay đỏ / crash text | none (S0/S1) · QA-20 = app 404 page |
| PNG đen / blank | **PASS** (S0 66441 · S1 61408 · QA-20 26628 · non-black) |
| DUP bytes | **PASS** (3 distinct SHA256) |
| Design / feature / end-user | **FAIL** — S0 ≠ PH-HUB / prototype hub |
| UTF-8 mojibake | none on S1 labels |
| Demo badge CREATE / Cổng dân | none on S1 |

## T-QA-*

| id | Result | notes |
|----|--------|-------|
| T-QA-HUB-01 | **FAIL** | S0 = Tuần đường · S1 = hub OK (placeholder giữ) |
| T-QA-TYP-01 | **PASS** (S1) | hub typography phone · title/accordion OK |
| T-QA-TAB-01 | **PASS** (S1) | Zone1 expand · routine row focus |
| T-QA-LIST-* / T-QA-FILTER-* / T-QA-CRUD / T-QA-FORM | **N/A** | list/write deferred P1 |
| T-QA-VI-ENC-01 | **PASS** (S1) | «Kế hoạch bảo trì» / «Bảo dưỡng thường xuyên» UTF-8 |

## GAP

| ID | Severity | Note |
|----|----------|------|
| GAP-QA-E2E-VIS-01 | P0 | CLI PASS ≠ visual Aligned (S0) |
| GAP-QA-FEAT-01 | P0 | S0 = Tuần đường, không phải hub `web-rmms-ph-plan-z1-routine` |
| GAP-QA-DESIGN-01 | P0 | S0 lệch zones PH-HUB / prototype |
| GAP-QA-ENDUSER-01 | P0 | lần mở đầu không thấy «Bảo dưỡng thường xuyên» placeholder |
| GAP-QA-QA20-RO | P2 | pack RO/hub stub không `/new` · harness vẫn capture → 404 |
| GAP-PH-WORKTYPE / ZONE / LIST-API / DOMAIN-MAP | debt | Live list deferred · không invent |

## DoR / handoff

- **cấm** `phase=done` · **cấm** completed
- STATUS → `blocked` · queue **`failed`** → board **`qa_fail_rollback`**
- **cấm** QA tự sửa FE/BE trong role này
- next: Dev `qa_fix_plan` sau Approve rollback

## Screens path

`D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-routine/qa/screens/{S0,S1,QA-20}.png`
