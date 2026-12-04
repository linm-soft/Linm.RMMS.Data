# Team lead — Task — ban-do-tuan (mobile map)

| Field | Value |
|-------|-------|
| feature | `ban-do-tuan` |
| title | [Mobile] Bản đồ tuần |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`map`** (PO + Design + SA confirm) |
| stack | `native_dual` |
| Feature Kind | **map** push `#sc-ban-do-tuan` · **cấm** Kind A–G web / Grid / Report / hub AC |
| formPattern | N/A (Map full · FormMode none) |
| route_confirm | **route_a** (autoApprove=ON) — entry `/ban-do-tuan` → push `#sc-ban-do-tuan` / `DES-MOB-BDT` · back pop hub · appear live overlay · Ghim GPS+opt chainage · nav check-in = sibling · **cấm** Fit / OSM.org / mfeStdUrl / POST-on-map |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/ban-do-tuan` · **cấm** `yarn start:std` / `mfeStdUrl` |
| prior · data_analy | **confirmed** · `_data-analy/ban-do-tuan-*.md` · contentHash `sha256:ban-do-tuan-control-hint-20261118` · bffContentHash `sha256:ban-do-tuan-bff-20261118` · realDataHash `sha256:ban-do-tuan-real-data-20261118` · `task_1dd64697` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_c8c79eaa` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#sc-ban-do-tuan` · `handoff/design-compact.md` · `task_31acc4f2` · `design_confirm=approve` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · Step4b=N/A · `task_2e36e29e` |
| taskId | `task_37f624c3` |
| updatedAt | `2026-11-18T19:47:39.000Z` |
| thisAction | **Bản đồ tuần** `#sc-ban-do-tuan` · live sessions+check-ins+plan-points · MapLibre clip MVT · basemap std/sat · locate · legend · next-card · Ghim GPS+opt chainage label · dual chrome · peer patrol-map shared_action · **cấm** Fit / OSM.org / invent API / POST check-in on map |

**Cấm:** invent `GET ban-do-tuan` / `PatrolMapController` · fork peer `patrol-map` DTO · drawings* / asset geojson P1 · Fit chip · OSM.org chip · WebView HTML · `LinmMap` kit · ERP.* · `mfeStdUrl` · `UIAlert` / `AlertDialog` · raw `TabView` / M3 `NavigationBar` · POST/edit chainage on map · openSheet check-in on map · Step 4b / migration / e2e ở TL · implement code (trừ task MD).

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` · Patrol+Gis · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| kit | reuse chrome · map = **feature** `GisClipMapView` MapLibre dual · `LinmTopBar` · `LinmPrimaryButton` · `LinmChip` · `LinmMapPinGlyph` · `LinmToast` · `LinmTabBar` · map `ui/html-to-native-map.md` · **không** `T-KIT-*` · **cấm** `LinmMap` kit · **cấm** osmdroid PBF |
| scaffold | repos **đã có** · **không** `scaffold_new` · peer patrol-map MapLibre host **reuse** patterns |
| Step 4b | **N/A** — reuse live Patrol+Gis · **không** `/new-endpoint` / `/database-migration` / `/create-bff-api-feature` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Owner slug `/ban-do-tuan` → push `#sc-ban-do-tuan` / `DES-MOB-BDT`. Back → pop hub (patrol-home / field). Appear → `GET patrol/sessions` → active «Đang tuần» → `check-ins` + `plan-points` bind overlay + next card · tiles clip. Ghim → loc live + opt `GET gis/chainage` **label** · toast deny/timeout · **cấm** fake lat/lng · **cấm** POST. Nav **Ghi điểm tuần** → sibling check-in sheet · **cấm** POST trên map · **cấm** enqueue sibling. Basemap Tiêu chuẩn·Vệ tinh · locate me-dot · legend isolate · **cấm** Fit · **cấm** OSM.org. Tab 5 shell **giữ**. |
| route_b | — không dùng (không deep-link web / mfeStdUrl) |
| route_c | — không dùng (không invent tab) |

IA lock: `(auth) Login → Tab 5 · Tuần đường hub → push #sc-ban-do-tuan · back pop hub`. Peer `patrol-map` = **shared_action** reuse overlay APIs · **cấm** fork / re-enqueue peer. **Cấm** invent tab · **cấm** Modal/Sheet child on map · **cấm** invent map API.

AskQuestion (autoApprove=ON): `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `2026-11-18T19:47:39.000Z`.

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-ban-do-tuan` | **DELTA** — Design dual prototype · native screen **chưa** ship owner slug | **T-IOS-BAN-DO-TUAN** |
| Android `#sc-ban-do-tuan` | **DELTA** — same | **T-AND-BAN-DO-TUAN** |
| `GET patrol/sessions` · check-ins · plan-points | BE + Mobile.Bff proxy **live** | **reuse** · bind overlay + next |
| `gis/tiles` · opt `gis/chainage` | live | **reuse** · clip MVT · Ghim label |
| Peer `patrol-map` MapLibre / Patrol repo | shared_action patterns | **reuse** · **cấm** fork DTO |
| Entry hub → `/ban-do-tuan` | **DELTA** wire push owner slug | phần T-IOS/AND |
| Basemap std/sat · locate · legend | Design OUT Fit/OSM | **DELTA** · **cấm** Fit / OSM.org |
| Ghim GPS + opt chainage label | SA PASS | **DELTA** · POST = sibling |
| Nav check-in | sibling sheet | **nav only** · **cấm** POST on map |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |

---

## Tasks

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT | kit | — | **n/a** | — | Chrome kit **đã map dual** · map = feature composition · Design `kit_missing_confirm` **N/A** |
| **T-IOS-BAN-DO-TUAN** | ios | SA · route_a | pending | `/agent-dev-ios` · `/agent-dev-oms-map` · `/ios-new-screen` · `/dev-ios-swiftui` | New `#sc-ban-do-tuan` MapLibre clip · zones BDT-00..11 · live overlay bind · Ghim+chainage label · **cấm** Fit/OSM/POST-on-map · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · ghi `implement/ios.md` |
| **T-AND-BAN-DO-TUAN** | android | SA · route_a | pending | `/agent-dev-android` · `/agent-dev-oms-map` · `/dev-android-compose` | Same zones · `GisClipMapView` MapLibre BFF MVT · **cấm** osmdroid PBF · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — Patrol+Gis **live** · Step 4b **N/A** |
| **T-BE-MIG** | be | — | **n/a** | — | **không** `/database-migration` · migration=none |
| T-QA-BAN-DO-TUAN | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` | AC slug `ban-do-tuan` · `yarn e2e-qa-mobile` **ok:true** · store PNG `qa/store/ban-do-tuan` · **cấm** `yarn e2e-qa` web · **cấm** mfeStdUrl |

**1 action = 1 feature.** **Cấm** gộp sibling check-in sheet / tracks API / drawings* / invent ban-do-tuan path vào task file này như in-scope implement.

---

## T-IOS-BAN-DO-TUAN — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-BDT` · BDT-00..11 · `#sc-ban-do-tuan` |
| Pattern | Push map full · **không** Modal/Sheet child · frame proto 390×844 |
| Feature path | `Presentation/Features/BanDoTuan/*` (hoặc PatrolMap reuse alias **không** fork DTO) |

### UI (kit cite — `ui/html-to-native-map.md`)

| Field | Zone | Kit | Notes |
|-------|------|-----|-------|
| navBack | BDT-01 | `LinmTopBar` leading text | **Tuần đường** · pop hub · dual chrome iOS text |
| title | BDT-02 | `LinmTopBar` | NavTitle Bản đồ tuần / session |
| navCheckin | BDT-03 | `LinmTopBar` trailing | e2e `btn-map-checkin` → **sibling** sheet · **cấm** POST trên map |
| mapHost | BDT-04 | `GisClipMapView` MapLibre | e2e `map-bdt-host` · clip MVT · overlays live · **cấm** WebView |
| nextTitle | BDT-05 | feature card Text | bind plan-points · empty → toast · map mở |
| pinHere | BDT-06 | `LinmPrimaryButton` + `LinmMapPinGlyph` | e2e `btn-pin-here` · loc live · opt chainage label · toast deny/timeout |
| baseStd/Sat | BDT-07 | `ChipWrap` + `LinmChip` | e2e `mb-clip` `mb-sat` · **cấm** OSM.org · **cấm** Fit |
| locateMe | BDT-08 | `LinmChip` | e2e `mb-locate` · me-dot · **cấm** Fit |
| lg* | BDT-09 | `ChipWrap` + `LinmChip` | e2e `lg-all`…`lg-next` · isolate client |
| mePopup | BDT-10 | MapPopup | GPS decimals |
| toastErr | BDT-11 | `LinmToast` | fail · map **vẫn mở** · **cấm** `UIAlert` |

### API / store

| Step | Spec |
|------|------|
| Appear | `GET patrol/sessions` Bearer → filter «Đang tuần» → `GET …/{id}/check-ins` + `…/{id}/plan-points` |
| Overlay | Live check-ins (Đã ghi) + plan-points (Kế tiếp) · **cấm** invent tracks API P1 |
| nextTitle | plan-points label/km · fallback session Route · empty → toast · map mở |
| Tiles | `GET gis/tiles/{layer}/{z}/{x}/{y}.pbf` via BFF GisTiles · basemap std/sat |
| Ghim | loc live · opt `GET gis/chainage?lat&lng&route` **label only** · **cấm** POST |
| Fail / offline | toast · last overlay ok · map **vẫn mở** · **cấm** full-screen block · **cấm** native alert |
| Headers | Bearer · `X-Company-Id` · `X-Timezone` · interceptor chung |

### Router / shell

AppRouter / Tab 5: entry `/ban-do-tuan` → show BanDoTuan · back pop hub. Tab shell **giữ** · field selected. **Cấm** WebView HTML · **cấm** invent tab.

### Build DoD

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
```

Fail → `build_fail_confirm` · **cấm** mark Dev done. **Cấm** chạy build ở TL.

---

## T-AND-BAN-DO-TUAN — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng DES-MOB-BDT / BDT-00..11 / `#sc-ban-do-tuan` · frame 412×915 |
| Pattern | Push map full · **không** Modal/Sheet child · **không** `AlertDialog` system |
| Feature path | `presentation/feature/bandotuan/*` |

### UI / store / API

Cùng bảng field + API như T-IOS. Dual chrome: Android **icon** back. Host = `GisClipMapView` MapLibre BFF MVT · **cấm** osmdroid PBF raster. Nav check-in → sibling route · **cấm** POST on map. Pin-here: `GetCurrentLocationUseCase` · opt chainage label · permission launcher · toast deny/timeout.

### Build DoD

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android && ./gradlew :app:assembleDebug
```

---

## T-BE-* (Step 4b — N/A)

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` + Mobile.Bff |
| Skill | **không** `/new-endpoint` · **không** `/database-migration` · **không** `/create-bff-api-feature` |
| Scope | Reuse live Patrol sessions/check-ins/plan-points + Gis tiles/chainage via BFF proxy · **cấm** `BanDoTuanController` |
| Build (baseline) | Mobile.Bff `dotnet build` PASS · **không** delta BE this pack |

**BE ALIGN:** SA chốt Step 4b **N/A**. Sau FE Dev **không** bắt buộc BE align delta.

---

## Client contract (SSOT SA — bind Dev)

| Header | When |
|--------|------|
| `Authorization: Bearer {token}` | GET overlay |
| `X-Company-Id` | interceptor chung |
| `X-Timezone` | interceptor chung |
| `Accept` | `application/json` · tiles binary MVT |

| Envelope | Rule |
|----------|------|
| List 200 | sessions → active · check-ins[] · plan-points[] |
| Fail / offline | toast · map **vẫn mở** · last overlay ok · **cấm** native alert |

Query: `patrol/sessions` — `search` · `status` · `route` · `page` · `pageSize` · `gis/chainage` — `lat` · `lng` · `route`.

Permissions reuse: `patrol.sessions.read` · Gis tiles/chainage read · **cấm** invent permission · write/check-in POST = sibling.

---

## Navigation / toast matrix (P1)

| Control | Behavior |
|---------|----------|
| Entry `/ban-do-tuan` | push `#sc-ban-do-tuan` |
| Back | pop hub |
| Appear | GET sessions → check-ins + plan-points · tiles |
| Ghi điểm tuần (nav) | sibling check-in sheet · **cấm** POST on map · **cấm** enqueue |
| Ghim… | loc live + opt chainage **label** · toast ok/deny/timeout |
| Basemap chips | Tiêu chuẩn · Vệ tinh · **cấm** OSM.org |
| Locate | me-dot + zoom · **cấm** Fit |
| Legend chips | isolate filter client-side |
| Fail GET | toast · map mở |
| Tab 5 | shell giữ · field selected · **cấm** invent |

---

## GAP chốt (carry SA/PO/Design)

| ID | Decision |
|----|----------|
| GAP-F-BDT-01 | Overlay = **live** check-ins + plan-points · **cấm** invent tracks/drawings P1 |
| GAP-F-BDT-02 | Ghim = GPS + opt GET chainage **label** · POST/edit = sibling |
| GAP-F-BDT-03 | Basemap std/sat · **cấm** Fit · **cấm** OSM.org |
| GAP-F-BDT-04 | Fail GET → toast · map **vẫn mở** |
| GAP-F-BDT-05 | Slug owns `/ban-do-tuan` · peer patrol-map **shared_action** · **cấm** fork |
| GAP-MOB-ACT-01/02 | Map-only · check-in sheet = sibling · **cấm** openSheet on map |
| GAP-MOB-ALIGN-01 | iOS + Android **cùng** zones BDT-00..11 |
| GAP-MOB-REAL-01 | Path = BFF table only · hash skip · **cấm** re-scan demo |
| OMS R1–R11 | MapLibre clip live · Dev `/agent-dev-oms-map` |
| Step 4b / T-BE-* | **N/A** · migration=none |

---

## Out of scope (this pack)

- POST check-in / edit chainage on map (sibling)
- invent `GET ban-do-tuan` / `PatrolMapController` / drawings* / asset geojson
- Fit chip · OSM.org chip · WebView HTML · `LinmMap` kit
- Fork peer patrol-map · re-enqueue peer
- ERP.* · `mfeStdUrl` · `yarn start:std` · e2e ở TL
- Clone sessions controller trên Mobile.Bff

---

## Handoff → Dev

| Field | Value |
|-------|-------|
| feature / packKind | `ban-do-tuan` / **`map`** |
| route_confirm | **route_a** |
| Tasks | `T-IOS-BAN-DO-TUAN` · `T-AND-BAN-DO-TUAN` · `T-BE-*` **n/a** · `T-KIT` **n/a** |
| STATUS | `specs/ban-do-tuan/STATUS.md` |
| design / ux / html-map / solution | `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · `be/solution-discovery.md` |
| reviewUrl | dual `file://…/prototype/{ios,android}/index.html#sc-ban-do-tuan` |
| Next slash | `/agent-dev-ios` + `/agent-dev-android` + `/agent-dev-oms-map` (role sau · **không** chain turn này) |
| Verify | iOS `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** · Android `assembleDebug` · BFF `dotnet build` — **chỉ Dev** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** mfeStdUrl |
| Chain this turn | **không** (roleOnly=`team_lead`) |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-tl-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-18T19:47:39.000Z` |
| versionGate | ok |
| contentHash | sha256:ban-do-tuan-control-hint-20261118 |
| bffContentHash | sha256:ban-do-tuan-bff-20261118 |
| realDataHash | sha256:ban-do-tuan-real-data-20261118 |
| taskId | `task_37f624c3` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-tl-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
