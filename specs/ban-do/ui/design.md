# Design — ban-do (mobile map · Bản đồ tài sản)

| Field | Value |
|-------|-------|
| feature | `ban-do` |
| title | [Design] [Mobile] Bản đồ tài sản |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_47b74d1d`) |
| changeScope | `new_page` |
| packKind | **`map`** |
| stack | `native_dual` |
| kit_missing_confirm | **N/A** — chrome kit sẵn · map = MapLibre clip / MapKit+OSM clip (**cấm** `LinmMap` kit · **cấm** WebView) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/ui/prototype/ios/index.html#sc-ban-do` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/ban-do/ui/prototype/android/index.html#sc-ban-do` |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| demo-parity | `ui/review/demo-parity.md` · Must **closed** |
| prior · po | `confirmed` · `po/requirement.md` · contentHash `sha256:8f0c37d50a25a5c7…+ba47b76a…+70f091f5…` |
| prior · data_analy | `confirmed` · `_data-analy/ban-do-control-hint.md` · `ban-do-real-data.md` · **hash skip** · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| peer | `gis-map` · reuse chrome/APIs · **không** fork · `ban-do` = VN route owner `/ban-do` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` |
| updatedAt | `2026-11-18T16:45:00.000Z` |
| taskId | `task_47b74d1d` |

## 0. Context & Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/ban-do.md` | BY-URL `/ban-do` → GisMapPage |
| CTX-02 | peer `gis-map.md` | same overlay family |
| DEM | `specs/ban-do/ui/prototype/{ios,android}/index.html` `#sc-ban-do` | dual board · zones BD-* |
| DEM peer | `specs/gis-map/…` `#sc-gis-map` · mobile-p1 | visual SSOT · **không** re-scan |
| MAP | `ui/html-to-native-map.md` | kit topbar/chip/pin/toast |
| DA | `_data-analy/ban-do-control-hint.md` · `ban-do-real-data.md` · bff · action-tree | hash skip |
| PO | `po/requirement.md` | §7 dual chrome chốt |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView / ERP.* / watermark Gói / device label.

**Hash skip:** inventory + controlHint + real-data §A+§B từ DA — **cấm** re-scan demo HTML (`GAP-DES-DEMO-RESCAN-01`).

## 1. Pattern

| | |
|--|--|
| Surface | Push map full · nav + OMS host + basemap bar + legend |
| FormMode | none |
| Action | Appear GET `gis/geojson/all` + `incidents` + `tuyen-duong` · tiles · focus GetById · dual chrome |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` (+ `/agent-dev-oms-map` R1–R11) |
| Frame | iOS 390×844 · Android 412×915 · Tab 5 **giữ** (`data-tab="home"`) |

## 2. Screens / DES-MOB-* · zones BD-*

| DES / sc-* | Zone | Tên VN | Chrome | CTA |
|------------|------|--------|--------|-----|
| `DES-MOB-BD` `#sc-ban-do` | **BD-00** | Bản đồ tài sản | dual | overlay · toast · pop |
| Nav | **BD-01** | back + title + trailing | iOS Lớp · Android Danh sách | pop / toast / list |
| Search | **BD-02** | Tìm… | **iOS only P1** | local / `?search=` |
| Map host | **BD-03** | OMS live | MapLibre clip | R1–R11 |
| Basemap | **BD-04** | Tiêu chuẩn · Vệ tinh · Toàn tuyến | chips | clip · Fit |
| Legend | **BD-05** | Tất cả · TS · SC · (+Hành lang iOS) | chips | isolate |
| Pins / corridor | **BD-06** | overlay | MapPin / Polyline | popup |
| Toast | **BD-07** | lỗi / Lớp | LinmToast | map mở |
| Tab shell | **BD-08** | Tab 5 home | shell | **cấm** invent |

### IA lock

```
(auth) Login → Tab 5
  Trang Chủ → asset-hub / tai-san
    tile Xem trên bản đồ / row Bản đồ tài sản → push #sc-ban-do DES-MOB-BD   ← this pack
    asset-detail Ghim trên bản đồ → push + focus Id
    incident CTA → push cùng slug
      ← back pop hub
      → iOS Lớp toast P1 · search · Hành lang chip
      → Android Danh sách · không search/corridor chip P1
      → appear geojson/all + incidents + tuyen-duong · Fit
  Tab 5 shell giữ (home selected)
```

## 3. Field inventory (kit dual)

Nguồn: DA controlHint + real-data §B + PO §5 · UNCLEAR = **none**.

| Field | VN | controlHint | Required | Kit dual | Notes |
|-------|----|-------------|----------|----------|-------|
| navBack | Tài sản | BackButton | * | `LinmTopBar` `#i-chevron-left` | iOS text+chevron · Android icon-only |
| title | Bản đồ tài sản | NavTitle | * | `LinmTopBar` | fixed dual |
| navLayers | Lớp | TextButton | * | trailing | **iOS** · toast P1 · sheet P2 |
| navList | Danh sách | TextButton | * | trailing | **Android** · list reuse |
| searchHint | Tìm tài sản, sự cố… | SearchField | | overlay `#i-search` | **iOS P1** · **cấm invent** search API |
| mapHost | Bản đồ | Map | * | `GisClipMapView` / MapLibre | **cấm** WebView · **cấm** `LinmMap` |
| baseStd | Tiêu chuẩn | Chip | * | `LinmChip` | clip default |
| baseSat | Vệ tinh | Chip | * | `LinmChip` | sat · R5b |
| fitAll | Toàn tuyến | Chip | * | `LinmChip` | Fit · R11 |
| lgAll | Tất cả | Chip | * | `LinmChip` | isolate all |
| lgTs | Tài sản | Chip | * | `LinmChip` | isolate ts |
| lgSc | Sự cố | Chip | * | `LinmChip` | isolate sc |
| lgCorridor | Hành lang | Chip | | `LinmChip` | **iOS only P1** |
| pinTs / pinSc | (popup) | MapPin | * | pin glyph | geojson/all · incidents |
| corridor | Hành lang | Polyline | * | MapPolyline | tuyen-duong |
| focusPin | Ghim focus | MapPin | | highlight | GetById |
| toastErr | (lỗi) | Toast | * | `LinmToast` | map mở |

## 4. Tokens

SSOT `docs/mobile-tokens.json` · primary `#0C84C0` · success `#3CB448` · warn `#FCB43C`.  
Legend: All `#0C84C0` · TS iOS `#5856D6` / Android `#6750A4` · SC iOS `#FF3B30` / Android `#D32F2F` · Corridor `#5AC8FA`.

## 5. Copy VN (SSOT máy)

Bản đồ tài sản · Tài sản · Lớp · Danh sách · Tìm tài sản, sự cố… · Tiêu chuẩn · Vệ tinh · Toàn tuyến · Tất cả · Tài sản · Sự cố · Hành lang · Xem trên bản đồ · Ghim trên bản đồ.

Popup fallback: **TS-20260810-014 · Cống ngang · QL.1 Km 1556+000** · **SC-2401 · Nứt mặt đường · QL.1 Km 1556+080**.

**Cấm trên máy:** Check-in · GPS · Offline chrome · Có mạng · watermark Gói · device label · invent search API.

## 6. Icon `#i-*`

| Id | Use | SF ↔ Material |
|----|-----|----------------|
| `#i-chevron-left` | back | chevron.left ↔ ArrowBack |
| `#i-search` | search iOS | magnifyingglass ↔ Search |
| `#i-scope` | hub/pin | scope ↔ TravelExplore |

**Cấm** invent `#i-*`.

## 7. Type / pad

Nav title **17** · chip/legend **13** · search hint **15** · editable native **≥16** · tab **13**.

## 8. States

| State | UI |
|-------|-----|
| default | map live · overlay from §B GETs |
| isolate ts/sc/corridor | legend client (corridor isolate **iOS only**) |
| GET fail / offline | map **mở** · empty overlay · toast · **cấm** fake 200 |
| focus | GetById center · fail → fit all |
| Lớp (iOS) | toast P1 |
| search (iOS) | local / `?search=` · **cấm invent** API |
| Danh sách (Android) | navigate list reuse |
| back | pop hub · no confirm |

## 9. BFF (Design cite — SA map)

App `{BffBase}/mobile-bff/api/v1` · khớp real-data §B:

| Zone | Method | Path |
|------|--------|------|
| Overlay TS | GET | `gis/geojson/all` |
| Overlay SC | GET | `gis/geojson/incidents` — **cấm** `incident/incidents` pin |
| Corridor | GET | `gis/geojson/tuyen-duong` |
| Clusters | GET | `gis/clusters` (opt) |
| Focus | GET | `asset/road-assets/{id}` |
| Layers / basemap-config / tiles | GET | `gis/layers` · `gis/basemap-config` · `gis/tiles` |
| Basemap / fit / legend | — | local |

**Cấm** invent `api/v1/ban-do` · Step 4b **N/A**.

## 10. Out of scope

- Draw CRUD · heatmap · Twin · invent ban-do API · ERP.* · WebView · mfeStdUrl
- Hardcode pins khi BFF OK · invent tab · watermark · native alert
- Enqueue basemap/legend/fit/search sibling · start peer `gis-map` implement
- Re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

## 11. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Map zones | BD-00..08 · live Leaflet OMS (R1) |
| SSOT | peer `#sc-gis-map` · DA inventory · PO §7 |
| **reviewUrl** | dual `file://…/prototype/{ios,android}/index.html#sc-ban-do` |
| **peerStdUrl** | — (native · **cấm** mfeStdUrl) |
| **real_view_parity** | `v1` · peer gis-map chrome |

## 12. Handoff → SA

| Field | Value |
|-------|-------|
| feature / packKind | `ban-do` / **`map`** |
| phase_from / phase_to | design **confirmed** → sa pending |
| STATUS | `specs/ban-do/STATUS.md` |
| reviewUrl | dual `#sc-ban-do` |
| ux-analy / demo-parity | §1–§9 · Must đóng |
| BFF | `gis/*` + `asset/road-assets/{id}` · Step 4b **N/A** |
| Dual chrome | SEARCH/LAYER/CORRIDOR = PO §7 |
| Next slash | `/agent-sa-mobile` |
| Chain this turn | **không** (roleOnly=design · **GAP-PKT-ROLE-01**) |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T16:45:00.000Z |
| versionGate | ok |
| contentHash | sha256:8f0c37d50a25a5c7d1330617ce92d413d49dcc218e20041874f561ab1eb6965a |
| realDataContentHash | sha256:8f0c37d50a25a5c7+ba47b76a810f2c65+70f091f5b9e1d037 |
| taskId | `task_47b74d1d` |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
