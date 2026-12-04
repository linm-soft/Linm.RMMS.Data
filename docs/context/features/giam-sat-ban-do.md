# Context — giam-sat-ban-do (mobile · Bản đồ giám sát · VN route `/giam-sat/ban-do`)

| Field | Value |
|-------|-------|
| feature | `giam-sat-ban-do` |
| title | [Mobile] Bản đồ giám sát tuần đường |
| webPage | `SuperviseMapPage` · MFE `Linm.Web.RMMS.Mobile` · route `/giam-sat/ban-do` |
| peer | `web-rmms-supervise.md` (list) · `supervise.md` · `ban-do-tuan.md` / `patrol-map.md` (**field ca map** — **không** gộp) |
| BY-URL | `specs/_web-mobile-to-native/BY-URL.md` · `URL-MAP.md` row `/giam-sat/ban-do` |
| packKind | **`map`** |
| changeScope | `new_page` (greenfield specs slug · **không** typed CRUD) |
| demo | **N/A** — live SuperviseMapPage · **cấm** demo HTML SSOT |
| domain | Patrol (+ Gis tiles) — DOMAIN-MAP **Patrol** |
| BE | `Linm.RMMS.WebService` · `PatrolCheckInsController` `[Route("api/v1/patrol/check-ins")]` · tiles `GisMapController` — **cấm ERP.*** |
| BFF | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` proxy |
| native | iOS/Android supervise map · **cùng** BFF `patrol/check-ins` + `gis/tiles` |

## 1. Tổng quan

| | |
|--|--|
| Mục tiêu | Màn **Bản đồ giám sát** theo route VN `/giam-sat/ban-do` = web `SuperviseMapPage`: mọi ca gần đây · group theo user · track OSRM · pin check-in · sheet list/detail · clip basemap · locate · **≠** field «Ca đang chạy» (`/ban-do-tuan`) |
| Persona | Hạt trưởng giám sát / quản lý ca |
| Entry | Segment Bản đồ từ `giam-sat` list · shell `/giam-sat/ban-do` · `?sessionId=` focus |
| DoD P1 | Live GET `patrol/check-ins` (pageSize 500) · clip tiles · locate me · map mở khi empty/fail + toast · sheet list/detail · **cấm** invent `api/v1/giam-sat-ban-do` · **cấm** mfeStdUrl · **cấm** WebView |

## 2. Zones (ids)

| Id | Zone | Notes |
|----|------|-------|
| GSBD-00 | screen | full map · packKind map · `sc-supervise-map` |
| GSBD-01 | top / shell | Title **Giám sát tuần đường** · Back → list |
| GSBD-02 | segment | **Danh sách điểm tuần** ↔ **Bản đồ** (this on) |
| GSBD-03 | map host | VnClipMap / MapLibre clip BFF · **cấm** OSM.org/Esri/Google MFE |
| GSBD-04 | basemap | Tiêu chuẩn · Vệ tinh |
| GSBD-05 | locate | MapLocateButton · me-dot · deny toast · **cấm** fake |
| GSBD-06 | overlay | polyline OSRM per ca · numbered stop pins · color by user |
| GSBD-07 | group sheet | tabs Danh sách / Chi tiết · collapse/expand |
| GSBD-08 | query | search · từ/đến ngày · Hôm nay · max 62 ngày |
| GSBD-09 | user/ca list | group user · ca row · select → fit/emphasize |
| GSBD-10 | pin detail | hit place · org · content · planned/actual · time · geo · photos |
| GSBD-11 | focus | `?sessionId=` · select matching ca |

**OUT:** typed CRUD · POST check-in · invent supervise path · ERP.* · WebView · gộp field `ban-do-tuan` · asset geojson · camera map sibling (`giam-sat-ban-do-camera`)

## 3. API live (cite)

| Method | Path | Downstream |
|--------|------|------------|
| GET | `patrol/check-ins` | `PatrolCheckInsController.Search` · query `search`/`from`/`to`/`day`/`page`/`pageSize` |
| GET | `gis/tiles/{layer}/{z}/{x}/{y}.pbf` | clip basemap |
| — | local | basemap chip · locate · sheet chrome · OSRM client routeAlongRoads |

URL-MAP: `GET /patrol/check-ins`. Client groups items → session tracks (`loadSuperviseSessions`). **Cấm** invent map resource.

## 4. Map gate (R1–R11 cite)

Live map · clip basemap · full fill · host→bar · Fit bounds pins / VN clip empty · stop pins · popup/sheet-only hit · **cấm** invent engine — peer `/agent-dev-oms-map`.

## 5. Gaps

| ID | Default |
|----|---------|
| GAP-CTX-GSBD-01 | CTX tạo từ BY-URL + SuperviseMapPage (file trước đó thiếu) |
| GAP-MOB-GSBD-PEER-01 | ≠ `ban-do-tuan` field ca — reuse clip/tiles only · **không** fork field UX |
| GAP-MOB-GSBD-OSRM-01 | MFE `routeAlongRoads` — native parity / toast degrade |
| GAP-MOB-GSBD-RANGE-01 | max 62 ngày · client settle |
| GAP-MOB-GSBD-EMPTY-01 | empty overlay + float hint · map mở |
| GAP-MOB-GSBD-PHOTO-01 | photo gallery from check-in ids · media BFF reuse |

<!-- context: giam-sat-ban-do · data_analy task_6fbe9f21 · 2026-11-18 -->

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | — | — | — |
| mobile | `dev` | `pending` | `2026-11-18T22:19:31.996Z` |
