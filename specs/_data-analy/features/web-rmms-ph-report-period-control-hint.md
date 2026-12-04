# Data-analy — controlHint — web-rmms-ph-report-period

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-report-period` |
| title | Báo cáo định kỳ |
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
| contentHash | `sha256:ce9b74003fee09a7733f76bc565eaaf93c0c9c3481fcb5ed9191fca44f7c935b` |
| analyzedAt | `2026-11-14T13:20:00.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-report-period-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Report peers `report/worklogs` · `report/maintenance-work-logs` (**không** path định kỳ) · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · proxy `MobileApiProxyController` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-report-period` |
| mfeStdRoute | `/web-rmms-ph-report-period` |
| productRoute | hub `/cuc/bao-cao` · list target `/cuc/bao-cao/dinh-ky` **chưa mở** |
| twinHub | `/hoat-dong/bao-cao` · list twin `/hoat-dong/bao-cao/dinh-ky` **chưa mở** |
| taskId | `task_9cd486eb` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |
| sourceFormReady | `no` |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row khi có API đúng.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.  
> **HARD:** nguồn chưa đủ → **giữ** `data-placeholder="1"` + dòng phụ «Chưa có màn hình.» · **giữ** nhãn `reportPeriod` · **cấm** Nav list · **cấm** bind peer worklogs như báo cáo định kỳ.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-report-period.md` | this run · `ce9b7400…` · packKind CTX=`report` → STATUS/packet=`list` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-report-period · Báo cáo định kỳ |
| Parent | `docs/context/features/web-rmms-layout.md` | hub `…/bao-cao` placeholder |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | report-period → **GAP** · chưa path định kỳ · gần `GET report/worklogs` · `GET report/maintenance-work-logs` |
| RAG | `docs/context/_rag/parts.json` | key `feature:web-rmms-ph-report-period` · extract `index-only` · rawPath null · + `feature:web-rmms-layout` |
| MFE | `WebRmmsActivity/ReportHubPage.tsx` · `HubCards.TileGrid` · `lookupStatic.ts` · routes `cuc/bao-cao` + `hoat-dong/bao-cao` | tile `id=period` · key `reportPeriod` · **không** `to` · auto `data-placeholder="1"` + LOOKUP `placeholder` |
| API (cite only) | Report peers · `api/v1/report/worklogs` · `api/v1/report/maintenance-work-logs` | **không** form / path báo cáo định kỳ đủ tờ |
| BFF | Mobile.Bff `mobile-bff/api/v1` via proxy | **cấm** Web BFF client trên MFE này |
| DOMAIN-MAP | Report · **GAP** slug `web-rmms-ph-report-period` | **không** period-report surface |
| Peers | sudden/stat/chart/journal/inspect cùng hub · research report-period | **không** copy Live · **không** đụng hàng sibling |
| Catalog | LOOKUP_STATIC `web-rmms-activity` | keys `reportPeriod` · `placeholder` · **không** `reportPeriodSub` trong LOOKUP |

## § Delta Current vs New (`edit_page`)

| Area | Current | New (this task) |
|------|---------|-----------------|
| Hub `/cuc/bao-cao` + twin `/hoat-dong/bao-cao` | Tile `period` = thẻ · nhãn «Báo cáo định kỳ» (`reportPeriod`) · dòng phụ LOOKUP `placeholder` «Chưa có màn hình.» · `data-placeholder="1"` · **không** `to` | **Giữ nguyên** nhãn `reportPeriod` · **giữ** `placeholder` · **giữ** `data-placeholder="1"` · **không** wire Nav |
| List | **chưa có** `/cuc/bao-cao/dinh-ky` | **Out P1** — chờ API định kỳ · alias review `/web-rmms-ph-report-period` = hub-only stub / Design review |
| Twin list | — | **Out P1** cùng gap |
| Sibling `sudden`/`stat`/`chart`/`journal`/`inspect` | cùng hub (một số có/không Live) | **không đụng** (1 nút / task) |
| API | — | **không** GET Live bind period · **cấm** invent PeriodReport*Controller · **cấm** bind worklogs như định kỳ |
| Write | — | **Out** — cấm POST/PUT/DELETE |
| Auth / public | guest gate | `/dang-nhap?next=` khi vào surface cần auth · giữ mở `/cuc` · `/cuc/duong-day-nong` |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/bao-cao` | `ReportHubPage` · tile `period` · LOOKUP `reportPeriod` + `placeholder` · **giữ** placeholder |
| PH-HUB-TWIN | `/hoat-dong/bao-cao` | cùng `ReportHubPage` · cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/bao-cao/dinh-ky` | **deferred** · chưa mount P1 |
| PH-LIST-TWIN | `/hoat-dong/bao-cao/dinh-ky` | **deferred** |
| PH-STD | `/web-rmms-ph-report-period` | alias review · hub-focus / Design prototype |
| PH-AUTH | login gate | `/dang-nhap?next=<path>` khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** hàng `sudden`/`stat`/`chart`/`journal`/`inspect` / sibling placeholder · invent PeriodReport* · ERP filter bar · native · Web BFF · mock list · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · mở PH-LIST trước API · bind worklogs như định kỳ.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.period | PH-HUB / TWIN | Placeholder card | LOOKUP `reportPeriod` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.placeholder | PH-HUB / TWIN | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.sudden / stat / chart / journal / inspect | PH-HUB / TWIN | — | **OUT** · sibling tasks · **cấm** đụng |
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
| GAP-PH-REPORT-PERIOD-API | Không có path báo cáo định kỳ · peer worklogs ≠ định kỳ đủ tờ | Giữ placeholder · SA/BE thêm surface đúng · **cấm** invent · **cấm** bịa path · **cấm** bind worklogs như định kỳ |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-report-period` | SA thêm khi có API · Mobile MFE |
| GAP-PH-ROUTE-ALIAS | product list deferred vs alias `/web-rmms-ph-report-period` | Design: hub-focus prototype · Dev: **không** mount list P1 |
| GAP-PH-SOURCE-FORM | thiếu form nguồn báo cáo định kỳ | `sourceFormReady=no` · PO hub-only GAP · **không** DoD Live list |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset cwd | **bác** · Delta+STATUS+CTX+code = `edit_page` · Mobile |
| NOTE-PACKKIND | CTX `packKind=report` vs STATUS/packet `list` | dùng **`list`** (STATUS) · ghi note |
| NOTE-PEER-SIBLING | hàng sudden/stat/chart/journal/inspect cùng hub | **out** · **cấm** đụng |
| NOTE-OLD-ROUTE | bare legacy activity routes | **cấm** mở từ hub placeholder |
| NOTE-SUBKEY | LOOKUP không có `reportPeriodSub` | dòng phụ = `placeholder` only · **cấm** hardcode sub VN mới |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút Báo cáo định kỳ · **giữ** placeholder · DoD hub-only · `sourceFormReady=no` · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub placeholder (không list) |
| SA | DOMAIN-MAP khi có period-report API · **cấm** invent PeriodReport* · **cấm** map worklogs = định kỳ |
| Dev | **không** wire Nav · **không** mount `/dinh-ky` · **cấm** invent controller · **cấm** đụng sibling |
| QA | assert placeholder + nhãn tờ · guest `next=` · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:ce9b74003fee09a7733f76bc565eaaf93c0c9c3481fcb5ed9191fca44f7c935b` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T13:20:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
