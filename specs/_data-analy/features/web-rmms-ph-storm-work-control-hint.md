# Data-analy — controlHint — web-rmms-ph-storm-work

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-storm-work` |
| title | Hoạt động phòng chống thiên tai |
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
| contentHash | `sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631` |
| analyzedAt | `2026-11-14T11:42:00.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-storm-work-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Report `report/disasters` / `rpt-thien-tai` (gần nhất · **không** hoạt động ứng phó) · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · proxy `MobileApiProxyController` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-work` |
| mfeStdRoute | `/web-rmms-ph-storm-work` |
| productRoute | hub `/cuc/thien-tai` · list target `/cuc/thien-tai/ung-pho` **chưa mở** |
| twinHub | `/hoat-dong/thien-tai` · list twin `/hoat-dong/thien-tai/ung-pho` **chưa mở** |
| taskId | `task_7c29f6a3` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |
| sourceFormReady | `no` |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row khi có API đúng.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.  
> **HARD:** nguồn chưa đủ → **giữ** `data-placeholder="1"` + dòng phụ «Chưa có màn hình.» · **giữ** nhãn `stormWork` + `stormWorkSub` · **cấm** Nav list · **cấm** bind `GET report/disasters` như hoạt động ứng phó.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-storm-work.md` | this run · `23dc7cff…` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-storm-work · Hoạt động phòng chống thiên tai |
| Parent | `docs/context/features/web-rmms-layout.md` | hub `…/thien-tai` placeholder |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | storm-work → **GAP** · gần `GET report/disasters` ≠ hoạt động ứng phó |
| RAG | `docs/context/_rag/parts.json` | key `feature:web-rmms-ph-storm-work` · extract `index-only` · rawPath null · + `feature:web-rmms-layout` |
| MFE | `WebRmmsActivity/StormHubPage.tsx` · `HubCards.RowList` · `lookupStatic.ts` · routes `cuc/thien-tai` + `hoat-dong/thien-tai` | row `id=work` · keys `stormWork`/`stormWorkSub` · **không** `to` · placeholder · **chưa** `feature=` slug |
| API (cite only) | Report disasters · `api/v1/report/disasters` · BFF `mobile-bff/api/v1/report/disasters` | báo cáo đã ghi · **không** hoạt động ứng phó |
| BFF | Mobile.Bff `mobile-bff/api/v1` via proxy | **cấm** Web BFF client trên MFE này |
| DOMAIN-MAP | `rpt-thien-tai` · peers storm-doc/forecast · **GAP** slug `web-rmms-ph-storm-work` | **không** storm-work / ung-pho surface |
| Peers | storm doc/forecast/result cùng hub · research storm-work | **không** copy Live · **không** đụng hàng sibling |
| Catalog | LOOKUP_STATIC `web-rmms-activity` | **cấm** hardcode nhãn VN mới |

## § Delta Current vs New (`edit_page`)

| Area | Current | New (this task) |
|------|---------|-----------------|
| Hub `/cuc/thien-tai` + twin `/hoat-dong/thien-tai` | Hàng `work` = thẻ · nhãn LOOKUP `stormWork` («Hoạt động») · dòng phụ `stormWorkSub` + «Chưa có màn hình.» · `data-placeholder="1"` · **không** `to` | **Giữ nguyên** nhãn `stormWork`+`stormWorkSub` · **giữ** `placeholder` · **giữ** `data-placeholder="1"` · **không** wire Nav |
| List | **chưa có** `/cuc/thien-tai/ung-pho` | **Out P1** — chờ API hoạt động ứng phó · alias review `/web-rmms-ph-storm-work` = hub-only stub / Design review |
| Twin list | — | **Out P1** cùng gap |
| Sibling `doc`/`forecast`/`result` | cùng hub placeholder | **không đụng** (1 nút / task) |
| API | — | **không** GET Live bind · **cấm** coi `report/disasters` = hoạt động ứng phó |
| Write | — | **Out** — cấm POST/PUT/DELETE |
| Auth / public | guest gate | `/dang-nhap?next=` khi vào surface cần auth · giữ mở `/cuc` · `/cuc/duong-day-nong` |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/thien-tai` | `StormHubPage` · row `work` · LOOKUP `stormWork`+`stormWorkSub` · **giữ** placeholder |
| PH-HUB-TWIN | `/hoat-dong/thien-tai` | cùng `StormHubPage` · cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/thien-tai/ung-pho` | **deferred** · chưa mount P1 |
| PH-LIST-TWIN | `/hoat-dong/thien-tai/ung-pho` | **deferred** |
| PH-STD | `/web-rmms-ph-storm-work` | alias review · hub-focus / Design prototype |
| PH-AUTH | login gate | `/dang-nhap?next=<path>` khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** hàng `doc`/`forecast`/`result` / sibling placeholder · invent StormWork*Controller · ERP filter bar · native · Web BFF · mock list · bind `disasters` as storm-work · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · mở PH-LIST trước API.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.work | PH-HUB / TWIN | Placeholder card | LOOKUP `stormWork`/`stormWorkSub` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.placeholder | PH-HUB / TWIN | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.doc / forecast / result | PH-HUB / TWIN | — | **OUT** · sibling tasks · **cấm** đụng |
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
| GAP-PH-STORM-WORK-API | Không có API hoạt động ứng phó / chuẩn bị / khắc phục thiên tai | Giữ placeholder · SA/BE thêm surface đúng · **cấm** invent · **cấm** bind disasters |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-storm-work` | SA thêm khi có API · cite `rpt-thien-tai` / disasters gần nhất ≠ storm-work · Mobile MFE |
| GAP-PH-ROUTE-ALIAS | product list deferred vs alias `/web-rmms-ph-storm-work` | Design: hub-focus prototype · Dev: **không** mount list P1 |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset cwd | **bác** · Delta+STATUS+CTX+code = `edit_page` · Mobile |
| NOTE-PEER-SIBLING | hàng doc/forecast/result cùng hub | **out** · **cấm** đụng |
| NOTE-NEAR-DISASTERS | `GET report/disasters` | cite only · báo cáo đã ghi ≠ hoạt động ứng phó · **cấm** Live bind |
| NOTE-LABEL-SHEET | tờ/marketing «Hoạt động phòng chống thiên tai» vs LOOKUP `stormWork`=«Hoạt động» | **giữ** LOOKUP keys · **cấm** hardcode VN mới |
| NOTE-OLD-ROUTE | bare legacy activity routes | **cấm** mở từ hub placeholder |
| NOTE-MFE-FEATURE-ATTR | row `work` chưa `feature: web-rmms-ph-storm-work` | Dev P1 optional meta · **không** mở Nav |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút Hoạt động (storm-work) · **giữ** placeholder · DoD hub-only · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub placeholder (không list) |
| SA | DOMAIN-MAP khi có storm-work API · **cấm** map disasters = storm-work |
| Dev | **không** wire Nav · **không** mount `/ung-pho` · **cấm** invent controller · **cấm** đụng sibling |
| QA | assert placeholder + nhãn tờ · guest `next=` · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:23dc7cffaf60326504b7781ef113d2842321060e4b034a4187a96d717e360631` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T11:42:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
