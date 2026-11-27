# QA scenarios — web-rmms-ph-plan-z2-sudden

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z2-sudden` |
| packKind | `list` |
| changeScope | `edit_page` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:fd06d5555abc2d10849a6ec48e4a9bc7647e2d82be59a9959476df5d45ee86d1` |
| method | `e2e runtime · docker + start:std reuse + yarn e2e-qa --skip-start` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z2-sudden` |
| productRoute | `/cuc/ke-hoach?focus=planZone2Sudden` (hub-focus stub) |
| verdict | **FAIL** |
| writtenAt | `2026-11-14T02:58:00.000Z` |
| taskId | `task_374c13f0` |

## Scope

- Hub placeholder P1 · 1 nút `planZone2`×`planEmergency` · **giữ** «Chưa có màn hình.» · **cấm** Nav list
- Alias `/web-rmms-ph-plan-z2-sudden` → `/cuc/ke-hoach?focus=planZone2Sudden`
- Live GET/Write: **none** · DES-GRID / filterBar: **N/A**
- Zones: PH-00 · PH-HUB · PH-STD · PH-AUTH · PH-LIST deferred

## Runtime evidence

| Step | Result |
|------|--------|
| docker compose up -d (`Linm.RMMS.WebService`) | **PASS** · postgres/api/bff/mobile-bff healthy · api `:5111` · bff `:5201` · mobile-bff `:5202` |
| yarn start:std (`:9301`) | **PASS** · webpack LISTENING PID 25332 · root/alias HTTP 200 · **no** kill worker (**GAP-QA-E2E-KILL-01**) |
| yarn e2e-qa S0,S1,QA-20 `--skip-start` | CLI `ok:false` · S0=`GAP-QA-E2E-BLANK-01` · S1/QA-20 CLI PASS ≠ visual |
| Login | `e2e login source=env user_set=true` |
| Visual gate | PNG Read ACL deny → Pillow size/hash + Playwright body text probe |

## Scenario / Expect / Actual

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| S0 | Cán bộ mở alias → hub-focus `/cuc/ke-hoach?focus=planZone2Sudden` | Title «Kế hoạch bảo trì» · planZone2 expanded · planEmergency «Sửa chữa đột xuất» + «Chưa có màn hình.» · **không** list khu-2 | Splash/blank gray (CLI BLANK-01 · 13479 B) · **≠** hub | **FAIL** | ![S0](screens/S0.png) |
| S1 | Reload/goto mfeStdUrl sau login | Cùng hub placeholder · Zone2×sudden | UI **Tuần đường** + «Ghim vị trí» · path `/m/tuan-duong` · **sai feature** | **FAIL** | ![S1](screens/S1.png) |
| QA-20 | Harness goto `{url}/new` | Pack RO / hub stub · không form create · không crash blank | App **404** «Trang `/web-rmms-ph-plan-z2-sudden/new` không tồn tại» · UX handled | **FAIL** | ![QA-20](screens/QA-20.png) |

## Visual gate (HARD)

| Check | Result |
|-------|--------|
| Read PNG / pixel compare (not CLI-only) | **done** · Pillow + Playwright text (PNG Read ACL deny) |
| Overlay đỏ / crash text | none |
| PNG đen / blank | S0 **FAIL** blank/splash (nearBlack=0 · flat gray) · S1/QA-20 non-black |
| DUP bytes | **PASS** (3 distinct SHA256) |
| Design / feature / end-user | **FAIL** — S0≠hub · S1≠PH-HUB Zone2×sudden · QA-20=/new N/A |
| UTF-8 mojibake | none on visible patrol/404 labels |
| Demo badge CREATE / Cổng dân | none |

## Probe (auth / route — supplemental)

- Guest alias → `/m/dang-nhap?next=%2Fcuc%2Fke-hoach%3Ffocus%3DplanZone2Sudden` (**wiring next= OK**)
- Post-login `goto` alias **hoặc** `/cuc/ke-hoach?focus=planZone2Sudden` → **`/m/tuan-duong`** · không «Sửa chữa đột xuất» / «Chưa có màn hình.» / `data-placeholder=1`
- **cấm** = visual S0/S1 PASS

## T-QA-*

| id | Result | notes |
|----|--------|-------|
| T-QA-HUB-01 | **FAIL** | S0 blank · S1 = Tuần đường · không hub planZone2×planEmergency |
| T-QA-TYP-01 | **FAIL** | không capture hub typography |
| T-QA-TAB-01 | **FAIL** | Zone2 expand / sudden focus không thấy |
| T-QA-LIST-* / T-QA-FILTER-* / T-QA-CRUD / T-QA-FORM | **N/A** | list/write deferred P1 |
| T-QA-VI-ENC-01 | **N/A** | hub labels không xuất hiện trên S0/S1 |

## GAP

| ID | Severity | Note |
|----|----------|------|
| GAP-QA-E2E-BLANK-01 | P0 | S0 splash/blank · harness shot quá sớm / không chờ hub |
| GAP-QA-E2E-VIS-01 | P0 | CLI S1/QA-20 PASS ≠ visual Aligned |
| GAP-QA-FEAT-01 | P0 | S1 = Tuần đường (`/m/tuan-duong`), không hub `web-rmms-ph-plan-z2-sudden` |
| GAP-QA-DESIGN-01 | P0 | S0/S1 lệch zones PH-HUB / prototype |
| GAP-QA-ENDUSER-01 | P0 | không thấy «Sửa chữa đột xuất» placeholder Zone2 |
| GAP-QA-ROUTE-01 | P0 | post-login alias **và** `/cuc/ke-hoach?focus=planZone2Sudden` → `/m/tuan-duong` |
| GAP-QA-QA20-RO | P2 | pack RO/hub stub không `/new` · harness vẫn capture → 404 |
| GAP-PH-WORKTYPE / ZONE / LIST-API / DOMAIN-MAP | debt | Live list deferred · không invent |

## DoR / handoff

- **cấm** `phase=done` · **cấm** completed
- STATUS → `blocked` · queue **`failed`** → board **`qa_fail_rollback`**
- **cấm** QA tự sửa FE/BE trong role này
- next: Dev `qa_fix_plan` sau Approve rollback

## Screens path

`D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-sudden/qa/screens/{S0,S1,QA-20}.png`
