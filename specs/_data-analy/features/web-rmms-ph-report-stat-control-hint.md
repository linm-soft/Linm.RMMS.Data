# Data-analy — controlHint — web-rmms-ph-report-stat

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-stat` |
| title | Thống kê, tổng hợp |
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
| contentHash | `sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72` |
| analyzedAt | `2026-11-14T14:20:00.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-report-stat-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · domain **Report** · `ReportQueryController` · Live `GET report/maintenance-summary` · `GET report/assets` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · proxy `MobileApiProxyController` · `mobile-bff/api/v1` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-stat` |
| mfeStdRoute | `/web-rmms-ph-report-stat` |
| productRoute | hub `/cuc/bao-cao` · list `/cuc/bao-cao/thong-ke` |
| twinHub | `/hoat-dong/bao-cao` · list twin `/hoat-dong/bao-cao/thong-ke` |
| taskId | `task_c2a85df7` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile List(+KPI RO) · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |
| sourceFormReady | `yes` |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.  
> **HARD:** Live API đã có → **bỏ** `data-placeholder="1"` + dòng «Chưa có màn hình.» trên hàng `stat` · **giữ** nhãn `reportStat` · Nav → list Live.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-report-stat.md` | this run · `b1b0882d…` · packKind CTX=`report` → STATUS/packet=`list` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-report-stat · Thống kê, tổng hợp |
| Parent | `docs/context/features/web-rmms-layout.md` | hub `…/bao-cao` |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | report-stat → Live `GET report/maintenance-summary` · `GET report/assets` |
| RAG | `docs/context/_rag/parts.json` | key `feature:web-rmms-ph-report-stat` · extract `index-only` · rawPath null · + `feature:web-rmms-layout` |
| MFE | `WebRmmsActivity/ReportHubPage.tsx` · `HubCards.TileGrid` · `lookupStatic.ts` · routes `cuc/bao-cao` + `hoat-dong/bao-cao` | tile `id=stat` · key `reportStat` · **không** `to` · hiện `data-placeholder="1"` + LOOKUP `placeholder` |
| API | `ReportQueryController` · `api/v1/report/maintenance-summary` · `api/v1/report/assets` | DTO `ReportMaintenanceSummary*` · `ReportAssetRowDto` |
| BFF | Mobile.Bff `mobile-bff/api/v1/report/**` via proxy | **cấm** Web BFF client trên MFE này · cite Web `web-bff/api/v1/report` only |
| DOMAIN-MAP | Report · **GAP** slug `web-rmms-ph-report-stat` | peers period/sudden đã row · slug này chưa |
| Peers | `web-rmms-ph-report-period` · `web-rmms-ph-report-sudden` · desktop BaoCao | period/sudden = placeholder (no API) · **khác** slug này (có Live) |
| Catalog | LOOKUP_STATIC `web-rmms-activity` · `reportStat` · `placeholder` | **không** `reportStatSub` |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/bao-cao` | hub row `stat` · copy `reportStat` · Nav → list · **bỏ** placeholder trên hàng đã wire |
| PH-HUB-TWIN | `/hoat-dong/bao-cao` | cùng `ReportHubPage` · cùng nút nếu hàng có |
| PH-01 | `/cuc/bao-cao/thong-ke` top | back → `/cuc/bao-cao` · title = copy `reportStat` |
| PH-02 | KPI strip | Total/New/InProgress/Done/Cancelled/Emergency từ summary `Kpis` |
| PH-03 | search/filter | Text/Search · query `search`/`q` · optional `from`/`to`/`workType` · reload GET |
| PH-04 | list summary | rows Code/Title/Day/Route/WorkTypeLabel/StatusLabel/Team · pager |
| PH-05 | section assets | optional 2nd list RO · Route/Item/Qty/Unit/Condition · `GET report/assets` |
| PH-06 | empty/error | empty copy · toast retry · **cấm** alert |
| PH-STD | `/web-rmms-ph-report-stat` | alias review → product list |
| PH-AUTH | login gate | `/dang-nhap?next=/cuc/bao-cao/thong-ke` |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** sibling period/sudden/chart/journal/inspect · invent ReportStat* controller · write APIs · ERP filter bar · native · legacy `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky`.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.stat | PH-HUB | Button/Nav | LOOKUP `reportStat` · → `/cuc/bao-cao/thong-ke` · **cấm** giữ `data-placeholder` trên hàng đã wire |
| hub.placeholder | PH-HUB | — | LOOKUP `placeholder` · **remove** on wired `stat` only |
| hub.twin | PH-HUB-TWIN | Button/Nav | cùng wire nếu tile có |
| navBack | PH-01 | Button/Nav | → `/cuc/bao-cao` |
| pageTitle | PH-01 | Text RO | copy `reportStat` |
| kpi.* | PH-02 | Text RO | `Kpis.*Count` |
| search | PH-03 | Text/Search | server `search`/`q` |
| filter.from/to | PH-03 | Date RO filter | query `from`/`to` · phone compact · **không** Kind B |
| list.row | PH-04 | ListRow | Code · Title · Day · Route · WorkTypeLabel · StatusLabel · TeamName |
| list.pager | PH-04 | Pager | `page`/`pageSize` |
| assets.row | PH-05 | ListRow | Route · Item · Qty · Unit · Condition · UpdatedAt |
| emptyState | PH-06 | Empty | copy key (LOOKUP / feature catalog) |
| errorRetry | PH-06 | Button | reload GET |
| auth.gate | PH-AUTH | Navigate | replace login `next=` |
| public.keep | PH-PUBLIC | — | không đổi gate |

## Filter / grid (desktop HARD)

| | |
|--|--|
| LinErpListFilterBar / DES-GRID-* | **N/A** — phone list · **không** Kind B |
| Search | single box (+ optional date) · **cấm** multi-field ERP filter bar |

## GPS

| Màn | Rule |
|-----|------|
| PH-* | **không** bắt GPS |
| Map peer | cite `/ban-do` only · **không** implement trong task |

## UNCLEAR / GAP

| id | Issue | Action |
|----|-------|--------|
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-report-stat` | SA thêm · Report · Mobile MFE · cite `maintenance-summary` + `assets` · **cấm** invent controller |
| GAP-PH-ROUTE-ALIAS | product `/cuc/bao-cao/thong-ke` vs alias `/web-rmms-ph-report-stat` | Design/Dev: alias std → product · hoặc mount song song |
| GAP-PH-MOBILE-BFF | Mobile.Bff report surface qua generic proxy — xác nhận path `mobile-bff/api/v1/report/**` | SA/Dev verify proxy · **cấm** Web BFF client |
| NOTE-SUBKEY | LOOKUP không có `reportStatSub` | giữ nhãn tờ `reportStat` · **cấm** hardcode dòng phụ VN mới |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset | **bác** · Delta+STATUS+CTX = `edit_page` · Mobile |
| NOTE-PACKKIND | CTX `report` vs STATUS/packet `list` | dùng `list` · note only |
| NOTE-PEER-SIBLING | period/sudden giữ placeholder (GAP API) | **cấm** đụng nút anh em trong task này |
| NOTE-OLD-ROUTE | legacy activity routes | **cấm** mở từ hub này |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút · DoD list+KPI Live · giữ reportStat · bỏ placeholder hàng `stat` · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub→list |
| SA | DOMAIN-MAP row Report · Mobile.Bff report proxy · **cấm** invent ReportStat* · P1 RO only |
| TL/Dev | wire ReportHub `stat` · new list(+KPI/assets) · auth next · **cấm** nút placeholder khác |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:b1b0882dd9624540001d2889b93f32ba863c56cd5bc909b8f93a896ed5339e72` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T14:20:00.000Z` · `changeScope=edit_page`
