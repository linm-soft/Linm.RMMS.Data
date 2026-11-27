# Data-analy — controlHint — web-rmms-ph-storm-result

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-storm-result` |
| title | Kết quả phòng chống thiên tai |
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
| contentHash | `sha256:be6f06bfbc0421785c8fb9a79a046a972873f4931faaec5f7023ffa952400b78` |
| analyzedAt | `2026-11-14T12:12:00.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-storm-result-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Report `report/disasters` / `rpt-thien-tai` (gần nhất · **không** bảng kết quả ứng phó riêng) · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · proxy `MobileApiProxyController` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-result` |
| mfeStdRoute | `/web-rmms-ph-storm-result` |
| productRoute | hub `/cuc/thien-tai` · list target `/cuc/thien-tai/ket-qua` **chưa mở** |
| twinHub | `/hoat-dong/thien-tai` · list twin `/hoat-dong/thien-tai/ket-qua` **chưa mở** |
| taskId | `task_5d70868e` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |
| sourceFormReady | `no` |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row khi có API đúng.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.  
> **HARD:** nguồn chưa đủ → **giữ** `data-placeholder="1"` + dòng phụ «Chưa có màn hình.» · **giữ** nhãn `stormResult` + `stormResultSub` · **cấm** Nav list · **cấm** bind `GET report/disasters` như kết quả ứng phó.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-storm-result.md` | this run · `be6f06bf…` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-storm-result · Kết quả phòng chống thiên tai |
| Parent | `docs/context/features/web-rmms-layout.md` | hub `…/thien-tai` placeholder |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | storm-result → **GAP** · gần `GET report/disasters` = cùng bảng báo cáo ≠ kết quả ứng phó riêng |
| RAG | `docs/context/_rag/parts.json` | key `feature:web-rmms-ph-storm-result` · extract `index-only` · rawPath null · + `feature:web-rmms-layout` |
| MFE | `WebRmmsActivity/StormHubPage.tsx` · `HubCards.RowList` · `lookupStatic.ts` · routes `cuc/thien-tai` + `hoat-dong/thien-tai` | row `id=result` · keys `stormResult`/`stormResultSub` · **không** `to` · placeholder · **chưa** `feature=` slug · focus resolver **chưa** map `stormResult`/`result` |
| API (cite only) | Report disasters · `api/v1/report/disasters` · BFF `mobile-bff/api/v1/report/disasters` | báo cáo disasters · **không** bảng kết quả ứng phó riêng |
| BFF | Mobile.Bff `mobile-bff/api/v1` via proxy | **cấm** Web BFF client trên MFE này |
| DOMAIN-MAP | `rpt-thien-tai` · peers storm-doc/forecast/work · **GAP** slug `web-rmms-ph-storm-result` | **không** storm-result / ket-qua surface |
| Peers | storm doc/forecast/work cùng hub · research storm-result | **không** copy Live · **không** đụng hàng sibling |
| Catalog | LOOKUP_STATIC `web-rmms-activity` | **cấm** hardcode nhãn VN mới |

## § Delta Current vs New (`edit_page`)

| Area | Current | New (this task) |
|------|---------|-----------------|
| Hub `/cuc/thien-tai` + twin `/hoat-dong/thien-tai` | Hàng `result` = thẻ · nhãn LOOKUP `stormResult` («Kết quả») · dòng phụ `stormResultSub` + «Chưa có màn hình.» · `data-placeholder="1"` · **không** `to` | **Giữ nguyên** nhãn `stormResult`+`stormResultSub` · **giữ** `placeholder` · **giữ** `data-placeholder="1"` · **không** wire Nav |
| List | **chưa có** `/cuc/thien-tai/ket-qua` | **Out P1** — chờ API kết quả ứng phó · alias review `/web-rmms-ph-storm-result` = hub-only stub / Design review |
| Twin list | — | **Out P1** cùng gap |
| Sibling `doc`/`forecast`/`work` | cùng hub placeholder | **không đụng** (1 nút / task) |
| API | — | **không** GET Live bind · **cấm** coi `report/disasters` = kết quả ứng phó |
| Write | — | **Out** — cấm POST/PUT/DELETE |
| Auth / public | guest gate | `/dang-nhap?next=` khi vào surface cần auth · giữ mở `/cuc` · `/cuc/duong-day-nong` |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/thien-tai` | `StormHubPage` · row `result` · LOOKUP `stormResult`+`stormResultSub` · **giữ** placeholder |
| PH-HUB-TWIN | `/hoat-dong/thien-tai` | cùng `StormHubPage` · cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/thien-tai/ket-qua` | **deferred** · chưa mount P1 |
| PH-LIST-TWIN | `/hoat-dong/thien-tai/ket-qua` | **deferred** |
| PH-STD | `/web-rmms-ph-storm-result` | alias review · hub-focus / Design prototype |
| PH-AUTH | login gate | `/dang-nhap?next=<path>` khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** hàng `doc`/`forecast`/`work` / sibling placeholder · invent StormResult*Controller · ERP filter bar · native · Web BFF · mock list · bind `disasters` as storm-result · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · mở PH-LIST trước API.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.result | PH-HUB / TWIN | Placeholder card | LOOKUP `stormResult`/`stormResultSub` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.placeholder | PH-HUB / TWIN | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.doc / forecast / work | PH-HUB / TWIN | — | **OUT** · sibling tasks · **cấm** đụng |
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
| GAP-PH-STORM-RESULT-API | Không có API / bảng kết quả ứng phó · đánh giá khắc phục thiên tai riêng | Giữ placeholder · SA/BE thêm surface đúng · **cấm** invent · **cấm** bind disasters |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-storm-result` | SA thêm khi có API · cite `rpt-thien-tai` / disasters gần nhất ≠ storm-result · Mobile MFE |
| GAP-PH-ROUTE-ALIAS | product list deferred vs alias `/web-rmms-ph-storm-result` | Design: hub-focus prototype · Dev: **không** mount list P1 |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset cwd | **bác** · Delta+STATUS+CTX+code = `edit_page` · Mobile |
| NOTE-PACKKIND | CTX header `packKind=report` vs STATUS/packet `list` | **chốt packet/STATUS=`list`** (hub placeholder · list deferred) · PO confirm nếu đổi |
| NOTE-PEER-SIBLING | hàng doc/forecast/work cùng hub | **out** · **cấm** đụng |
| NOTE-NEAR-DISASTERS | `GET report/disasters` | cite only · cùng bảng báo cáo ≠ kết quả ứng phó riêng · **cấm** Live bind |
| NOTE-LABEL-SHEET | tờ/marketing «Kết quả phòng chống thiên tai» vs LOOKUP `stormResult`=«Kết quả» | **giữ** LOOKUP keys · **cấm** hardcode VN mới |
| NOTE-OLD-ROUTE | bare legacy activity routes | **cấm** mở từ hub placeholder |
| NOTE-MFE-FEATURE-ATTR | row `result` chưa `feature: web-rmms-ph-storm-result` · focus resolver chưa map `stormResult`/`result` | Dev P1 optional meta + focus map · **không** mở Nav |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút Kết quả (storm-result) · **giữ** placeholder · DoD hub-only · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub placeholder (không list) |
| SA | DOMAIN-MAP khi có storm-result API · **cấm** map disasters = storm-result |
| Dev | **không** wire Nav · **không** mount `/ket-qua` · **cấm** invent controller · **cấm** đụng sibling |
| QA | assert placeholder + nhãn tờ · guest `next=` · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:be6f06bfbc0421785c8fb9a79a046a972873f4931faaec5f7023ffa952400b78` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T12:12:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
