# Data-analy — controlHint — web-rmms-ph-report-inspect

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-inspect` |
| title | Nhật ký Tuần kiểm |
| packKind | `list` |
| changeScope | `edit_page` |
| mode | `feature_context` |
| status | `done` |
| skillId | `agent-data-analy` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.8` |
| versionGate | `ok` |
| contentHash | `sha256:7445069d6fb3f72fafad6cf91edf7b59f5dd450456195eb1c967c2066773a52b` |
| analyzedAt | `2026-11-14T15:50:00.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-report-inspect-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · domain **Report** · `ReportQueryController` · Live `GET report/patrol-log-inspect` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · proxy `MobileApiProxyController` · `mobile-bff/api/v1` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-inspect` |
| mfeStdRoute | `/web-rmms-ph-report-inspect` |
| productRoute | hub `/cuc/bao-cao` · list `/cuc/bao-cao/nhat-ky-tuan-kiem` |
| twinHub | `/hoat-dong/bao-cao` · list twin `/hoat-dong/bao-cao/nhat-ky-tuan-kiem` |
| taskId | `task_952b0f88` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile List(+Detail RO) · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |
| sourceFormReady | `yes` |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.  
> **HARD:** Live API đã có → **bỏ** `data-placeholder="1"` + dòng «Chưa có màn hình.» trên hàng `inspect` · **giữ** nhãn `reportInspect` + dòng phụ `reportInspectSub` · Nav → list Live.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-report-inspect.md` | this run · `7445069d…` · packKind CTX=`report` → STATUS/packet=`list` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-report-inspect · Nhật ký Tuần kiểm |
| Parent | `docs/context/features/web-rmms-layout.md` | hub `…/bao-cao` |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | report-inspect → Live `GET report/patrol-log-inspect` |
| RAG | `docs/context/_rag/parts.json` | key `feature:web-rmms-ph-report-inspect` · extract `index-only` · rawPath null · + `feature:web-rmms-layout` · peer `feature:rpt-nhat-ky-tuan-kiem` |
| MFE | `WebRmmsActivity/ReportHubPage.tsx` · `HubCards.TileGrid` · `lookupStatic.ts` · routes `cuc/bao-cao` + `hoat-dong/bao-cao` | tile `id=inspect` · key `reportInspect` · **không** `to` · hiện `data-placeholder="1"` + LOOKUP `placeholder` |
| API | `ReportQueryController` · `api/v1/report/patrol-log-inspect` (+ `/export`) | DTO `ReportPatrolLogInspectRowDto` · paged |
| BFF | Mobile.Bff `mobile-bff/api/v1/report/**` via proxy | **cấm** Web BFF client trên MFE này · cite Web `web-bff/api/v1/report` only |
| DOMAIN-MAP | Report · peer slug `rpt-nhat-ky-tuan-kiem` · **GAP** slug `web-rmms-ph-report-inspect` | **cấm** invent controller |
| Peers | `rpt-nhat-ky-tuan-kiem` (desktop Kind E) · research report-inspect · sibling `web-rmms-ph-report-road` | cùng họ report · DTO khác Road · MFE Report ≠ Mobile phone list |
| Catalog | LOOKUP_STATIC `web-rmms-activity` · `reportInspect` · `reportInspectSub` · `placeholder` | giữ nhãn + dòng phụ tờ |
| sourceForm | CSDL sổ · `InspectionLogBook` · `InspectionEntry` (peer rpt) | `sourceFormReady=yes` · **cấm** CRUD sổ trong slug này |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/bao-cao` | hub row `inspect` · copy `reportInspect`+`reportInspectSub` · Nav → list · **bỏ** placeholder trên hàng đã wire |
| PH-HUB-TWIN | `/hoat-dong/bao-cao` | cùng `ReportHubPage` · cùng nút nếu hàng có |
| PH-01 | `/cuc/bao-cao/nhat-ky-tuan-kiem` top | back → `/cuc/bao-cao` · title = copy `reportInspect` |
| PH-02 | search/filter | Text/Search · query `search`/`q` · optional `from`/`to`/`routeId` · reload GET |
| PH-03 | list | rows Day/Route/Staff/Km/WorkItem/Condition/Status · pager |
| PH-04 | empty/error | empty copy · toast retry · **cấm** `window.alert` |
| PH-05 | row tap | → detail RO optional |
| PH-10 | `/cuc/bao-cao/nhat-ky-tuan-kiem/:id` | RO detail · back → list · fields DTO |
| PH-STD | `/web-rmms-ph-report-inspect` | alias review → product list |
| PH-AUTH | login gate | `/dang-nhap?next=/cuc/bao-cao/nhat-ky-tuan-kiem` |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** sibling period/sudden/stat/chart/`reportJournal` · invent PhReportInspect* controller · write APIs · ERP filter bar · native · legacy `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky`.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.inspect | PH-HUB | Button/Nav | LOOKUP `reportInspect`/`reportInspectSub` · → `/cuc/bao-cao/nhat-ky-tuan-kiem` · **cấm** giữ `data-placeholder` trên hàng đã wire |
| hub.placeholder | PH-HUB | — | LOOKUP `placeholder` · **remove** on wired `inspect` only |
| hub.twin | PH-HUB-TWIN | Button/Nav | cùng wire nếu tile có |
| navBack | PH-01 | Button/Nav | → `/cuc/bao-cao` |
| pageTitle | PH-01 | Text RO | copy `reportInspect` |
| search | PH-02 | Text/Search | server `search`/`q` |
| filter.from/to | PH-02 | Date RO filter | query `from`/`to` · phone compact · **không** Kind B |
| filter.routeId | PH-02 | Search/Select RO | query `routeId` · cite Integration road-routes (opt) |
| list.day | PH-03 | Text RO | `day` / `inspectedAt` |
| list.route | PH-03 | Text RO | `route` / `routeName` |
| list.staff | PH-03 | Text RO | `inspectorStaff` |
| list.km | PH-03 | Text RO | `kmFrom`–`kmTo` / `chainageLabel` |
| list.position | PH-03 | Text RO | `position` |
| list.workItem | PH-03 | Text RO | `workItemProposal` |
| list.condition | PH-03 | Text RO | `conditionDetail` / `content` |
| list.status | PH-03 | Text RO | `status` / `statusLabel` |
| list.pager | PH-03 | Pager | `page`/`pageSize` |
| emptyState | PH-04 | Empty | LOOKUP / feature catalog |
| errorRetry | PH-04 | Button | reload GET · toast |
| rowTap | PH-05 | Button/Nav | → `/:id` optional |
| detail.* | PH-10 | Text RO | `ReportPatrolLogInspectRowDto` RO |
| auth.gate | PH-AUTH | Navigate | replace login `next=` |
| public.keep | PH-PUBLIC | — | không đổi gate |

## Filter / grid (desktop HARD)

| | |
|--|--|
| LinErpListFilterBar / DES-GRID-* | **N/A** — phone list · **không** Kind B |
| Search | single box (+ optional date/route) · **cấm** multi-field ERP filter bar |
| Hub filterBar | **N/A** trên PH-HUB |
| filter-bar artifact | **N/A** phone · peer desktop `rpt-nhat-ky-tuan-kiem-filter-bar` cite only |

## GPS

| Màn | Rule |
|-----|------|
| PH-* | **không** bắt GPS |
| Map peer | cite `/ban-do` only · **không** implement trong task |

## UNCLEAR / GAP

| id | Issue | Action |
|----|-------|--------|
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-report-inspect` (có `rpt-nhat-ky-tuan-kiem`) | SA thêm · Report · Mobile MFE · cite `patrol-log-inspect` · **cấm** invent controller |
| GAP-PH-ROUTE-ALIAS | product `/cuc/bao-cao/nhat-ky-tuan-kiem` vs alias `/web-rmms-ph-report-inspect` | Design/Dev: alias std → product · hoặc mount song song |
| GAP-PH-MOBILE-BFF | Mobile.Bff report surface qua generic proxy — xác nhận path `mobile-bff/api/v1/report/**` | SA/Dev verify proxy · **cấm** Web BFF client |
| NOTE-SUBKEY | Tile hiện thiếu `subKey`; LOOKUP đã có `reportInspectSub` | Dev wire `subKey=reportInspectSub` · giữ dòng phụ tờ · **cấm** hardcode VN |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset cwd | **bác** · Delta+STATUS+CTX = `edit_page` · Mobile |
| NOTE-PACKKIND | CTX `report` vs STATUS/packet `list` | dùng `list` · note only |
| NOTE-PEER-JOURNAL | hàng `journal` / `reportJournal` cùng hub | **out** · task khác · **cấm** wire trong slug này |
| NOTE-PEER-DESKTOP | peer `rpt-nhat-ky-tuan-kiem` = desktop Kind E | cite Live path · **cấm** copy chrome desktop / Web BFF client |
| NOTE-OLD-ROUTE | bare `/nhat-ky` / legacy `/tuan-kiem` | **cấm** mở từ hub placeholder · product = `/cuc/bao-cao/nhat-ky-tuan-kiem` |
| NOTE-EXPORT | `GET …/patrol-log-inspect/export` | cite · P1 phone **optional** · không bắt buộc DoD list |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút Nhật ký Tuần kiểm · DoD list RO Live · giữ reportInspect/Sub · bỏ placeholder hàng `inspect` · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub→list |
| SA | DOMAIN-MAP row Report · Mobile.Bff report proxy · **cấm** invent PhReportInspect* · P1 RO only |
| TL/Dev | wire ReportHub `inspect` · new list(+detail) · auth next · **cấm** nút placeholder khác |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:7445069d6fb3f72fafad6cf91edf7b59f5dd450456195eb1c967c2066773a52b` · `rulesVersion=2026.11.14.8` · `analyzedAt=2026-11-14T15:50:00.000Z` · `changeScope=edit_page`
