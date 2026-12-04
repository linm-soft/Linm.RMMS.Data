# Data-analy — giam-sat-ban-do-camera (controlHint · mobile Bản đồ camera `/giam-sat/ban-do-camera`)

| | |
|---|---|
| feature | `giam-sat-ban-do-camera` |
| title | [Mobile] Bản đồ camera |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`map`** |
| changeScope | `new_page` |
| status | **done** |
| taskId | `task_f525b5d4` |
| demo | **N/A** |
| ctx | `docs/context/features/giam-sat-ban-do-camera.md` · peer `gis-camera-map.md` · BY-URL `/giam-sat/ban-do-camera` → `SuperviseCameraMapPage` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsSupervise/SuperviseCameraMapPage.tsx` |
| generatedAt | `2026-11-19T00:15:00.000Z` |

**Cấm:** invent `api/v1/giam-sat-ban-do-camera` · typed CRUD · ERP.* · mfeStdUrl · WebView · ship hardcode pins primary · gộp wall `gis-camera-map` · gộp patrol `giam-sat-ban-do` · overwrite camera CRUD owner.

## Skill packet — 4 file

| File | Step |
|------|------|
| **file này** | 4–5 controlHint + tech |
| [`giam-sat-ban-do-camera-bff-endpoints.md`](giam-sat-ban-do-camera-bff-endpoints.md) | 6 BFF |
| [`giam-sat-ban-do-camera-action-tree.md`](giam-sat-ban-do-camera-action-tree.md) | 7 tree |
| [`giam-sat-ban-do-camera-real-data.md`](giam-sat-ban-do-camera-real-data.md) | 6b real-data |

## § Delta Current vs New (`new_page` · BY-URL map)

| ID | Current | New (BY-URL + SuperviseCameraMapPage) | Surface |
|----|---------|---------------------------------------|---------|
| GAP-MOB-GSCAM-NAV-01 | slug specs draft · CTX missing | Native route `/giam-sat/ban-do-camera` · camera pins + live slide | screen |
| GAP-MOB-GSCAM-DATA-01 | — | GET `cameras` · gis/tiles · optional geojson cameras | BFF |
| GAP-MOB-GSCAM-PEER-01 | desktop wall `/gis/camera` | **reuse** cameras+clip only · **không** fork wall/KPI | share |
| GAP-MOB-GSCAM-CRUD-01 | — | **cấm** typed CRUD new_page (map+live RO) | pack |

**OUT:** camera CRUD form · patrol check-ins overlay · invent path · ERP · wall pool/layout · events/totals poll P1.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| Map | **yes** | MapLibre clip / BFF MVT · R1–R11 · **cấm** WebView |
| GPS | **yes** | locate me · deny toast · **cấm** fake |
| Camera | **yes** live | HLS start/heartbeat/stop trên select · **không** device capture |
| Offline | yes | GET fail → empty sheet + toast · map **vẫn mở** |
| Biometric | n/a | |
| Push | n/a | |
| token | Keychain / Encrypted | Bearer Camera + Gis GET · live POST |

## § Tab index

`tabs: none` trên surface map. Shell Tab giữ. **GAP-TAB-01** N/A.

## § Demo dual

demo **N/A**. Dual chrome theo web `SuperviseCameraMapPage`:

| # | iOS | Android | notes |
|---|-----|---------|-------|
| Back | chevron | icon back | GSCAM-01 · close slide first |
| Title | Bản đồ camera | **same** | |
| Basemap | Tiêu chuẩn · Vệ tinh | **same** | **cấm** OSM.org |
| Locate | Vị trí của tôi | **same** | GSCAM-05 · hide khi slide |
| Sheet | search · list · Xem thêm | **same** | GSCAM-07 |
| Slide | live + detail RO | **same** | GSCAM-08 |
| Gate | guest → Đăng nhập | **same** | GSCAM-02 |

## controlHint — GSCAM-* (`packKind=map`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| navBack | (prev) | BackButton | 13/16 | TopBar leading | close slide → pop |
| title | Bản đồ camera | NavTitle | 17 | TopBar | fixed |
| guestMsg | Đăng nhập để xem… | EmptyState | 15 | gate | unauth |
| btnLogin | Đăng nhập | Button | 15 | gate | → `/dang-nhap` |
| mapHost | Bản đồ | Map | full | MapLibre clip | R1 live · R4 full fill |
| baseStd | Tiêu chuẩn | Chip | 13 | Chip | clip default |
| baseSat | Vệ tinh | Chip | 13 | Chip | clip sat · R5b |
| locateMe | Vị trí của tôi | Chip / FAB | 13 | Chip | me-dot · hide if selected |
| searchHint | Tìm camera, tuyến, lý trình | SearchField | 15 | sheet | debounce → `?search=` |
| countLabel | (N) camera | Text | 13 | sheet | totalCount |
| camRow | (tên · mã · tuyến·Km · online) | ListRow | 15 | sheet | select → flyTo + slide |
| btnMore | Xem thêm | Button | 15 | sheet | page append |
| pinCam | (camera) | MapPin | — | CAM icon | online/offline · click select |
| slideTitle | (tên) | Text | 17 | slide head | |
| btnClose | Đóng | TextButton | 13 | slide head | clear select |
| livePane | Live | VideoPlayer | — | slide | HLS · 16:9 contain |
| hitCode | Mã | Text | 15 | detail | code RO |
| hitRoute | Tuyến | Text | 15 | detail | roadRouteCode |
| hitKm | Km | Text | 15 | detail | kmMark |
| hitGps | GPS | Text | 13 | detail | lat,lng · hoặc Chưa có tọa độ |
| hitStatus | Trạng thái | Text | 15 | detail | Trực tuyến / Mất kết nối |
| emptySheet | Chưa có camera | EmptyState | 15 | sheet | map mở |
| toastErr | (lỗi mạng) | Toast | 13–16 | Toast | fail · map mở · Retry |

### Entry (parent — không control riêng)

| Field | VN | controlHint | Notes |
|-------|----|-------------|-------|
| gridCameraMap | Bản đồ camera | HomeTile | `trang-chu` → this |

## OMS map gate (R1–R11) — analy cite

| R | Apply giam-sat-ban-do-camera |
|---|------------------------------|
| R1 | Live map — **cấm** screenshot |
| R2 | MFE/native clip BFF — **cấm** OSM.org/Esri/Google |
| R3–R4e | titles · full fill · host→bar · **cấm** 3D placeholder |
| R5–R5b | zoom · sat clip native |
| R6–R7c | CAM pins · sheet/slide on click (**không** invent popup CRUD) |
| R8–R9 | N/A track OSRM — pin-only |
| R10–R11 | overlay z · Fit pins / VN clip empty |
| R-LEAVE | dirty N/A RO · **cấm** alert |

## UNCLEAR

**none** trên path GET `cameras` + `gis/tiles` live. Open Q = native HLS parity · coord-join geojson — PO/Design · **không** bịa path.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | `/giam-sat/ban-do-camera` mở = pin camera thật · basemap+locate · sheet search/list · live slide · dual chrome |
| Gaps | PEER/COORD/LIVE/EMPTY/PAGE · CTX-01 closed by Write CTX |
| OUT | invent path · CRUD · ERP · mfeStdUrl · WebView · wall · patrol overlay · hardcode primary pins |
| Next | PO `po/requirement.md` · **cấm** start Design/Dev trong task này |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T00:15:00.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-ban-do-camera-control-hint-20261119 |
| status | done |
| taskId | `task_f525b5d4` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
