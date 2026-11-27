# Data-analy — controlHint — web-rmms-ph-storm-doc

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-storm-doc` |
| title | Văn bản chỉ đạo |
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
| contentHash | `sha256:0bf65d420343a455ada99b120b9ed8000b7a2fb80f0167e572c34a3653a236de` |
| analyzedAt | `2026-11-14T10:50:03.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-storm-doc-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Report `report/official-docs` (gần nhất · **không** VB chỉ đạo thiên tai) · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · proxy `MobileApiProxyController` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-storm-doc` |
| mfeStdRoute | `/web-rmms-ph-storm-doc` |
| productRoute | hub `/cuc/thien-tai` · list target `/cuc/thien-tai/van-ban` **chưa mở** |
| twinHub | `/hoat-dong/thien-tai` · list twin `/hoat-dong/thien-tai/van-ban` **chưa mở** |
| taskId | `task_2a8463b2` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |
| sourceFormReady | `no` |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row khi có API đúng.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.  
> **HARD:** nguồn chưa đủ → **giữ** `data-placeholder="1"` + dòng phụ «Chưa có màn hình.» · **giữ** nhãn `stormDoc` + `stormDocSub` · **cấm** Nav list · **cấm** bind `GET report/official-docs` như VB chỉ đạo thiên tai.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-storm-doc.md` | this run · `0bf65d42…` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-storm-doc · Văn bản chỉ đạo |
| Parent | `docs/context/features/web-rmms-layout.md` | hub `…/thien-tai` placeholder |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | storm-doc → **GAP** · gần `GET report/official-docs` ≠ VB chỉ đạo TT |
| RAG | `docs/context/_rag/parts.json` | key `feature:web-rmms-ph-storm-doc` · extract `index-only` · rawPath null · + `feature:web-rmms-layout` |
| MFE | `WebRmmsActivity/StormHubPage.tsx` · `HubCards.RowList` · `lookupStatic.ts` · routes `cuc/thien-tai` + `hoat-dong/thien-tai` | row `id=doc` · keys `stormDoc`/`stormDocSub` · **không** `to` · placeholder |
| API (cite only) | Report official-docs · `api/v1/report/official-docs` · BFF `mobile-bff/api/v1/report/official-docs` | công văn chung · **không** VB chỉ đạo thiên tai |
| BFF | Mobile.Bff `mobile-bff/api/v1` via proxy | **cấm** Web BFF client trên MFE này |
| DOMAIN-MAP | Report peers · **GAP** slug `web-rmms-ph-storm-doc` | **không** storm-directive surface |
| Peers | storm forecast/work/result cùng hub · research storm-doc | **không** copy Live · **không** đụng hàng sibling |
| Catalog | LOOKUP_STATIC `web-rmms-activity` | **cấm** hardcode nhãn VN mới |

## § Delta Current vs New (`edit_page`)

| Area | Current | New (this task) |
|------|---------|-----------------|
| Hub `/cuc/thien-tai` + twin `/hoat-dong/thien-tai` | Hàng `doc` = thẻ · nhãn «Văn bản chỉ đạo» · dòng phụ LOOKUP `stormDocSub` + «Chưa có màn hình.» · `data-placeholder="1"` · **không** `to` | **Giữ nguyên** nhãn `stormDoc`+`stormDocSub` · **giữ** `placeholder` · **giữ** `data-placeholder="1"` · **không** wire Nav |
| List | **chưa có** `/cuc/thien-tai/van-ban` | **Out P1** — chờ API VB chỉ đạo TT · alias review `/web-rmms-ph-storm-doc` = hub-only stub / Design review |
| Twin list | — | **Out P1** cùng gap |
| Sibling `forecast`/`work`/`result` | cùng hub placeholder | **không đụng** (1 nút / task) |
| API | — | **không** GET Live bind · **cấm** coi `report/official-docs` = VB chỉ đạo TT |
| Write | — | **Out** — cấm POST/PUT/DELETE |
| Auth / public | guest gate | `/dang-nhap?next=` khi vào surface cần auth · giữ mở `/cuc` · `/cuc/duong-day-nong` |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/thien-tai` | `StormHubPage` · row `doc` · LOOKUP `stormDoc`+`stormDocSub` · **giữ** placeholder |
| PH-HUB-TWIN | `/hoat-dong/thien-tai` | cùng `StormHubPage` · cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/thien-tai/van-ban` | **deferred** · chưa mount P1 |
| PH-LIST-TWIN | `/hoat-dong/thien-tai/van-ban` | **deferred** |
| PH-STD | `/web-rmms-ph-storm-doc` | alias review · hub-focus / Design prototype |
| PH-AUTH | login gate | `/dang-nhap?next=<path>` khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** hàng `forecast`/`work`/`result` / sibling placeholder · invent StormDoc*Controller · ERP filter bar · native · Web BFF · mock list · bind `official-docs` as storm-doc · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · mở PH-LIST trước API.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.doc | PH-HUB / TWIN | Placeholder card | LOOKUP `stormDoc`/`stormDocSub` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.placeholder | PH-HUB / TWIN | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.forecast / work / result | PH-HUB / TWIN | — | **OUT** · sibling tasks · **cấm** đụng |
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
| GAP-PH-STORM-DOC-API | Không có API văn bản chỉ đạo thiên tai | Giữ placeholder · SA/BE thêm surface đúng · **cấm** invent · **cấm** bind official-docs |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-storm-doc` | SA thêm khi có API · cite Report gần nhất ≠ storm-doc · Mobile MFE |
| GAP-PH-ROUTE-ALIAS | product list deferred vs alias `/web-rmms-ph-storm-doc` | Design: hub-focus prototype · Dev: **không** mount list P1 |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset cwd | **bác** · Delta+STATUS+CTX+code = `edit_page` · Mobile |
| NOTE-PEER-SIBLING | hàng forecast/work/result cùng hub | **out** · **cấm** đụng |
| NOTE-NEAR-OFFICIAL | `GET report/official-docs` | cite only · công văn chung ≠ VB chỉ đạo TT · **cấm** Live bind |
| NOTE-OLD-ROUTE | bare legacy activity routes | **cấm** mở từ hub placeholder |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút Văn bản chỉ đạo · **giữ** placeholder · DoD hub-only · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub placeholder (không list) |
| SA | DOMAIN-MAP khi có storm-doc API · **cấm** map official-docs = storm-doc |
| Dev | **không** wire Nav · **không** mount `/van-ban` · **cấm** invent controller · **cấm** đụng sibling |
| QA | assert placeholder + nhãn tờ · guest `next=` · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:0bf65d420343a455ada99b120b9ed8000b7a2fb80f0167e572c34a3653a236de` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T10:50:03.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
