# Team lead — Task — cuc-tuan-tuan-duong-detail (sheet RO · Chi tiết tuần đường)

| Field | Value |
|-------|-------|
| feature | `cuc-tuan-tuan-duong-detail` |
| title | [Mobile] [Cục tuần · Tuần đường] → Chi tiết tuần đường |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | **confirmed** |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO + Design + SA confirm · PH-10 · LinmDetailField hide-null · **cấm** Kind B / Report / FAB / export / edit / submit / map / check-in) |
| stack | `native_dual` |
| Feature Kind | **sheet RO** push `#sc-cuc-tuan-tuan-duong-detail` `DES-MOB-CTTDD` · zones NAV · FIELDS · EMPTY · LOADING · **cấm** Kind A–G web / Lin* grid / `mfeStdUrl` |
| thisAction | **Chi tiết tuần đường** `#sc-cuc-tuan-tuan-duong-detail` only · entry list `cuc-tuan-tuan-duong` row → push + session `Id` · GET `patrol/sessions/{id}` · bind hide-null · empty/retry · **cấm** gộp list / PatrolHistoryDetail / check-in / map / twin body (`GAP-MOB-ACT-01/02`) |
| route_confirm | **route_a** (autoApprove=ON) — list `#sc-cuc-tuan-tuan-duong` row → push detail + `Id` · Back → list · twin share page · pack `tabs: none` · shell Tab 5 **giữ** · **cấm** deep-link invent / `mfeStdUrl` |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **reuse** |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all proxy **live** · **cấm** invent DetailController / `api/v1/cuc-tuan-tuan-duong-detail` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Patrol · `PatrolSessionsController.GetById` · **cấm ERP.*** · Step 4b **N/A** |
| prior · data_analy | **confirmed** · `_data-analy/cuc-tuan-tuan-duong-detail-control-hint.md` · `…-bff-endpoints.md` · `…-real-data.md` · `…-action-tree.md` · `handoff/data_analy-compact.md` · `task_c1659201` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_97ef67b4` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · `handoff/design-compact.md` · `task_417dbc02` · design_confirm=approve · hashSkip |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `task_6db44fdc` · solution_confirm=approve · Step 4b **N/A** · T-BE **n/a** |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/cuc-tuan-tuan-duong-detail` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role TL |
| taskId | `task_ee2fd070` |
| contentHash | `sha256:a3daad73+cttd-detail-tl-sheet-ro-20261119` |
| priorContentHash | `sha256:a3daad73+cttd-detail-sa-20261119` |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| updatedAt | `2026-11-19T07:56:00.000Z` |

**Cấm:** gộp `#sc-patrol-history-detail` / PatrolHistoryDetail chrome / list search / twin body (`GAP-MOB-ACT-01/02/06`) · invent path / CRUD / export / check-in / plan-points / journal / book-sign / map · ERP.* · WebView HTML · `mfeStdUrl` · `UIAlert`/`AlertDialog` · raw `NavigationBar` / M3 bar / `TabView` · watermark Gói · fake 200 khi GET fail · demoItems / demo SSOT khi live OK · enqueue twin start (`GAP-MOB-ACT-06`) · `scaffold_new` / `/mobile-app-architecture` · Step 4b / migration · TL chạy e2e / `yarn build` / `yarn start:std` · implement native Write ở role TL · gộp iOS+Android 1 task id.

---

## AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse · host **OK** |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse · host **OK** |
| `be_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · Patrol · **cấm ERP.*** · Step 4b **N/A** |
| `route_confirm` | **route_a** — sheet owner detail · entry list row · không tab mới · không invent deep-link owner |
| `kit_missing_confirm` | **N/A** / **none** — TopBar / DetailField / EmptyChrome / Toast / Progress / Retry **đã map** · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — GetById **live** · Step 4b **N/A** |
| `T-BFF-*` | **reuse** / **no-op** — Mobile.Bff catch-all `patrol/*` **live** |
| `version_mismatch_action` | **recheck_new** — stamp TL `2026.11.18.1` · prior SA/Design hashes khớp |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: list `#sc-cuc-tuan-tuan-duong` row → **push** `#sc-cuc-tuan-tuan-duong-detail` `DES-MOB-CTTDD` + session `Id` (**thay** toast `cttd.toast.detailPending` / nav stub). Appear = GET `patrol/sessions/{id}` · bind fields hide-null · 404/null → EmptyChrome + back list · network fail → toast + EmptyChrome/retry · **cấm** fake 200 · **cấm** demo SSOT khi live OK · **cấm** check-ins nested / map. Back / leading → list · iOS label **Tuần đường** + chevron · Android icon-only OK. Twin `/hoat-dong/tuan/tuan-duong/:id` = **share cùng page** · slug `hoat-dong-tuan-tuan-duong-detail` **pending_confirm** · **cấm** fork UI · **cấm** auto start. Pack `tabs: none` · shell Tab 5 **giữ**. Deep link path `/cuc/tuan/tuan-duong/:id` (FeatureDeepLink đã parse sessionId) → open list + push detail khi Id có. |
| route_b / route_c | — không dùng |

IA lock:

```
(auth) → list #sc-cuc-tuan-tuan-duong · row → #sc-cuc-tuan-tuan-duong-detail + Id ← this pack
#sc-cuc-tuan-tuan-duong-detail → GET by id · LinmDetailField hide-null · empty/retry · back = list
Tab 5 shell giữ · pack tabs: none
```

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm` · `android_repo_confirm` · `be_repo_confirm` · `route_confirm=route_a` · `kit_missing_confirm=N/A` · `T-BE=n/a` · `version_mismatch_action=recheck_new` · `2026-11-19T07:56:00.000Z`.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all **live** |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` · DOMAIN Patrol · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | **chỉ** `GET patrol/sessions/{id}` Bearer · TZ get_only · XCO get_only · SHARE tenant_keep · **cấm** invent path · **cấm** list/write/check-in/export |
| kit | reuse map dual — `LinmTopBar` · `LinmDetailField` · `LinmEmptyChrome` · `LinmToast` · Progress · Retry Primary/Secondary · cite `ui/html-to-native-map.md` · typography label **13** / value **≥16** (`GAP-TYP-01`) · **không** `T-KIT-*` |
| entry | `reuse=cuc-tuan-tuan-duong` list row · **cấm** reimplement list |
| scaffold | repos **đã có** — **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| Step 4b | **N/A** — reuse GetById live · **không** `/new-endpoint` / `/database-migration` |

---

## Live gap (TL audit 2026-11-19)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-cuc-tuan-tuan-duong-detail` | **MISSING** — không `Presentation/Features/CucTuanTuanDuongDetail/*` | **T-IOS-CUC-TUAN-TUAN-DUONG-DETAIL** |
| Android `#sc-cuc-tuan-tuan-duong-detail` | **MISSING** — không `presentation/feature/cuctuantuanduongdetail/*` | **T-AND-CUC-TUAN-TUAN-DUONG-DETAIL** |
| Entry list row | iOS `AppRouter` `setOnOpenDetail` **stub** · Android toast `cttd.toast.detailPending` + stub · list `CucTuanTuanDuong` **live** | **T-IOS-CTTD-LIST-WIRE** + **T-AND-CTTD-LIST-WIRE** — thay stub → push + `Id` |
| `GET patrol/sessions/{id}` | BE PatrolSessionsController + BFF catch-all **live** · iOS `PatrolRepository.fetchSessionById` · Android `FetchPatrolSessionByIdUseCase` **live** | **reuse** Domain/Data · **cấm** invent path · **cấm** ship PatrolHistoryDetail chrome |
| `#sc-patrol-history-detail` PatrolHistoryDetail | **live** khác zone / copy / AC (timeline/check-ins) | **cấm gộp** · chỉ reuse Domain/Data GET · **cấm** ship HistoryDetail chrome |
| Twin `hoat-dong-tuan-tuan-duong-detail` | pending_confirm | **cấm** start (`GAP-MOB-ACT-06`) |
| BFF/BE GetById | live | **T-BE-*** = **n/a** · **T-BFF-*** = **reuse** · Step 4b **N/A** |
| Kit TopBar/DetailField/Empty/Toast | dual map Design | **reuse** · **cấm** `T-KIT-*` |
| Tab 5 shell | dưới home | **giữ** · pack `tabs: none` |

---

## Tasks (1 action = 1 feature)

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-CTTDD | kit | — | **n/a** | — | Kit sheet **đã map dual** · `kit_missing_confirm=N/A` — **không** giao Dev kit |
| **T-IOS-CTTD-LIST-WIRE** | ios | route_a · kit n/a | **pending** | `/agent-dev-ios` | `AppRouter` `cucTuanTuanDuongViewModel.setOnOpenDetail` stub → `showCucTuanTuanDuongDetail` / navigate push `#sc-cuc-tuan-tuan-duong-detail` + `Id` · deep link sessionId → open detail · **cấm** reimplement list |
| **T-IOS-CUC-TUAN-TUAN-DUONG-DETAIL** | ios | SA · Design · T-IOS-CTTD-LIST-WIRE | **pending** | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` packet · MVVM | Ship `Presentation/Features/CucTuanTuanDuongDetail/*` · GET by id · LinmDetailField hide-null · ICT dates · coverage `{n}%` · checkInCount only · empty/retry/loading · auth gate · typography 13/≥16 · offline error+retry · **cấm** CRUD/check-in/map/list · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · ghi `implement/ios.md` |
| **T-AND-CTTD-LIST-WIRE** | android | route_a · kit n/a | **pending** | `/agent-dev-android` | `CucTuanTuanDuongViewModel` row **bỏ toast** pending · nav `cuc-tuan-tuan-duong-detail/{id}` · wire MainTab/nav |
| **T-AND-CUC-TUAN-TUAN-DUONG-DETAIL** | android | SA · Design · T-AND-CTTD-LIST-WIRE · serial after iOS preferred | **pending** | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · cùng ux packet | Compose parity dual · `presentation/feature/cuctuantuanduongdetail/*` · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — GetById **live** · Step 4b **N/A** · **cấm invent** · **cấm ERP.*** |
| **T-BE-MIG** | be | — | **n/a** | — | **không** `/database-migration` |
| **T-BFF-01** | bff | — | **reuse** | — | catch-all `patrol/*` **live** · **cấm** invent DetailController |
| T-QA-TAB-01 | qa cite | Dev dual PASS | pending | `/agent-qa-mobile` | Shell Tab 5 **giữ** · pack `tabs: none` · **cấm** invent (`GAP-TAB-01`) |
| **T-QA-CUC-TUAN-TUAN-DUONG-DETAIL** | qa | T-IOS-CUC-TUAN-TUAN-DUONG-DETAIL · T-AND-CUC-TUAN-TUAN-DUONG-DETAIL | pending | `/agent-qa-mobile` | Maestro slug `cuc-tuan-tuan-duong-detail` only · `yarn e2e-qa-mobile` · store PNG · **chỉ** `/agent-qa*` |

### Deps

```
T-BE-API (n/a) → T-IOS-CTTD-LIST-WIRE → T-IOS-CUC-TUAN-TUAN-DUONG-DETAIL
                 → T-AND-CTTD-LIST-WIRE → T-AND-CUC-TUAN-TUAN-DUONG-DETAIL → T-QA-CUC-TUAN-TUAN-DUONG-DETAIL
```

Serial Dev: `/agent-dev-ios` (wire + detail cùng turn) → `/agent-dev-android` (wire + detail) · **cấm** 1 file task gộp hai nền · **cấm** enqueue twin.

---

## Source map (cite live paths)

### T-IOS-CTTD-LIST-WIRE + T-IOS-CUC-TUAN-TUAN-DUONG-DETAIL

| Area | Path |
|------|------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| Feature UI (NEW) | `Presentation/Features/CucTuanTuanDuongDetail/*` — `DES-MOB-CTTDD` · TopBar · LinmDetailField rows hide-null · EmptyChrome · Toast · Progress · **cấm** WebView HTML · **cấm** PatrolHistoryDetail chrome |
| Entry wire | `App/AppRouter.swift` — `cucTuanTuanDuongViewModel.setOnOpenDetail` **thay stub** → push detail + `Id` · list View/VM **giữ** |
| Deep link | `FeatureDeepLink.cucTuanTuanDuongSessionId` → open list + detail khi Id |
| HTTP | **reuse** `PatrolRepository.fetchSessionById` (+ use case nếu có) · **cấm** URLSession trong View · **cấm** invent path · **cấm** gọi check-ins/plan-points |
| DTO / Mapper | bind sheet fields từ session DTO / `PatrolHistoryDetail` entity **chỉ field inventory** · hide-null · ICT · coverage `%` · checkInCount only · **cấm** second API · **cấm** fork HistoryDetail UI |
| Copy | `LinmCopy` CTTDD keys VN SSOT Design · title **Chi tiết tuần đường** · back **Tuần đường** |
| DI | `App/AppContainer.swift` |
| ssot.zones | `DES-MOB-CTTDD` · `#sc-cuc-tuan-tuan-duong-detail` · data-testid=`cuc-tuan-tuan-duong-detail` |
| kit | cite `ui/html-to-native-map.md` · `#i-chevron-left` |
| BFF | `GET patrol/sessions/{id}` · **cấm** fake 200 |

### T-AND-CTTD-LIST-WIRE + T-AND-CUC-TUAN-TUAN-DUONG-DETAIL

| Area | Path |
|------|------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| Feature UI (NEW) | `presentation/feature/cuctuantuanduongdetail/*` — Compose parity |
| Entry wire | `presentation/feature/cuctuantuanduong/CucTuanTuanDuongViewModel.kt` — **bỏ** toast `cttd.toast.detailPending` · `onOpenDetail(id)` → nav detail |
| Router | MainTab / nav — `navigate("cuc-tuan-tuan-duong-detail/{id}")` |
| HTTP | **reuse** `FetchPatrolSessionByIdUseCase` · ApiService GET `patrol/sessions/{id}` **live** |
| Mapper | bind dual parity · hide-null · ICT · coverage · count only |
| Copy | parity VN (`GAP-MOB-ALIGN-01`) · title **Chi tiết tuần đường** · back icon-only OK |
| DI | Hilt |
| ssot.zones | same DES dual |
| BFF | same GET by id |

### T-BE-* / T-BFF — n/a · reuse

| id | Decision |
|----|----------|
| T-BE-API | **n/a** — SA `solution_confirm=approve` · GetById live · **cấm** invent |
| T-BE-MIG | **n/a** — Step 4b **N/A** |
| T-BFF-01 | **reuse** — Mobile.Bff catch-all `patrol/*` live |
| Step 4b | **N/A** — **cấm** TL/Dev chạy migration / `/new-endpoint` cho pack này |

---

## DoD per task

### Shared AC (both native · cite PO + SA + Design)

1. Sheet **Chi tiết tuần đường** (`DES-MOB-CTTDD`): nav back → list · title **Chi tiết tuần đường** · fields RO hide-null · **cấm** bottom-sheet invent · **cấm** submit/edit/check-in/map.
2. Appear → GET `patrol/sessions/{id}` · bind inventory · null/empty field **ẩn** (hide-null) · 404/null → EmptyChrome «Không tìm thấy…» + back list · network fail → toast + retry · **cấm** fake 200 · **cấm** demo SSOT khi live OK.
3. plannedDate / startedAt = DateText ICT · hide-null.
4. km = fromKm–toKm derived · coverage = `{n}%` · checkInCount = count only · **cấm** nested check-ins list / plan-points / journal.
5. user/zone fallback derived (displayName/userName/assigneeCode · khuName/zoneOrgName/assigneeOrgName).
6. Entry (reuse list): row → **push** detail + `Id` (thay toast/stub) · back → list.
7. Kit reuse · typography label 13 · value ≥16 · **cấm** invent kit · **cấm** watermark Gói.
8. Dual copy parity (`GAP-MOB-ALIGN-01`) · Android back icon-only OK.
9. Tab 5 shell giữ · pack `tabs: none` (`GAP-TAB-01`).
10. Offline: error + EmptyChrome + retry · **cấm** fake 200 · **cấm** full-screen block che mất nav.
11. Store: **cấm** localhost/LAN listing · family `1` **cấm** iPad claim (`GAP-SA-STORE-01`).
12. **Cấm** ship PatrolHistoryDetail / list / check-in / map / twin fork trên pack này.
13. App chỉ `{BffPrefix}` · path `patrol/sessions/{id}` · **cấm** biết `:5101` · **cấm** invent feature path.

### Field / kit parity (cite `ui/html-to-native-map.md`)

| Field | Kit / surface | Notes |
|-------|---------------|-------|
| navBack / title | `LinmTopBar` · `#i-chevron-left` | back → list · title Chi tiết tuần đường |
| code | `LinmDetailField` | Mã · hide-null |
| patrolType | `LinmDetailField` | Loại tuần · hide-null |
| route | `LinmDetailField` | Tuyến · derived · hide-null |
| km | `LinmDetailField` | KM · from–to derived · hide-null |
| status | `LinmDetailField` | Trạng thái · hide-null |
| plannedDate | `LinmDetailField` DateText | Ngày tuần · ICT · hide-null |
| startedAt | `LinmDetailField` DateText | Bắt đầu · ICT · hide-null |
| user | `LinmDetailField` | Người tuần · fallback · hide-null |
| zone | `LinmDetailField` | Khu · fallback · hide-null |
| checkInCount | `LinmDetailField` | Điểm tuần · count only |
| coveragePercent | `LinmDetailField` | Phủ sóng · `{n}%` |
| note | `LinmDetailField` | Ghi chú · hide-null |
| empty / retry / loading | EmptyChrome / Button / Progress | PH-10 |

reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/ui/prototype/ios/index.html#sc-cuc-tuan-tuan-duong-detail`  
reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tuan-tuan-duong-detail/ui/prototype/android/index.html#sc-cuc-tuan-tuan-duong-detail`  
States: `?empty=1` · `?fail=1` · `?loading=1` · peerStdUrl=—

---

## Handoff → Dev

| Next | Do |
|------|----|
| `/agent-dev-ios` | T-IOS-CTTD-LIST-WIRE + T-IOS-CUC-TUAN-TUAN-DUONG-DETAIL · `implement/ios.md` |
| `/agent-dev-android` | T-AND-CTTD-LIST-WIRE + T-AND-CUC-TUAN-TUAN-DUONG-DETAIL · `implement/android.md` |
| `/agent-qa-mobile` | After Dev dual PASS · e2e queued — **chỉ** QA |

**Must:** dual sheet PH-10 · live GET `{id}` · hide-null · list wire push Id · reuse Domain fetchSessionById · empty+retry  
**Must not:** invent API · ERP · mfeStdUrl · PatrolHistoryDetail chrome · CRUD/check-in/map · mock · Step 4b · e2e ở TL · start twin

<!-- task schemaVersion=1 role=team_lead feature=cuc-tuan-tuan-duong-detail taskId=task_ee2fd070 -->
