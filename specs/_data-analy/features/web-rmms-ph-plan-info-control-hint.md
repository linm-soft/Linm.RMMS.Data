# Data-analy — controlHint — web-rmms-ph-plan-info

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-info` |
| title | Thông tin chung |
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
| contentHash | `sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55` |
| analyzedAt | `2026-11-14T00:08:19.122Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-plan-info-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · domain **Maintenance** (`work-orders`) · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · proxy `MobileApiProxyController` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-info` |
| mfeStdRoute | `/web-rmms-ph-plan-info` |
| productRoute | `/cuc/ke-hoach/thong-tin` |
| twinHub | `/hoat-dong/ke-hoach` · list `/hoat-dong/ke-hoach/thong-tin` |
| taskId | `task_a5ac705f` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile List(+Detail RO opt) · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-plan-info.md` | this run · `d1c32dd7…` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual ref only |
| Parent | `docs/context/features/web-rmms-layout.md` | hub plan |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | plan-info = GET work-orders **không** lọc workType |
| RAG | `docs/context/_rag/parts.json` | **no** key `feature:web-rmms-ph-plan-info` / `feature:web-rmms-layout` → research + CTX |
| MFE | `WebRmmsActivity/PlanHubPage.tsx` · `lookupStatic.ts` · `paths.ts` · `index.tsx` | hub row `planInfo` + `placeholder` |
| API | `WorkOrdersController` · `api/v1/maintenance/work-orders` | Live GET list |
| BFF | Mobile.Bff `mobile-bff/api/v1/maintenance/work-orders` via proxy | **cấm** Web BFF client |
| DOMAIN-MAP | Maintenance · peer `web-rmms-work` | **GAP** slug `web-rmms-ph-plan-info` |
| Peers | `web-rmms-work` · `web-rmms-ph-net` (wire pattern) | list RO shape |

## § Delta Current vs New (`edit_page`)

| Area | Current | New (this task) |
|------|---------|-----------------|
| Hub `/cuc/ke-hoach` + twin `/hoat-dong/ke-hoach` | Hàng `planInfo` = thẻ · nhãn «Thông tin chung» · dòng phụ «Chưa có màn hình.» · **không** Nav | Giữ nhãn `planInfo` · **bỏ** dòng `placeholder` trên **đúng 1** hàng · Nav → list |
| List | **chưa có** `/cuc/ke-hoach/thong-tin` | Product list Live · alias review `/web-rmms-ph-plan-info` |
| Twin list | — | `/hoat-dong/ke-hoach/thong-tin` cùng bind |
| Zone siblings | zone1–4 × routine/periodic/emergency vẫn `placeholder` | **không đụng** (1 nút / task) |
| API | — | `GET …/maintenance/work-orders` **không** `workType=` |
| Write | — | **Out** P1 — cấm POST/PUT/DELETE trên slug |
| Auth / public | guest gate | `/dang-nhap?next=` · giữ mở `/cuc` · `/cuc/duong-day-nong` |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/ke-hoach` | `PlanHubPage` · row `planInfo` · LOOKUP `planInfo` · bỏ `placeholder` · Nav → list |
| PH-HUB-TWIN | `/hoat-dong/ke-hoach` | cùng `PlanHubPage` · cùng wire 1 nút |
| PH-LIST | `/cuc/ke-hoach/thong-tin` | product list · alias `/web-rmms-ph-plan-info` |
| PH-LIST-TWIN | `/hoat-dong/ke-hoach/thong-tin` | cùng list component |
| PH-01 | list top | back → hub · title = copy `planInfo` |
| PH-02 | search (opt) | Text/Search · query `search` reload GET |
| PH-03 | list rows | Code · Title · RouteName · WorkType · Status · DueAt · ProgressPercent |
| PH-04 | empty/error | empty copy · toast retry · **cấm** `window.alert` |
| PH-05 | row tap | → detail RO opt `/…/thong-tin/:id` |
| PH-10 | detail RO | Text RO DTO · back → list · **không** write |
| PH-AUTH | login gate | `/dang-nhap?next=<list-path>` |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** zone1–4 / planRoutine / planPeriodic / planEmergency · invent PlanInfo*Controller · ERP filter bar · native · Web BFF · mock list · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky`.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.planInfo | PH-HUB / TWIN | Button/Nav | LOOKUP `planInfo` · → list · **cấm** giữ `placeholder` trên hàng đã wire |
| hub.placeholder | PH-HUB | — | LOOKUP `placeholder` · **remove** on wired row only |
| navBack | PH-01 | Button/Nav | → hub path |
| pageTitle | PH-01 | Text RO | copy `planInfo` |
| search | PH-02 | Text/Search | server `search` (controller query) |
| list.code | PH-03 | Text RO | `WorkOrderDto.Code` |
| list.title | PH-03 | Text RO | `Title` |
| list.routeName | PH-03 | Text RO | `RouteName` |
| list.workType | PH-03 | Text RO / Badge | `WorkType` · **không** filter query trên slug này |
| list.status | PH-03 | Text RO / Badge | `Status` |
| list.dueAt | PH-03 | Date RO | `DueAt` |
| list.progress | PH-03 | Text RO | `ProgressPercent` |
| pager | PH-03 | Pager | `page` / `pageSize` |
| emptyState | PH-04 | Empty | LOOKUP / feature catalog |
| errorRetry | PH-04 | Button | reload GET |
| rowTap | PH-05 | Button/Nav | → `/:id` |
| detail.* | PH-10 | Text RO | DTO fields RO |
| auth.gate | PH-AUTH | Navigate | replace login `next=` |
| public.keep | PH-PUBLIC | — | không đổi gate |

## Filter / grid (desktop HARD)

| | |
|--|--|
| LinErpListFilterBar / DES-GRID-* | **N/A** — phone list · **không** Kind B |
| filterBar Kind B on hub | **N/A** (CTX) |
| Search | single box · **cấm** multi-field ERP filter bar |
| `{feature}-filter-bar.md` | **skip** — phone · N/A Kind B |

## GPS

| Màn | Rule |
|-----|------|
| PH-* | **không** bắt GPS |
| Map peer | cite only · **không** implement trong task |

## UNCLEAR / GAP

| id | Issue | Action |
|----|-------|--------|
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-plan-info` | SA thêm · Maintenance `work-orders` · Mobile MFE · **cấm** invent controller |
| GAP-PH-ROUTE-ALIAS | product `/cuc/ke-hoach/thong-tin` vs alias `/web-rmms-ph-plan-info` | Design/Dev: alias std → product · hoặc mount song song |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset | **bác** · Delta+STATUS+CTX+code = `edit_page` · Mobile |
| NOTE-SIBLING | zone / routine / periodic / emergency | **Out** — task khác |
| NOTE-WORKTYPE | AllowedWorkTypes ≠ nhãn tờ khu | plan-info **không** truyền `workType` · không map nhãn tờ |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút · DoD list RO Live · giữ planInfo · bỏ placeholder hàng đó · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub→list |
| SA | DOMAIN-MAP row Maintenance · Mobile.Bff proxy path · **cấm** invent PlanInfo* · P1 RO only |
| TL/Dev | wire PlanHub · new list(+detail opt) · auth next · **cấm** nút placeholder khác |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:d1c32dd7d30463f2ccc88a7703de2d1b8e720d6c5fb64b72e672bffe3dd66d55` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T00:08:19.122Z` · `changeScope=edit_page`
