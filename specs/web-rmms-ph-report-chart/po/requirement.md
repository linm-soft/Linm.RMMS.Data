# PO — requirement — web-rmms-ph-report-chart

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-chart` |
| title | Biểu đồ, phân tích |
| packKind | `list` (STATUS) · CTX `dashboard` = note only (**NOTE-PACKKIND**) |
| changeScope | `edit_page` |
| lane | `web` · Mobile phone ≤430 |
| status | `done` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:221dd898c6c26f6f8c0eff8551dfad7dd52a2a6cb2be594b059f0e11810de8a6` |
| writtenAt | `2026-11-14T15:00:00.000Z` |
| taskId | `task_548b3ed8` |
| demo | **N/A** |
| sourceFormReady | `no` |
| prior | data_analy **confirmed** · compact + control-hint + real-data |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-ph-report-chart` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-chart` |
| productHub | `/cuc/bao-cao` · twin `/hoat-dong/bao-cao` |
| productList | `/cuc/bao-cao/bieu-do` (+ twin) **deferred P1** |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bff | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` |
| formPattern | Mobile hub placeholder card · **không** ERP Kind B · **không** write |
| autoApprove | ON → Design |

> Analy hash-skip · **cấm** re-scan demo. Inventory + controlHint + real-data §A+§B reused.  
> Nhãn: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới.  
> **HARD:** giữ `data-placeholder="1"` + «Chưa có màn hình.» · giữ `reportChart` · **cấm** Nav list · **cấm** bind maintenance-summary như biểu đồ · **cấm** hardcode số.

## § Goal

Giữ đúng 1 nút hub **Biểu đồ, phân tích** (`tile id=chart` · LOOKUP `reportChart`) ở trạng thái placeholder trên Report hub Mobile. Không mở list/chart Live trong P1 vì **GAP API biểu đồ** (`sourceFormReady=no`).

## § In / Out

| In | Out |
|----|-----|
| PH-HUB `/cuc/bao-cao` + PH-HUB-TWIN `/hoat-dong/bao-cao` — tile `chart` giữ placeholder | Nav → `/bieu-do` · mount PH-LIST P1 |
| Nhãn LOOKUP `reportChart` + dòng phụ LOOKUP `placeholder` | Invent ChartReport* · ERP.* · Web BFF client |
| Auth: chưa token → `/dang-nhap?next=<path>` | POST/PUT/DELETE · mock chart/list SSOT |
| Giữ mở `/cuc` + `/cuc/duong-day-nong` | Đụng sibling period/sudden/stat/journal/inspect |
| Alias review PH-STD `/web-rmms-ph-report-chart` = hub-focus | Bind `report/maintenance-summary` / `report/assets` như biểu đồ |
| Phone frame ≤430 | Hardcode số KPI/series · invent `reportChartSub` · GPS · filterBar Kind B |

## § Screens

| id | route | DoD surface |
|----|-------|-------------|
| PH-00 | phone | max-width 430 |
| PH-HUB | `/cuc/bao-cao` | `ReportHubPage` · tile `chart` · `reportChart` + `placeholder` · `data-placeholder="1"` · **không** `to` |
| PH-HUB-TWIN | `/hoat-dong/bao-cao` | cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/bao-cao/bieu-do` | **deferred** — không mount P1 |
| PH-LIST-TWIN | `/hoat-dong/bao-cao/bieu-do` | **deferred** |
| PH-STD | `/web-rmms-ph-report-chart` | alias review · hub-focus prototype (Design) |
| PH-AUTH | login | `/dang-nhap?next=<path>` khi surface cần auth |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | giữ mở |

## § Control inventory (from analy)

| uiField | controlHint | AC |
|---------|-------------|-----|
| hub.chart | Placeholder | Visible · LOOKUP `reportChart` · `data-placeholder="1"` · **no** InAppLink/Nav |
| hub.placeholder | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» trên đúng nút |
| hub.period/sudden/stat/journal/inspect | — | **OUT** — không đụng |
| list.* / chart.* | — | **N/A P1** deferred |
| auth.gate | Navigate | guest → login `next=` |
| public.keep | — | `/cuc` + hotline không đổi gate |

## § List / Grid AC (packKind=`list`)

| AC | Result | note |
|----|--------|------|
| DES-GRID / LinErpListFilterBar | **N/A** | phone hub · không Kind B · `{feature}-filter-bar.md` skip |
| Rows / columns / paging | **N/A P1** | list `/bieu-do` deferred |
| Empty / error list | **N/A P1** | no Live list |
| Hub tile as list-entry proxy | **PASS** | 1 tile placeholder = DoD P1 (GAP) |

## § Report AC (surface báo cáo)

| AC | Result | note |
|----|--------|------|
| Chart series / engine | **FAIL / N/A** | GAP-PH-REPORT-CHART-API · không DoD Live chart |
| KPI / aggregate numbers | **cấm** hardcode · **cấm** bind maintenance-summary như biểu đồ | peer Live = report-stat |
| Export / print | **Out** P1 | — |
| Hub report entry | **PASS** | giữ placeholder + nhãn tờ |
| Write / submit report | **Out** | cấm POST/PUT/DELETE |

## § Leave / DoD (P1)

1. Tile `chart` trên PH-HUB (+ twin nếu có) vẫn placeholder · nhãn `reportChart` · phụ `placeholder`.
2. **Không** wire Nav · **không** mount `/bieu-do` · **không** chart lib / mock series.
3. Guest vào surface cần auth → `/dang-nhap?next=` · public `/cuc`+hotline giữ mở.
4. **Không** đụng sibling hub tiles · **không** ERP.* · **không** Web BFF trên MFE này.
5. `sourceFormReady=no` · DoD **không** gồm Live chart bind.
6. Design: phone 430 · zones PH-* · prototype + reviewUrl hub-focus.
7. SA: DOMAIN-MAP row **khi** có API biểu đồ · **cấm** invent ChartReport* · **cấm** map summary = biểu đồ.
8. Dev/QA: assert placeholder + labels · no hardcode số · no invent path.

## § Open GAP / NOTE (carry)

| id | Action PO |
|----|-----------|
| GAP-PH-REPORT-CHART-API | Giữ placeholder · không DoD Live · handoff SA khi có API |
| GAP-PH-DOMAIN-MAP | SA thêm row khi có API · Mobile MFE |
| GAP-PH-ROUTE-ALIAS | Design hub-focus alias · Dev không mount list P1 |
| GAP-PH-SOURCE-FORM | `sourceFormReady=no` · hub-only |
| NOTE-SCOPE | `edit_page` Mobile (bác packet new_page + Asset) |
| NOTE-PACKKIND | dùng `list` (STATUS) |
| NOTE-PEER-SIBLING | out period/sudden/stat/journal/inspect |
| NOTE-OLD-ROUTE | cấm mở legacy activity từ hub placeholder |
| NOTE-SUBKEY | phụ = `placeholder` only |
| NOTE-PEER-STAT | không copy Live maintenance-summary sang chart |

## § Handoff Design

| Field | Value |
|-------|-------|
| next | `/agent-design` · ui/design.md + prototype + reviewUrl |
| zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-STD · PH-AUTH · PH-PUBLIC |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` |
| control | hub.chart Placeholder · hub.placeholder Text RO |
| filterBar | N/A |
| liveBind | none P1 |
| compact | `handoff/po-compact.md` |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:221dd898c6c26f6f8c0eff8551dfad7dd52a2a6cb2be594b059f0e11810de8a6` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T15:00:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no` · `packKind=list`
