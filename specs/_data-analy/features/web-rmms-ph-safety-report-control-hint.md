# Data-analy — controlHint — web-rmms-ph-safety-report

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-safety-report` |
| title | Báo cáo An toàn giao thông |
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
| contentHash | `sha256:985ab72d3925a35b52925a9db20377f45c41465ffc0bc3379512f03ac6a77829` |
| analyzedAt | `2026-11-14T12:31:10.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-safety-report-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Report `report/traffic-accidents` (gần nhất · **không** báo cáo ATGT đủ tờ) · DOMAIN peer `rpt-tngt` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · proxy `MobileApiProxyController` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-safety-report` |
| mfeStdRoute | `/web-rmms-ph-safety-report` |
| productRoute | hub `/cuc/atgt` · list target `/cuc/atgt/bao-cao` **chưa mở** |
| twinHub | `/hoat-dong/atgt` · list twin `/hoat-dong/atgt/bao-cao` **chưa mở** |
| taskId | `task_ecf6bfc5` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |
| sourceFormReady | `no` |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row khi có API đúng.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.  
> **HARD:** nguồn chưa đủ → **giữ** `data-placeholder="1"` + dòng phụ «Chưa có màn hình.» · **giữ** nhãn `safetyReport` + `safetyReportSub` · **cấm** Nav list · **cấm** bind `GET report/traffic-accidents` như báo cáo ATGT trên tờ.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-safety-report.md` | this run · `985ab72d…` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-safety-report · Báo cáo An toàn giao thông |
| Parent | `docs/context/features/web-rmms-layout.md` | hub `…/atgt` placeholder |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | safety-report → **GAP** · gần `GET report/traffic-accidents` = TNGT ≠ báo cáo ATGT đủ tờ |
| RAG | `docs/context/_rag/parts.json` | key `feature:web-rmms-ph-safety-report` · extract `index-only` · rawPath null · + `feature:web-rmms-layout` |
| MFE | `WebRmmsActivity/SafetyHubPage.tsx` · `HubCards.RowList` · `lookupStatic.ts` · routes `cuc/atgt` + `hoat-dong/atgt` | row `id=report` · keys `safetyReport`/`safetyReportSub` · **không** `to` · placeholder |
| API (cite only) | ReportQueryController · `api/v1/report/traffic-accidents` · BFF `mobile-bff/api/v1/report/traffic-accidents` · export `…/traffic-accidents/export` | TNGT paged · **không** form báo cáo ATGT đủ tờ |
| BFF | Mobile.Bff `mobile-bff/api/v1` via proxy | **cấm** Web BFF client trên MFE này |
| DOMAIN-MAP | Report · peer `rpt-tngt` · **GAP** slug `web-rmms-ph-safety-report` | **không** safety-report ATGT surface |
| Peers | safety-result cùng hub · research safety-report | **không** copy Live · **không** đụng hàng sibling |
| Catalog | LOOKUP_STATIC `web-rmms-activity` | **cấm** hardcode nhãn VN mới |

## § Delta Current vs New (`edit_page`)

| Area | Current | New (this task) |
|------|---------|-----------------|
| Hub `/cuc/atgt` + twin `/hoat-dong/atgt` | Hàng `report` = thẻ · nhãn «Báo cáo An toàn giao thông» · dòng phụ LOOKUP `safetyReportSub` + «Chưa có màn hình.» · `data-placeholder="1"` · **không** `to` | **Giữ nguyên** nhãn `safetyReport`+`safetyReportSub` · **giữ** `placeholder` · **giữ** `data-placeholder="1"` · **không** wire Nav |
| List | **chưa có** `/cuc/atgt/bao-cao` | **Out P1** — chờ API báo cáo ATGT đủ tờ · alias review `/web-rmms-ph-safety-report` = hub-only stub / Design review |
| Twin list | — | **Out P1** cùng gap |
| Sibling `result` | cùng hub placeholder | **không đụng** (1 nút / task) |
| API | — | **không** GET Live bind · **cấm** coi `report/traffic-accidents` = báo cáo ATGT tờ |
| Write | — | **Out** — cấm POST/PUT/DELETE |
| Auth / public | guest gate | `/dang-nhap?next=` khi vào surface cần auth · giữ mở `/cuc` · `/cuc/duong-day-nong` |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/atgt` | `SafetyHubPage` · row `report` · LOOKUP `safetyReport`+`safetyReportSub` · **giữ** placeholder |
| PH-HUB-TWIN | `/hoat-dong/atgt` | cùng `SafetyHubPage` · cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/atgt/bao-cao` | **deferred** · chưa mount P1 |
| PH-LIST-TWIN | `/hoat-dong/atgt/bao-cao` | **deferred** |
| PH-STD | `/web-rmms-ph-safety-report` | alias review · hub-focus / Design prototype |
| PH-AUTH | login gate | `/dang-nhap?next=<path>` khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** hàng `result` / sibling placeholder · invent SafetyReport*Controller · ERP filter bar · native · Web BFF · mock list · bind `traffic-accidents` as safety-report ATGT · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · mở PH-LIST trước API.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.report | PH-HUB / TWIN | Placeholder card | LOOKUP `safetyReport`/`safetyReportSub` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.placeholder | PH-HUB / TWIN | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.result | PH-HUB / TWIN | — | **OUT** · sibling `web-rmms-ph-safety-result` · **cấm** đụng |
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
| Map peer | cite only · **không** implement trong task |

## UNCLEAR / GAP

| id | Issue | Action |
|----|-------|--------|
| GAP-PH-SAFETY-REPORT-API | API live là TNGT (`traffic-accidents`), chưa form báo cáo ATGT đủ tờ | Giữ placeholder · SA/BE thêm surface đúng · **cấm** invent · **cấm** bind traffic-accidents-as-ATGT |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-safety-report` | SA thêm khi có API · cite `rpt-tngt` / traffic-accidents gần nhất ≠ safety-report ATGT · Mobile MFE |
| GAP-PH-ROUTE-ALIAS | product list deferred vs alias `/web-rmms-ph-safety-report` | Design: hub-focus prototype · Dev: **không** mount list P1 |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset cwd | **bác** · Delta+STATUS+CTX+code = `edit_page` · Mobile |
| NOTE-PEER-SIBLING | hàng `result` cùng hub | **out** · **cấm** đụng |
| NOTE-NEAR-TNGT | `GET report/traffic-accidents` | cite only · TNGT ≠ báo cáo ATGT đủ tờ · **cấm** Live bind |
| NOTE-OLD-ROUTE | bare legacy activity routes | **cấm** mở từ hub placeholder |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút Báo cáo An toàn giao thông · **giữ** placeholder · DoD hub-only · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub placeholder (không list) |
| SA | DOMAIN-MAP khi có safety-report ATGT API · **cấm** map traffic-accidents = ATGT tờ |
| Dev | **không** wire Nav · **không** mount `/bao-cao` · **cấm** invent controller · **cấm** đụng sibling |
| QA | assert placeholder + nhãn tờ · guest `next=` · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:985ab72d3925a35b52925a9db20377f45c41465ffc0bc3379512f03ac6a77829` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T12:31:10.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
