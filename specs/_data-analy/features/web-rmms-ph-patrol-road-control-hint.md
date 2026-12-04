# Data-analy — controlHint — web-rmms-ph-patrol-road

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-patrol-road` |
| title | Tuần đường |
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
| contentHash | `sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb` |
| analyzedAt | `2026-11-14T08:33:00.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-patrol-road-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · domain **Patrol** (`patrol/sessions`) · cite Auth · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · catch-all `MobileApiProxyController` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-patrol-road` |
| mfeStdRoute | `/web-rmms-ph-patrol-road` |
| productRoute | `/cuc/tuan/tuan-duong` |
| taskId | `task_b7fd4eaf` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile List(+Detail RO) · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác (chỉ `patrolRoad`) · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-patrol-road.md` | this run · `a52052e5…` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-patrol-road · Tuần đường |
| Parent | `docs/context/features/web-rmms-layout.md` | hub `…/tuan` placeholder |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | `GET patrol/sessions` |
| MFE | `WebRmmsActivity/PatrolActivityPage.tsx` · `HubCards.ShotList` · `lookupStatic.ts` · `index.tsx` routes | hub `/cuc/tuan` + twin `/hoat-dong/tuan` |
| DOMAIN-MAP | Patrol `patrol` · sessions live | **GAP** slug `web-rmms-ph-patrol-road` |
| BFF | Mobile.Bff `mobile-bff/api/v1/patrol/sessions/**` | **cấm** Web BFF client |
| Peers | `patrolSessionsEndpoint` · mobile-a / cam-checkin / field | Live list shape |
| Catalog | LOOKUP_STATIC `web-rmms-activity` · `patrolRoad`/`patrolRoadSub` | giữ nhãn + dòng phụ tờ |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/tuan` | `PatrolActivityPage` · hàng `road` · copy `patrolRoad`+`patrolRoadSub` · Nav → list · **bỏ** `placeholder` / `Chưa có màn hình.` |
| PH-TWIN | `/hoat-dong/tuan` · list `/hoat-dong/tuan/tuan-duong` | cùng nút nếu hàng có (cùng page) |
| PH-01 | `/cuc/tuan/tuan-duong` top | back → `/cuc/tuan` · title = copy `patrolRoad` |
| PH-02 | search | Text/Search · query `search` reload GET |
| PH-03 | list | rows code/route/status/plannedDate (+ userDisplayName) · filter `patrolType=Tuần đường` |
| PH-04 | empty/error | empty copy · toast retry · **cấm** `window.alert` |
| PH-05 | row tap | → detail optional |
| PH-10 | `/cuc/tuan/tuan-duong/:id` | RO detail · back → list |
| PH-AUTH | login gate | `/dang-nhap?next=/cuc/tuan/tuan-duong` |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** nút `patrolInspect` / placeholder anh em · invent PhPatrolRoad* · write APIs P1 · ERP filter bar · native · bare `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` `/ban-do` `/phan-anh` `/tai-san/danh-sach` từ hub.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.patrolRoad | PH-HUB | Button/Nav | LOOKUP `patrolRoad`/`patrolRoadSub` · → `/cuc/tuan/tuan-duong` · **cấm** giữ pending |
| hub.twin | PH-TWIN | Button/Nav | cùng wire nếu `/hoat-dong/tuan` có hàng |
| navBack | PH-01 | Button/Nav | → `/cuc/tuan` |
| pageTitle | PH-01 | Text RO | copy `patrolRoad` |
| search | PH-02 | Text/Search | server `search` |
| listRow | PH-03 | ListRow | code · route/routeName · status · plannedDate · userDisplayName |
| list.patrolType | PH-03 | Query | `patrolType=Tuần đường` (cite PatrolSessionService AllowedPatrolTypes) |
| pager | PH-03 | Pager | `page`/`pageSize` |
| emptyState | PH-04 | Empty | LOOKUP / feature catalog |
| errorRetry | PH-04 | Button | reload GET · toast |
| rowTap | PH-05 | Button/Nav | → `/:id` |
| detail.* | PH-10 | Text RO | PatrolSessionDto RO fields |
| auth.gate | PH-AUTH | Navigate | replace login `next=` |
| public.keep | PH-PUBLIC | — | không đổi gate |

## Filter / grid (desktop HARD)

| | |
|--|--|
| LinErpListFilterBar / DES-GRID-* | **N/A** — phone list · **không** Kind B |
| Search | single box · **cấm** multi-field ERP filter bar |
| Hub filterBar | **N/A** trên PH-HUB |

## GPS

| Màn | Rule |
|-----|------|
| PH-* | **không** bắt GPS |
| Map / check-in peers | cite only · **không** implement trong task |

## UNCLEAR / GAP

| id | Issue | Action |
|----|-------|--------|
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-patrol-road` | SA thêm · Patrol `sessions` · Mobile MFE · **cấm** invent controller |
| GAP-PH-ROUTE-ALIAS | product `/cuc/tuan/tuan-duong` vs alias `/web-rmms-ph-patrol-road` | Design/Dev: alias std → product · hoặc mount song song |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset cwd | **bác** · Delta+STATUS+CTX = `edit_page` · Mobile |
| NOTE-PEER-INSPECT | hàng `patrolInspect` cùng hub | **out** · task khác · **cấm** wire trong slug này |
| NOTE-OLD-ROUTE | bare `/tuan-duong` = peer field | **cấm** mở từ hub placeholder · product path = `/cuc/tuan/tuan-duong` |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút Tuần đường · DoD list RO Live · giữ patrolRoad/Sub · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub→list |
| SA | DOMAIN-MAP row Patrol · Mobile.Bff sessions · **cấm** invent PhPatrolRoad* · P1 RO only |
| TL/Dev | wire PatrolActivityPage `to` · new list(+detail) · auth next · **cấm** nút placeholder khác |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb` · `rulesVersion=2026.09.25.2` · `analyzedAt=2026-11-14T08:33:00.000Z` · `changeScope=edit_page`
