# Data-analy — controlHint — web-rmms-ph-asset-atgt

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-asset-atgt` |
| title | Hệ thống ATGT |
| packKind | `list` |
| changeScope | `edit_page` |
| mode | `feature_context` |
| status | `done` |
| skillId | `agent-data-analy` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:5a21fa708e75d3235cf5b9791abb511d6a56a174fe4948e802489519cc9f1d56` |
| analyzedAt | `2026-11-14T06:54:47.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-asset-atgt-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite **Asset** (`road-assets`) · **Integration** (`asset-types`) · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · proxy `MobileApiProxyController` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-atgt` |
| mfeStdRoute | `/web-rmms-ph-asset-atgt` |
| productRoute | hub `/cuc/tai-san` · list `/cuc/tai-san/he-thong-atgt` **chưa mở** |
| twinHub | `/hoat-dong/tai-san` · list twin `/hoat-dong/tai-san/he-thong-atgt` **chưa mở** |
| taskId | `task_c7317e06` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |
| sourceFormReady | `no` |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row khi có mã loại đúng.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.  
> **HARD:** nguồn chưa đủ (không mã `asset-types` khớp nhãn «Hệ thống ATGT») → **giữ** `data-placeholder="1"` + dòng phụ «Chưa có màn hình.» · **giữ** `assetAtgtSub` «(biển báo, hộ lan, ...)» · **cấm** Nav list · **cấm** gán mã loại.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-asset-atgt.md` | this run · `5a21fa70…` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual ref only |
| Parent | `docs/context/features/web-rmms-layout.md` | hub asset tiles |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | asset-atgt = list `road-assets` lọc `asset-types` · **GAP** mã loại |
| RAG | `docs/context/_rag/parts.json` | key `feature:web-rmms-ph-asset-atgt` · extract `index-only` · rawPath null · + `feature:web-rmms-layout` |
| MFE | `WebRmmsActivity/AssetHubPage.tsx` · `HubCards.tsx` `TileGrid` · `lookupStatic.ts` · routes `cuc/tai-san` + `hoat-dong/tai-san` | tile `atgt` · LOOKUP `assetAtgt`/`assetAtgtSub` · `data-placeholder="1"` · pending `placeholder` |
| API (cite only) | `GET api/v1/asset/road-assets` · `GET api/v1/integration/asset-types` | **không** bind Live · **cấm** invent mã loại khớp tờ |
| BFF | Mobile.Bff `mobile-bff/api/v1` via proxy | **cấm** Web BFF client |
| DOMAIN-MAP | Asset `road-assets` · Integration `asset-types` · peers `web-rmms-asset-list` / `web-rmms-asset-kcht` | **GAP** slug `web-rmms-ph-asset-atgt` |
| Peers | `web-rmms-asset-list` Live list shape · `web-rmms-ph-asset-culvert` / `web-rmms-ph-asset-bridge` (sibling placeholder) · `web-rmms-ph-net` = road-routes (**khác** scope) | **không** copy Live wire — gap mã loại |

## § Delta Current vs New (`edit_page`)

| Area | Current | New (this task) |
|------|---------|-----------------|
| Hub `/cuc/tai-san` + twin `/hoat-dong/tai-san` | Tile `atgt` = thẻ · nhãn «Hệ thống ATGT» · sub «(biển báo, hộ lan, ...)» · dòng phụ «Chưa có màn hình.» · `data-placeholder="1"` · **không** Nav | **Giữ nguyên** LOOKUP `assetAtgt`+`assetAtgtSub` + dòng `placeholder` · **giữ** `data-placeholder="1"` · **không** wire Nav |
| List | **chưa có** `/cuc/tai-san/he-thong-atgt` | **Out P1** — chờ mã `asset-types` khớp · alias review `/web-rmms-ph-asset-atgt` = hub-only stub / Design review |
| Twin list | — | **Out P1** cùng gap |
| Sibling tiles | road · bridge · tunnel · culvert · other · search | **không đụng** (1 nút / task) |
| API | — | **không** GET Live bind · **cấm** gán mã loại |
| Write | — | **Out** — cấm POST/PUT/DELETE |
| Auth / public | guest · `PUBLIC_CUC` gồm `/cuc/tai-san` | `/dang-nhap?next=` khi surface cần token · giữ mở `/cuc` · `/cuc/duong-day-nong` |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/tai-san` | `AssetHubPage` (Activity) · tile `atgt` / `assetAtgt` · **giữ** placeholder |
| PH-HUB-TWIN | `/hoat-dong/tai-san` | cùng `AssetHubPage` · cùng 1 nút |
| PH-LIST | `/cuc/tai-san/he-thong-atgt` | **deferred** · chưa mount P1 |
| PH-LIST-TWIN | `/hoat-dong/tai-san/he-thong-atgt` | **deferred** |
| PH-STD | `/web-rmms-ph-asset-atgt` | alias review · hub-focus / Design prototype |
| PH-AUTH | login gate | `/dang-nhap?next=<path>` khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** (hub `/cuc/tai-san` cũng public cite) |

**Out:** road/bridge/tunnel/culvert/other/search · invent PhAssetAtgt*Controller · ERP filter bar · native · Web BFF · mock list · gán mã asset-types · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · mở PH-LIST trước mã loại · nhầm `integration/road-routes` (ph-net) · nhầm hub Safety `/cuc/atgt` (root ATGT **khác** nút tài sản này).

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.assetAtgt | PH-HUB / TWIN | Placeholder card | LOOKUP `assetAtgt` · tile `atgt` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.assetAtgtSub | PH-HUB / TWIN | Text RO | LOOKUP `assetAtgtSub` «(biển báo, hộ lan, ...)» · **giữ** trên đúng nút này |
| hub.placeholder | PH-HUB / TWIN | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| list.* | PH-LIST | — | **N/A P1** — deferred |
| auth.gate | PH-AUTH | Navigate | replace login `next=` khi cần |
| public.keep | PH-PUBLIC | — | không đổi gate |

## Filter / grid (desktop HARD)

| | |
|--|--|
| LinErpListFilterBar / DES-GRID-* | **N/A** — phone hub · **không** Kind B |
| filterBar Kind B on hub | **N/A** (CTX) |
| `{feature}-filter-bar.md` | **skip** — phone · N/A Kind B |

## GPS

| Màn | Rule |
|-----|------|
| PH-* | **không** bắt GPS |
| Map peer | cite `/ban-do` / gis only · **không** implement trong task |

## UNCLEAR / GAP

| id | Issue | Action |
|----|-------|--------|
| GAP-PH-ASSET-TYPE-CODE | `GET integration/asset-types` chưa mã khớp nhãn «Hệ thống ATGT» | SA/BE · **cấm** gán mã trong data_analy/Dev P1 |
| GAP-PH-LIST-API | list `/cuc/tai-san/he-thong-atgt` deferred · nearest `GET asset/road-assets?type=` khi có mã | **cấm** invent controller · **cấm** mở list P1 |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-asset-atgt` | SA khi Live sẵn |
| NOTE-≠-PH-NET | `integration/road-routes` = `web-rmms-ph-net` | **không** bind nhầm trên slug này |
| NOTE-≠-SAFETY-HUB | `/cuc/atgt` · `/hoat-dong/atgt` = hub An toàn giao thông (root) | **khác** nút tài sản «Hệ thống ATGT» trên `/cuc/tai-san` |
| NOTE-SIBLING | road/bridge/tunnel/culvert/other/search | **Out** · 1 nút / task |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset | **bác** · Delta+STATUS+code = `edit_page` · Mobile Activity hub |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút · giữ assetAtgt+assetAtgtSub+placeholder · no Live list · no demo · GAP type code |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl hub card · **cấm** fake list |
| SA | không invent controller · DOMAIN-MAP khi có mã loại · cite Asset+Integration |
| TL/Dev | **không** wire Nav/list · **không** sibling placeholders · auth next · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:5a21fa708e75d3235cf5b9791abb511d6a56a174fe4948e802489519cc9f1d56` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T06:54:47.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
