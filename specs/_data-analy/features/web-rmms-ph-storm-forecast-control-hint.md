# Data-analy — controlHint — web-rmms-ph-storm-forecast

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-storm-forecast` |
| title | Dự báo |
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
| contentHash | `sha256:46f8dd620f68075096fa67a3463c0eb1a5e4d75e642ab9dbce38416fe43e7032` |
| analyzedAt | `2026-11-14T11:20:00.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-storm-forecast-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **không** surface dự báo · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · proxy `MobileApiProxyController` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-forecast` |
| mfeStdRoute | `/web-rmms-ph-storm-forecast` |
| productRoute | hub `/cuc/thien-tai` · list target `/cuc/thien-tai/du-bao` **chưa mở** |
| twinHub | `/hoat-dong/thien-tai` · list twin `/hoat-dong/thien-tai/du-bao` **chưa mở** |
| taskId | `task_2c45a980` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |
| sourceFormReady | `no` |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row khi có API đúng.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.  
> **HARD:** nguồn chưa đủ → **giữ** `data-placeholder="1"` + dòng phụ «Chưa có màn hình.» · **giữ** nhãn `stormForecast` + `stormForecastSub` · **cấm** Nav list · **cấm** bịa API dự báo.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-storm-forecast.md` | this run · `46f8dd62…` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-storm-forecast · Dự báo |
| Parent | `docs/context/features/web-rmms-layout.md` | hub `…/thien-tai` placeholder |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | storm-forecast → **GAP** · **không** API dự báo |
| RAG | `docs/context/_rag/parts.json` | key `feature:web-rmms-ph-storm-forecast` · extract `index-only` · rawPath null · + `feature:web-rmms-layout` |
| MFE | `WebRmmsActivity/StormHubPage.tsx` · `HubCards.RowList` · `lookupStatic.ts` · routes `cuc/thien-tai` + `hoat-dong/thien-tai` | row `id=forecast` · keys `stormForecast`/`stormForecastSub` · **không** `to` · placeholder |
| API | — | **none** · research: Không có API dự báo |
| BFF | Mobile.Bff `mobile-bff/api/v1` via proxy | **cấm** Web BFF client trên MFE này |
| DOMAIN-MAP | **GAP** slug `web-rmms-ph-storm-forecast` | **không** storm-forecast / weather surface |
| Peers | storm doc/work/result cùng hub · research storm-forecast | **không** copy Live · **không** đụng hàng sibling |
| Catalog | LOOKUP_STATIC `web-rmms-activity` | **cấm** hardcode nhãn VN mới |

## § Delta Current vs New (`edit_page`)

| Area | Current | New (this task) |
|------|---------|-----------------|
| Hub `/cuc/thien-tai` + twin `/hoat-dong/thien-tai` | Hàng `forecast` = thẻ · nhãn «Dự báo» · dòng phụ LOOKUP `stormForecastSub` + «Chưa có màn hình.» · `data-placeholder="1"` · **không** `to` | **Giữ nguyên** nhãn `stormForecast`+`stormForecastSub` · **giữ** `placeholder` · **giữ** `data-placeholder="1"` · **không** wire Nav |
| List | **chưa có** `/cuc/thien-tai/du-bao` | **Out P1** — chờ API dự báo · alias review `/web-rmms-ph-storm-forecast` = hub-only stub / Design review |
| Twin list | — | **Out P1** cùng gap |
| Sibling `doc`/`work`/`result` | cùng hub placeholder | **không đụng** (1 nút / task) |
| API | — | **không** GET Live bind · **cấm** invent Forecast*Controller |
| Write | — | **Out** — cấm POST/PUT/DELETE |
| Auth / public | guest gate | `/dang-nhap?next=` khi vào surface cần auth · giữ mở `/cuc` · `/cuc/duong-day-nong` |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/thien-tai` | `StormHubPage` · row `forecast` · LOOKUP `stormForecast`+`stormForecastSub` · **giữ** placeholder |
| PH-HUB-TWIN | `/hoat-dong/thien-tai` | cùng `StormHubPage` · cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/thien-tai/du-bao` | **deferred** · chưa mount P1 |
| PH-LIST-TWIN | `/hoat-dong/thien-tai/du-bao` | **deferred** |
| PH-STD | `/web-rmms-ph-storm-forecast` | alias review · hub-focus / Design prototype |
| PH-AUTH | login gate | `/dang-nhap?next=<path>` khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** hàng `doc`/`work`/`result` / sibling placeholder · invent Forecast*Controller · ERP filter bar · native · Web BFF · mock list · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · mở PH-LIST trước API.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.forecast | PH-HUB / TWIN | Placeholder card | LOOKUP `stormForecast`/`stormForecastSub` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.placeholder | PH-HUB / TWIN | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.doc / work / result | PH-HUB / TWIN | — | **OUT** · sibling tasks · **cấm** đụng |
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
| GAP-PH-STORM-FORECAST-API | Không có API dự báo khí tượng / cảnh báo thiên tai | Giữ placeholder · SA/BE thêm surface đúng · **cấm** invent · **cấm** bịa path |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-storm-forecast` | SA thêm khi có API · Mobile MFE |
| GAP-PH-ROUTE-ALIAS | product list deferred vs alias `/web-rmms-ph-storm-forecast` | Design: hub-focus prototype · Dev: **không** mount list P1 |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset cwd | **bác** · Delta+STATUS+CTX+code = `edit_page` · Mobile |
| NOTE-PEER-SIBLING | hàng doc/work/result cùng hub | **out** · **cấm** đụng |
| NOTE-OLD-ROUTE | bare legacy activity routes | **cấm** mở từ hub placeholder |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút Dự báo · **giữ** placeholder · DoD hub-only · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub placeholder (không list) |
| SA | DOMAIN-MAP khi có storm-forecast API · **cấm** invent Forecast* |
| Dev | **không** wire Nav · **không** mount `/du-bao` · **cấm** invent controller · **cấm** đụng sibling |
| QA | assert placeholder + nhãn tờ · guest `next=` · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:46f8dd620f68075096fa67a3463c0eb1a5e4d75e642ab9dbce38416fe43e7032` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T11:20:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
