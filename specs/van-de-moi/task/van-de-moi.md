# Team lead — Task — van-de-moi (Ghi sự cố)

| Field | Value |
|-------|-------|
| feature | `van-de-moi` |
| title | [Mobile] Ghi sự cố |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO+Design+SA · native BY-URL sheet `#INC-N`/`DES-MOB-INC-FORM` · **cấm** Kind A–G web / Grid / Report / invent tab / `mfeStdUrl` / bottom-sheet hub) |
| stack | `native_dual` |
| Feature Kind | **sheet** · `DES-MOB-INC-FORM` · `#INC-N` · BY-URL `/van-de/moi` |
| route_confirm | **route_a** — van-de FAB/banner · trang-chu quick → present/navigate `#INC-N` · pick → form → INC-CAP → Create · PhotoRow → `anh-vi-tri` · back → van-de · **cấm** invent tab / deep-link web / `mfeStdUrl` · **≠** overwrite `incident-create` / `phan-anh` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/van-de-moi` · **cấm** `yarn start:std` / `mfeStdUrl` / `yarn e2e-qa` web · **cấm** e2e ở TL |
| prior · data_analy | **confirmed** · `_data-analy/van-de-moi-control-hint.md` · `van-de-moi-bff-endpoints.md` · `van-de-moi-action-tree.md` · `van-de-moi-real-data.md` · contentHash `sha256:van-de-moi-control-hint-20261120` · handoff `handoff/data_analy-compact.md` |
| prior · po | **confirmed** · `po/requirement.md` · `task_4d4039b5` · `handoff/po-compact.md` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · GAP-MOB-VDM-DUAL-01 **closed** · `task_4eee0edd` · `handoff/design-compact.md` · design_confirm=approve |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `solution_confirm=approve` · GAP-MOB-VDM-SESS/CHK/GIS/CAP/CREATE **CLOSED** · Step 4b **N/A** · `task_df33c368` · `handoff/sa-compact.md` · contentHash `sha256:van-de-moi-sa-sol-20261120` |
| taskId | `task_09aa5295` |
| updatedAt | `2026-11-20T14:50:00.000Z` |
| thisAction | **Ghi sự cố** only · pick TS → kind · checklist · PhotoRow(anh-vi-tri) · chainage · session · GPS · severity · desc → POST `incident/incidents` · **cấm** gộp `chup-hien-truong` / `camera-tuan` / feedback · **≠** overwrite peer `incident-create` / `phan-anh` |

**Cấm:** gộp sibling (`GAP-MOB-ACT-01/02`) · invent `api/v1/van-de*` / `VanDeMoiController` · ERP.* · WebView HTML · `mfeStdUrl` · itemsOrDemo sessions · invent checklist CRUD · invent upload slug · fake GPS · `scaffold_new` · TL chạy Step 4b / migration / e2e / `yarn build` / `yarn start:std` · gộp iOS+Android 1 task id · overwrite `incident-create` / `phan-anh`.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · proxy catch-all · **T-BFF n/a** |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` · Incident + Patrol + Integration + Gis · File via peer · **cấm ERP.*** · Step 4b **N/A** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | `GET integration/asset-types` · `GET incident/checklist?assetTypeCode=` · `GET incident/incidents/init-data` · `GET patrol/sessions` · `GET gis/streets/search` · `POST incident/incidents` · optional `POST incident/image-marks` · files/* via peer `anh-vi-tri` |
| kit | SheetTitle · LargeTitle · Radio · AssetTypeGrid · PillSelect · TunnelCheck · PhotoRow · RouteChainage · ListRow RO · GpsBar · Select · Textarea · Checkbox · Primary · Modal GPS deny `DES-MOB-GPS-DENY` · leaveConfirm · Banner/Toast · map `ui/html-to-native-map.md` · kit_missing Design **approve** · **không** `T-KIT-*` ship riêng |
| scaffold | repos **đã có** — **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| peer | `incident-create` **keep** · `phan-anh` **keep** · `anh-vi-tri` = shared_action PhotoRow · **cấm** delete/rename peer · feature slug BY-URL = `van-de/moi` |
| Step 4b | **N/A** — reuse CreateIncidentRequest live · **cấm** TL `/new-endpoint` / `/database-migration` · T-BE n/a |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: **van-de** FAB/banner · **trang-chu** quick → BY-URL `/van-de/moi` → full screen `#INC-N`/`DES-MOB-INC-FORM` (packKind=`sheet` · **cấm** bottom-sheet). Flow: pick known/unknown → form → INC-CAP → Primary **Tạo vấn đề**. PhotoRow `openCapture('photo-geo')` → peer `anh-vi-tri`. GPS deny → modal `DES-MOB-GPS-DENY`. Leave dirty → leaveConfirm. Offline Create queue. Back → van-de. Shell Tab **giữ** · incident tab active · pack `tabs: none` (`GAP-TAB-01`). **Cấm** invent tab · **cấm** deep-link web / `mfeStdUrl` · **≠** overwrite `incident-create` / `phan-anh`. |
| route_b | — không dùng |
| route_c | — không dùng |

IA lock (design · ux-analy · SA): `(auth) → van-de|trang-chu → /van-de/moi (#INC-N) · pick → form → Create`. **Cấm** `TabView` / M3 `NavigationBar` thay shell.

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm` · `android_repo_confirm` · `route_confirm=route_a` · `kit_missing_confirm=approve` · `be_repo_confirm=rmms` · `2026-11-20T14:50:00.000Z`.

---

## Live gap (TL audit 2026-11-20)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#INC-N` · slug `van-de/moi` | **DELTA** — ship/wire sheet BY-URL · pick+form · Create · GPS deny · offline | **T-IOS-VDM** |
| Android `#INC-N` · slug `van-de/moi` | **DELTA** — dual same · zones 1-1 proto | **T-AND-VDM** |
| UseCases asset-types · checklist · sessions · gis · init-data · create | Client wire · empty/fail toast · **cấm** itemsOrDemo | **T-VDM-IOS-02** / **T-VDM-AND-02** (gộp T-IOS/T-AND) |
| PhotoRow → anh-vi-tri · MediaIds≤10 | Peer shared_action · **cấm** invent upload | **T-VDM-IOS-03** / **T-VDM-AND-03** |
| `POST incident/incidents` · image-marks | BFF proxy · App→Bff only · CreateIncidentRequest live | wire trong T-IOS/T-AND |
| Mobile.Bff proxy | catch-all đủ | **T-BFF n/a** |
| Schema / MIG | reuse live · Step 4b N/A | **T-BE-VDM-MIG n/a** |
| Kit dual | Design kit_missing **approve** · map html-to-native | **T-KIT n/a** (ship trong screen) |
| Sibling incident-create / phan-anh / chup-hien-truong / camera-tuan | OUT overwrite / gộp | **cấm** |
| invent `van-de*` API / ERP.* | OUT | **cấm** P1 |

---

## Tasks

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT-VDM | kit | — | **n/a** | — | Kit **đã map dual** · Design `kit_missing_confirm` **approve** — ship controls trong screen · **không** giao Dev kit pack riêng |
| **T-IOS-VDM** | ios | SA · route_a | **done** | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` packet · MVVM | Ship/wire `#INC-N` BY-URL `van-de/moi` · pick→form→Create · UseCases · PhotoRow peer · GPS deny · offline queue · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · ghi `implement/ios.md` · covers T-VDM-IOS-01…03 |
| **T-AND-VDM** | android | SA · route_a · serial sau iOS preferred | **done** | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · cùng ux packet | Same field/API/DoD dual · zones 1-1 (`GAP-MOB-VDM-DUAL-01`) · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` · covers T-VDM-AND-01…03 |
| **T-BE-VDM** | be | — | **n/a** | — | Step 4b N/A · reuse CreateIncidentRequest · **cấm** invent path/DTO · **cấm** Step 4b / MIG |
| **T-BE-VDM-MIG** | be | — | **n/a** | — | Step 4b **N/A** · **cấm** `/database-migration` · **cấm** invent `rmms_van_de_moi` |
| T-BFF-VDM | bff | — | **n/a** | — | proxy catch-all đủ · **cấm** `VanDeMoiController` |
| T-QA-VDM | qa | T-IOS-VDM · T-AND-VDM | pending | `/agent-qa-mobile` | AC slug `van-de-moi` · `yarn e2e-qa-mobile` · live sim 6.9" + emulator · store PNG `qa/store/van-de-moi` · **cấm** sibling in-scope · **cấm** `yarn e2e-qa` web |
| T-QA-TAB-01 | qa cite | Dev dual | pending | `/agent-qa-mobile` | Shell Tab **giữ** · pack `tabs: none` · incident tab active · **cấm** invent (`GAP-TAB-01`) |

**1 action = 1 feature.** **Cấm** gộp sibling vào task file này như in-scope implement. Serial Dev: iOS → Android · **cấm** 1 id gộp hai OS. T-BE **n/a** · **không** chặn P1 client (SA · Step 4b N/A).

### Sub-scope map (SA → Dev)

| SA / flow id | Covered by |
|--------------|------------|
| T-VDM-IOS-01 Sheet INC-N pick+form wire | T-IOS-VDM |
| T-VDM-IOS-02 UseCases asset-types · checklist · sessions · gis · init-data · create · offline | T-IOS-VDM |
| T-VDM-IOS-03 PhotoRow → anh-vi-tri · MediaIds · GPS deny · INC-CAP | T-IOS-VDM |
| T-VDM-AND-01..03 Mirror Android | T-AND-VDM |
| T-VDM-QA-01 Maestro dual | T-QA-VDM |
| T-BE | **n/a** |

---

## T-IOS-VDM — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-INC-FORM` · `DES-MOB-INC-KIND` · `DES-MOB-GPS-DENY` · `#INC-N` · `#sc-pick` · `#sc-form` · `#INC-CAP` · BY-URL `/van-de/moi` |
| Pattern | **Full screen sheet** · frame proto 390×844 · map `ui/html-to-native-map.md` · **cấm** bottom-sheet |
| Peer | `incident-create` / `phan-anh` keep · PhotoRow → `anh-vi-tri` · **cấm** delete peer |

### UI (kit cite — `ui/html-to-native-map.md`)

| Field | Kit | Notes |
|-------|-----|-------|
| pickTitle / formTitle | SheetTitle · LargeTitle | **Chọn loại tài sản** · **Ghi sự cố** · `#INC-N` owns chrome |
| identify / assetGrid | Radio · AssetTypeGrid | `#sc-pick` · Đã/Chưa xác định · GET asset-types |
| kindPills | PillSelect | `#kindPills` · DES-MOB-INC-KIND |
| checklist | TunnelCheck | GET checklist?assetTypeCode= · **cấm** invent CRUD |
| photos / INC-CAP | PhotoRow · Sheet | → anh-vi-tri · MediaIds ≤10 |
| chainage | RouteChainage | GIS stamp hoặc manual |
| sessionStamp / assignee | ListRow RO | live sessions · empty/fail toast |
| gpsLock | GpsBar | chốt · deny → DES-MOB-GPS-DENY |
| severity | Select | medium default |
| description | Textarea | mô tả |
| resolvedOnSite | Checkbox | Xử lý tại chỗ |
| btnCreate | PrimaryButton | POST incidents · offline queue |
| validationBanner | Banner | required / fail |
| gpsDeny | Modal | `DES-MOB-GPS-DENY` · **cấm** fake |
| leaveConfirm | Modal | dirty leave |

### Device / API AC (Dev DoD)

1. GPS chốt + deny modal · **cấm** fake coords
2. Camera/PhotoRow max 10 · peer anh-vi-tri · MediaIds bind (`GAP-MOB-VDM-CAP-01`)
3. Sessions live-only · empty/fail toast · **cấm** itemsOrDemo (`GAP-MOB-VDM-SESS-01`)
4. Checklist GET by assetTypeCode only (`GAP-MOB-VDM-CHK-01`)
5. GIS streets/search stamp · fail → manual RouteChainage (`GAP-MOB-VDM-GIS-01`)
6. Offline queue Create (+ optional image-marks) · **cấm** fake 200 (`GAP-MOB-VDM-CREATE-01`)
7. JWT BFF Bearer · App→Bff only · **cấm** invent `van-de*` / ERP.*
8. Dual zones 1-1 proto · entry van-de/trang-chu → `/van-de/moi` · back → van-de

### Out

- invent `van-de*` API · VanDeMoiController · ERP.* · mfeStdUrl · checklist admin CRUD · invent upload · overwrite incident-create / phan-anh · Step 4b · itemsOrDemo

---

## T-AND-VDM — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | same as iOS · dual 1-1 proto Android |
| Pattern | Full screen Compose · **cấm** invent Material3 alert · **cấm** bottom-sheet packKind |
| Peer | incident-create / phan-anh keep · anh-vi-tri PhotoRow · slug `van-de/moi` |
| DoD | Same AC/API as T-IOS-VDM · `assembleDebug` PASS · `implement/android.md` |

---

## T-BE / T-BFF — n/a

| id | status | note |
|----|--------|------|
| T-BE-VDM | **n/a** | Reuse CreateIncidentRequest · Step 4b N/A · **không** invent path |
| T-BE-VDM-MIG | **n/a** | Step 4b **N/A** |
| T-BFF-VDM | **n/a** | proxy catch-all · **cấm** VanDeMoiController |

---

## Handoff next

1. `/agent-dev-ios` — **T-IOS-VDM** (preferred first)
2. `/agent-dev-android` — **T-AND-VDM**
3. `/agent-qa-mobile` — **T-QA-VDM** · e2eQa queued · **cấm** e2e ở TL/Dev trừ QA

**roleOnly stop** · GAP-PKT-ROLE-01 · compact `handoff/team_lead-compact.md`.

---
<!-- Version meta: skillId=agent-tl-mobile skillVersion=2026.11.18.1 schemaVersion=1 contentHash=sha256:van-de-moi-tl-sheet-20261120 -->
