# PO Requirement — giam-sat-ban-do-camera

| Field | Value |
|-------|-------|
| feature | `giam-sat-ban-do-camera` |
| title | [Mobile] Bản đồ camera |
| role | `po` · `/agent-po-mobile` |
| packKind | **`map`** |
| changeScope | `new_page` |
| lane | `mobile` |
| route | `/giam-sat/ban-do-camera` |
| webPeer | `SuperviseCameraMapPage` · MFE Mobile |
| demo | **N/A** |
| status | **done** |
| taskId | `task_ab3138fa` |
| prior | data_analy `confirmed` · task_f525b5d4 · contentHash skip |
| productRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data` |
| ios | `Linm.RMMS.Mobile.iOS` |
| android | `Linm.RMMS.Mobile.Android` |
| bff | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` |
| backend | `Linm.RMMS.WebService` · Camera + Gis — **cấm ERP.*** |
| generatedAt | `2026-11-19T00:20:00.000Z` |

## 1. Goal / Persona / DoD

| | |
|--|--|
| Goal | Native màn **Bản đồ camera** = web BY-URL: pin camera GPS thật · basemap clip · locate · sheet search/list/page · slide live HLS khi chọn · dual chrome iOS/Android |
| Persona | Hạt trưởng / vận hành giám sát camera |
| Entry | Home tile `gridCameraMap` · shell route `/giam-sat/ban-do-camera` |
| DoD P1 | (1) Auth → map mở + GET `cameras` + clip tiles · (2) pin online/offline từ Lat/Lng (hoặc geojson join) · (3) sheet search + list + Xem thêm · (4) select pin/row → flyTo + slide live · (5) empty/fail: sheet empty + toast · **map vẫn mở** · (6) guest → gate Đăng nhập · (7) **≠** wall `gis-camera-map` · **≠** patrol `giam-sat-ban-do` |

## 2. changeScope & OUT

| | |
|--|--|
| changeScope | `new_page` — map view + sheet + live RO · **cấm** typed CRUD trên slug |
| formPattern | N/A (map + bottom sheet + live slide) |
| **OUT** | invent `api/v1/giam-sat-ban-do-camera` · typed CRUD camera · ERP.* · mfeStdUrl · WebView · wall pool/KPI · patrol check-ins overlay · hardcode `KNOWN_BY_CODE` primary pins · Point/Line/Polygon draw · OSM.org/Esri/Google tiles · fake GPS · demo HTML SSOT |

## 3. Screens / zones

| Id | Zone | controlHint (cite) | Device AC |
|----|------|--------------------|-----------|
| GSCAM-00 | screen | Map full · `sc-supervise-camera-map` | 1 composition · full-bleed map |
| GSCAM-01 | top | BackButton · NavTitle **Bản đồ camera** | Back: close slide first nếu selected → pop · Title fixed |
| GSCAM-02 | auth gate | EmptyState + Button **Đăng nhập** | unauth → gate · CTA → `/dang-nhap` · **không** load cameras |
| GSCAM-03 | map host | Map (MapLibre clip BFF) | R1 live · R4 full fill · **cấm** screenshot placeholder · **cấm** WebView |
| GSCAM-04 | basemap | Chip **Tiêu chuẩn** · **Vệ tinh** | default clip · sat clip · **cấm** OSM.org |
| GSCAM-05 | locate | Chip/FAB **Vị trí của tôi** | me-dot thật · deny → toast · hide khi slide mở · **cấm** fake |
| GSCAM-06 | overlay | MapPin CAM | online/offline style · click → select · noGps → **không** pin (list vẫn hiện) |
| GSCAM-07 | sheet | SearchField · Text count · ListRow · Button **Xem thêm** · EmptyState | debounce `?search=` · pageSize 200 · append page · empty «Chưa có camera» · map mở |
| GSCAM-08 | slide | Text title · TextButton **Đóng** · VideoPlayer · detail RO | HLS start on select · heartbeat · stop on close/unmount · detail: mã · tuyến · Km · GPS · Trạng thái · fail live → toast (jpeg fallback = fail) |
| GSCAM-09 | fit | — | fitBounds pins khi chưa select · flyTo pin khi select · empty → Fit VN clip |

**Tabs:** `tabs: none` trên surface map · shell Tab giữ · **GAP-TAB-01** N/A.

## 4. Action tree (1 action = 1 feature)

```
trang-chu
└── giam-sat-ban-do-camera     ← **this** · enqueue once · map
    ├── (basemap / locate / search / page / select / live)  ← same-slug · không enqueue
    └── dang-nhap              ← guest gate · reuse · không enqueue sibling work
```

| feature | parent | action | kind | enqueue |
|---------|--------|--------|------|---------|
| `giam-sat-ban-do-camera` | `trang-chu` | Bản đồ camera | map | **this** `task_ab3138fa` |
| `dang-nhap` | this | Đăng nhập | reuse | **không** |
| `giam-sat-ban-do` | — | patrol map | sibling | **cấm** |
| `gis-camera-map` | — | desktop wall | peer | **cấm** |
| `camera-connect` | — | CRUD | sibling | **cấm** |
| `ban-do` | — | asset map | sibling | **cấm** |

**GAP-MOB-ACT-01..07:** 1 slug owner · không gộp wall/patrol · không enqueue chrome/GET/live.

## 5. Real-data bind (PO cite · không invent)

| uiField | API / nguồn | AC |
|---------|-------------|-----|
| mapHost + tiles | GET cameras + `gis/tiles/*` | appear load · fail → toast + Retry · map mở |
| overlayPins | GET cameras (+ optional `gis/geojson/cameras` join by code) | pin chỉ Lat/Lng in VN bbox · **cấm** KNOWN_BY_CODE primary |
| searchHint / camRow / btnMore | GET `?search=` `?page=` pageSize 200 | debounce · append · count = totalCount |
| livePane | POST `cameras/{id}/live/start\|heartbeat\|stop` | lease · connectionId · unmount stop |
| hit* | same DTO RO | mã · roadRouteCode · kmMark · lat,lng · online/offline |
| locateMe | GPS local | deny toast |
| btnLogin | local nav | → `/dang-nhap` |

Prefix: `mobile-bff/api/v1` · sameMobile yes · **cấm** invent resource path.

## 6. Device / platform AC (P1)

| ID | AC | iOS | Android |
|----|-----|-----|---------|
| AC-NAV-01 | Title **Bản đồ camera** · Back dual | chevron | icon back |
| AC-AUTH-01 | Guest gate + Đăng nhập | same | same |
| AC-MAP-01 | Live MapLibre clip · full fill · R1–R11 | native | native |
| AC-BASE-01 | Tiêu chuẩn / Vệ tinh | Chip | Chip |
| AC-LOC-01 | Locate me · hide khi slide | Chip/FAB | same |
| AC-PIN-01 | CAM pins online/offline · select | same | same |
| AC-SHEET-01 | Search · list · Xem thêm · empty | sheet | sheet |
| AC-LIVE-01 | HLS 16:9 contain · lease start/hb/stop | player parity | player parity |
| AC-EMPTY-01 | Empty/fail: map mở + toast | same | same |
| AC-OFF-01 | Offline GET fail → empty sheet + toast · map mở | same | same |
| AC-OUT-01 | Không CRUD · không wall · không patrol overlay · không WebView | same | same |

## 7. Open questions (Design / Dev — không chặn PO DoR)

| ID | Q | Default PO |
|----|---|------------|
| LIVE-01 | Native HLS parity vs MFE jpeg fallback | Fail → toast · **không** invent alternate stream path |
| COORD-01 | Device Lat/Lng vs geojson cameras join | Prefer device coords · geojson join optional · **cấm** hardcode primary |

autoApprove=ON → Design/SA/Review gates auto-confirm khi tới lượt.

## 8. Handoff → Design

| Field | Value |
|-------|-------|
| write next | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios/index.html` · `prototype/android/index.html` |
| must | dual chrome GSCAM-01..09 · OMS map R1–R11 · sheet/slide zones · controlHint từ control-hint |
| cite | `_data-analy/*` · `po/requirement.md` · `handoff/po-compact.md` |
| **cấm** | re-scan demo · invent API · wall/patrol chrome · mfeStdUrl |

## 9. Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T00:20:00.000Z` |
| versionGate | ok |
| contentHash | sha256:giam-sat-ban-do-camera-po-requirement-20261119 |
| status | done |
| taskId | `task_ab3138fa` |
| priorAnalyHash | sha256:giam-sat-ban-do-camera-control-hint-20261119 · real-data-20261119 |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
