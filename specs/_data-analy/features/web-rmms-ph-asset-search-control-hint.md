# Data-analy — controlHint — web-rmms-ph-asset-search

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-asset-search` |
| title | Tra cứu, thống kê tài sản |
| packKind | `list` |
| changeScope | `edit_page` |
| mode | `feature_context` |
| status | `done` |
| skillId | `agent-data-analy` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| versionGate | `ok` |
| contentHash | `sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2` |
| analyzedAt | `2026-11-14T07:45:00.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-asset-search-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · domain **Asset** (`road-assets`) · cite Auth · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-search` |
| mfeStdRoute | `/web-rmms-ph-asset-search` |
| productRoute | `/cuc/tai-san/tra-cuu` |
| taskId | `task_53eb903a` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile List(+Detail RO) · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-asset-search.md` | this run · `946c753b…` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-asset-search · Tra cứu, thống kê tài sản |
| Parent | `docs/context/features/web-rmms-layout.md` | asset hub placeholder |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | asset-search → `GET asset/road-assets?search` |
| MFE | `WebRmmsActivity/AssetHubPage.tsx` · `lookupStatic.ts` · `paths.ts` | hub `data-field=search` · `data-placeholder=1` |
| DOMAIN-MAP | Asset `road-assets` | **GAP** slug `web-rmms-ph-asset-search` nếu thiếu row |
| BFF | Mobile.Bff `asset/road-assets/**` | **cấm** Web BFF |
| Peers | `web-rmms-asset-list` · `web-rmms-asset-hub` · `web-rmms-asset-kcht` | Live list/detail shape |
| Catalog | LOOKUP_STATIC `web-rmms-activity` · key `assetSearch` (+ `placeholder` khi còn chờ) | **cấm** hardcode VN mới |
| RAG | `parts.json` `feature:web-rmms-ph-asset-search` | index-only · rawPath null · CTX đủ |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/tai-san` | hub hàng `assetSearch` · giữ nhãn · bỏ `placeholder`/«Chưa có màn hình.» trên hàng đã wire · Nav → list |
| PH-TWIN | `/hoat-dong/tai-san` | cùng nút nếu hub twin có hàng search · list twin `/hoat-dong/tai-san/tra-cuu` |
| PH-01 | `/cuc/tai-san/tra-cuu` top | back → `/cuc/tai-san` · title = copy `assetSearch` |
| PH-02 | search | Text/Search · query `search` reload GET |
| PH-03 | list | rows Code / Type / Route (+ meta peer) |
| PH-04 | empty/error | empty copy · toast retry · **cấm** alert |
| PH-05 | row tap | → detail optional |
| PH-10 | `/cuc/tai-san/tra-cuu/:id` | RO detail · back → list |
| PH-AUTH | login gate | `/dang-nhap?next=/cuc/tai-san/tra-cuu` |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** nút placeholder anh em (road/bridge/…) · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · invent AssetSearch* controller · write APIs · ERP filter bar · native · MFE desktop Asset.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.assetSearch | PH-HUB | Button/Nav | LOOKUP `assetSearch` · → `/cuc/tai-san/tra-cuu` · **cấm** giữ `placeholder` trên hàng đã wire |
| hub.twin | PH-TWIN | Button/Nav | cùng key · → twin list nếu hàng có |
| navBack | PH-01 | Button/Nav | → `/cuc/tai-san` |
| pageTitle | PH-01 | Text RO | copy `assetSearch` |
| search | PH-02 | Text/Search | server `search` |
| listRow | PH-03 | ListRow | Code · Type · Route |
| pager | PH-03 | Pager | `page`/`pageSize` |
| emptyState | PH-04 | Empty | copy key (LOOKUP / feature catalog) |
| errorRetry | PH-04 | Button | reload GET |
| rowTap | PH-05 | Button/Nav | → `/:id` |
| detail.* | PH-10 | Text RO | Code/Type/Route/KmFrom/KmTo/Lat/Lng (+ DTO RO) |
| auth.gate | PH-AUTH | Navigate | replace login `next=` |
| public.keep | PH-PUBLIC | — | không đổi gate |

## Filter / grid (desktop HARD)

| | |
|--|--|
| LinErpListFilterBar / DES-GRID-* | **N/A** — phone list · **không** Kind B |
| Search | single box · **cấm** multi-field ERP filter bar |
| Hub | filterBar Kind B **N/A** |

## GPS

| Màn | Rule |
|-----|------|
| PH-* list/search | **không** bắt GPS mới |
| Detail Lat/Lng | hiển thị RO nếu có · **cấm** `navigator.geolocation` |
| Map peer | cite `/gis?focus=` only · **không** implement map trong task |

## UNCLEAR / GAP

| id | Issue | Action |
|----|-------|--------|
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP có thể thiếu row slug | SA thêm · Asset `road-assets` · Mobile MFE · **cấm** invent controller |
| GAP-PH-ROUTE-ALIAS | product `/cuc/tai-san/tra-cuu` vs alias `/web-rmms-ph-asset-search` | Design/Dev: alias std → product · hoặc mount song song |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset | **bác** · Delta+CTX+STATUS = `edit_page` · Mobile |
| NOTE-SUB | tờ có dòng phụ; LOOKUP chỉ `assetSearch` (+ `placeholder` chờ) | Giữ nhãn `assetSearch` · bỏ `placeholder` khi wire · **cấm** hardcode sub mới |
| NOTE-STAT | nhãn «thống kê» nhưng API = search/list RO | P1 = list+search Live · chart/stat riêng out (peer report) |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút · DoD list RO Live · giữ `assetSearch` · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub→list |
| SA | DOMAIN-MAP Asset row · Mobile.Bff road-assets · **cấm** invent AssetSearch* · P1 RO only |
| TL/Dev | wire AssetHub search · new list(+detail) · auth next · **cấm** nút placeholder khác |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:946c753bc8102c884e08d590c066b7d4f4ad4755bfd8ab518a8d6077c823a6e2` · `rulesVersion=2026.09.25.2` · `analyzedAt=2026-11-14T07:45:00.000Z` · `changeScope=edit_page`
