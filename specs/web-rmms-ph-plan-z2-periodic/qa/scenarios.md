# QA scenarios — web-rmms-ph-plan-z2-periodic

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z2-periodic` |
| packKind | `list` |
| changeScope | `edit_page` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:84c0946aec529718b474b78e1543ebf5338afe19001a2815ed8af1ffe42804b3` |
| method | `e2e runtime · start:std reuse + docker + yarn e2e-qa --skip-start` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z2-periodic` |
| productRoute | `/cuc/ke-hoach?focus=planZone2Periodic` (hub-focus stub) |
| verdict | **FAIL** |
| writtenAt | `2026-11-14T02:30:00.000Z` |
| taskId | `task_8d4a1733` |

## Scope

- Hub placeholder P1 · 1 nút `planZone2`×`planPeriodic` · **giữ** placeholder «Chưa có màn hình.» · **cấm** Nav list
- Alias `/web-rmms-ph-plan-z2-periodic` → `/cuc/ke-hoach?focus=planZone2Periodic`
- Live GET/Write: **none** · DES-GRID / filterBar: **N/A**
- Zones: PH-00 · PH-HUB · PH-STD · PH-AUTH · PH-LIST deferred

## Runtime evidence

| Step | Result |
|------|--------|
| docker compose up -d (`Linm.RMMS.WebService`) | **PASS** · postgres/api/bff/mobile-bff healthy · api `:5111` · bff `:5201` · mobile-bff `:5202` |
| yarn start:std (`:9301`) | **PASS** · webpack serve already up (PID 25332) · root HTTP 200 · curl SPA 200 · **no** kill worker |
| yarn e2e-qa S0,S1,QA-20 | CLI `ok:false` · S0=`GAP-QA-E2E-BLANK-01` · S1/QA-20 CLI PASS ≠ visual |
| Login | `e2e login source=env user_set=true` |

## Scenario / Expect / Actual

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| S0 | Cán bộ mở alias → hub-focus `/cuc/ke-hoach?focus=planZone2Periodic` | Title «Kế hoạch bảo trì» · planZone2 expanded · planPeriodic «Sửa chữa định kỳ» + «Chưa có màn hình.» · **không** list khu-2 | Splash «Đang tải hệ thống...» + logo · **blank/loading** (CLI BLANK-01) | **FAIL** | ![S0](screens/S0.png) |
| S1 | Reload/goto mfeStdUrl sau login | Cùng hub placeholder · Zone2×periodic | UI **Tuần đường** + skeleton + «Ghim vị trí hiện tại» + bottom nav patrol · **sai feature** | **FAIL** | ![S1](screens/S1.png) |
| QA-20 | Harness goto `{url}/new` | Pack RO / hub stub · không form create · không crash blank | App **404** «Trang `/web-rmms-ph-plan-z2-periodic/new` không tồn tại» · UX handled | **FAIL** | ![QA-20](screens/QA-20.png) |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG (not CLI-only) | **done** |
| Overlay đỏ / crash text | none |
| PNG đen / blank | S0 **FAIL** blank-loading (13751 B · near-flat gray) · S1/QA-20 non-black |
| DUP bytes | **PASS** (3 distinct SHA256) |
| Design / feature / end-user | **FAIL** — S0≠hub · S1≠PH-HUB Zone2×periodic · QA-20=/new N/A |
| UTF-8 mojibake | none on visible labels |
| Demo badge CREATE / Cổng dân | none |

## T-QA-*

| id | Result | notes |
|----|--------|-------|
| T-QA-HUB-01 | **FAIL** | S0 splash · S1 = Tuần đường · không hub planZone2×planPeriodic |
| T-QA-TYP-01 | **FAIL** | không capture được hub typography (wrong/blank page) |
| T-QA-TAB-01 | **FAIL** | Zone2 expand / periodic focus không thấy |
| T-QA-LIST-* / T-QA-FILTER-* / T-QA-CRUD / T-QA-FORM | **N/A** | list/write deferred P1 |
| T-QA-VI-ENC-01 | **N/A** | hub labels không xuất hiện trên S0/S1 |

## GAP

| ID | Severity | Note |
|----|----------|------|
| GAP-QA-E2E-BLANK-01 | P0 | S0 splash «Đang tải hệ thống...» · harness shot quá sớm / không chờ hub |
| GAP-QA-E2E-VIS-01 | P0 | CLI S1/QA-20 PASS ≠ visual Aligned |
| GAP-QA-FEAT-01 | P0 | S1 = Tuần đường, không phải hub `web-rmms-ph-plan-z2-periodic` |
| GAP-QA-DESIGN-01 | P0 | S0/S1 lệch zones PH-HUB / prototype |
| GAP-QA-ENDUSER-01 | P0 | không thấy «Sửa chữa định kỳ» placeholder Zone2 |
| GAP-QA-QA20-RO | P2 | pack RO/hub stub không `/new` · harness vẫn capture → 404 |
| GAP-PH-WORKTYPE / ZONE / LIST-API / DOMAIN-MAP | debt | Live list deferred · không invent |

## DoR / handoff

- **cấm** `phase=done` · **cấm** completed
- STATUS → `blocked` · queue **`failed`** → board **`qa_fail_rollback`**
- **cấm** QA tự sửa FE/BE trong role này
- next: Dev `qa_fix_plan` sau Approve rollback

## Screens path

`D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-periodic/qa/screens/{S0,S1,QA-20}.png`
