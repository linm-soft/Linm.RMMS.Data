# Data-analy — controlHint — web-rmms-ph-safety-result

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-safety-result` |
| title | Kết quả xử lý ATGT |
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
| contentHash | `sha256:9e11ea07929f46439e8bbe9939f89221a26969d8f862f74b320942761a17235c` |
| analyzedAt | `2026-11-14T12:53:08.168Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-safety-result-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Incident `incident/incidents` (gần nhất · **không** kết quả xử lý ATGT) · DOMAIN peer `web-rmms-field-reflect` / `web-rmms-incident` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · proxy `MobileApiProxyController` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-safety-result` |
| mfeStdRoute | `/web-rmms-ph-safety-result` |
| productRoute | hub `/cuc/atgt` · list target `/cuc/atgt/ket-qua` **chưa mở** |
| twinHub | `/hoat-dong/atgt` · list twin `/hoat-dong/atgt/ket-qua` **chưa mở** |
| taskId | `task_ba63eefc` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |
| sourceFormReady | `no` |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row khi có API đúng.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.  
> **HARD:** nguồn chưa đủ → **giữ** `data-placeholder="1"` + dòng phụ «Chưa có màn hình.» · **giữ** nhãn `safetyResult` + `safetyResultSub` · **cấm** Nav list · **cấm** bind `GET incident/incidents` như kết quả xử lý ATGT.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-safety-result.md` | this run · `9e11ea07…` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-safety-result · Kết quả xử lý ATGT |
| Parent | `docs/context/features/web-rmms-layout.md` | hub `…/atgt` placeholder |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | safety-result → **GAP** · gần `GET incident/incidents` = sự cố ≠ kết quả xử lý ATGT |
| RAG | `docs/context/_rag/parts.json` | key `feature:web-rmms-ph-safety-result` · extract `index-only` · rawPath null · + `feature:web-rmms-layout` |
| MFE | `WebRmmsActivity/SafetyHubPage.tsx` · `HubCards.RowList` · `lookupStatic.ts` · routes `cuc/atgt` + `hoat-dong/atgt` | LOOKUP `safetyResult`/`safetyResultSub` đã có · **chưa** render hàng `result` · focus resolver **chưa** map `safetyResult`/`result` |
| API (cite only) | Incident · `api/v1/incident/incidents` · BFF `mobile-bff/api/v1/incident/incidents` | sự cố / phản ánh · **không** kết quả xử lý ATGT |
| BFF | Mobile.Bff `mobile-bff/api/v1` via proxy | **cấm** Web BFF client trên MFE này |
| DOMAIN-MAP | Incident · peers `web-rmms-field-reflect` / `web-rmms-incident` · **GAP** slug `web-rmms-ph-safety-result` | **không** safety-result / ket-qua surface |
| Peers | safety-report cùng hub · research safety-result | **không** copy Live · **không** đụng hàng sibling |
| Catalog | LOOKUP_STATIC `web-rmms-activity` | **cấm** hardcode nhãn VN mới |

## § Delta Current vs New (`edit_page`)

| Area | Current | New (this task) |
|------|---------|-----------------|
| Hub `/cuc/atgt` + twin `/hoat-dong/atgt` | Chỉ hàng `report` · LOOKUP `safetyResult`/`safetyResultSub`/`placeholder` **đã có** · **chưa** item `id=result` · focus chỉ map `report` | **Thêm** hàng `result` = thẻ placeholder · nhãn `safetyResult`+`safetyResultSub` · dòng phụ LOOKUP `placeholder` «Chưa có màn hình.» · `data-placeholder="1"` · **không** `to` · `feature=web-rmms-ph-safety-result` · **không** wire Nav |
| List | **chưa có** `/cuc/atgt/ket-qua` | **Out P1** — chờ API kết quả xử lý ATGT · alias review `/web-rmms-ph-safety-result` = hub-only stub / Design review |
| Twin list | — | **Out P1** cùng gap |
| Sibling `report` | cùng hub (đã có task riêng) | **không đụng** (1 nút / task) |
| API | — | **không** GET Live bind · **cấm** coi `incident/incidents` = kết quả xử lý ATGT |
| Write | — | **Out** — cấm POST/PUT/DELETE |
| Auth / public | guest gate | `/dang-nhap?next=` khi vào surface cần auth · giữ mở `/cuc` · `/cuc/duong-day-nong` |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/atgt` | `SafetyHubPage` · row `result` · LOOKUP `safetyResult`+`safetyResultSub` · **giữ** placeholder |
| PH-HUB-TWIN | `/hoat-dong/atgt` | cùng `SafetyHubPage` · cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/atgt/ket-qua` | **deferred** · chưa mount P1 |
| PH-LIST-TWIN | `/hoat-dong/atgt/ket-qua` | **deferred** |
| PH-STD | `/web-rmms-ph-safety-result` | alias review · hub-focus / Design prototype |
| PH-AUTH | login gate | `/dang-nhap?next=<path>` khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** hàng `report` / sibling placeholder · invent SafetyResult*Controller · ERP filter bar · native · Web BFF · mock list · bind `incidents` as safety-result · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · mở PH-LIST trước API.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.result | PH-HUB / TWIN | Placeholder card | LOOKUP `safetyResult`/`safetyResultSub` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.placeholder | PH-HUB / TWIN | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.report | PH-HUB / TWIN | — | **OUT** · sibling `web-rmms-ph-safety-report` · **cấm** đụng |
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
| GAP-PH-SAFETY-RESULT-API | Không có API kết quả xử lý ATGT · gần nhất `incident/incidents` = sự cố | Giữ placeholder · SA/BE thêm surface đúng · **cấm** invent · **cấm** bind incidents-as-ATGT-result |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-safety-result` | SA thêm khi có API · cite Incident peers gần nhất ≠ safety-result · Mobile MFE |
| GAP-PH-ROUTE-ALIAS | product list deferred vs alias `/web-rmms-ph-safety-result` | Design: hub-focus prototype · Dev: **không** mount list P1 |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset cwd | **bác** · Delta+STATUS+CTX+code = `edit_page` · Mobile |
| NOTE-PEER-SIBLING | hàng `report` cùng hub | **out** · **cấm** đụng |
| NOTE-NEAR-INCIDENT | `GET incident/incidents` | cite only · sự cố ≠ kết quả xử lý ATGT · **cấm** Live bind |
| NOTE-LABEL-SHEET | tờ/marketing «Kết quả xử lý ATGT» vs LOOKUP `safetyResult`=«Kết quả xử lý» | **giữ** LOOKUP keys · **cấm** hardcode VN mới |
| NOTE-OLD-ROUTE | bare legacy activity routes | **cấm** mở từ hub placeholder |
| NOTE-MFE-ROW-MISSING | `SafetyHubPage` chưa có item `id=result` · focus chưa map `safetyResult`/`result` | Dev P1: thêm hàng placeholder + optional focus map · **không** mở Nav |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút Kết quả xử lý ATGT · **giữ** placeholder · DoD hub-only · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub placeholder (không list) |
| SA | DOMAIN-MAP khi có safety-result API · **cấm** map incidents = kết quả xử lý ATGT |
| Dev | thêm hàng `result` placeholder · **không** wire Nav · **không** mount `/ket-qua` · **cấm** invent controller · **cấm** đụng sibling |
| QA | assert placeholder + nhãn tờ · guest `next=` · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:9e11ea07929f46439e8bbe9939f89221a26969d8f862f74b320942761a17235c` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T12:53:08.168Z` · `changeScope=edit_page` · `sourceFormReady=no`
