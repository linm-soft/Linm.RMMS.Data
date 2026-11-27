# Data-analy — controlHint — web-rmms-ph-map

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-map` |
| title | Bản đồ số & tra cứu thông tin |
| packKind | `map` |
| changeScope | `edit_page` |
| mode | `feature_context` |
| status | `done` |
| skillId | `agent-data-analy` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| versionGate | `ok` |
| contentHash | `sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e` |
| analyzedAt | `2026-11-13T21:59:27.101Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-map-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · domain **Gis** · cite Asset focus · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-map` |
| mfeStdRoute | `/web-rmms-ph-map` |
| productRoute | `/cuc/ban-do-so` |
| taskId | `task_12559733` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile Map(+tra cứu RO) · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row.  
> Nhãn UI: `useFormOptions('web-rmms-cuc-public')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page`+Asset = **sai** → **`edit_page`** Mobile.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-map.md` | this run · `53fa109a…` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-map tờ |
| Parent | `docs/context/features/web-rmms-layout.md` | info.map was placeholder / old `/ban-do` |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | map → Gis Live |
| MFE | `WebRmmsCucPublic/InfoHubPage.tsx` · `lookupStatic.ts` · `paths.ts` | row `map` · path cũ `/ban-do` |
| Peer | `docs/context/features/web-rmms-gis.md` · gis control/real-data | overlay/tiles SSOT |
| DOMAIN-MAP | Gis (`gis`) · peer `web-rmms-gis` | **GAP** slug `web-rmms-ph-map` |
| BFF | Mobile.Bff `gis/**` `:5202` | **cấm** Web BFF client |
| Catalog | LOOKUP_STATIC `web-rmms-cuc-public` | `map` · `mapSub` · `wait` |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/thong-tin` | hub row `map` · copy `map`+`mapSub` · Nav → product · **bỏ** `wait` / **cấm** giữ `/ban-do` |
| PH-01 | `/cuc/ban-do-so` top | back → `/cuc/thong-tin` · title = copy `map` |
| PH-02 | search | Text/Search · `search` trên geojson / local filter |
| PH-03 | map host | MVT tiles + overlays Live · full-bleed trong phone |
| PH-04 | basemap / legend | chips local · isolate lớp (ts / tuyến / …) |
| PH-05 | empty/error | toast retry · map vẫn mở · **cấm** alert |
| PH-06 | pin / popup RO | properties · tra cứu · **cấm** write |
| PH-AUTH | login gate | `/dang-nhap?next=/cuc/ban-do-so` (hub giữ `infoLogin`) |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |
| PH-STD | `/web-rmms-ph-map` | alias review → product |

**Out:** `/hoat-dong` PH-map row (**không có** · **cấm** thêm) · nút placeholder anh em · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · invent PhMap* · POST/PUT/DELETE · draw CRUD · ERP filter bar · native · Web BFF.

## ControlHint inventory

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

## Filter / grid (desktop HARD)

| | |
|--|--|
| LinErpListFilterBar / DES-GRID-* | **N/A** — phone map · **không** Kind B |
| Search | single box overlay · **cấm** multi-field ERP filter bar |

## GPS

| Màn | Rule |
|-----|------|
| PH-map | optional me-dot peer gis · deny → không vẽ me · **cấm** fake · **cấm** POST track |
| Write GPS | **không** ghi DB từ slug này P1 |

## UNCLEAR / GAP

| id | Issue | Action |
|----|-------|--------|
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-map` | SA thêm · Gis · Mobile MFE · cite peer `web-rmms-gis` · **cấm** invent controller |
| GAP-PH-ROUTE-ALIAS | product `/cuc/ban-do-so` vs alias `/web-rmms-ph-map` · path cũ `/ban-do` | Design/Dev: alias std → product · **đổi** `paths.map` khỏi `/ban-do` |
| NOTE-HOAT-DONG | `/hoat-dong` không có nút PH-map | **no-op** · cấm thêm |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset | **bác** · Delta+CTX = `edit_page` · Mobile |
| NOTE-PEER | Peer `web-rmms-gis` cùng Gis Live | reuse bind · **không** gộp draw/CRUD · scope hub→`/cuc/ban-do-so` only |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút · DoD map RO Live · giữ map/mapSub · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub→map |
| SA | DOMAIN-MAP row Gis · Mobile.Bff gis/* · **cấm** invent PhMap* · P1 RO only |
| TL/Dev | wire InfoHub path · new map page · auth next · **cấm** nút placeholder khác · **cấm** `/ban-do` |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:53fa109a4eb246b47d118cf19335943e956e8da757ebb6b88d73ed6de4dcf85e` · `rulesVersion=2026.09.25.2` · `analyzedAt=2026-11-13T21:59:27.101Z` · `changeScope=edit_page`
