# PO requirement — web-rmms-ph-accept

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-accept` |
| title | Nghiệm thu — hub wire + list RO Live |
| packKind | `list` |
| changeScope | `edit_page` |
| lane | `web` |
| status | `done` |
| skillId | `agent-po` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| versionGate | `ok` |
| contentHash | `sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5` |
| writtenAt | `2026-11-14T16:52:00.000Z` |
| taskId | `task_3f80d869` |
| demo | **N/A** |
| formPattern | Mobile List(+Detail RO opt) · **không** ERP Kind B · **không** write P1 |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` · phone `max-width: 430px` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Patrol `patrol/nghiem-thu` · **cấm ERP.*** |
| bff | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` |
| mfeStdRoute | `/web-rmms-ph-accept` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-accept` |
| productRoute | `/cuc/nghiem-thu/danh-sach` |
| hubRoute | `/cuc/nghiem-thu` |
| prior | data_analy `confirmed` · control-hint + real-data §A+§B PASS · hash skip |

## 1. Goal

Wire **1 nút** Nghiệm thu trên hub `/cuc/nghiem-thu` (giữ copy LOOKUP `acceptList` + `acceptListSub`) → list Live tại `/cuc/nghiem-thu/danh-sach`. Bỏ placeholder «Chưa có màn hình.» trên hàng đã wire. Twin `/hoat-dong/nghiem-thu` cùng pattern nếu hàng có. **Cấm** nút anh em `acceptPay` / placeholder khác. **Cấm** write POST/PUT/DELETE P1. **Cấm** invent PhAccept*.

## 2. changeScope / packKind (confirm)

| | |
|--|--|
| changeScope | **`edit_page`** — packet `new_page` + Asset cwd = sai · Delta+CTX+STATUS+analy = Mobile edit |
| packKind | **`list`** — Grid AC phone list · filterBar Kind B = **N/A** |
| master | no demo · **cấm** demo-json / mock SSOT / JPEG nền |

## 3. Screens / zones

| id | route | DoD |
|----|-------|-----|
| PH-00 | phone frame | `max-width: 430px` · **cấm** native · **cấm** desktop MFE layout |
| PH-HUB | `/cuc/nghiem-thu` | `AcceptHubPage` · hàng `accept` Nav → list · copy `acceptList`/`acceptListSub` · **bỏ** pending / «Chưa có màn hình.» |
| PH-TWIN | `/hoat-dong/nghiem-thu` · list `/hoat-dong/nghiem-thu/danh-sach` | cùng wire nếu hàng có · **cấm** invent twin nếu không có |
| PH-01 | `/cuc/nghiem-thu/danh-sach` top | back → hub · title = `acceptList` |
| PH-02 | search | Text/Search · query `search` → reload GET |
| PH-03 | list | rows code · route/routeName · status · resultCode · inspectedAt · pager `page`/`pageSize` · Live GET |
| PH-04 | empty/error | empty copy catalog · toast retry · **cấm** `window.alert` |
| PH-05 | row tap | → detail RO optional |
| PH-10 | `/cuc/nghiem-thu/danh-sach/:id` | NghiemThuDto Text RO · back → list · **cấm** save CTA P1 |
| PH-AUTH | `/dang-nhap?next=/cuc/nghiem-thu/danh-sach` | chưa token → replace |
| PH-PUBLIC | `/cuc` · `/cuc/duong-day-nong` | **giữ mở** |

**Out:** `acceptPay` · invent PhAccept* · ERP filter bar · GPS · bare `/nghiem-thu` `/ban-do` `/phan-anh` `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nhat-ky` từ hub · Web BFF client · POST/PUT/DELETE P1.

## 4. Grid AC (list · phone)

| AC | Given | When | Then |
|----|-------|------|------|
| G1 | Auth + BFF up | mở `/cuc/nghiem-thu/danh-sach` | GET `mobile-bff/api/v1/patrol/nghiem-thu?page&pageSize` · rows bind §B |
| G2 | list loaded | gõ search | GET `?search=` reload · **không** client-only fake filter |
| G3 | list empty | API `[]` | empty state · **không** mock row |
| G4 | API error / 503 | load fail | toast + retry · **cấm** `window.alert` |
| G5 | row có id | tap row | Nav `…/danh-sach/:id` RO (opt) · GET `{id}` |
| G6 | pager | đổi page | GET `page`/`pageSize` · giữ search |
| G7 | hub | tap `accept` | Nav product list · **không** placeholder |
| G8 | twin hub (nếu có) | tap cùng nút | Nav `/hoat-dong/nghiem-thu/danh-sach` |
| G9 | chưa token | mở list | replace `/dang-nhap?next=` path |
| G10 | labels | render | `useFormOptions('web-rmms-activity')` · **cấm** hardcode VN mới |

**Report AC:** N/A — packKind `list`.  
**filterBar / DES-GRID-*:** N/A — phone list · **không** Kind B.

## 5. Live bind (cite analy §B)

| uiField | controlHint | Live |
|---------|-------------|------|
| hub.accept | Button/Nav | route `/cuc/nghiem-thu/danh-sach` · LOOKUP `acceptList`/`acceptListSub` |
| hub.pay | — | **OUT** |
| list.search | Text/Search | `GET …/patrol/nghiem-thu?search` |
| list.row | ListRow | code · route/routeName · Status · ResultCode · inspectedAt |
| list.pager | Pager | `page`/`pageSize` |
| detail.* | Text RO | `GET …/patrol/nghiem-thu/{id}` |
| auth.gate | Navigate | `/dang-nhap?next=/cuc/nghiem-thu/danh-sach` |

**Live path (HARD):** `GET http://localhost:5202/mobile-bff/api/v1/patrol/nghiem-thu`  
Status codes cite peer: draft/in_progress/done/cancelled · ResultCode: pass/fail/deduct · **cấm** invent.

## 6. Labels / catalog

- `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC — keys `acceptList` · `acceptListSub`
- Empty / error copy từ catalog · **cấm** hardcode VN mới trên JSX
- Status / ResultCode badge LOOKUP peer · **cấm** invent code

## 7. Auth / public

| Rule | DoD |
|------|-----|
| Auth gate | chưa token → replace login `next=<product path>` |
| Public keep | `/cuc` + `/cuc/duong-day-nong` không đổi gate |
| Session | cite Auth profile opt · **cấm** invent user API |

## 8. Leave / out of scope (P1)

| Leave | Owner |
|-------|-------|
| GAP-PH-DOMAIN-MAP — row slug `web-rmms-ph-accept` trên DOMAIN-MAP | SA |
| GAP-PH-ROUTE-ALIAS — alias `/web-rmms-ph-accept` ↔ product `/cuc/nghiem-thu/danh-sach` | Design/Dev |
| NOTE-PEER-PAY — nút `acceptPay` | task khác |
| NOTE-PEER-WRITE — POST/PUT/DELETE / media / GPS form | peer `web-rmms-nghiem-thu` |
| NOTE-OLD-ROUTE — bare `/nghiem-thu` từ hub | **cấm** |
| NOTE-SCOPE — packet `new_page` | **bác** · giữ `edit_page` |
| Map / Gis tile / Web BFF | **out** |
| Native iOS/Android | **out** |

## 9. DoD PO → Design

- [x] packKind=`list` · changeScope=`edit_page` confirm
- [x] Screens PH-* + Grid AC G1–G10
- [x] Inventory + controlHint copy từ analy (hash skip · **cấm** re-scan demo)
- [x] Live GET path + §B bind · no invent PhAccept*
- [x] 1 nút only · acceptPay out · public keep
- [x] Leave / GAP table
- [ ] Design: phone 430 · zones · prototype + reviewUrl · hub→list wire visual

## 10. Handoff Design

| Need | Value |
|------|-------|
| zones | PH-00 · PH-HUB · PH-TWIN · PH-01..05 · PH-10 · PH-AUTH · PH-PUBLIC |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` |
| reviewUrl | Design chốt |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-accept` |
| product | `/cuc/nghiem-thu/danh-sach` |
| cấm | Kind B filter · write CTA · acceptPay UI wire · mock list |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:feff5fd70c6876119c42ecf472c84f7e2c15a0a01234146eaf68ebc0c32601f5` · `rulesVersion=2026.09.25.2` · `writtenAt=2026-11-14T16:52:00.000Z` · `changeScope=edit_page` · `packKind=list`
