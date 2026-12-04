# Team lead — Task — van-de-detail (Chi tiết sự cố)

| Field | Value |
|-------|-------|
| feature | `van-de-detail` |
| title | [Mobile] Chi tiết sự cố |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO+Design+SA · native BY-URL sheet `#INC-D`/`DES-MOB-INC-DETAIL` · **cấm** Kind A–G web / Grid / Report / invent tab / `mfeStdUrl` / bottom-sheet hub) |
| stack | `native_dual` |
| Feature Kind | **sheet** · `DES-MOB-INC-DETAIL` · `#INC-D` · BY-URL `/van-de/:id` |
| route_confirm | **route_a** — van-de card/icon → present/navigate `#INC-D` · GET by id · photos RO · peer CTAs nav-only · close POST · back → van-de · GPS map-focus on van-de · **cấm** invent tab / deep-link web / `mfeStdUrl` · **≠** overwrite `incident-detail` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/van-de-detail` · **cấm** `yarn start:std` / `mfeStdUrl` / `yarn e2e-qa` web · **cấm** e2e ở TL |
| prior · data_analy | **confirmed** · `_data-analy/van-de-detail-control-hint.md` · `van-de-detail-bff-endpoints.md` · `van-de-detail-action-tree.md` · `van-de-detail-real-data.md` · contentHash `sha256:van-de-detail-control-hint-20261120` · handoff `handoff/data_analy-compact.md` |
| prior · po | **confirmed** · `po/requirement.md` · AC-01…10 · `task_15461d83` · `handoff/po-compact.md` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual proto · GAP-MOB-VDD-DUAL-01 **closed** · `task_31b5fa63` · `handoff/design-compact.md` · design_confirm=approve |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `solution_confirm=approve` · Step 4b **N/A** · ROLE/GPS → Dev · `task_3b88c331` · `handoff/sa-compact.md` · contentHash `sha256:van-de-detail-sa-sol-20261120` |
| taskId | `task_f3de96e2` |
| updatedAt | `2026-11-20T18:25:00.000Z` |
| thisAction | **Chi tiết sự cố** only · GET `incident/incidents/{id}` · photos RO · peer nav (trao-đổi / ước lượng / giao việc) · POST close Note opt · **cấm** typed CRUD / assign POST / export invent · **≠** overwrite peer `incident-detail` |

**Cấm:** gộp sibling (`GAP-MOB-ACT-01/02`) · invent `api/v1/van-de*` / `VanDeDetailController` · ERP.* · WebView HTML · `mfeStdUrl` · fake GPS · assign POST trên detail · PUT/DELETE · Excel/export · `scaffold_new` · TL chạy Step 4b / migration / e2e / `yarn build` / `yarn start:std` · gộp iOS+Android 1 task id · overwrite `incident-detail`.

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · proxy catch-all · **T-BFF n/a** |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` · Incident GetById + Close · File object opt · **cấm ERP.*** · Step 4b **N/A** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| API P1 | `GET incident/incidents/{id}` · `POST incident/incidents/{id}/close` (Note opt) · optional `GET files/{id}/object` |
| kit | LargeTitle · Text · Badge · ListRow · Gallery RO · PeerButton · Textarea · Primary · Banner/Toast · map `ui/html-to-native-map.md` · kit_missing Design **none** · **không** `T-KIT-*` ship riêng |
| scaffold | repos **đã có** — **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| peer | `incident-detail` **keep** · siblings `van-de-trao-doi` · `uoc-luong` · `cong-viec` = nav-only · **cấm** delete/rename peer · feature slug BY-URL = `van-de/:id` |
| Step 4b | **N/A** — reuse Incident GetById + Close live · **cấm** TL `/new-endpoint` / `/database-migration` · T-BE n/a |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: **van-de** card/icon (sau van-de-moi) → BY-URL `/van-de/:id` → full screen `#INC-D`/`DES-MOB-INC-DETAIL` (packKind=`sheet` · **cấm** bottom-sheet). Flow: GET bind hero+rows+photos RO → peer CTAs nav-only → close Note opt → POST close · disable khi closed/completed · offline close queue. GPS bind DTO only → map-focus `van-de?view=map&focus=` · **cấm** fake coords (`GAP-MOB-VDD-GPS-01`). Assign CTA roleCaps (`GAP-MOB-VDD-ROLE-01`). GET fail → banner+retry · 404 → empty. Back → van-de. Shell Tab **giữ** · incident tab active · pack `tabs: none` (`GAP-TAB-01`). **Cấm** invent tab · **cấm** deep-link web / `mfeStdUrl` · **≠** overwrite `incident-detail`. |
| route_b | — không dùng |
| route_c | — không dùng |

IA lock (design · ux-analy · SA): `(auth) → van-de → /van-de/:id (#INC-D) · GET → close|peer-nav · back van-de`. **Cấm** `TabView` / M3 `NavigationBar` thay shell.

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm` · `android_repo_confirm` · `route_confirm=route_a` · `kit_missing_confirm=approve` · `be_repo_confirm=rmms` · `2026-11-20T18:25:00.000Z`.

---

## Live gap (TL audit 2026-11-20)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#INC-D` · slug `van-de/:id` | **DELTA** — ship/wire sheet BY-URL · GET bind · photos RO · peer CTAs · close · roleCaps · GPS | **T-IOS-VDD** |
| Android `#INC-D` · slug `van-de/:id` | **DELTA** — dual same · zones 1-1 proto | **T-AND-VDD** |
| UseCases GetById · Close · File object opt | Client wire · banner+retry · offline close · **cấm** invent | **T-VDD-IOS-02** / **T-VDD-AND-02** (gộp T-IOS/T-AND) |
| Peer CTAs · roleCaps · GPS no fake | Nav-only · GAP ROLE/GPS → Dev | **T-VDD-IOS-03** / **T-VDD-AND-03** |
| `GET/POST incident/incidents/{id}` | BFF proxy · App→Bff only · CloseIncidentRequest live | wire trong T-IOS/T-AND |
| Mobile.Bff proxy | catch-all đủ | **T-BFF n/a** |
| Schema / MIG | reuse live · Step 4b N/A | **T-BE-VDD-MIG n/a** |
| Kit dual | Design kit_missing **none** · map html-to-native | **T-KIT n/a** (ship trong screen) |
| Sibling incident-detail / trao-doi / uoc-luong / cong-viec | OUT overwrite / gộp implement | **cấm** |
| invent `van-de*` API / ERP.* | OUT | **cấm** P1 |

---

## Tasks

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT-VDD | kit | — | **n/a** | — | Kit **đã map dual** · Design kit_missing **none** — ship controls trong screen · **không** giao Dev kit pack riêng |
| **T-IOS-VDD** | ios | SA · route_a | pending | `/agent-dev-ios` · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` packet · MVVM | Ship/wire `#INC-D` BY-URL `van-de/:id` · GET bind · photos RO · peer CTAs · close · roleCaps · GPS no fake · banner+retry · offline · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · ghi `implement/ios.md` · covers T-VDD-IOS-01…03 |
| **T-AND-VDD** | android | SA · route_a · serial sau iOS preferred | pending | `/agent-dev-android` · `/android-new-screen` · `/dev-android-compose` · `/android-new-api-call` · cùng ux packet | Same field/API/DoD dual · zones 1-1 (`GAP-MOB-VDD-DUAL-01` closed Design) · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` · covers T-VDD-AND-01…03 |
| **T-BE-VDD** | be | — | **n/a** | — | Step 4b N/A · reuse GetById+Close · **cấm** invent path/DTO · **cấm** Step 4b / MIG |
| **T-BE-VDD-MIG** | be | — | **n/a** | — | Step 4b **N/A** · **cấm** `/database-migration` · **cấm** invent `rmms_van_de_detail` |
| T-BFF-VDD | bff | — | **n/a** | — | proxy catch-all đủ · **cấm** `VanDeDetailController` |
| T-QA-VDD | qa | T-IOS-VDD · T-AND-VDD | pending | `/agent-qa-mobile` | AC slug `van-de-detail` · `yarn e2e-qa-mobile` · live sim 6.9" + emulator · store PNG `qa/store/van-de-detail` · **cấm** sibling in-scope · **cấm** `yarn e2e-qa` web |
| T-QA-TAB-01 | qa cite | Dev dual | pending | `/agent-qa-mobile` | Shell Tab **giữ** · pack `tabs: none` · incident tab active · **cấm** invent (`GAP-TAB-01`) |

**1 action = 1 feature.** **Cấm** gộp sibling vào task file này như in-scope implement. Serial Dev: iOS → Android · **cấm** 1 id gộp hai OS. T-BE **n/a** · **không** chặn P1 client (SA · Step 4b N/A).

### Sub-scope map (SA → Dev)

| SA / flow id | Covered by |
|--------------|------------|
| T-VDD-IOS-01 Sheet INC-D GET bind + chrome | T-IOS-VDD |
| T-VDD-IOS-02 UseCases GetById · Close · File opt · offline · banner | T-IOS-VDD |
| T-VDD-IOS-03 Peer CTAs · roleCaps · GPS no fake · map-focus | T-IOS-VDD |
| T-VDD-AND-01..03 Mirror Android | T-AND-VDD |
| T-VDD-QA-01 Maestro dual | T-QA-VDD |
| T-BE | **n/a** |

---

## T-IOS-VDD — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-INC-DETAIL` · `#INC-D` · `#hero` · `#rows` · `#detail.photos` · `#entry.chatIcon` · `#peer.estimate` · `#assignCta` · `#close.note` · `#detail.close` · `#loadError` · `#empty404` · BY-URL `/van-de/:id` |
| Pattern | **Full screen sheet** · frame proto 390×844 · map `ui/html-to-native-map.md` · **cấm** bottom-sheet |
| Peer | `incident-detail` keep · CTAs → `van-de-trao-doi` · `uoc-luong` · `cong-viec` · **cấm** delete peer |

### UI (kit cite — `ui/html-to-native-map.md`)

| Field | Kit | Notes |
|-------|-----|-------|
| pageTitle | LargeTitle | **Chi tiết sự cố** · `#INC-D` owns chrome |
| code / status | Text · Badge | GET IncidentDto · `#hero` |
| rows.* | ListRow | loại/tuyến/Km/mức/GPS/… · `#rows` |
| photos | Gallery RO | mediaIds · pins · File opt · `#detail.photos` |
| btnChat | PeerButton | → van-de-trao-doi · `#entry.chatIcon` |
| btnEstimate | PeerButton | → uoc-luong · `#peer.estimate` |
| btnAssign | PeerButton | roleCaps → cong-viec · `#assignCta` · GAP-MOB-VDD-ROLE-01 |
| closeNote / btnClose | Textarea · Primary | POST close Note opt · disable closed · `#close.note` · `#detail.close` |
| loadError / empty404 | Banner · Empty | GET fail retry · 404 · `#loadError` · `#empty404` |
| GPS | ListRow / chip | DTO HasGps/Lat/Lng only · map-focus van-de · **cấm** fake (`GAP-MOB-VDD-GPS-01`) |

### API / state

- GET `incident/incidents/{id}` → bind all RO fields
- POST `incident/incidents/{id}/close` · `CloseIncidentRequest.Note` opt · offline queue
- optional GET `files/{id}/object` for photos
- **OUT:** invent `api/v1/van-de*` · assign POST · PUT/DELETE · Excel/export · ERP.* · mfeStdUrl

### AC map (PO AC-01…10)

| AC | Dev note |
|----|----------|
| AC-01 live bind | GET → hero/rows |
| AC-02 photos RO | Gallery · no edit invent |
| AC-03 peer nav | chat / estimate / assign routes |
| AC-04 assign caps | hide/disable without roleCaps |
| AC-05 close | POST · toast · refresh/disable |
| AC-06 GET fail | banner+retry |
| AC-07 GPS no fake | DTO only · map-focus |
| AC-08 back/title | Chi tiết sự cố · back van-de |
| AC-09 phone≤430 | proto frame |
| AC-10 dual | Design closed · implement zones 1-1 |

### DoD

- Screen wired BY-URL · live bind · close · peer nav · roleCaps · GPS
- `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS
- `implement/ios.md` written · **cấm** invent API / overwrite peer

---

## T-AND-VDD — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | same as iOS · proto android · dual 1-1 |
| Pattern | Full screen Compose · **cấm** bottom-sheet |
| DoD | Same field/API/AC · `./gradlew :app:assembleDebug` PASS · `implement/android.md` |

Mirror T-IOS-VDD UI/API/AC · serial sau iOS preferred · **cấm** gộp 1 task id hai OS.

---

## T-QA-VDD (queued)

- AC-01…10 · Maestro dual · `yarn e2e-qa-mobile` · store `qa/store/van-de-detail`
- Proto query parity: `?fail=1` · `?closed=1` · `?nogps=1` · `?nocaps=1` · `?404=1`
- **Cấm** TL/Dev chạy e2e · **cấm** `yarn e2e-qa` web / `mfeStdUrl`

---

## Handoff next

| Next | Slash | Notes |
|------|-------|-------|
| Dev iOS | `/agent-dev-ios` | T-IOS-VDD · GAP ROLE/GPS |
| Dev Android | `/agent-dev-android` | T-AND-VDD serial |
| QA | `/agent-qa-mobile` | T-QA-VDD · e2eQa ON queued |

**TL DoR PASS** · compact `handoff/team_lead-compact.md` · STATUS team_lead **confirmed** · next Dev pending.
