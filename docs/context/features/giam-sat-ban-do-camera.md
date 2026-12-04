# Context — giam-sat-ban-do-camera (mobile · Bản đồ camera · VN route `/giam-sat/ban-do-camera`)

| Field | Value |
|-------|-------|
| feature | `giam-sat-ban-do-camera` |
| title | [Mobile] Bản đồ camera |
| webPage | `SuperviseCameraMapPage` · MFE `Linm.Web.RMMS.Mobile` · route `/giam-sat/ban-do-camera` |
| peer | `gis-camera-map.md` (desktop Kind F wall+map `/gis/camera` — **không** gộp wall) · `camera-connect.md` (CRUD) · sibling map `giam-sat-ban-do` (patrol) |
| BY-URL | `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` row `/giam-sat/ban-do-camera` |
| packKind | **`map`** |
| changeScope | `new_page` (greenfield specs slug · **không** typed CRUD) |
| demo | **N/A** — live SuperviseCameraMapPage · **cấm** demo HTML SSOT |
| domain | Camera (+ Gis tiles / geojson cameras) — DOMAIN-MAP **Camera** · **Gis** |
| BE | `Linm.RMMS.WebService` · `CamerasController` `[Route("api/v1/cameras")]` · tiles `GisMapController` — **cấm ERP.*** |
| BFF | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` proxy |
| native | iOS/Android supervise camera map · **cùng** BFF `cameras` + `gis/tiles` (+ optional `gis/geojson/cameras` coord join) |

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Màn **Bản đồ camera** theo route VN `/giam-sat/ban-do-camera` = web `SuperviseCameraMapPage`: pin camera GPS · sheet list + search · basemap clip · locate · slide live HLS khi chọn · **≠** desktop wall `/gis/camera` · **≠** patrol map `/giam-sat/ban-do` |
| Persona | Hạt trưởng / vận hành giám sát camera |
| Entry | Home tile `gridCameraMap` · shell `/giam-sat/ban-do-camera` |
| DoD P1 | Live GET `cameras` (pageSize 200 · search/page) · clip tiles · pin online/offline · sheet + live pane · map mở khi empty/fail + toast · **cấm** invent `api/v1/giam-sat-ban-do-camera` · **cấm** mfeStdUrl · **cấm** WebView |

## 2. Zones (ids)

| Id | Zone | Notes |
|----|------|-------|
| GSCAM-00 | screen | full map · packKind map · `sc-supervise-camera-map` |
| GSCAM-01 | top / shell | Title **Bản đồ camera** · Back → previous (close slide nếu selected) |
| GSCAM-02 | auth gate | guest → Đăng nhập `/dang-nhap` |
| GSCAM-03 | map host | VnClipMap / MapLibre clip BFF · **cấm** OSM.org/Esri/Google MFE |
| GSCAM-04 | basemap | Tiêu chuẩn · Vệ tinh |
| GSCAM-05 | locate | MapLocateButton · me-dot · hide khi slide mở · **cấm** fake |
| GSCAM-06 | overlay | CAM pins · online=ok / offline=broken · click → select |
| GSCAM-07 | sheet | search · count · list rows · Xem thêm (page) · empty/error |
| GSCAM-08 | slide | live HLS pane + detail RO (mã · tuyến · Km · GPS · status) · Đóng |
| GSCAM-09 | fit | fitBounds pins khi chưa select · flyTo pin khi select |

**OUT:** typed CRUD camera · invent path · ERP.* · WebView · gộp wall pool/KPI desktop · gộp patrol check-ins · ship hardcode `KNOWN_BY_CODE` làm primary pin

## 3. API live (cite)

| Method | Path | Downstream |
|--------|------|------------|
| GET | `cameras` | `CamerasController` · query `search`/`page`/`pageSize` |
| POST | `cameras/{id}/live/start` | HLS `mode=hls` `profile=sub` · select slide |
| POST | `cameras/{id}/live/heartbeat` | lease |
| POST | `cameras/{id}/live/stop` | unmount/close |
| GET | `gis/tiles/{layer}/{z}/{x}/{y}.pbf` | clip basemap |
| GET | `gis/geojson/cameras` | optional coord join by code (MFE `cameraCoords`) |
| — | local | basemap chip · locate · sheet chrome · fit/fly |

URL-MAP: `GET /cameras`. **Cấm** invent map resource · **cấm** primary load events/totals trên slug mobile P1 (desktop peer).

## 4. Map gate (R1–R11 cite)

Live map · clip basemap · full fill · host→bar · Fit pins / VN clip empty · CAM pins · sheet/slide-only hit · **cấm** invent engine — peer `/agent-dev-oms-map`.

## 5. Gaps

| ID | Default |
|----|---------|
| GAP-CTX-GSCAM-01 | CTX tạo từ BY-URL + SuperviseCameraMapPage (file trước đó thiếu) |
| GAP-MOB-GSCAM-PEER-01 | ≠ `gis-camera-map` wall/KPI · ≠ `giam-sat-ban-do` patrol — reuse clip/tiles only |
| GAP-MOB-GSCAM-COORD-01 | pin = device Lat/Lng → geojson cameras · **cấm** ship MFE `KNOWN_BY_CODE` primary |
| GAP-MOB-GSCAM-LIVE-01 | native HLS player parity · jpeg fallback = fail toast (MFE) |
| GAP-MOB-GSCAM-EMPTY-01 | empty sheet + map mở · noGps rows vẫn list |
| GAP-MOB-GSCAM-PAGE-01 | pageSize 200 · Xem thêm append |

<!-- context: giam-sat-ban-do-camera · data_analy task_f525b5d4 · 2026-11-19 -->

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-19T00:44:34.758Z` |
