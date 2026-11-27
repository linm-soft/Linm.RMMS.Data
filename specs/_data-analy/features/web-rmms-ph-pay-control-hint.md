# Data-analy — controlHint — web-rmms-ph-pay

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-pay` |
| title | Thanh toán |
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
| contentHash | `sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35` |
| analyzedAt | `2026-11-14T10:18:21.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-ph-pay-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Contract `contract/contracts` (gần nhất · **không** thanh toán) · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · proxy `MobileApiProxyController` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-pay` |
| mfeStdRoute | `/web-rmms-ph-pay` |
| productRoute | hub `/cuc/nghiem-thu` · list target `/cuc/nghiem-thu/thanh-toan` **chưa mở** |
| twinHub | `/hoat-dong/nghiem-thu` · list twin `/hoat-dong/nghiem-thu/thanh-toan` **chưa mở** |
| taskId | `task_01c58f87` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile hub placeholder card · **không** ERP Modal/Slideout Kind B · **không** master form write · master = no demo |
| sourceFormReady | `no` |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row khi có API đúng.  
> Nhãn UI: `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — **cấm** hardcode VN mới trên JSX.  
> **Cấm** nhét phone vào MFE desktop · **cấm** iOS/Android · **cấm** làm nút placeholder khác · packet `new_page` / MFE Asset = **sai** → **`edit_page`** · Mobile.  
> **HARD:** nguồn chưa đủ → **giữ** `data-placeholder="1"` + dòng phụ «Chưa có màn hình.» · **giữ** nhãn `acceptPay` + `acceptPaySub` · **cấm** Nav list · **cấm** bind `GET contract/contracts` như thanh toán.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-ph-pay.md` | this run · `cc30d736…` |
| Sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-pay · Thanh toán |
| Parent | `docs/context/features/web-rmms-layout.md` | hub `…/nghiem-thu` placeholder |
| Research | `specs/_data-analy/features/web-rmms-ph-research.md` | pay → **GAP** · gần `GET contract/contracts` ≠ thanh toán |
| RAG | `docs/context/_rag/parts.json` | key `feature:web-rmms-ph-pay` · extract `index-only` · rawPath null · + `feature:web-rmms-layout` |
| MFE | `WebRmmsActivity/AcceptHubPage.tsx` · `HubCards.RowList` · `lookupStatic.ts` · routes `cuc/nghiem-thu` + `hoat-dong/nghiem-thu` | row `id=pay` · keys `acceptPay`/`acceptPaySub` · **không** `to` · placeholder |
| API (cite only) | `ContractsController` · `api/v1/contract/contracts` · BFF `web-bff/api/v1/contract/contracts` | hợp đồng · **không** hồ sơ/khối lượng/thanh toán |
| BFF | Mobile.Bff `mobile-bff/api/v1` via proxy | **cấm** Web BFF client trên MFE này |
| DOMAIN-MAP | Contract `contract` · peers `contract`/`inventory`/`kcht-cong-trinh` | **GAP** slug `web-rmms-ph-pay` · **không** payment surface |
| Peers | `web-rmms-ph-accept` (cùng hub · đã wire) · research pay | **không** copy Live bind · **không** đụng hàng `accept` |

## § Delta Current vs New (`edit_page`)

| Area | Current | New (this task) |
|------|---------|-----------------|
| Hub `/cuc/nghiem-thu` + twin `/hoat-dong/nghiem-thu` | Hàng `pay` = thẻ · nhãn «Thanh toán» · dòng phụ LOOKUP `acceptPaySub` + «Chưa có màn hình.» · `data-placeholder="1"` · **không** `to` | **Giữ nguyên** nhãn `acceptPay`+`acceptPaySub` · **giữ** `placeholder` · **giữ** `data-placeholder="1"` · **không** wire Nav |
| List | **chưa có** `/cuc/nghiem-thu/thanh-toan` | **Out P1** — chờ API thanh toán đúng · alias review `/web-rmms-ph-pay` = hub-only stub / Design review |
| Twin list | — | **Out P1** cùng gap |
| Sibling `accept` | đã wire peer `web-rmms-ph-accept` → `/…/danh-sach` | **không đụng** (1 nút / task) |
| API | — | **không** GET Live bind · **cấm** coi `contract/contracts` = thanh toán |
| Write | — | **Out** — cấm POST/PUT/DELETE |
| Auth / public | guest gate | `/dang-nhap?next=` khi vào surface cần auth · giữ mở `/cuc` · `/cuc/duong-day-nong` |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| PH-00 | phone | frame ≤430 |
| PH-HUB | `/cuc/nghiem-thu` | `AcceptHubPage` · row `pay` · LOOKUP `acceptPay`+`acceptPaySub` · **giữ** placeholder |
| PH-HUB-TWIN | `/hoat-dong/nghiem-thu` | cùng `AcceptHubPage` · cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/nghiem-thu/thanh-toan` | **deferred** · chưa mount P1 |
| PH-LIST-TWIN | `/hoat-dong/nghiem-thu/thanh-toan` | **deferred** |
| PH-STD | `/web-rmms-ph-pay` | alias review · hub-focus / Design prototype |
| PH-AUTH | login gate | `/dang-nhap?next=<path>` khi surface cần token |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** hàng `accept` / sibling placeholder · invent PhPay*Controller · ERP filter bar · native · Web BFF · mock list · bind `contract/contracts` as pay · route cũ `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` · mở PH-LIST trước API.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | PH-00 | Layout | `max-width: 430px` |
| hub.pay | PH-HUB / TWIN | Placeholder card | LOOKUP `acceptPay`/`acceptPaySub` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.placeholder | PH-HUB / TWIN | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |
| hub.accept | PH-HUB / TWIN | — | **OUT** · peer `web-rmms-ph-accept` · **cấm** đụng |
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
| GAP-PH-PAY-API | Không có API hồ sơ / khối lượng / thanh toán hợp đồng bảo trì | Giữ placeholder · SA/BE thêm surface đúng · **cấm** invent · **cấm** bind contracts |
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP chưa row `web-rmms-ph-pay` | SA thêm khi có API · cite Contract gần nhất ≠ pay · Mobile MFE |
| GAP-PH-ROUTE-ALIAS | product list deferred vs alias `/web-rmms-ph-pay` | Design: hub-focus prototype · Dev: **không** mount list P1 |
| NOTE-SCOPE | packet queue ghi `new_page` + MFE Asset cwd | **bác** · Delta+STATUS+CTX+code = `edit_page` · Mobile |
| NOTE-PEER-ACCEPT | hàng `accept` cùng hub | **out** · peer wired · **cấm** đụng |
| NOTE-NEAR-CONTRACT | `GET contract/contracts` | cite only · hợp đồng ≠ thanh toán · **cấm** Live bind |
| NOTE-OLD-ROUTE | bare `/nghiem-thu` = peer field | **cấm** mở từ hub placeholder |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · 1 nút Thanh toán · **giữ** placeholder · DoD hub-only · public `/cuc`+hotline |
| Design | Phone 430 · zones PH-* · prototype+reviewUrl · hub placeholder (không list) |
| SA | DOMAIN-MAP khi có pay API · **cấm** map contracts = pay |
| Dev | **không** wire Nav · **không** mount `/thanh-toan` · **cấm** invent controller · **cấm** đụng `accept` |
| QA | assert placeholder + nhãn tờ · guest `next=` · public keep |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35` · `rulesVersion=2026.11.14.4` · `analyzedAt=2026-11-14T10:18:21.000Z` · `changeScope=edit_page` · `sourceFormReady=no`
