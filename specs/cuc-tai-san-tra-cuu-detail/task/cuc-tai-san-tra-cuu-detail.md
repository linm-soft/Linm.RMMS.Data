# Team lead — Task — cuc-tai-san-tra-cuu-detail (sheet RO · Chi tiết tài sản)

| Field | Value |
|-------|-------|
| feature | `cuc-tai-san-tra-cuu-detail` |
| title | [Mobile] [Cục · Tài sản] → Chi tiết tài sản (Tra cứu) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | **confirmed** |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO + Design + SA confirm · PH-10 · LinmDetailField hide-null · **cấm** Kind B / Report / FAB / export / edit / submit / embed map) |
| stack | `native_dual` |
| Feature Kind | **sheet RO** push `#sc-cuc-tai-san-tra-cuu-detail` `DES-MOB-ASSET-SEARCH-DETAIL` · zones NAV · FIELDS · PIN · EMPTY · LOADING · **cấm** Kind A–G web / Lin* grid / `mfeStdUrl` |
| thisAction | **Chi tiết tài sản** `#sc-cuc-tai-san-tra-cuu-detail` only · entry list `cuc-tai-san-tra-cuu` row → push + `Id` · GET `asset/road-assets/{id}` · bind hide-null · pinMap → `/gis?focus={id}` · empty/retry · **cấm** gộp list / AssetDetail / AssetList / twin body (`GAP-MOB-ACT-01/02`) |
| route_confirm | **route_a** (autoApprove=ON) — list `#sc-cuc-tai-san-tra-cuu` row → push detail + `Id` · Back → list · twin share page · pack `tabs: none` · shell Tab 5 **giữ** · **cấm** deep-link web / `mfeStdUrl` |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **reuse** |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `RoadAssetsMobileController.GetById` + catch-all **live** · **cấm** invent DetailController |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN Asset · **cấm ERP.*** · Step 4b **N/A** |
| prior · data_analy | **confirmed** · `_data-analy/cuc-tai-san-tra-cuu-detail-control-hint.md` · `…-bff-endpoints.md` · `…-real-data.md` · `…-action-tree.md` · `handoff/data_analy-compact.md` · `task_9bc547e6` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_abf2ac55` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · `ui/review/demo-parity.md` · `handoff/design-compact.md` · `task_5bcc5388` · design_confirm=approve · hashSkip |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `task_38299536` · solution_confirm=approve · Step 4b **N/A** · T-BE **n/a** |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/cuc-tai-san-tra-cuu-detail` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role TL |
| taskId | `task_2c8ea9c0` |
| contentHash | `sha256:road-assets-id+mobile-bff-getbyid+tl-sheet-ro-20261119` |
| priorContentHash | `sha256:road-assets-id+mobile-bff-getbyid+sa-sheet-ro` |
| skillVersion | `2026.11.18.1` |
| updatedAt | `2026-11-19T05:55:00.000Z` |

**Cấm:** gộp `#sc-asset-list` / `#sc-asset-detail` AssetDetail chrome / list search / hub / twin body (`GAP-MOB-ACT-01/02/06`) · invent path / CRUD / export / embed map · ERP.* · WebView HTML · `mfeStdUrl` · `UIAlert`/`AlertDialog` · raw `NavigationBar` / M3 bar / `TabView` · watermark Gói · fake 200 khi GET fail · demoItems / demo SSOT khi live OK · enqueue twin / gis pin sibling start (`GAP-MOB-ACT-06/07`) · `scaffold_new` / `/mobile-app-architecture` · Step 4b / migration · TL chạy e2e / `yarn build` / `yarn start:std` · implement native Write ở role TL · gộp iOS+Android 1 task id.

---

## AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse · host **OK** |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse · host **OK** |
| `be_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · Asset · **cấm ERP.*** · Step 4b **N/A** |
| `route_confirm` | **route_a** — sheet owner detail · entry list row · không tab mới · không deep-link web |
| `kit_missing_confirm` | **N/A** / **none** — TopBar / DetailField / EmptyChrome / Toast / Progress / PrimaryButton **đã map** · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — GetById **live** · Step 4b **N/A** |
| `T-BFF-*` | **reuse** / **no-op** — `RoadAssetsMobileController.GetById` + catch-all **live** |
| `version_mismatch_action` | **recheck_new** — stamp TL `2026.11.18.1` · prior SA/Design hashes khớp |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: list `#sc-cuc-tai-san-tra-cuu` row → **push** `#sc-cuc-tai-san-tra-cuu-detail` `DES-MOB-ASSET-SEARCH-DETAIL` + `Id` (**thay** toast `assetSearch.toast.detailPending`). Appear = GET `asset/road-assets/{id}` · bind fields hide-null · name hide nếu = code · 404/null → EmptyChrome + back list · network fail → toast + EmptyChrome/retry · **cấm** fake 200 · **cấm** demo SSOT khi live OK. pinMap enabled khi có lat+lng → nav `/gis?focus={id}` (sibling gis pin **pending_confirm** · stub nav OK · **cấm** embed map). Back / leading → list (`go('cuc-tai-san-tra-cuu')`) · iOS label **Tra cứu tài sản** + chevron · Android icon-only OK. Twin `/hoat-dong/tai-san/tra-cuu/:id` = **share cùng page** · slug `hoat-dong-tai-san-tra-cuu-detail` **pending_confirm** · **cấm** fork UI · **cấm** auto start. Pack `tabs: none` · shell Tab 5 **giữ**. |
| route_b / route_c | — không dùng (không deep-link web / invent tab) |

IA lock:

```
(auth) → list #sc-cuc-tai-san-tra-cuu · row → #sc-cuc-tai-san-tra-cuu-detail + Id ← this pack
#sc-cuc-tai-san-tra-cuu-detail → GET by id · LinmDetailField hide-null · pinMap · empty/retry · back = list
Tab 5 shell giữ · pack tabs: none
```

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm` · `android_repo_confirm` · `be_repo_confirm` · `route_confirm=route_a` · `kit_missing_confirm=N/A` · `T-BE=n/a` · `version_mismatch_action=recheck_new` · `2026-11-19T05:55:00.000Z`.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `RoadAssetsMobileController.GetById` **live** |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` · DOMAIN Asset · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | **chỉ** `GET asset/road-assets/{id}` Bearer · TZ get_only · XCO get_only · SHARE tenant_keep · **cấm** invent path · **cấm** list/write/export |
| kit | reuse map dual — `LinmTopBar` · `LinmDetailField` · `LinmEmptyChrome` · `LinmToast` · Progress · PrimaryButton pinMap · cite `ui/html-to-native-map.md` · typography label **13** / value **≥16** (`GAP-TYP-01`) · **không** `T-KIT-*` |
| entry | `reuse=cuc-tai-san-tra-cuu` list row · **cấm** reimplement list |
| scaffold | repos **đã có** — **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| Step 4b | **N/A** — reuse GetById live · **không** `/new-endpoint` / `/database-migration` / invent `rmms_*` mới |

---

## Live gap (TL audit 2026-11-19)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-cuc-tai-san-tra-cuu-detail` | **MISSING** — không `Presentation/Features/CucTaiSanTraCuuDetail/*` | **T-IOS-CUC-TAI-SAN-TRA-CUU-DETAIL** |
| Android `#sc-cuc-tai-san-tra-cuu-detail` | **MISSING** — không `presentation/feature/cuctaisantracuudetail/*` | **T-AND-CUC-TAI-SAN-TRA-CUU-DETAIL** |
| Entry list row | iOS/Android toast `assetSearch.toast.detailPending` · list `CucTaiSanTraCuu` **live** | **T-IOS-ASSET-SEARCH-LIST-WIRE** + **T-AND-ASSET-SEARCH-LIST-WIRE** — thay → push + `Id` |
| `GET asset/road-assets/{id}` | BE Asset + BFF GetById **live** · iOS `AssetRepository.fetchById` + `FetchRoadAssetByIdUseCase` **live** · Android Asset repo GetById **live** (AssetDetail reuse Domain) | **reuse** Domain/Data · **cấm** invent path · **cấm** ship AssetDetail chrome |
| `#sc-asset-detail` AssetDetail | **live** khác zone / copy / AC | **cấm gộp** · chỉ reuse Domain/Data GET · **cấm** ship AssetDetail chrome trên AssetSearch detail |
| pinMap / gis | sibling `ban-do/gis` pin **pending_confirm** | nav stub `/gis?focus={id}` OK · **cấm** embed map · **cấm** auto start sibling |
| Twin `hoat-dong-tai-san-tra-cuu-detail` | pending_confirm | **cấm** start (`GAP-MOB-ACT-06`) |
| BFF/BE GetById | live | **T-BE-*** = **n/a** · **T-BFF-*** = **reuse** · Step 4b **N/A** |
| Kit TopBar/DetailField/Empty/Toast/Pin | dual map Design | **reuse** · **cấm** `T-KIT-*` |
| Tab 5 shell | dưới home | **giữ** · pack `tabs: none` |

---

## Tasks (1 action = 1 feature)

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-ASSET-SEARCH-DETAIL | kit | — | **n/a** | — | Kit sheet **đã map dual** · `kit_missing_confirm=N/A` — **không** giao Dev kit |
| **T-IOS-ASSET-SEARCH-LIST-WIRE** | ios | route_a · kit n/a | **pending** | `/agent-dev-ios` | `CucTaiSanTraCuuViewModel` row tap toast → `setOpenAssetSearchDetail(id)` / navigate push `#sc-cuc-tai-san-tra-cuu-detail` + `Id` · wire `AppRouter` · **cấm** reimplement list |
| **T-IOS-CUC-TAI-SAN-TRA-CUU-DETAIL** | ios | SA · Design · T-IOS-ASSET-SEARCH-LIST-WIRE | **pending** | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` packet · MVVM | Ship `Presentation/Features/CucTaiSanTraCuuDetail/*` · GET by id · LinmDetailField hide-null · LOOKUP type/status · gps lat+lng display-only · pinMap disabled !coords · empty/retry/loading · auth gate · typography 13/≥16 · offline error+retry · **cấm** CRUD/list/export/embed · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · ghi `implement/ios.md` |
| **T-AND-ASSET-SEARCH-LIST-WIRE** | android | route_a · kit n/a | **pending** | `/agent-dev-android` | `CucTaiSanTraCuuViewModel` row tap toast → `onOpenAssetSearchDetail(id)` / `navController.navigate("cuc-tai-san-tra-cuu-detail/{id}")` · wire MainTab/nav |
| **T-AND-CUC-TAI-SAN-TRA-CUU-DETAIL** | android | SA · Design · T-AND-ASSET-SEARCH-LIST-WIRE · serial after iOS preferred | **pending** | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · cùng ux packet | Compose parity dual · `presentation/feature/cuctaisantracuudetail/*` · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — GetById **live** · Step 4b **N/A** · **cấm invent** · **cấm ERP.*** |
| **T-BE-MIG** | be | — | **n/a** | — | **không** `/database-migration` |
| **T-BFF-01** | bff | — | **reuse** | — | `RoadAssetsMobileController.GetById` + catch-all **live** · **cấm** invent DetailController |
| T-QA-TAB-01 | qa cite | Dev dual PASS | pending | `/agent-qa-mobile` | Shell Tab 5 **giữ** · pack `tabs: none` · **cấm** invent (`GAP-TAB-01`) |
| **T-QA-CUC-TAI-SAN-TRA-CUU-DETAIL** | qa | T-IOS-CUC-TAI-SAN-TRA-CUU-DETAIL · T-AND-CUC-TAI-SAN-TRA-CUU-DETAIL | pending | `/agent-qa-mobile` | Maestro slug `cuc-tai-san-tra-cuu-detail` only · `yarn e2e-qa-mobile` · store PNG · **chỉ** `/agent-qa*` |

### Deps

```
T-BE-API (n/a) → T-IOS-ASSET-SEARCH-LIST-WIRE → T-IOS-CUC-TAI-SAN-TRA-CUU-DETAIL
                 → T-AND-ASSET-SEARCH-LIST-WIRE → T-AND-CUC-TAI-SAN-TRA-CUU-DETAIL → T-QA-CUC-TAI-SAN-TRA-CUU-DETAIL
```

Serial Dev: `/agent-dev-ios` (wire + detail cùng turn) → `/agent-dev-android` (wire + detail) · **cấm** 1 file task gộp hai nền · **cấm** enqueue twin.

---

## Source map (cite live paths)

### T-IOS-ASSET-SEARCH-LIST-WIRE + T-IOS-CUC-TAI-SAN-TRA-CUU-DETAIL

| Area | Path |
|------|------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| Feature UI (NEW) | `Presentation/Features/CucTaiSanTraCuuDetail/*` — `DES-MOB-ASSET-SEARCH-DETAIL` · TopBar · LinmDetailField rows hide-null · pinMap · EmptyChrome · Toast · Progress · **cấm** WebView HTML · **cấm** AssetDetail chrome |
| Entry wire | `Presentation/Features/CucTaiSanTraCuu/CucTaiSanTraCuuViewModel.swift` — row tap **thay toast** → `onOpenAssetSearchDetail(id)` · list View **giữ** |
| Router | `App/AppRouter.swift` — destination peer list + selected `Id` |
| HTTP | **reuse** `AssetRepository.fetchById` + `FetchRoadAssetByIdUseCase` · **cấm** URLSession trong View · **cấm** invent path |
| DTO / Mapper | bind từ `AssetDetail` / road-asset DTO · hide-null · name hide =code · LOOKUP type/status · gps lat+lng only · **cấm** second API · **cấm** fork AssetDetail UI |
| Copy | `LinmCopy` AssetSearch detail keys VN SSOT Design |
| DI | `App/AppContainer.swift` |
| ssot.zones | `DES-MOB-ASSET-SEARCH-DETAIL` · `#sc-cuc-tai-san-tra-cuu-detail` · data-testid=`cuc-tai-san-tra-cuu-detail` |
| kit | cite `ui/html-to-native-map.md` · `#i-chevron-left` |
| BFF | `GET asset/road-assets/{id}` · **cấm** fake 200 |

### T-AND-ASSET-SEARCH-LIST-WIRE + T-AND-CUC-TAI-SAN-TRA-CUU-DETAIL

| Area | Path |
|------|------|
| repo | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| Feature UI (NEW) | `presentation/feature/cuctaisantracuudetail/*` — Compose parity |
| Entry wire | `presentation/feature/cuctaisantracuu/CucTaiSanTraCuuViewModel.kt` — row tap **thay toast** → `onOpenAssetSearchDetail(id)` |
| Router | MainTab / nav — `navigate("cuc-tai-san-tra-cuu-detail/{id}")` |
| HTTP | **reuse** AssetRepository GetById + use case · ApiService `@GET("asset/road-assets/{id}")` **live** |
| Mapper | bind dual parity · hide-null · LOOKUP · gps display-only |
| Copy | parity VN (`GAP-MOB-ALIGN-01`) · title **Chi tiết tài sản** · back icon-only OK |
| DI | Hilt |
| ssot.zones | same DES dual |
| BFF | same GET by id |

### T-BE-* / T-BFF — n/a · reuse

| id | Decision |
|----|----------|
| T-BE-API | **n/a** — SA `solution_confirm=approve` · GetById live · **cấm** invent |
| T-BE-MIG | **n/a** — Step 4b **N/A** |
| T-BFF-01 | **reuse** — RoadAssetsMobileController.GetById + catch-all live |
| Step 4b | **N/A** — **cấm** TL/Dev chạy migration / `/new-endpoint` cho pack này |

---

## DoD per task

### Shared AC (both native · cite PO + SA + Design)

1. Sheet **Chi tiết tài sản** (`DES-MOB-ASSET-SEARCH-DETAIL`): nav back → list · title **Chi tiết tài sản** · fields RO hide-null · pinMap CTA · **cấm** bottom-sheet invent chrome lệch proto · **cấm** submit/edit.
2. Appear → GET `asset/road-assets/{id}` · bind inventory · null/empty field **ẩn** (hide-null) · name hide nếu = code · 404/null → EmptyChrome «Không tìm thấy…» + back list · network fail → toast + retry · **cấm** fake 200 · **cấm** demo SSOT khi live OK.
3. type / status = LOOKUP client · unknown → raw · **không** lookup API P1 mới.
4. gps = lat+lng display-only · pinMap enabled chỉ khi coords · tap → `/gis?focus={id}` · **cấm** embed map · **cấm** invent export.
5. km / updatedAt derived + LOOKUP theo Design map.
6. Entry (reuse list): row → **push** detail + `Id` (thay toast) · back → list.
7. Kit reuse · typography label 13 · value ≥16 · **cấm** invent kit · **cấm** watermark Gói.
8. Dual copy parity (`GAP-MOB-ALIGN-01`) · Android back icon-only OK.
9. Tab 5 shell giữ · pack `tabs: none` (`GAP-TAB-01`).
10. Offline: error + EmptyChrome + retry · **cấm** fake 200 · **cấm** full-screen block che mất nav.
11. Store: **cấm** localhost/LAN listing · family `1` **cấm** iPad claim (`GAP-SA-STORE-01`).
12. **Cấm** ship AssetDetail / AssetList chrome / list search / hub / twin fork trên pack này.
13. App chỉ `{BffPrefix}` · path `asset/road-assets/{id}` · **cấm** biết `:5101` · **cấm** invent asset-search-detail path.

### Field / kit parity (cite `ui/html-to-native-map.md`)

| Field | Kit / surface | Notes |
|-------|---------------|-------|
| navBack / title | `LinmTopBar` · `#i-chevron-left` | back → list · title Chi tiết tài sản |
| code | `LinmDetailField` | Mã · hide-null |
| name | `LinmDetailField` | Tên · hide nếu = code |
| type | `LinmDetailField` | Loại · LOOKUP |
| route | `LinmDetailField` | Tuyến · hide-null |
| km | `LinmDetailField` | KM · derived |
| status | `LinmDetailField` | Trạng thái · LOOKUP |
| gps | `LinmDetailField` | Định vị · lat+lng only |
| updated | `LinmDetailField` | Cập nhật · LOOKUP/format |
| pinMap | PrimaryButton | Xem trên bản đồ · disabled !coords · gis nav |
| emptyMiss / btnRetry | `LinmEmptyChrome` / Button | 404/null/error |
| toast / loading | `LinmToast` / Progress | err / Đang tải… |
| typography | `LinmTokens` | label 13 · value ≥16 |

---

## Inventory (slim · controlHint)

| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Chi tiết tài sản | Text | LOOKUP detailTitle |
| navBack | Tra cứu tài sản | BackButton | → cuc-tai-san-tra-cuu |
| code | Mã | DetailField RO | hide-null |
| name | Tên | DetailField RO | hide nếu = code |
| type | Loại | DetailField RO | LOOKUP |
| route | Tuyến | DetailField RO | hide-null |
| km | KM | DetailField RO | derived |
| status | Trạng thái | DetailField RO | LOOKUP |
| gps | Định vị | DetailField RO | lat+lng |
| updated | Cập nhật | DetailField RO | LOOKUP |
| pinMap | Xem trên bản đồ | PrimaryButton | disabled !coords · gis |
| empty/error/retry | … | EmptyChrome/Text/Button | PH-10 |
| loading | Đang tải… | Progress | LOOKUP |

---

## Screens / zones

- `#sc-cuc-tai-san-tra-cuu-detail` · `DES-MOB-ASSET-SEARCH-DETAIL` · `PH-10` · data-testid=`cuc-tai-san-tra-cuu-detail`
- zones: NAV · FIELDS · PIN · EMPTY · LOADING · tabs: none
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/ui/prototype/ios/index.html#sc-cuc-tai-san-tra-cuu-detail`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san-tra-cuu-detail/ui/prototype/android/index.html#sc-cuc-tai-san-tra-cuu-detail`
- peerStdUrl= — · **cấm** mfeStdUrl · demo=N/A

---

## Handoff next

| Role | Do |
|------|----|
| Dev iOS | `/agent-dev-ios` — T-IOS-ASSET-SEARCH-LIST-WIRE + T-IOS-CUC-TAI-SAN-TRA-CUU-DETAIL · ghi `implement/ios.md` |
| Dev Android | `/agent-dev-android` — T-AND-ASSET-SEARCH-LIST-WIRE + T-AND-CUC-TAI-SAN-TRA-CUU-DETAIL · ghi `implement/android.md` |
| QA | After Dev dual · e2e queued — **chỉ** `/agent-qa*` · `yarn e2e-qa-mobile` |
| Review | After QA |

**roleOnly stop** · GAP-PKT-ROLE-01 · **cấm** start Dev/QA trong task TL này.

---

## Cấm (TL)

- implement native Write · e2e · `yarn build` · `yarn start:std` · Step 4b / migration
- ERP.* · invent API · mfeStdUrl · embed map · CRUD · list search on detail
- gộp AssetDetail / AssetList · enqueue twin / gis sibling
- scaffold_new · `/mobile-app-architecture` trước Dev

<!-- task schemaVersion=1 role=team_lead feature=cuc-tai-san-tra-cuu-detail taskId=task_2c8ea9c0 -->
