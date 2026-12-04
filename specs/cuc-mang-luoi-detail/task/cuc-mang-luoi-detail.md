# Team lead — Task — cuc-mang-luoi-detail (mobile sheet · Chi tiết tuyến RO)

| Field | Value |
|-------|-------|
| feature | `cuc-mang-luoi-detail` |
| title | [Mobile] [Cục · Mạng lưới] -> Chi tiết tuyến |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | **confirmed** |
| changeScope | `new_page` (native dual) · web NetDetailPage live RO |
| packKind | **`sheet`** |
| stack | `native_dual` |
| Feature Kind | **sheet detail RO** · `DES-MOB-CUC-NET-DETAIL` · `#sc-cuc-mang-luoi-detail` · `PH-10` · `data-testid=cuc-mang-luoi-detail` · **cấm** Kind A–G web / Lin* grid / Report / `mfeStdUrl` · **cấm** write/Edit/Save trên slug |
| formPattern | **N/A** (sheet detail RO · no submit) |
| thisAction | **Chi tiết tuyến RO** only · entry parent list `cuc-mang-luoi` row → `netDetail(id)` · GET by id · bind RO fields · empty/retry/loading · **cấm** gộp list/search/export/write (`GAP-MOB-ACT-01/02`) |
| route_confirm | **route_a** (autoApprove=ON) · list `#sc-cuc-mang-luoi` row → **push** `#sc-cuc-mang-luoi-detail` + `id` · Back → list · pack `tabs: none` · shell Tab **giữ** · **cấm** deep-link web / `mfeStdUrl` |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **reuse** (scaffold live · **không** `/mobile-app-architecture`) |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **reuse** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `RoadRoutesMobileController` / catch-all **live** · **cấm** invent `CucMangLuoiDetailController` |
| backend | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP Integration · `RoadRoutesController.GetById` · `RoadRouteEntity` · **cấm ERP.*** · Step 4b **N/A** |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `task_cd50b533` · `solution_confirm=approve` · TZ=n/a · XCO=get_only · SHARE=inherit · migration **none** · Step 4b **N/A** · T-BE **n/a** |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · `ui/review/demo-parity.md` · `handoff/design-compact.md` · `task_e3e789c1` · `design_confirm=approve` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · CTX `docs/context/features/cuc-mang-luoi-detail.md` · `task_9e2ce60a` |
| prior · data_analy | **confirmed** · `_data-analy/cuc-mang-luoi-detail-control-hint.md` · `…-bff-endpoints.md` · `…-real-data.md` · `…-action-tree.md` · `handoff/data_analy-compact.md` · `task_6ef51e8b` |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` only · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/cuc-mang-luoi-detail` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e / build ở role TL |
| contentHash | `sha256:cuc-mang-luoi-detail-tl-task-20261118` |
| skillVersion | `2026.11.15.2` |
| rulesVersion | `2026.11.15.2` |
| taskId | `task_7ecbbe69` |
| updatedAt | `2026-11-18T17:34:00.000Z` |

**Cấm:** invent `api/v1/cuc-mang-luoi-detail` / mobile-only RoadRoute DTO fork · ERP.* · WebView HTML · `mfeStdUrl` · system `UIAlert`/`AlertDialog` · watermark Gói · device label · POST/PUT/DELETE trên slug · enqueue write · gộp sibling list/search/export · start sibling `cuc-mang-luoi` pack (`GAP-MOB-ACT-06`) · gộp iOS+Android 1 task id · scaffold_new · Step 4b / migration · TL chạy e2e / `yarn build` / `yarn start:std` · implement native Write ở role TL.

**SA → TL map:** API-01 GET only → **T-IOS-CUC-NET-DETAIL** + **T-AND-CUC-NET-DETAIL** · **T-BE-*** = **n/a** · **T-BFF-*** = **reuse** · Leave **N/A** (RO · no dirty) · Grid/Report **N/A**.

**Parent list note:** sibling `cuc-mang-luoi` STATUS **blocked** @ data_analy — Dev **ship** detail screen + router destination; entry wire = callback/`netDetail(id)` khi list ship · **cấm** reimplement list UI trên slug này · **cấm** wait-block detail ship.

---

## AskQuestion gates (autoApprove=ON)

| Gate | Decision |
|------|----------|
| `ios_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · reuse · host **OK** |
| `android_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · reuse · host **OK** |
| `be_repo_confirm` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · Integration · **cấm ERP.*** · Step 4b **N/A** |
| `route_confirm` | **route_a** — screen owner `cuc-mang-luoi-detail` · entry parent list row · không tab mới · không deep-link web |
| `kit_missing_confirm` | **N/A** / **none** — TopBar / DetailField / EmptyChrome / Button / Toast / Progress **đã map** `ui/html-to-native-map.md` · **cấm** `T-KIT-*` |
| `T-BE-*` | **n/a** — **không** endpoint mới · reuse `GET integration/road-routes/{id}` live · Step 4b **N/A** |
| `T-BFF-*` | **reuse** / **no-op** — Mobile.Bff `RoadRoutesMobileController` / catch-all **live** · **cấm** invent detail controller |
| `version_mismatch_action` | **recheck_new** — stamp TL `2026.11.15.2` · prior compact skill/rules khớp |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: parent list `#sc-cuc-mang-luoi` **row** → **push** `#sc-cuc-mang-luoi-detail` `DES-MOB-CUC-NET-DETAIL` + `id` (`netDetail(id)`). Appear = **GET** `integration/road-routes/{id}`. **Back** → pop list (iOS label **Mạng lưới** + chevron · Android icon-only OK). 404/null/missing id → EmptyChrome «Không tìm thấy…» + **Thử lại** (retry = same GET). Catch → toast err + retry. Loading → Progress «Đang tải…». Pack `tabs: none` · shell Tab **giữ**. **Cấm** write · **cấm** invent tab · **cấm** `mfeStdUrl`. |
| route_b / route_c | — không dùng (không deep-link web / `mfeStdUrl`) |

IA lock (PO · Design · SA):

```
(auth) → shell Tab giữ → #sc-cuc-mang-luoi · row → #sc-cuc-mang-luoi-detail ← this pack
#sc-cuc-mang-luoi-detail → GET by id · RO fields · empty/retry/loading · back = list
pack tabs: none · Leave=N/A · write OUT
```

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm` · `android_repo_confirm` · `be_repo_confirm` · `route_confirm=route_a` · `kit_missing_confirm=N/A` · `version_mismatch_action=recheck_new` · `2026-11-18T17:34:00.000Z`.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · proxy / RoadRoutes mobile **live** |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` · Integration `RoadRoutesController.GetById` · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | **chỉ** `GET integration/road-routes/{id}` Bearer · **cấm** invent detail path · **cấm** POST/PUT/DELETE |
| kit | reuse map dual — `LinmTopBar` · `LinmDetailField` (label 13 · value ≥16) · `LinmEmptyChrome` · Button retry · `LinmToast` · Progress · type `LinmTokens` (`typography-analy-qa.md`) · cite `ui/html-to-native-map.md` · **không** `T-KIT-*` |
| entry | `reuse=cuc-mang-luoi` list row → `netDetail(id)` · **cấm** reimplement list chrome · parent list sibling may still be blocked — register destination + hook |
| scaffold | repos **đã có** — **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| Step 4b | **N/A** — reuse GetById live · XCO=get_only · SHARE=inherit · migration **none** · **không** `/new-endpoint` / `/database-migration` |

---

## Live gap (TL audit 2026-11-18)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-cuc-mang-luoi-detail` | **DELTA** — ship new Feature CucMangLuoiDetail / NetDetail | **T-IOS-CUC-NET-DETAIL** |
| Android `#sc-cuc-mang-luoi-detail` | **DELTA** — same dual Compose | **T-AND-CUC-NET-DETAIL** |
| Entry parent list row | sibling `cuc-mang-luoi` blocked @ analy — destination + `netDetail(id)` hook | ∈ T-IOS + T-AND DoD · **cấm** ship list |
| `GET integration/road-routes/{id}` | BE `RoadRoutesController.GetById` + BFF mobile **live** | **reuse** · extend app repo/use-case getById · **cấm** invent path |
| Fields code/name/routeKind/roadClass/parent/notes | DTO scalars · empty→— · parent/notes conditional | bind Design inventory |
| Empty / retry / loading / toast | Design Must | ∈ dual tasks |
| BFF/BE GetById | live | **T-BE-*** = **n/a** · **T-BFF-*** = **reuse** · Step 4b **N/A** |
| Kit TopBar/DetailField/Empty/Toast/Progress | dual map | **reuse** · **cấm** `T-KIT-*` |
| Write / list / export / sibling packs | OUT | **cấm** ship / start (`GAP-MOB-ACT-06`) |
| Tab shell | pack `tabs: none` | **giữ** shell · **cấm** invent tab (`GAP-TAB-01`) |

---

## Tasks (1 action = 1 feature)

| id | layer | deps | status | skills / devSlash | DoD |
|----|-------|------|--------|-------------------|-----|
| T-KIT-CUC-NET-DETAIL | kit | — | **n/a** | — | Kit **đã map dual** · `kit_missing_confirm=N/A` — **không** giao Dev kit |
| **T-IOS-CUC-NET-DETAIL** | ios | SA · Design · route_a | **pending** | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` packet · MVVM | Ship `Presentation/Features/CucMangLuoiDetail/*` (hoặc NetDetail) · router destination + `netDetail(id)` entry hook · GET by id · RO fields · empty/retry/loading/toast · **cấm** write · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** (+ iPad Pro 13-inch M5 verify · family `1`) PASS · ghi `implement/ios.md` |
| **T-AND-CUC-NET-DETAIL** | android | SA · Design · route_a · serial after iOS preferred | **pending** | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · cùng ux packet | Compose parity dual · nav `cuc-mang-luoi-detail/{id}` · same API/fields · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — GetById **live** · Step 4b **N/A** · DOMAIN-MAP Integration cite · **cấm invent** |
| **T-BE-MIG** | be | — | **n/a** | — | migration=**none** · RoadRouteEntity exists · **GAP-MOB-BE-BUILD-01** n/a |
| **T-BFF-01** | bff | — | **reuse** | — | Mobile.Bff RoadRoutes / catch-all **live** · **cấm** invent detail controller · optional Dev verify `dotnet build` (**không** TL) |
| T-QA-TAB-01 | qa cite | Dev dual PASS | pending | `/agent-qa-mobile` | Shell Tab **giữ** · pack `tabs: none` · **cấm** invent (`GAP-TAB-01`) · cite `tab-index-analy-review.md` |
| T-QA-CUC-MANG-LUOI-DETAIL | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` | Maestro slug `cuc-mang-luoi-detail` only · `yarn e2e-qa-mobile` · store PNG `qa/store/cuc-mang-luoi-detail` · RO fields + empty/retry · **chỉ** `/agent-qa*` · **cấm** `yarn e2e-qa` web |

**Serial Dev:** `/agent-dev-ios` (`T-IOS-CUC-NET-DETAIL`) → `/agent-dev-android` (`T-AND-CUC-NET-DETAIL`) · **cấm** 1 file task gộp hai nền · **cấm** enqueue sibling list · **cấm** invent API · **cấm** TL chạy build/e2e.

**Web form-type pack** (`T-UI-FORM` / Leave Full 5col / Grid) = **KEEP web** · **không** re-emit trên lane mobile sheet · packKind **sheet** → **không** paste `T-UI-LIST` (`GAP-TL-FORMTYPE-01` closed mobile).

---

## T-IOS-CUC-NET-DETAIL — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-CUC-NET-DETAIL` · `#sc-cuc-mang-luoi-detail` · `PH-10` · zones NAV · FIELDS · EMPTY · LOADING |
| Pattern | sheet detail RO push · frame proto ios |
| SA cite | API-01 GET · XCO=get_only · SHARE=inherit · TZ=n/a |

### UI (kit cite — `ui/html-to-native-map.md`)

| id | Kit | Notes |
|----|-----|-------|
| title / navBack | `LinmTopBar` / BackButton | «Chi tiết tuyến» · back → list · `#i-chevron-left` |
| code | `LinmDetailField` Text (RO) | Mã · empty→— · label 13 · value ≥16 |
| name | `LinmDetailField` Text (RO) | Tên |
| routeKind | `LinmDetailField` Text (RO) | Loại tuyến |
| roadClass | `LinmDetailField` Text (RO) | Cấp đường · optional |
| parent | `LinmDetailField` Text (RO) | Tuyến cha · conditional parentCode/Name |
| notes | `LinmDetailField` Text (RO) | Ghi chú · conditional |
| emptyMiss / btnRetry | `LinmEmptyChrome` / Button | 404/null/missing id · «Không tìm thấy…» / «Thử lại» |
| loading | Progress / HintText | «Đang tải…» in-flight |
| toast | `LinmToast` | catch err · **cấm** `UIAlert` |

### API wire

| FormMode | Endpoint |
|----------|----------|
| View open / Retry | `GET mobile-bff/api/v1/integration/road-routes/{id}` |
| write / list / export | **OUT** |

**Perm:** inherit RoadRoute read (SA SHARE=inherit) · **cấm** invent permission code.  
**Gates:** TZ=n/a · XCO=get_only · SHARE=inherit.  
**Offline:** RO empty+retry · **cấm** fake 200 · **cấm** enqueue.  
**DTO:** `RoadRouteDto` scalars · **cấm** fork.  
**DoD:** build PASS · field parity Design dual · kit map cite · entry hook `netDetail(id)` · **cấm** invent path · ghi `implement/ios.md`.

---

## T-AND-CUC-NET-DETAIL — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | same `DES-MOB-CUC-NET-DETAIL` · `#sc-cuc-mang-luoi-detail` |
| Pattern | same RO sheet · Material3 dual parity |
| SA cite | API-01 · same gates |

Same inventory / API / nav / empty/retry/loading/toast as iOS.  
**DoD:** `./gradlew :app:assembleDebug` PASS · `implement/android.md`.

---

## QA cite (không chạy ở TL)

- **T-QA-CUC-MANG-LUOI-DETAIL** · `/agent-qa-mobile` · e2eQa ON
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/ui/prototype/ios/index.html#sc-cuc-mang-luoi-detail`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-mang-luoi-detail/ui/prototype/android/index.html#sc-cuc-mang-luoi-detail`
- peerStdUrl= — (native · **cấm** mfeStdUrl) · DEM=web NetDetailPage PH-10 ref only

---

## GAP closed (TL mobile)

| GAP | Status |
|-----|--------|
| GAP-MOB-ACT-01/02 | closed — 1 action Chi tiết tuyến RO only |
| GAP-MOB-ACT-06/07 | closed — **cấm** start sibling list · **cấm** enqueue write |
| GAP-MOB-BFF-01 | closed — T-BFF reuse live · **cấm** invent |
| GAP-MOB-BE-BUILD-01 | n/a — no T-BE |
| GAP-TL-DEV-ASSIGN-01 | closed — `/agent-dev-ios` + `/agent-dev-android` |
| GAP-TL-FORMTYPE-01 | closed — packKind **sheet** · **không** paste web `T-UI-LIST`/`T-UI-FORM` |
| GAP-TL-LEAVE-01 | n/a — RO · Leave=N/A |
| GAP-TAB-01 | closed — pack `tabs: none` · shell giữ · cite tab-index |
| GAP-PKT-ROLE-01 | closed — roleOnly=team_lead · **không** chain Dev/QA this turn |

---

## Handoff

| To | Artifact |
|----|----------|
| Dev iOS | `/agent-dev-ios` · **T-IOS-CUC-NET-DETAIL** |
| Dev Android | `/agent-dev-android` · **T-AND-CUC-NET-DETAIL** (sau iOS) |
| QA | queued `/agent-qa-mobile` · T-QA-CUC-MANG-LUOI-DETAIL · T-QA-TAB-01 |
| compact | `handoff/team_lead-compact.md` |

**Next slash (queue · không chạy trong task này):** `/agent-dev-ios`
