# Design — giam-sat-ban-do-camera (mobile map · Bản đồ camera)

| Field | Value |
|-------|-------|
| feature | `giam-sat-ban-do-camera` |
| title | [Design] [Mobile] Bản đồ camera |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_9e77d03f`) |
| changeScope | `new_page` |
| packKind | **`map`** (PO confirm) |
| stack | `native_dual` |
| formPattern | N/A (Map full + bottom sheet + live slide · FormMode none · **cấm** typed CRUD) |
| kit_missing_confirm | **N/A** — chrome kit có · map = feature `GisClipMapView` MapLibre dual · live = native HLS player (**cấm** `LinmMap` kit · **cấm** WebView · **cấm** osmdroid PBF) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/ui/prototype/ios/index.html#sc-giam-sat-ban-do-camera` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/giam-sat-ban-do-camera/ui/prototype/android/index.html#sc-giam-sat-ban-do-camera` |
| peerStdUrl | — (native · **cấm** mfeStdUrl) |
| real_view_parity | `v1` · BY-URL `/giam-sat/ban-do-camera` · SuperviseCameraMapPage |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-map | `ui/html-to-native-map.md` |
| prior | PO `confirmed` · `handoff/po-compact.md` · analy hash skip |
| analyHashCite | `sha256:giam-sat-ban-do-camera-control-hint-20261119` · `sha256:giam-sat-ban-do-camera-real-data-20261119` |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** `yarn start:std` / e2e this role |
| updatedAt | `2026-11-19T07:20:00.000Z` |
| taskId | `task_9e77d03f` |

## 0. Context & Demo

| ID | Path | Notes |
|----|------|-------|
| DA | `_data-analy/giam-sat-ban-do-camera-control-hint.md` · `giam-sat-ban-do-camera-real-data.md` | hash skip · **cấm** re-scan (`GAP-DES-DEMO-RESCAN-01`) |
| PO | `po/requirement.md` · `handoff/po-compact.md` | AC NAV/AUTH/MAP/BASE/LOC/PIN/SHEET/LIVE/EMPTY/OFF/OUT |
| DEM | `ui/prototype/{ios,android}/index.html` `#sc-giam-sat-ban-do-camera` | board dual · Leaflet stand-in |
| MAP | `ui/html-to-native-map.md` | kit dual + OMS R1–R11 |
| Peer | desktop wall `gis-camera-map` · patrol `giam-sat-ban-do` | **reuse cameras+clip only** · **cấm** wall/KPI · **cấm** patrol overlay |

**Cấm** `mfeStdUrl` / `yarn start:std` / WebView HTML-as-app / ERP.* / invent `giam-sat-ban-do-camera` API / typed CRUD / hardcode primary pins / wall pool / patrol check-ins.

## 1. Pattern

| | |
|--|--|
| Surface | Push map full · TopBar · OMS host · basemap/locate chips · **bottom sheet** search+list+page · **live slide** HLS + detail RO |
| FormMode | none |
| Action this slug | Appear GET cameras + tiles · basemap · locate · search/page · pin/row select → flyTo + live lease · close slide |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` + `/agent-dev-oms-map` |
| Frame | iOS 390×844 · Android 412×915 · safe area · Tab shell **giữ** (không invent) |

## 2. Screens / DES-MOB-* · GSCAM-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-GSCAM` `#sc-giam-sat-ban-do-camera` | Bản đồ camera | GSCAM-01..09 | pop / sheet / locate / live |
| `DES-MOB-OMS-GSCAM` | OMS host | mapHost · pins · me-dot | basemap · flyTo select |
| `DES-MOB-GSCAM-SHEET` | Sheet | search · count · camRow · btnMore | select / page |
| `DES-MOB-GSCAM-LIVE` | Live slide | livePane · hit* · btnClose | start/stop lease |
| `DES-MOB-GSCAM-GATE` | Gate | guestMsg · btnLogin | → `/dang-nhap` |
| `DES-MOB-TABBAR` | Tab shell | parent | **cấm** invent |

### Zones GSCAM-*

| Zone | Label | controlHint | Notes |
|------|-------|-------------|-------|
| GSCAM-00 | Entry | HomeTile `gridCameraMap` | từ `trang-chu` |
| GSCAM-01 | TopBar | BackButton + NavTitle | dual chrome · close slide first |
| GSCAM-02 | Gate | EmptyState + Button | unauth → Đăng nhập |
| GSCAM-03 | Map host | Map full fill | R1 live · R4 · Leaflet board / MapLibre native |
| GSCAM-04 | Basemap | Chip Tiêu chuẩn · Vệ tinh | **cấm** OSM.org |
| GSCAM-05 | Locate | Chip «Vị trí của tôi» | me-dot · **hide when slide** · **cấm** fake |
| GSCAM-06 | Overlay | MapPin CAM | online/offline · click → select |
| GSCAM-07 | Sheet | SearchField · ListRow · Button | debounce · pageSize 200 · Xem thêm |
| GSCAM-08 | Live slide | VideoPlayer + Text RO | HLS lease · 16:9 contain |
| GSCAM-09 | Empty/Toast | EmptyState · Toast | map **vẫn mở** · Retry |

### IA lock

```
(auth) → Tab shell
  trang-chu → tile Bản đồ camera
    push → #sc-giam-sat-ban-do-camera DES-MOB-GSCAM   ← this pack
      ← back → close slide first · else pop
      → unauth → DES-MOB-GSCAM-GATE · btnLogin → /dang-nhap
      → appear GET cameras + gis/tiles (+ optional geojson join)
      → basemap Tiêu chuẩn|Vệ tinh · locate me-dot (hide if selected)
      → sheet: search debounce → ?search= · camRow · btnMore page append
      → pin/row select → flyTo + open slide · POST live/start · heartbeat · stop on close/unmount
      → GET 0/fail → emptySheet + toast · map mở · Fit VN clip
      → noGps cam → list only · no pin (COORD-01)
  peer gis-camera-map = cameras+clip share ONLY · cấm wall/KPI
  peer giam-sat-ban-do = cấm patrol overlay
```

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Kit dual | Notes |
|-------|----|-------------|----------|-------|
| navBack | (prev) | BackButton | `LinmTopBar` | iOS chevron · Android icon · close slide first |
| title | Bản đồ camera | NavTitle | `LinmTopBar` | fixed |
| guestMsg | Đăng nhập để xem bản đồ camera | EmptyState | gate | unauth |
| btnLogin | Đăng nhập | Button | `LinmButton` | → `/dang-nhap` |
| mapHost | Bản đồ | Map | `GisClipMapView` | R1–R11 · **cấm** WebView |
| baseStd | Tiêu chuẩn | Chip | `LinmChip` | default clip |
| baseSat | Vệ tinh | Chip | `LinmChip` | sat clip · R5b |
| locateMe | Vị trí của tôi | Chip | `LinmChip` | me-dot · hide if selected · deny toast |
| searchHint | Tìm camera, tuyến, lý trình | SearchField | sheet | debounce → `?search=` |
| countLabel | (N) camera | Text | sheet | totalCount |
| camRow | (tên · mã · tuyến·Km · online) | ListRow | sheet | select → flyTo + slide |
| btnMore | Xem thêm | Button | sheet | page append · pageSize 200 |
| pinCam | (camera) | MapPin | overlay | online green / offline gray |
| slideTitle | (tên) | Text | slide head | |
| btnClose | Đóng | TextButton | slide head | clear select · stop lease · show locate |
| livePane | Live | VideoPlayer | slide | HLS · 16:9 contain · LIVE-01 |
| hitCode | Mã | Text | detail | code RO |
| hitRoute | Tuyến | Text | detail | roadRouteCode |
| hitKm | Km | Text | detail | kmMark |
| hitGps | GPS | Text | detail | lat,lng · hoặc «Chưa có tọa độ» |
| hitStatus | Trạng thái | Text | detail | Trực tuyến / Mất kết nối |
| emptySheet | Chưa có camera | EmptyState | sheet | map mở |
| toastErr | (lỗi mạng) | Toast | `LinmToast` | fail · map mở · Retry · **cấm** alert |

## 4. Tokens

SSOT `docs/mobile-tokens.json` · primary `#0C84C0` · pin online `#34C759` · pin offline `#8E8E93` · me-dot `#0A84FF` · warn `#FCB43C` · danger `#F03C30`.  
**Cấm** skin Ministry / OSM.org chip / EN basemap labels / wall KPI chrome.

## 5. Copy VN (SSOT máy)

Bản đồ camera · Tiêu chuẩn · Vệ tinh · Vị trí của tôi · Tìm camera, tuyến, lý trình · Xem thêm · Đóng · Live · Mã · Tuyến · Km · GPS · Trạng thái · Trực tuyến · Mất kết nối · Chưa có tọa độ · Chưa có camera · Đăng nhập để xem bản đồ camera · Đăng nhập.

**Cấm trên máy:** OSM · Offline chrome · watermark Gói · «· iPhone» / «· Android» · wall KPI · Check-in · Ghim · Fit/Toàn tuyến chip · invent CRUD labels.

## 6. Behaviors

| Case | UI |
|------|-----|
| Appear (auth) | GET `cameras` + tiles · overlay / empty |
| Appear (unauth) | gate guest · **cấm** silent fail blank |
| Back | if slide open → close+stop · else pop · **cấm** leave alert (RO) |
| Basemap | switch clip/sat |
| Locate | me-dot thật · deny → toast · **hide when slide** |
| Search | debounce → `?search=` re-GET page 1 |
| Xem thêm | append next `?page=` |
| Select pin/row | flyTo · open slide · hide locate · POST live/start |
| Close slide | stop lease · clear select · show locate |
| Live fail | status fail toast · detail RO vẫn hiện |
| Empty/fail | emptySheet + toast · map mở · Fit VN · **cấm** fake pins |
| COORD-01 | no Lat/Lng → list only · no pin · hitGps «Chưa có tọa độ» |
| LIVE-01 | native HLS parity · Dev verify both platforms |

## 7. OMS R1–R11 (Device AC)

Cite PO AC-NAV/AUTH/MAP/BASE/LOC/PIN/SHEET/LIVE/EMPTY/OFF/OUT · R1–R11.  
R8–R9 N/A (pin-only · **cấm** OSRM track).  
R-LEAVE dirty N/A · **cấm** alert.

## 8. Demo rows (UI-only · không ship runtime)

| name | code | route·Km | status | lat,lng |
|------|------|----------|--------|---------|
| Camera QL.1 Km 1556 | CAM-QL1-1556 | QL.1 · 1556+000 | Trực tuyến | 10.7891, 106.7015 |
| Camera HCM Km 12 | CAM-HCM-0012 | HCM · 12+200 | Mất kết nối | 10.7840, 106.6960 |
| Camera chưa GPS | CAM-NOGPS-01 | QL.20 · — | Trực tuyến | — (list only) |

## 9. Handoff

| Next | Do |
|------|-----|
| SA | Keep `cameras` + `gis/tiles` (+ optional geojson) · **cấm invent** · migration=none · live lease |
| TL/Dev | Dual native MapLibre · HLS player · §B bind · R1–R11 · LIVE-01 · COORD-01 |
| QA | After Dev · e2e queued · **cấm** e2e this role |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T07:20:00.000Z` |
| versionGate | ok |
| status | confirmed |
| taskId | `task_9e77d03f` |
| analyHashCite | sha256:giam-sat-ban-do-camera-control-hint-20261119 · sha256:giam-sat-ban-do-camera-real-data-20261119 |
| priorRole | po · task_ab3138fa · confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 versionGate=ok -->
