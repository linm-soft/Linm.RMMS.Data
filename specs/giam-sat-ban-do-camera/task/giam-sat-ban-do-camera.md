# Team lead — Task — giam-sat-ban-do-camera (mobile map)

| Field | Value |
|-------|-------|
| feature | `giam-sat-ban-do-camera` |
| title | [Mobile] Giám sát bản đồ camera |
| this role | `team_lead` · `/agent-tl-mobile` |
| status | `confirmed` |
| changeScope | `new_page` |
| packKind | **`map`** (PO + Design + SA confirm) |
| stack | `native_dual` |
| Feature Kind | **map** push `#sc-giam-sat-ban-do-camera` · **cấm** Kind A–G web / Grid / Report / hub AC |
| formPattern | N/A (Map + sheet + live slide · FormMode none) |
| route_confirm | **route_a** (autoApprove=ON) — entry `/giam-sat/ban-do-camera` → push `#sc-giam-sat-ban-do-camera` / `DES-MOB-GSCAM` · back pop Giám sát hub (đóng live slide trước) · appear GET cameras + gis/tiles · sheet search/list/page · pin → live slide HLS · basemap std/sat · locate · EMPTY sheet+toast · map mở · **cấm** hardcode pins / wall / patrol / invent API / OSM.org / mfeStdUrl / WebView |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/giam-sat-ban-do-camera` · **cấm** `yarn start:std` / `mfeStdUrl` |
| prior · data_analy | **confirmed** · `_data-analy/giam-sat-ban-do-camera-*.md` · contentHash `sha256:giam-sat-ban-do-camera-control-hint-20261119` · bffContentHash `sha256:cameras-gis-tiles-live-20261119` · realDataHash `sha256:giam-sat-ban-do-camera-real-data-20261119` · `task_f525b5d4` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_ab3138fa` |
| prior · design | **confirmed** · `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · dual `#sc-giam-sat-ban-do-camera` · `handoff/design-compact.md` · `task_9e77d03f` · `design_confirm=approve` |
| prior · sa | **confirmed** · `be/solution-discovery.md` · `handoff/sa-compact.md` · `solution_confirm=approve` · Step4b=N/A · `task_a41c0cb8` |
| taskId | `task_c6282a52` |
| updatedAt | `2026-11-19T00:25:00.000Z` |
| thisAction | **Giám sát bản đồ camera** `#sc-giam-sat-ban-do-camera` · SuperviseCameraMapPage RO · MapLibre clip MVT · GET cameras (pageSize **200**) + gis/tiles (+ optional geojson) · sheet search/list · live slide HLS lease · EMPTY sheet+toast · dual chrome · peer ≠ wall/patrol · **cấm** invent API / hardcode pins / CRM / WebView |

**Cấm:** invent `GET giam-sat-ban-do-camera` / typed CRUD · wall events (gis-camera-map) · patrol overlay (giam-sat-ban-do) · hardcode pins · OSM.org · WebView HTML · `LinmMap` kit · ERP.* · `mfeStdUrl` · `UIAlert` / `AlertDialog` · raw `TabView` / M3 `NavigationBar` · osmdroid PBF · Step 4b / migration / e2e ở TL · implement code (trừ task MD).

---

## Source lock

| Key | Value |
|-----|-------|
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` · Camera+Gis · **cấm ERP.*** |
| app base | `{BffBase}/mobile-bff/api/v1` — path **không** lặp prefix |
| kit | reuse chrome · map = **feature** `GisClipMapView` MapLibre dual · `LinmTopBar` · `LinmChip` · `LinmToast` · sheet Search/List · native VideoPlayer HLS · map `ui/html-to-native-map.md` · **không** `T-KIT-*` · **cấm** `LinmMap` kit · **cấm** osmdroid PBF |
| scaffold | repos **đã có** · **không** `scaffold_new` · peer cameras+clip **reuse only** · **cấm** gộp wall/patrol UX |
| Step 4b | **N/A** — reuse live cameras + Gis tiles + live lease · **không** `/new-endpoint` / `/database-migration` / `/create-bff-api-feature` |

### route_confirm (autoApprove=ON)

| Option | Decision |
|--------|----------|
| **route_a** (chọn) | Owner slug `/giam-sat/ban-do-camera` → push `#sc-giam-sat-ban-do-camera` / `DES-MOB-GSCAM` / `SuperviseCameraMapPage`. Back → đóng live slide trước (nếu mở) → pop Giám sát hub. Appear → `GET cameras` (pageSize **200**) + `gis/tiles` (+ optional `gis/geojson/cameras`) → bind pins/sheet. Sheet search/list/page · select pin/row → live slide HLS (start/heartbeat/stop). Basemap Tiêu chuẩn·Vệ tinh · locate me-dot (hide when slide) · COORD-01 no Lat/Lng → list only + hitGps «Chưa có tọa độ» · EMPTY sheet+toast · map **mở** · **cấm** fake/hardcode pins · **cấm** OSM.org · **cấm** wall · **cấm** patrol · **cấm** invent API. |
| route_b | — không dùng (không deep-link web / mfeStdUrl) |
| route_c | — không dùng (không invent tab) |

IA lock: `(auth) Login → Giám sát hub → push #sc-giam-sat-ban-do-camera · back pop hub (close slide first)`. Peer `gis-camera-map` = wall OUT · peer `giam-sat-ban-do` = patrol OUT · reuse cameras+clip only. Guest → GSCAM-02 gate `dang-nhap`. **Cấm** invent tab · **cấm** invent map API.

AskQuestion (autoApprove=ON): `route_confirm=route_a` · `ios_repo_confirm` · `android_repo_confirm` · `2026-11-19T00:25:00.000Z`.

---

## Live gap (TL audit)

| Surface | Live | TL task |
|---------|------|---------|
| iOS `#sc-giam-sat-ban-do-camera` | **DELTA** — Design dual prototype · native screen **chưa** ship owner slug | **T-IOS-GIAM-SAT-BAN-DO-CAMERA** |
| Android `#sc-giam-sat-ban-do-camera` | **DELTA** — same | **T-AND-GIAM-SAT-BAN-DO-CAMERA** |
| `GET cameras` | BE + Mobile.Bff proxy **live** | **reuse** · bind overlay + sheet pageSize 200 |
| `gis/tiles` (+ optional geojson) | live | **reuse** · clip MVT · basemap · COORD-01 join |
| `POST cameras/{id}/live/*` | live lease | **reuse** · LIVE-01 HLS dual native |
| Peer cameras+clip MapLibre | clip/tiles patterns only | **reuse** · **cấm** wall/patrol fork |
| Entry hub → `/giam-sat/ban-do-camera` | **DELTA** wire push owner slug | phần T-IOS/AND |
| Sheet · live slide · locate hide · EMPTY | Design AC | **DELTA** |
| New BE endpoint / Schema_* | **không** | **T-BE-API** / **T-BE-MIG** = **n/a** |

---

## Tasks

| id | layer | deps | status | skills | DoD |
|----|-------|------|--------|--------|-----|
| T-KIT | kit | — | **n/a** | — | Chrome kit **đã map dual** · map = feature composition · Design `kit_missing_confirm` **N/A** |
| **T-IOS-GIAM-SAT-BAN-DO-CAMERA** | ios | SA · route_a | pending | `/agent-dev-ios` · `/agent-dev-oms-map` · `/ios-new-screen` · `/dev-ios-swiftui` | New `#sc-giam-sat-ban-do-camera` MapLibre clip · zones GSCAM-00..09 · cameras overlay · sheet · LIVE-01 HLS · COORD-01 · EMPTY · **cấm** wall/patrol/hardcode/OSM · `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · ghi `implement/ios.md` |
| **T-AND-GIAM-SAT-BAN-DO-CAMERA** | android | SA · route_a | pending | `/agent-dev-android` · `/agent-dev-oms-map` · `/dev-android-compose` | Same zones · `GisClipMapView` MapLibre BFF MVT · LIVE-01 · COORD-01 · **cấm** osmdroid PBF · `./gradlew :app:assembleDebug` PASS · ghi `implement/android.md` |
| **T-BE-API** | be | — | **n/a** | — | **không** `/new-endpoint` — cameras + Gis + live lease **live** · Step 4b **N/A** |
| **T-BE-MIG** | be | — | **n/a** | — | **không** `/database-migration` · migration=none |
| T-QA-GIAM-SAT-BAN-DO-CAMERA | qa | T-IOS · T-AND | pending | `/agent-qa-mobile` | AC slug `giam-sat-ban-do-camera` · `yarn e2e-qa-mobile` **ok:true** · store PNG `qa/store/giam-sat-ban-do-camera` · **cấm** `yarn e2e-qa` web · **cấm** mfeStdUrl |

**1 action = 1 feature.** **Cấm** gộp sibling wall / patrol / camera-connect CRUD / invent giam-sat-ban-do-camera path vào task file này như in-scope implement.

---

## T-IOS-GIAM-SAT-BAN-DO-CAMERA — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| `ssot.zones` | `DES-MOB-GSCAM` · GSCAM-00..09 · `#sc-giam-sat-ban-do-camera` |
| Pattern | Push map + bottom sheet + live slide · frame proto 390×844 |
| Feature path | `Presentation/Features/GiamSatBanDoCamera/*` |

### UI (kit cite — `ui/html-to-native-map.md`)

| Field | Zone | Kit | Notes |
|-------|------|-----|-------|
| navBack | GSCAM-01 | `LinmTopBar` leading chevron/text | back · close slide first · dual chrome iOS |
| title | GSCAM-00/02 | `LinmTopBar` | NavTitle Giám sát bản đồ camera · guest gate |
| guestMsg · btnLogin | GSCAM-02 | Empty/Button | unauth → `dang-nhap` |
| mapHost | GSCAM-03 | `GisClipMapView` MapLibre | e2e `map-gscam-host` · clip MVT · overlays live · **cấm** WebView |
| baseStd/Sat | GSCAM-04 | `LinmChip` | e2e `mb-clip` `mb-sat` · **cấm** OSM.org |
| locateMe | GSCAM-05 | `LinmChip` | e2e `mb-locate` · me-dot · **hide when live slide** · **cấm** fake |
| overlayPins | GSCAM-06 | MapPin | online/offline · COORD-01 skip no Lat/Lng |
| searchHint · camRow · btnMore | GSCAM-07 | Search/List/Button | pageSize **200** · debounce · e2e `sheet-list` |
| livePane · hit* | GSCAM-08 | VideoPlayer + Text | LIVE-01 HLS lease start/heartbeat/stop · hitGps COORD-01 |
| emptySheet · toastErr | GSCAM-09 | Empty + `LinmToast` | EMPTY · map **vẫn mở** · **cấm** fake pins · **cấm** `UIAlert` |

### API / store

| Step | Spec |
|------|------|
| Appear | `GET cameras` Bearer · pageSize **200** · bind pins + sheet · tiles clip |
| Optional join | `GET gis/geojson/cameras` · COORD-01: no Lat/Lng → list only · hitGps «Chưa có tọa độ» |
| Overlay | Live camera pins online/offline · map mở · **cấm** hardcode |
| Tiles | `GET gis/tiles/{layer}/{z}/{x}/{y}.pbf` via BFF GisTiles · basemap std/sat |
| Live | `POST cameras/{id}/live/start` → HLS · heartbeat · stop on dismiss · LIVE-01 dual native |
| Search / page | sheet debounce · btnMore page · reload list |
| Fail / offline / EMPTY | sheet empty + toast · map **vẫn mở** · **cấm** full-screen block · **cấm** fake pins |
| Headers | Bearer · `X-Company-Id` · `X-Timezone` · interceptor chung |

### Router / shell

AppRouter: entry `/giam-sat/ban-do-camera` → show GiamSatBanDoCamera · back: close live slide first → pop Giám sát hub. Shell **giữ**. **Cấm** WebView HTML · **cấm** invent tab · **cấm** wall/patrol.

### Build DoD

```bash
cd /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS && xcodegen generate
xcodebuild -scheme LinmRmms -destination 'platform=iOS Simulator,name=iPhone 17 Pro' build
```

Fail → `build_fail_confirm` · **cấm** mark Dev done. **Cấm** chạy build ở TL.

---

## T-AND-GIAM-SAT-BAN-DO-CAMERA — detail

| | |
|--|--|
| `source.repo` | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| `ssot.zones` | cùng DES-MOB-GSCAM / GSCAM-00..09 / `#sc-giam-sat-ban-do-camera` · frame 412×915 |
| Pattern | Push map + bottom sheet + live slide · **không** `AlertDialog` system |
| Feature path | `presentation/feature/giamsatbandocamera/*` |

### UI / store / API

Cùng bảng field + API như T-IOS. Dual chrome: Android **icon** back. Host = `GisClipMapView` MapLibre BFF MVT · **cấm** osmdroid PBF raster. LIVE-01 HLS · COORD-01 · locate hide when slide · EMPTY sheet+toast · **cấm** wall/patrol/hardcode/OSM.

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
| Scope | Reuse live `cameras` + Gis tiles (+ geojson) + live lease via BFF proxy · **cấm** invent controller |
| Build (baseline) | Mobile.Bff `dotnet build` PASS · **không** delta BE this pack |

**BE ALIGN:** SA chốt Step 4b **N/A**. Sau FE Dev **không** bắt buộc BE align delta.

---

## Client contract (SSOT SA — bind Dev)

| Header | When |
|--------|------|
| `Authorization: Bearer {token}` | GET cameras · live POST |
| `X-Company-Id` | interceptor chung |
| `X-Timezone` | interceptor chung |
| `Accept` | `application/json` · tiles binary MVT · HLS media |

| Envelope | Rule |
|----------|------|
| List 200 | cameras[] pageSize 200 · pins + sheet |
| Live lease | start → HLS URL · heartbeat · stop |
| EMPTY / Fail / offline | sheet+toast · map **vẫn mở** · **cấm** fake pins · **cấm** native alert |

Paths (prefix `mobile-bff/api/v1`): `GET cameras` · `GET gis/tiles/{layer}/{z}/{x}/{y}.pbf` · optional `GET gis/geojson/cameras` · `POST cameras/{id}/live/start|heartbeat|stop`.

Permissions reuse: cameras read · Gis tiles · live lease · **cấm** invent permission · wall/patrol/CRUD = sibling OUT.

---

## Navigation / toast matrix (P1)

| Control | Behavior |
|---------|----------|
| Entry `/giam-sat/ban-do-camera` | push `#sc-giam-sat-ban-do-camera` |
| Back | close live slide first → pop Giám sát hub |
| Appear | GET cameras (200) · tiles · bind pins/sheet |
| Guest | GSCAM-02 → `dang-nhap` |
| Basemap chips | Tiêu chuẩn · Vệ tinh · **cấm** OSM.org |
| Locate | me-dot + zoom · **hide when slide** · **cấm** fake |
| Search / camRow / More | sheet debounce · page · select → live |
| Pin hit | live slide · LIVE-01 HLS |
| COORD-01 | no Lat/Lng → list only · hitGps «Chưa có tọa độ» |
| EMPTY / Fail GET | sheet+toast · map mở · **cấm** fake pins |
| Shell | giữ · **cấm** invent tab · **cấm** wall/patrol |

---

## GAP chốt (carry SA/PO/Design)

| ID | Decision |
|----|----------|
| LIVE-01 | Native HLS parity dual · start/heartbeat/stop · Dev T-IOS/AND |
| COORD-01 | No Lat/Lng → list only · hitGps «Chưa có tọa độ» · optional geojson join · Dev |
| GAP-F-GSCAM-01 | Overlay = **live** cameras · **cấm** hardcode pins |
| GAP-F-GSCAM-02 | Basemap std/sat · locate hide when slide · **cấm** OSM.org |
| GAP-F-GSCAM-03 | EMPTY sheet+toast · map mở · **cấm** fake pins |
| GAP-F-GSCAM-04 | Slug owns `/giam-sat/ban-do-camera` · peer wall/patrol **OUT** · reuse cameras+clip only |
| GAP-MOB-ACT-01 | Map+live RO · typed CRUD = sibling OUT |
| GAP-MOB-ALIGN-01 | iOS + Android **cùng** zones GSCAM-00..09 |
| GAP-MOB-REAL-01 | Path = BFF table only · hash skip · **cấm** re-scan demo |
| OMS R1–R11 | MapLibre clip live · Dev `/agent-dev-oms-map` · offline tiles best-effort |
| Step 4b / T-BE-* | **N/A** · migration=none |

---

## Out of scope (this pack)

- invent `GET giam-sat-ban-do-camera` / typed CRUD / camera-connect
- wall events (gis-camera-map) · patrol overlay (giam-sat-ban-do)
- hardcode pins · OSM.org · WebView HTML · `LinmMap` kit · osmdroid PBF
- ERP.* · `mfeStdUrl` · `yarn start:std` · e2e ở TL
- Clone/invent controller trên Mobile.Bff · Step 4b / migration

---

## Handoff → Dev

| Field | Value |
|-------|-------|
| feature / packKind | `giam-sat-ban-do-camera` / **`map`** |
| route_confirm | **route_a** |
| Tasks | `T-IOS-GIAM-SAT-BAN-DO-CAMERA` · `T-AND-GIAM-SAT-BAN-DO-CAMERA` · `T-BE-*` **n/a** · `T-KIT` **n/a** |
| STATUS | `specs/giam-sat-ban-do-camera/STATUS.md` |
| design / ux / html-map / solution | `ui/design.md` · `ui/ux-analy.md` · `ui/html-to-native-map.md` · `be/solution-discovery.md` |
| reviewUrl | dual `file://…/prototype/{ios,android}/index.html#sc-giam-sat-ban-do-camera` |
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
| generatedAt | `2026-11-19T00:25:00.000Z` |
| versionGate | ok |
| contentHash | sha256:giam-sat-ban-do-camera-control-hint-20261119 |
| bffContentHash | sha256:cameras-gis-tiles-live-20261119 |
| realDataHash | sha256:giam-sat-ban-do-camera-real-data-20261119 |
| taskId | `task_c6282a52` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-tl-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
