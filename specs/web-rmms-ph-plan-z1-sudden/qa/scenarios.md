# QA scenarios — web-rmms-ph-plan-z1-sudden

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z1-sudden` |
| packKind | `list` |
| changeScope | `edit_page` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:9478aa554eecf8f85407c6afdb1b7732a547870c0d4f2b1c738b0efa0858b359` |
| method | `e2e runtime · docker + start:std reuse + yarn e2e-qa --skip-start` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z1-sudden` |
| productRoute | `/cuc/ke-hoach?focus=planEmergency` (hub-focus stub) |
| verdict | **FAIL** |
| writtenAt | `2026-11-14T01:50:00.000Z` |
| taskId | `task_c831ab7c` |

## Scope

- Hub placeholder P1 · 1 nút `planZone1`×`planEmergency` · **giữ** «Chưa có màn hình.» · **cấm** Nav list
- Alias `/web-rmms-ph-plan-z1-sudden` → `/cuc/ke-hoach?focus=planEmergency`
- Live GET/Write: **none** · DES-GRID / filterBar: **N/A**
- Zones: PH-00 · PH-HUB · PH-STD · PH-AUTH · PH-LIST deferred

## Runtime evidence

| Step | Result |
|------|--------|
| docker compose up -d (`Linm.RMMS.WebService`) | **PASS** · postgres/api/bff healthy · api `:5111` · bff `:5201` · mobile-bff `:5202` |
| yarn start:std (`:9301`) | **PASS** · webpack already LISTENING PID 25332 · **no** kill worker (**GAP-QA-E2E-KILL-01**) |
| yarn e2e-qa S0,S1,QA-20 `--skip-start` | CLI `ok:true` — **≠** visual Aligned |
| Login | `e2e login source=env user_set=true` |
| Visual gate | Pillow peer-diff + Playwright body text probe (PNG Read ACL deny) |

## Scenario / Expect / Actual

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| S0 | Cán bộ mở alias → hub-focus `/cuc/ke-hoach?focus=planEmergency` | Title «Kế hoạch bảo trì» · planZone1 expanded · planEmergency «Sửa chữa đột xuất» + «Chưa có màn hình.» · **không** list khu-1 | Land `/m/tuan-duong` · UI **Tuần đường** + «Ghim vị trí» · **sai feature** · peer ≈ periodic S0 (diffCells≈236) | **FAIL** | ![S0](screens/S0.png) |
| S1 | Reload/goto mfeStdUrl sau login | Cùng hub placeholder · Zone1×emergency | Cùng patrol shell `/m/tuan-duong` · **không** hub orange placeholder · **≠** peer routine S1 hub | **FAIL** | ![S1](screens/S1.png) |
| QA-20 | Harness goto `{url}/new` | Pack RO / hub stub · không form create · không crash blank | App **404** «Trang `/web-rmms-ph-plan-z1-sudden/new` không tồn tại» · UX handled · pack RO N/A create | **FAIL** | ![QA-20](screens/QA-20.png) |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG / pixel compare (not CLI-only) | **done** · PNG Read tool ACL deny → Pillow + peer-screen diff + Playwright text |
| Overlay đỏ / crash text | none (S0/S1) · QA-20 = app 404 |
| PNG đen / blank | **PASS** (S0 67125 · S1 66404 · QA-20 26562 · nearBlack=0) |
| DUP bytes | **PASS** (3 distinct SHA256) |
| Design / feature / end-user | **FAIL** — S0/S1 ≠ PH-HUB · không thấy «Sửa chữa đột xuất» |
| UTF-8 mojibake | n/a on fail captures (patrol labels OK) |
| Demo badge CREATE / Cổng dân | none observed on S0/S1 heuristics |

## Probe (auth route — supplemental)

- Guest `goto` alias → login/next wiring checked via harness login env · post-login land **≠** hub-focus (→ `/m/tuan-duong`) · **không** = visual S0 PASS

## T-QA-*

| id | Result | notes |
|----|--------|-------|
| T-QA-HUB-01 | **FAIL** | S0/S1 = Tuần đường · không hub planEmergency |
| T-QA-TYP-01 | **FAIL** | không capture hub typography |
| T-QA-TAB-01 | **FAIL** | không Zone1×emergency focus trên S0/S1 |
| T-QA-LIST-* / T-QA-FILTER-* / T-QA-CRUD / T-QA-FORM | **N/A** | list/write deferred P1 |
| T-QA-VI-ENC-01 | **N/A** | hub labels không hiện trên fail captures |

## GAP

| ID | Severity | Note |
|----|----------|------|
| GAP-QA-E2E-VIS-01 | P0 | CLI PASS ≠ visual Aligned |
| GAP-QA-FEAT-01 | P0 | S0/S1 = Tuần đường (`/m/tuan-duong`), không `web-rmms-ph-plan-z1-sudden` hub |
| GAP-QA-DESIGN-01 | P0 | lệch zones PH-HUB / prototype |
| GAP-QA-ENDUSER-01 | P0 | không thấy «Sửa chữa đột xuất» placeholder |
| GAP-QA-QA20-RO | P2 | pack RO/hub stub không `/new` · harness vẫn capture → 404 |
| GAP-PH-WORKTYPE / ZONE / LIST-API / DOMAIN-MAP | debt | Live list deferred · không invent |

## DoR / handoff

- **cấm** `phase=done` · **cấm** completed
- STATUS → `blocked` · queue **`failed`** → board **`qa_fail_rollback`**
- **cấm** QA tự sửa FE/BE trong role này
- next: Dev `qa_fix_plan` sau Approve rollback

## Screens path

`D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z1-sudden/qa/screens/{S0,S1,QA-20}.png`
