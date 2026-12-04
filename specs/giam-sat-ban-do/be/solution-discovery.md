# SA — Solution — giam-sat-ban-do (mobile map · Giám sát bản đồ)

| Field | Value |
|-------|-------|
| feature | `giam-sat-ban-do` |
| title | [Mobile] Giám sát bản đồ |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_e0c281f8`) |
| changeScope | `new_page` |
| packKind | **`map`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **map** push `#sc-giam-sat-ban-do` · **cấm** Kind A–G web / Grid / Report / hub AC |
| formPattern | N/A (Map + sheet · FormMode none) |
| domain | **Patrol** check-ins search + **Gis** tiles · **cấm** invent `api/v1/giam-sat-ban-do` |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-giam-sat-ban-do` · `handoff/design-compact.md` · `task_2f6eec60` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_01653f35` |
| prior · data_analy | **confirmed** · `_data-analy/giam-sat-ban-do-*.md` · contentHash `sha256:giam-sat-ban-do-control-hint-20261118` · bffContentHash `sha256:giam-sat-ban-do-bff-20261118` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / build ở SA |
| versionGate | `ok` |
| taskId | `task_e0c281f8` |
| confirmedBy | agent autoApprove · `task_e0c281f8` |
| updatedAt | `2026-11-19T05:20:00.000Z` |
| thisAction | **Giám sát bản đồ** `#sc-giam-sat-ban-do` · live overlay check-ins (group session) · clip MVT · basemap std/sat · locate · query date≤62d · sheet list/detail · OSRM bake · photo RO · dual chrome · **cấm** POST check-in / Fit / Ghim / legend fork / OSM.org |

**Cấm:** invent `GET giam-sat-ban-do` · clone controller trên Mobile.Bff · app `:5101` trực tiếp · fork peer `ban-do-tuan` UX (Fit/Ghim/legend) · drawings* / asset geojson P1 · OSM.org chip · WebView HTML · `LinmMap` kit · ERP.* · `mfeStdUrl` / `yarn start:std` · typed CRUD · POST check-in · camera/upload CTA · fake pins · Step 4b / migration / e2e ở SA.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios networking · android api-client · offline-sync (map = last overlay / empty · **cấm** full-screen block) · OMS map R1–R11.

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Patrol `PatrolCheckInsController.Search` + Gis tiles · **không** RMMS `giam-sat-ban-do` controller |
| API downstream | `GET api/v1/patrol/check-ins` · `gis/tiles/{layer}/{z}/{x}/{y}.pbf` · media via photo ids |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all + `GisTilesController` → `ApiBase` |
| App | iOS/Android · base `{BffBase}/mobile-bff/api/v1` · path **không** lặp prefix |
| Load map | `pageSize=500` · group by `sessionId` → ca rows · pins/tracks |
| Overlay geometry | **Live** check-ins Lat/Lng · OSRM-01 bake khi có · fail → straight/skip · map **vẫn mở** |
| Map host | Dual **MapLibre** clip MVT · **cấm** WebView HTML demo · **cấm** OSM.org |
| Persist BE | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | POST check-in · invent path · drawings* · asset geojson · Fit/Ghim/legend fork · ERP |

### Route decision

| | Choice |
|--|--------|
| Slug | `giam-sat-ban-do` **owns** `/giam-sat/ban-do` · SuperviseMapPage · 1 màn `#sc-giam-sat-ban-do` |
| Peer | `ban-do-tuan` = **reuse clip/tiles only** · **≠** field ca UX · **cấm** Fit/Ghim/legend fork · **cấm** gộp slug |
| App prefix | `mobile-bff/api/v1` |
| App paths P1 | `GET patrol/check-ins` · `GET gis/tiles/…` · media RO từ photo ids |
| Step 4b | **N/A** — endpoints live · không BE align delta · **cấm** `/new-endpoint` |
| Rationale | Live Patrol check-ins search + Gis tiles đủ bind overlay + sheet + basemap · **cấm** invent map API |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | `MobileApiProxyController` + `GisTilesController` | **cấm** `GiamSatBanDoController` local |
| BE HTTP | `PatrolCheckInsController` · Gis map/tiles | live paths per bff table |
| Response DTO | `PatrolCheckInSearchItem` (+ session* · photo*) · MVT | reuse · **cấm** invent aggregate |
| HTTP app | repository / use-cases via BFF | **cấm** URLSession/OkHttp trong View |
| Token | Keychain / EncryptedSharedPreferences | Bearer + company headers |
| Demo fallback | **không** re-scan demo · fail → toast/float · map mở · **cấm** fake pins |
| Kit chrome | `LinmTopBar` · `LinmChip` · `LinmToast` · sheet · PhotoGallery RO | Design kit |
| Map composition | MapLibre feature host | **cấm** `LinmMap` kit · **cấm** WebView HTML |

---

## BFF / API contract (cite data_analy · hash skip)

| Action / zone | App path | BFF | Downstream | P1 |
|---------------|----------|-----|------------|-----|
| Overlay tracks/pins · sheet list | `GET patrol/check-ins` | proxy | `PatrolCheckInsController.Search` | **PASS** · pageSize **500** |
| Clip tiles | `GET gis/tiles/{layer}/{z}/{x}/{y}.pbf` | `GisTilesController` | MapService | **PASS** · R2 |
| Photos RO | media / photo ids từ DTO | proxy | existing media | **PASS** · PHOTO-01 |
| Nav / basemap / locate / sheet chrome | — | — | local | **không** API |
| OSRM bake | client | — | native parity MFE `routeAlongRoads` | OSRM-01 · fail→straight/skip |
| POST check-in | `POST patrol/sessions/{id}/check-ins` | — | live | **OUT** sibling · **không** gọi |
| drawings* / asset geojson | — | — | — | **OUT** |

### Query params (`patrol/check-ins`)

`search` · `route` · `day` · `from` · `to` · `page` · `pageSize` (20/50/**500**) · `audience` · `group` · `status` · `patrolType`

Map load: group by `sessionId` · RANGE-01 max **62d**.

### DTO bind

| Wire | UI |
|------|-----|
| `PatrolCheckInSearchItem.checkIn` Lat/Lng | pin stop · track |
| `checkIn.planPointLabel` · `createdAt` | detail / timeline |
| `sessionCode` · `sessionRoute` · `sessionStatus` | ca row |
| `userName` / `userDisplayName` | user group |
| `photoLocalIds` · `photoPins` | gallery RO · empty OK |
| MVT tiles | basemap Tiêu chuẩn · Vệ tinh |

### Permissions

| Permission | Scope | Pack này |
|------------|-------|----------|
| `patrol.check-ins.read` (or sessions read covering Search) | GET check-ins | **reuse** |
| Gis tiles read | basemap | **reuse** |
| media read | photo gallery | **reuse** |
| check-in POST / write | sibling field | **không** gọi turn này |

**Cấm** thêm `[RequirePermission]` mới trên Mobile.Bff · **cấm** invent permission slug.

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Note |
|------|----------|----------------------|------|
| TZ | **tz_client_range** | `from`/`to` date · max 62d | RANGE-01 · local validate · **cấm** invent TZ API |
| XCO | **xco_na** | company filter BE | **cấm** client bypass |
| SHARE | **n/a** | **không** bảng RMMS mới | read + local chrome/sheet state |
| Offline | **map vẫn mở** | GET fail → toast/float · last overlay | **cấm** full-screen block · **cấm** native alert |
| GPS | **locateMe live** | me-dot | deny/timeout toast · **cấm** fake lat/lng |
| Camera | **n/a** | — | PHOTO-01 RO only · **cấm** upload/camera CTA |
| Push | **n/a** | — | — |
| Store | **n/a delta** | no new privacy claim | **cấm** localhost / LAN IP in solution |
| Step 4b | **N/A** | không endpoint mới | reuse Patrol+Gis live |
| Migration | **none** | — | **cấm** Schema_* |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_client_range` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-19T05:20:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory (BE) | **none** |
| Child tables this pack (BE) | **n/a** — read existing Patrol + Gis |
| Client store | basemap · date range · sheet tab · selected ca = local UI · **không** persist map state BE |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| `GET patrol/check-ins` | BE + Mobile.Bff proxy | **Giữ** · bind overlay + sheet |
| `gis/tiles` | live | **Giữ** · clip MVT |
| media photo ids | live | **Giữ** · gallery RO |
| `api/v1/giam-sat-ban-do` / invent controller | **không** | **Cấm** tạo |
| POST check-in · drawings* · asset geojson · Fit/Ghim/legend | OUT / peer-only | **Cấm** P1 |
| Native `#sc-giam-sat-ban-do` | Design dual prototype | **DELTA** MapLibre dual · zones GSBD-00..11 |
| Peer `ban-do-tuan` | clip/tiles reuse | **≠** UX · **cấm** fork Fit/Ghim/legend · **cấm** gộp |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| `#sc-giam-sat-ban-do` map+sheet | nav · map · basemap · locate · search/date · sheet list/detail · photos | GET check-ins + tiles + media + local UI | **không** RMMS form entity |

### Field map (ui → dto → store)

| uiField | Zone | dtoField | Wire | Notes |
|---------|------|----------|------|-------|
| navBack | GSBD-01 | — | local pop | iOS text «Giám sát» · Android icon |
| title | GSBD-02 | — | static | NavTitle |
| mapHost | GSBD-03 | MVT + overlays | tiles + check-ins | MapLibre clip R1 |
| baseStd/Sat | GSBD-04 | — | local + tiles | **cấm** OSM.org |
| locateMe | GSBD-05 | — | loc live | **cấm** fake |
| searchHint · dateFrom/To · btnToday | GSBD-06 | search/from/to | GET query | ≤62d |
| sheetList | GSBD-07 | session* · user* | group sessionId | SegmentTab |
| caRow | GSBD-08 | sessionCode/Route/Status | select/fit | ListRow |
| overlayTracks/Pins | GSBD-09 | Lat/Lng · OSRM | check-ins + bake | OSRM-01 |
| hit* · hitPhotos | GSBD-10 | planPointLabel · createdAt · photo* | detail + media | PHOTO-01 |
| emptyFloat · toastErr | GSBD-11 | — | toast/float | map **vẫn mở** · **cấm** fake pins |

**Cấm** invent DTO aggregate / giam-sat-ban-do path.

---

## Navigation / action (this pack)

| Control | Behavior P1 | Owner |
|---------|-------------|--------|
| Entry `/giam-sat/ban-do` | push `#sc-giam-sat-ban-do` | owner slug |
| Back | pop | owner |
| Appear | GET check-ins (pageSize 500) · tiles | owner |
| Query date/search | reload overlay · ≤62d | owner |
| Basemap chips | std / sat tile style | owner |
| Locate | me-dot + zoom | owner · **cấm** Fit chip |
| caRow select | fit bounds · detail sheet | owner |
| Pin hit | sheet Detail · photos RO | owner |
| POST check-in / camera | — | **OUT** · **cấm** CTA |

**Cấm** Fit (peer fork) · Ghim · OSM.org · invent tab · `UIAlert` / `AlertDialog` · WebView · fake pins.

---

## GAP chốt (SA)

| ID | Decision |
|----|----------|
| GAP-F-GSBD-01 | Overlay = **live** `GET patrol/check-ins` · **cấm** invent tracks/drawings/giam-sat path |
| GAP-F-GSBD-02 | OSRM-01 bake khi có · fail → straight/skip · map mở |
| GAP-F-GSBD-03 | PHOTO-01 gallery RO · empty OK · **cấm** upload/camera |
| GAP-F-GSBD-04 | RANGE-01 ≤62d · EMPTY float+toast · **cấm** fake pins |
| GAP-F-GSBD-05 | Peer ban-do-tuan = clip/tiles only · **≠** Fit/Ghim/legend · **cấm** gộp |
| GAP-MOB-ACT-01/02 | Map-only RO · **cấm** POST check-in / typed CRUD |
| GAP-MOB-ALIGN-01 | iOS + Android **cùng** zones GSBD-00..11 |
| GAP-MOB-REAL-01 | Path = BFF table only · hash skip · **cấm** re-scan demo |
| OMS R1–R11 | MapLibre clip live · Dev `/agent-dev-oms-map` |
| Step 4b / T-BE-* | **N/A** · migration=none |

---

## Client architecture (TL/Dev)

| Layer | iOS | Android |
|-------|-----|---------|
| Feature | `Presentation/Features/GiamSatBanDo/*` | `presentation/feature/giamsatbando/*` |
| Use case | SearchCheckIns · GetTiles · GetCurrentLocation · LoadPhotos · BakeOsrm(opt) | same |
| Repo | Patrol check-ins + Gis tiles + media via BFF | same |
| State | basemap · dateRange · search · sheetTab · selectedCa · overlays · meDot | same |
| Map | MapLibre MVT clip + polylines/pins | MapLibre same |
| Shell | AppRouter push `/giam-sat/ban-do` | nav host |
| DI | AppContainer | Hilt |

**Cấm** WebView HTML · invent map API · ERP.* · mfeStdUrl.

### Delta Dev (role sau — không implement turn SA)

1. Dual MapLibre `#sc-giam-sat-ban-do` zones GSBD-00..11 · kit chrome.
2. Bind live `GET patrol/check-ins` → group ca · pins/tracks · sheet list/detail.
3. Basemap std/sat + locate · query ≤62d · OSRM bake · photo RO.
4. EMPTY/fail: float+toast · map mở · **cấm** fake pins / Fit/Ghim/legend fork.
5. Verify (Dev): xcodegen + xcodebuild · `assembleDebug` · BFF `dotnet build` — **không** ở SA.

---

## Handoff → TL

| Field | Value |
|-------|-------|
| feature / packKind | `giam-sat-ban-do` / **`map`** |
| solution_confirm | **approve** |
| BFF | `GET patrol/check-ins` · `gis/tiles` · media RO · Step 4b **N/A** |
| Tasks đề xuất | `T-IOS-GIAM-SAT-BAN-DO` · `T-AND-GIAM-SAT-BAN-DO` · `T-BE-*` **n/a** |
| Kit | reuse chrome · MapLibre composition · dual Design |
| Delta Dev | live check-ins overlay · sheet · OSRM/PHOTO · **cấm** Fit/Ghim/POST/fake |
| Verify (Dev) | iOS xcodegen/xcodebuild · Android assembleDebug · BFF dotnet build |
| Next slash | `/agent-tl-mobile` |
| Chain this turn | **không** (roleOnly=`sa`) |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** mfeStdUrl |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T05:20:00.000Z` |
| versionGate | ok |
| contentHash | sha256:giam-sat-ban-do-control-hint-20261118 |
| bffContentHash | sha256:giam-sat-ban-do-bff-20261118 |
| realDataHash | sha256:giam-sat-ban-do-real-data-20261118 |
| taskId | `task_e0c281f8` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
