# Team lead — Task — chup-hien-truong (Chụp hiện trường / Nhận diện mặt đường)

| Field | Value |
|-------|-------|
| feature | `chup-hien-truong` |
| title | [Mobile] [Vấn đề] -> Chụp hiện trường |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO+Design+SA · native sheet→**screen** push · zones `#sc-vis-capture` · **cấm** Kind A–G web / Grid / Report / invent tab / `mfeStdUrl`) |
| stack | `native_dual` |
| Feature Kind | **screen** (ship full push) · `DES-MOB-VIS-CAPTURE` · `#sc-vis-capture` · BY-URL `/chup-hien-truong` |
| route_confirm | **route_a** — `incident-list` `.vn-banner` `#i-camera` + AI hub chip → push `#sc-vis-capture` · Back / Bỏ qua → `incident-list` · tab shell `incident` active · `tabs: none` · **cấm** deep-link web / `mfeStdUrl` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/chup-hien-truong` · **cấm** `yarn start:std` / `mfeStdUrl` / `yarn e2e-qa` web · **cấm** e2e ở TL |
| prior · data_analy | **confirmed** · `_data-analy/chup-hien-truong-control-hint.md` · `chup-hien-truong-bff-endpoints.md` · `chup-hien-truong-action-tree.md` · `chup-hien-truong-real-data.md` · contentHash `sha256:chup-hien-truong-control-hint-20261120` · bffContentHash `sha256:chup-hien-truong-bff-20261120` · handoff `handoff/data_analy-compact.md` |
| prior · po | **confirmed** · `po/requirement.md` · `task_b2f1d668` · `handoff/po-compact.md` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · GAP-MOB-CHT-DUAL-01 **closed** · `task_46222f60` · `handoff/design-compact.md` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `solution_confirm=approve` · Step 4b **SKIP** · `task_ae73f69c` · `handoff/sa-compact.md` |
| taskId | `task_5f1f68d1` |
| updatedAt | `2026-11-20T09:45:00.000Z` |
| thisAction | **Chụp hiện trường / VIS** `#sc-vis-capture` only · PhotoRow + GPS Acc≤30 → `POST ai-vision/detect` → rows Class/Sev · **Gắn sự cố** / **Bỏ qua** · **cấm** gộp `camera-tuan` / `anh-vi-tri` / `phan-anh` / `cam-patrol` · **≠** overwrite peer `vis-capture` (share API only) |

**Cấm:** gộp sibling (`GAP-MOB-ACT-01/02`) · invent `api/v1/chup-hien-truong*` / `ChupHienTruongController` · ERP.* · WebView HTML · `mfeStdUrl` · `UIAlert` / `AlertDialog` · watermark Gói / device label / «Có mạng» / score % · fake lat/lng · gõ tay tọa độ · on-device vision · continuous finder · fake 200 / fake class · start sibling `pending_confirm` · enqueue Gắn/Bỏ qua/detect/camera/GPS · `scaffold_new` · TL chạy Step 4b / migration / e2e / `yarn build` / `yarn start:std` · gộp iOS+Android 1 task id · overwrite `vis-capture` module.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · proxy catch-all · **T-BFF n/a** |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` · AiVision + Incident + Patrol · **cấm ERP.*** · Step 4b **SKIP** (DTO live) |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | `POST ai-vision/uploads/init` · `PUT …/object` · `POST …/complete` (optional) · `POST ai-vision/detect` · `GET ai-vision/detections/{id}` · `GET patrol/sessions` · `POST incident/incidents` |
| kit | reuse map dual — `LinmTopBar` · SectionLabel · PhotoRow · `LinmListRow` · Badge · `LinmPrimaryButton` · `LinmSecondaryButton` · `LinmToast` · GPS deny `DES-MOB-GPS-DENY` · `LinmTabBar` shell · map `ui/html-to-native-map.md` · **không** `T-KIT-*` · `kit_missing_confirm` **none** |
| scaffold | repos **đã có** — **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| peer | `vis-capture` **keep wire** · share AiVision/Incident/Patrol only · **cấm** delete/rename peer · feature slug BY-URL = `chup-hien-truong` |
| Step 4b | **SKIP** — DTO Detect/CreateIncident live · **cấm** TL `/new-endpoint` / `/database-migration` · T-BE optional harden only |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: `incident-list` `.vn-banner` **Nhận diện mặt đường** / Chụp hiện trường `#i-camera` → **push** `#sc-vis-capture` `DES-MOB-VIS-CAPTURE` (route id BY-URL `/chup-hien-truong`). AI hub / chip = `shared_action` cùng route (**không** enqueue). Back leading · CTA **Bỏ qua** → `go('incident-list')`. Shell Tab 5 **giữ** · tab **`incident`** active · pack `tabs: none` (`GAP-TAB-01`). GPS deny → modal reuse `DES-MOB-GPS-DENY`. Offline attach → queue `OfflineQueueKind.incident` · sibling `patrol-offline` reuse (**cấm** re-own). **Cấm** invent tab 6 · **cấm** deep-link web / `mfeStdUrl`. |
| route_b | — không dùng |
| route_c | — không dùng |

IA lock (design · ux-analy · SA): `(auth) → Tab 5 · incident-list → push chup-hien-truong (#sc-vis-capture) · Back/Skip = list`. **Cấm** `TabView` / M3 `NavigationBar` thay `LinmTabBar`.

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm` · `android_repo_confirm` · `route_confirm=route_a` · `kit_missing_confirm=none` · `be_repo_confirm=rmms` · `2026-11-20T09:45:00.000Z`.

---

## Live gap (TL audit 2026-11-20)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-vis-capture` · slug `chup-hien-truong` | **DELTA** — ship / wire entry BY-URL · PhotoRow · GPS · detect · attach/skip · **≠** overwrite peer `vis-capture` paths nếu đã có (reuse module OK · route alias OK) | **T-IOS-CHT** |
| Android `#sc-vis-capture` · slug `chup-hien-truong` | **DELTA** — dual same · section «Ảnh hiện trường» + «Bỏ qua» **bắt buộc** | **T-AND-CHT** |
| `POST ai-vision/detect` (+uploads optional) | BFF catch-all · DTO live · App→Bff only | **T-CHT-API** (gộp trong T-IOS/T-AND wire) |
| `POST incident/incidents` | Create live + DetectionId · reuse CreateIncident | **reuse** · Gắn bind |
| `GET patrol/sessions` | live · optional Loc Route/Km | **reuse** optional |
| Mobile.Bff proxy | catch-all đủ | **T-BFF n/a** |
| Detect harden | SA optional · **không** chặn P1 client | **T-BE-CHT-DETECT** optional · **không** Step 4b |
| Schema / MIG | AccuracyM request-only | **T-BE-CHT-MIG n/a** |
| Kit dual | map Design · kit_missing **none** | **T-KIT n/a** |
| Entry banner / hub | toast→**push** VisCapture/CHT · **cấm** reimplement list/hub | Dev entry wire |
| Score % / continuous finder / on-device | OUT | **cấm** P1 |
| Sibling camera-tuan / anh-vi-tri / phan-anh / cam-patrol | OUT | **cấm** gộp / start |

---

## Tasks

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT-CHT | kit | — | **n/a** | — | Kit **đã map dual** · Design `kit_missing_confirm` **none** — **không** giao Dev kit |
| **T-IOS-CHT** | ios | SA · route_a | **pending** | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` packet · MVVM | Ship/wire `#sc-vis-capture` BY-URL `chup-hien-truong` · PhotoRow still · GPS gate ≤30 · detect/attach/offline · entry banner+hub · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · ghi `implement/ios.md` · covers T-CHT-01…06 |
| **T-AND-CHT** | android | SA · route_a · serial sau iOS preferred | **pending** | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · cùng ux packet | Same field/API/DoD dual · section «Ảnh hiện trường» + «Bỏ qua» **bắt buộc** (`GAP-MOB-CHT-DUAL-01`) · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-CHT-DETECT** | be | SA optional | **optional** | `/edit-mobile-feature` · `/agent-dev` BE | Harden detect stub only nếu cần · **cấm** invent path/DTO · **cấm** Step 4b / MIG · **không** chặn P1 client ship |
| **T-BE-CHT-MIG** | be | — | **n/a** | — | Step 4b **SKIP** · **cấm** `/database-migration` · **cấm** invent `rmms_chup_hien_truong` |
| T-BFF-CHT | bff | — | **n/a** | — | proxy catch-all đủ · **cấm** `ChupHienTruongController` |
| T-QA-CHT | qa | T-IOS-CHT · T-AND-CHT | pending | `/agent-qa-mobile` | AC slug `chup-hien-truong` · `yarn e2e-qa-mobile` · live sim 6.9" + emulator · store PNG `qa/store/chup-hien-truong` · **cấm** sibling in-scope · **cấm** `yarn e2e-qa` web |
| T-QA-TAB-01 | qa cite | Dev dual | pending | `/agent-qa-mobile` | Shell Tab 5 **giữ** · pack `tabs: none` · incident active · **cấm** invent (`GAP-TAB-01`) |

**1 action = 1 feature.** **Cấm** gộp sibling vào task file này như in-scope implement. Serial Dev: iOS → Android · **cấm** 1 id gộp hai OS. T-BE optional **không** chặn P1 client (SA · Step 4b SKIP).

### Sub-scope map (SA T-CHT → Dev)

| SA id | Covered by |
|-------|------------|
| T-CHT-01 shell+entry | T-IOS-CHT · T-AND-CHT |
| T-CHT-02 Photo+GPS | T-IOS-CHT · T-AND-CHT |
| T-CHT-03 detect bind | T-IOS-CHT · T-AND-CHT |
| T-CHT-04 attach/skip | T-IOS-CHT · T-AND-CHT |
| T-CHT-05 offline banners | T-IOS-CHT · T-AND-CHT |
| T-CHT-06 ApiClient wire | T-IOS-CHT · T-AND-CHT (App→Bff only) |

---

## T-IOS-CHT — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-VIS-CAPTURE` · `DES-MOB-GPS-DENY` · `#sc-vis-capture` · BY-URL `/chup-hien-truong` |
| Pattern | Full **screen** push (sheet pack → screen ship) · **không** bottom-sheet · frame proto 390×844 |
| Peer | Reuse `VisCapture` module OK nếu đã ship · **cấm** delete peer · route/entry slug = `chup-hien-truong` |

### UI (kit cite — `ui/html-to-native-map.md`)

| Field | Kit | Notes |
|-------|-----|-------|
| navBack | `LinmTopBar` leading `#i-chevron-left` + text **Vấn đề** | `go('incident-list')` |
| title | `LinmTopBar` | **Nhận diện mặt đường** fixed 17 |
| sectionPhoto | SectionLabel | **Ảnh hiện trường** · label **13** |
| photos | PhotoRow · `#i-camera` | still `openCapture('vision')` · filled preview · **cấm** continuous finder |
| rowLoc | `LinmListRow` | **Vị trí đã chốt** · GPS + live active session `.route` · empty/fail → `patrol.empty.active.route` · **cấm** demoLoc · label 13 / value ≥16 |
| rowAcc | `LinmListRow` | **Sai số định vị** · `±{n} m` từ device AccuracyM |
| rowClass | `LinmListRow` | **Phân loại** · bind live `DefectClass` · **cấm** fake «Nứt dọc» khi fail |
| rowSev | `LinmListRow` + Badge | **Mức** · bind `Severity` · Cao=orange · Nghiêm trọng=red · Trung bình/Thấp muted/green |
| btnAttach | `LinmPrimaryButton` | **Gắn sự cố** · POST create / queue · busy · disable !detect / !HasGps / deny |
| btnSkip | `LinmSecondaryButton` | **Bỏ qua** · local dismiss · **không** API |
| toastOk | `LinmToast` | **Đã gắn sự cố** |
| toastGpsBlock | `LinmToast` | thiếu GPS / AccuracyM > 30 · **không** POST detect |
| validationBanner | Banner Pattern B | validation / offline hint |
| gpsDeny | modal `DES-MOB-GPS-DENY` | deny · chặn detect + Gắn · **cấm** `UIAlert` |
| tabIncident | `LinmTabBar` | selected **Vấn đề** · label **13** |

**Cấm** ship foot Gói / device label / «Có mạng» / score % / thuật toán tên.

### Severity display map

| Severity | Badge |
|----------|-------|
| Cao | orange |
| Nghiêm trọng | red |
| Trung bình / Thấp | muted / green |

### Field bind (real-data · SA)

| uiField | → wire |
|---------|--------|
| photos | `ImageBase64` (P1) · optional uploads init/object/complete |
| rowLoc | sessions Route/Km → Create `RouteName`/`KmStart` · detect `RouteLabel` |
| rowAcc | `AccuracyM` request · gate ≤ 30 |
| rowClass | detect `DefectClass` → Create `Title`/`IncidentType` |
| rowSev | detect `Severity` |
| btnAttach | Create + `DetectionId` + `HasGps=true` · `RequestedAt` UTC |

### API / store

| Step | Spec |
|------|------|
| GPS | `GetCurrentLocationUseCase` · `CoreLocationReader` · stamp chốt · gate **AccuracyM ≤ 30** trước detect |
| Optional Loc | `FetchPatrolSessionsUseCase` filter `Status=Đang tuần` · fail/empty → empty Loc SSOT · Acc vẫn device |
| Detect | reuse `DetectAiVisionUseCase` → `POST ai-vision/detect` full body · Engine default `"P1"` · optional uploads |
| Attach | reuse `CreateIncidentUseCase` → `POST incident/incidents` |
| Fail detect | toast lỗi · **cấm** fake class |
| Fail attach / offline | `OfflineQueueStore` · `OfflineQueueKind.incident` · toast · sibling `patrol-offline` · Pattern B banner |
| Camera | still PhotoRow / field-reflect picker reuse · deny → toast · **cấm** fake detection |
| Token | Keychain Bearer + company headers · **cấm** URLSession trong View · App→Bff **only** |

### Router / shell

| Entry | Behavior |
|-------|----------|
| `IncidentListViewModel` banner `#i-camera` | **đổi** toast → push CHT/VisCapture (`setOnOpenVisCapture` / router · slug `chup-hien-truong`) |
| AI hub / chip | cùng push · shared_action |
| Back / Skip | pop → incident-list |
| Tab `.incident` | giữ list root · screen trên stack list |
| DI | `AppContainer` wire VM + location + detect + create + optional sessions |
| Paths | `Presentation/Features/VisCapture/*` reuse **hoặc** `ChupHienTruong/*` alias · copy VN SSOT · **cấm** overwrite peer wire destructively |

**Cấm** WebView HTML · VM→URLSession trực tiếp · invent `chup-hien-truong` API slug · App→RMMS trực tiếp.

### Build DoD

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
```

Fail → `build_fail_confirm` · **cấm** mark Dev done. Ghi `implement/ios.md`.

PrivacyInfo / `NSCameraUsageDescription` + location — Dev verify copy đủ «nhận diện mặt đường» / chụp hiện trường.

---

## T-AND-CHT — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng iOS · `#sc-vis-capture` · frame 412×915 |
| Pattern | Full screen · **không** bottom-sheet · Material chrome OK |

### UI / API

Cùng bảng field · severity map · bind · GPS gate · kit cite như T-IOS.  
Back: **icon-only** chevron OK (`GAP-MOB-ALIGN-01`).  
**HARD dual:** section **Ảnh hiện trường** + CTA **Bỏ qua** **bắt buộc** (`GAP-MOB-CHT-DUAL-01`).

### Router / shell

| Entry | Behavior |
|-------|----------|
| Incident list banner `#i-camera` | toast → **navigate** CHT/VisCapture |
| AI hub / chip | cùng route |
| Back / Skip | pop list |
| `MainTab.Incident` | list root · screen trên nav host |
| Paths | `presentation/feature/viscapture/*` reuse **hoặc** `chuphientruong/*` alias · **cấm** overwrite peer destructively |

### Build DoD

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

Fail → `build_fail_confirm` · **cấm** mark Dev done. Ghi `implement/android.md`.

---

## T-BE-CHT-DETECT — optional

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` |
| Scope | Optional harden `POST api/v1/ai-vision/detect` only nếu P1 stub thiếu · **cấm** invent `ChupHienTruong*` · **cấm** Step 4b / MIG |
| DoD | `dotnet build` `{BackendRoot}` khi chạy · **không** block T-IOS/T-AND |

**T-BE-CHT-MIG / T-BFF:** **n/a**.

---

## Device AC (PO · QA cite)

| id | Expect |
|----|--------|
| AC-NAV | Entry banner `#i-camera` + AI hub → `#sc-vis-capture` · Back/Skip → incident-list · tab incident |
| AC-PHOTO | PhotoRow still · preview · **cấm** continuous finder |
| AC-GPS | Device Acc · stamp Loc · **cấm** fake |
| AC-GATE | Acc > 30 → block detect + toast · deny → `DES-MOB-GPS-DENY` |
| AC-DET | POST detect bind Class/Sev · fail → toast · **cấm** fake class |
| AC-ATT | Gắn → create + DetectionId · busy · disable gate |
| AC-SKIP | Bỏ qua local dismiss · **không** API |
| AC-OFF | Attach fail → offline queue · Pattern B · patrol-offline reuse |
| AC-KIT | Kit map dual · **cấm** raw chrome / UIAlert |
| AC-BFF | App→Mobile.Bff only · paths AiVision/Incident/Patrol · **cấm** invent / ERP.* |

---

## ReviewUrl / proto (Design · Dev cite)

| Platform | Path |
|----------|------|
| iOS | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/ios/index.html` |
| Android | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/ui/prototype/android/index.html` |
| query | `?deny=1` · `?acc=35` |

Zones: `sc-vis-capture` · `sectionPhoto` · `photos` · `rowLoc` · `rowAcc` · `rowClass` · `rowSev` · `btnAttach` · `btnSkip` · `validationBanner` · `gpsDeny`.

---

## Handoff next

| Next | Slash | Notes |
|------|-------|-------|
| Dev iOS | `/agent-dev-ios` | T-IOS-CHT · implement/ios.md · **cấm** e2e TL |
| Dev Android | `/agent-dev-android` | T-AND-CHT · serial sau iOS preferred |
| QA | `/agent-qa-mobile` | T-QA-CHT · e2eQa ON · **chỉ** QA chạy `yarn e2e-qa-mobile` |
| Review | `/agent-review-mobile` | sau QA |

Compact: `handoff/team_lead-compact.md` · STATUS phase → `dev` · team_lead **confirmed**.
