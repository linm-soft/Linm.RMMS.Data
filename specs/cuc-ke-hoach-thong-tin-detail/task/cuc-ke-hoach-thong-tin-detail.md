# Team lead — Task — cuc-ke-hoach-thong-tin-detail (sheet RO · Chi tiết Thông tin chung)

| Field | Value |
|-------|-------|
| feature | `cuc-ke-hoach-thong-tin-detail` |
| title | [Mobile] [Cục · Kế hoạch] → Chi tiết Thông tin chung |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | **confirmed** |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO + Design + SA confirm · PH-10 · LinmDetailField · **cấm** Kind B / Report / FAB / export / edit / submit) |
| stack | `native_dual` |
| Feature Kind | **sheet RO** push `#sc-cuc-ke-hoach-thong-tin-detail` `DES-MOB-PLAN-INFO-DETAIL` · zones NAV · FIELDS · EMPTY · LOADING · **cấm** Kind A–G web / Lin* grid / `mfeStdUrl` |
| thisAction | **Chi tiết kế hoạch** `#sc-cuc-ke-hoach-thong-tin-detail` only · entry list `cuc-ke-hoach-thong-tin` row → push + `Id` · GET `maintenance/work-orders/{id}` · bind LinmDetailField · empty/retry · **cấm** gộp list / hub / MntProgress / twin body (`GAP-MOB-ACT-01/02`) |
| route_confirm | **route_a** (autoApprove=ON) — list `#sc-cuc-ke-hoach-thong-tin` row → push detail + `Id` · Back → list · twin share page · pack `tabs: none` · shell Tab 5 **giữ** · **cấm** deep-link web / `mfeStdUrl` |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **reuse** |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · proxy catch-all **live** · **cấm** PlanInfoDetailController |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Maintenance · `WorkOrdersController` GetById · **cấm ERP.*** · Step 4b **N/A** |
| prior · data_analy | **confirmed** · `_data-analy/cuc-ke-hoach-thong-tin-detail-control-hint.md` · `…-bff-endpoints.md` · `…-real-data.md` · `…-action-tree.md` · `handoff/data_analy-compact.md` · contentHash `sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_3434c512` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · `ui/review/demo-parity.md` · `handoff/design-compact.md` · `task_c49cb81c` · design_confirm=approve · hashSkip |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `task_f63670bf` · solution_confirm=approve · Step 4b **N/A** · T-BE **n/a** |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/cuc-ke-hoach-thong-tin-detail` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role TL |
| taskId | `task_36ad3fe8` |
| contentHash | `sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034` |
| skillVersion | `2026.11.15.2` |
| updatedAt | `2026-11-18T20:22:30.000Z` |

**Cấm:** gộp list chrome / hub / `#sc-mnt-list` / MntProgress write / twin body (`GAP-MOB-ACT-01/02/06`) · invent `PlanInfoDetailController` / `api/v1/plan-info-detail` · PATCH/POST progress / complete · ERP.* · WebView HTML · `mfeStdUrl` · `UIAlert`/`AlertDialog` · raw `NavigationBar` / M3 bar / `TabView` · watermark Gói · fake 200 khi GET fail · demo SSOT khi live OK · enqueue twin start (`GAP-MOB-ACT-06/07`) · `scaffold_new` / `/mobile-app-architecture` · Step 4b / migration · TL chạy e2e / `yarn build` / `yarn start:std` · implement native Write ở role TL · gộp iOS+Android 1 task id.

---

## AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse · host **OK** |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse · host **OK** |
| `be_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · Maintenance · **cấm ERP.*** · Step 4b **N/A** |
| `route_confirm` | **route_a** — sheet owner detail · entry list row · không tab mới · không deep-link web |
| `kit_missing_confirm` | **N/A** / **none** — TopBar / DetailField / EmptyChrome / Toast / Progress **đã map** · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — GetById **live** · Step 4b **N/A** |
| `T-BFF-*` | **reuse** / **no-op** — Mobile.Bff proxy catch-all **live** · **cấm** PlanInfoDetailController |
| `version_mismatch_action` | **recheck_new** — stamp TL `2026.11.15.2` · prior hashes khớp STATUS `dataAnalyHash` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: list `#sc-cuc-ke-hoach-thong-tin` row → **push** `#sc-cuc-ke-hoach-thong-tin-detail` `DES-MOB-PLAN-INFO-DETAIL` + `Id` (**thay** toast `planInfo.toast.detailPending`). Appear = GET `maintenance/work-orders/{id}` · bind fields · empty→— · 404/null → EmptyChrome + back list · network fail → toast + EmptyChrome/retry · **cấm** fake 200 · **cấm** demo SSOT khi live OK. Back / leading → list (`go('cuc-ke-hoach-thong-tin')`) · iOS label **Thông tin chung** + chevron · Android icon-only OK. Twin `/hoat-dong/ke-hoach/thong-tin/:id` = **share cùng page** · slug `hoat-dong-ke-hoach-thong-tin-detail` **pending_confirm** · **cấm** fork UI · **cấm** auto start. Pack `tabs: none` · shell Tab 5 **giữ**. progressPercent display-only `{n}%` · **cấm** PATCH/POST progress trên slug. |
| route_b / route_c | — không dùng (không deep-link web / invent tab) |

IA lock:

```
(auth) → list #sc-cuc-ke-hoach-thong-tin · row → #sc-cuc-ke-hoach-thong-tin-detail + Id ← this pack
#sc-cuc-ke-hoach-thong-tin-detail → GET by id · LinmDetailField · empty/retry · back = list
Tab 5 shell giữ · pack tabs: none
```

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm` · `android_repo_confirm` · `be_repo_confirm` · `route_confirm=route_a` · `kit_missing_confirm=N/A` · `T-BE=n/a` · `version_mismatch_action=recheck_new` · `2026-11-18T20:22:30.000Z`.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · proxy **live** |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` · Maintenance `WorkOrdersController` GetById · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | **chỉ** `GET maintenance/work-orders/{id}` Bearer · TZ `dueAt` ICT · XCO get_only · SHARE tenant_keep · **cấm** invent path · **cấm** list/write/progress |
| kit | reuse map dual — `LinmTopBar` · `LinmDetailField` · `LinmEmptyChrome` · `LinmToast` · Progress loading · cite `ui/html-to-native-map.md` · typography label **13** / value **≥16** (`GAP-TYP-01`) · **không** `T-KIT-*` |
| entry | `reuse=cuc-ke-hoach-thong-tin` list row · **cấm** reimplement list |
| scaffold | repos **đã có** — **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| Step 4b | **N/A** — reuse GetById live · **không** `/new-endpoint` / `/database-migration` / invent `rmms_*` mới |

---

## Live gap (TL audit 2026-11-18)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-cuc-ke-hoach-thong-tin-detail` | **MISSING** — không `Presentation/Features/CucKeHoachThongTinDetail/*` | **T-IOS-PLAN-INFO-DETAIL** |
| Android `#sc-cuc-ke-hoach-thong-tin-detail` | **MISSING** — không `presentation/feature/cuckehoachthongtindetail/*` | **T-AND-PLAN-INFO-DETAIL** |
| Entry list row | iOS/Android toast `planInfo.toast.detailPending` | **T-IOS-PLAN-INFO-LIST-WIRE** + **T-AND-PLAN-INFO-LIST-WIRE** — thay → push + `Id` |
| `GET maintenance/work-orders/{id}` | BE + Mobile.Bff **live** · iOS `MaintenanceRepository.fetchWorkOrder(id:)` · Android `fetchWorkOrder(id)` · MntProgress use case **live** | **reuse** repo/use case · **cấm** invent path |
| `WorkOrderDetail` bind | DTO có workType/teamName/assigneeName · domain map **thiếu** vài field PlanInfo | Dev **extend** detail bind / mapper cho inventory · **cấm** fork DTO path · **cấm** PATCH |
| `#sc-mnt-progress` / MntProgress | **live** khác zone · có write progress | **cấm gộp** · chỉ reuse Domain/Data GET · **cấm** ship progress chrome / POST |
| Twin `hoat-dong-ke-hoach-thong-tin-detail` | pending_confirm | **cấm** start (`GAP-MOB-ACT-06`) |
| BFF/BE GetById | live | **T-BE-*** = **n/a** · **T-BFF-*** = **reuse** · Step 4b **N/A** |
| Kit TopBar/DetailField/Empty/Toast | dual map Design | **reuse** · **cấm** `T-KIT-*` |
| Tab 5 shell | dưới home | **giữ** · pack `tabs: none` |

---

## Tasks (1 action = 1 feature)

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-PLAN-INFO-DETAIL | kit | — | **n/a** | — | Kit sheet **đã map dual** · `kit_missing_confirm=N/A` — **không** giao Dev kit |
| **T-IOS-PLAN-INFO-LIST-WIRE** | ios | route_a · kit n/a | **pending** | `/agent-dev-ios` | `CucKeHoachThongTinViewModel` `.rowTap` toast → `setOpenPlanInfoDetail(id)` / navigate push `#sc-cuc-ke-hoach-thong-tin-detail` + `Id` · wire `AppRouter` · **cấm** reimplement list |
| **T-IOS-PLAN-INFO-DETAIL** | ios | SA · Design · T-IOS-PLAN-INFO-LIST-WIRE | **pending** | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` packet · MVVM | Ship `Presentation/Features/CucKeHoachThongTinDetail/*` · GET by id · LinmDetailField bind · LOOKUP workType/status · dueAt ICT · progress `{n}%` display-only · note\|\|description · empty/retry/loading · auth gate · typography 13/≥16 · offline error+retry · **cấm** PATCH progress · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · ghi `implement/ios.md` |
| **T-AND-PLAN-INFO-LIST-WIRE** | android | route_a · kit n/a | **pending** | `/agent-dev-android` | `CucKeHoachThongTinViewModel` row tap toast → `onOpenPlanInfoDetail(id)` / `navController.navigate("cuc-ke-hoach-thong-tin-detail/{id}")` · wire MainTab/nav |
| **T-AND-PLAN-INFO-DETAIL** | android | SA · Design · T-AND-PLAN-INFO-LIST-WIRE · serial after iOS preferred | **pending** | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · cùng ux packet | Compose parity dual · `presentation/feature/cuckehoachthongtindetail/*` · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — GetById **live** · Step 4b **N/A** · **cấm invent** · **cấm ERP.*** |
| **T-BE-MIG** | be | — | **n/a** | — | **không** `/database-migration` |
| **T-BFF-01** | bff | — | **reuse** | — | Mobile.Bff proxy catch-all **live** · **cấm** PlanInfoDetailController |
| T-QA-TAB-01 | qa cite | Dev dual PASS | pending | `/agent-qa-mobile` | Shell Tab 5 **giữ** · pack `tabs: none` · **cấm** invent (`GAP-TAB-01`) |
| **T-QA-PLAN-INFO-DETAIL** | qa | T-IOS-PLAN-INFO-DETAIL · T-AND-PLAN-INFO-DETAIL | pending | `/agent-qa-mobile` | Maestro slug `cuc-ke-hoach-thong-tin-detail` only · `yarn e2e-qa-mobile` · store PNG · **chỉ** `/agent-qa*` |

### Deps

```
T-BE-API (n/a) → T-IOS-PLAN-INFO-LIST-WIRE → T-IOS-PLAN-INFO-DETAIL
                 → T-AND-PLAN-INFO-LIST-WIRE → T-AND-PLAN-INFO-DETAIL → T-QA-PLAN-INFO-DETAIL
```

Serial Dev: `/agent-dev-ios` (wire + detail cùng turn) → `/agent-dev-android` (wire + detail) · **cấm** 1 file task gộp hai nền · **cấm** enqueue twin.

---

## Source map (cite live paths)

### T-IOS-PLAN-INFO-LIST-WIRE + T-IOS-PLAN-INFO-DETAIL

| Area | Path |
|------|------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| Feature UI (NEW) | `Presentation/Features/CucKeHoachThongTinDetail/*` — `DES-MOB-PLAN-INFO-DETAIL` · TopBar · LinmDetailField rows · EmptyChrome · Toast · Progress · **cấm** WebView HTML · **cấm** MntProgress chrome |
| Entry wire | `Presentation/Features/CucKeHoachThongTin/CucKeHoachThongTinViewModel.swift` — `.rowTap` **thay toast** → `onOpenPlanInfoDetail(id)` · list View **giữ** |
| Router | `App/AppRouter.swift` — `@State`/destination peer list + selected `Id` |
| HTTP | **reuse** `MaintenanceRepository.fetchWorkOrder(id:)` + MntProgress `FetchWorkOrder*UseCase` (hoặc alias PlanInfo) · **cấm** URLSession trong View · **cấm** invent path |
| DTO / Mapper | extend bind từ `WorkOrderDetailDto` / `WorkOrderDetail` cho workType · teamName · assigneeName · note\|\|description · LOOKUP workType/status · **cấm** second API · **cấm** fork Finance |
| Copy | `LinmCopy` PlanInfo detail keys VN SSOT Design |
| DI | `App/AppContainer.swift` |
| ssot.zones | `DES-MOB-PLAN-INFO-DETAIL` · `#sc-cuc-ke-hoach-thong-tin-detail` |
| kit | cite `ui/html-to-native-map.md` · `#i-chevron-left` |
| BFF | `GET maintenance/work-orders/{id}` · **cấm** fake 200 |

### T-AND-PLAN-INFO-LIST-WIRE + T-AND-PLAN-INFO-DETAIL

| Area | Path |
|------|------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| Feature UI (NEW) | `presentation/feature/cuckehoachthongtindetail/*` — Compose parity |
| Entry wire | `presentation/feature/cuckehoachthongtin/CucKeHoachThongTinViewModel.kt` — row tap **thay toast** → `onOpenPlanInfoDetail(id)` |
| Router | MainTab / nav — `navigate("cuc-ke-hoach-thong-tin-detail/{id}")` |
| HTTP | **reuse** `MaintenanceRepository.fetchWorkOrder(id)` + `FetchWorkOrderUseCase` (MntProgress) · ApiService `@GET("maintenance/work-orders/{id}")` **live** |
| Mapper | extend bind dual parity · LOOKUP · note\|\|description |
| Copy | parity VN (`GAP-MOB-ALIGN-01`) · title **Chi tiết kế hoạch** · back icon-only OK |
| DI | Hilt |
| ssot.zones | same DES dual |
| BFF | same GET by id |

### T-BE-* / T-BFF — n/a · reuse

| id | Decision |
|----|----------|
| T-BE-API | **n/a** — SA `solution_confirm=approve` · GetById live · **cấm** invent |
| T-BE-MIG | **n/a** — Step 4b **N/A** |
| T-BFF-01 | **reuse** — proxy catch-all live · **cấm** local PlanInfoDetailController |
| Step 4b | **N/A** — **cấm** TL/Dev chạy migration / `/new-endpoint` cho pack này |

---

## DoD per task

### Shared AC (both native · cite PO + SA + Design)

1. Sheet **Chi tiết kế hoạch** (`DES-MOB-PLAN-INFO-DETAIL`): nav back → list · title iOS/Android theo Design (**Chi tiết kế hoạch** / subtitle **Thông tin chung** nếu Design map) · fields RO · **cấm** bottom-sheet invent chrome lệch proto · **cấm** submit/edit.
2. Appear → GET `maintenance/work-orders/{id}` · bind inventory · empty field → **—** · 404/null → EmptyChrome «Không tìm thấy…» + back list · network fail → toast + retry · **cấm** fake 200 · **cấm** demo SSOT khi live OK.
3. workType / status = LOOKUP client (reuse list pattern) · unknown → raw · **không** lookup API P1 mới.
4. dueAt = ICT ymd · progressPercent = `{n}%` **display-only** · **cấm** PATCH/POST progress/complete trên pack.
5. note = `note || description` · teamName / assigneeName bind khi có.
6. Entry (reuse list): row → **push** detail + `Id` (thay toast) · back → list.
7. Kit reuse · typography label 13 · value ≥16 · **cấm** invent kit · **cấm** watermark Gói.
8. Dual copy parity (`GAP-MOB-ALIGN-01`) · Android back icon-only OK.
9. Tab 5 shell giữ · pack `tabs: none` (`GAP-TAB-01`).
10. Offline: error + EmptyChrome + retry · **cấm** fake 200 · **cấm** full-screen block che mất nav.
11. Store: **cấm** localhost/LAN listing · family `1` **cấm** iPad claim (`GAP-SA-STORE-01`).
12. **Cấm** ship MntProgress write / list chrome / hub / twin fork trên pack này.
13. App chỉ `{BffPrefix}` · path `maintenance/work-orders/{id}` · **cấm** biết `:5101` · **cấm** invent plan-info-detail path.

### Field / kit parity (cite `ui/html-to-native-map.md`)

| Field | Kit / surface | Notes |
|-------|---------------|-------|
| navBack / title | `LinmTopBar` · `#i-chevron-left` | back → list · title Chi tiết kế hoạch |
| code | `LinmDetailField` | Mã · GET dto.code · empty→— |
| title | `LinmDetailField` | Tiêu đề · GET |
| routeName | `LinmDetailField` | Tuyến |
| workType | `LinmDetailField` | LOOKUP workType.* |
| status | `LinmDetailField` | LOOKUP status.* |
| dueAt | `LinmDetailField` DateText | ICT ymd |
| progressPercent | `LinmDetailField` | `{n}%` display-only |
| teamName | `LinmDetailField` | Đơn vị |
| assigneeName | `LinmDetailField` | Người nhận |
| note | `LinmDetailField` | note \|\| description |
| emptyMiss / btnRetry | `LinmEmptyChrome` / Button | 404/null/error |
| toast / loading | `LinmToast` / Progress | err / Đang tải… |
| typography | `LinmTokens` | label 13 · value ≥16 |

---

## Inventory (slim · controlHint)

| id | label | controlHint | notes |
|----|-------|-------------|-------|
| code | Mã | Text (RO) | GET dto.code |
| title | Tiêu đề | Text (RO) | GET dto.title |
| routeName | Tuyến | Text (RO) | GET |
| workType | Loại việc | Text (RO) | LOOKUP workType.* |
| status | Trạng thái | Text (RO) | LOOKUP status.* |
| dueAt | Hạn | DateText (RO) | ICT ymd |
| progressPercent | Tiến độ | Text (RO) | `{n}%` · no PATCH |
| teamName | Đơn vị | Text (RO) | GET |
| assigneeName | Người nhận | Text (RO) | GET |
| note | Ghi chú | Text (RO) | note \|\| description |
| emptyMiss / btnRetry | Không tìm thấy… / Thử lại | EmptyChrome / Button | 404/null/error |

---

## Screens / zones

- `DES-MOB-PLAN-INFO-DETAIL` `#sc-cuc-ke-hoach-thong-tin-detail` · PH-10 · data-testid=`cuc-ke-hoach-thong-tin-detail`
- zones: NAV · FIELDS · EMPTY · LOADING · tabs: none
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/ui/prototype/ios/index.html#sc-cuc-ke-hoach-thong-tin-detail`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-ke-hoach-thong-tin-detail/ui/prototype/android/index.html#sc-cuc-ke-hoach-thong-tin-detail`
- peerStdUrl: — (native)
- Grid/Report AC / Leave dirty: **N/A** (sheet RO)

---

## API

| FormMode | Endpoint | Notes |
|----------|----------|-------|
| View RO | **API-01** `GET maintenance/work-orders/{id}` | Mobile.Bff · Retry=same |
| List / write / progress | — | **OUT** · **cấm** trên owner |

---

## Siblings (pending_confirm · cấm start)

| slug | reason |
|------|--------|
| `hoat-dong-ke-hoach-thong-tin-detail` | twin share PlanInfoDetailPage · GAP-MOB-ACT-06 |
| `cuc-ke-hoach-thong-tin` | list entry · **reuse wire only** · **cấm** reimplement list body |
| `mnt-progress` / MntProgress | khác zone · write · **cấm gộp** |

---

## Next

| Field | Value |
|-------|-------|
| nextRole | `dev-ios` · `/agent-dev-ios` |
| firstTask | `T-IOS-PLAN-INFO-LIST-WIRE` + `T-IOS-PLAN-INFO-DETAIL` |
| then | `T-AND-PLAN-INFO-LIST-WIRE` + `T-AND-PLAN-INFO-DETAIL` · `/agent-dev-android` |
| artifact | `implement/ios.md` · `implement/android.md` |
| e2eQa | queued QA · **cấm** e2e ở TL |
| UNCLEAR | none |

## Version meta

| skillId | skillVersion | schemaVersion |
|---------|--------------|---------------|
| agent-tl-mobile | 2026.11.15.2 | 1 |
