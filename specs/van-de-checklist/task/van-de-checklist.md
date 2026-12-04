# Team lead — Task — van-de-checklist (Mẫu kiểm tra)

| Field | Value |
|-------|-------|
| feature | `van-de-checklist` |
| title | [Mobile] Mẫu kiểm tra theo loại tài sản |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO+Design+SA · native BY-URL sheet `#incCfgPage`/`INC-CFG`/`DES-MOB-INC-CFG` · **cấm** Kind A–G / Grid / Report / invent tab / `mfeStdUrl` / bottom-sheet) |
| stack | `native_dual` |
| Feature Kind | **sheet** · `DES-MOB-INC-CFG` · `#incCfgPage` · BY-URL `/van-de/checklist` |
| route_confirm | **route_a** — van-de toolbar `btnChecklist` → present/navigate `#incCfgPage` · pick asset → tabs/lines CRUD → confirm → reload · back → van-de · **cấm** invent tab / deep-link web / `mfeStdUrl` · **≠** van-de-moi ticks / van-de list |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/van-de-checklist` · **cấm** `yarn start:std` / `mfeStdUrl` / `yarn e2e-qa` web · **cấm** e2e ở TL |
| prior · data_analy | **confirmed** · `_data-analy/van-de-checklist-*.md` · contentHash `sha256:van-de-checklist-ch-20261120` · bff `sha256:van-de-checklist-bff-20261120` · `handoff/data_analy-compact.md` · `task_39107987` |
| prior · po | **confirmed** · `po/requirement.md` · `task_f7f1aacb` · `handoff/po-compact.md` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · GAP-MOB-VDC-DUAL-01 **closed** · `task_7a656242` · `handoff/design-compact.md` · design_confirm=approve |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `solution_confirm=approve` · Step 4b **N/A** · DEL/WIRE/NAV/PICK/CAT → Dev · `task_9ee70359` · `handoff/sa-compact.md` · contentHash `sha256:van-de-checklist-sa-sol-20261120` |
| taskId | `task_ad587013` |
| updatedAt | `2026-11-20T09:40:00.000Z` |
| thisAction | **Admin mẫu checklist** only · pick loại TS → tabs/lines CRUD → confirm → reload · Admin delete gate · **cấm** gộp van-de-moi ticks / van-de list·create · **cấm** invent Kind A–G / Excel |

**Cấm:** gộp sibling (`GAP-MOB-ACT-01/02`) · invent `api/v1/van-de*` / `VanDeChecklistController` · ERP.* · WebView HTML · `mfeStdUrl` · fake asset-types / itemsOrDemo · invent Kind A–G · `scaffold_new` · TL chạy Step 4b / migration / e2e / `yarn build` / `yarn start:std` · gộp iOS+Android 1 task id · overwrite van-de / van-de-moi.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · proxy catch-all · **T-BFF n/a** |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm=rmms` · IncidentChecklist + AssetTypes · **cấm ERP.*** · Step 4b **N/A** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | `GET integration/asset-types` · `GET incident/checklist?assetTypeCode=` · `POST/PATCH/DELETE incident/checklist/tabs[/{id}]` · `POST/PATCH/DELETE incident/checklist/lines[/{id}]` |
| kit | LargeTitle/TopBar · search · ListRow · Segment · EditRow · confirm · banner · map `ui/html-to-native-map.md` · kit_missing Design **approve** · **không** `T-KIT-*` ship riêng |
| scaffold | repos **đã có** — **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| peer | `van-de` = parent entry · `van-de-moi` = GET checklist consumer **keep** · web-rmms-incident cite · **cấm** delete/rename peer · slug BY-URL = `van-de/checklist` |
| Step 4b | **N/A** — reuse live checklist + asset-types · **cấm** TL `/new-endpoint` / `/database-migration` · T-BE n/a |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: **van-de** toolbar `btnChecklist` → BY-URL `/van-de/checklist` → full screen `#incCfgPage`/`INC-CFG`/`DES-MOB-INC-CFG` (packKind=`sheet` · **cấm** bottom-sheet). Flow: search/pick asset-types → load checklist → tabs Segment (>1) · EditRow lines · draft add tab/line → `#checklist-confirm` Lưu/Xóa → reload GET. Admin: show delete · non-admin hide · DELETE 403 → `#errorBanner`. Offline soft banner · block write · **cấm** fake 200 / offline queue. Back → van-de. Shell Tab **giữ** · pack `tabs: none` (catalog Segment ≠ shell). **Cấm** invent tab · **cấm** `mfeStdUrl` · **≠** van-de-moi ticks UI. |
| route_b | — không dùng |
| route_c | — không dùng |

IA lock (design · ux-analy · SA): `(auth) → van-de → /van-de/checklist (#incCfgPage) · pick → catalog → CRUD → confirm → reload`. **Cấm** `TabView` / M3 `NavigationBar` thay shell.

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm` · `android_repo_confirm` · `route_confirm=route_a` · `kit_missing_confirm=approve` · `be_repo_confirm=rmms` · `2026-11-20T09:40:00.000Z`.

---

## Live gap (TL audit 2026-11-20)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#incCfgPage` · slug `van-de/checklist` | **DELTA** — ship/wire sheet BY-URL · pick+tabs/lines · confirm · Admin delete | **T-IOS-VDC** |
| Android `#incCfgPage` · slug `van-de/checklist` | **DELTA** — dual same · zones 1-1 proto | **T-AND-VDC** |
| UseCases asset-types · checklist GET + tabs/lines CRUD | Client wire · empty/fail/422/403 · **cấm** fake | **T-VDC-IOS-02** / **T-VDC-AND-02** (gộp T-IOS/T-AND) |
| Nav van-de btnChecklist · offline banner · replace toast stub | Entry + soft offline · **cấm** queue write | **T-VDC-IOS-03** / **T-VDC-AND-03** |
| Admin delete packageCode | hide non-admin · 403 banner (`GAP-MOB-VDC-DEL-01`) | wire trong T-IOS/T-AND |
| Mobile.Bff proxy | catch-all đủ | **T-BFF n/a** |
| Schema / MIG | reuse live · Step 4b N/A | **T-BE-VDC-MIG n/a** |
| Kit dual | Design kit_missing **approve** · map html-to-native | **T-KIT n/a** |
| Sibling van-de / van-de-moi ticks / invent van-de* / ERP.* | OUT overwrite / gộp / invent | **cấm** |

---

## Tasks

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT-VDC | kit | — | **n/a** | — | Kit **đã map dual** · Design `kit_missing_confirm` **approve** — ship controls trong screen · **không** giao Dev kit pack riêng |
| **T-IOS-VDC** | ios | SA · route_a | **pending** | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` packet · MVVM | Ship/wire `#incCfgPage` BY-URL `van-de/checklist` · pick→tabs/lines CRUD→confirm→reload · UseCases · Admin delete · offline soft · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · ghi `implement/ios.md` · covers T-VDC-IOS-01…03 |
| **T-AND-VDC** | android | SA · route_a · serial sau iOS preferred | **pending** | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · cùng ux packet | Same field/API/DoD dual · zones 1-1 (`GAP-MOB-VDC-DUAL-01`) · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` · covers T-VDC-AND-01…03 |
| **T-BE-VDC** | be | — | **n/a** | — | Step 4b N/A · reuse IncidentChecklist + AssetTypes · **cấm** invent path/DTO · **cấm** Step 4b / MIG |
| **T-BE-VDC-MIG** | be | — | **n/a** | — | Step 4b **N/A** · **cấm** `/database-migration` |
| T-BFF-VDC | bff | — | **n/a** | — | proxy catch-all đủ · **cấm** `VanDeChecklistController` |
| T-QA-VDC | qa | T-IOS-VDC · T-AND-VDC | pending | `/agent-qa-mobile` | AC slug `van-de-checklist` · `yarn e2e-qa-mobile` · live sim 6.9" + emulator · store PNG `qa/store/van-de-checklist` · proto `?empty=1`/`?fail=1`/`?admin=0` parity · **cấm** sibling in-scope · **cấm** `yarn e2e-qa` web |

**1 action = 1 feature.** **Cấm** gộp sibling vào task file này như in-scope implement. Serial Dev: iOS → Android · **cấm** 1 id gộp hai OS. T-BE **n/a** · **không** chặn P1 client (SA · Step 4b N/A).

### Sub-scope map (SA → Dev)

| SA / flow id | Covered by |
|--------------|------------|
| T-VDC-IOS-01 Sheet INC-CFG chrome · search/pick · tabs/lines UI · confirm | T-IOS-VDC |
| T-VDC-IOS-02 UseCases asset-types · checklist GET + tabs/lines CRUD · Admin delete gate | T-IOS-VDC |
| T-VDC-IOS-03 Nav from van-de · offline banner · empty/fail/403 · replace toast stub | T-IOS-VDC |
| T-VDC-AND-01..03 Mirror Android | T-AND-VDC |
| T-VDC-QA-01 Maestro dual | T-QA-VDC |
| T-BE | **n/a** |

---

## T-IOS-VDC — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-INC-CFG` · `INC-CFG` · `#incCfgPage` · `#assetSearch` · `#assetPickList` · `#tabs` · `#checklist` · `#checklist-confirm` · `#errorBanner` · `#btnAddTab` · `#btnAddLine` · BY-URL `/van-de/checklist` |
| Pattern | **Full screen sheet** · frame proto 390×844 · map `ui/html-to-native-map.md` · **cấm** bottom-sheet |
| Peer | `van-de` parent · `van-de-moi` GET consumer keep · **cấm** overwrite ticks UI |

### UI (kit cite — `ui/html-to-native-map.md`)

| Field | Kit | Notes |
|-------|-----|-------|
| sheetTitle | LargeTitle / TopBar | **Mẫu kiểm tra theo loại tài sản** · `#incCfgPage` owns chrome · back → van-de |
| assetSearch / assetPickRow | Text search · ListRow | `#assetSearch` · `#assetPickList` · GET asset-types · fold VN · **GAP-MOB-VDC-PICK-01** |
| tabs | Segment | `#tabs` · show when >1 · rename / show · **GAP-MOB-VDC-CAT-01** |
| checklist rows | EditRow | `#checklist` · show · name · up/down · sửa · Admin xóa |
| btnAddTab / btnAddLine | Secondary / Primary | `#btnAddTab` · `#btnAddLine` · draft |
| checklist-confirm | Confirm | `#checklist-confirm` · name + Lưu/Hủy · **cấm** system alert |
| delete | RowAction danger | Admin only · hide non-admin · **GAP-MOB-VDC-DEL-01** |
| errorBanner | Banner | `#errorBanner` · fail / 422 / 403 / offline soft |

### Device / API AC (Dev DoD)

1. GPS / Camera / Map **n/a**
2. Offline soft `#errorBanner` · block write · **cấm** fake 200 · **không** offline queue admin CRUD
3. JWT BFF Bearer · company headers · Admin packageCode → canDelete (`GAP-MOB-VDC-DEL-01`)
4. GET asset-types · fold VN · pick → load · **cấm** fake types (`GAP-MOB-VDC-PICK-01`)
5. GET checklist?assetTypeCode= · Segment >1 · EditRow CRUD · confirm · reload (`GAP-MOB-VDC-CAT-01`)
6. POST/PATCH/DELETE tabs·lines · empty/fail/422/403 banner (`GAP-MOB-VDC-WIRE-01`)
7. Entry van-de `btnChecklist` · back → van-de · BY-URL `/van-de/checklist` (`GAP-MOB-VDC-NAV-01`)
8. Dual zones 1-1 proto · App→Bff only · **cấm** invent `van-de*` / ERP.*

### Out

- invent `van-de*` API · VanDeChecklistController · ERP.* · mfeStdUrl · Kind A–G · Excel · van-de list / van-de-moi ticks UI · Step 4b · fake asset-types · system alert

---

## T-AND-VDC — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | same as iOS · dual 1-1 proto Android |
| Pattern | Full screen Compose · **cấm** invent Material3 alert · **cấm** bottom-sheet packKind |
| Peer | van-de parent · van-de-moi GET keep · slug `van-de/checklist` |
| DoD | Same AC/API as T-IOS-VDC · `assembleDebug` PASS · `implement/android.md` |

---

## T-BE / T-BFF — n/a

| id | status | note |
|----|--------|------|
| T-BE-VDC | **n/a** | Reuse IncidentChecklist + AssetTypes · Step 4b N/A · **không** invent path |
| T-BE-VDC-MIG | **n/a** | Step 4b **N/A** |
| T-BFF-VDC | **n/a** | proxy catch-all · **cấm** VanDeChecklistController |

---

## Handoff next

1. `/agent-dev-ios` — **T-IOS-VDC** (preferred first)
2. `/agent-dev-android` — **T-AND-VDC**
3. `/agent-qa-mobile` — **T-QA-VDC** · e2eQa queued · **cấm** e2e ở TL/Dev trừ QA

**roleOnly stop** · GAP-PKT-ROLE-01 · compact `handoff/team_lead-compact.md`.

---
<!-- Version meta: skillId=agent-tl-mobile skillVersion=2026.11.18.1 schemaVersion=1 contentHash=sha256:van-de-checklist-tl-sheet-20261120 -->
