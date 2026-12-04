# Team lead — Task — giam-sat-ban-do (mobile map)

| Field | Value |
|-------|-------|
| feature | `giam-sat-ban-do` |
| title | [Mobile] Giám sát bản đồ |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`map`** (PO + Design + SA confirm) |
| stack | `native_dual` |
| Feature Kind | **map** push `#sc-giam-sat-ban-do` · **cấm** Kind A–G web / Grid / Report / hub AC |
| formPattern | N/A (Map + sheet · FormMode none) |
| route_confirm | **route_a** (autoApprove=ON) — entry `/giam-sat/ban-do` → push `#sc-giam-sat-ban-do` / `DES-MOB-GSBD` · back pop Giám sát hub · appear live check-ins overlay · sheet list/detail · basemap std/sat · locate · date ≤62d · OSRM bake · PHOTO RO · **cấm** Fit / Ghim / legend fork / OSM.org / mfeStdUrl / POST check-in |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/giam-sat-ban-do` · **cấm** `yarn start:std` / `mfeStdUrl` |
| prior · data_analy | **confirmed** · `_data-analy/giam-sat-ban-do-*.md` · contentHash `sha256:giam-sat-ban-do-control-hint-20261118` · bffContentHash `sha256:giam-sat-ban-do-bff-20261118` · realDataHash `sha256:giam-sat-ban-do-real-data-20261118` · `task_6fbe9f21` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_01653f35` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#sc-giam-sat-ban-do` · `handoff/design-compact.md` · `task_2f6eec60` · `design_confirm=approve` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · Step4b=N/A · `task_e0c281f8` |
| taskId | `task_61366f9c` |
| updatedAt | `2026-11-19T05:30:00.000Z` |
| thisAction | **Giám sát bản đồ** `#sc-giam-sat-ban-do` · SuperviseMapPage RO · MapLibre clip MVT · GET patrol/check-ins (pageSize 500) + gis/tiles · sheet user/ca · pin detail + PHOTO-01 · OSRM-01 bake · EMPTY float+toast · dual chrome · peer ban-do-tuan = clip/tiles only · **cấm** Fit / Ghim / legend / invent API / POST / fake pins |

**Cấm:** invent `GET giam-sat-ban-do` / `SuperviseMapController` · fork peer `ban-do-tuan` Fit/Ghim/legend UX · drawings* / asset geojson P1 · Fit chip · Ghim CTA · OSM.org chip · WebView HTML · `LinmMap` kit · ERP.* · `mfeStdUrl` · `UIAlert` / `AlertDialog` · raw `TabView` / M3 `NavigationBar` · POST check-in · camera/upload CTA · fake lat/lng pins · Step 4b / migration / e2e ở TL · implement code (trừ task MD).

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` · Patrol+Gis · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| kit | reuse chrome · map = **feature** `GisClipMapView` MapLibre dual · `LinmTopBar` · `LinmChip` · `LinmToast` · `LinmTabBar` · sheet SegmentTab · PhotoGallery RO · map `ui/html-to-native-map.md` · **không** `T-KIT-*` · **cấm** `LinmMap` kit · **cấm** osmdroid PBF |
| scaffold | repos **đã có** · **không** `scaffold_new` · peer ban-do-tuan MapLibre host **reuse clip/tiles only** · **cấm** gộp Fit/Ghim/legend |
| Step 4b | **N/A** — reuse live Patrol check-ins + Gis tiles · **không** `/new-endpoint` / `/database-migration` / `/create-bff-api-feature` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Owner slug `/giam-sat/ban-do` → push `#sc-giam-sat-ban-do` / `DES-MOB-GSBD`. Back → pop Giám sát hub. Appear → `GET patrol/check-ins` (pageSize **500**) → group by session · bind tracks/pins · tiles clip. Query: search + dateFrom/To ≤**62d** + Today. Sheet list (user/ca) → select/fit · Detail pin hit + PHOTO-01 RO. Basemap Tiêu chuẩn·Vệ tinh · locate me-dot · OSRM-01 bake (fail→straight/skip) · EMPTY float+toast · map **mở** · **cấm** fake pins · **cấm** Fit · **cấm** Ghim · **cấm** legend fork · **cấm** OSM.org · **cấm** POST. |
| route_b | — không dùng (không deep-link web / mfeStdUrl) |
| route_c | — không dùng (không invent tab) |

IA lock: `(auth) Login → Giám sát hub → push #sc-giam-sat-ban-do · back pop hub`. Peer `ban-do-tuan` = **clip/tiles reuse only** · **≠** Fit/Ghim/legend UX · **cấm** gộp feature. **Cấm** invent tab · **cấm** invent map API · **cấm** POST check-in.

AskQuestion (autoApprove=ON): `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `2026-11-19T05:30:00.000Z`.

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-giam-sat-ban-do` | **DELTA** — Design dual prototype · native screen **chưa** ship owner slug | **T-IOS-GIAM-SAT-BAN-DO** |
| Android `#sc-giam-sat-ban-do` | **DELTA** — same | **T-AND-GIAM-SAT-BAN-DO** |
| `GET patrol/check-ins` | BE + Mobile.Bff proxy **live** | **reuse** · bind overlay + sheet |
| `gis/tiles` | live | **reuse** · clip MVT · basemap |
| media / photo ids | live RO | **reuse** · PHOTO-01 gallery |
| Peer ban-do-tuan MapLibre | clip/tiles patterns only | **reuse** · **cấm** Fit/Ghim/legend fork |
| Entry hub → `/giam-sat/ban-do` | **DELTA** wire push owner slug | phần T-IOS/AND |
| Sheet list/detail · date ≤62d · OSRM · EMPTY | Design AC | **DELTA** |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |

---

## Tasks

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT | kit | — | **n/a** | — | Chrome kit **đã map dual** · map = feature composition · Design `kit_missing_confirm` **N/A** |
| **T-IOS-GIAM-SAT-BAN-DO** | ios | SA · route_a | pending | `/agent-dev-ios` · `/agent-dev-oms-map` · `/ios-new-screen` · `/dev-ios-swiftui` | New `#sc-giam-sat-ban-do` MapLibre clip · zones GSBD-00..11 · live check-ins overlay · sheet · OSRM/PHOTO/EMPTY · **cấm** Fit/Ghim/legend/POST/fake · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · ghi `implement/ios.md` |
| **T-AND-GIAM-SAT-BAN-DO** | android | SA · route_a | pending | `/agent-dev-android` · `/agent-dev-oms-map` · `/dev-android-compose` | Same zones · `GisClipMapView` MapLibre BFF MVT · **cấm** osmdroid PBF · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — Patrol check-ins + Gis **live** · Step 4b **N/A** |
| **T-BE-MIG** | be | — | **n/a** | — | **không** `/database-migration` · migration=none |
| T-QA-GIAM-SAT-BAN-DO | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` | AC slug `giam-sat-ban-do` · `yarn e2e-qa-mobile` **ok:true** · store PNG `qa/store/giam-sat-ban-do` · **cấm** `yarn e2e-qa` web · **cấm** mfeStdUrl |

**1 action = 1 feature.** **Cấm** gộp sibling field check-in POST / ban-do-tuan Fit-Ghim-legend / invent giam-sat-ban-do path vào task file này như in-scope implement.

---

## T-IOS-GIAM-SAT-BAN-DO — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-GSBD` · GSBD-00..11 · `#sc-giam-sat-ban-do` |
| Pattern | Push map + bottom sheet · frame proto 390×844 |
| Feature path | `Presentation/Features/GiamSatBanDo/*` |

### UI (kit cite — `ui/html-to-native-map.md`)

| Field | Zone | Kit | Notes |
|-------|------|-----|-------|
| navBack | GSBD-01 | `LinmTopBar` leading text | **Giám sát** · pop hub · dual chrome iOS text |
| title | GSBD-02 | `LinmTopBar` | NavTitle Giám sát bản đồ |
| mapHost | GSBD-03 | `GisClipMapView` MapLibre | e2e `map-gsbd-host` · clip MVT · overlays live · **cấm** WebView |
| baseStd/Sat | GSBD-04 | `ChipWrap` + `LinmChip` | e2e `mb-clip` `mb-sat` · **cấm** OSM.org · **cấm** Fit |
| locateMe | GSBD-05 | `LinmChip` | e2e `mb-locate` · me-dot · **cấm** fake · **cấm** Fit |
| searchHint · dateFrom/To · btnToday | GSBD-06 | SearchField + DateField + Chip | ≤**62d** · RANGE-01 · reload overlay |
| sheetList | GSBD-07 | SegmentTab + List | user/ca groups · e2e `sheet-list` |
| caRow | GSBD-08 | ListRow | select → fit bounds · **không** Fit chip global |
| overlayTracks/Pins | GSBD-09 | Polyline + MapPin | OSRM-01 bake · fail→straight/skip · pin→detail |
| sheetDetail · hit* · hitPhotos | GSBD-10 | Text + PhotoGallery RO | PHOTO-01 · empty OK · **cấm** upload/camera |
| emptyFloat · toastErr | GSBD-11 | Empty float + `LinmToast` | EMPTY · map **vẫn mở** · **cấm** fake pins · **cấm** `UIAlert` |

### API / store

| Step | Spec |
|------|------|
| Appear | `GET patrol/check-ins` Bearer · pageSize **500** · group by `sessionId` · bind tracks/pins |
| Query | `search` · `from`/`to` (≤62d) · `day` · `route` · reload overlay |
| Overlay | Live checkIn Lat/Lng pins + track polyline · OSRM-01 client bake · fail→straight/skip · map mở |
| Tiles | `GET gis/tiles/{layer}/{z}/{x}/{y}.pbf` via BFF GisTiles · basemap std/sat |
| Photos | media RO từ `photoLocalIds` / `photoPins` · empty OK · **cấm** POST/upload |
| Fail / offline / EMPTY | float+toast · map **vẫn mở** · **cấm** full-screen block · **cấm** fake pins · **cấm** native alert |
| Headers | Bearer · `X-Company-Id` · `X-Timezone` · interceptor chung |

### Router / shell

AppRouter: entry `/giam-sat/ban-do` → show GiamSatBanDo · back pop Giám sát hub. Shell **giữ**. **Cấm** WebView HTML · **cấm** invent tab · **cấm** POST check-in.

### Build DoD

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
```

Fail → `build_fail_confirm` · **cấm** mark Dev done. **Cấm** chạy build ở TL.

---

## T-AND-GIAM-SAT-BAN-DO — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng DES-MOB-GSBD / GSBD-00..11 / `#sc-giam-sat-ban-do` · frame 412×915 |
| Pattern | Push map + bottom sheet · **không** `AlertDialog` system |
| Feature path | `presentation/feature/giamsatbando/*` |

### UI / store / API

Cùng bảng field + API như T-IOS. Dual chrome: Android **icon** back. Host = `GisClipMapView` MapLibre BFF MVT · **cấm** osmdroid PBF raster. Sheet list/detail · OSRM bake · PHOTO RO · EMPTY float+toast · **cấm** Fit/Ghim/legend/POST/fake.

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
| Scope | Reuse live `patrol/check-ins` + Gis tiles (+ media RO) via BFF proxy · **cấm** `GiamSatBanDoController` |
| Build (baseline) | Mobile.Bff `dotnet build` PASS · **không** delta BE this pack |

**BE ALIGN:** SA chốt Step 4b **N/A**. Sau FE Dev **không** bắt buộc BE align delta.

---

## Client contract (SSOT SA — bind Dev)

| Header | When |
|--------|------|
| `Authorization: Bearer {token}` | GET overlay |
| `X-Company-Id` | interceptor chung |
| `X-Timezone` | interceptor chung · `tz_client_range` |
| `Accept` | `application/json` · tiles binary MVT |

| Envelope | Rule |
|----------|------|
| List 200 | check-ins[] pageSize 500 · group session · pins/tracks |
| EMPTY / Fail / offline | float+toast · map **vẫn mở** · **cấm** fake pins · **cấm** native alert |

Query: `patrol/check-ins` — `search` · `route` · `day` · `from` · `to` · `page` · `pageSize` · `audience` · `group` · `status` · `patrolType`.

Permissions reuse: patrol check-ins read · Gis tiles read · media RO · **cấm** invent permission · POST check-in = sibling OUT.

---

## Navigation / toast matrix (P1)

| Control | Behavior |
|---------|----------|
| Entry `/giam-sat/ban-do` | push `#sc-giam-sat-ban-do` |
| Back | pop Giám sát hub |
| Appear | GET check-ins (500) · tiles · OSRM bake |
| Search / date / Today | reload overlay · ≤62d |
| Basemap chips | Tiêu chuẩn · Vệ tinh · **cấm** OSM.org |
| Locate | me-dot + zoom · **cấm** Fit · **cấm** fake |
| caRow select | fit bounds to ca · sheet detail |
| Pin hit | sheet Detail + PHOTO-01 |
| EMPTY / Fail GET | float+toast · map mở · **cấm** fake pins |
| Shell | giữ · **cấm** invent tab · **cấm** POST |

---

## GAP chốt (carry SA/PO/Design)

| ID | Decision |
|----|----------|
| GAP-F-GSBD-01 | Overlay = **live** check-ins · **cấm** invent tracks/drawings/asset geojson P1 |
| GAP-F-GSBD-02 | OSRM-01 bake when ready · fail→straight/skip · map mở |
| GAP-F-GSBD-03 | PHOTO-01 gallery RO · empty OK · **cấm** upload/camera |
| GAP-F-GSBD-04 | RANGE-01 max 62d · EMPTY float+toast · **cấm** fake pins |
| GAP-F-GSBD-05 | Basemap std/sat · **cấm** Fit · **cấm** Ghim · **cấm** legend fork · **cấm** OSM.org |
| GAP-F-GSBD-06 | Slug owns `/giam-sat/ban-do` · peer ban-do-tuan **clip/tiles only** · **cấm** gộp |
| GAP-MOB-ACT-01 | Map-only RO · POST check-in = sibling OUT |
| GAP-MOB-ALIGN-01 | iOS + Android **cùng** zones GSBD-00..11 |
| GAP-MOB-REAL-01 | Path = BFF table only · hash skip · **cấm** re-scan demo |
| OMS R1–R11 | MapLibre clip live · Dev `/agent-dev-oms-map` |
| Step 4b / T-BE-* | **N/A** · migration=none |

---

## Out of scope (this pack)

- POST check-in / camera / upload (sibling / OUT)
- invent `GET giam-sat-ban-do` / SuperviseMapController / drawings* / asset geojson
- Fit chip · Ghim CTA · legend fork · OSM.org · WebView HTML · `LinmMap` kit
- Gộp peer ban-do-tuan Fit/Ghim/legend UX
- ERP.* · `mfeStdUrl` · `yarn start:std` · e2e ở TL
- Clone check-ins controller trên Mobile.Bff

---

## Handoff → Dev

| Field | Value |
|-------|-------|
| feature / packKind | `giam-sat-ban-do` / **`map`** |
| route_confirm | **route_a** |
| Tasks | `T-IOS-GIAM-SAT-BAN-DO` · `T-AND-GIAM-SAT-BAN-DO` · `T-BE-*` **n/a** · `T-KIT` **n/a** |
| STATUS | `specs/giam-sat-ban-do/STATUS.md` |
| design / ux / html-map / solution | `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · `be/solution-discovery.md` |
| reviewUrl | dual `file://…/prototype/{ios,android}/index.html#sc-giam-sat-ban-do` |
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
| generatedAt | `2026-11-19T05:30:00.000Z` |
| versionGate | ok |
| contentHash | sha256:giam-sat-ban-do-control-hint-20261118 |
| bffContentHash | sha256:giam-sat-ban-do-bff-20261118 |
| realDataHash | sha256:giam-sat-ban-do-real-data-20261118 |
| taskId | `task_61366f9c` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-tl-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
