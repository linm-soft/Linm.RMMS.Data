# PO requirement — web-rmms-ph-pay

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-pay` |
| title | Thanh toán — hub giữ placeholder (GAP API) |
| packKind | `list` |
| changeScope | `edit_page` |
| lane | `web` |
| status | `done` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35` |
| writtenAt | `2026-11-14T10:25:00.000Z` |
| taskId | `task_f1904dbf` |
| demo | **N/A** |
| sourceFormReady | `no` |
| formPattern | Mobile hub placeholder card · **không** ERP Kind B · **không** write · **không** list mount P1 |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · phone `max-width: 430px` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Contract `contract/contracts` (≠ pay) · **cấm ERP.*** |
| bff | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` |
| mfeStdRoute | `/web-rmms-ph-pay` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-pay` |
| productRoute | hub `/cuc/nghiem-thu` · list `/cuc/nghiem-thu/thanh-toan` **deferred** |
| hubRoute | `/cuc/nghiem-thu` |
| prior | data_analy `confirmed` · control-hint + real-data §A+§B · hash skip · **cấm** re-scan demo |

## 1. Goal

Giữ **1 nút** Thanh toán trên hub `/cuc/nghiem-thu` (LOOKUP `acceptPay` + `acceptPaySub`) ở trạng thái placeholder: `data-placeholder="1"` + dòng phụ «Chưa có màn hình.» · **không** Nav · **không** mount `/cuc/nghiem-thu/thanh-toan` P1. Twin `/hoat-dong/nghiem-thu` cùng pattern nếu hàng có. **Cấm** đụng sibling `accept`. **Cấm** bind `GET contract/contracts` như thanh toán. **Cấm** invent PhPay* · POST/PUT/DELETE.

## 2. changeScope / packKind (confirm)

| | |
|--|--|
| changeScope | **`edit_page`** — packet `new_page` + Asset cwd = sai · Delta+CTX+STATUS+analy = Mobile edit |
| packKind | **`list`** — Grid AC hub-placeholder (list Live **deferred**) · filterBar Kind B = **N/A** |
| master | no demo · **cấm** demo-json / mock SSOT / JPEG nền · `sourceFormReady=no` |

## 3. Screens / zones

| id | route | DoD |
|----|-------|-----|
| PH-00 | phone frame | `max-width: 430px` · **cấm** native · **cấm** desktop MFE layout |
| PH-HUB | `/cuc/nghiem-thu` | `AcceptHubPage` · row `pay` · giữ `acceptPay`/`acceptPaySub` · giữ placeholder + `data-placeholder="1"` · **không** `to` / Nav |
| PH-HUB-TWIN | `/hoat-dong/nghiem-thu` | cùng `AcceptHubPage` · cùng 1 nút nếu hàng có |
| PH-LIST | `/cuc/nghiem-thu/thanh-toan` | **deferred** · **cấm** mount P1 |
| PH-LIST-TWIN | `/hoat-dong/nghiem-thu/thanh-toan` | **deferred** |
| PH-STD | `/web-rmms-ph-pay` | alias review · hub-focus / Design prototype stub |
| PH-AUTH | `/dang-nhap?next=<path>` | chưa token → replace khi surface cần auth |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** hàng `accept` · invent PhPay* · ERP filter bar · GPS · mock list · bind contracts as pay · bare `/nghiem-thu` `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nhat-ky` từ hub · Web BFF client · POST/PUT/DELETE · mở PH-LIST trước API.

## 4. Grid AC (list · phone · hub-placeholder)

| AC | Given | When | Then |
|----|-------|------|------|
| G1 | Auth (hoặc public hub) | mở `/cuc/nghiem-thu` | row `pay` hiện · LOOKUP `acceptPay` + `acceptPaySub` |
| G2 | hub loaded | quan sát hàng `pay` | `data-placeholder="1"` · dòng phụ LOOKUP `placeholder` «Chưa có màn hình.» **giữ** |
| G3 | hub | tap `pay` | **không** Nav · **không** đổi route sang `/thanh-toan` |
| G4 | twin hub (nếu có hàng) | cùng assert | giữ placeholder · **không** Nav |
| G5 | chưa token · surface cần auth | vào route cần gate | replace `/dang-nhap?next=` path |
| G6 | labels | render | `useFormOptions('web-rmms-activity')` · **cấm** hardcode VN mới |
| G7 | P1 | Dev implement | **không** mount PH-LIST / PH-LIST-TWIN |
| G8 | nearest API cite | bất kỳ | **cấm** Live bind `GET …/contract/contracts` as pay |
| G9 | sibling | hàng `accept` | **không đụng** (peer `web-rmms-ph-accept`) |
| G10 | public | `/cuc` + hotline | gate **không** đổi |

**Report AC:** N/A — packKind `list`.  
**filterBar / DES-GRID-*:** N/A — phone hub · **không** Kind B · `{feature}-filter-bar.md` skip.

## 5. Live bind (cite analy §B)

| uiField | controlHint | Live |
|---------|-------------|------|
| hub.pay | Placeholder | **giữ** `data-placeholder="1"` · **không** route · LOOKUP `acceptPay`/`acceptPaySub` |
| hub.placeholder | Text RO | **giữ** «Chưa có màn hình.» LOOKUP `placeholder` |
| hub.accept | — | **OUT** · peer |
| list.* | — | **none P1** · deferred |
| auth.gate | Navigate | `/dang-nhap?next=` khi cần |

**Live path (HARD):** **none** trên slug này P1 · `sourceFormReady=no`.  
**Nearest (cite only — không bind):** `GET api/v1/contract/contracts` · Mobile proxy `GET mobile-bff/api/v1/contract/contracts` · Web BFF cite only (**cấm** client MFE Mobile).

## 6. Labels / catalog

- `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — keys `acceptPay` · `acceptPaySub` · `placeholder`
- **Cấm** hardcode VN mới trên JSX
- Empty/error toast khi có surface Live sau này · **cấm** `window.alert` (P1 không có list)

## 7. Auth / public

| Rule | DoD |
|------|-----|
| Auth gate | chưa token → replace login `next=<product path>` khi surface cần auth |
| Public keep | `/cuc` + `/cuc/duong-day-nong` không đổi gate |
| Session | cite Auth profile opt · **cấm** invent user API |

## 8. Leave / out of scope (P1)

| Leave | Owner |
|-------|-------|
| GAP-PH-PAY-API — không API hồ sơ/KL/thanh toán · giữ placeholder | SA/BE khi có surface đúng |
| GAP-PH-DOMAIN-MAP — chưa row slug `web-rmms-ph-pay` | SA khi có API · **cấm** map contracts=pay |
| GAP-PH-ROUTE-ALIAS — product list deferred vs alias `/web-rmms-ph-pay` | Design hub-focus · Dev **không** mount list P1 |
| NOTE-SCOPE — packet `new_page` + Asset cwd | **bác** · giữ `edit_page` Mobile |
| NOTE-PEER-ACCEPT — hàng `accept` | **out** · peer wired |
| NOTE-NEAR-CONTRACT — `GET contract/contracts` | cite only · **cấm** Live bind as pay |
| NOTE-OLD-ROUTE — bare `/nghiem-thu` từ hub | **cấm** |
| Map / Gis / Web BFF / native / write / mock list | **out** |

## 9. DoD PO → Design

- [x] packKind=`list` · changeScope=`edit_page` confirm
- [x] Screens PH-* + Grid AC G1–G10 (hub-placeholder · list deferred)
- [x] Inventory + controlHint copy từ analy (hash skip · **cấm** re-scan demo)
- [x] Live none P1 · cite nearest ≠ pay · no invent PhPay*
- [x] 1 nút only · accept out · public keep · sourceFormReady=no
- [x] Leave / GAP table
- [ ] Design: phone 430 · zones PH-* · prototype + reviewUrl · hub placeholder (không list)

## 10. Handoff Design

| Need | Value |
|------|-------|
| zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-LIST(deferred) · PH-LIST-TWIN(deferred) · PH-STD · PH-AUTH · PH-PUBLIC |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` |
| reviewUrl | Design chốt |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-pay` |
| product | hub `/cuc/nghiem-thu` · list **deferred** |
| cấm | Kind B filter · Nav list · mock list · wire accept · JPEG nền |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:cc30d736ef5c3b43d43d651a286cfa470970c53b76baadb1a48ce0cb9fdc8a35` · `rulesVersion=2026.11.14.4` · `writtenAt=2026-11-14T10:25:00.000Z` · `changeScope=edit_page` · `packKind=list` · `sourceFormReady=no`
