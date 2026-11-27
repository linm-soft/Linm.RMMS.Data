# PO — requirement — web-rmms-ph-map

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-map` |
| title | Bản đồ số & tra cứu thông tin |
| packKind | `map` (**confirm**) |
| changeScope | `edit_page` |
| formPattern | Mobile Map(+tra cứu RO) · Full page trong phone · **không** ERP Modal/Slideout Kind B · **không** master write · **không** draw CRUD P1 |
| lane | `web` |
| status | `confirmed` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| contentHash | `sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e` |
| writtenAt | `2026-11-13T22:15:00.000Z` |
| taskId | `task_e87d3a80` |
| demo | **N/A** (master-style no-demo · tờ JPG = visual ref only · hash skip analy) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-map` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-map` |
| productRoute | `/cuc/ban-do-so` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff `:5202` · `mobile-bff/api/v1` · domain **Gis** (+ Asset focus cite) · **cấm ERP.*** |
| prior | data_analy `confirmed` · compact `handoff/data_analy-compact.md` |
| DES-GRID / LinErpListFilterBar / Report AC | **N/A** — phone map · không Kind B · không report |
| Grid AC flag | `false` |
| Report AC flag | `false` |
| Leave flag | `true` (RO map · dirty panel/sheet → LeaveConfirmModal · **cấm** native alert) |
| devSlash | `/agent-dev-oms-map` |
| peerStdUrl | `http://localhost:9301/web-rmms-gis` (cùng Map Live / Gis bind) |
| phoneFrame | `max-width: 430px` |

> Nguồn: queue `task_e87d3a80` + CTX + analy hash skip (`contentHash` khớp) — **cấm** re-scan demo (**GAP-PO-DEMO-RESCAN-01**).  
> Nhãn UI: `useFormOptions('web-rmms-cuc-public')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** Web BFF client · **cấm** invent PhMap*.

## 1. Goal

Người dùng CUC (public hub) từ `/cuc/thong-tin` bấm **1 nút** hàng `map` (giữ copy `map`/`mapSub`, **bỏ** `wait`) → mở **Bản đồ số** Live Gis tại product `/cuc/ban-do-so` (alias std `/web-rmms-ph-map`): tiles MVT + overlays geojson, search RO, basemap/legend local, pin popup RO. Không ghi DB / không draw P1. Public `/cuc` + `/cuc/duong-day-nong` **giữ mở**. Chưa auth → `/dang-nhap?next=/cuc/ban-do-so`.

## 2. Delta — Current vs New (`edit_page`)

| Area | Current | New (P1) |
|------|---------|----------|
| Hub `/cuc/thong-tin` row `map` | placeholder / path cũ `paths.map` → `/ban-do` · có thể còn `wait` | Nav → `/cuc/ban-do-so` · giữ `map`+`mapSub` · **bỏ** `wait` · **cấm** `/ban-do` |
| Map surface | thiếu / stub | Live Gis: tiles + geojson/all · tuyen-duong · layers · popup RO |
| Auth | hub `infoLogin` | map gate: chưa token → replace login `next=/cuc/ban-do-so` |
| `/hoat-dong` | không có PH-map | **no-op** · **cấm** thêm nút |
| Scope packet | queue ghi `new_page`+Asset | **bác** · Delta+CTX = `edit_page` Mobile (NOTE-SCOPE) |

## 3. Screens / zones (REQUIRED)

| Id | Zone | Pattern | FormMode | Actions / AC | devSlash |
|----|------|---------|----------|--------------|----------|
| PH-00 | phone frame | Full (phone) | RO | ≤430px · center desktop review | `/agent-dev-oms-map` |
| PH-HUB | hub row `map` | Full | RO | Button/Nav LOOKUP `map`/`mapSub` → `/cuc/ban-do-so` · bỏ `wait` · cấm `/ban-do` | `/agent-dev` (hub path) |
| PH-01 | top bar | Full | RO | Back → `/cuc/thong-tin` · title = copy `map` | `/agent-dev-oms-map` |
| PH-02 | search | Full overlay | RO | Text/Search · `search` trên Live geojson / local filter · **cấm** LinErpListFilterBar | `/agent-dev-oms-map` |
| PH-03 | map host | Full bleed | RO | MVT tiles + overlays Live · R1 live · R4/R4b full height · R11 fitVnClipMap | `/agent-dev-oms-map` |
| PH-04 | basemap / legend | Full chrome | RO | chips local · isolate lớp client · optional `GET gis/basemap-config` · host→bar (R4c MFE) | `/agent-dev-oms-map` |
| PH-05 | empty/error | Toast | RO | reload GET · map vẫn mở · **cấm** `alert`/`confirm` | `/agent-dev-oms-map` |
| PH-06 | pin / popup | Popup | RO | Feature props tra cứu · **cấm** write / draw | `/agent-dev-oms-map` |
| PH-AUTH | login gate | Navigate | — | chưa session → `/dang-nhap?next=/cuc/ban-do-so` | `/agent-dev` |
| PH-PUBLIC | `/cuc` · hotline | — | — | **giữ mở** · không đổi gate | — |
| PH-STD | alias std | Full | RO | `/web-rmms-ph-map` → product `/cuc/ban-do-so` | `/agent-dev-oms-map` |

**Out surfaces:** `/hoat-dong` PH-map row · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · invent PhMap* · POST/PUT/DELETE · draw CRUD · ERP filter · native.

## 4. Inventory (controlHint) — copy analy

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hubMap | PH-HUB | Button/Nav | LOOKUP `map`/`mapSub` · → `/cuc/ban-do-so` · **cấm** `wait` · **cấm** `/ban-do` |
| navBack | PH-01 | Button/Nav | → `/cuc/thong-tin` |
| pageTitle | PH-01 | Text RO | copy `map` |
| search | PH-02 | Text/Search | query `search` trên Live geojson |
| mapHost | PH-03 | Map | `GET gis/tiles/…` + overlays |
| basemap | PH-04 | Chip | local switch · optional `gis/basemap-config` |
| legend | PH-04 | Chip | isolate layers client |
| emptyError | PH-05 | Toast | reload GET · **cấm** alert |
| pinPopup | PH-06 | Popup RO | Feature props · no write |
| auth.gate | PH-AUTH | Navigate | replace login `next=` |
| public.keep | PH-PUBLIC | — | không đổi gate |

**controlHint cite:** `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-map-control-hint.md`  
**real-data cite:** `D:/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/features/web-rmms-ph-map-real-data.md` (§A+§B PASS · §D map Live · §E chrome PASS)

## 5. Context / Demo / DI inventory

| ID | Path | Loại | Bắt buộc |
|----|------|------|----------|
| CTX-01 | `D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-ph-map.md` | feature | P0 |
| CTX-02 | `docs/context/features/web-rmms-layout.md` | parent hub | cite |
| CTX-03 | `docs/context/features/web-rmms-gis.md` | peer Gis | cite |
| DEM | **N/A** | no demo HTML | hash skip · tờ `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` visual only |
| DI | N/A P1 | — | Live BFF |

## 6. Acceptance criteria

### Map AC (packKind=`map` · Grid/Report AC = N/A)

| ID | Criterion |
|----|-----------|
| AC-MAP-01 | Phone ≤430 · std URL `http://localhost:9301/web-rmms-ph-map` · product `/cuc/ban-do-so` |
| AC-MAP-02 | Hub 1 nút: giữ `map`/`mapSub` · bỏ `wait` · Nav → `/cuc/ban-do-so` · **cấm** `/ban-do` |
| AC-MAP-03 | Live tiles Mobile.Bff `GET …/gis/tiles/{layer}/{z}/{x}/{y}.pbf` + overlays `geojson/all` · `geojson/tuyen-duong` · `GET gis/layers` |
| AC-MAP-04 | Optional peer: `geojson/incidents` · `basemap-config` · focus `asset/road-assets/{id}` |
| AC-MAP-05 | Search filters geojson (`search` / local) · **cấm** invent search endpoint · **cấm** LinErpListFilterBar |
| AC-MAP-06 | Basemap + legend isolate client · chrome host→bar (R4c) · **cấm** OSM.org world / Leaflet-as-app (R1/R2 MFE clip) |
| AC-MAP-07 | Load fit = clip VN fill (R11 MFE) · map click = popup only (R7c) · **cấm** map-click Fit |
| AC-MAP-08 | Pin popup RO props · **cấm** write/draw P1 |
| AC-MAP-09 | Empty/error → toast retry · map vẫn mở · **cấm** `window.alert`/`confirm` |
| AC-MAP-10 | Auth: chưa token → `/dang-nhap?next=/cuc/ban-do-so` · public `/cuc`+hotline giữ mở |
| AC-MAP-11 | GPS me-dot optional peer · deny → không vẽ me · **cấm** fake · **cấm** POST track |
| AC-MAP-12 | Client base **chỉ** Mobile.Bff `:5202` · **cấm** Web BFF · **cấm** ERP.* · **cấm** invent PhMap* |
| AC-MAP-13 | `/hoat-dong` **không** thêm PH-map · **cấm** nút placeholder anh em |

### § Leave / alert (REQUIRED)

| Case | Rule |
|------|------|
| Dirty search/layer sheet (nếu Design thêm state) | → **`LeaveConfirmModal`** (`/implement-show-leave-confirm`) trước back/nav |
| Pure RO map · không dirty | Back thẳng `/cuc/thong-tin` · không dialog |
| Error / empty / deny GPS | **`useAlert` / toast / Modal`** · **cấm** native `alert`/`confirm` (**GAP-PO-LEAVE-01**) |

### Labels / copy

| Rule |
|------|
| Nhãn qua `useFormOptions('web-rmms-cuc-public')` / LOOKUP_STATIC keys `map` · `mapSub` · `search` · `wait`(remove) |
| **Cấm** hardcode chuỗi VN mới trên form/chrome |

### BFF / BE HARD

| Rule |
|------|
| Prefix `mobile-bff/api/v1` · host `http://localhost:5202` |
| DOMAIN-MAP **Gis** · peer cite `web-rmms-gis` · SA thêm row slug `web-rmms-ph-map` (**GAP-PH-DOMAIN-MAP**) |
| **Cấm ERP.*** · **cấm** invent controller · **cấm** mock SSOT khi BFF GET đã có |

## 7. Tab index

| Surface | tabs |
|---------|------|
| PH-map (1 surface map) | `tabs: none` |

## 8. Out of scope (P1)

- Draw CRUD · heatmap · Cesium Twin · invent PhMap domain  
- ERP Kind B grid / LinErpListFilterBar / Report toolbar  
- Web BFF tile client · OSM.org/Esri world chip trên MFE  
- Native iOS/Android · demo-json mock SSOT  
- Thêm nút PH-map trên `/hoat-dong` · giữ route `/ban-do`  
- POST/PUT/DELETE / GPS track write  

## 9. Gaps / UNCLEAR (carry → Design/SA · autoApprove ON)

| id | Issue | Owner |
|----|-------|-------|
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-map` | SA · Gis · Mobile MFE · cite peer `web-rmms-gis` |
| GAP-PH-ROUTE-ALIAS | product `/cuc/ban-do-so` vs alias `/web-rmms-ph-map` · đổi `paths.map` khỏi `/ban-do` | Design/Dev |
| NOTE-HOAT-DONG | `/hoat-dong` không có PH-map | **no-op** |
| NOTE-SCOPE | packet `new_page`+Asset = sai | **confirmed** `edit_page` |
| NOTE-PEER | Peer `web-rmms-gis` reuse bind · không gộp draw | Design/Dev |

## 10. Assign Dev

| Pack | Slash |
|------|-------|
| Map Live · tiles · chrome · popup · Fit/clip | **`/agent-dev-oms-map`** (R1–R11 + R-UX + R-LEAVE) |
| Hub path / auth gate only | `/agent-dev` (InfoHub `paths.map`) |

## Handoff → Design

| Field | Value |
|-------|-------|
| feature / packKind | `web-rmms-ph-map` / **`map` confirmed** |
| phase_from / phase_to | `po` → `design` |
| STATUS | `confirmed` (autoApprove) |
| Context / Demo / DI | CTX-01 abs · DEM **N/A** · DI N/A |
| controlHint / real-data | abs `_data-analy/features/web-rmms-ph-map-control-hint.md` · `…-real-data.md` · UNCLEAR = GAP table |
| Screens / Pattern / devSlash | PH-00…PH-STD · Full phone Map · `/agent-dev-oms-map` |
| Grid AC / Report AC | **N/A** (`false`) |
| Leave | LeaveConfirmModal nếu dirty · cấm native alert |
| peerStdUrl / reviewUrl | peer `http://localhost:9301/web-rmms-gis` · reviewUrl = Design |
| Open questions | GAP-PH-* carry SA/Design · **không** block PO DoR |
| Next AskQuestion | `design_confirm` (autoApprove ON) |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e` · `rulesVersion=2026.09.25.2` · `writtenAt=2026-11-13T22:15:00.000Z` · `changeScope=edit_page` · `packKind=map`
