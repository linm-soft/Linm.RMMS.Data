# Context — ban-do (mobile · Bản đồ · VN route `/ban-do`)

| Field | Value |
|-------|-------|
| feature | `ban-do` |
| title | [Mobile] Bản đồ tài sản |
| webPage | `GisMapPage` · MFE `Linm.Web.RMMS.Mobile` · route `/ban-do` |
| peer | `gis-map.md` (P1 native SSOT) · `web-rmms-gis.md` (web phone) · `gis.md` |
| BY-URL | `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` row `/ban-do` |
| packKind | **`map`** |
| changeScope | `new_page` (greenfield specs slug · **không** typed CRUD) |
| demo | **N/A** — live GisMapPage + peer `gis-map` · **cấm** demo HTML SSOT |
| domain | Gis · Asset (focus) — DOMAIN-MAP **Gis** |
| BE | `Linm.RMMS.WebService` · `GisMapController` `[Route("api/v1/gis")]` — **cấm ERP.*** |
| BFF | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` proxy |
| native | iOS `GisMapView` / Android gismap · **cùng** BFF `gis/*` |

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Màn **Bản đồ tài sản** theo route VN `/ban-do` = web `GisMapPage`: clip MVT · pin TS/SC · hành lang · legend · fit · focus từ detail |
| Persona | Tuần đường · Hạt QLĐB |
| Entry | Hub Tài sản · detail Ghim · incident CTA · shell route `/ban-do` |
| DoD P1 | Live GET `gis/geojson/*` · tiles/clusters · focus `asset/road-assets/{id}` · map mở khi empty/fail + toast · **cấm** invent `api/v1/ban-do` · **cấm** mfeStdUrl · **cấm** WebView |

## 2. Zones (ids)

| Id | Zone | Notes |
|----|------|-------|
| BD-00 | screen | full map · packKind map |
| BD-01 | top bar | Back → hub · title **Bản đồ tài sản** |
| BD-02 | trailing | iOS **Lớp** toast P1 · Android **Danh sách** → list |
| BD-03 | search | local / `?search=` trên geojson · **cấm invent** search API |
| BD-04 | map host | MapLibre clip / OSM clip BFF · **cấm** OSM.org/Esri/Google MFE |
| BD-05 | basemap | Tiêu chuẩn · Vệ tinh · Fit toàn tuyến |
| BD-06 | legend | Tất cả · Tài sản · Sự cố · (Hành lang dual GAP) |
| BD-07 | focus | `?focus=` / nav Id → GET by id Lat/Lng |
| BD-08 | popup | TS/SC properties · tap → detail peer |

**OUT:** draw CRUD · heatmap PCI · Cesium Twin · Kind F sidebar · typed form CRUD · ERP.*

## 3. API live (cite)

| Method | Path | Downstream |
|--------|------|------------|
| GET | `gis/geojson/{layer}` | `GisMapController.GetGeoJson` |
| GET | `gis/geojson/incidents` | SC overlay |
| GET | `gis/geojson/tuyen-duong` | corridor |
| GET | `gis/layers` | layer catalog |
| GET | `gis/basemap-config` | optional |
| GET | `gis/tiles/{layer}/{z}/{x}/{y}.pbf` | clip MVT |
| GET | `gis/clusters` | pin clusters |
| GET | `asset/road-assets/{id}` | focus |

URL-MAP cũng liệt `/incident/incidents` — **chỉ** list peer · **cấm** pin geometry (không Lat/Lng trên IncidentDto) · SC pin = `gis/geojson/incidents`.

## 4. Map gate (R1–R11 cite)

Live map · clip basemap · full fill · host→bar · Fit clip · line levels · popup-only click (MFE) · **cấm** invent engine — peer `/agent-dev-oms-map`.

## 5. Gaps

| ID | Default |
|----|---------|
| GAP-CTX-BAN-DO-01 | CTX tạo từ BY-URL + peer gis-map (file trước đó thiếu) |
| GAP-MOB-GIS-SEARCH-01 | search dual — local/toast P1 |
| GAP-MOB-GIS-LAYER-01 | Lớp vs Danh sách chrome |
| GAP-MOB-GIS-CORRIDOR-LEGEND-01 | Hành lang dual |
| GAP-MOB-GIS-SC-01 | SC = geojson/incidents only |
| GAP-MOB-GIS-FOCUS-01 | thiếu coords → fit all |

<!-- context: ban-do · data_analy task_b71109b8 · 2026-11-18 -->

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-18T17:16:04.712Z` |
