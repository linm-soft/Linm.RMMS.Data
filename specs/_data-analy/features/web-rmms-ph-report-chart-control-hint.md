# Data-analy — controlHint — web-rmms-ph-report-chart

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-chart` |
| title | Biểu đồ, phân tích |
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
| contentHash | `sha256:221dd898c6c26f6f8c0eff8551dfad7dd52a2a6cb2be594b059f0e11810de8a6` |
| analyzedAt | `2026-11-14T14:55:00.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-report-chart-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Report peer `report/maintenance-summary` (**không** path biểu đồ) · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · proxy `MobileApiProxyController` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-chart` |
| mfeStdRoute | `/web-rmms-ph-report-chart` |
| productRoute | hub `/cuc/bao-cao` · list target `/cuc/bao-cao/bieu-do` **chưa mở** |
| twinHub | `/hoat-dong/bao-cao` · list twin `/hoat-dong/bao-cao/bieu-do` **chưa mở** |
| taskId | `task_b86954fc` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |
| sourceFormReady | `no` |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row khi có API biểu đồ.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.  
> **HARD:** nguồn chưa đủ → **giữ** `data-placeholder="1"` + dòng phụ «Chưa có màn hình.» · **giữ** nhãn `reportChart` · **cấm** Nav list · **cấm** bind maintenance-summary như biểu đồ · **cấm** hardcode số.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-report-chart.md` | this run · `221dd898…` · packKind CTX=`dashboard` → STATUS/packet=`list` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-report-chart · Biểu đồ, phân tích |
| Parent | `docs/context/features/web-rmms-layout.md` | hub `…/bao-cao` placeholder |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | report-chart → **GAP** · Không có API biểu đồ · cùng số với report-stat nếu aggregate |
| RAG | `docs/context/_rag/parts.json` | key `feature:web-rmms-ph-report-chart` · extract `index-only` · rawPath null · + `feature:web-rmms-layout` |
| MFE | `WebRmmsActivity/ReportHubPage.tsx` · `HubCards.TileGrid` · `lookupStatic.ts` · routes `cuc/bao-cao` + `hoat-dong/bao-cao` | tile `id=chart` · key `reportChart` · **không** `to` · auto `data-placeholder="1"` + LOOKUP `placeholder` |
| API (cite only) | Report peer · `api/v1/report/maintenance-summary` (+ optional `report/assets`) | **không** form / path biểu đồ · **không** chart series DTO |
| BFF | Mobile.Bff `mobile-bff/api/v1` via proxy | **cấm** Web BFF client trên MFE này |
| DOMAIN-MAP | Report · **GAP** slug `web-rmms-ph-report-chart` | peers period/sudden/stat có row · slug này chưa · **không** chart surface |
| Peers | period/sudden/stat/journal/inspect cùng hub · research report-chart | **không** copy Live stat · **không** đụng hàng sibling |
| Catalog | LOOKUP_STATIC `web-rmms-activity` | keys `reportChart` · `placeholder` · **không** `reportChartSub` trong LOOKUP |

## § Delta Current vs New (`edit_page`)

| Area | Current | New (this task) |
|------|---------|-----------------|
| Hub `/cuc/bao-cao` + twin `/hoat-dong/bao-cao` | Tile `chart` = thẻ · nhãn «Biểu đồ, phân tích» (`reportChart`) · dòng phụ LOOKUP `placeholder` «Chưa có màn hình.» · `data-placeholder="1"` · **không** `to` | **Giữ nguyên** nhãn `reportChart` · **giữ** `placeholder` · **giữ** `data-placeholder="1"` · **không** wire Nav |
| List | **chưa có** `/cuc/bao-cao/bieu-do` | **Out P1** — chờ API biểu đồ · alias review `/web-rmms-ph-report-chart` = hub-only stub / Design review |
| Twin list | — | **Out P1** cùng gap |
| Sibling `period`/`sudden`/`stat`/`journal`/`inspect` | cùng hub (một số có/không Live) | **không đụng** (1 nút / task) |
| API | — | **không** GET Live bind chart · **cấm** invent ChartReport*Controller · **cấm** bind maintenance-summary như biểu đồ · **cấm** hardcode số |
| Write | — | **Out** — cấm POST/PUT/DELETE |
| Auth / public | guest gate | `/dang-nhap?next=` khi vào surface cần auth · giữ mở `/cuc` · `/cuc/duong-day-nong` |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/bao-cao` | `ReportHubPage` · tile `chart` · LOOKUP `reportChart` + `placeholder` · **giữ** placeholder |
| PH-HUB-TWIN | `/hoat-dong/bao-cao` | cùng `ReportHubPage` · cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/bao-cao/bieu-do` | **deferred** · chưa mount P1 |
| PH-LIST-TWIN | `/hoat-dong/bao-cao/bieu-do` | **deferred** |
| PH-STD | `/web-rmms-ph-report-chart` | alias review · hub-focus / Design prototype |
| PH-AUTH | login gate | `/dang-nhap?next=<path>` khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** hàng `period`/`sudden`/`stat`/`journal`/`inspect` / sibling placeholder · invent ChartReport* · ERP filter bar · native · Web BFF · mock chart/list · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · mở PH-LIST trước API · bind maintenance-summary như biểu đồ · hardcode số KPI/series.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.chart | PH-HUB / TWIN | Placeholder card | LOOKUP `reportChart` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.placeholder | PH-HUB / TWIN | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.period / sudden / stat / journal / inspect | PH-HUB / TWIN | — | **OUT** · sibling tasks · **cấm** đụng |
| list.* / chart.* | PH-LIST | — | **N/A P1** — deferred |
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
| GAP-PH-REPORT-CHART-API | Không có path / DTO biểu đồ · peer maintenance-summary = thống kê (report-stat) ≠ chart series | Giữ placeholder · SA/BE thêm surface đúng · **cấm** invent · **cấm** bịa path · **cấm** bind summary như biểu đồ · **cấm** hardcode số |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-report-chart` | SA thêm khi có API · Mobile MFE |
| GAP-PH-ROUTE-ALIAS | product list deferred vs alias `/web-rmms-ph-report-chart` | Design: hub-focus prototype · Dev: **không** mount list P1 |
| GAP-PH-SOURCE-FORM | thiếu form nguồn biểu đồ / phân tích | `sourceFormReady=no` · PO hub-only GAP · **không** DoD Live chart |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset cwd | **bác** · Delta+STATUS+CTX+code = `edit_page` · Mobile |
| NOTE-PACKKIND | CTX `packKind=dashboard` vs STATUS/packet `list` | dùng **`list`** (STATUS) · ghi note |
| NOTE-PEER-SIBLING | hàng period/sudden/stat/journal/inspect cùng hub | **out** · **cấm** đụng |
| NOTE-OLD-ROUTE | bare legacy activity routes | **cấm** mở từ hub placeholder |
| NOTE-SUBKEY | LOOKUP không có `reportChartSub` | dòng phụ = `placeholder` only · **cấm** hardcode sub VN mới |
| NOTE-PEER-STAT | report-stat Live `maintenance-summary` | **khác scope** · cùng số nếu aggregate nhưng **không** copy Live sang chart P1 |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút Biểu đồ, phân tích · **giữ** placeholder · DoD hub-only · `sourceFormReady=no` · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub placeholder (không list/chart) |
| SA | DOMAIN-MAP khi có chart-report API · **cấm** invent ChartReport* · **cấm** map summary = biểu đồ |
| Dev | **không** wire Nav · **không** mount `/bieu-do` · **cấm** invent controller · **cấm** đụng sibling · **cấm** hardcode số |
| QA | assert placeholder + nhãn tờ · guest `next=` · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:221dd898c6c26f6f8c0eff8551dfad7dd52a2a6cb2be594b059f0e11810de8a6` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T14:55:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
