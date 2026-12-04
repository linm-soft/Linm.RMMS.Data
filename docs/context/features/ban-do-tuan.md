# Context — ban-do-tuan (mobile · Bản đồ tuần · VN route `/ban-do-tuan`)

| Field | Value |
|-------|-------|
| feature | `ban-do-tuan` |
| title | [Mobile] Bản đồ tuần |
| webPage | `PatrolMapPage` · MFE `Linm.Web.RMMS.Mobile` · route `/ban-do-tuan` |
| peer | `patrol-map.md` (native SSOT) · `web-rmms-patrol-map.md` (web phone) · `gis-patrol-map.md` (desktop GIS) |
| BY-URL | `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` row `/ban-do-tuan` |
| packKind | **`map`** |
| changeScope | `new_page` (greenfield specs slug · **không** typed CRUD) |
| demo | **N/A** — live PatrolMapPage + peer `patrol-map` · **cấm** demo HTML SSOT |
| domain | Patrol · Gis (tiles · chainage) — DOMAIN-MAP **Patrol** + **Gis** |
| BE | `Linm.RMMS.WebService` · `PatrolSessionsController` `[Route("api/v1/patrol/sessions")]` · `GisMapController` tiles/chainage — **cấm ERP.*** |
| BFF | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` proxy |
| native | iOS/Android `PatrolMapView` · **cùng** BFF `patrol/*` + `gis/tiles` |

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Màn **Bản đồ tuần** theo route VN `/ban-do-tuan` = web `PatrolMapPage`: ca đang chạy · clip basemap · track/plan-points · check-in pins · locate · next-card · **cấm** lớp tài sản |
| Persona | Tuần đường · Hạt QLĐB |
| Entry | Hub `tuan-duong` / `patrol-home` · shell `/ban-do-tuan` · supervise segment Bản đồ |
| DoD P1 | Live GET `patrol/sessions` + `/{id}/check-ins` + `/{id}/plan-points` · clip tiles · locate me · map mở khi empty/fail + toast · **cấm** invent `api/v1/ban-do-tuan` · **cấm** mfeStdUrl · **cấm** WebView |

## 2. Zones (ids)

| Id | Zone | Notes |
|----|------|-------|
| BDT-00 | screen | full map · packKind map |
| BDT-01 | top bar | Back → hub · title **Ca đang chạy** · trailing **Ghi điểm tuần** |
| BDT-02 | map host | MapLibre clip / OSM clip BFF · **cấm** OSM.org/Esri/Google MFE · **cấm** MapKit world |
| BDT-03 | basemap | Tiêu chuẩn · Vệ tinh · **Vị trí của tôi** · **cấm** Fit / Toàn tuyến chip |
| BDT-04 | legend | Tất cả · Hành trình · Đã ghi điểm tuần · Điểm kế tiếp |
| BDT-05 | next card | Điểm tiếp theo · bind plan-points / session Route |
| BDT-06 | me-dot | GPS live · deny → toast · **cấm** fake lat/lng |
| BDT-07 | locate popup | Tên: Vị trí của bạn · GPS: · cite `/map-inspect-popup` |
| BDT-08 | pinHere | Ghim vị trí hiện tại · opt `GET gis/chainage` · sibling sheet owns POST |

**OUT:** draw CRUD · asset TS overlay · heatmap · typed form CRUD · ERP.* · invent ban-do-tuan API · WebView

## 3. API live (cite URL-MAP)

| Method | Path | Downstream |
|--------|------|------------|
| GET | `patrol/sessions` | active ca · filter «Đang tuần» client |
| GET | `patrol/sessions/{id}/check-ins` | GPS điểm đã ghi |
| GET | `patrol/sessions/{id}/plan-points` | điểm kế / plan overlay |
| GET | `gis/tiles/{layer}/{z}/{x}/{y}.pbf` | clip basemap |
| GET | `gis/chainage?lat&lng&route` | optional Ghim → lý trình (peer sheet POST) |

**Cấm invent** `api/v1/ban-do-tuan` · `api/v1/patrol-map`. POST check-in = sibling sheet · **không** owner CRUD trên slug map.

## 4. Map gate (R1–R11 cite)

Live map · clip basemap · full fill · host→bar · line levels · popup-only click · locate · **cấm** invent engine — peer `/agent-dev-oms-map`. **Cấm** Fit chip (parity `/gis/live` · patrol-map chrome).

## 5. Gaps

| ID | Default |
|----|---------|
| GAP-CTX-BAN-DO-TUAN-01 | CTX tạo từ BY-URL + peer patrol-map / web-rmms-patrol-map (file trước đó thiếu) |
| GAP-MOB-BDT-PEER-01 | reuse native `patrol-map` APIs/chrome · **không** fork DTO |
| GAP-MOB-BDT-CHECKIN-01 | trailing Ghi điểm tuần → toast / sibling sheet · **cấm** embed form CRUD |
| GAP-MOB-BDT-CHAINAGE-01 | chainage on Ghim · POST body trên sibling |
| GAP-MOB-BDT-EMPTY-01 | no active session → empty overlay + toast · map mở |

<!-- context: ban-do-tuan · data_analy task_1dd64697 · 2026-11-18 -->

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `done` | `done` | `2026-11-18T20:11:05.630Z` |
