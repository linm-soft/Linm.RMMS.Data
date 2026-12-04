# Team lead — Task — phan-anh (Phản ánh hiện trường)

| Field | Value |
|-------|-------|
| feature | `phan-anh` |
| title | [Mobile] Phản ánh hiện trường |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO+Design+SA · native BY-URL sheet `#FR-REFLECT`/`FR-00` · **cấm** Kind A–G web / Grid / Report / invent tab / `mfeStdUrl` / bottom-sheet hub) |
| stack | `native_dual` |
| Feature Kind | **sheet** · `DES-MOB-FIELD-REFLECT` · `#FR-REFLECT` · BY-URL `/phan-anh` |
| route_confirm | **route_a** — Field hub → present/navigate `#FR-REFLECT` · pick → form → Create · PhotoRow → `anh-vi-tri` · **cấm** invent tab / deep-link web / `mfeStdUrl` · **≠** overwrite `field-reflect` / `van-de-moi` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/phan-anh` · **cấm** `yarn start:std` / `mfeStdUrl` / `yarn e2e-qa` web · **cấm** e2e ở TL |
| prior · data_analy | **confirmed** · `_data-analy/phan-anh-control-hint.md` · `phan-anh-bff-endpoints.md` · `phan-anh-action-tree.md` · `phan-anh-real-data.md` · contentHash `sha256:phan-anh-control-hint-20261120` · handoff `handoff/data_analy-compact.md` |
| prior · po | **confirmed** · `po/requirement.md` · `task_9933d542` · `handoff/po-compact.md` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · GAP-MOB-PA-DUAL-01 **closed** · `task_4b620702` · `handoff/design-compact.md` · design_confirm=approve |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `solution_confirm=approve` · GAP-MOB-PA-SESS/CHK/GIS/MEDIA **CLOSED** · Step 4b **N/A** · `task_5906bba9` · `handoff/sa-compact.md` · contentHash `sha256:phan-anh-sa-sol-20261120` |
| taskId | `task_9c2be964` |
| updatedAt | `2026-11-20T13:15:00.000Z` |
| thisAction | **Phản ánh hiện trường** only · pick TS → kind · checklist · PhotoRow(anh-vi-tri) · chainage · session · GPS · severity · desc → POST `incident/incidents` · **cấm** gộp `chup-hien-truong` / `camera-tuan` / feedback · **≠** overwrite peer `field-reflect` / `van-de-moi` |

**Cấm:** gộp sibling (`GAP-MOB-ACT-01/02`) · invent `api/v1/phan-anh*` / `PhanAnhController` · ERP.* · WebView HTML · `mfeStdUrl` · itemsOrDemo sessions · invent checklist CRUD · invent upload slug · fake GPS · `scaffold_new` · TL chạy Step 4b / migration / e2e / `yarn build` / `yarn start:std` · gộp iOS+Android 1 task id · overwrite `field-reflect` / `van-de-moi`.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · proxy catch-all · **T-BFF n/a** |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` · Incident + Patrol + Integration + Gis · File via peer · **cấm ERP.*** · Step 4b **N/A** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | `GET integration/asset-types` · `GET incident/checklist?assetTypeCode=` · `GET patrol/sessions` · `GET gis/streets/search` · `POST incident/incidents` · optional `POST incident/image-marks` · files/* via peer `anh-vi-tri` |
| kit | SheetTitle · Radio · AssetTypeGrid · PillSelect · TunnelCheck · PhotoRow · RouteChainage · ListRow RO · GpsBar · Select · Textarea · Checkbox · Primary · Modal GPS deny `DES-MOB-GPS-DENY` · leaveConfirm · Banner/Toast · map `ui/html-to-native-map.md` · kit_missing Design **approve** · **không** `T-KIT-*` ship riêng |
| scaffold | repos **đã có** — **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| peer | `field-reflect` **keep** · `anh-vi-tri` = shared_action PhotoRow · **cấm** delete/rename peer · feature slug BY-URL = `phan-anh` |
| Step 4b | **N/A** — reuse CreateIncidentRequest live · **cấm** TL `/new-endpoint` / `/database-migration` · T-BE n/a |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: **Field hub** → BY-URL `/phan-anh` → full screen `#FR-REFLECT`/`FR-00` `DES-MOB-FIELD-REFLECT` (packKind=`sheet` · **cấm** bottom-sheet). Flow: pick known/unknown → form → Primary **Tạo vấn đề**. PhotoRow `openCapture('photo-geo')` → peer `anh-vi-tri`. GPS deny → modal `DES-MOB-GPS-DENY`. Leave dirty → leaveConfirm. Offline Create queue. Shell Tab **giữ** · pack `tabs: none` (`GAP-TAB-01`). **Cấm** invent tab · **cấm** deep-link web / `mfeStdUrl` · **≠** overwrite `field-reflect` / `van-de-moi`. |
| route_b | — không dùng |
| route_c | — không dùng |

IA lock (design · ux-analy · SA): `(auth) → Field hub → /phan-anh (#FR-REFLECT) · pick → form → Create`. **Cấm** `TabView` / M3 `NavigationBar` thay shell.

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm` · `android_repo_confirm` · `route_confirm=route_a` · `kit_missing_confirm=approve` · `be_repo_confirm=rmms` · `2026-11-20T13:15:00.000Z`.

---

## Live gap (TL audit 2026-11-20)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#FR-REFLECT` · slug `phan-anh` | **DELTA** — ship/wire sheet BY-URL · pick+form · Create · GPS deny · offline | **T-IOS-PA** |
| Android `#FR-REFLECT` · slug `phan-anh` | **DELTA** — dual same · zones 1-1 proto | **T-AND-PA** |
| UseCases asset-types · checklist · sessions · gis · create | Client wire · empty/fail toast · **cấm** itemsOrDemo | **T-PA-IOS-02** / **T-PA-AND-02** (gộp T-IOS/T-AND) |
| PhotoRow → anh-vi-tri · MediaIds≤10 | Peer shared_action · **cấm** invent upload | **T-PA-IOS-03** / **T-PA-AND-03** |
| `POST incident/incidents` · image-marks | BFF proxy · App→Bff only · CreateIncidentRequest live | wire trong T-IOS/T-AND |
| Mobile.Bff proxy | catch-all đủ | **T-BFF n/a** |
| Schema / MIG | reuse live · Step 4b N/A | **T-BE-PA-MIG n/a** |
| Kit dual | Design kit_missing **approve** · map html-to-native | **T-KIT n/a** (ship trong screen) |
| Sibling field-reflect / van-de-moi / chup-hien-truong / camera-tuan | OUT overwrite / gộp | **cấm** |
| invent `phan-anh*` API / ERP.* | OUT | **cấm** P1 |

---

## Tasks

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT-PA | kit | — | **n/a** | — | Kit **đã map dual** · Design `kit_missing_confirm` **approve** — ship controls trong screen · **không** giao Dev kit pack riêng |
| **T-IOS-PA** | ios | SA · route_a | **pending** | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` packet · MVVM | Ship/wire `#FR-REFLECT` BY-URL `phan-anh` · pick→form→Create · UseCases · PhotoRow peer · GPS deny · offline queue · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · ghi `implement/ios.md` · covers T-PA-IOS-01…03 |
| **T-AND-PA** | android | SA · route_a · serial sau iOS preferred | **pending** | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · cùng ux packet | Same field/API/DoD dual · zones 1-1 (`GAP-MOB-PA-DUAL-01`) · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` · covers T-PA-AND-01…03 |
| **T-BE-PA** | be | — | **n/a** | — | Step 4b N/A · reuse CreateIncidentRequest · **cấm** invent path/DTO · **cấm** Step 4b / MIG |
| **T-BE-PA-MIG** | be | — | **n/a** | — | Step 4b **N/A** · **cấm** `/database-migration` · **cấm** invent `rmms_phan_anh` |
| T-BFF-PA | bff | — | **n/a** | — | proxy catch-all đủ · **cấm** `PhanAnhController` |
| T-QA-PA | qa | T-IOS-PA · T-AND-PA | pending | `/agent-qa-mobile` | AC slug `phan-anh` · `yarn e2e-qa-mobile` · live sim 6.9" + emulator · store PNG `qa/store/phan-anh` · **cấm** sibling in-scope · **cấm** `yarn e2e-qa` web |
| T-QA-TAB-01 | qa cite | Dev dual | pending | `/agent-qa-mobile` | Shell Tab **giữ** · pack `tabs: none` · Field hub active · **cấm** invent (`GAP-TAB-01`) |

**1 action = 1 feature.** **Cấm** gộp sibling vào task file này như in-scope implement. Serial Dev: iOS → Android · **cấm** 1 id gộp hai OS. T-BE **n/a** · **không** chặn P1 client (SA · Step 4b N/A).

### Sub-scope map (SA → Dev)

| SA / flow id | Covered by |
|--------------|------------|
| T-PA-IOS-01 Sheet FR-REFLECT pick+form wire | T-IOS-PA |
| T-PA-IOS-02 UseCases asset-types · checklist · sessions · gis · create · offline | T-IOS-PA |
| T-PA-IOS-03 PhotoRow → anh-vi-tri · MediaIds · GPS deny | T-IOS-PA |
| T-PA-AND-01..03 Mirror Android | T-AND-PA |
| T-PA-QA-01 Maestro dual | T-QA-PA |
| T-BE | **n/a** |

---

## T-IOS-PA — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-FIELD-REFLECT` · `DES-MOB-INC-KIND` · `DES-MOB-GPS-DENY` · `#FR-REFLECT` · `FR-00` · BY-URL `/phan-anh` |
| Pattern | **Full screen sheet** · frame proto 390×844 · map `ui/html-to-native-map.md` · **cấm** bottom-sheet |
| Peer | `field-reflect` keep · PhotoRow → `anh-vi-tri` · **cấm** delete peer · **≠** overwrite `van-de-moi` |

### UI (kit cite — `ui/html-to-native-map.md`)

| Field | Kit | Notes |
|-------|-----|-------|
| sheetTitle | SheetTitle | **Phản ánh hiện trường** · `#FR-REFLECT` |
| identify / assetGrid | Radio · AssetTypeGrid | `#sc-pick` · Đã/Chưa xác định · GET asset-types |
| kindPills | PillSelect | `#kindPills` · DES-MOB-INC-KIND |
| checklist | TunnelCheck | GET checklist?assetTypeCode= · **cấm** invent CRUD |
| photos / addPhoto | PhotoRow · Camera | → anh-vi-tri · MediaIds ≤10 |
| chainage | RouteChainage | GIS stamp hoặc manual |
| sessionStamp / assignee | ListRow RO | live sessions «Đang tuần» · empty/fail toast |
| gpsLock | GpsBar | chốt · deny → DES-MOB-GPS-DENY |
| severity | Select | mức độ |
| description | Textarea | mô tả |
| resolvedOnSite | Checkbox | Xử lý tại chỗ |
| btnCreate | PrimaryButton | POST incidents · offline queue |
| validationBanner | Banner | required / fail |
| gpsDeny | Modal | `DES-MOB-GPS-DENY` · **cấm** fake |
| leaveConfirm | Modal | dirty leave |

### Device / API AC (Dev DoD)

1. GPS chốt + deny modal · **cấm** fake coords
2. Camera/PhotoRow max 10 · peer anh-vi-tri · MediaIds bind
3. Sessions live-only · empty/fail toast · **cấm** itemsOrDemo (`GAP-MOB-PA-SESS-01`)
4. Checklist GET by assetTypeCode only (`GAP-MOB-PA-CHK-01`)
5. GIS streets/search stamp · fail → manual RouteChainage (`GAP-MOB-PA-GIS-01`)
6. Offline queue Create (+ optional image-marks) · **cấm** fake 200
7. JWT BFF Bearer · App→Bff only · **cấm** invent `phan-anh*` / ERP.*
8. Dual zones 1-1 proto · Field hub entry `/phan-anh`

### Out

- invent `phan-anh*` API · PhanAnhController · ERP.* · mfeStdUrl · checklist admin CRUD · invent upload · overwrite field-reflect / van-de-moi · Step 4b · itemsOrDemo

---

## T-AND-PA — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | same as iOS · dual 1-1 proto Android |
| Pattern | Full screen Compose · **cấm** invent Material3 alert · **cấm** bottom-sheet packKind |
| Peer | field-reflect keep · anh-vi-tri PhotoRow · slug `phan-anh` |
| DoD | Same AC/API as T-IOS-PA · `assembleDebug` PASS · `implement/android.md` |

---

## T-BE / T-BFF — n/a

| id | status | note |
|----|--------|------|
| T-BE-PA | **n/a** | Reuse CreateIncidentRequest · Step 4b N/A · **không** invent path |
| T-BE-PA-MIG | **n/a** | Step 4b **N/A** |
| T-BFF-PA | **n/a** | proxy catch-all · **cấm** PhanAnhController |

---

## Handoff next

1. `/agent-dev-ios` — **T-IOS-PA** (preferred first)
2. `/agent-dev-android` — **T-AND-PA**
3. `/agent-qa-mobile` — **T-QA-PA** · e2eQa queued · **cấm** e2e ở TL/Dev trừ QA

**roleOnly stop** · GAP-PKT-ROLE-01 · compact `handoff/team_lead-compact.md`.

---
<!-- Version meta: skillId=agent-tl-mobile skillVersion=2026.11.18.1 schemaVersion=1 contentHash=sha256:phan-anh-tl-sheet-20261120 -->
