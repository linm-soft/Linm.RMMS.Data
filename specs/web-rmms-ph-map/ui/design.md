# Design — web-rmms-ph-map

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-map` |
| title | Bản đồ số & tra cứu thông tin |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_cf9da984`) |
| changeScope | `edit_page` |
| packKind | **`map`** |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **Map(+tra cứu RO)** Full phone ≤430 · **không** ERP Modal/Slideout Kind B · **không** master form write · **không** draw/CRUD P1 |
| DES-GRID / LinErpListFilterBar | **N/A** — phone Map · **cấm** clone filter bar |
| Report AC / DES-RPT | **N/A** |
| Grid AC | **false** (PO) |
| Leave | **true** — dirty search/panel → **LeaveConfirmModal** · **cấm** native `alert`/`confirm` (**GAP-DES-LEAVE-01**) |
| shared_grid_example | **N/A** (phone Map) |
| real_view_parity | **v1** |
| peerStdUrl | `http://localhost:9301/web-rmms-gis` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-map` |
| mfeStdRoute | `/web-rmms-ph-map` |
| productRoute | `/cuc/ban-do-so` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · Gis · Mobile.Bff `:5202` · **cấm ERP.*** |
| controlHint | `specs/_data-analy/features/web-rmms-ph-map-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-map-real-data.md` · §A+§B PASS |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e` |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev-oms-map` |
| updatedAt | `2026-11-14T00:05:00.000Z` |
| taskId | `task_cf9da984` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| versionGate | `ok` |
| contentHash | `sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e` |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · Web BFF client · invent PhMap* · Kind B DES-GRID · `LinErpListFilterBar` · draw/CRUD P1 · route cũ `/ban-do` · `/hoat-dong` invent row · nút placeholder anh em · fake GPS · hardcode VN ngoài LOOKUP · native alert/confirm · re-scan demo · yarn build/e2e/start:std ở role này · Leaflet-as-app / OSM.org world.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-map.md` | hub map → `/cuc/ban-do-so` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only |
| DEM | — | **N/A** · hash skip |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-map-{control-hint,real-data}.md` | inventory + §B |
| PO | `po/requirement.md` · `handoff/po-compact.md` | Map AC · Leave true |
| Peer | `web-rmms-gis` design + prototype | same Gis Live · **không** gộp draw |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |

## 1. Pattern & ownership

| | |
|--|--|
| Frame | Phone **430px** · primary `#0C84C0` · label **13** · field **≥16** |
| Map owns | **PH-00…06** · **PH-HUB** · **PH-AUTH** · **PH-PUBLIC** · **PH-STD** · Live tiles+overlays · search · legend/basemap · pin RO |
| Peer owns | `web-rmms-gis` draw/CRUD · Asset list/detail deep · shell TabBar |
| Hub edit | **1 nút** InfoHub `/cuc/thong-tin` row `map` · giữ `map`+`mapSub` · **bỏ** `wait` · Nav → `/cuc/ban-do-so` · **cấm** `/ban-do` |
| Out | `/hoat-dong` PH-map row · invent PhMap* · POST/PUT/DELETE · draw · ERP filter |

## 2. Screens / zones

| Zone | Route | Surface | Wire |
|------|-------|---------|------|
| **PH-00** | phone | Frame | max-width 430 · center desktop review |
| **PH-HUB** | `/cuc/thong-tin` | Hub row | Button/Nav `map`/`mapSub` → `/cuc/ban-do-so` · bỏ `wait` |
| **PH-01** | `/cuc/ban-do-so` top | Header | back → `/cuc/thong-tin` · title = LOOKUP `map` |
| **PH-02** | search | Text/Search | query `search` trên Live geojson / local |
| **PH-03** | map host | Map | MVT `gis/tiles/…` + overlays · full-bleed trong phone |
| **PH-04** | basemap / legend | Chips | Tiêu chuẩn/Vệ tinh local · isolate lớp · Fit local |
| **PH-05** | empty/error | Toast | reload GET · **cấm** alert · map vẫn mở |
| **PH-06** | pin / popup | Popup RO | Feature props · tra cứu · **cấm** write |
| **PH-AUTH** | login gate | Navigate | `/dang-nhap?next=/cuc/ban-do-so` |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | — | **giữ mở** · không đổi gate |
| **PH-STD** | `/web-rmms-ph-map` | alias | std review → product `/cuc/ban-do-so` |
| **Leave** | overlay | LeaveConfirmModal | dirty search → back · Stay/Leave |

### IA

```
(guest map deep-link) → PH-AUTH next=/cuc/ban-do-so
(staff) → PH-HUB (1 nút map) → PH-01/02/03/04 (+ PH-05 toast | PH-06 popup)
PH-PUBLIC `/cuc` + hotline giữ mở
PH-STD alias → product
Leave dirty: LeaveConfirmModal (cấm native)
Out: /hoat-dong no-op · /ban-do cấm
```

## 3. Field inventory (Control = controlHint)

| uiField | screen | controlHint | Required | Bind / notes |
|---------|--------|-------------|----------|--------------|
| phoneFrame | PH-00 | Layout | * | max-width 430 |
| hubMap | PH-HUB | Button/Nav | * | LOOKUP `map`/`mapSub` · → `/cuc/ban-do-so` · **cấm** `wait` · **cấm** `/ban-do` |
| navBack | PH-01 | Button/Nav | * | → `/cuc/thong-tin` · dirty → LeaveConfirmModal |
| pageTitle | PH-01 | Text RO | * | copy `map` |
| search | PH-02 | Text/Search | * | `gis/geojson/*?search=` / local |
| mapHost | PH-03 | Map | * | tiles + overlays Live |
| basemap | PH-04 | Chip | * | local · opt `gis/basemap-config` |
| legend | PH-04 | Chip | * | isolate client |
| emptyError | PH-05 | Toast | * | retry · **cấm** alert |
| pinPopup | PH-06 | Popup RO | * | props · no write |
| auth.gate | PH-AUTH | Navigate | * | `next=/cuc/ban-do-so` |
| public.keep | PH-PUBLIC | — | * | không đổi |
| leaveModal | Leave | LeaveConfirmModal | * | dirty only |

**Labels:** `useFormOptions('web-rmms-cuc-public')` / LOOKUP_STATIC — prototype hiện nhãn VN để review; Dev wire key.  
**GPS:** optional me-dot peer gis · deny → không vẽ · **cấm** fake · **cấm** POST.  
**REMOVED on hub row:** `wait` · path `/ban-do`.

## 4. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-06 · PH-AUTH · PH-PUBLIC · PH-STD · Leave |
| Form | **none** master · Map chrome + LeaveConfirmModal |
| Grid/filter desktop | **N/A** |
| SSOT | `design-prototype-review` · `design-real-view-parity` · control-hint · `/agent-dev-oms-map` R1–R11 |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-map/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-gis` |
| **real_view_parity** | `v1` |

### Wire

```
PH-00: phoneFrame 430
PH-HUB: [map / mapSub] → /cuc/ban-do-so · no wait · no /ban-do
PH-01: [‹ back] title = map · dirty → LeaveConfirmModal
PH-02: search → geojson ?search= / local
PH-03: map host (MVT cite + overlays) · static proto (cấm OSM-as-app)
PH-04: [Tiêu chuẩn] [Vệ tinh] [Fit] · legend isolate
PH-05: toast empty/error · map mở · cấm alert
PH-06: popup props RO · no write
PH-AUTH: board Guest → /dang-nhap?next=/cuc/ban-do-so
PH-PUBLIC: board note /cuc + hotline keep
PH-STD: alias /web-rmms-ph-map → product
Board: Hub | Staff map | Guest auth | Empty | Error | Dirty leave
```

## 5. API map (cite real-data §B)

| Action | API |
|--------|-----|
| Overlay all | `GET mobile-bff/api/v1/gis/geojson/all` |
| Overlay route | `GET mobile-bff/api/v1/gis/geojson/tuyen-duong` |
| Overlay SC opt | `GET mobile-bff/api/v1/gis/geojson/incidents` |
| Tiles | `GET mobile-bff/api/v1/gis/tiles/{layer}/{z}/{x}/{y}.pbf` |
| Layers | `GET mobile-bff/api/v1/gis/layers` |
| Basemap cfg | `GET mobile-bff/api/v1/gis/basemap-config` (opt) |
| Focus opt | `GET mobile-bff/api/v1/asset/road-assets/{id}` |
| Search | query on geojson · **cấm invent** search endpoint |
| Fit / basemap chips | local · no API |
| Auth | session · `/dang-nhap?next=/cuc/ban-do-so` |
| Hub path | `paths.map` → `/cuc/ban-do-so` · **cấm** `/ban-do` |

**BFF:** Mobile.Bff `:5202` · `mobile-bff/api/v1` · **cấm** Web BFF base client · **cấm ERP.*** · **cấm** invent PhMap*.  
Empty/error → toast · **cấm** `window.alert` · map vẫn mở.

## 6. DES checklist

| ID | Result |
|----|--------|
| DES-A zones PH-* | **PASS** |
| DES-B control = controlHint | **PASS** |
| DES-C prototype + reviewUrl | **PASS** |
| DES-D Leave dirty | **PASS** LeaveConfirmModal |
| DES-GRID / DES-RPT | **N/A** phone Map |
| real_view_parity | **v1** |
| 1 nút hub · no `/ban-do` · no `/hoat-dong` invent | **PASS** |
| OMS map R1–R11 cite | **PASS** (Design surface · Dev `/agent-dev-oms-map`) |

## 7. UNCLEAR (carry)

| id | Action |
|----|--------|
| GAP-PH-DOMAIN-MAP | SA thêm DOMAIN-MAP row `web-rmms-ph-map` → Gis · cite peer `web-rmms-gis` |
| GAP-PH-ROUTE-ALIAS | Dev: alias `/web-rmms-ph-map` → `/cuc/ban-do-so` · đổi `paths.map` khỏi `/ban-do` |
| NOTE-HOAT-DONG | `/hoat-dong` no-op · **cấm** thêm nút |
| NOTE-PEER | Peer gis reuse bind · **không** gộp draw/CRUD · scope hub→map only |
| NOTE-PH-MAP-24 | 24/11/2026 chat: phone search `geojson/all?search=` (gov) · click tuyến/tài sản → `route-design` + bình đồ đoạn + nút Xem Google Maps · cấm dán PDF |
| NOTE-PH-MAP-24B | 24/11/2026 chat, theo ảnh `ref-repo/khu-2-app/img`: tab Bản đồ số / Cao tốc · ô tìm nổi trên bản đồ + danh sách kết quả · chip Lớp, Dữ liệu, Cầu yếu (`geojson/cau?status=can_bao_tri`), Sự cố · thẻ chi tiết dạng nhãn–giá trị + link Google Maps · Cao tốc = `tuyen-duong?route=CT` + Danh mục tuyến. Không làm: My Maps, Địa bàn, Thêm cầu, Báo sự cố, Sửa (chưa có API hoặc phone cấm ghi) |
| NOTE-PH-MAP-24C | 24/11/2026 chat `/data-gov-integration`: ô tìm nhận tên loại theo catalog gov (không cần dấu) + mã tuyến + lý trình Km, vd. «biển báo QL.1 Km467» · BE lọc, UI không lọc lại · không seed |
| NOTE-PH-MAP-25 | 24/11/2026 bản đồ đoạn tuyến — design `design/2026-11-24-ban-do-doan-tuyen-design.md` · plan `plan/2026-11-24-ban-do-doan-tuyen-plan.md`. **Đoạn tuyến theo màu** (`gis/route-segments`, cắt trên tim tuyến đã bake theo cọc Km): QL1 cam · CT đỏ sẫm · HCM xanh dương · tuyến khác theo bảng màu `routeColorSsot.ts`; nét đứt mờ khi `coordSource` = km-chain/endpoints hoặc `sectionAmbiguous`; bỏ dải xanh lá #3CB448 cũ. **Thẻ đoạn** (`route-segments/{code}`): tên đoạn, Km đầu–cuối, làn, bề rộng mặt, số tài sản theo loại (loại không có Km → «—»), sự cố theo trạng thái/mức độ; chạm chỗ nhiều đoạn chồng nhau → danh sách chọn (`route-segments/at`). **Bình đồ** (`route-segments/{code}/straight-plan?km=`): tờ 1 Km, ký hiệu biển báo/tài sản thật + cọc Km + ⚠ sự cố, nút tờ trước/sau. **Gợi ý tìm** (`gis/search-suggest`): nhóm Lý trình / Đoạn tuyến / Tài sản / Sự cố, danh sách dính ngay dưới ô tìm, đè lên chip; «quốc lộ 1» chỉ khớp đúng QL1. **Gap dữ liệu:** BRIDGE/TUNNEL = 0 trên local (dòng Cầu/Hầm trong thẻ hiện «chưa có dữ liệu», không hiện 0 giả); không có số liệu bên trái/phải tuyến; chưa có màu theo văn phòng (VP); vài đoạn tránh/ nhánh thiếu cọc Km nên vẽ sai đoạn hoặc nét đứt. Không seed. |

## 8. Handoff

| Role | Need |
|------|------|
| SA | DOMAIN-MAP row Gis · Mobile.Bff gis/* · **cấm** invent PhMap* |
| TL | Tasks: hub path wire · map page · auth next · LeaveConfirm |
| Dev | `/agent-dev-oms-map` · Live GET · `paths.map` · no `/ban-do` · no Web BFF |
| QA | Hub 1 nút · Live map · auth next · Leave dirty · phone 430 · e2e queued |

## Bình đồ duỗi thẳng — viewer A (2026-11-25)

Viewer phone theo `/ux-design` phương án **A** (nút nổi + / − / Vừa màn / Xoay 90°, kéo · pinch · lăn chuột, thanh «Đang xem Km…»). Đoạn Km lặp: tài sản khớp theo nhãn đoạn (`matchedSegmentLabel`), sự cố ẩn tới khi có OSRM index. Thiết kế: `docs/plan/web-rmms-ph-map/ux-design-straight-plan.md` · prototype https://claude.ai/artifact/6YtbgFvvnJpmHZXNuhAYJ9.

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e` · `rulesVersion=2026.09.25.2` · `updatedAt=2026-11-14T00:05:00.000Z` · `design_confirm=approve` · `taskId=task_cf9da984`
