# Team lead — Task — van-de (mobile list · Quản lý vấn đề · VN `/van-de`)

| Field | Value |
|-------|-------|
| feature | `van-de` |
| title | [Mobile] Quản lý vấn đề (`/van-de`) |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` (list INC-L · filter sheet+chips+orgBand · cards · FAB nav · **cấm** typed CRUD / export) |
| packKind | **`list`** (PO + Design + SA confirm) |
| stack | `native_dual` |
| Feature Kind | **list** · `#sc-van-de` / `INC-L` · `DES-MOB-VD-LIST` · peer `#sc-incident-list` · **cấm** Kind A–G web / Grid / Report / `mfeStdUrl` |
| route_confirm | **route_a** (autoApprove=ON) — Home tile «Vấn đề» + shell tab Incident → push/root **`/van-de`** `INC-L` · back → `trang-chu` · FAB/banner → sibling `van-de-moi` (toast P1 nếu chưa ship) · map segment → peer `ban-do` · **cấm** `mfeStdUrl` / Modal route |
| ios_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · **path** (repos đã có · **không** `scaffold_new`) |
| android_repo_confirm | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · **path** (repos đã có · **không** `scaffold_new`) |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/van-de` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role TL |
| prior · data_analy | **confirmed** · `_data-analy/van-de-*` · compact `handoff/data_analy-compact.md` · `task_ad71cb31` |
| prior · po | **confirmed** · `po/requirement.md` · compact `handoff/po-compact.md` · AC-VD-01..16 · `task_23829505` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual INC-L · `design_confirm=approve` · `kit_missing_confirm=implement_kit` · `task_db4ca65d` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `solution_confirm=approve` · `be_repo_confirm=rmms` · Step 4b **SKIP** · compact `handoff/sa-compact.md` · `task_b0043a3c` |
| taskId | `task_d505a2f3` |
| updatedAt | `2026-11-20T00:45:00.000Z` |
| contentHashPrior | `sha256:van-de-sa-sol-20261120` |
| contentHash | `sha256:van-de-tl-task-20261120` |
| thisAction | **List INC-L** only · GET `incident/incidents` + filter query · sheet+chips+orgBand · write-nav siblings · map=peer `ban-do` · **cấm** gộp moi/detail/checklist/trao-doi · **cấm** invent `api/v1/van-de` |

**Cấm:** gộp `van-de-moi` / `van-de-detail` / `van-de-checklist` / `van-de-trao-doi` in-scope (`GAP-MOB-ACT-01/02`) · invent `api/v1/van-de` / `VanDeController` / ERP.* · invent GeoJSON · export · POST create/close/assign trên slug · WebView HTML · `mfeStdUrl` · `UIAlert` / `AlertDialog` · raw `List`/`LazyColumn` product chrome · hardcode cards khi GET OK (`GAP-MOB-REAL-02`) · demo/mock ship (SA live-only `[]`) · start sibling `pending_confirm` (`GAP-MOB-ACT-06`) · enqueue filter sibling packs (`GAP-MOB-ACT-07`) · `scaffold_new` · Step 4b / migration · TL e2e / `yarn build` / `yarn start:std` · Write native code (trừ task MD).

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · catch-all Incident |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP **Incident** · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| Auth | Bearer + `X-Company-Id` + `X-Timezone` interceptor chung |
| API P1 | `GET incident/incidents?page=1&pageSize=50` (+ search/status/severity/incidentType/routeName/fromDate/toDate/group/km*) · `GET integration/road-routes/search` · optional patrol sessions/findings |
| kit | reuse dual — `LinmTopBar`/`LargeTitle` · `LinmSegment` · chips · orgBand · list card · `LinmFAB` · bottom sheet · `LinmEmptyChrome` · `LinmToast` · map `ui/html-to-native-map.md` · Design `kit_missing_confirm=implement_kit` · **không** `T-KIT-*` riêng |
| peer | `incident-list` (shipped list) · `ban-do` (map embed) · CTX cite · **không** overwrite peer STATUS |
| scaffold | repos **đã có** · IncidentList **SHIPPED** dual — **không** `scaffold_new` · **không** `/mobile-app-architecture` trước Dev |
| Step 4b | **SKIP / N/A** — reuse live Incident GET · **không** `/new-endpoint` / `/database-migration` / `/create-bff-api-feature` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Entry: Home «Vấn đề» + shell Incident tab → surface VN **`/van-de`** · `#sc-van-de` / `INC-L` · `DES-MOB-VD-LIST` (reuse composition peer `IncidentList/*` · **cấm** fork folder `VanDe/` nếu không cần). Back → `trang-chu` / Home. Segment **Danh sách** = stay · **Bản đồ** → peer `ban-do` embed (**cấm** invent GeoJSON). Trailing **Lọc** → `filter.sheet` (Apply → GET query) · chips status/severity · orgBand summary. Trailing checklist → write-nav `van-de-checklist` (toast P1 nếu chưa ship). Banner.vis + FAB → `van-de-moi` (toast P1). Card → `van-de-detail` (toast P1 + pass Id). Tab 5 shell **giữ**. Deep link / shell route VN **`/van-de`**. |
| route_b | — không dùng (không deep-link web / `mfeStdUrl`) |
| route_c | — không dùng (không invent tab mới) |

IA lock:

```
(auth) Login → Tab 5
  Trang Chủ → tile «Vấn đề» ─┐
  shell tab Incident ─────────┼→ /van-de INC-L DES-MOB-VD-LIST  ← this pack
      ← back trang-chu
      → segment map = peer ban-do
      → filter.sheet + chips + orgBand → GET incident/incidents
      → FAB/banner = van-de-moi (toast P1)
      → card = van-de-detail (toast P1)
      → checklist trailing = van-de-checklist (toast P1)
  Tab 5 shell giữ
```

AskQuestion (autoApprove=ON · không chờ board): `ios_repo_confirm=path` · `android_repo_confirm=path` · `route_confirm=route_a` · `version_mismatch_action=recheck_new` · `2026-11-20T00:45:00.000Z`.

---

## Live gap (TL audit 2026-11-20)

| Surface | Live | TL task |
|---------|------|---------|
| iOS IncidentList feature | **SHIPPED** `Presentation/Features/IncidentList/*` · `#sc-incident-list` · GET live · filter = **toast only** (chưa sheet/chips/orgBand) | **T-VD-IOS-01..04** = **DELTA** VN `/van-de` · a11y `#sc-van-de`/`INC-L` · Design filter sheet+chips+orgBand · query GET · **cấm** fork `VanDe/` nếu reuse đủ |
| Android IncidentList feature | **SHIPPED** `presentation/feature/incidentlist/*` · cùng gap filter toast | **T-VD-AND-01..04** = **DELTA** same dual |
| `GET incident/incidents` | BE + BFF **live** · app đã fetch list | **reuse** · bind query filter · **cấm** invent `van-de` path |
| `GET integration/road-routes/search` | BFF/BE live (SA) | filter sheet route typeahead · **reuse** |
| Map segment | peer `ban-do` / gis | **embed peer** · **cấm** invent GeoJSON |
| Empty / offline | live-only `[]` + toast/retry (IncidentList already live-only) | giữ SA · **cấm** mock/demo cards ship |
| Sibling moi/detail/checklist/trao-doi | `pending_confirm` | toast P1 / write-nav · **cấm** start packs |
| New BE / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |
| Kit | Design `implement_kit` · chrome dual có | Dev map kit · **cấm** `T-KIT-*` task riêng |

---

## Tasks

| id | layer | deps | status | skills / `devSlash` | DoD |
|----|-------|------|--------|---------------------|-----|
| T-KIT-VD | kit | — | **n/a** | — | `kit_missing_confirm=implement_kit` · Dev map kit trong T-VD-* · **không** giao kit task riêng |
| **T-VD-IOS-01** | ios | SA · route_a | pending | **`/agent-dev-ios`** · `/ios-new-screen` · `/dev-ios-swiftui` · `/mobile-ui-ux-analy` | Shell/route VN `/van-de` · `#sc-van-de`/`INC-L` · LargeTitle/TopBar · segment list/map · back `trang-chu` · reuse `IncidentList/*` · **cấm** fork vô ích |
| **T-VD-IOS-02** | ios | T-VD-IOS-01 | pending | **`/agent-dev-ios`** | `filter.sheet` + chips status/severity + orgBand · Apply → GET query params · road-routes search · persist filter · **cấm** toast-only filter giữ làm P1 |
| **T-VD-IOS-03** | ios | T-VD-IOS-01 | pending | **`/agent-dev-ios`** · `/ios-new-api-call` | Cards bind IncidentDto · empty/error/offline live-only + `LinmToast`/retry · **cấm** mock · **cấm** UIAlert |
| **T-VD-IOS-04** | ios | T-VD-IOS-01 | pending | **`/agent-dev-ios`** | FAB/banner → moi · card → detail · checklist trailing · map → peer ban-do · toast P1 siblings · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** (+ iPad Pro 13" M5) PASS · `implement/ios.md` |
| **T-VD-AND-01** | android | SA · route_a | pending | **`/agent-dev-android`** · `/android-new-screen` · `/dev-android-compose` | Same shell/route dual · `testTag("sc-van-de")` · reuse `incidentlist/*` |
| **T-VD-AND-02** | android | T-VD-AND-01 | pending | **`/agent-dev-android`** | Same filter sheet+chips+orgBand + query · Material chrome OK |
| **T-VD-AND-03** | android | T-VD-AND-01 | pending | **`/agent-dev-android`** · `/android-new-api-call` | Same cards/empty/offline · **cấm** AlertDialog |
| **T-VD-AND-04** | android | T-VD-AND-01 | pending | **`/agent-dev-android`** | Same write-nav + map peer · `./gradlew :app:assembleDebug` PASS · `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | Step 4b **SKIP** · reuse Incident GET · **cấm** invent van-de |
| **T-BE-MIG** | be | — | **n/a** | — | **không** `/database-migration` · TZ display-local/filter-ICT · XCO forward-only · SHARE n/a |
| **T-VD-QA-01** | qa | T-VD-IOS-* · T-VD-AND-* | pending | `/agent-qa-mobile` | AC-VD-01..16 · zones INC-L · `yarn e2e-qa-mobile` · store `qa/store/van-de` · **cấm** e2e ở TL |

**1 action = 1 feature `van-de`.** Serial Dev: iOS → Android (cùng field/API). Sibling giữ `pending_confirm` — **cấm** auto start.

---

## T-VD-IOS-01 — shell / route / chrome

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-VD-LIST` · `INC-L` · `#sc-van-de` · peer `#sc-incident-list` · `DES-MOB-TABBAR` |
| Pattern | List tab-root / push · **không** Modal route |
| `devSlash` | `/agent-dev-ios` |

### Scope

1. VN owner `/van-de` · screen id `#sc-van-de` / zone `INC-L` (alias/keep peer id cho compat nếu reuse).
2. Reuse `IncidentListView` / VM / UseCases — **cấm** copy folder `VanDe/` trừ khi reuse không đủ Design.
3. Chrome: LargeTitle **Quản lý vấn đề** · trailing Lọc + checklist · segment Danh sách / Bản đồ sự cố.
4. Entry Home + shell Incident · back → `trang-chu`.

### OUT

fork map engine · invent tab · `mfeStdUrl` · `UIAlert`.

---

## T-VD-IOS-02 — filter sheet + chips + orgBand

### Scope

1. `filter.sheet` bottom sheet: search · route (road-routes/search) · kind · status · severity · date · group · km* · Today/Apply.
2. Chips: status `''/open` · severity `high/medium` (Design inventory).
3. orgBand: `page.summary` / group band.
4. Apply → GET `incident/incidents` với query params · filter persist in-session.
5. **Thay** toast-only filter P1 peer.

### OUT

export · invent filter API · ERP.*.

---

## T-VD-IOS-03 — cards + empty/offline

### Scope

1. Card bind: title · type · place (RouteName+Km · **cấm** fake GPS) · person · time · status · HasGps display-only.
2. Appear GET live · empty `[]` → EmptyChrome · fail/offline → toast + retry · screen **vẫn mở**.
3. **Cấm** demo/mock cards khi ship · **cấm** invent PlaceName/OrgName.

### OUT

POST create/close/assign · prefetch detail bắt buộc · invent cache SSOT.

---

## T-VD-IOS-04 — write-nav + map + build

### Scope

1. FAB + banner.vis → `van-de-moi` (toast P1 nếu chưa ship).
2. Card tap → `van-de-detail` + Id (toast P1).
3. Checklist trailing → `van-de-checklist` (toast P1).
4. Segment map → peer `ban-do` · **cấm** invent GeoJSON.
5. Build: `xcodegen` + `xcodebuild` dest **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** PASS · `implement/ios.md`.

### OUT

start sibling packs · e2e ở Dev trừ khi role QA.

---

## T-VD-AND-01..04 — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng iOS · `testTag("sc-van-de")` · frame Design Android |
| Pattern | List · bottom sheet filter · Material chrome OK |
| `devSlash` | `/agent-dev-android` |

Cùng field/API/DoD dual với T-VD-IOS-01..04.  
DoD build: `./gradlew :app:assembleDebug` PASS · `implement/android.md`.  
**Cấm** AlertDialog.

---

## T-BE-* — n/a

| id | Why |
|----|-----|
| T-BE-API | SA: Step 4b **SKIP** · API-01..04 live · **cấm** invent van-de |
| T-BE-MIG | entity/migration **none** · TZ/XCO/SHARE per SA |

---

## Device / field AC (Dev + QA cite)

| ID | Cite |
|----|------|
| AC-VD-01..16 | `po/requirement.md` · appear live · empty/error/offline · filter persist · map embed · write-nav · dual · token · no raw alert |
| Zones | INC-L · filter.sheet · chips · orgBand · banner.vis · fabCreate · incident.map · card.* |
| Gates | TZ display-local/filter-ICT · XCO forward-only · SHARE n/a |

---

## Skills / DoD matrix (Dev)

| Task | Skills | Build gate |
|------|--------|------------|
| T-VD-IOS-01..04 | `/agent-dev-ios` · `/dev-ios-swiftui` · `/ios-new-screen` | xcodebuild **iPhone 17 Pro Max** + **iPad Pro 13-inch (M5)** |
| T-VD-AND-01..04 | `/agent-dev-android` · `/dev-android-compose` · `/android-new-screen` | `./gradlew :app:assembleDebug` |
| T-BE-* | — | **n/a** |
| T-VD-QA-01 | `/agent-qa-mobile` | `yarn e2e-qa-mobile` only at QA |

Field parity dual · BFF prefix · kit cite `ui/html-to-native-map.md` · reviewUrl dual Design.

---

## Handoff next

| Next | Slash | Notes |
|------|-------|-------|
| Dev iOS | `/agent-dev-ios` | T-VD-IOS-01..04 |
| Dev Android | `/agent-dev-android` | T-VD-AND-01..04 (sau iOS) |
| QA | `/agent-qa-mobile` | queued e2eQa · **cấm** TL chạy e2e |

compact: `specs/van-de/handoff/team_lead-compact.md`  
STATUS: phase → `dev` sau PASS TL.
