# Data-analy — controlHint — web-rmms-ph-net

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-net` |
| title | Hệ thống đường bộ thuộc Cục Đường bộ Việt Nam quản lý |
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
| contentHash | `sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e` |
| analyzedAt | `2026-11-14T04:08:04.524Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-net-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · domain **Integration** (`road-route`) · cite Auth · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-net` |
| mfeStdRoute | `/web-rmms-ph-net` |
| productRoute | `/cuc/mang-luoi` |
| taskId | `task_b303317a` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile List(+Detail RO) · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row.  
> Nhãn UI: `useFormOptions('web-rmms-cuc-public')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page` = **sai** → **`edit_page`**.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-net.md` | new · this run · `c4ac2d74…` |
| Sheet | `docs/img/layout/home-support.jpg` | M2 hàng 1 PH-net |
| Parent | `docs/context/features/web-rmms-layout.md` | `infoNet` was placeholder |
| MFE | `WebRmmsCucPublic/InfoHubPage.tsx` · `lookupStatic.ts` · `paths.ts` | existing hub |
| DOMAIN-MAP | Integration `road-route` | **GAP** slug `web-rmms-ph-net` |
| BFF | Mobile.Bff `integration/road-routes/**` | **cấm** Web BFF |
| Peers | asset-collect / mobile-d/e road-routes cite | Live search shape |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/thong-tin` | hub row `infoNet` · copy `net`+`netSub` · Nav → list · **bỏ** `wait` |
| PH-01 | `/cuc/mang-luoi` top | back → `/cuc/thong-tin` · title = copy `net` |
| PH-02 | search | Text/Search · query `search` reload GET |
| PH-03 | list | rows Code/Name · meta RouteKind/RoadClass |
| PH-04 | empty/error | empty copy · toast retry · **cấm** alert |
| PH-05 | row tap | → detail optional |
| PH-10 | `/cuc/mang-luoi/:id` | RO detail · back → list |
| PH-AUTH | login gate | `/dang-nhap?next=/cuc/mang-luoi` (hub giữ `infoLogin`) |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** `/hoat-dong` PH-net row (không có) · works/map/hotline/plan placeholders · invent PhNet* · write APIs · ERP filter bar · native.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hubNet | PH-HUB | Button/Nav | LOOKUP `net`/`netSub` · → `/cuc/mang-luoi` · **cấm** giữ `wait` |
| navBack | PH-01 | Button/Nav | → `/cuc/thong-tin` |
| pageTitle | PH-01 | Text RO | copy `net` |
| search | PH-02 | Text/Search | server `search` |
| listRow | PH-03 | ListRow | Code · Name · RouteKind · RoadClass |
| pager | PH-03 | Pager | `page`/`pageSize` |
| emptyState | PH-04 | Empty | copy key (LOOKUP / feature catalog) |
| errorRetry | PH-04 | Button | reload GET |
| rowTap | PH-05 | Button/Nav | → `/:id` |
| detail.* | PH-10 | Text RO | Code/Name/RouteKind/RoadClass (+ DTO RO fields) |
| auth.gate | PH-AUTH | Navigate | replace login `next=` |
| public.keep | PH-PUBLIC | — | không đổi gate |

## Filter / grid (desktop HARD)

| | |
|--|--|
| LinErpListFilterBar / DES-GRID-* | **N/A** — phone list · **không** Kind B |
| Search | single box · **cấm** multi-field ERP filter bar |

## GPS

| Màn | Rule |
|-----|------|
| PH-* | **không** bắt GPS |
| Map peer | cite `/ban-do` only · **không** implement trong task |

## UNCLEAR / GAP

| id | Issue | Action |
|----|-------|--------|
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-net` | SA thêm · Integration `road-route` · Mobile MFE · **cấm** invent controller |
| GAP-PH-ROUTE-ALIAS | product `/cuc/mang-luoi` vs alias `/web-rmms-ph-net` | Design/Dev: alias std → product · hoặc mount song song |
| NOTE-HOAT-DONG | `/hoat-dong` không có nút PH-net | **no-op** · cấm thêm |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset | **bác** · Delta+STATUS+code = `edit_page` · Mobile |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút · DoD list RO Live · giữ net/netSub · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub→list |
| SA | DOMAIN-MAP row Integration · Mobile.Bff road-routes · **cấm** invent PhNet* · P1 RO only |
| TL/Dev | wire InfoHub · new list(+detail) · auth next · **cấm** nút placeholder khác |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e` · `rulesVersion=2026.09.25.2` · `analyzedAt=2026-11-14T04:08:04.524Z` · `changeScope=edit_page`
